export default {
 "lessons": [
  {
   "id": "perf.data.record",
   "gist": "A KPI is built from single records; start from the number you need and work back to the fields.",
   "title": "What do you record?",
   "pre": [
    {
     "q": "A maintenance crew wants to know how often a technician has to come back a second time for the same problem. What is best to record?",
     "options": [
      "One line per technician per month, with the number of visits he has made",
      "One line per visit, with the date, the job and whether it got finished",
      "One line per customer, with a tick if anything ever went wrong",
      "On Friday an estimate of how many repeat visits there were in that week"
     ],
     "answer": "One line per visit, with the date, the job and whether it got finished",
     "why": "With a line per visit you can see which job got a second visit. Totals and estimates cannot be taken apart again."
    }
   ],
   "parts": [
    {
     "id": "rows",
     "title": "From number to record",
     "teach": [
      "A KPI (a number you use to follow the work) does not fall from the sky. It is built from records: single lines that someone or something has stored. Behind “92% on time” there is a list of deliveries, and for each one you can say: on time or not.\n\nIf an engineer asks how you got to 92%, you must be able to show that list.",
      "So start at the end. Which number do you need, and which decision hangs on it? Then work back: what must be written for each case to make that number?\n\nDouglas Hubbard (How to Measure Anything) points out that organisations often measure the wrong things. If you work back from the question, you know why every item is there."
     ],
     "why": [
      "A percentage is one count divided by another. Without the lines underneath, nobody can recount it or find out which cases went wrong.",
      "If you start with whatever is easy to note, you collect fields nobody uses, and the one field you needed is often the one that is missing."
     ],
     "simpler": [
      "Think of a till receipt. There is a total at the bottom, but it is made of separate items. If the amount looks wrong, you check the lines and not the total.",
      "Think of shopping. You first decide what to cook and then write down what you need for it. The other way round you come home with a full bag and no dinner."
     ],
     "ask": [
      "r0",
      "c0"
     ],
     "model": {
      "id": "perf.data.record.rows",
      "after": 1
     }
    },
    {
     "id": "one",
     "title": "One record, one thing",
     "teach": [
      "A record describes one thing: one order, one stop, one visit. Not “this week” and not “line 3” in general. First choose what that thing is and write it down.\n\nAt a grid operator (made-up example) a technician goes to the same address twice for the same fault. Is one record the visit or the fault? For repeat visits you count visits, for repair time you count faults.",
      "You can always add up later, but you cannot take apart. Single stops easily become a weekly total. From a weekly total you never get back how often the machine stopped, or when.\n\nSo record at the level where you expect questions, or one step finer."
     ],
     "why": [
      "If one colleague counts per order and another per order line, they count different things. The number then changes while the work does not.",
      "A total throws information away. A lot of downtime can be one big breakdown or a whole string of short stops, and those need a very different approach."
     ],
     "simpler": [
      "Think of counting laundry. Do you count socks or pairs? Both work, but if you switch halfway you get a figure nobody can use.",
      "Think of a smoothie. Loose pieces of fruit make one easily, but you cannot get the banana back out of the glass. So keep the pieces if you want to choose later."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "fields",
     "title": "Which fields you need",
     "teach": [
      "Every record says at least three things. Which: a number or name that lets you find this one case again. What: what happened. When: the date, and the time if it matters.\n\nWithout “which” you cannot recount or look anything up. Without “when” you do not know in which week the case belongs.",
      "Only add fields you need for the number or the first follow-up question, and make sure they get filled. In a study of work orders in building maintenance (Conte and colleagues, 2021, one case) missing values distorted the KPIs calculated from them.\n\nNote the fact rather than your judgement: two dates instead of “on time: yes”."
     ],
     "why": [
      "With an identifier you can lay a record next to a job sheet or the system. With a date you can count per period and see whether something changes.",
      "You cannot revisit a judgement later. Keep both dates and you can also see how many days late it was, or apply a different limit."
     ],
     "simpler": [
      "Think of a receipt for a warranty. It shows which appliance, what you did (buy it) and when. If one of those three is missing, you stand at the counter empty-handed.",
      "Think of the scales while losing weight. If you write down your weight, you can work out all sorts of things later. If you only write “good” or “not good”, nothing of that is left."
     ],
     "pictures": [
      {
       "id": "perf.data.record.line",
       "alt": "Table of one order line with four filled fields: order number, line number, agreed delivery date and actual delivery date."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Example at a parts manufacturer (made up). The question: what share of deliveries is on time?\n\nStep 1, what is one case? One order line, because two items on the same order can leave on different days.\nStep 2, which? Order number and line number.\nStep 3, when was it due? The agreed delivery date.\nStep 4, when did it happen? The actual delivery date.\n\nTake order number 4711, line number 2: agreed delivery date 12 May, actual delivery date 14 May. So this line was late; “on time” you work out from the two dates. If the four fields are already in the ERP (the company system for orders), nobody has to type anything extra."
     },
     "ask": [
      "r2",
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear on the floor: “That percentage? It comes from a list Henk keeps.”",
   "recall": [
    {
     "q": "A team leader wants to know what share of changeovers is done within the agreed time. What do you have noted for each changeover, at the very least?",
     "options": [
      "The machine and a score from 1 to 5 for how smoothly it went",
      "The name of the setter and how long a changeover usually takes him",
      "Which changeover it was, when it started and when it was finished",
      "The date and how many changeovers on that day stayed within the time"
     ],
     "answer": "Which changeover it was, when it started and when it was finished",
     "why": "With start and end per changeover you can count and check. A score for smoothness or a daily total does not say how long this one took."
    },
    {
     "kind": "best",
     "q": "A warehouse now notes per day: “14 orders late”. The manager wants to know for which customers it goes wrong. What is the best proposal?",
     "options": [
      "Ask the warehouse chief on Friday which customers phoned him most often that week",
      "From now on count per customer per week how many orders are late",
      "Keep the daily total and add which customer missed the most that day",
      "Record a line for each late order, with customer, date and order number"
     ],
     "answer": "Record a line for each late order, with customer, date and order number",
     "close": "From now on count per customer per week how many orders are late",
     "why": "From orders you can add up per customer, per week and per whatever you want to know later. A weekly count per customer answers today’s question, and is enough if you are sure no other question will follow. The next question, for example on which day it goes wrong, it cannot answer."
    },
    {
     "q": "A workshop notes for each repair what was broken and whether it was ready on time (yes or no). What can you no longer see later?",
     "options": [
      "By how many days the late repairs overran the agreed date",
      "What share of the repairs was ready within the agreement",
      "Which type of defect occurs most often among the late repairs",
      "How many repairs in total have been ticked off as late"
     ],
     "answer": "By how many days the late repairs overran the agreed date",
     "why": "With yes or no the difference in days is gone. You can still count the other three from the ticks and the defect type."
    },
    {
     "q": "A complaints list shows the type of complaint, the date and the department. An engineer wants to look closer at five complaints about the same pump. What is missing?",
     "options": [
      "A total per type of complaint at the foot of the list, per month",
      "A complaint number and the serial number of the pump concerned",
      "The exact time, down to the minute, at which the complaints came in",
      "The name of the employee who entered the complaint"
     ],
     "answer": "A complaint number and the serial number of the pump concerned",
     "why": "Without an identifier you cannot find the complaint or the pump again. A total or a time of day does not help with that. “There was something with a pump” is a story for the coffee machine, not yet a case."
    }
   ],
   "practice": [
    {
     "kind": "all",
     "q": "All a grid operator reports is: “80% of faults were fixed within four hours.” You do not have the list of faults. Which questions are still open? Select all that apply.",
     "options": [
      "Which faults took longer than four hours?",
      "What percentage was fixed within four hours?",
      "What percentage took longer than four hours?",
      "Where were the faults that took too long?",
      "Does it hold up if a colleague recounts it?"
     ],
     "answers": [
      "Which faults took longer than four hours?",
      "Where were the faults that took too long?",
      "Does it hold up if a colleague recounts it?"
     ],
     "why": "Which, where and recounting need the single records. Within or over four hours already follows from the percentage itself."
    },
    {
     "kind": "match",
     "q": "You are going to measure something with a list that has one line per event or item. What that line stands for depends on your question. Match each question to the right line.",
     "pairs": [
      [
       "How often does the press stop?",
       "One stop"
      ],
      [
       "How often does a customer have to call again?",
       "One call"
      ],
      [
       "Which deliveries were late?",
       "One order line: one item on an order"
      ],
      [
       "How fast is a fault fixed?",
       "One fault"
      ]
     ],
     "why": "Each line is the thing you count. If you want to know how often the press stops, every stop gets its own line. On one order, one item can be on time and another late, which is why you count deliveries per order line."
    },
    {
     "kind": "all",
     "q": "A grid operator wants to know what share of technician visits starts on the agreed day. Which fields are needed for each visit? Select all that apply.",
     "options": [
      "The technician’s travel time",
      "The name of the team leader",
      "A number for the visit",
      "The agreed day",
      "Whether the customer was satisfied with the visit",
      "The day the visit started"
     ],
     "answers": [
      "A number for the visit",
      "The agreed day",
      "The day the visit started"
     ],
     "why": "Which visit, when agreed and when started: the number follows from those. The rest answers a different question."
    }
   ],
   "situation": {
    "scene": "At a parts manufacturer (made-up example) the shift leader in injection moulding writes one figure on the board every Friday: “breakdown hours this week”. He estimates it from memory. The plant manager now wants to know which machine costs the most time.",
    "ask": "What do you propose to the shift leader?",
    "model": "I would say that his weekly figure cannot be taken apart any more, and ask whether we can note every stop for four weeks: which machine, which day, how many minutes. No more fields. After four weeks we add up per machine, and he still has his weekly figure too.",
    "rubric": [
     "Explains that the weekly total cannot answer the question per machine",
     "Proposes one record per stop with machine, date and duration",
     "Keeps it small and shows what the shift leader gets out of it"
    ],
    "pushback": {
     "lines": [
      "I know my machines. I can tell you right now it is machine 4.",
      "My people have better things to do than make tally marks."
     ],
     "model": "That may well be, and then the list will show it, with minutes attached. That puts you in a stronger position with the plant manager than an estimate. It is three things to write down per stop, for four weeks. Shall we try it for one shift tomorrow?",
     "rubric": [
      "Takes his knowledge seriously without treating it as proof",
      "Names what he gains from it",
      "Keeps the effort small and offers a trial"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds which records lie under a number like “92% on time” and what such a record contains.",
   "terms": [
    {
     "term": "KPI",
     "def": "A number you use to follow how the work goes, such as the share of deliveries that is on time."
    },
    {
     "term": "Record",
     "def": "A stored line about one thing: which case, what happened and when."
    },
    {
     "term": "Field",
     "def": "One box or column in a record, such as the agreed delivery date."
    }
   ]
  },
  {
   "id": "perf.data.routine",
   "gist": "Use what already exists, ask for little, try it for one shift and show the crew what happens with it.",
   "title": "A record people keep up",
   "pre": [
    {
     "q": "A crew on a packing line is going to keep track of stops. What is a good start?",
     "options": [
      "Design a complete form and give it to the three shifts to use on Monday",
      "Ask the shift leader to write down what he notices for a month",
      "Buy tablets, so the operators do not have to write on paper",
      "Check with the operators what machine and logbook already record"
     ],
     "answer": "Check with the operators what machine and logbook already record",
     "why": "What is already there costs nobody extra time, and you see what is really missing. A new form or new equipment comes after that."
    }
   ],
   "parts": [
    {
     "id": "existing",
     "title": "First look at what exists",
     "teach": [
      "Before you ask anyone to fill in something new, look at what already exists: a logbook, counters on the machine, work orders, time stamps in the system, the note at handover. Walk along for a shift and check whether it really gets filled in. A logbook column that stays half empty is in fact one you do not have.\n\nWhat follows is practical experience. We found no controlled research on these steps."
     ],
     "why": [
      "A form says what was intended. Only on the floor do you see what ends up in it, and what you already have nobody needs to write twice."
     ],
     "simpler": [
      "Think of cooking. Before you go to the shop, you look in the cupboard. What is already there you do not buy again, and you see at once what is really missing."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "few",
     "title": "Few fields",
     "teach": [
      "Keep it to a handful of fields. Each field must answer a question someone will really ask. For stops that is often: which machine, how many minutes, why. Date and shift go at the top of the sheet, so you fill them in once.\n\nThe test per field: what will we do differently if we know this? No answer, then it goes."
     ],
     "why": [
      "Someone fills this in while the machine has to get going again. The longer the line, the more often it is filled in later, half or not at all."
     ],
     "simpler": [
      "Think of a form at the doctor’s. Three questions you fill in properly. At three pages you start guessing, skipping or postponing, and later you no longer remember."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "reasons",
     "title": "A short list of reasons",
     "teach": [
      "For the “why” you give a short list of reasons in the crew’s own words, to pick from. Choose reasons so that only one fits each stop, and so that each reason has someone who can do something about it.\n\nAdd “other”, with a few words of explanation. If the same thing keeps turning up there, make it a reason of its own.",
      "A sheet where you only put ticks or tally marks is called a check sheet; the lesson on data tools in Engineering shows more of them. For a one-off baseline in a project there is the data collection plan from the Measure module. This is about something that runs every week."
     ],
     "why": [
      "Free text gives ten words for the same problem, which nobody can add up. Without “other” someone picks a reason that is not true.",
      "A one-off measurement may cost some effort, because it ends. What comes back every week must still work on a busy day."
     ],
     "simpler": [
      "Think of a menu in a lunch bar. With fixed dishes you easily count what sells best. If every customer writes their own description, you spend evenings sorting.",
      "Think of the difference between moving house one weekend and travelling to work every morning. The first may be heavy. The second must also work when you slept badly."
     ],
     "pictures": [
      {
       "id": "perf.data.routine.sheet",
       "alt": "Sheet for one shift with three stops: each line shows the press, the number of minutes and a reason from the short list."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Example at a parts manufacturer (made up). The crew in the press shop wants to know where the downtime is. Together with the operators you make this sheet for one shift:\n\nMachine | Minutes | Reason\nPress 1 | 15 | no material\nPress 3 | 40 | breakdown\nPress 2 | 10 | changeover\n\nThe date and shift are at the top. The reasons are at the bottom: no material, changeover, breakdown, waiting for quality, other. At every restart the operator fills in one line: press, minutes and a reason from that list. The shift leader watches over the sheet: halfway through the shift he checks that it is being filled in."
     },
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "trial",
     "title": "Try it for one shift",
     "teach": [
      "First run a trial shift: try the sheet for one shift with the people who will use it, and be there. Where do they hesitate? Which reason does not fit? When do they fill it in, and what do they skip?\n\nAdjust it the same week. Also agree a fixed moment, for example at every restart, not “when you have time”. And agree who watches over the sheet: one person, by name."
     ],
     "why": [
      "From a desk you do not see that there is no pen, that “waiting” means two things or that the sheet hangs too far from the machine."
     ],
     "simpler": [
      "Think of a new route to work. On the map it looks fine. Only when you drive it do you notice the open bridge, the roadworks and the turn you keep missing."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "back",
     "title": "The crew sees it again",
     "teach": [
      "Show the crew what happens with the sheet. At the start of the day, briefly discuss the biggest reason, say what will be done about it and by whom, and come back to it. If you can do nothing about it, say so too.\n\nDiscuss the problem, not who wrote it down."
     ],
     "why": [
      "Whoever fills something in and never hears of it again sees it as work for the drawer. The lines get thinner and the number unreliable."
     ],
     "simpler": [
      "Think of a suggestion box at the office. If you never hear what happened to your note, you will not write a second one. One visible repair does more than a call to join in."
     ],
     "ask": [
      "r4",
      "c2"
     ],
     "model": {
      "id": "perf.data.routine.back",
      "after": 0
     }
    }
   ],
   "said": "What you hear in projects: “We kept that up for three weeks, and then it died.”",
   "recall": [
    {
     "q": "A maintenance manager wants to follow waiting time for parts and has a new form ready. What do you do before he hands it out?",
     "options": [
      "You have the quality department check the layout of the form",
      "You check what work orders and the stores system already keep on this",
      "You ask the technicians whether they find the new form useful and clear",
      "You agree with him beforehand which target the waiting time has to reach"
     ],
     "answer": "You check what work orders and the stores system already keep on this",
     "why": "The system may already record when a part was requested and when it was handed out. The time in between is the waiting time. Then the technicians have far less to fill in, or nothing."
    },
    {
     "q": "An engineer wants to add the field “oil temperature” to the stop sheet, “because it might be useful one day”. What is your reaction?",
     "options": [
      "Add it, because you cannot get it back later on",
      "Ask whether the operator has time to read it off, and then include it",
      "Ask which decision depends on it, and otherwise leave the field off",
      "Refuse, because a stop sheet should hold three fields at the very most"
     ],
     "answer": "Ask which decision depends on it, and otherwise leave the field off",
     "why": "A field without a question costs time every time and makes the other fields get filled in worse. If he does have a question, it can be added for a while."
    },
    {
     "q": "A team leader puts “production problem” on the list of reasons for stops. What is wrong with that?",
     "options": [
      "It does not say on which machine and for which product it happened",
      "It sounds negative, so operators would rather not tick it",
      "Nothing, because with such a broad reason an operator will rarely pick wrongly",
      "It points to nobody who can act on it, and almost anything fits under it"
     ],
     "answer": "It points to nobody who can act on it, and almost anything fits under it",
     "why": "A reason that everything fits under will end up on top and say nothing. Split it into reasons someone can get to work on."
    },
    {
     "q": "A crew tries out a new downtime sheet for one shift. The operator only fills it in at handover, from memory. What do you change before the other crews start using it?",
     "options": [
      "The moment or place of filling in; then you try it out again",
      "The attitude of the operator; the shift leader talks to him",
      "Nothing, as long as the sheet is full by the end of the shift",
      "The way of measuring; an automatic system replaces the sheet"
     ],
     "answer": "The moment or place of filling in; then you try it out again",
     "why": "Filling it in from memory at the end means short stops are forgotten and minutes get rounded. Often that is not unwillingness: the sheet was too far away or there was no time. So first change where or when he fills it in. That is what a trial shift is for."
    },
    {
     "kind": "best",
     "q": "After a month the stop sheet is getting emptier and emptier. The shift leader wants to do something about it. What is the best proposal?",
     "options": [
      "Remind the crew at the start of the day for a few weeks that filling in is compulsory",
      "Make filling in part of the yearly performance review of the operators",
      "Show what happened with the earlier lines and tackle one reason together",
      "Put the crews in a ranking by the number of lines filled in"
     ],
     "answer": "Show what happened with the earlier lines and tackle one reason together",
     "close": "Remind the crew at the start of the day for a few weeks that filling in is compulsory",
     "why": "The sheet has been getting emptier for a month. People keep filling in when they notice their lines change something. A reminder works briefly, and is enough if the crew forgot once. Pressure or a ranking mostly gets boxes filled, not reliable lines."
    }
   ],
   "practice": [
    {
     "kind": "all",
     "q": "A crew is going to follow changeover times. Where can you already find data before you ask for anything new? Select all that apply.",
     "options": [
      "The target for changeover times on the board",
      "Counters and time stamps on the machine",
      "The handover book of the shifts",
      "The work instruction for changeovers",
      "Work orders in the maintenance system"
     ],
     "answers": [
      "Counters and time stamps on the machine",
      "The handover book of the shifts",
      "Work orders in the maintenance system"
     ],
     "why": "Those three are recording something already. A target and a work instruction say what was intended, not what happened."
    },
    {
     "kind": "all",
     "q": "For a week now, operators have picked a reason from a list each time the machine stops, adding a note if needed. Very often they pick “other”. What do you do? Select all that apply.",
     "options": [
      "Take “other” off the list",
      "Read the explanations on those lines",
      "Add a separate reason per explanation",
      "Turn what keeps coming back into a reason of its own",
      "Ask the crew which reason they missed"
     ],
     "answers": [
      "Read the explanations on those lines",
      "Turn what keeps coming back into a reason of its own",
      "Ask the crew which reason they missed"
     ],
     "why": "The explanations and the crew tell you what the list is missing. Without “other”, or with a reason per explanation, you can no longer count."
    },
    {
     "kind": "match",
     "q": "For a few weeks, operators have been writing down on paper why the machine stops. It is not going well. Match each problem to what you do about it.",
     "pairs": [
      [
       "Operators hesitate between two reasons",
       "Make the reasons sharper"
      ],
      [
       "Lines only appear at handover",
       "Change the moment or place"
      ],
      [
       "The sheet gets emptier",
       "Show what happens with it"
      ],
      [
       "Nobody uses one of the fields",
       "Drop the field"
      ]
     ],
     "why": "Look for the cause of each problem. People hesitate when two reasons look alike. They fill it in late when the sheet is not at hand at the moment itself. A sheet gets emptier when nobody notices that anything is done with it. And a field nobody uses only costs time."
    }
   ],
   "situation": {
    "scene": "At a grid operator (made-up example) the team leader of a maintenance crew has made a form with fourteen fields to follow waiting time. Everyone has to start using it on Monday. One technician rolls his eyes.",
    "ask": "What do you say to the team leader?",
    "model": "I would say: good that you want to see the waiting time. Then I ask per field: what will we do differently if we know this? I would first look at what the work orders already give, cut the rest down to a few fields and a short list of reasons, and try it first for one shift with two technicians.",
    "rubric": [
     "First looks at what is already recorded",
     "Cuts the number of fields with a test per field",
     "Proposes a one-shift trial with the technicians"
    ],
    "pushback": {
     "lines": [
      "If I do not ask for it now, I will have to bother them again later.",
      "I have already announced this. A trial costs another week."
     ],
     "model": "Better to add one field later than to have a form now that stays half empty. You can simply start on Monday, as a trial with two technicians and five fields. That is not a delay: by Friday you already have real lines to look at. Shall we pick the fields together now?",
     "rubric": [
      "Explains that many fields give worse data",
      "Keeps his start date, as a trial",
      "Offers to choose the fields together"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you set up a record with a crew that is still running three months later.",
   "terms": [
    {
     "term": "Check sheet",
     "def": "A sheet on which you put a tick or tally mark for each event."
    },
    {
     "term": "List of reasons",
     "def": "A short fixed list of causes in the crew’s own words, to choose from."
    },
    {
     "term": "Trial shift",
     "def": "One shift in which you try a new sheet before everyone works with it."
    }
   ]
  },
  {
   "id": "perf.data.method",
   "gist": "Choose how to collect by the purpose, no more precise than needed, and agree up front when you stop or review.",
   "title": "By hand, from the system or a sample?",
   "pre": [
    {
     "q": "You want to know what a maintenance technician most often has to wait for. The system does not record it. What is a sensible first step?",
     "options": [
      "Have technicians tally briefly, for a few weeks, what they wait for",
      "Have technicians record their whole working day and waiting time by the minute from now on",
      "Wait until the system has been changed and can track this itself",
      "Have the planner estimate the causes and put those on the board"
     ],
     "answer": "Have technicians tally briefly, for a few weeks, what they wait for",
     "why": "After a few weeks of tallying you see which cause comes up most, and then it stops again. Tracking every minute is far more work, waiting for a new system takes long and an estimate by the planner is a guess."
    }
   ],
   "parts": [
    {
     "id": "ways",
     "title": "Three ways",
     "teach": [
      "You can get data in three ways. From a system: you pull out what has already been booked. Automatically: a machine or sensor measures by itself. By hand: someone notes or tallies.\n\nThe lesson on machine data in Engineering sums it up: machines are good at when and how long, people are needed for the why. The sample in the title is a different choice: how many cases you look at. That comes next.",
      "Choose on three things: what is the number for, what does it cost people, and what can go wrong? A system is cheap, but follows its own definition and only knows what was booked. Automatic measuring is precise on time, but needs setting up and does not see the cause. By hand follows your definition, but costs time every time and gets forgotten or made to look better."
     ],
     "why": [
      "The three differ in what they cost and where they go wrong. So you choose per number, and not once for everything.",
      "No way is free and faultless. If you only pick what is handy for yourself, you put the burden or the error on someone else."
     ],
     "simpler": [
      "Think of keeping track of how much you walk. You can look back in your diary, wear a step counter or write it down. Each costs a different kind of effort and forgets something else.",
      "Think of choosing between bike, bus and car. Which is best depends on where you have to go, what you are willing to spend and what can go wrong on the way."
     ],
     "ask": [
      "r0",
      "c0"
     ],
     "model": {
      "id": "perf.data.method.ways",
      "after": 1
     }
    },
    {
     "id": "sample",
     "title": "Everything or a sample",
     "teach": [
      "You do not always need to record everything. A sample (part of the cases) is often enough if you want to know roughly how big something is or what happens most. You need everything when each case asks for action, such as a safety incident, or when a customer or the law requires it.",
      "Draw the sample so that every case has a chance. Not only the day shift, not only quiet moments, not whatever lies on top. Drawing lots works, or every so-many-th in order of arrival. Watch that this step does not fall in with a fixed rhythm, or you will keep hitting the same weekday."
     ],
     "why": [
      "The purpose decides whether a missed case can do harm. For a picture of the whole it cannot; for something you must act on case by case it can.",
      "A skewed sample stays skewed, however large you make it. What you never draw, such as the night shift, you do not find out."
     ],
     "simpler": [
      "Think of tasting soup. One spoonful from a well-stirred pan says enough about the taste. If you are looking for a bay leaf that has to come out, you must go through the whole pan.",
      "Think of asking people how often they exercise, while standing only at the gym exit. However many you ask, you hear nothing about those on the sofa at home."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "precision",
     "title": "As precise as needed",
     "teach": [
      "Do not ask for more precision than the decision uses. If you want to know which machine has by far the most downtime, minutes rounded to five are good enough. If you want to see whether a changeover went from eight to six minutes, they are not.\n\nA practical rule of thumb: the inaccuracy must be clearly smaller than the difference you want to see. And if you only note long stops, you do not see the short ones."
     ],
     "why": [
      "Precision costs time on every line from whoever notes it. That time is wasted if a rougher measurement leads to the same decision."
     ],
     "simpler": [
      "Think of a recipe. For a pan of soup you cut the onion by eye. For a cake you weigh the baking powder, because a small deviation there changes the result."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "stop",
     "title": "When do you stop?",
     "teach": [
      "Before you start, agree when you will stop or look again. An end date suits a question you answer once: “tally for four weeks where the downtime is”. A review date suits a number that stays: “on 1 April we check whether the fields are still right”.\n\nPut that date on the sheet, with a name. Whether you need the number at all is an earlier question; it belongs to the lesson Choosing and retiring numbers in the module Indicators that steer."
     ],
     "why": [
      "Starting takes a decision, carrying on does not. Without a date on paper a temporary list stays around until someone wonders what it was for."
     ],
     "simpler": [
      "Think of a trial subscription. If you do not put the end date in your diary, you keep paying for months without ever having chosen to."
     ],
     "example": {
      "kind": "faded",
      "text": "Example in an office (made up). The sales office of a parts manufacturer wants to know why quotes go out late. The system knows the date of the request and of sending, not the reason. Many requests come in and the team is small and busy.",
      "ask": "Which data do you get from where, for which quotes, and until when?",
      "reveal": "You take the dates from the system, for all quotes: that costs nobody time. The reason someone adds by hand for a sample, for example every fifth late quote, with a short list of reasons. Agree an end date, for instance after four weeks, and then check whether you know enough to change something."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Can’t the system just keep track of that?”",
   "recall": [
    {
     "kind": "best",
     "q": "A planner wants to know each week how many orders leave later than promised. The promised date and the actual departure date are both in the order system. The shipping team is busy. What is the best proposal?",
     "options": [
      "Have the shipping team keep a tally of the late orders",
      "Take both dates from the system and make a weekly overview",
      "Put scanners at the loading door, so departure is measured automatically",
      "Ask the team leader on Friday how many orders he thinks were late"
     ],
     "answer": "Take both dates from the system and make a weekly overview",
     "close": "Put scanners at the loading door, so departure is measured automatically",
     "why": "The data are already there, so nobody has to write down anything extra. Scanners are only worth it if the departure date in the system often turns out to be wrong."
    },
    {
     "q": "A grid operator wants to know how often technicians are missing a part during a visit. Noting every visit is too much. Which sample gives the best picture?",
     "options": [
      "The visits of the two technicians who usually record the most neatly",
      "The visits that fall on a Monday, because planning is quietest then",
      "The visits that a technician himself thinks are worth the effort of noting",
      "Every seventh visit in the planning, across all technicians and weekdays"
     ],
     "answer": "Every seventh visit in the planning, across all technicians and weekdays",
     "why": "That way all technicians and all days count, so the sample looks like the real work. If you pick the neat technicians or the quiet Monday, fewer parts may be missing than normal. The number then looks better than it is."
    },
    {
     "q": "A team wants to know whether a new clamp shortens a swap time of about 90 seconds. They now note whole minutes. What do you say?",
     "options": [
      "Keep noting whole minutes, because measuring finer costs the operators far too much effort",
      "Measure in seconds, because otherwise the gain you expect disappears in the rounding",
      "Note the swaps that clearly take longer than a minute, and skip the rest",
      "Measure the swap time to hundredths, so that nobody can dispute it"
     ],
     "answer": "Measure in seconds, because otherwise the gain you expect disappears in the rounding",
     "why": "The expected gain is smaller than a minute. Noting only long swaps gives a skewed picture, and hundredths add nothing."
    },
    {
     "q": "A grid operator wants to find out, once, why couplings leak. He will also keep counting, week after week, how often a technician has to go back. Which agreement fits these two?",
     "options": [
      "Both get a review date, so that you keep them both as long as possible",
      "Both get an end date after four weeks, so nothing lingers",
      "The search gets an end date, the weekly number gets a date for a review",
      "The search runs until the leaking stops, the weekly number gets an end date"
     ],
     "answer": "The search gets an end date, the weekly number gets a date for a review",
     "why": "A one-off question ends once it is answered. A lasting number you look at again at an agreed moment."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "There are three ways to keep track of when and why a machine stops. Match each way to its weak spot.",
     "pairs": [
      [
       "From a system",
       "Only knows what was booked"
      ],
      [
       "Automatic measuring",
       "Sees that something stops, not why"
      ],
      [
       "By hand",
       "Gets forgotten when busy"
      ]
     ],
     "why": "A system only knows what someone has entered. A counter on the machine sees that it stops, but not why. A person often does know, but does not always write it down when it is busy. That is why you sometimes combine two."
    },
    {
     "kind": "all",
     "q": "In a warehouse and on a production line, staff round every duration to five minutes. Which questions can you answer well enough with times that rough? Select all that apply.",
     "options": [
      "Did changing a roll go from seven to five minutes?",
      "Which of our three loading doors has by far the most waiting time?",
      "Is our downtime mostly breakdowns or waiting for material?",
      "How often does the belt stop for less than a minute?"
     ],
     "answers": [
      "Which of our three loading doors has by far the most waiting time?",
      "Is our downtime mostly breakdowns or waiting for material?"
     ],
     "why": "Large differences survive rounding. A difference of two minutes and stops under a minute disappear in it."
    },
    {
     "kind": "match",
     "q": "You are choosing how to collect data: record everything, take a sample, pull it from the system, or collect for a while until an end date. Which way fits which situation?",
     "pairs": [
      [
       "Every leak must be followed up the same day",
       "Record everything"
      ],
      [
       "Knowing roughly where the waiting time is",
       "Take a sample"
      ],
      [
       "Departure dates that are already booked",
       "Pull from the system"
      ],
      [
       "A one-off search for a cause",
       "Agree an end date"
      ]
     ],
     "why": "If you have to act on every leak, none may be missing. For a rough picture a part is enough. What is already booked does not need writing down again. And a search is over once you know the cause, so you agree an end."
    }
   ],
   "situation": {
    "scene": "At a grid operator (made-up example) the manager wants to know why fault crews are sometimes on the road for a long time. He proposes that all technicians from now on enter every trip with start, end and reason in an app, with no end date.",
    "ask": "What do you advise?",
    "model": "I would ask what he wants to use it for. Start and end times of trips are probably already in the planning; we take them from there. We do not use gps data from the vans without talking to the works council first. We ask for the reason only on a sample of the long trips, with a short list, spread over crews and shifts, and we agree now that it stops after six weeks.",
    "rubric": [
     "Uses what is already recorded for the times",
     "Proposes a fair sample for the reason",
     "Agrees an end or a review in advance"
    ],
    "pushback": {
     "lines": [
      "With a sample I miss cases. I want to see everything.",
      "An end date is a waste. Soon I will need the figures again."
     ],
     "model": "To know where the time usually goes, you do not need every trip; a fair sample shows that and spares your technicians. If there is a kind of case you always have to know about, we record that separately. And instead of stopping, we can decide together after six weeks whether it carries on.",
     "rubric": [
      "Explains when a part is enough and when not",
      "Names the burden on the technicians",
      "Holds on to a moment to decide"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you choose between by hand, from the system and a sample.",
   "terms": [
    {
     "term": "Sample",
     "def": "A part of the cases that you look at in order to say something about the whole."
    },
    {
     "term": "Automatic measuring",
     "def": "A machine or sensor records by itself what happens, with the time."
    },
    {
     "term": "Review date",
     "def": "The moment, agreed up front, when you check whether a collection is still needed and still right."
    }
   ]
  },
  {
   "id": "perf.data.burden",
   "gist": "Add up what forms cost together, ask who uses them, be honest about the purpose and let the right person stop them.",
   "title": "When recording becomes a burden",
   "pre": [
    {
     "q": "A workshop uses eleven forms. Now and then a form is added, but an old one is hardly ever abolished. What is usually the reason?",
     "options": [
      "Laws and customers simply make most of those forms compulsory",
      "Technicians like to record at length what they have done that day",
      "Adding is easy and nobody has been appointed to remove them",
      "Paper is cheap, so a form costs the company nothing"
     ],
     "answer": "Adding is easy and nobody has been appointed to remove them",
     "why": "A new field feels careful; removing one feels like a risk and is rarely anyone’s task. Some may be compulsory, but rarely all."
    }
   ],
   "parts": [
    {
     "id": "stays",
     "title": "Why forms stay",
     "teach": [
      "A form is born after an incident, an audit or a complaint. Someone adds a field, nobody ever takes one away. After a few years a technician fills in the same thing three times per job.\n\nSo add up the recording burden once: how many minutes each time, how often, by how many people. It remains an estimate, but it makes the conversation concrete.",
      "There is a second price. Someone who fills in boxes on every job without seeing the use often fills in the useful ones on autopilot too. Like the rest of this lesson, this is practical experience and not tested research."
     ],
     "why": [
      "Adding feels careful and is one person’s act. Removing feels like a risk, and usually nobody has been appointed to do it.",
      "Nobody shares out attention neatly per field. Filling in becomes one action that has to be over as fast as possible."
     ],
     "simpler": [
      "Think of your key ring. Now and then a key is added and one rarely comes off. After years you carry keys for doors that no longer exist.",
      "Think of the terms you click away online. Because there are so many, you also skip the one that does matter."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "who",
     "title": "Who benefits from it",
     "teach": [
      "For each form, preferably each field, find out who uses it. Do not ask “is this useful?”, because then everyone says yes. Ask: when did you last use this, and for what?\n\nAlso look at who has the work and who has the benefit. A technician who fills in a report he never sees gets nothing back for it.",
      "If the owner of a report agrees, you can stop sending it round for a while and see who asks for it. Do it long enough: for a quarterly report one month says nothing. The recording carries on. If the report may be compulsory, have that checked first."
     ],
     "why": [
      "You can think up a general use for anything. A concrete use with a moment either exists or it does not.",
      "If nobody asks for it, that is a sign, not yet proof. So you keep recording: a gap in the data cannot be filled later."
     ],
     "simpler": [
      "Think of things in the attic. If you ask whether something might still be handy, everything may stay. If you ask when you last took it out, you get an honest answer.",
      "Think of a magazine subscription. Leave it off the table for a while and see whether anyone looks for it. You can still cancel the subscription after that."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "fear",
     "title": "What people are afraid of",
     "teach": [
      "People wonder what happens with what they fill in. Will I be held to my minutes? Does my boss see how often I got something wrong? Whoever fears that fills in cautiously: rounder, better or not at all.\n\nAsk about it. Say honestly what the data are for, who sees them and what you will not do with them. Promise nothing you cannot keep.",
      "If a record touches what people do personally, first check with the works council and on privacy; the lesson on measuring people’s work in the Measure module goes into that."
     ],
     "why": [
      "A promise that breaks later also costs you every record that follows. So a limited commitment that holds is worth more than a broad one.",
      "Data about persons fall under rules and employee participation that a team leader or consultant cannot set aside on their own."
     ],
     "simpler": [
      "Think of a neighbour asking what time you get home. If you do not know why, you stay vague. If he says he has a parcel for you, you simply answer.",
      "Think of taking photos at someone else’s party. Before you share them, you ask whether that is allowed. You do not decide that on your own."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "drop",
     "title": "Stopping, and who decides",
     "teach": [
      "Stopping is a decision for the process owner, not for whoever is fed up with it. First ask per form whether it is a compulsory record: does a law, a customer or a standard the company is certified against require this? Have it checked by whoever covers quality or safety, with the requirement attached. “The audit wants it” is not proof yet.",
      "For the rest: stop, merge or shorten. Write down what stops, why, and when you will look back. Also take the blank copies out of the drawer. Keep completed forms for as long as required."
     ],
     "why": [
      "A compulsory record that falls away is often only noticed at an audit or after an accident, and by then the gap can no longer be filled.",
      "A recorded stop with a moment to look back can be reversed. That makes it safer for the owner to say yes."
     ],
     "simpler": [
      "Think of an old wall at home that you want to knock down. First you ask someone who knows whether it carries anything. That you find it ugly says nothing about that.",
      "Think of clearing out your wardrobe. You put doubtful items in a box with a date on it. If you miss nothing, the box goes; otherwise you take it back."
     ],
     "example": {
      "kind": "faded",
      "text": "Example at a grid operator (made up). At every substation visit technicians fill in four forms: a safety check, an inspection report, a time record and a list of “particulars”, introduced years ago after a fault. Address and date are on all four. Nobody knows who still reads the fourth. A team leader wants to drop everything except the time record.",
      "ask": "What do you do with each of the four, and who decides?",
      "reveal": "Safety check and inspection report: first have safety or quality look up the requirement; if they are compulsory, at most shorten them. Time record: check the requirement here too, because an employer must record working hours; then find out who uses the rest. Do not keep all of it just because the team leader wants to. Particulars: ask who used the list last; if that turns up nothing and nobody requires it, stop it with a date to look back. Address and date once only. The process owner decides."
     },
     "ask": [
      "r3",
      "c2"
     ],
     "model": {
      "id": "perf.data.burden.drop",
      "after": 1
     }
    }
   ],
   "said": "What you hear on the floor: “Another form. Who actually reads that?”",
   "recall": [
    {
     "q": "A maintenance chief says: “That form only takes four minutes, what are we talking about?” What is your strongest reaction?",
     "options": [
      "Propose dropping half of the fields straight away",
      "Add up with him how often it is filled in and by how many people",
      "Ask whether the technicians would rather fill the form in on a tablet",
      "Leave it, because four minutes per job is too little to make a fuss about"
     ],
     "answer": "Add up with him how often it is filled in and by how many people",
     "why": "Four minutes seems nothing until you add them up. Dropping or digitising comes only once you know what it costs and who uses it."
    },
    {
     "q": "You ask around about a daily checklist. Which answer shows best that the list is really used?",
     "options": [
      "The quality manager says it is really important to have something like it",
      "The auditor said two years ago that it looked tidy",
      "On Tuesday the team leader had a clamp replaced because of the list",
      "The operators fill it in fully and on time, day after day, without grumbling"
     ],
     "answer": "On Tuesday the team leader had a clamp replaced because of the list",
     "why": "That is a concrete use with a moment. Importance, an old compliment and faithful filling in do not say anyone does something with it."
    },
    {
     "q": "Technicians note their travel time per job. The figures are suspiciously alike. One says: “Before you know it we get blamed for it.” What is the best thing to do?",
     "options": [
      "Find out who sees the times and why, and discuss that",
      "Promise that nobody will be blamed for these figures",
      "Explain what you yourself need the travel times for",
      "Take the travel time from the vans’ gps from now on"
     ],
     "answer": "Find out who sees the times and why, and discuss that",
     "why": "His worry is what others do with the times. You have to know that first; explaining your own purpose is then not enough, and a broad promise is often one you cannot keep. With gps the technicians no longer fill in the travel time themselves but are tracked, which needs the works council first."
    },
    {
     "q": "A team leader wants to drop a weekly inspection list that nobody reads. A colleague says: “The customer requires it.” What do you do?",
     "options": [
      "Keep the list for good, because with a possible customer requirement you take no risk",
      "Drop the list and wait to see whether the customer asks for it on a visit",
      "Let the technicians vote on whether the list still adds anything to their work",
      "Have the requirement looked up in the contract and keep the list running until then"
     ],
     "answer": "Have the requirement looked up in the contract and keep the list running until then",
     "why": "A rumour is not a requirement, but it may be true. Looking it up costs little; a missing compulsory record cannot be made up later."
    }
   ],
   "practice": [
    {
     "kind": "all",
     "q": "You estimate how much working time an inspection form costs. Which items do you count? Select all that apply.",
     "options": [
      "How many minutes filling it in takes",
      "How often it is filled in per week",
      "How long the form has existed",
      "How many people fill it in",
      "How neat the layout of the form is"
     ],
     "answers": [
      "How many minutes filling it in takes",
      "How often it is filled in per week",
      "How many people fill it in"
     ],
     "why": "Four minutes, ten times a week, by five people: that is more than three hours. How old a form is, or how neat it looks, costs nobody any time."
    },
    {
     "kind": "match",
     "q": "You ask technicians to write something down for every job from now on. They are worried. Match each situation to a fitting, honest response.",
     "pairs": [
      [
       "A technician asks who sees his lines",
       "Name who has access"
      ],
      [
       "He asks why you want to know this",
       "Name the question it answers"
      ],
      [
       "He asks whether it goes into his review",
       "Commit only to what you can keep"
      ],
      [
       "Your list tracks what each person does",
       "Check works council and privacy first"
      ]
     ],
     "why": "“Don’t worry” does not help someone who asks a real question. Answer what he asks, and promise nothing about his review that someone else can undo later. If your list follows one person, it holds personal data. Then first check what is allowed."
    },
    {
     "kind": "order",
     "q": "In a workshop technicians fill in more and more forms, and nobody knows what for any more. You want to drop some of them. Put the steps in the right order.",
     "items": [
      "List all the forms and how often they are filled in",
      "Find out for each form on that list who uses or requires it",
      "Let the manager in charge decide from that what stops",
      "Remove what stops and look back on the agreed date"
     ],
     "why": "Without a list you overlook forms. If you do not know who uses or requires a form, you may drop something the customer demands. That is why the decision comes after that. Looking back shows whether anyone misses the form."
    }
   ],
   "situation": {
    "scene": "In the maintenance office of a parts manufacturer (made-up example) technicians complain that they lose half an hour to lists at the end of the day. The department head asks you: “Just tell me which ones I can throw away.”",
    "ask": "What do you do?",
    "model": "I would not point at any straight away. I walk along for a day, count the time and frequency per list, and ask for each list who used it last and for what. Safety and quality look up what is compulsory. Then I give the department head a proposal: stop, merge, shorten, with a date to look back.",
    "rubric": [
     "Measures the burden and looks for the use per list",
     "Has obligations checked before anything disappears",
     "Lets the owner decide and plans a look back"
    ],
    "pushback": {
     "lines": [
      "I have no time for a study. You are the expert, name three.",
      "If something is missing at the audit, I am the one who pays."
     ],
     "model": "Precisely because you are the one held to account, I do not want to guess. I need you to let me walk along for a day, plus an hour from someone in quality. This week you get the first lists that can safely stop or be merged, with the reason. Who at quality can I ask?",
     "rubric": [
      "Acknowledges his risk and time pressure",
      "Insists on checking before dropping",
      "Promises a small, quick first result"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you clear out forms without losing a compulsory one.",
   "terms": [
    {
     "term": "Recording burden",
     "def": "The working time and attention that all forms together ask of people."
    },
    {
     "term": "Process owner",
     "def": "The person responsible for the work process, who decides what gets recorded in it."
    },
    {
     "term": "Compulsory record",
     "def": "Recording that a law, customer or standard requires, and that you cannot stop on your own."
    }
   ]
  },
  {
   "id": "perf.data.error",
   "gist": "A number can be off to one side or off to both sides; more data only helps with the second.",
   "title": "Every number is a little off",
   "pre": [
    {
     "q": "A team rounds each stoppage down to five minutes. The manager says: “Collect six months instead of one, then it averages out.” Is that right?",
     "options": [
      "Yes, with that many stops the rounding errors cancel out",
      "Yes, if the team does not change its habit",
      "No, the errors point the same way, so the gap stays",
      "No, after six months nobody remembers how they were rounded"
     ],
     "answer": "No, the errors point the same way, so the gap stays",
     "why": "Rounding down pulls each number in one direction. More numbers like that give the same average, still too low."
    }
   ],
   "parts": [
    {
     "id": "ways",
     "title": "Two ways to be off",
     "teach": [
      "A number can be off in two ways. Sometimes it is always off to one side: round a stop down and you write too little. That is called bias. Sometimes it is high, then low, because someone guesses from memory. That is noise.\n\nIn the drawing each stop really takes 12 minutes. Each dot is one stop as written down; further right is longer. Dots on top of each other were written down as the same length. The line is the true value, not a target.",
      "These are ordinary things. Someone who rounds or guesses on a busy shift does nothing wrong. The question is not who did it, but which way the number leans and whether that matters for what you want to do with it."
     ],
     "why": [
      "The two kinds ask different things of you. So first find out which one you are looking at.",
      "If you look for someone to blame, people write down what sounds good. Then you no longer see the error."
     ],
     "simpler": [
      "Think of a clock that runs five minutes slow. It is wrong to the same side each time. Someone who guesses the time is sometimes ahead and sometimes behind.",
      "Think of a cook who salts by eye. That is not careless, it is how cooking goes. Once you taste, you know which way to adjust."
     ],
     "pictures": [
      {
       "id": "perf.data.error.dots",
       "alt": "Two dot charts with a line at the true value of 12 minutes. Above, all dots lie to the left of the line; below, they lie on both sides."
      }
     ],
     "ask": [
      "r0",
      "c2"
     ]
    },
    {
     "id": "more",
     "title": "More data does not always help",
     "teach": [
      "More data helps against noise. With many guesses the high ones and the low ones cancel, and the average moves closer to the true value.\n\nAgainst bias, more does not help. If people round down, six months give the same low average as a week, it only looks more certain. You repair bias at the source: by writing things down differently, or by finding out how big it is."
     ],
     "why": [
      "A large number of lines feels convincing. More lines only remove the chance part, not the side the whole lot leans to."
     ],
     "simpler": [
      "Think of a scale that shows a kilo too much. Stand on it ten times and you are very sure of something that is wrong. Only setting it to zero gets rid of it."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "spots",
     "title": "Forget, guess, choose",
     "teach": [
      "Watch three weak spots when people record something. Forgetting: a short stop never reaches the list. Guessing: the operator fills it in from memory at the end of the shift. Choosing: from a list of reasons someone takes the top one, or “other”.\n\nForgetting and rounding down make the downtime too low. Choosing does not change how much downtime you count, but it does change where you think it comes from."
     ],
     "why": [
      "Each of the three asks for a different fix: easier entry, earlier entry or a shorter list of reasons. Note that guessing, too, can lean to one side."
     ],
     "simpler": [
      "Think of keeping track of spending. You forget small amounts, you guess larger ones later, and in doubt you put them under “misc”. The picture that results is not right."
     ],
     "example": {
      "kind": "worked",
      "text": "A made-up parts maker counts the downtime of press 2. The list shows three stops of 10 minutes and one of 30, filled in at a quarter to two. Three have “other” as the reason.\n\nForgotten? There are no short stops on it, so ask whether there were any. Guessed? The round numbers and the single time point that way. Chosen? “Other” says little about the cause.\n\nConclusion: read the minutes as a rough estimate. If there were short stops too, the real downtime is probably higher."
     },
     "ask": [
      "r2",
      "r3",
      "c1"
     ],
     "model": {
      "id": "perf.data.error.spots",
      "after": 0
     }
    }
   ],
   "said": "What you hear on the floor: “I just put in a quarter of an hour or so.”",
   "recall": [
    {
     "q": "A technician writes down his driving time after the shift. One day he guesses too high, the next too low. What kind of error is that?",
     "options": [
      "Noise, because the gap goes up one time and down the next",
      "Bias, because he does not measure the drive with a clock",
      "No error, because over a whole week it comes out at zero",
      "A choosing error, because it is he who decides what to write down"
     ],
     "answer": "Noise, because the gap goes up one time and down the next",
     "why": "Sometimes too high, sometimes too low: an error that goes both ways is called noise. It would be bias if he wrote down too little time after time. That there is no clock does not tell you which of the two it is. And over a week it need not come out at exactly zero."
    },
    {
     "q": "A planner often enters the end date of a job a day late. A colleague wants to measure a year instead of a month to get the lead time sharp. What is the best advice?",
     "options": [
      "Take the year, as the extra day drops out over many jobs",
      "Take the month, as too much changes in the work over a year",
      "Find out which planner is late most often and take it up with them",
      "Find out how often and how much later the date is entered"
     ],
     "answer": "Find out how often and how much later the date is entered",
     "why": "The error goes one way, so more jobs do not remove it. Once you know its size you can allow for it, or change how the date is entered."
    },
    {
     "q": "The downtime list of a line lacks the stops of a few minutes, because nobody writes them down. How do you read the total?",
     "options": [
      "As right on average, since short stops hardly weigh anything",
      "As too low, so as a lower limit of the real downtime",
      "As too high, because the long stops then count for more",
      "As worthless, so set the list aside for now"
     ],
     "answer": "As too low, so as a lower limit of the real downtime",
     "why": "What is missing can only make the total higher. The list stays useful as long as you know there is more."
    },
    {
     "q": "The stops of the night shift are written down as 10, 15 or 30 minutes, one after another. What does that probably tell you?",
     "options": [
      "The times are guessed, so do not read them to the minute",
      "The line has a fixed rhythm, so the stops really take that long",
      "The system counts wrong, so IT must fix it",
      "The night stops are longer, so that is where you start looking"
     ],
     "answer": "The times are guessed, so do not read them to the minute",
     "why": "Round numbers point to guessing from memory. That is normal on a busy night, and it tells you how finely you may read the number."
    }
   ],
   "practice": [
    {
     "q": "A scale or a way of writing things down can be wrong in the same direction every time, for example always a bit low. This is called bias. What is true about it? Select all that apply.",
     "kind": "all",
     "options": [
      "Over a month the gap averages out",
      "More data does not make it disappear",
      "The gap keeps going the same way",
      "It arises when someone crosses things out on purpose",
      "You tackle it where things are written down"
     ],
     "answers": [
      "More data does not make it disappear",
      "The gap keeps going the same way",
      "You tackle it where things are written down"
     ],
     "why": "Bias stays however much you collect, and usually nobody means it. You change something about the writing down."
    },
    {
     "q": "Operators write down themselves when and why the machine stopped. That can go wrong in three ways: forgetting, guessing or choosing badly. Match each example to what goes wrong.",
     "kind": "match",
     "pairs": [
      [
       "A stop of two minutes is written nowhere",
       "Forgetting"
      ],
      [
       "At two o’clock someone fills in the morning from memory",
       "Guessing"
      ],
      [
       "“Other” is clicked out of habit",
       "Choosing"
      ]
     ],
     "why": "What goes wrong also tells you what to change. If a stop is forgotten, make writing it down easier. If people guess, have it filled in sooner. If someone clicks out of habit, a shorter and clearer list of reasons helps."
    },
    {
     "q": "A colleague says: “The operators fill in the times wrong.” What is the best answer?",
     "options": [
      "Then we ask them to fill in the times more carefully from now on",
      "Let’s find out which operator gets the times wrong most often",
      "Let’s look at when they fill them in and what that does to the times",
      "Then we add a fixed extra of ten percent on top of the times they give"
     ],
     "answer": "Let’s look at when they fill them in and what that does to the times",
     "why": "Often it comes down to the moment and the form. Asking for care changes neither, a fixed extra is a guess and hunting for a culprit makes people guarded."
    }
   ],
   "situation": {
    "scene": "At a made-up grid operator, technicians fill in the week’s travel time on Friday, in whole hours. Your team leader wants to use the figures for the new planning and says: “There are hundreds of lines, so it averages out.”",
    "ask": "What do you say?",
    "model": "Many lines help against chance differences, not against an error that goes one way. Whole hours on a Friday point to guessing, and I don’t know yet which way. Shall we write down a few trips on the day itself for a week and lay them next to these? That is not about the technicians, it is how the filling in is set up now.",
    "rubric": [
     "Explains that more lines do not remove bias",
     "Proposes a small check to see the direction",
     "Does not make the technicians suspects"
    ],
    "pushback": {
     "lines": [
      "So you’re saying my technicians can’t estimate.",
      "I won’t get them to do a week of extra notes."
     ],
     "model": "No, after a week anyone guesses roughly, me too. What matters is which way it falls. Let’s keep it small: a few trips, departure and arrival, and afterwards they see what it means for their own planning. Who among them would be willing to try?",
     "rubric": [
      "Says that rough guessing is normal",
      "Keeps the check small",
      "Shows what the technicians get out of it"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why six more months of data do not remove bias.",
   "terms": [
    {
     "term": "Bias",
     "def": "A gap that goes the same way each time."
    },
    {
     "term": "Noise",
     "def": "Chance differences that come out higher one time and lower the next."
    }
   ]
  },
  {
   "id": "perf.data.twoway",
   "gist": "Check a number from the system to the floor and from the floor to the system; the second way finds what is missing.",
   "title": "Checking a number both ways",
   "pre": [
    {
     "q": "You are checking whether the system is right. You take lines from the system and find out for each what really happened. Which error will you never find that way, however many lines you check?",
     "options": [
      "That a job has been put into the system twice by mistake",
      "That the end time of a job has been entered wrongly",
      "That a job is marked done while people are still on it",
      "That work was done which never made it into the system"
     ],
     "answer": "That work was done which never made it into the system",
     "why": "You always start from a line. Work that never got in has no line to start from."
    }
   ],
   "parts": [
    {
     "id": "back",
     "title": "From system to floor",
     "teach": [
      "This check is also in the lesson Why data can lie: take a few lines from the system and find out whether it happened that way. That is the first direction, system to floor. It finds lines that are wrong: a wrong time, a double report, a job marked done while people are still working on it.\n\nWhat was never entered you do not find this way. After all, you start with what is already there."
     ],
     "why": [
      "A line in the system looks like a fact. Only next to reality do you see whether it is one."
     ],
     "simpler": [
      "Think of your grocery receipt. You go down the lines: is this really in your bag? That finds an item rung up twice, but not what the till forgot."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "missing",
     "title": "From floor to system",
     "teach": [
      "The second direction, floor to system, starts at the workplace. Watch for a while, or take a source outside the system, such as a logbook, the call records or a paper job sheet. Note what you see happen and then look up whether it was recorded. What you cannot find is what is missing.",
      "The table shows for each direction where you start, what you look up and what you find. Keep it small, half a shift for instance. Say beforehand that you are checking the recording and not the people. Accountants also check both ways; using this for figures from the floor is our own translation."
     ],
     "why": [
      "This direction starts from what really happens. That way something can turn up that is in no list at all.",
      "Without an explanation, watching feels like supervision. Then people behave differently and you are checking a performance."
     ],
     "simpler": [
      "Think of guests at a party. You see who is inside and look for their name on the list. That finds who is there but was never written down.",
      "Think of a driving lesson. The instructor says in advance that he is watching your mirrors. You know what it is about and need not worry."
     ],
     "pictures": [
      {
       "id": "perf.data.twoway.directions",
       "alt": "Table with the two directions: where you start, what you look up and what you find."
      }
     ],
     "ask": [
      "r1",
      "c2"
     ]
    },
    {
     "id": "lean",
     "title": "Which way it leans",
     "teach": [
      "With each difference, note which way it goes. If stops are missing, the downtime on the board is too low. If a job is in twice, the count is too high. In a total, both ways is less serious than one way.\n\nWith a small sample (a part of the cases) you read the direction, not a sharp percentage. Write down what you found, with the count, such as: 3 of the 12 stops seen were not entered.",
      "If a number turns out wrong, tell your own project lead and agree who reports it to the person who looks after the number. Change nothing in the system yourself; who may do that is in the lesson Who may change a number? Do not make it a reproach to whoever enters it."
     ],
     "why": [
      "The direction says whether the number on the board looks better or worse than the work. You need that to read it.",
      "That way the error reaches someone who can act on it. Changing it quietly yourself shows nobody that the number was wrong."
     ],
     "simpler": [
      "Think of counting the till at the end of the day. A euro over one day, a euro short the next: that is not bad. If it is short every time, you want to know where the money goes.",
      null
     ],
     "example": {
      "kind": "worked",
      "text": "A practice example at a made-up parts maker: the downtime of line 3.\n\nSystem to floor: ten lines followed up, nine are right, one is in twice.\nFloor to system: a morning of watching, twelve stops seen, nine found again. The three that are missing took a few minutes each.\n\nThe double line makes the number a little too high, the missed short stops make it too low. After talking to your project lead, you ask whoever looks after the number to add: short stops are missing."
     },
     "ask": [
      "r2",
      "c0",
      "c1"
     ]
    },
    {
     "id": "again",
     "title": "Repeat it now and then",
     "teach": [
      "A check holds for the moment you do it. After that all sorts of things change: a new crew, a different form, a busy period, or a number that suddenly matters. So repeat the check now and then, once a quarter for instance and after such a change. Agree who does it.\n\nPick different moments each time, a night shift or a busy day too."
     ],
     "why": [
      "The way things are recorded changes slowly, without anyone noticing. If you do not look for a year, you steer by an old picture."
     ],
     "simpler": [
      "Think of the tyres of a car. Pumping them once is not enough. You look now and then, and certainly before a long drive or after hitting a kerb."
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "What you hear on projects: “We checked it, what’s in there is right.”",
   "recall": [
    {
     "q": "You take ten reports from the fault system and phone the technicians. Nine happened that way, one is in there twice. What have you checked?",
     "options": [
      "Whether the faults that occurred ended up in the system",
      "Whether what is in the system really happened that way",
      "Whether the technicians close their reports at the agreed time",
      "Whether the system keeps old reports"
     ],
     "answer": "Whether what is in the system really happened that way",
     "why": "You went from a line to the work. A fault that was never reported was not among your ten."
    },
    {
     "kind": "best",
     "q": "At a grid operator urgent jobs are reported by phone. After that someone has to put them in the system. Which check is best at finding the urgent jobs that are missing there?",
     "options": [
      "Phoning the technician about a few urgent jobs from the system",
      "Comparing the number of urgent jobs with last year’s",
      "Asking the technicians whether their urgent jobs are in the system",
      "Laying the list of incoming calls next to the system"
     ],
     "answer": "Laying the list of incoming calls next to the system",
     "close": "Asking the technicians whether their urgent jobs are in the system",
     "why": "The call list arises outside the system, so it also shows the job that never got in. Asking helps when there is no second source, but you cannot rely on someone’s memory. You do not find a missing sock by looking in the drawer either: you start at the laundry."
    },
    {
     "q": "For a morning you compare what you see with the board. Four short stops are not on it, and one stop is on it twice. What do you best report to the team leader?",
     "options": [
      "The downtime is probably higher than the board shows",
      "The board is wrong, so for now we cannot use it",
      "There are four too few and one too many on it, so it is not so bad",
      "The operators enter stops sloppily, so we have to say something about it"
     ],
     "answer": "The downtime is probably higher than the board shows",
     "why": "Four stops are missing and there is just one too many, so the board looks too good. If he knows which way it leans, he can still use the board, and make short stops easier to enter. Blaming people just gets you fewer reports."
    },
    {
     "q": "In March you checked whether the times one crew writes down are right. After that a new crew takes over, with a different form. What do you do with the March result?",
     "options": [
      "That result still holds, because the check has been done",
      "It lapses, and the number comes off the board until next year",
      "You check again, because the way of recording has changed",
      "You add the error of March to the new figures from now on"
     ],
     "answer": "You check again, because the way of recording has changed",
     "why": "Another crew and another form can bring other errors. The old result says nothing about them."
    }
   ],
   "practice": [
    {
     "q": "You want to know whether everything that happens on the floor also gets into the system. Put the steps of this check in the right order.",
     "kind": "order",
     "items": [
      "Tell the crew what you are going to do and why",
      "Watch for half a shift and note what happens",
      "Look up in the system what you noted",
      "Write down what is missing there and which way the number leans"
     ],
     "why": "Tell them first, or the crew thinks you are checking them and may work differently from normal. After that you need your own notes to have something to look up. Only after looking it up do you know what is missing, and whether the number is too high or too low."
    },
    {
     "q": "You are producing figures on jobs and downtime and find three kinds of error in the data. Match each error to what it does to the figure.",
     "kind": "match",
     "pairs": [
      [
       "A job is in the system twice",
       "The number of jobs is too high"
      ],
      [
       "Short stops were not entered",
       "The downtime is too low"
      ],
      [
       "An end time is sometimes earlier, sometimes later than real",
       "The duration is off both ways"
      ]
     ],
     "why": "Double adds, missed takes away, and guessing goes both ways."
    },
    {
     "q": "You suspect that not all faults and jobs are in the maintenance system. What can you use to find the ones that are missing? Select all that apply.",
     "kind": "all",
     "options": [
      "Watching at the workplace",
      "The logbook of the breakdown service",
      "A chart from the system covering a year",
      "The paper job sheets of a day",
      "An extract from the same system"
     ],
     "answers": [
      "Watching at the workplace",
      "The logbook of the breakdown service",
      "The paper job sheets of a day"
     ],
     "why": "Those three arise outside the system. An extract and a chart show what is in it, not what is missing."
    }
   ],
   "situation": {
    "scene": "At a made-up grid operator, the system says 96 percent of faults were fixed within the agreed time. The manager says: “We went through that last month: twenty reports, and they were right.”",
    "ask": "What do you say?",
    "model": "Good, then we know that what is in there is probably right. We don’t yet know what is not in there. Shall I lay one week of calls to the fault line next to the system, to see whether every fault is in it? That takes me a morning.",
    "rubric": [
     "Values the check that has been done",
     "Proposes going from a source outside the system to the system",
     "Keeps it small and concrete"
    ],
    "pushback": {
     "lines": [
      "Why would anything not be in there? Reporting is compulsory.",
      "And if a few are missing, so what?"
     ],
     "model": "Compulsory does not mean it works out on a busy night, and that is nobody’s fault. If a few are missing, I want to know whether they are the long faults, because then 96 looks too good. If they are random ones, we can use the number with a short caveat.",
     "rubric": [
      "Makes no reproach of the missing reports",
      "Explains which way the number could lean",
      "Says what you do with each outcome"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why a check that starts in the system does not find what is missing.",
   "terms": [
    {
     "term": "System to floor",
     "def": "Checking lines from the system against the work itself: did this happen?"
    },
    {
     "term": "Floor to system",
     "def": "Looking up in the system what you see happen: was this recorded?"
    }
   ]
  },
  {
   "id": "perf.data.goodenough",
   "gist": "Put the possible error next to the decision: if the error does not change the decision, the number is good enough.",
   "title": "Good enough to steer by?",
   "pre": [
    {
     "q": "The board says 78 percent. Below 90 there will be an action. The number may be a few points off. What does that mean for the action?",
     "options": [
      "Repair the number first, as you cannot work with a gap in it",
      "The action goes ahead, as a few points more still do not reach 90",
      "The action waits until you know how many points the gap really is",
      "The action is dropped, as the gap could also make the number higher"
     ],
     "answer": "The action goes ahead, as a few points more still do not reach 90",
     "why": "A few points change nothing about what you do here. You may repair it, but the action need not wait."
    }
   ],
   "parts": [
    {
     "id": "beside",
     "title": "The error next to the decision",
     "teach": [
      "A number need not be perfect, but it must be good enough for what you do with it. Take an action line of 90, and a number that may be 3 points off.\n\nIf it says 78 on the board, the true value is 75 to 81. It stays below: the error does not matter. If it says 91, that is 88 to 94. The true value can be below: the error does matter.",
      "And a check without errors is no proof. Draw 20 lines by lot, not the top ones. If none is wrong, up to about 15 in 100 in the whole file can still be wrong. It says nothing about missing lines. More in the lesson Measuring before concluding."
     ],
     "why": [
      "That way your time goes to errors that change something. The other errors need nothing from you right now.",
      "A small sample can easily miss errors. Finding nothing is different from nothing being wrong."
     ],
     "simpler": [
      "Think of a bridge with three metres of clearance. If your lorry is two metres high, a centimetre does not matter. If it is nearly three, you want to know exactly.",
      "Think of apples in a crate. You pick up a few and they are sound. That is good news, but a rotten one may still lie at the bottom."
     ],
     "pictures": [
      {
       "id": "perf.data.goodenough.range",
       "alt": "Table: at 78 the number stays below the action line of 90, at 91 it can be below it."
      }
     ],
     "ask": [
      "r0",
      "c0",
      "c2"
     ]
    },
    {
     "id": "choices",
     "title": "Four choices",
     "teach": [
      "You have four choices. Use it: the error does not change the decision. Use it with a caveat: the reader must know something. Repair it first: the error can turn the decision round and can be fixed. Stop showing it: it cannot be fixed and sends people wrong.\n\nAs an adviser you propose the choice; whoever looks after the number decides. Not showing it is a choice too: a number that stays up keeps counting."
     ],
     "why": [
      "Without the four choices it stays at “the data aren’t right”, and either nothing happens or it all just carries on."
     ],
     "simpler": [
      "Think of a fuel gauge that acts oddly. You can trust it, remember that it reads high, have it fixed, or ignore it and count the kilometres."
     ],
     "ask": [
      "r1",
      "c1"
     ],
     "model": {
      "id": "perf.data.goodenough.choices",
      "after": 0
     }
    },
    {
     "id": "note",
     "title": "Writing a caveat",
     "teach": [
      "A good caveat says three things: what may be wrong, which way the number leans and what that means for the decision. For example: “Short stops are missing, so the real downtime is higher. Line 3 is already over the limit, so this changes nothing about the decision to tackle it.”\n\nPut it with the number itself, not in an appendix. “Data may be inaccurate” helps nobody."
     ],
     "why": [
      "The reader decides with what he sees. If the warning is somewhere else, he decides without it."
     ],
     "simpler": [
      "Think of a slip of paper on a coffee machine. “May be broken” says little. “Gives no change, pay the exact amount” tells you what is wrong and what to do."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "engineer",
     "title": "Questions for the engineer",
     "teach": [
      "If the number comes from a gauge, such as a calliper or a sensor, you are not the expert. Ask questions. When was the gauge last checked? Do two people get the same value on the same product? How large is the measurement error compared with the margin we decide on?\n\nThe engineer explains what the answers mean technically. More in the lesson Gauge studies beyond the headline number."
     ],
     "why": [
      "With these questions you help him put the error next to the decision, without taking over his trade."
     ],
     "simpler": [
      "Think of the garage. You need not understand the engine to ask when this was checked, how sure they are and whether it matters for your trip."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "five",
     "title": "Five questions for any number",
     "teach": [
      "When someone shows you a number, ask five questions.\n\n1. Where does it come from?\n2. What counts, and what does not?\n3. What is missing?\n4. Which way would a mistake pull the number?\n5. Which decision hangs on it, and would the mistake change that decision?\n\nThis is a handy list from practice, not tested in research. How to check a number you send to the board yourself is in the lesson Who owns the definition? of the module Indicators that steer."
     ],
     "why": [
      "The last question makes the other four useful: an error matters if it changes what you do."
     ],
     "simpler": [
      "Think of buying a used car. You ask where it comes from, what is included, what is missing, what looks better than it is and whether that changes your choice."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. A maintenance manager shows you: 92 percent of preventive maintenance is on time. If it drops below 90, he asks for more people. You find that a job with a moved date counts as on time, and that this concerns about 5 in 100 jobs.",
      "ask": "Which of the four choices fits, and what do you put in the caveat?",
      "reveal": "Repair it first: from now on count against the first planned date. Until then, use it with a caveat. If all 5 of those jobs were late, it is 87 and not 92.\n\n“Jobs with a moved date now count as on time. The real figure may be around 87, below the limit of 90. Do not decide yet that no extra people are needed.”"
     },
     "ask": [
      "r4",
      "c3"
     ],
     "model": {
      "id": "perf.data.goodenough.five",
      "after": 0
     }
    }
   ],
   "said": "What you hear on projects: “The figures aren’t quite right, but they’re what we have.”",
   "recall": [
    {
     "q": "If on-time delivery falls below 95 percent, the team steps in. The board now says 96, but that number may be a few points off. What do you tell the team?",
     "options": [
      "96 is above the line, so nothing needs to happen now",
      "There is an error in the number, so you cannot decide with it",
      "A few points is not much, so treat 96 as a firm result",
      "The real number may be below 95, so find out if 96 is too high"
     ],
     "answer": "The real number may be below 95, so find out if 96 is too high",
     "why": "If the number is two points too high, it is really 94 and the team has to step in. So the error can turn the decision round. Had the board said 80, a few points would not have mattered: you would step in anyway."
    },
    {
     "q": "A team chooses which work goes first from an overview of waiting time per crew. The data of one crew is missing and will not come any more. What do you do with the overview?",
     "options": [
      "Stop showing it, and tell the team why it is gone",
      "Keep using it, since figures for some crews beat nothing",
      "Show the overview with a footnote, and keep choosing by it",
      "Fill in an estimate yourself for the crew that is missing"
     ],
     "answer": "Stop showing it, and tell the team why it is gone",
     "why": "The team cannot see how long that crew’s work has been waiting, so it ends up last although it may be urgent. A footnote does not solve that: people read the overview and choose by it anyway. An estimate of your own looks like a measurement and steers just as wrongly."
    },
    {
     "q": "The board will show how many hours the line stood still this week. Nobody enters the short stops. Which sentence do you put next to the number, so that the reader understands it correctly?",
     "options": [
      "The data on downtime may be inaccurate in some respects",
      "People are working hard at the moment on the entering of short stops",
      "Short stops are missing, so the real downtime is higher than this",
      "The number comes from the fault system, extract of Monday"
     ],
     "answer": "Short stops are missing, so the real downtime is higher than this",
     "why": "The reader now knows what is missing and that the real downtime is higher. That there are “inaccuracies”, or that people are working hard on it, doesn’t help: he still doesn’t know whether the number is too high or too low."
    },
    {
     "q": "An engineer measures a part. One dimension is 0.1 millimetres inside the limit. If it is really bigger than that limit, the part has to be rejected. Which question do you ask the engineer?",
     "options": [
      "Can you measure it again, until it falls well inside the limit?",
      "How far off can your measurement be: more or less than 0.1 millimetres?",
      "Could we widen the limit a little, so that the part fits inside it?",
      "Are you sure that the operator has made this part correctly?"
     ],
     "answer": "How far off can your measurement be: more or less than 0.1 millimetres?",
     "why": "If the measurement can be off by more than 0.1 millimetres, you do not know whether the part is good. How far off a measurement can be is called the measurement error. Measuring again until it fits, or moving the limit, does not make the part any better."
    },
    {
     "q": "A supplier shows 99 percent on time and you have to decide whether you can build on it. Which question gets you furthest?",
     "options": [
      "How many deliveries is this year’s number based on?",
      "Do you count in the same way from month to month?",
      "Who on your side calculated and checked the percentage?",
      "What is counted, and which deliveries are left out?"
     ],
     "answer": "What is counted, and which deliveries are left out?",
     "why": "Perhaps deliveries that were moved on request don’t count, or only complete orders do. Then 99 percent says little about what you will get. The number of deliveries and who calculated it are good to know too, but they don’t reveal such an exception."
    }
   ],
   "practice": [
    {
     "q": "A figure must not drop below 90, or action is needed. Because of measurement error you only know the range the true figure lies in. For which ranges does the error matter for the decision? Select all that apply.",
     "kind": "all",
     "options": [
      "67 to 73",
      "85 to 91",
      "89 to 95",
      "94 to 100",
      "88 to 94"
     ],
     "answers": [
      "85 to 91",
      "89 to 95",
      "88 to 94"
     ],
     "why": "In those three the limit of 90 lies within what is possible. The others lie wholly below or above it."
    },
    {
     "q": "A figure a team steers by turns out to be not quite right. What you do with it depends on how much that matters. Match each case to the right choice.",
     "kind": "match",
     "pairs": [
      [
       "The gap does not change the decision",
       "Use it"
      ],
      [
       "The reader must know something to read it well",
       "Use it with a caveat"
      ],
      [
       "The error can turn the decision round and can be fixed",
       "Repair it first"
      ],
      [
       "Cannot be repaired and sends people the wrong way",
       "Stop showing it"
      ]
     ],
     "why": "If the decision stays the same, you can use the number. If a reader may misunderstand it, a caveat helps. If the decision might turn round, you repair the number first. If that cannot be done and the number sends the team the wrong way, no number is better."
    },
    {
     "q": "You have checked 20 job sheets picked at random and found no error. What is best to tell the manager?",
     "options": [
      "We found nothing, but a share of the sheets may still be wrong",
      "This proves that the recording is good, so the checking can now stop",
      "Twenty sheets say nothing, we must go through the whole pile",
      "The share of errors is zero, so we can put that on the board"
     ],
     "answer": "We found nothing, but a share of the sheets may still be wrong",
     "why": "Twenty good sheets is good news, but not proof. Say one in twenty sheets is wrong. Then more than one time in three you will still draw twenty good ones. Whether twenty is enough depends on what you are going to decide with the number."
    },
    {
     "q": "A colleague reports: “90 percent of complaints are solved within a week.” Which questions help you decide whether you can steer by it? Select all that apply.",
     "kind": "all",
     "options": [
      "Which decision do you take with this percentage?",
      "Is it higher than last month’s figure?",
      "Which complaints are not counted?",
      "Do other departments have a percentage like this?",
      "Are there complaints that stay out of the system?"
     ],
     "answers": [
      "Which decision do you take with this percentage?",
      "Which complaints are not counted?",
      "Are there complaints that stay out of the system?"
     ],
     "why": "What counts, what is missing and which decision hangs on it tell you whether to steer by it. A comparison does not."
    }
   ],
   "situation": {
    "scene": "On Monday a plant manager wants to decide whether line 2 gets extra maintenance. The board says the line ran 89 percent of planned time, worked out from the stops that were entered. Below 85 it gets more maintenance. You know short stops are not entered.",
    "ask": "What do you tell him?",
    "model": "89 looks above the line, but short stops are not in it, so the line ran less than that. I don’t know yet how much less. Shall we watch half a shift this week before you decide on Monday? If we cannot, I will ask whoever runs the board to add: 89 at most, possibly below 85.",
    "rubric": [
     "Puts the error next to the line and the decision",
     "Says which way the error goes",
     "Chooses what happens to the number and makes it concrete"
    ],
    "pushback": {
     "lines": [
      "It says 89, that’s above 85. Done.",
      "Then I won’t trust a single number of yours any more."
     ],
     "model": "89 is what was entered, and the missed stops bring it down. The number is not worthless: read it as an upper limit. If the short stops add up to little, you are right and nothing changes. Shall we look at it together on Wednesday?",
     "rubric": [
      "Explains what the number does tell",
      "Says when the manager is right",
      "Proposes a fixed moment"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds when an error in a number matters.",
   "terms": [
    {
     "term": "Caveat",
     "def": "A short sentence next to a number that says how to read it."
    },
    {
     "term": "Gauge",
     "def": "An instrument you measure with, such as a calliper or a sensor."
    },
    {
     "term": "Action line",
     "def": "An agreed value at which you start doing something."
    }
   ]
  },
  {
   "id": "perf.data.ratings",
   "gist": "A score is a judgement with a number; see who judged and who did not answer before you hang a target on it.",
   "title": "Scores, ratings and surveys",
   "pre": [
    {
     "q": "A department’s tidiness score rose from 3 to 4. In the same month a new auditor arrived. What can you say?",
     "options": [
      "The workplace has improved, because a 4 is higher than a 3",
      "The new auditor is less strict, so the score is not valid",
      "You do not know whether the work or the scorer has changed",
      "The rise in the score is too small to say anything about"
     ],
     "answer": "You do not know whether the work or the scorer has changed",
     "why": "Two things changed at once. The number does not show which of the two moved the score."
    }
   ],
   "parts": [
    {
     "id": "judged",
     "title": "A judgement with a number",
     "teach": [
      "Some numbers you do not count, you give them: an audit score, satisfaction, a risk score. Someone looks, judges and picks a number. A 5S score (how tidy and orderly a workplace is) is such a number.\n\nThe number looks hard, but there is a person in between. With a score like this, ask: who gave it, by which description and when? Without those three you know little about what the number means."
     ],
     "why": [
      "A 3.4 invites you to calculate and compare, while it started as someone’s impression."
     ],
     "simpler": [
      "Think of marking a restaurant. One gives an eight for the same plate that another gives a six. Who gave it belongs with the number."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "scorer",
     "title": "Other person, other score",
     "teach": [
      "If a score changes, the work may be different, or the scorer may be. Have two people score the same places separately. In the drawing (a made-up example) assessor B scores higher than assessor A everywhere. After a change of assessor, a jump then says little.\n\nTest this on site; how big the difference is there you only know after the test. How to test it is in the lesson Do two people say the same?",
      "Make the description sharper: what do you see at a 2 and what at a 4? Practise together on the same spot and talk through the differences. Note with each score who gave it."
     ],
     "why": [
      "As long as two people score the same thing differently, you are partly measuring the scorer.",
      "With the same examples in mind people come closer together, and later you can see who scored."
     ],
     "simpler": [
      "Think of two judges at a diving contest. If one scores higher each time, the result depends on who is sitting there. So they agree beforehand what a good dive is.",
      "Think of sorting laundry. “Dirty” means one thing to one person and another to the next, until you look at a few items together and agree what goes in which basket."
     ],
     "pictures": [
      {
       "id": "perf.data.ratings.scorers",
       "alt": "Horizontal bars: four workplaces, scored by two assessors. Assessor B scores higher at each place."
      }
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "silent",
     "title": "Who did not answer",
     "teach": [
      "A low response rate (the share who filled it in) does not by itself bias a result, and a higher one does not rule bias out. It is often there, though. This is from Groves (2006), on US household surveys. Reading staff and customer surveys that way is our own step.\n\nSo ask: who is missing, and would they answer differently? Think of the night crew or customers who have left."
     ],
     "why": [
      "Bias arises when the silent think differently from those who answer. The percentage itself does not say whether that is so."
     ],
     "simpler": [
      "Think of asking those still there at midnight whether the party was fun. Whoever went home early is not counted, and may have said something else."
     ],
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "talk",
     "title": "Talk or target",
     "teach": [
      "A score like this opens a talk well: what did the auditor see, what does the team think, what is changing? As a target for judging people, it is weak. It then pays to choose the scorer, to tidy up just before the audit or to ask happy customers.\n\nBy rule of thumb, set a target only once scorers agree, the description is fixed and something countable stands beside it. How targets get gamed is in the lesson When the number becomes the goal in the module Behaviour and incentives."
     ],
     "why": [
      "A judgement is easier to influence than a count. The more hangs on it, the more that starts to play a part."
     ],
     "simpler": [
      "Think of a mark for how tidy a child’s room is. As a chat it works fine. Tie pocket money to it and the mess goes under the bed."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. Senior management wants to make the maintenance department’s satisfaction score a target: an average of 8. It is now 7.4, with a 30 percent response, mostly from departments with few faults.",
      "ask": "What do you advise?",
      "reveal": "No target yet. First find out who did not answer, above all the departments with many faults. For now use the score to start a talk with those departments, and put next to it what you can count, such as faults that come back."
     },
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "What you hear on projects: “We’ve gone from a 2.8 to a 3.9.”",
   "recall": [
    {
     "q": "A job’s risk score drops from 12 to 6 after a meeting. What do you want to know before you report that as an improvement?",
     "options": [
      "Whether the score of 6 is below last year’s average",
      "What has changed in the work, and who gave the score",
      "Whether the job with this score has since been marked done",
      "How long the meeting took and who wrote down the agreements"
     ],
     "answer": "What has changed in the work, and who gave the score",
     "why": "A risk score is a judgement. If nothing changed in the work, only the judgement has moved."
    },
    {
     "q": "Two auditors give a score from 1 to 5 for how tidy a workplace is. Sam gives a line a 4, Noor gives the same line a 2 that same morning. What is the best proposal?",
     "options": [
      "Take the average of the two and report that as the score",
      "Let Sam give the score from now on, as he is on the floor most",
      "Scrap the scores, since everyone sees tidiness differently anyway",
      "Score a spot together and describe better what a 2 or a 4 is"
     ],
     "answer": "Score a spot together and describe better what a 2 or a 4 is",
     "why": "The line was the same for both of them that morning. So they mean different things by a 2 and a 4. If they agree on that together, their scores move closer. An average hides the difference, and next time it is back."
    },
    {
     "q": "A different auditor has just started scoring how tidy the workplaces are. At once the scores of all departments are a point higher. Which explanation is the most careful?",
     "options": [
      "The new auditor may score more generously, so do not just compare",
      "The departments have tidied up together, so that may be celebrated",
      "The old auditor was too strict, so add a point to his scores",
      "The jump is chance and will disappear by itself next month"
     ],
     "answer": "The new auditor may score more generously, so do not just compare",
     "why": "A jump across the whole group at once fits a different scorer. You know for sure only when both score the same places."
    },
    {
     "kind": "best",
     "q": "A customer survey has a response of 80 percent and gives an 8.2. What is best to tell senior management?",
     "options": [
      "With 80 percent the 8.2 is reliable enough to steer by",
      "Without a full response the result may not be put on the board",
      "First see who the other 20 percent are and whether they differ",
      "If the response is up on last year, you can build on the 8.2"
     ],
     "answer": "First see who the other 20 percent are and whether they differ",
     "close": "With 80 percent the 8.2 is reliable enough to steer by",
     "why": "You do not know yet who is silent. If it is the unhappy customers, 8.2 is too good. A response of 80 percent is high, and steering by it is right once you have seen that the others do not think differently."
    },
    {
     "q": "A manager wants to give team leaders a target on the tidiness score of their own department. What is the best proposal?",
     "options": [
      "Bring in the target and let team leaders score one another’s department",
      "First make sure scorers give the same score, then set a target",
      "Drop the scores, since a judgement is not a number you can steer by",
      "Bring in the target with a higher norm, so that tidying up pays more"
     ],
     "answer": "First make sure scorers give the same score, then set a target",
     "why": "If one scorer gives a 2 and another a 4, reaching the target depends on who came to look. If team leaders score each other, they may do each other favours or get in each other’s way. A higher norm does not make the judgement any fairer."
    }
   ],
   "practice": [
    {
     "q": "Which numbers are mainly someone’s judgement? Select all that apply.",
     "kind": "all",
     "options": [
      "The satisfaction mark of a customer",
      "The number of faults reported",
      "The seriousness someone gives a report",
      "The risk score of a job",
      "The audit score of a workplace"
     ],
     "answers": [
      "The satisfaction mark of a customer",
      "The seriousness someone gives a report",
      "The risk score of a job",
      "The audit score of a workplace"
     ],
     "why": "Satisfaction, seriousness, risk and an audit score are numbers that someone picks. Another person may give a different number in the same case. Faults you count. That can go wrong too, but the count does not depend on what someone thinks of them."
    },
    {
     "q": "A tidiness score and a satisfaction survey are people’s opinions, put in a number. Match each situation to what you do.",
     "kind": "match",
     "pairs": [
      [
       "Two people give the same spot a different score",
       "Improve the description of the scores and practise together"
      ],
      [
       "A new scorer arrives and the score shoots up",
       "Do not report the rise as an improvement yet"
      ],
      [
       "The night crew hardly filled in the survey",
       "Find out whether that crew would answer differently"
      ]
     ],
     "why": "If the spot is the same and the score is not, the scorers mean different things by the same number. With a new scorer you do not know whether the work got better or the judgement milder. And if the night crew stays silent, theirs may be the very opinion that is missing."
    },
    {
     "q": "An auditor gives every workplace a score from 1 to 5 for tidiness. A team finds that score unfair and wants to stop using it. What is the best proposal?",
     "options": [
      "Stop the score, since a judgement does not convince the team",
      "Keep the score and explain that the auditor knows the trade",
      "Show the score to management from now on and not to the team",
      "Agree together what a 2 and a 4 are, and discuss the score"
     ],
     "answer": "Agree together what a 2 and a 4 are, and discuss the score",
     "why": "Once it is clear what a 2 and a 4 are, the team sees why it gets a score and can challenge it. If you stop, or the team no longer sees the score, the talk about tidiness is gone too."
    }
   ],
   "situation": {
    "scene": "At a made-up parts maker, the tidiness score of assembly has risen from 2.8 to 3.9. The production manager wants to report this as a success on Monday. You know that since last month a different colleague has been scoring.",
    "ask": "What do you say?",
    "model": "Great if it really is better, and I would like us to be able to show that. Only, someone else has been scoring since last month. Shall we have the old and the new assessor score the same workplaces this week? If they are close together, you can report the rise. If not, we report what has visibly changed.",
    "rubric": [
     "Asks who scored without suspecting anyone",
     "Proposes comparing the two assessors",
     "Says what can be reported in the meantime"
    ],
    "pushback": {
     "lines": [
      "The team has worked hard. Do you want to take that away?",
      "There’s no time for that before Monday."
     ],
     "model": "No, I want their work to stand: if the score drops again later, that costs them more. For Monday we name two visible changes with the team, and we add that someone else did the scoring. We do the comparison afterwards.",
     "rubric": [
      "Recognises the team’s work",
      "Offers something that is possible by Monday",
      "Keeps mentioning the other assessor"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds when a score may open a talk but should not be a target.",
   "terms": [
    {
     "term": "Audit score",
     "def": "A number an assessor gives after looking at a workplace or process."
    },
    {
     "term": "Response rate",
     "def": "The share of the people asked who filled in the survey."
    }
   ]
  },
  {
   "id": "perf.data.path",
   "gist": "A number on the board has travelled a path, and at every step something can be lost or changed.",
   "title": "From the floor to the board",
   "pre": [
    {
     "q": "An engineer says: “Those 42 minutes of downtime on the board are wrong.” What do you want to know first?",
     "options": [
      "Who updated the board this morning, and how often that person does it",
      "How the number came about, from the stop itself up to the board",
      "What the average of that line was over the whole of last month",
      "Whether the engineer was on the floor during that shift yesterday"
     ],
     "answer": "How the number came about, from the stop itself up to the board",
     "why": "Between the stop and the board, someone writes something down, a system stores it and something adds up the minutes. A mistake can arise at every step. Once you know the steps, you can check them. An average or a name does not tell you where it went wrong."
    }
   ],
   "parts": [
    {
     "id": "steps",
     "title": "Five steps",
     "teach": [
      "A number on a board starts as something that happens. Four more steps follow.\n\n1. Something happens: the press on line 3 stops.\n2. Record: an operator types in the stop, or a sensor reports it.\n3. Store: a system keeps the record.\n4. Select and calculate: someone takes the stops of the early shift and adds them up.\n5. Board: the team sees the result.",
      "You will meet three terms here. The source is the place where a piece of data was first recorded, for example the fault system. An extract is a copy of a selection from that source, often in Excel. A management report is the calculated view that people read, such as a monthly overview or a dashboard."
     ],
     "why": [
      "The board shows only the end point. If you know the steps before it, you know whom to ask what.",
      "People call all three “the data”. With separate words you know whether someone means the original, a copy or a result."
     ],
     "simpler": [
      "Think of a parcel. It is packed, scanned, put in a warehouse, sorted and delivered. What you receive at your door is the end of a whole journey.",
      "Think of cooking. The cupboard is the source, what you take out and put on the counter is the extract, and the plate on the table is the report."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "loss",
     "title": "Loss at every step",
     "teach": [
      "At every handover something can vanish or change. A short stop is not noticed. A longer stop is only entered at the end of the shift, from memory. Then it is forgotten or estimated. The system keeps only the latest status, the earlier one is overwritten. A record falls outside the selection. On the board 89.5% is rounded to 90%.\n\nNobody needs to mean any harm for this to happen.",
      "This is not only about a press line. In a study of work orders for building maintenance (Conte and colleagues, 2021), empty fields affected the results. Researchers at the technology company ABB (Gitzel and colleagues, 2018) describe, after six case studies inside their own company, that data from maintenance systems have problems that can distort calculations."
     ],
     "why": [
      "Each step turns the data into something else, and something can be left behind on the way.",
      "A result does not show how much was empty. The number looks just as tidy."
     ],
     "simpler": [
      "Think of the whispering game. Everyone does their best, and still the end of the line hears something different from what was said at the start.",
      "Think of a household cash book in which you sometimes forget a receipt. The sum at the bottom is right, but it is not what you really spent."
     ],
     "pictures": [
      {
       "id": "perf.data.path.steps",
       "alt": "Five steps one below the other, from the event to the board. Each step shows what can be lost or changed there."
      }
     ],
     "ask": [
      "r1",
      "r2",
      "c0"
     ]
    },
    {
     "id": "walk",
     "title": "Walking one number back",
     "teach": [
      "To find out what a number is worth, walk the path backwards: from the board to the calculation, to the stored records, to the entry and to what really happened. Ask at each step: what went in and what came out?\n\nDo it with one number from one day. That is small enough to handle, and you get a concrete example to talk about."
     ],
     "why": [
      "People can still tell you what happened yesterday. Nobody remembers that for a whole quarter."
     ],
     "simpler": [
      "Think of a strange amount on your bank statement. You do not check the whole year. You take that one payment and follow it back to the shop and the receipt."
     ],
     "example": {
      "kind": "worked",
      "text": "A made-up parts manufacturer. The board says: line 3, 42 minutes of downtime, early shift. You walk back.\n\nBoard: the team leader copied it from the daily report.\nCalculate: the report counts only stops with the code “breakdown”.\nStore: the system has three breakdown records for that shift, of 20, 12 and 10 minutes.\nRecord: the operator entered them all at once at 13:50.\nEvent: the operator says he does not enter short stops, and that half an hour of waiting for material is under another code.\n\nThe 42 is right as a sum of the breakdown records. It is not the time the line stood still."
     },
     "ask": [
      "r3",
      "c1"
     ]
    }
   ],
   "said": "What you hear on the floor: “But it is in the system, isn’t it?”",
   "recall": [
    {
     "q": "A planner mails you May’s faults in an Excel file taken from the fault system. You find a wrong end time. Where does it need correcting to stay right?",
     "options": [
      "In the Excel file, since that is the very place where you found it",
      "In the monthly report, since that is what the managers read",
      "In the fault system, since that is where it was first recorded",
      "On the board, since that is the number the team steers by"
     ],
     "answer": "In the fault system, since that is where it was first recorded",
     "why": "The fault system is the source and the file is a copy. The next extract comes from the source again."
    },
    {
     "q": "A grid operator’s technicians mostly close their jobs on Friday, Monday’s work included. The system takes the day of closing as the end date. A planner counts finished jobs per day by end date. What does he see?",
     "options": [
      "Too many jobs on Friday and too few on the days before it",
      "The right picture, since nobody types in the date by hand",
      "Fewer jobs that week, as late closings drop out",
      "A real Friday peak, since that is when most work gets finished"
     ],
     "answer": "Too many jobs on Friday and too few on the days before it",
     "why": "The end date records the moment of closing. So work from earlier in the week moves to Friday."
    },
    {
     "q": "A team leader shows you a finished job in the system that is missing from the monthly count in the report. Which step do you look at first?",
     "options": [
      "The board: whether the number was copied wrongly",
      "Storing: whether the system has kept the record properly",
      "Recording: whether technicians close their jobs as they should",
      "Select and calculate: which records the report takes in"
     ],
     "answer": "Select and calculate: which records the report takes in",
     "why": "The record exists and is stored. Then a filter or a period is likely to skip it."
    },
    {
     "q": "The board says a line stood still for 42 minutes in one shift. You want to know whether that is right and where the number comes from. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Find out which sum gives the board its 42",
      "Open the records that are in that sum",
      "Ask the operator how and when he filled in those records",
      "Test what he tells you against what happened on the line at those times"
     ],
     "why": "Once you know how the board counts, you know which records are in it. With those records in front of you, you can ask the operator precisely how he filled them in. And only when you know his story can you compare it with what really happened, for example with the machine’s counter."
    }
   ],
   "practice": [
    {
     "q": "At a grid operator a figure (the share of faults fixed on time) goes from technician to system, then through a calculation to the board. Match each step with what went wrong there.",
     "kind": "match",
     "pairs": [
      [
       "Record",
       "The technician fills in the end time from memory a day later"
      ],
      [
       "Store",
       "A new status wipes the previous one"
      ],
      [
       "Select and calculate",
       "One region falls outside the filter"
      ],
      [
       "Board",
       "96.5% is shown there as 97%"
      ]
     ],
     "why": "Filling in from memory goes wrong with the technician, before the system. A wiped status goes wrong in storage. A missing region goes wrong when the records are chosen. And rounding only happens on the board. So for each mistake you know whom to talk to."
    },
    {
     "q": "A dashboard shows what share of new power connections was finished on time this quarter. It looks too good. You have one hour to find out if something is wrong. What do you do?",
     "options": [
      "Work out the whole quarter once more from the same extract",
      "For one day, check every connection with whoever did the work",
      "Talk with the manager about which figure was expected",
      "Go through the dashboard formula line by line with IT"
     ],
     "answer": "For one day, check every connection with whoever did the work",
     "why": "For a single day, an hour is enough to ask whether the work was really finished on the date in the system. If not, you know where to look further. Calculating again or going through the formula will not find such a wrong date: the records themselves stay wrong."
    }
   ],
   "situation": {
    "scene": "At a made-up parts manufacturer the board says press line 3 stood still for 42 minutes yesterday. The maintenance engineer says: “Nonsense, we stood there half the morning.”",
    "ask": "What do you say to him, and what will you do?",
    "model": "I would say: maybe we are both right. Those 42 minutes came through a few steps, and at each one something can drop out. Shall we walk back yesterday morning together: what the report adds up, which records are in the system, when the operator entered them and what he still remembers? Then we see which part of the morning is missing, and why.",
    "rubric": [
     "Takes the doubt seriously without writing off the number at once",
     "Suggests walking the path back for that one shift",
     "Names at least one place where something may have been lost"
    ],
    "pushback": {
     "lines": [
      "I have no time for that. The system is simply unreliable.",
      "If the operator fills it in wrong, he should pay more attention."
     ],
     "model": "It costs us half an hour for one shift. After that we know whether it is the entry, the codes or the calculation, instead of “the system”. If the operator leaves out short stops, I first want to hear why that does not work for him. Shall we go and see him together at half past one?",
     "rubric": [
      "Keeps the question small and concrete",
      "Looks for the cause in the steps, not for someone to blame",
      "Proposes a set moment"
     ]
    }
   },
   "sayIt": "In 60 seconds, explain to a new colleague which path a number travels before it appears on the board.",
   "terms": [
    {
     "term": "Source",
     "def": "The place where a piece of data was first recorded, such as the fault system."
    },
    {
     "term": "Extract",
     "def": "A copy of a selection taken from a source, often in Excel."
    },
    {
     "term": "Management report",
     "def": "A calculated view of data that people read, such as a monthly overview."
    }
   ]
  },
  {
   "id": "perf.data.extract",
   "gist": "Say clearly which records, period, fields and filters you want, and check the extract before you calculate with it.",
   "title": "Asking for an extract and checking it",
   "pre": [
    {
     "q": "You mail IT: “Can you send me last year’s work orders?” What is the most likely problem?",
     "options": [
      "IT is not allowed to share such data outside its own department",
      "The file gets so large that Excel cannot open it",
      "Last year’s orders have already been deleted from the system",
      "IT has to guess which orders and which columns you mean"
     ],
     "answer": "IT has to guess which orders and which columns you mean",
     "why": "The request leaves open which orders, by which date and with which fields. Someone has to fill that in."
    }
   ],
   "parts": [
    {
     "id": "ask",
     "title": "A request that works",
     "teach": [
      "Whoever in IT or planning makes an extract cannot look inside your head. So put four things in your request.\n\nWhich records: for example one line per work order.\nWhich period: from when to when, and by which date you count.\nWhich fields: the columns you need.\nWhich filters: what is in and what is out, such as cancelled orders.",
      "Also say what you want to know and when you need it. Then the other person can warn you if a field does not mean what you think. Leave out names you will not use.\n\nYour mail could read: “Can you send me all breakdown orders reported in March, including the ones still open? One line per order, with order number, machine, date of the report, minutes of downtime and status. I want to see which machines stand still longest. Could you do that by Friday?”"
     ],
     "why": [
      "Every gap in your request is filled in by the maker, and you notice late or never.",
      "Someone who knows your purpose knows the traps in their system. A list of columns alone does not get you that knowledge."
     ],
     "simpler": [
      "Think of someone doing your shopping. Ask for “something with the coffee” and you may get anything. Give a list with numbers and you get what you meant.",
      "Think of a DIY shop. Say that you want to hang a shelf on a plasterboard wall, and the assistant steers you away from the wrong screw."
     ],
     "ask": [
      "r0"
     ],
     "model": {
      "id": "perf.data.extract.ask",
      "after": 1
     }
    },
    {
     "id": "total",
     "title": "The total first",
     "teach": [
      "Before you filter or calculate, see whether the total looks like a number people already know. Planning says: about 400 faults a month. You asked for one month. If your file then has 1,900 lines, something else is being counted, for example every status change as a line of its own. If it has 150, something is missing, such as a region.\n\nA small gap need not be an error. Do ask where it comes from."
     ],
     "why": [
      "A total that is far off gives away a mistake in the request or the selection before you spend hours on it."
     ],
     "simpler": [
      "Think of the bill after a dinner. Before you go through each line, you look whether the final amount roughly fits what you ordered."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "edges",
     "title": "Edges, empty, double, impossible",
     "teach": [
      "Then check four things.\n\nEdges: what are the first and last date, and do they fit your period?\nEmpty: which fields are not filled in, and how often?\nDouble: is the same event in there twice?\nImpossible: minutes below zero, finished before the report came in, a date in the future.",
      "Data quality people call this completeness (is everything filled in?), uniqueness (is each fact in there once?) and validity (can this value exist?). These terms come back in the module Data and digital manufacturing, under the six dimensions of data quality. For your extract, the plain questions are enough."
     ],
     "why": [
      "These errors can change a count or an average a lot, and sorting finds them in a few minutes.",
      "With the terms you can tell a data engineer what is wrong, but you search with the questions themselves."
     ],
     "simpler": [
      "Think of a guest list. You check that nobody is on it twice, that every line has a name and that no guest from last year slipped in.",
      null
     ],
     "example": {
      "kind": "worked",
      "text": "A made-up parts manufacturer. You asked for all breakdown orders from 1 to 31 March. Eight lines from the file (order, machine, date, minutes):\n\n101, press 1, 1 March, 45\n102, press 2, 4 March, empty\n103, saw, 9 March, 30\n103, saw, 9 March, 30\n104, press 1, 12 March, -20\n105, robot, 18 March, 75\n106, press 2, 27 March, 15\n107, saw, 2 April, 60\n\nThis is how you look. Edges: 107 falls outside March. Empty: 102 has no minutes. Double: 103 is in there twice. Impossible: -20 minutes at 104.\n\nYou ask maintenance what happened at 102, 103 and 104, and whoever made the file why 107 is in it. You fill nothing in yourself."
     },
     "ask": [
      "r2",
      "c1"
     ],
     "model": {
      "id": "perf.data.extract.edges",
      "after": 1
     }
    },
    {
     "id": "original",
     "title": "Keeping the original",
     "teach": [
      "Keep the file the way you got it, with the date and your request, and change nothing in it. Work in a copy. If you remove lines or add something, write down what and why.\n\nThen you can explain later how you got your number, and start again if you threw away too much."
     ],
     "why": [
      "Nobody can check a cleaned file without a trail, not even you three weeks later."
     ],
     "simpler": [
      "Think of an old family photo you want to touch up. You work on a copy. If something goes wrong or someone asks how it looked, you still have the original."
     ],
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "What you hear in projects: “I have the data already, IT sent everything.”",
   "recall": [
    {
     "kind": "best",
     "q": "You want to know how many connection appointments in May were missed, and be able to check the sum. Which request to the planner is best?",
     "options": [
      "Everything about the May appointments, with every column",
      "All May appointments: planned date, actual date and status",
      "The missed appointments in May: planned date, actual date, reason",
      "The number of appointments kept and missed in May, per week"
     ],
     "answer": "All May appointments: planned date, actual date and status",
     "close": "Everything about the May appointments, with every column",
     "why": "You know exactly what you want to count, so records, period, fields and filter can be fixed. Asking for every column fits when you do not know yet what you are after, but leaves open which date counts and what is in. A number, or a list of the missed ones, is already filtered: you cannot see what is missing."
    },
    {
     "q": "An extract of a quarter’s complaints has 90 lines. Customer service says about 300 came in. What do you do?",
     "options": [
      "Work out the share on those 90, as that is a solid sample",
      "Stick with the 90, as an estimate is weaker than a system count",
      "Ask what the selection took in, such as channels and statuses",
      "Put both totals on the slide, with a footnote about the gap"
     ],
     "answer": "Ask what the selection took in, such as channels and statuses",
     "why": "A gap this large points to something left out of the selection, for example all complaints by phone. Then those 90 are not a sample, because one kind is missing altogether. So a percentage of them says nothing about the 300."
    },
    {
     "q": "Your extract has a work order that, according to the system, was finished a day before it was reported. What do you do with it?",
     "options": [
      "Set it aside, ask how that can be and note what you do with it",
      "Delete it at once, as such a line has no place in an average",
      "Ask IT to repair it, and meanwhile let it count as it stands",
      "Swap the two dates in the extract, as it is clearly a typing mistake"
     ],
     "answer": "Set it aside, ask how that can be and note what you do with it",
     "why": "The value cannot be right, but you do not yet know what did happen. Deleting or swapping is guessing."
    },
    {
     "q": "You took faults from the system and counted them. A week later an engineer asks why you have 12 fewer than he does. What helps you most?",
     "options": [
      "Your working file, with the double lines already neatly removed",
      "A fresh extract from today, so that the figures are up to date",
      "The chart you made of it, as you have already discussed that",
      "The untouched file and your note of what you took out of it"
     ],
     "answer": "The untouched file and your note of what you took out of it",
     "why": "With these you show line by line which faults you took out and why. In your working file they are already gone. And the system may have changed within a week, so a fresh extract is no longer what you counted."
    }
   ],
   "practice": [
    {
     "q": "You receive a file of records from the system and want to work out a figure with it. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Keep the file the way you got it",
      "Check the total and the empty and odd values in a copy",
      "Work out your figure from that checked copy",
      "Note next to the figure what you left out of that copy"
     ],
     "why": "Keep the original first, or there is no way back. Check before you calculate, or a double or empty line is already in your figure. Only then do you know what you left out. With that noted next to it, someone else can check your figure."
    },
    {
     "q": "You have sorted an extract of the faults in June. What do you query before you calculate? Select all that apply.",
     "kind": "all",
     "options": [
      "The columns are in another order than you asked",
      "Thirty lines have no end time",
      "The machine names in the extract are in capitals",
      "One report number is in there twice with the same times",
      "The first line is from three weeks before June"
     ],
     "answers": [
      "Thirty lines have no end time",
      "One report number is in there twice with the same times",
      "The first line is from three weeks before June"
     ],
     "why": "Empty, double and outside the period change your result. Column order and capitals do not."
    }
   ],
   "situation": {
    "scene": "At a made-up grid operator an IT analyst sends you a file with “all faults this year”. Your team leader wants the average repair time on a slide this afternoon.",
    "ask": "What do you do, and what do you tell your team leader?",
    "model": "I would say: you will have the number this afternoon, but I want to check it for half an hour first. I keep the file, compare the count with what the control room knows, and look for empty, double and impossible times. This afternoon you get the average with one line attached: how many faults it rests on and how many I could not use.",
    "rubric": [
     "Checks total, edges and odd values before calculating",
     "Keeps the original apart",
     "Says what is not counted and why"
    ],
    "pushback": {
     "lines": [
      "It comes straight out of the system. What is there to check?",
      "Just throw the odd lines away, then you have a clean number."
     ],
     "model": "The system keeps what was put into it, mistakes and doubles included. We can leave lines out, but then I write down how many and why, and I check whether they are mostly long faults. Otherwise we show a better number than what the customer lived through. Half an hour is enough for that check.",
     "rubric": [
      "Explains why a system is no guarantee",
      "Wants to count and explain the lines left out",
      "Keeps the check small enough in time"
     ]
    }
   },
   "sayIt": "In 60 seconds, ask out loud for an extract, naming records, period, fields and filters.",
   "terms": [
    {
     "term": "Filter",
     "def": "The condition that decides which records do and do not get into a selection."
    },
    {
     "term": "Validity",
     "def": "Whether a value can exist; minutes below zero are not valid."
    }
   ]
  },
  {
   "id": "perf.data.reconcile",
   "gist": "Match two lists record by record, find the causes of the gap and agree which source leads.",
   "title": "Two systems, two numbers",
   "pre": [
    {
     "q": "The planning system counts 52 completed jobs, the team leader’s Excel list 47. You want to know where the difference comes from. What do you do?",
     "options": [
      "Take the average of the two and put that number on the board",
      "Agree that the planning system is right, since it is the official one",
      "Find out which jobs are in the one list and missing from the other",
      "Show both numbers, so the reader can choose which one is right"
     ],
     "answer": "Find out which jobs are in the one list and missing from the other",
     "why": "The gap is five, but more jobs may be wrong. Perhaps the list lacks eight and the system lacks three. If you put the jobs side by side one by one, you see which they are and why. An average or an official system does not tell you that."
    }
   ],
   "parts": [
    {
     "id": "side",
     "title": "Putting them side by side",
     "teach": [
      "Comparing two totals only tells you that there is a gap. So put the records side by side. Choose a key: something that is the same in both lists, such as the order number. Then look up for each number whether it is in the other list.\n\nYou need this even when the totals are equal: a missed record and a double one cancel out.",
      "Before you match, check four things: do both lists use the same definition, period, filter and refresh time (when the data were last fetched)? Set those alike first. Whatever still differs after that, you only find in the records."
     ],
     "why": [
      "A record you can point to can be checked with someone who did the work. A total cannot.",
      "Checking the settings takes minutes and sometimes explains hundreds of records at once."
     ],
     "simpler": [
      "Think of two people counting glasses after a party who both get thirty. When they go through them glass by glass, one turns out to have counted a vase and missed a glass.",
      "Think of two clocks that do not agree. Before you argue about who was late, you check that they are set to the same time."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "piles",
     "title": "Four piles",
     "teach": [
      "Every record falls into one of four piles. The pile decides what you do.\n\nIn both and equal: done.\nIn both but different: for example another end date.\nOnly in A.\nOnly in B.\n\nTake a few records from each of the other three piles and find the cause, such as entered late, booked twice or done outside the system. Then count per cause and start with the biggest."
     ],
     "why": [
      "Each pile points to another kind of cause. Mixed together you only see a long list of differences."
     ],
     "simpler": [
      "Think of sorting laundry. First the socks that make a pair, then the pairs that do not quite match, then the single ones from the left and the right."
     ],
     "example": {
      "kind": "faded",
      "text": "A made-up grid operator compares, for one month, the work order system (A) with the control room’s list (B), by report number. 180 numbers are in both with the same end time, 14 in both with another end time, 3 only in A and 22 only in B. Of those 22, 18 were reported at night.",
      "ask": "Which pile do you take first, what do you suspect and how do you check it?",
      "reveal": "Start with the 22 that are only in B: there are many and they have something in common. One suspicion is that no work order is made at night. Take five and ask the night crew. Then come the 14 with another end time. The totals, 197 against 216, would not have told you where to look."
     },
     "ask": [
      "r1",
      "c0",
      "c2"
     ],
     "model": {
      "id": "perf.data.reconcile.piles",
      "after": 0
     }
    },
    {
     "id": "leads",
     "title": "Which source leads",
     "teach": [
      "Choose the leading source per decision, not one winner for everything. For paying a contractor, the signed job sheet counts. For tomorrow’s planning, the planning board counts, because it was updated today. Ask of each source: who enters it, at what moment, and what is at stake for that person?\n\nWrite down the choice, with the reason."
     ],
     "why": [
      "A source can be good enough for one use and too late or too rough for another."
     ],
     "simpler": [
      "Think of getting to an appointment. For the distance you look at the map, for the traffic jam of this moment at your phone. Neither is always the best."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "excel",
     "title": "The Excel list",
     "teach": [
      "Often someone keeps a list of their own “because the system is wrong”. Do not ban it at once. Ask what is in it that the system misses, such as the reason for a delay, rush jobs or an agreement with the customer.\n\nThen you choose. The field goes into the system, the list becomes official with an owner, or it stops because nobody decides anything with it."
     ],
     "why": [
      "Nobody keeps an extra list for fun. It shows what does not fit in the system."
     ],
     "simpler": [
      "Think of a note on the fridge next to the shared calendar. Before you throw it away, you ask what is on it that cannot go into the calendar."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "gap",
     "title": "When a gap is fine",
     "teach": [
      "Not every gap has to go. If the cause is known, it is small next to what is at stake and it does not change your decision, note it with the number and move on. Agree above which limit you look again.\n\nA case with a safety risk you do look into, however small the gap is."
     ],
     "why": [
      "Finding out costs hours that do not go to the work, and some gaps change nothing in what you do."
     ],
     "simpler": [
      "Think of small change. If a few cents are missing, you do not search all evening. If your house key is missing you do, even though it is just one thing."
     ],
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear in projects: “Which records are in the one system and not in the other?”",
   "recall": [
    {
     "q": "Two systems both count 40 faults in May. A colleague says they therefore agree. What do you say?",
     "options": [
      "You only know once the same report numbers are in both lists",
      "Agreed, with equal totals there is no need to compare the records",
      "Yes, if both systems were refreshed at the same time of day",
      "Yes, if the number the technicians give also comes to 40"
     ],
     "answer": "You only know once the same report numbers are in both lists",
     "why": "Missed and double records can cancel out. Only number by number do you see whether they are the same faults."
    },
    {
     "kind": "best",
     "q": "After matching, 30 jobs are in the contractor’s list and not in your system. What is the best next step?",
     "options": [
      "Add the 30 jobs to the system, so totals match",
      "Query a few of the 30 to see what they have in common",
      "Get to the bottom of the 30 one by one before you report",
      "Leave them out of the count, as your system is the official source"
     ],
     "answer": "Query a few of the 30 to see what they have in common",
     "close": "Get to the bottom of the 30 one by one before you report",
     "why": "A small handful from the pile often shows the cause, and you can then fix it for all 30. Working through every one fits when there are only a few, or when the handful shows no shared cause."
    },
    {
     "q": "After a power cut senior management wants to know what time customers had power again. The meter in the grid says 14:10. The work order was set to “done” at 15:05. Which time do you pass on?",
     "options": [
      "15:05, because the work order is the official record",
      "15:05, because until then the fault was still being fixed",
      "Both, adding that the two systems do not agree",
      "14:10, because that time was measured in the grid itself"
     ],
     "answer": "14:10, because that time was measured in the grid itself",
     "why": "Management asks when customers had power again, and you see that in the grid. The technician perhaps cleared up after that, and filled in the work order later. So it says when the job was closed; for the contractor’s invoice that is the right source. There is no contradiction: the two systems measure different things."
    },
    {
     "q": "A planner keeps his own list of rush jobs next to the system. His manager wants to ban it. What do you advise?",
     "options": [
      "First ask IT to confirm the system is right, then ban the list",
      "Make the list the source from now on, he knows the work",
      "First find out what is in it that he cannot put in the system",
      "Let the list be and do not ask about it, as long as the work runs"
     ],
     "answer": "First find out what is in it that he cannot put in the system",
     "why": "Once you know what the list catches, you can choose: add a field, make it official or stop."
    },
    {
     "q": "The warehouse count and the system differ by a few cheap bolts every month. The cause is known. What is sensible?",
     "options": [
      "Trace the bolts monthly until the count and the system match again",
      "Note it with the cause, and agree a limit above which you look again",
      "Bring the stock in the system in line with the count without saying",
      "Stop counting, since the result is the same month after month"
     ],
     "answer": "Note it with the cause, and agree a limit above which you look again",
     "why": "The gap is known and small and changes no decision. The limit makes sure you notice when that changes."
    }
   ],
   "practice": [
    {
     "q": "You compare two lists of orders. List A comes from the work order system, list B is kept by the team leader. You sort the orders into piles to see where the gap is. Which pile does each order belong in?",
     "kind": "match",
     "pairs": [
      [
       "Order 12: done on 3 May in A, on 4 May in B",
       "In both, different"
      ],
      [
       "Order 15: done on 6 May in A and in B",
       "In both and equal"
      ],
      [
       "Order 17: is in A, but not in B",
       "Only in A"
      ],
      [
       "Order 18: is in B, but not in A",
       "Only in B"
      ]
     ],
     "why": "First see whether the number is in both lists, and only then compare the date. Each pile has its own kind of cause. Only in B: someone forgot to book the order. In both but different: one of the two dates is wrong."
    },
    {
     "q": "Two systems give a different figure for the same thing. You have to choose which of the two the team will base a decision on. Which questions help? Select all that apply.",
     "kind": "all",
     "options": [
      "Who enters it, and at what moment?",
      "Which system counts as the official one?",
      "Does the source fit what the decision asks?",
      "What is at stake for the person entering it?",
      "Which source gives the kindest number?"
     ],
     "answers": [
      "Who enters it, and at what moment?",
      "Does the source fit what the decision asks?",
      "What is at stake for the person entering it?"
     ],
     "why": "Someone who only enters it a week later, or is judged on the number, is more likely to be off. And a source that measures something other than what you have to decide does not help. That a system is official or gives a nice number does not mean the number is right."
    },
    {
     "q": "The planning system and the team leader’s list do not count the same number of jobs. You want to know where the gap comes from. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Check that both lists use the same period and the same filter",
      "Bring together the lines in both lists that have the same job number",
      "Then split the lines into four piles: equal, different, only in one list, only in the other",
      "Find the causes in each pile and count them"
     ],
     "why": "If the lists cover different periods, they differ anyway and searching on makes no sense. Only when the lines sit side by side per job number do you see which pile they belong in. And per pile you look for one kind of cause, not for everything at once."
    }
   ],
   "situation": {
    "scene": "At a made-up parts manufacturer the ERP (the business system) says 91% of orders were on time. The dispatch chief’s list says 78%. Both are on the agenda of the meeting.",
    "ask": "What do you propose to the production manager?",
    "model": "I would say: let us not choose in this meeting. I first check that both lists use the same period, filter and agreed date. Then I match last month’s orders on order number and find a few causes per pile. Next week we can say per use which source leads, and what the list catches that the ERP misses.",
    "rubric": [
     "Matches order by order instead of choosing between two percentages",
     "Checks period, filter and definition first",
     "Promises a choice per decision, with the reason"
    ],
    "pushback": {
     "lines": [
      "The ERP is the official source. That 78% is somebody’s private list.",
      "Why not just use 85% until IT sorts it out?"
     ],
     "model": "The ERP may well stay in the lead, but then I want to know why that list comes out 13 points lower. Perhaps the chief measures against the date the customer asked for. A halfway 85% is right for nobody and hides the gap. Give me a week and one month of orders.",
     "rubric": [
      "Takes the list seriously as a clue",
      "Rejects averaging, with a reason",
      "Asks for a limited, concrete period"
     ]
    }
   },
   "sayIt": "In 60 seconds, explain how you take apart two numbers that contradict each other.",
   "terms": [
    {
     "term": "Key",
     "def": "A piece of data that is the same in both lists and links the records, such as an order number."
    },
    {
     "term": "Leading source",
     "def": "The source you agree counts for a particular decision."
    }
   ]
  },
  {
   "id": "perf.data.corrections",
   "gist": "Correcting is good, changing silently is not: agree until when, by whom and with what visible trace.",
   "title": "Who may change a number?",
   "pre": [
    {
     "q": "A week after the meeting a team leader finds that three faults were counted twice. What should happen?",
     "options": [
      "Leave the old number, as it was discussed and used",
      "Correct the count and make clear what was changed and why",
      "Quietly remove the double records, so the system is right again",
      "Settle the difference in the number for the week now running"
     ],
     "answer": "Correct the count and make clear what was changed and why",
     "why": "If you correct it quietly, someone sees a different number from the one in his report and stops trusting it. If it says what changed and why, everyone can follow. If you settle it in this week’s number, two weeks are wrong."
    }
   ],
   "parts": [
    {
     "id": "normal",
     "title": "Correcting is normal",
     "teach": [
      "Mistakes often show up later: a double record, a job in the wrong week, an end time filled in from memory. Correcting it is good work then.\n\nThe danger is in changing silently. If someone sees that last week’s number is suddenly different, with no explanation, he starts to doubt the other numbers too."
     ],
     "why": [
      "Trust comes from being able to check what happened. A number that never moves is not for that reason right."
     ],
     "simpler": [
      "Think of a bank statement. A reversed payment is no problem, you can see it there. A balance that is simply different does worry you."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "rules",
     "title": "Until when and by whom",
     "teach": [
      "Agree three things: until when a week can simply be corrected, for example until the Tuesday after, who does it and who hears of it. After that closing moment it can still be done, but with a reason and a message.\n\nDo not leave it only to the person who is judged on the number. A second person checks the change before it goes in.",
      "In larger organisations each kind of data has a data owner: the manager who decides what it means and who makes sure it is right. The module Data and digital manufacturing covers this under data ownership. If there is such a person, your rules for correcting go to them."
     ],
     "why": [
      "A closing moment makes sure people talk about the same number. A second pair of eyes also protects the person judged against suspicion.",
      "A rule with nobody in charge of it fades the first time it gets awkward."
     ],
     "simpler": [
      "Think of the score in a match. A player may say the count is wrong, but someone else changes the scoreboard.",
      "Think of a shared kitchen where one person decides what goes where. If you want to change the layout, you agree it with that person."
     ],
     "example": {
      "kind": "faded",
      "text": "A made-up parts manufacturer. The maintenance team leader is judged on the share of jobs finished on time. He can change end dates himself, even months back, and the old date then disappears. The controller no longer trusts the number.",
      "ask": "Which rules do you propose, and how do you bring them to the team leader?",
      "reveal": "Propose a closing moment each week, after which changes need a reason. The old date stays visible, with who and when. The planner checks the team leader’s requests and makes the changes. Add that this protects him: if someone has doubts, he can show what happened. The controller gets the list of changes every week."
     },
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "trace",
     "title": "A visible trace",
     "teach": [
      "Leave a trace for each correction. Record five things, each in a field of its own: old value, new value, who, when and why. You do not remove the old value. A short note goes with the number: “week 12 from 31 to 28 faults: double reports”. In this example the planner on duty made the correction on 26 March.\n\nThese rules for correcting are good practice. They have not been proven in trials."
     ],
     "why": [
      "With old and new side by side anyone can see how big the change was and which way it went."
     ],
     "simpler": [
      "Think of a crossed-out amount on a receipt with initials next to it. You can still read what was there, what is there now and who changed it."
     ],
     "pictures": [
      {
       "id": "perf.data.corrections.trace",
       "alt": "Table of one correction: old value, new value, who, when and why, each on its own row."
      }
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "justfix",
     "title": "“Just fix it”",
     "teach": [
      "An hour before the meeting a manager says: “Put that job in last week, then we are green.” Do not just say no. Ask what really happened and check it. If the date is wrong, you correct it as agreed. If it is right, the number stays red and you help with a short explanation the manager can use in the meeting."
     ],
     "why": [
      "Often the manager above all does not want to be caught out. A good explanation gives that, without the number becoming untrue."
     ],
     "simpler": [
      "Think of a friend who asks you to say he was on time. You look together at what time it really was and help him explain it."
     ],
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "What you hear in projects: “Can you just adjust that number before the meeting?”",
   "recall": [
    {
     "q": "Last week’s number is three points higher today than in the meeting back then, with no explanation. What is the biggest risk?",
     "options": [
      "The team gets a gloomier picture of last week",
      "Last week’s decision has to be taken again and written down anew",
      "People start to doubt the numbers that have not changed as well",
      "The trend line over the quarter cannot be read with those three points"
     ],
     "answer": "People start to doubt the numbers that have not changed as well",
     "why": "If you cannot see why one number moved, you do not know which other numbers may move."
    },
    {
     "q": "A regional manager is judged on repair time and wants to be the only one who can correct the times. What is the best proposal?",
     "options": [
      "He proposes changes, and someone else checks and makes them",
      "Agreed, he knows the faults and is held to account",
      "No number is changed afterwards, so no argument can arise",
      "IT makes the change he sends in, so he stays out of the system"
     ],
     "answer": "He proposes changes, and someone else checks and makes them",
     "why": "His knowledge is still needed, but not as the only check. Freezing everything leaves known mistakes in place. Someone who only enters what he sends in checks nothing."
    },
    {
     "q": "A planner changes, in the system, the time at which a power cut ended. Later anyone must be able to check what happened. What do you record for that? Select all that apply.",
     "kind": "all",
     "options": [
      "The end time from before the change",
      "The colour the number gets afterwards",
      "Who changed it and on which day",
      "The reason for the change",
      "The appraisal of the technician on the fault",
      "The end time after the change"
     ],
     "answers": [
      "The end time from before the change",
      "Who changed it and on which day",
      "The reason for the change",
      "The end time after the change"
     ],
     "why": "The trace holds old and new, who, when and why. The colour of the number and an appraisal do not belong in it."
    },
    {
     "q": "For the quarterly report a manager wants three complaints booked as “questions”: “They were not real complaints.” What do you say?",
     "options": [
      "Let us go through them together, and you decide which ones count",
      "Fine, you know these complaints better than I do, so I will rebook them",
      "I will not rebook them and will tell senior management that you asked",
      "Let us check them against our definition of a complaint and note that"
     ],
     "answer": "Let us check them against our definition of a complaint and note that",
     "why": "The manager may be right. You test that against the agreement, and the result can be traced afterwards. If the manager decides, someone with a stake sets the number."
    }
   ],
   "practice": [
    {
     "q": "About a job that is in the system as finished this week, your manager says: “Just move it to last week.” Put what you do in the right order.",
     "kind": "order",
     "items": [
      "Ask when the people involved say the job was really done",
      "Check at the source whether that answer holds",
      "Change the date only if that shows it is wrong",
      "Write down for the meeting what you did and why"
     ],
     "why": "Your manager may be right, so first ask what happened. The source shows whether that answer holds, and only then do you know if the date is wrong. You can write it down once you know what you did. If you move it at once, a number changes because someone asks for it."
    },
    {
     "q": "Every Tuesday last week’s figures are made final. On Thursday a fault turns out to be in the wrong week. What do you do?",
     "options": [
      "Leave it, since after Tuesday the number is simply fixed",
      "Move it straight away, as a single fault does not call for a message",
      "Still correct it, with the reason and a message to its readers",
      "Still correct it, and note the reason in your own private files"
     ],
     "answer": "Still correct it, with the reason and a message to its readers",
     "why": "Even a final figure gets corrected when there is a mistake in it. But others may already have put the old number in a report. If they hear nothing, two numbers go round. A note to yourself does not solve that."
    }
   ],
   "situation": {
    "scene": "At a made-up grid operator the department manager calls you an hour before the meeting: “That fault on Sunday night really belongs to last week. Just move it, then we are under the limit.”",
    "ask": "What do you say, and what do you do in that hour?",
    "model": "I would say I will check it right away. I look up with the control room when the report came in and which agreement applies to the week boundary. If it belongs to last week, I move it with a reason and a note. If it belongs to this week, it stays and you get two sentences from me on what happened and what the crew is doing about it.",
    "rubric": [
     "Says neither yes nor no before the facts are checked",
     "Keeps to the agreed boundary and leaves a trace",
     "Offers the manager an explanation for the meeting"
    ],
    "pushback": {
     "lines": [
      "It is one fault. Nobody will notice.",
      "I am your manager. I take responsibility."
     ],
     "model": "I understand, and what we say about it is up to you. But the time of the report is fixed; neither of us can change that. If it comes out later, people will doubt our other numbers too. I will put down the real number, with two sentences you can use in the meeting to explain what happened.",
     "rubric": [
      "Stays calm and does not accuse",
      "Explains the risk to trust",
      "Separates the manager’s decision from the facts"
     ]
    }
   },
   "sayIt": "In 60 seconds, tell a manager why you do not simply adjust a number, and what you will do for them.",
   "terms": [
    {
     "term": "Closing moment",
     "def": "The agreed moment after which a period is only changed with a reason and a message."
    },
    {
     "term": "Trace",
     "def": "The record of a change: old value, new value, who, when and why."
    }
   ]
  },
  {
   "id": "perf.data.average",
   "gist": "An average replaces many cases with one number, so look at the cases themselves too.",
   "title": "One number for many cases",
   "pre": [
    {
     "q": "A team leader says: “A repair takes us 20 days on average.” What do you then know about a single repair?",
     "options": [
      "That it took about 20 days, give or take a few days",
      "Little: it may have taken far less or far more time",
      "That in half of cases it was finished within 20 days",
      "That it most often took 20 days to finish"
     ],
     "answer": "Little: it may have taken far less or far more time",
     "why": "Perhaps one repair took 2 days and another 38: the average is still 20. So the number doesn’t tell you how long one repair takes, nor how often 20 days occurs."
    }
   ],
   "parts": [
    {
     "id": "onenumber",
     "title": "From dots to one number",
     "teach": [
      "Say eight repairs each took a number of days. You can put them as dots on a line, with the days underneath. Each dot is one case: one repair. More to the right is longer. Dots that do not fit side by side are stacked; the height itself means nothing.",
      "The average is all the days added up and divided by the number of cases. So one number replaces all the dots. Handy for a board, but you no longer see where the dots were."
     ],
     "why": [
      "If you first picture the single cases, you know what is about to disappear.",
      "One number fits on a board and in a sentence. What you give up for it is the spread of the cases."
     ],
     "simpler": [
      "Think of the marks in a class. One class average fits on a note, but you no longer know who failed and who got top marks.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "shapes",
     "title": "Three shapes, one average",
     "teach": [
      "Look at three crews with eight repairs each. All three have an average of 20 days: the dashed line. Each dot is one case.\n\n• Bunched: 18 to 22 days.\n• Long tail: most between 10 and 16, with outliers (far from the rest) of 24 and 60.\n• Two groups: four around 10 and four around 30. Not one took about 20."
     ],
     "why": [
      "Three very different crews get the same number on the board. Whoever sees only that number treats them alike."
     ],
     "simpler": [
      "Think of three walking groups that get equally far on average. In the first everyone walks together, in the second one trails far behind, the third splits into fast and slow walkers."
     ],
     "pictures": [
      {
       "id": "perf.data.average.shapes",
       "alt": "Three rows of dots with the same average of 20 days: bunched, with a long tail up to 60, and in two groups around 10 and 30."
      }
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "median",
     "title": "Average and median",
     "teach": [
      "The median is the middle value when you put all cases in order; with an even number it sits halfway between the two middle ones.\n\nOutliers pull the average with them, the median much less.",
      "If average and median lie far apart, look at the cases. If they lie close, look as well: with two groups both are 20, and nobody was there."
     ],
     "why": [
      "One slow case of 60 days shifts the average, while the middle repair stays the same.",
      "Two numbers that are equal do not prove that the cases lie close together."
     ],
     "simpler": [
      "Line up eight people from short to tall. The median is the height in the middle of the line. Swap the tallest for a giant: the middle stays the same, the average shoots up.",
      null
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. The crew with the long tail: 10, 11, 12, 13, 14, 16, 24 and 60 days.\n\nThe average is 20 days. The median is 13.5: halfway between the fourth and the fifth value.\n\nSay “our repairs take 20 days” and it sounds normal. Yet six of the eight were done within 16 days. The 60 deserves a question of its own: what happened there?"
     },
     "ask": [
      "r2",
      "r3",
      "c1"
     ]
    }
   ],
   "said": "What you hear at the client: “On average it takes us 20 days.”",
   "recall": [
    {
     "q": "A board shows only “average lead time 12 days”, measured from order to delivery. Which of these things can you not get from that one number?",
     "options": [
      "That lead time is counted in days and not in hours",
      "How long the orders took on average, taken together",
      "That the number covers more than a single order at once",
      "Whether some orders took far longer than the others"
     ],
     "answer": "Whether some orders took far longer than the others",
     "why": "The average sums the cases up. Outliers can be hidden in it; you see them only in the single cases. An average can even describe nobody: of 4,063 US Air Force flying personnel (1952), not one was around average on all ten body measurements."
    },
    {
     "q": "A crew did eight repairs. They took 9, 10, 10, 11, 29, 30, 30 and 31 days; on average that is 20. A new customer asks how long his repair will take. What do you say?",
     "options": [
      "About 10 or about 30 days; I will find out which of the two",
      "About 20 days, because that is the average of the repairs",
      "A bit more than 20 days, then I am on the safe side",
      "About 10 days, because half of the repairs manage that"
     ],
     "answer": "About 10 or about 30 days; I will find out which of the two",
     "why": "None of the eight took about 20 days: the average falls in the gap between two groups. Apparently there are two kinds of repair. Find out which kind the customer’s belongs to. With 10 days you are almost three weeks out in half of the cases, and a bit more than 20 is right for nobody."
    },
    {
     "kind": "all",
     "q": "You compare how long repairs take in two teams. Team A: average 20 days, median 13. Team B: average and median both 20. What can you take from this? Select all that apply.",
     "options": [
      "In team A a few long repairs probably pull the average up",
      "In team B most repairs took about 20 days",
      "In team B there can still be two groups: short and long",
      "In team A a repair of 13 days occurs most often",
      "In team B 20 lies halfway between the shortest and the longest repair"
     ],
     "answers": [
      "In team A a few long repairs probably pull the average up",
      "In team B there can still be two groups: short and long"
     ],
     "why": "The median is the middle one when you put everything in order. A few very long jobs pull up the average, but hardly the median. If the two are equal, you still know little: four jobs of 10 days and four of 30 give 20 for both. So look at the cases themselves."
    },
    {
     "q": "Six of your seven quotes were done quickly, one took very long. You work out the average, and the median: the middle one when you put them in order. What does that one long quote do to the two?",
     "options": [
      "Both shift equally, since the quote counts in both",
      "The median shifts a lot, the average much less",
      "The average shifts a lot, the median much less",
      "Neither changes, since one quote is too few"
     ],
     "answer": "The average shifts a lot, the median much less",
     "why": "For the average you add up all the days, so one very long quote makes the sum much bigger. For the median only the order counts. Whether the longest took 30 or 300 days, the middle one stays the same."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "You line up how long every job of one kind took. Match each description of those times to the name of the shape.",
     "pairs": [
      [
       "Nearly all cases lie close together",
       "Bunched"
      ],
      [
       "Most are short, a few are very long",
       "Long tail"
      ],
      [
       "There are two kinds of work, each with its own length",
       "Two groups"
      ]
     ],
     "why": "The shape tells you whether one number says enough. If the times are bunched, the average fits nearly every job. With a long tail, a few very long jobs pull it up. With two groups it falls in between, where there is hardly any job."
    },
    {
     "q": "A manager says: “Put in the report for senior management that a repair takes 20 days on average.” You have seen nothing but that one number. What is the best first answer?",
     "options": [
      "“Sure, I will simply put 20 days, because that is the average.”",
      "“May I first see how long the separate repairs took?”",
      "“I would rather take the middle value, which is fairer.”",
      "“Better not, an average gives a false picture.”"
     ],
     "answer": "“May I first see how long the separate repairs took?”",
     "why": "Behind an average of 20 days there may be repairs of around 20 days, but also of 10 and 30. Only when you see them one by one do you know whether the number gives a fair picture. The average is not always misleading, and the middle value is not always fair."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a grid operator the team leader says: “We tell customers a repair takes 20 days on average. That is exactly right.”",
    "ask": "What do you say?",
    "model": "The average may be right and still tell a customer little. Can you show me the last eight repairs? If most are done in two weeks and one took sixty days, “20 days” is true for almost nobody. Then we had better say something else.",
    "rubric": [
     "Grants that the average may be right",
     "Asks for the single cases",
     "Explains what a customer misses in one number"
    ],
    "pushback": {
     "lines": [
      "Customers want one number, not a story with dots.",
      "An average is an average, I cannot make more of it."
     ],
     "model": "I get that, a customer wants one number. That is exactly why I want to know whether that number is true for most customers. If I see the eight cases, I can say which number you can honestly give.",
     "rubric": [
      "Acknowledges the wish for one number",
      "Links the step to what the customer experiences",
      "Asks concretely for the single cases"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why three crews with the same average can still be very different.",
   "terms": [
    {
     "term": "Average",
     "def": "All values added up and divided by the number of cases."
    },
    {
     "term": "Median",
     "def": "The middle value when you put all cases in order."
    },
    {
     "term": "Outlier",
     "def": "A case that lies far from the rest."
    },
    {
     "term": "Long tail",
     "def": "A few cases that take much longer than most."
    }
   ]
  },
  {
   "id": "perf.data.summary",
   "gist": "Pick the summary that fits the question, and check whether open cases are counted before you report.",
   "title": "Which summary fits the question?",
   "pre": [
    {
     "q": "A sales manager asks: “Do we keep our promised delivery time?” Which number do you give?",
     "options": [
      "The number of orders delivered to customers this month",
      "The average delivery time of this month’s orders",
      "The longest delivery time that occurred this month",
      "The share of orders delivered within the promise"
     ],
     "answer": "The share of orders delivered within the promise",
     "why": "The question is about a promise per order. So you count how many orders meet it."
    }
   ],
   "parts": [
    {
     "id": "three",
     "title": "Three questions, three numbers",
     "teach": [
      "Pick the summary to fit the question:\n• What is normal? The median, the middle value in order.\n• Do we keep our promise? The share on time.\n• How bad can it get? A percentile or the slowest cases.",
      "A percentile is a limit that a set share of the cases stays within. If the 90th percentile is 22 days, nine out of ten orders were done within 22 days."
     ],
     "why": [
      "Each question looks at a different part of the dots: the middle, the line of the promise or the far end.",
      "With a percentile you see the extreme without one odd case deciding everything."
     ],
     "simpler": [
      "Think of your trip to work. How long does it usually take, how often are you on time, and how bad is the worst morning? Three questions, three answers.",
      null
     ],
     "ask": [
      "r0",
      "c0"
     ],
     "model": {
      "id": "perf.data.summary.three",
      "after": 1
     }
    },
    {
     "id": "open",
     "title": "What is still open",
     "teach": [
      "Before you report, check whether open cases are missing. An order that has been open for 38 days is late, even though it has not been delivered.",
      "The picture shows 16 delivered orders (filled dots) and 4 that are still open (open circles). An open circle shows how many days the order has been open so far, so it still moves to the right. The promised time is 20 days (the solid line) and the median of the delivered orders is 12 (the dashed line).\n\nOf the delivered ones, 14 were within 20 days. Three open orders are already past 20. The slowest delivered order, ringed, took 46 days."
     ],
     "why": [
      "Whoever counts only delivered orders misses the ones that are already late. The picture turns out too good by itself.",
      "Without the open orders the promise looks kept more often than the customer sees it."
     ],
     "simpler": [
      "Say you count only the guests who left the restaurant happy. You do not count the people still at the table waiting, though they are the very problem.",
      null
     ],
     "pictures": [
      {
       "id": "perf.data.summary.orders",
       "alt": "Dots: 16 delivered orders and 4 still open, with the median at 12 and promised at 20 days. The slowest delivered order, 46 days, is ringed."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. A parts manufacturer reports: “14 of the 16 delivered orders on time.” You look at the open orders.\n\nThree have been open for more than 20 days: 25, 31 and 38 days. They are already late. One of 16 days can still be on time.\n\nCount those three as well and it is not 14 of 16 (88 percent) but 14 of 19 (74 percent).\n\nYou add: “Three open orders are late already too.”"
     },
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "pair",
     "title": "Two numbers side by side",
     "teach": [
      "One number answers one question. So put two side by side, for example the share on time and the slowest cases.",
      "With a percentage always put the number of cases: “88 percent, 14 of 16”. Why small numbers jump so much is explained in the lesson Small numbers and league tables in the module Variation and decisions.\n\nYou can also track how long open work has been open. That is in Agile, in the lesson “Cycle time, throughput and Little’s law”."
     ],
     "why": [
      "Each can look fine while the other misses something. Together they complete each other.",
      "88 percent of 16 orders weighs very differently from 88 percent of 1600. With the count you see that."
     ],
     "simpler": [
      "Think of a school report with a mark and a remark. The mark says how good, the remark what still went wrong.",
      null
     ],
     "ask": [
      "r3",
      "c1"
     ]
    }
   ],
   "said": "What you hear at the client: “Our average delivery time is neatly under the promise.”",
   "recall": [
    {
     "kind": "match",
     "q": "A manager asks three questions about how long customers wait for their order. Match each question to the number that answers it.",
     "pairs": [
      [
       "How long does a normal order take?",
       "The median: the middle one of all waiting times"
      ],
      [
       "Do we keep our promise to the customer?",
       "The share of orders that was on time"
      ],
      [
       "How long do the customers who are worst off wait?",
       "The waiting time of the slowest orders"
      ]
     ],
     "why": "The middle waiting time shows what is normal, even if a few orders take very long. A promise is kept or not, so there you count the share on time. For those who are worst off, you look at the slowest orders. A limit that 90 percent stay within (a percentile) works too."
    },
    {
     "q": "A report says that 95 percent of delivered orders were on time. What do you check first?",
     "options": [
      "Whether last year’s median was worked out the same way",
      "Whether there were more orders this month than last month",
      "Whether open orders are already past the promised time",
      "Whether the board should show average delivery time now"
     ],
     "answer": "Whether open orders are already past the promised time",
     "why": "Counting only delivered orders can hide late open ones. That changes the answer at once; the other questions do not."
    },
    {
     "q": "At the end of the month you count how many orders were on time. The promise is 20 days. One order has been open for 31 days. “Not delivered yet,” says the planner. What do you do with it?",
     "options": [
      "Count it as late, because the 20 days are over",
      "Leave it out, and count it in the month of delivery",
      "Leave it out, because the delivery time is not known yet",
      "Set it apart as unknown, and leave the percentage as it is"
     ],
     "answer": "Count it as late, because the 20 days are over",
     "why": "Nobody knows how long it will take in the end, but the promise is already broken. If you leave it out until delivery, this month looks too good, and the slowest orders are then the ones that stay out of sight longest."
    },
    {
     "kind": "all",
     "q": "Each week you send your manager one line: the percentage of orders delivered on time. What do you add so that he is not satisfied too quickly? Select all that apply.",
     "options": [
      "How many orders are behind the percentage",
      "Whether open orders are already past the promise",
      "The percentage with nothing else, since it reads fast",
      "How long the slowest order took this week",
      "The average, because it reassures the customer"
     ],
     "answers": [
      "How many orders are behind the percentage",
      "Whether open orders are already past the promise",
      "How long the slowest order took this week"
     ],
     "why": "The count, late open orders and the far end show what the percentage keeps quiet. Reassuring is no reason to pick a number."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "A team leader asks: “How long does a customer normally wait here?” A few customers waited extremely long. What is the best answer?",
     "options": [
      "“The share on time, because people grasp that at once.”",
      "“The average, because the whole set counts in it.”",
      "“The slowest order, so that no customer is let down later.”",
      "“The middle waiting time, with the slowest orders next to it.”"
     ],
     "answer": "“The middle waiting time, with the slowest orders next to it.”",
     "close": "“The average, because the whole set counts in it.”",
     "why": "A few customers waited extremely long, and they pull the average up. The middle waiting time, the median, then says better what is normal. The slowest orders next to it show that it sometimes goes wrong. The average is a good answer when there are no outliers."
    },
    {
     "q": "You are working out what share of the orders is on time. A team leader says: “Leave the open orders out, they are not finished yet.” What do you answer?",
     "options": [
      "“Fine, we count those orders once the customer has them.”",
      "“Then I will show them apart, with how many are already late.”",
      "“Then I would count them as delivered, using the date of today.”",
      "“Fine, then I will give the number delivered, not a percentage.”"
     ],
     "answer": "“Then I will show them apart, with how many are already late.”",
     "why": "If an order is still open while its promised date has passed, it is already late. Leave it out and the percentage looks better than it is. Inventing a delivery date or giving only a count hides those late orders too."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A parts manufacturer promises delivery within 20 days. Of the 16 delivered orders 14 were on time; three open orders are already late. The sales manager says: “Put the average delivery time on the weekly board, it always looks neat.”",
    "ask": "What do you say?",
    "model": "Which question do you want that number to answer? If it is about the promise of 20 days, I would show the share on time, with the count. Next to it I would put the open orders that are already late. You do not see those in the average.",
    "rubric": [
     "Asks first which question the board must answer",
     "Names the share on time with the count",
     "Wants the late open orders added"
    ],
    "pushback": {
     "lines": [
      "A percentage is hard to explain to the floor.",
      "Those open orders only make it look worse."
     ],
     "model": "“14 of 16 on time” is clear to everyone. And the open orders do not make it worse, they are already there. If you add them, the floor knows which orders deserve priority today.",
     "rubric": [
      "Makes the percentage concrete with counts",
      "Explains that the late orders already exist",
      "Ties it to an action on the floor"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds which summary you pick for normal, for the promise and for the worst case.",
   "terms": [
    {
     "term": "Percentile",
     "def": "A limit that a set share of the cases stays within, such as nine out of ten."
    },
    {
     "term": "Share on time",
     "def": "The part of the cases that met the promised time."
    },
    {
     "term": "Open case",
     "def": "Work that is not finished yet, such as an order not delivered."
    }
   ]
  },
  {
   "id": "perf.data.mix",
   "gist": "A total can fall while every group gets better, because more of the hard work has come in.",
   "title": "When the total tells a different story",
   "pre": [
    {
     "q": "Small jobs went from 90 to 95 percent on time, large from 50 to 55. Can the total still fall?",
     "options": [
      "No, unless some jobs were counted wrongly",
      "No, as both groups pull the total up",
      "Yes, if far more large jobs have come in",
      "Yes, if far more small jobs have come in"
     ],
     "answer": "Yes, if far more large jobs have come in",
     "why": "The total also depends on how much work each group brings. More large jobs, with 55 percent on time, pull it down. More small jobs pull it up instead."
    }
   ],
   "parts": [
    {
     "id": "paradox",
     "title": "Each group better, total worse",
     "teach": [
      "An installation firm counts jobs finished on time. In month 1 and month 2 we look at small and large jobs and at the total.",
      "Small jobs: from 90 to 95 percent on time. Large jobs: from 50 to 55. Both better. Yet the total went from 82 to 71 percent."
     ],
     "why": [
      "This feels impossible. Whoever has seen it once knows it the next time in a meeting.",
      "The total alone would say: things got worse. The parts say: every kind of work got better."
     ],
     "simpler": [
      "Think of two teams at one club. Both win more often than last year, but the weaker team now plays far more matches. Of all matches together, the club now wins a smaller share.",
      null
     ],
     "pictures": [
      {
       "id": "perf.data.mix.total",
       "alt": "Bars for month 1 and month 2: small jobs 90 and 95 percent, large 50 and 55, total 82 and 71."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "mix",
     "title": "The mix",
     "teach": [
      "The explanation is in the mix: how many jobs there were of each kind. Both months had 100 jobs altogether.\n\n• Month 1: 80 small and 20 large. On time: 72 of 80 and 10 of 20. Total: 82 of 100.\n• Month 2: 40 small and 60 large. On time: 38 of 40 and 33 of 60. Total: 71 of 100.",
      "There were 40 more large jobs and 40 fewer small ones. A large job is late nearly half the time, a small one rarely. So the total falls, although each kind gets better.\n\nSo when a number drops, ask: has the work stayed the same?"
     ],
     "why": [
      "The total is no verdict on one kind of work, but a sum of all kinds with their counts.",
      "That question stops a crew being blamed for a shift in what customers ask."
     ],
     "simpler": [
      "Say a cook made mostly quick dishes and now mostly stews. He is better at each kind, yet it takes longer on average, because there are more stews.",
      null
     ],
     "pictures": [
      {
       "id": "perf.data.mix.jobs",
       "alt": "Table of jobs on time. Small: 72 of 80, then 38 of 40. Large: 10 of 20, then 33 of 60. Total: 82, then 71 of 100."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A service desk reports: the share of tickets solved on time went from 85 to 78 percent. Simple tickets (passwords) got better. Complex tickets (software) did too. In the second month a new system arrived.",
      "ask": "What do you look up, and what do you tell the manager?",
      "reveal": "Look up the count and percentage per kind in both months. Probably there are far more complex tickets because of the new system. If that is right, say: both kinds got better, but there was more hard work. Show the count for each kind."
     },
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "average",
     "title": "What you may not average",
     "teach": [
      "Do not simply average the percentages of groups of different size. Add up the counts on time and divide by all jobs. In month 1 that gives 82, while the average of 90 and 50 comes out at 70.",
      "Percentiles of groups cannot be averaged: the 90th percentile of everything does not follow from two separate 90th percentiles. A percentile is a limit that a set share of the cases stays within. Have it worked out again on all the single cases."
     ],
     "why": [
      "An average of percentages acts as if both groups weigh the same.",
      "A percentile depends on the order of all cases together, and you do not see that in two numbers."
     ],
     "simpler": [
      null,
      "Ask two schools within how many minutes nine out of ten pupils get there. The average of those two numbers is not right for all pupils together. For that you need every travel time."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "show",
     "title": "Total, groups or both",
     "teach": [
      "Choose what you show. The total alone works if the mix is steady. The groups alone if they call for different decisions. Mostly both is fairest: the total, the groups and the counts.",
      "Do not drop the counts per group: without them the reader cannot see the shift."
     ],
     "why": [
      "The total is what senior management asks for, the parts are what the crew can steer.",
      "The counts explain why the total and the parts differ."
     ],
     "simpler": [
      "Think of a shopping receipt. The total alone does not say why it is higher. The lines with counts do.",
      null
     ],
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "What you hear at the client: “The percentage has dropped, so the crew is doing worse.”",
   "recall": [
    {
     "q": "A crew does easy and hard jobs. For both the percentage on time went up, yet the percentage over all jobs together went down. What is the most likely explanation to check?",
     "options": [
      "The share of the hard work has gone up a great deal",
      "Fewer jobs were done in total than in the period before",
      "The measuring was done with a different definition",
      "The percentage of one of the groups was rounded"
     ],
     "answer": "The share of the hard work has gone up a great deal",
     "why": "If more of the work comes from the low-scoring kind, the total sinks without any kind getting worse. The others can play a part, but check the counts first. This is called Simpson’s paradox, after Edward Simpson, who described it in 1951. Others had spotted it earlier."
    },
    {
     "kind": "all",
     "q": "A manager says: “Of all our jobs together, a smaller share was on time than last month.” There are different kinds of work. What do you ask for to understand it? Select all that apply.",
     "options": [
      "The percentage per kind of work in both periods",
      "The number of cases per kind of work in both periods",
      "The total percentage for the same month last year",
      "Whether the kinds of work are named the same in both",
      "A new target for next month’s total"
     ],
     "answers": [
      "The percentage per kind of work in both periods",
      "The number of cases per kind of work in both periods",
      "Whether the kinds of work are named the same in both"
     ],
     "why": "That shows whether the parts got better or worse, whether the mix shifted and whether you compare the same kinds. Another total or a new target does not explain the drop."
    },
    {
     "q": "Crew A gets 90 percent of 100 jobs on time, crew B 50 percent of 20. Where does the total lie?",
     "options": [
      "That cannot be said without the list of jobs",
      "At 70 percent, halfway between the two percentages",
      "Closer to 50, since hard work pulls the total down",
      "Closer to 90, since crew A did most of the jobs"
     ],
     "answer": "Closer to 90, since crew A did most of the jobs",
     "why": "Crew A has five times as many jobs, so it weighs more. Averaging 90 and 50 acts as if they were equal in size."
    },
    {
     "q": "Each crew knows within how many days 90 percent of its jobs are done. That line is called the 90th percentile. How do you work it out for two crews together?",
     "options": [
      "You take the average of the two percentiles",
      "You give the crew with the most jobs more weight",
      "You work it out again on the jobs of both crews",
      "You take the higher percentile, to be on the safe side"
     ],
     "answer": "You work it out again on the jobs of both crews",
     "why": "A percentile depends on the order of all the jobs together. That order is not in two separate numbers, not even if you weigh them."
    },
    {
     "kind": "match",
     "q": "You want to put figures about two kinds of work or two crews on the board fairly. Match each case to what you do.",
     "pairs": [
      [
       "The total falls while both kinds rise",
       "Show how much work there was of each kind"
      ],
      [
       "One percentage for two groups of unequal size",
       "Add up the counts, then divide"
      ],
      [
       "One limit for two crews, which 90 percent of the jobs stay within",
       "Put the single jobs of both crews together and calculate again"
      ]
     ],
     "why": "If both kinds rise and the total falls, more hard work came in: show that. If one group is bigger, it must weigh more, so you work with counts. You find a limit for 90 percent (a percentile) by putting all the jobs together in order."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "Senior management wants one number: what share of all jobs was on time. The share of easy and hard jobs shifts every month. What is the best proposal?",
     "options": [
      "The total by itself, since that is what they ask for",
      "The total with the groups and the counts next to it",
      "The best group, so that the mood stays good",
      "An average of the group percentages as the total"
     ],
     "answer": "The total with the groups and the counts next to it",
     "close": "The total by itself, since that is what they ask for",
     "why": "The total answers the question, the groups and counts show why it moves. The total by itself is enough when the mix stays the same, but here it shifts every month. An average of percentages is a wrong total."
    },
    {
     "q": "A team leader has two types of jobs. He says: “Of both, a bigger share was finished on time.” Yet the on-time percentage of all the work together fell. What do you say?",
     "options": [
      "“Both can be true. Do you have the counts per kind?”",
      "“Then the count must be wrong, let us count again.”",
      "“The total counts, so things got worse.”",
      "“Then we leave out the total, because it gives a false picture.”"
     ],
     "answer": "“Both can be true. Do you have the counts per kind?”",
     "why": "It can be true if there were more jobs of the kind that is late more often. They pull the percentage of everything together down. The counts per kind show whether that is so. If you leave out the total, nobody knows why it fell."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A grid operator looks at jobs on time. Small jobs went from 90 to 95 percent, large from 50 to 55, the total from 82 to 71. The regional manager says: “71 percent. That crew has let things slide.”",
    "ask": "What do you say?",
    "model": "The total has dropped, I see that too. But small and large both got better. Maybe there were far more large jobs; those are late more often. Do you have the counts per kind? Then we know, before we say anything about the crew.",
    "rubric": [
     "Asks for the counts per kind of job",
     "Says that both kinds got better",
     "Names more large jobs as a possible explanation"
    ],
    "pushback": {
     "lines": [
      "For me the total counts, senior management goes by it.",
      "That sounds like an excuse for the crew."
     ],
     "model": "The total stays, I am not arguing with that. I would put the two kinds and the counts next to it. Then senior management can see whether there was more hard work. How the crew is doing shows in the kinds, and both improved.",
     "rubric": [
      "Keeps the total in the overview",
      "Adds counts and kinds",
      "Separates the shift from the crew’s performance"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how every group can get better while the total falls.",
   "terms": [
    {
     "term": "Mix",
     "def": "How much of each kind of work there was in a period."
    },
    {
     "term": "Total",
     "def": "All cases or kinds of work together in one number."
    }
   ]
  },
  {
   "id": "perf.data.blindspot",
   "gist": "Put the worst cases next to the summary, and watch for a summary that changes halfway through the year.",
   "title": "What senior management does not see",
   "pre": [
    {
     "q": "Faults are restored within two hours on average. Can a customer still have been without power for a whole day?",
     "options": [
      "No, the average would then be far above two hours",
      "Yes, but then the average was worked out wrong somewhere",
      "No, since a fault like that is counted as another kind",
      "Yes, one long fault disappears among many short ones"
     ],
     "answer": "Yes, one long fault disappears among many short ones",
     "why": "An average can be right while one customer had a very bad day. You only see that in the single cases."
    }
   ],
   "parts": [
    {
     "id": "rare",
     "title": "Rare but serious",
     "teach": [
      "A summary can be right and still leave out something important: a rare case with large consequences.",
      "Say a grid operator restores faults in 2 hours on average. Once a care home was without power for 14 hours. The average barely moves. For those residents it was a very different day.\n\nOne serious case is always looked into, whether the number is red or not."
     ],
     "why": [
      "The more ordinary cases there are, the less one heavy case shows in the average.",
      "Senior management decides on money and attention. If they do not see the worst, they can do nothing about it."
     ],
     "simpler": [
      "Think of a school where hardly anyone is late. One child who spent three hours walking there vanishes in the percentage, yet is worth a talk.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "worst",
     "title": "The worst cases next to it",
     "teach": [
      "Before each report, look up the worst cases yourself and put them next to the summary: what was it, how long, and what was done?",
      "Look at the worst three, not only at the percentage. Agree who does it, or nobody will. This is a way of working from practice, not a research finding.\n\nHow to say in one sentence what a number hides is in the lesson Who owns the definition? of the module Indicators that steer."
     ],
     "why": [
      "A summary is made to simplify. You put the worst cases back in on purpose.",
      "Without a name and a moment it stays a good intention that is the first to go when things get busy."
     ],
     "simpler": [
      "Think of a weather report. The average temperature for the week is mild, but the storm warning stands apart next to it.",
      null
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A parts manufacturer reports each month: “97 percent of orders on time.” This month a maker of medical devices got a part 23 days late.",
      "ask": "What do you put next to the summary?",
      "reveal": "A line with the worst three: which customer, how many days late, what the cause was and what was done. For this customer also: who has spoken to them? The percentage may stay, with that line under it."
     },
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "swap",
     "title": "A different summary halfway",
     "teach": [
      "Look at the lead time per month. Up to June it shows the average, from July the median. The dashed line is labelled “from here: median, not average”. On a real board such a text may be missing.",
      "From June to July the number jumps from 14 to 9 days. There is a break in the series: lead time is still measured the same way, but from July it is summed up differently. The median, the middle value in order, often lies below the average. The drop can come from that. Ask why, and who decided it."
     ],
     "why": [
      "A better number from a different calculation is no improvement of the work.",
      "Not every switch is dishonest. You ask for the reason before you have a verdict."
     ],
     "simpler": [
      "Say you suddenly weigh yourself without shoes instead of with them. You weigh less, but you have not lost weight.",
      null
     ],
     "pictures": [
      {
       "id": "perf.data.blindspot.break",
       "alt": "Line of lead time per month, with a break after June: from here median, not average. Around 14 days before the break, around 9 after it."
      }
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "both",
     "title": "Old and new side by side",
     "teach": [
      "Show both summaries for a while, on the same cases. In the picture the whole year is worked out in two ways: the average stays around 14 days, the median around 9. The jump is gone. So the work did not get faster in July.\n\nNote when and why it was switched.",
      "Calmly ask the maker why it was switched. There can be a good reason. How to contradict someone’s number is explained in the lesson The comparison senior management makes in the module Variation and decisions.\n\nDo you think it was made to look better on purpose? Then tell only your own project lead what you saw. He follows the client’s rules. Do not dig and do not confront anyone."
     ],
     "why": [
      "With both side by side the reader sees for himself how much of the gap comes from the calculation.",
      "A suspicion of intent is serious. You do not carry it into the meeting on your own."
     ],
     "simpler": [
      "Think of the Dutch switch from guilders to euros. For a while the price tag showed both prices. So you could see that bread had not suddenly become cheaper.",
      null
     ],
     "pictures": [
      {
       "id": "perf.data.blindspot.both",
       "alt": "Two lines over twelve months: the average stays around 14 days, the median around 9. Neither jumps in July."
      }
     ],
     "ask": [
      "r3",
      "r4",
      "c1"
     ]
    }
   ],
   "said": "What you hear at the client: “Since July we use the median, and look how well it is going.”",
   "recall": [
    {
     "q": "One customer had no power for nine days. The monthly report says: 97% of faults repaired within a day. That is correct. Why do you not see that customer in it?",
     "options": [
      "Because rare cases are not recorded in the system",
      "Because one heavy case barely moves a summary of many",
      "Because a summary removes the serious cases by default",
      "Because management wants percentages rather than days"
     ],
     "answer": "Because one heavy case barely moves a summary of many",
     "why": "An average or percentage covers all cases together. One fault of a whole day among a thousand short ones hardly changes that number. So the report is correct, and still you read nothing about it. That is why you look up the worst cases separately."
    },
    {
     "q": "Your report for senior management says that 96% of the power cuts were fixed on time. A technician tells you about a customer who lost power four times in one month. What do you do with your report?",
     "options": [
      "Mention this customer in it, next to the percentage",
      "Nothing, because the four power cuts are already in the percentage",
      "From now on, work out the percentage per customer",
      "Nothing, but do call the customer yourself to apologise"
     ],
     "answer": "Mention this customer in it, next to the percentage",
     "why": "Each power cut may have been fixed neatly on time, and still this customer was in the dark four times. No percentage shows you that, not even a different one. So put the worst cases next to it. Calling is kind, but then management still doesn’t know."
    },
    {
     "q": "The board always showed the average lead time. From July it shows the median: the middle one when you put all jobs in order. The number drops from 14 to 9 days. What do you say?",
     "options": [
      "“The median is wrong, go straight back to the average.”",
      "“Great, the crew started working much faster in July.”",
      "“That may come from the calculation. What was the average in July?”",
      "“This is plain cheating, so I will report it to senior management.”"
     ],
     "answer": "“That may come from the calculation. What was the average in July?”",
     "why": "In July it was worked out differently. A few very long jobs pull an average up, but hardly a median. With July’s average next to it you see whether the work really got faster. It is too early for a compliment or an accusation."
    },
    {
     "kind": "all",
     "q": "The board used to show the average delivery time. From this month it shows the median, the middle value. What do you put with it to keep it honest? Select all that apply.",
     "options": [
      "Average and median side by side for a while",
      "A mark at the month in which it was switched",
      "The median by itself, since it is now the agreement",
      "The reason for the switch and who decided it",
      "A line that starts in the month of the switch"
     ],
     "answers": [
      "Average and median side by side for a while",
      "A mark at the month in which it was switched",
      "The reason for the switch and who decided it"
     ],
     "why": "Both summaries, the mark and the reason show where the jump comes from. Without the old months, or with one summary, nobody can see that."
    },
    {
     "q": "A manager at the client had the average on the board replaced by the median, which makes his delivery time look shorter. You suspect he did it on purpose. Whom do you tell?",
     "options": [
      "Nobody; you leave the wall board as it is",
      "The manager’s crew, to gather support",
      "Senior management, at the very next meeting they have",
      "Your own project lead, who decides what happens next"
     ],
     "answer": "Your own project lead, who decides what happens next",
     "why": "You have a suspicion, not proof. If you tell others or go to senior management, you may harm someone who did nothing wrong. If you keep silent, nobody looks into it. Your project lead knows the agreements with the client and can have it checked properly."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "The monthly report for senior management only says what share of the orders was on time. You also want to show where things really went wrong. Put the steps in the right order.",
     "items": [
      "Collect all the single orders of that month",
      "Look up the worst cases among them",
      "Find out the cause of each worst case",
      "Put them next to the percentage with cause and action"
     ],
     "why": "A percentage does not show single orders, so you collect those first. From them you pick the worst, and only then do you know whose cause to look into. Without a cause senior management can do nothing with it. That is why the report comes last."
    },
    {
     "kind": "best",
     "q": "Since July delivery time has been worked out differently, which makes it look shorter. From now on the director wants to show only the new number. What is the best proposal?",
     "options": [
      "“Show the old one next to it for three months, with the reason.”",
      "“Fine, the new number is clear enough, nothing more is needed here.”",
      "“Then we show the old one again, which is fairer.”",
      "“Then I simply remove the months before July.”"
     ],
     "answer": "“Show the old one next to it for three months, with the reason.”",
     "close": "“Fine, the new number is clear enough, nothing more is needed here.”",
     "why": "Both for a while shows what the switch did and why. The new number alone is enough once everyone knows about the switch. Until then the nicer number looks like an improvement, while only the counting has changed."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a parts manufacturer the lead time on the wall board dropped in July from 14 to 9 days. The director says: “Since July we show the median. Put that in the management report too, it looks good.”",
    "ask": "What do you say?",
    "model": "That can be done, with one addition. A median often lies below an average, so the jump in July need not come from the work. I will set both down for three months, with the reason for the switch. And the worst three orders below.",
    "rubric": [
     "Says the jump may come from the calculation",
     "Proposes showing both for a while",
     "Adds the worst cases"
    ],
    "pushback": {
     "lines": [
      "Senior management has no time for two numbers.",
      "You are suggesting that we hide something."
     ],
     "model": "I am not suggesting anything; the median is a sound choice. But without a word of explanation they will think we got faster. Two numbers in one line, with the reason, takes a minute and saves a hard question later.",
     "rubric": [
      "Accuses nobody",
      "Explains the risk of misunderstanding",
      "Keeps the proposal short and doable"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what you put next to a summary and what you do when the summary changes.",
   "terms": [
    {
     "term": "Summary",
     "def": "One number that replaces many cases, such as an average or median."
    },
    {
     "term": "Break",
     "def": "A point in a series from which things are measured or worked out differently."
    },
    {
     "term": "Worst cases",
     "def": "The few cases with the largest consequences or the longest duration."
    }
   ]
  }
 ]
};
