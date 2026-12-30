export default {
 "lessons": [
  {
   "id": "perf.behaviour.attention",
   "gist": "A number on the board pulls attention, so ask beforehand what will get less time from now on.",
   "title": "What you measure gets attention",
   "pre": [
    {
     "q": "From Monday, a team leader puts the number of finished work orders per week on the board. What will probably change first?",
     "options": [
      "The crew starts working carelessly to score as high as possible",
      "Little changes as long as no bonus is tied to the number",
      "The crew pays more attention to getting orders finished",
      "The rest of the crew’s work speeds up at the same pace too"
     ],
     "answer": "The crew pays more attention to getting orders finished",
     "why": "What is counted in plain view stands out. Attention can move towards it, even without a bonus."
    }
   ],
   "parts": [
    {
     "id": "shift",
     "title": "Attention moves",
     "teach": [
      "A working day holds more to do than there is attention, so people choose. A number on the board helps them: what is counted stands out.\n\nSo something can start moving: the score comes up in the daily stand-up and that work gets picked up sooner.\n\nThe strongest research on this is about work where money hangs on a result. That a number without money pulls attention too is plausible, but less well proven. So it can happen; it need not."
     ],
     "why": [
      "A number everyone can see is a message from management: we think this matters. People turn towards it."
     ],
     "simpler": [
      "Think of a step counter. Once you see your steps, you take the stairs more often. Nobody asked you to do anything different; you simply see what is being counted."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "intended",
     "title": "Often that is the point",
     "teach": [
      "That attention moves is no mistake. It is often the very reason to put a number up. A crew that sees the count of late work orders every morning picks those orders up sooner. That is what you wanted.\n\nSo a number is not the problem. It only gets awkward when you forget that the attention comes from somewhere."
     ],
     "why": [
      "You want people to do something different from yesterday. If attention does not move, nothing about the work changes."
     ],
     "simpler": [
      "Think of a torch. You point it at something because you want to see it well. That works. It is only a nuisance when you forget that the rest of the room gets darker."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "less",
     "title": "What gets less?",
     "model": {
      "id": "perf.behaviour.attention.less",
      "after": 0
     },
     "teach": [
      "A new number does not make the working day longer. Time for the counted work comes from somewhere. Often from work nobody counts: helping a colleague, tidying up, reporting a small fault.\n\nThat is not cheating. People do their jobs and follow what management seems to care about.",
      "So ask one question before the start: “What will get less time because of this?” If you can do without it, no problem. If you cannot, agree how you will keep an eye on it. Sometimes looking on the floor yourself is enough."
     ],
     "why": [
      "Nobody asks after what is not on the board. It slowly fades without anyone deciding that it should.",
      "Beforehand you can still agree something. Afterwards you only notice once something has been left undone."
     ],
     "simpler": [
      "Think of a suitcase that is already full. Put something in and something has to come out. Better that you choose what comes out than find out when you arrive.",
      "Think of your diary. When you say yes to a new appointment, you ask yourself what has to move. You check before, not once you are already late."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "warehouse",
     "title": "An example: the warehouse",
     "example": {
      "kind": "worked",
      "text": "This example is made up. Orders leave too late. So a warehouse manager puts up a new number: picks per hour. A pick is one order line you take from the rack.\n\nAfter three weeks the average has gone from 62 to 71. That was the aim.\n\nYou walk along for a morning and also see what gets less time. Empty pallets stay in the aisle. Nobody reports any more that a location was filled wrongly.\n\nYou suggest that the manager says out loud that reporting and tidying are part of the job, and keeps an eye on it daily."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Put it on the board and it will get better by itself.”",
   "recall": [
    {
     "q": "A production leader asks why he should put changeover times on the board, since the crew already knows changeovers matter. What do you say?",
     "options": [
      "With a number on the board, changeovers get much faster by themselves",
      "Without a board the crew does not really know what a changeover involves",
      "On the board you can later see which shift changed over too slowly",
      "People who see the score daily will pick up changeovers sooner"
     ],
     "answer": "People who see the score daily will pick up changeovers sooner",
     "why": "Knowing something matters differs from seeing it every day. The board directs attention; it only gets shorter once people act on it."
    },
    {
     "q": "A team leader put up the number of late orders. Now he is alarmed: in the daily stand-up the crew talks of little else. What do you say?",
     "options": [
      "Take the number down before the crew starts steering by nothing else",
      "That is why you put it up; now see what has to give way for it",
      "Just wait, it will fade once the novelty of the number wears off",
      "Good, so the work is better now and there is nothing left to check"
     ],
     "answer": "That is why you put it up; now see what has to give way for it",
     "why": "Attention to late orders was the goal. All you still need to know is what gets less time because of it."
    },
    {
     "q": "From Monday a service desk will count the number of tickets closed per day. Which question do you ask beforehand to see what it will cost?",
     "options": [
      "Which work will get less time than now because of this?",
      "Who in the team closes the fewest tickets at the moment?",
      "How much time per day will keeping the count itself take?",
      "How often per week will we discuss the new number together?"
     ],
     "answer": "Which work will get less time than now because of this?",
     "why": "The day does not get longer. The price of the number is in the work that gets less time. Who closes fewest says nothing about that."
    },
    {
     "kind": "best",
     "q": "In a workshop, repairs per day go up, but used tools are now often left lying around. What is the best first step?",
     "options": [
      "Take the number off the board, since it is clearly doing harm",
      "Ask the fastest technicians why they in particular leave tools lying",
      "Say with the manager that tidying is part of the job, and watch",
      "Have the evening shift put the tools away from now on"
     ],
     "answer": "Say with the manager that tidying is part of the job, and watch",
     "close": "Take the number off the board, since it is clearly doing harm",
     "why": "The number does what it had to do. First you name what must not drop away. Only if that fails does taking it down come up."
    }
   ],
   "practice": [
    {
     "q": "A company is going to count three things that were not counted before. Match each count to the work that will probably get less time because of it.",
     "kind": "match",
     "pairs": [
      [
       "Phone calls per hour",
       "Patiently drawing a customer out"
      ],
      [
       "Parcels packed per hour",
       "Reporting a damaged box"
      ],
      [
       "New drawings per week",
       "Answering questions about old drawings"
      ]
     ],
     "why": "Each time it is work that falls in the same hours but not in the count."
    },
    {
     "q": "A maintenance crew now counts finished work orders. Which work now risks getting less time? Choose all that apply.",
     "kind": "all",
     "options": [
      "Picking up short jobs from the week plan",
      "Training a new colleague",
      "Reporting a leak on a machine you did not come for",
      "Signing off the work order in the system",
      "Finishing the planned work order for the day"
     ],
     "answers": [
      "Training a new colleague",
      "Reporting a leak on a machine you did not come for"
     ],
     "why": "Training and reporting do not count as an order. Short jobs, signing off and the planned work order each produce one."
    },
    {
     "q": "A team leader wants to put up a new number. Put the steps in a logical order.",
     "kind": "order",
     "items": [
      "Say what should get more attention",
      "Ask which work will then get less time",
      "Agree what must not drop away",
      "Look on the floor after a few weeks"
     ],
     "why": "First the aim of the attention, then its price, then the agreement, and only then do you check whether it holds."
    }
   ],
   "situation": {
    "scene": "The team leader of a maintenance crew wants to put the number of finished work orders per week on the board from next month. He asks whether you think it is a good idea.",
    "ask": "What do you tell him?",
    "model": "I would say: good idea if you want work finished sooner, because that is where the attention will go. One question first: what will get less time? Training, reporting, tidying? If any of that must not drop away, let’s agree now how we will see it.",
    "rubric": [
     "Says what the number can do well",
     "Asks what gets less time, without distrusting anyone",
     "Proposes agreeing beforehand what must not drop away"
    ],
    "pushback": {
     "lines": [
      "My people are professionals. They won’t suddenly leave things lying.",
      "You’re making this complicated. It’s just a number on a board."
     ],
     "model": "I believe that, and it isn’t about unwillingness. The day isn’t any longer, so good people choose what you visibly make important. That is why I want to know what may give way. Shall we write it down with two technicians? It takes a quarter of an hour.",
     "rubric": [
      "Does not contradict him about the crew or blame anyone",
      "Explains that time is limited",
      "Proposes a small, concrete step"
     ]
    }
   },
   "sayIt": "Explain to a team leader in 60 seconds what a number on the board does to attention, and which question you ask first.",
   "terms": [
    {
     "term": "Daily stand-up",
     "def": "A short team meeting at the start of the day, often by the board."
    },
    {
     "term": "Work order",
     "def": "An instruction for a job, saying what has to be done and where."
    }
   ]
  },
  {
   "id": "perf.behaviour.gaming",
   "gist": "Once a measure becomes a target it stops being a good measure: people move the number without improving what it shows.",
   "title": "When the number becomes the goal",
   "pre": [
    {
     "q": "A customer service team is rewarded for short average call times. What is a likely side effect?",
     "options": [
      "Agents hang up before the problem is solved, so customers call back",
      "Customers get better help, because agents get to the point faster",
      "Fewer customers call, because answers are quicker to get",
      "Nothing much changes about call time: they ignore the reward"
     ],
     "answer": "Agents hang up before the problem is solved, so customers call back",
     "why": "The cheapest way to shorten calls is to end them early. The number improves while the service gets worse."
    }
   ],
   "parts": [
    {
     "id": "goodhart",
     "title": "Goodhart’s law",
     "model": {
      "id": "perf.behaviour.gaming.goodhart",
      "after": 1
     },
     "teach": [
      "Ordinary attention is different from pressure. Put pressure on a number and people look for the easiest way to move it, even if the work gets no better. That is gaming: playing the number.\n\nAt the American bank Wells Fargo, staff were under heavy sales targets. To hit them and earn a bonus, they opened accounts without customers’ consent. In 2016 a regulator reported about two million accounts and credit card applications where that consent may have been missing.",
      "The economist Charles Goodhart warned in 1975 that a number you start steering by begins to behave differently. The familiar sentence comes from the anthropologist Marilyn Strathern (1997): “When a measure becomes a target, it ceases to be a good measure.” A measure is the number you use to measure something. This is called Goodhart’s law."
     ],
     "why": [
      "The number was a sign that something went well. Chase the sign and it can come loose from the work.",
      "Before the pressure, the number went along with good work. That link breaks when people work on the number by itself."
     ],
     "simpler": [
      "Think of a thermometer by a sickbed. Hold it against the radiator and it shows a fever, but you learn nothing about the patient. A number someone has to hit goes the same way.",
      "Think of a teacher who only prepares pupils for one test. The score then mostly says they know the test, not that they understand the subject."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "forms",
     "title": "How it goes, and why",
     "model": {
      "id": "perf.behaviour.gaming.forms",
      "after": 1
     },
     "teach": [
      "Gaming often looks like this. Shifting work or faults just outside the measured period. Or cherry-picking, doing the easy jobs to hit a count and leaving the hard ones. Or quietly changing what counts. Sometimes figures are simply made up.\n\nYou can hit a short call time, for instance, by hanging up sooner.",
      "Usually these are not bad people. Say you are judged on a number, you cannot change the work, and Friday is coming. Making the number come out is then an understandable way out.\n\nA perverse incentive is a reward that encourages the opposite of what you wanted. Steve Kerr described this in 1975: rewarding A while hoping for B."
     ],
     "why": [
      "Each of these is cheaper than really improving the work. So it is often the first way out that comes to mind.",
      "Blame the person and the goal stays as it is. The next one in that seat will probably do the same."
     ],
     "simpler": [
      "Think of tidying before visitors. Everything goes quickly into a cupboard. The room looks neat, but nothing is sorted. You have only moved what was in sight.",
      "Think of a child who gets ice cream for an empty plate. The sprouts go to the dog. The child is not mean; the deal asks for an empty plate, not for eating."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. A grid operator links a team bonus to the share of outages restored within 4 hours. In one quarter it goes from 88% to 97%. In the same quarter, outages that return at the same address within 30 days go from 6 to 14 per 100.\n\nThe suspicion: the clock is stopped with a temporary fix. Power is back, the real repair is left.\n\nThe grid operator with the team bonus: check first, do not accuse. You compare the outages with follow-up orders (jobs to finish a repair) and ask the crews what they do to make the 4 hours.\n\nOnly then change the goal: put returning outages beside the 4 hours and propose taking the bonus off that single number. The employer and HR, the personnel department, decide on that. That the work itself can suffer too is in the lesson Measuring to learn or to judge.",
      "split": "The grid operator with the team bonus:"
     },
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "signs",
     "title": "The warning signs",
     "teach": [
      "You spot gaming because the number improves and little else does. Watch for jumps just before a deadline, and for a paired number going the wrong way: on-time delivery up, complaints up too.\n\nWatch too for a pile-up just above the threshold, the line between red and green. The made-up chart shows the number of team scores per band, with the threshold at 90%. The column 88 counts the scores from 88 to 90%. There is hardly anything just below the threshold and a lot just above the threshold.",
      "Then ask on the floor, without blame: “What do you have to do to get this green?” And ask yourself: “If I wanted to hit this number without improving anything, how would I do it?”"
     ],
     "why": [
      "Ordinary results are spread out, around a line too. A gap below and a peak above points to steering by the line itself.",
      "The people who do the work know how the number comes about. Without blame they tell you sooner."
     ],
     "simpler": [
      "Think of a height limit at a roller coaster. If hardly anyone is just under it and very many are just over, people are standing on tiptoe.",
      "Think of a technician explaining how the repair time gets noted. Ask who is fiddling and he goes quiet. Ask how it goes and he explains."
     ],
     "pictures": [
      {
       "id": "perf.behaviour.gaming.bands",
       "alt": "Columns with the number of team scores per band: very few just below the line of 90, a tall column just above."
      }
     ],
     "ask": [
      "r1",
      "c2"
     ]
    },
    {
     "id": "pair",
     "title": "A second number beside it",
     "teach": [
      "If you see the number being played, change the measure and put a second number beside it that shows the side effect. Do you measure fast repairs? Then also count what comes back within 30 days. Do you measure on-time delivery? Then also count how often the promised date was moved.",
      "Such a pair is not watertight. So look at the work itself too, and change the definition when you see how it is being played. Also propose hanging no bonus on that single number."
     ],
     "why": [
      "Two numbers that pull against each other make it harder to hit one at the cost of the other.",
      "Someone who finds one way out will in time find the next. Watching is cheaper than months of a pretty number."
     ],
     "simpler": [
      "Think of scales and a belt. If you lose weight by not drinking, the belt says something else than the scales. Together they are harder to fool.",
      "Think of a new lock. It stops a lot, but not everything. So you check now and then that the door is still shut."
     ],
     "ask": [
      "r2",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “That number got a lot better very fast. What did people have to do to make it green?”",
   "recall": [
    {
     "q": "The British economist Goodhart warned about what happens when people are judged on one number. Which example fits his warning?",
     "options": [
      "A team does not measure its mistakes, so nobody works on them",
      "Salespeople visit just anyone, so that their number of visits rises",
      "A few machines need most of the repairs in the plant",
      "A two-day job takes a week, because that much time is available"
     ],
     "answer": "Salespeople visit just anyone, so that their number of visits rises",
     "why": "The number of visits was meant to show how well selling goes. Once it is a target it no longer says that: it rises while nothing extra is sold. In the other examples something goes wrong too, but the number still simply shows what is happening."
    },
    {
     "q": "A team is judged on a figure for which a minimum has been set. Which pattern warns you that people are playing the figure?",
     "options": [
      "Results vary randomly around the average",
      "Results cluster just above the threshold",
      "The number improves slowly over several months",
      "Two paired numbers improve together"
     ],
     "answer": "Results cluster just above the threshold",
     "why": "Real results are spread out: sometimes well above the limit, sometimes below. If a striking number of people only just make it, they may be moving work to the next week or rounding up. It is not proof, so first look at how the counting is done."
    },
    {
     "q": "Technicians get a bonus per completed job. The number of jobs is rising, but the difficult jobs are left longer and longer. What addresses the cause?",
     "options": [
      "Speaking to the technicians about the jobs that are left",
      "Letting a difficult job count for more than an easy one",
      "Raising the bonus, so that more jobs get done",
      "Having the planner put the difficult jobs first"
     ],
     "answer": "Letting a difficult job count for more than an easy one",
     "why": "The technicians do just what the bonus rewards. Speaking to them or a list helps for a while, but an easy job still brings in more. In Hanoi in 1902 you got money per rat tail, and soon rats without tails were running around. So change what you count, and track what is left behind."
    },
    {
     "q": "Before a bonus was linked to restoration time, 6 of every 100 restored outages came back at the same address within 30 days. After the bonus, 14 of every 100 did. By how many percentage points did this repeat rate rise?",
     "number": 8,
     "tolerance": 0.1,
     "unit": "percentage points",
     "hint": "Look at what is asked: percentage points, not percent. Which two percentages do you set side by side?",
     "why": "From 6% to 14% is a rise of 14 − 6 = 8 percentage points. (In relative terms that is a rise of about 133%, which is why you say “points” to be clear.)"
    }
   ],
   "practice": [
    {
     "q": "A supervisor gets a target of five safety walks a week, rounds in which you look for what is unsafe. What is gaming?",
     "options": [
      "He walks four, because the fifth does not fit in a busy week",
      "He walks five and finds more problems than he did before",
      "He asks for a lower target, as he cannot manage the fifth",
      "He walks five loops in a quarter of an hour and looks at nothing"
     ],
     "answer": "He walks five loops in a quarter of an hour and looks at nothing",
     "why": "The count is right, but the point of the walk, seeing what is unsafe, is gone. Walking four or asking for less is open, not a game."
    },
    {
     "q": "Which of these actions are gaming? Choose all that apply.",
     "kind": "all",
     "options": [
      "Leaving a hard fault lying so as to hit the count",
      "Planning an extra technician so that more work gets done",
      "Booking a complaint as a “question” so it does not count",
      "Moving an order from the 31st to the 1st so the month is green",
      "Ordering a part that makes the repair faster"
     ],
     "answers": [
      "Leaving a hard fault lying so as to hit the count",
      "Booking a complaint as a “question” so it does not count",
      "Moving an order from the 31st to the 1st so the month is green"
     ],
     "why": "In all three the number changes and the work does not. An extra technician and a better part improve the work itself."
    },
    {
     "q": "A crew has to close tickets within 24 hours. Many are closed just before the 24 hours and almost none just after. What do you do first?",
     "options": [
      "Ask on the floor what happens to make the 24 hours",
      "Tell the team leader that the crew is fiddling the times",
      "Move the line to 30 hours, so that the peak disappears",
      "Wait three more months to see whether the number changes"
     ],
     "answer": "Ask on the floor what happens to make the 24 hours",
     "why": "The peak is a clue, not yet proof of fiddling. First you hear how the time comes about."
    },
    {
     "q": "A second number shows whether people reach the first one at the cost of something else. Which second number goes with which goal?",
     "kind": "match",
     "pairs": [
      [
       "Repair faults fast",
       "How often the fault returns"
      ],
      [
       "Buying cheaply",
       "Stoppages due to poorly delivered material"
      ],
      [
       "Many orders per hour",
       "Share of orders delivered wrongly"
      ]
     ],
     "why": "Each second number looks at the easiest way to hit the first one without the work getting better."
    }
   ],
   "situation": {
    "scene": "At a parts manufacturer, the purchasing manager proudly reports that average purchase prices are down 8% this year, which is her bonus target. You have also seen that line stops caused by late or wrong parts from a new, cheaper supplier rose from 3 to 11 per month.",
    "ask": "How do you raise this in the management meeting?",
    "model": "I’d first credit the saving: 8% is real money. Then put the two numbers side by side: “In the same period, line stops from late or wrong parts went from 3 to 11 a month. I’d like to know what those stops cost, so we see the total.” And I’d suggest pairing purchase price with supplier on-time delivery for purchasing’s targets.",
    "rubric": [
     "Credits the result without accusing anyone",
     "Puts the side effect next to the number with data",
     "Proposes pairing the indicator so the system changes"
    ],
    "pushback": {
     "lines": [
      "Line stops are production’s problem. Purchasing did exactly what it was asked to do.",
      "You’re making my department look bad in front of the whole management team."
     ],
     "model": "You did what the target asked, and that’s the point: the target only looked at price. I’m not blaming purchasing; the system rewards one number. If we price the line stops, we see the total cost of the supplier choice. Can we sit down together before the next meeting and work out those costs, so you present the full picture?",
     "rubric": [
      "Acknowledges she met her target and isn’t to blame",
      "Restates that the issue is the one-sided target",
      "Proposes working out the total cost together first"
     ]
    }
   },
   "sayIt": "Explain Goodhart’s law to a plant manager in 60 seconds, with one example of how a KPI can be gamed.",
   "terms": [
    {
     "term": "Goodhart’s law",
     "def": "Once you judge people by a number, that number says less and less about how things really are, because everyone starts to steer by the number."
    },
    {
     "term": "Gaming",
     "def": "Moving a number in a way that doesn’t improve what it was meant to show."
    },
    {
     "term": "Cherry-picking",
     "def": "Doing the easy cases to hit a count, and leaving the hard ones."
    },
    {
     "term": "Perverse incentive",
     "def": "A reward that encourages behaviour opposite to what was intended."
    },
    {
     "term": "Threshold",
     "def": "The line between red and green on a KPI; results piling up just above it are a warning sign."
    }
   ]
  },
  {
   "id": "perf.behaviour.campbell",
   "gist": "The more a number serves important decisions, the greater the pressure to corrupt it; keep numbers you want more of away from rewards.",
   "title": "Measuring to learn or to judge",
   "pre": [
    {
     "q": "A plant pays a team bonus for every month without a recordable injury (one serious enough to be registered by law). What is the main risk?",
     "options": [
      "People take fewer risks, so production slows down",
      "The bonus becomes a fixed part of pay and loses its effect",
      "Teams compete instead of helping one another",
      "Injuries go unreported, so the number flatters safety"
     ],
     "answer": "Injuries go unreported, so the number flatters safety",
     "why": "The cheapest way to keep the bonus is to keep injuries off the record. The number improves; the risks stay."
    }
   ],
   "parts": [
    {
     "id": "work",
     "title": "What Campbell adds",
     "teach": [
      "With gaming the number loses its meaning. Something worse can happen: the work itself gets worse. The social scientist Donald T. Campbell described this in a paper published in 1979: the more a number is used for important decisions, the more it is open to corruption pressures, and the more it distorts the very work it was meant to monitor. He wrote about government figures, such as test scores and crime figures. That it works the same way in a company is plausible.",
      "Say a supervisor is judged on the number of jobs closed. Jobs can then be half done and closed quickly. The number rises, and later the machine stops again. This is called Campbell’s law. It is a pattern he argued with examples, not a law of nature."
     ],
     "why": [
      "With an important decision much is at stake. Then it pays to bend the work to fit the count.",
      "A corrupted number you could still correct. Badly done work is already in the machine or with the customer."
     ],
     "simpler": [
      "Think of a cook judged on how fast plates go out. He can stop the clock too early, but he can also serve half-cooked meat. The first only spoils the figure, the second spoils the food.",
      "Think of a gardener paid per lawn mown. He mows fast and skips the edges. The number of lawns is right, the garden is not."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "safety",
     "title": "Safety as the example",
     "model": {
      "id": "perf.behaviour.campbell.safety",
      "after": 1
     },
     "teach": [
      "Safety shows it sharply. A bonus for months without injury can lead people to hide injuries or record them as first aid, that is, as minor injuries outside the accident register. The American regulator OSHA warned in a 2012 memo that incentives which stop people from reporting can be unlawful under American law. In 2018 OSHA added that rewarding a low injury count is allowed, as long as it does not discourage reporting.",
      "Near misses, events in which someone could have been hurt, then get reported less too. In the made-up chart, recordable injuries and reported near misses fall together. That may be safer work, but it may also be silence. So ask what happens when someone reports something. A workplace where people report problems and near misses early has a good reporting culture. More is in Safety on the floor and in the substation (Safety indicators: LTIF, leading indicators and Campbell’s law)."
     ],
     "why": [
      "The bonus rewards a low count, not safe work. Not reporting is the quickest way to keep that count low.",
      "A near miss is your early warning. If it disappears, you only learn something once someone is really hurt."
     ],
     "simpler": [
      "Think of a smoke alarm you pull off the wall out of irritation. The house is quiet but no safer. You just no longer hear when something smoulders.",
      "Think of a house where nobody mentions the loose step any more, because grumbling follows. The step stays loose until someone falls."
     ],
     "pictures": [
      {
       "id": "perf.behaviour.campbell.silence",
       "alt": "Two lines over three years: recordable injuries fall, and reported near misses fall with them."
      }
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "use",
     "title": "Learn or judge",
     "model": {
      "id": "perf.behaviour.campbell.use",
      "after": 0
     },
     "teach": [
      "You can use the same number in two ways; Robert Austin (1996) wrote about this. Informational measurement is for getting to know the process and improving it. Motivational measurement is meant to steer what the measured people do, for instance by rewarding or punishing them. If a number does not cover everything that matters and you steer by it anyway, people may start serving the number instead of the work.",
      "So choose before the start which use a number has, and say it out loud: “This is for learning; nobody is judged on it.” Say it only if it is true. If the number turns up in an appraisal later, nobody will believe you next time. Experts disagree on whether one number can serve both uses. If in doubt, keep it for learning."
     ],
     "why": [
      "The same number asks something different of people. To learn you want to see the bad news; to judge, they want to hide it.",
      "Otherwise people guess what it is for, and whoever is unsure assumes the worst."
     ],
     "simpler": [
      "Think of a driving lesson and a driving test. In the lesson you show your mistakes to learn from them. In the test you hide them. Same car, different behaviour.",
      "Think of a diary. If you know your boss reads it, you write differently. So say honestly who is reading along."
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "away",
     "title": "What you do not reward",
     "teach": [
      "Some numbers you want to see higher: near misses reported, faults the team found itself, problems someone raises. Hang a penalty or a bonus on them and you teach people something other than what you mean. Thank people for the count instead of punishing it. So: when there are many, say thank you and do not grumble.",
      "Do not put a league table on them either. Teams may then report for the score, or keep quiet. Let each team see its own trend.\n\nPut leading numbers beside the injury count too. They tell you something before anyone gets hurt, such as safety walks done and actions closed. The injury count is lagging: you only see it once things have gone wrong."
     ],
     "why": [
      "Such a number is news about problems. Make that news costly for whoever brings it and it stops coming.",
      "A league table turns a report into a performance against others. Then it is no longer about what happens on the floor."
     ],
     "simpler": [
      "Think of a family doctor. You want patients to come with complaints. If every visit brings a lecture, they stay home and you see the illness too late.",
      "Think of neighbours who keep score of who reports a gas smell most often. One calls to win, another no longer dares. Neither helps the house."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. A metal plant has a board at the gate counting days without a lost-time injury, and a team bonus at every 100 days. Over two years, recordable injuries fell from 9 to 2 a year. In the same period, first-aid cases in the logbook rose from 30 to 55, and reported near misses fell from 120 to 40 a year. Headcount and hours stayed the same.",
      "ask": "What do you read in these numbers, and what do you propose?",
      "reveal": "The pattern suggests silence rather than safety: first aid rising while recordables fall points to injuries being classified down, and the drop in near misses to people no longer reporting. Check a sample of first-aid cases with the safety officer, and ask people in confidence what happens when they report.\n\nPropose taking the bonus off the injury count, thanking teams for near misses reported, and putting leading numbers, like safety walks and actions closed, on the board next to the injuries. The employer and HR decide on the bonus."
     },
     "ask": [
      "r3",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “Since the bonus came in, our safety numbers have never been better. Strange, the floor doesn’t feel any safer.”",
   "recall": [
    {
     "q": "A police team is judged on its number of fines. That number then soon says less about how safe the area is. What else is likely to go wrong?",
     "options": [
      "It takes too much time to count the fines",
      "The numbers of two teams cannot be compared",
      "The best officers move on to another team",
      "The police work itself gets worse because of it"
     ],
     "answer": "The police work itself gets worse because of it",
     "why": "Officers then stand where fines are easy to write, and a burglary has to wait. Then the police work itself gets worse, and the area suffers for it. The social scientist Campbell described this second kind of damage."
    },
    {
     "q": "A plant reported 120 near misses last year and 40 this year, with the same people and hours. By what percentage did the number of reports fall? Round to one decimal place.",
     "hint": "Divide the drop by last year’s count, not by this year’s.",
     "number": 66.7,
     "tolerance": 0.5,
     "unit": "%",
     "why": "120 − 40 = 80 fewer reports, and 80 ÷ 120 = 66.7%. You divide by last year’s number, because that is where you started. Do not cheer too soon: perhaps not less happens, but people no longer dare to report it."
    },
    {
     "q": "The researcher Robert Austin says you can use a number to learn from, or to reward and punish people with. Which manager uses it to learn from?",
     "options": [
      "He links a bonus to the number of breakdowns per shift",
      "He makes a ranking that shows the number per shift",
      "He uses the breakdowns to find where the machine jams",
      "He calls in a shift that has many breakdowns"
     ],
     "answer": "He uses the breakdowns to find where the machine jams",
     "why": "He finds out how the work runs, and nobody suffers when the number is bad. Then people stay honest. If a bonus, a ranking or a talk depends on it, they start making the number look better. Austin calls the first informational measurement."
    },
    {
     "q": "A company gives teams a bonus on their numbers. With which number is that the most dangerous?",
     "options": [
      "The number of parts a team makes per shift",
      "The number of near misses in a team",
      "The energy cost of a team per tonne of product",
      "The share of orders a team ships on time"
     ],
     "answer": "The number of near misses in a team",
     "why": "You only see a near miss if someone tells you. If that costs the team a bonus, everyone keeps quiet, and you only hear of it when someone really gets hurt. The other three numbers come from measurements, not from what someone reports."
    }
   ],
   "practice": [
    {
     "q": "A call centre judges agents on the number of calls handled. Which observation shows that the work itself has got worse too?",
     "options": [
      "The number of calls per hour has risen sharply in three months",
      "Agents say they do not think the number is a fair one",
      "Customers call back more because their question was not solved",
      "The team leader now discusses the number weekly, not monthly"
     ],
     "answer": "Customers call back more because their question was not solved",
     "why": "A higher count can be better work too. Questions left unsolved show that the service itself is going backwards."
    },
    {
     "q": "Injuries have fallen since the injury bonus. Which data help you see whether it is safer or merely quieter? Choose all that apply.",
     "kind": "all",
     "options": [
      "The number of teams that got the bonus this year",
      "The first-aid cases in the same period",
      "The number of days the board has been green",
      "The near misses reported in the same period",
      "What people tell you in confidence about reporting"
     ],
     "answers": [
      "The first-aid cases in the same period",
      "The near misses reported in the same period",
      "What people tell you in confidence about reporting"
     ],
     "why": "Those three show whether injuries and reports have shifted. Bonuses and green days follow from the very number you want to check."
    },
    {
     "kind": "best",
     "q": "Teams log downtime minutes to find causes. HR wants to put the same number into appraisals. What is the best advice?",
     "options": [
      "Use the number for both and say honestly beforehand that it counts",
      "Leave the logging to the team leader, so that teams stay honest",
      "Stop logging the minutes until HR has thought of something else",
      "Keep the number for learning and pick something else to appraise"
     ],
     "answer": "Keep the number for learning and pick something else to appraise",
     "close": "Use the number for both and say honestly beforehand that it counts",
     "why": "Being honest is good, but an appraisal makes the logging suspect. You then lose the minutes you needed for learning."
    },
    {
     "q": "A company wants teams to report the faults they find themselves, and is going to count those reports. Put the steps in a logical order.",
     "kind": "order",
     "items": [
      "Agree with management that the count stays out of rewards",
      "Tell the teams what has been agreed: the counting is only for learning",
      "Thank them for the reports that come in after that explanation and act on them",
      "Check after a few weeks whether the teams keep reporting, now they see what happens"
     ],
     "why": "First make sure your promise holds, then say it, then keep it, and only then can you see whether it works."
    }
   ],
   "situation": {
    "scene": "The group safety director of a packaging company wants “days without injury” on every team board on the floor, with a monthly league table of all plants. One plant manager asks what you think before he answers her.",
    "ask": "What do you advise him?",
    "model": "I’d say the intent is right but a league table on injuries rewards silence: plants and teams will compete on not reporting. I’d suggest he keep reporting injuries honestly to the group, but propose leading numbers on the team boards, like near misses reported and safety actions closed, with no ranking. And offer to show after three months what the boards are telling him.",
    "rubric": [
     "Supports the aim and names the under-reporting risk",
     "Separates honest reporting to the group from steering on the floor",
     "Proposes leading safety numbers without ranking"
    ],
    "pushback": {
     "lines": [
      "She’s my boss’s peer. I can’t just tell her the group’s idea is wrong.",
      "Without a ranking, plants won’t take safety seriously."
     ],
     "model": "You don’t have to call it wrong; you can offer to test a version in your plant. Reports and closed actions on the board, no league table, and injuries reported honestly to the group. After three months you show her what the boards are telling you. Shall I write you the one-page proposal?",
     "rubric": [
      "Acknowledges the political position he is in",
      "Offers an alternative to the ranking that shows safety counts",
      "Offers a trial as a next step with no loss of face"
     ]
    }
   },
   "sayIt": "Explain Campbell’s law in 60 seconds, with one safety example from a plant.",
   "terms": [
    {
     "term": "Campbell’s law",
     "def": "The more a number is used for important decisions, the more it is corrupted and the more it distorts the work it monitors (Campbell, 1979)."
    },
    {
     "term": "Near miss",
     "def": "An event that could have hurt someone but did not; an early warning you want reported."
    },
    {
     "term": "Informational measurement",
     "def": "Using a number to learn about and improve the process."
    },
    {
     "term": "Motivational measurement",
     "def": "Using a number to steer what people do, for instance with reward or punishment; can invite distortion when the measure is incomplete."
    },
    {
     "term": "Reporting culture",
     "def": "A workplace where people raise problems and near misses early because it is safe and useful."
    }
   ]
  },
  {
   "id": "perf.behaviour.redesign",
   "gist": "Ask beforehand how the number could be got round, then trial it with an end date and a stop rule.",
   "title": "Introducing a number that stays honest",
   "pre": [
    {
     "q": "In two weeks planning gets a new number: orders ready on the promised day. Whom do you ask first how it could be got round?",
     "options": [
      "The manager who thought up the goal and will discuss the number",
      "The planners and technicians who work with the orders every day",
      "The controller who will pull the number from the system every month",
      "A fellow consultant who has seen such numbers at other companies"
     ],
     "answer": "The planners and technicians who work with the orders every day",
     "why": "They know which fields you can move and what nobody checks in practice. The others only see that afterwards."
    }
   ],
   "parts": [
    {
     "id": "beat",
     "title": "How would you get round it?",
     "teach": [
      "Working out yourself how to hit a number without improving anything helps. The people who do the work know it better. Ask them before the start. They know the back doors you do not see, such as a date you can move in the system.",
      "Ask without distrust: “Say this number has to be green on Friday and it will not work out. What can you do then?” Write the answers down, without names. This is common advice; that it prevents gaming is not proven. You do know beforehand where to look."
     ],
     "why": [
      "Afterwards you only see the way out once the number has misled for months. Beforehand you can still set something against it.",
      "Ask who means to fiddle and everyone goes quiet. Ask what could be done and it is a technical question."
     ],
     "simpler": [
      "Think of a new cloakroom at a party. Ask the guests how someone could walk off with a coat, and you know where to stand.",
      "Think of a fire drill. You do not ask who wants to set the place alight, but which door sticks. Everyone points to it at once."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "beside",
     "title": "What you put beside it",
     "model": {
      "id": "perf.behaviour.redesign.beside",
      "after": 1
     },
     "teach": [
      "From the back doors people name, pick the one or two that do the most harm and set something against them. A second number shows the side effect, such as the number of orders whose promised date was moved.",
      "Not everything fits in a number. So plan a spot check too: every week you look on the floor at a few orders to see whether they match what is recorded. Agree beforehand who does it and tell everyone. It is not a trap."
     ],
     "why": [
      "Every extra number costs time and attention. So you choose the ways out that really hurt and leave the rest.",
      "Half-done work marked as finished shows in no report. You only see it by going to look."
     ],
     "simpler": [
      "Think of a baker who counts loaves. He also tastes one now and then, because the counter does not know whether the bread is baked through.",
      "Think of ticket checks on a train. You announce that someone sometimes looks. That is no trap; it makes the agreement believable."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "trial",
     "title": "The trial and the stop rule",
     "teach": [
      "Do not introduce a number for ever. Start with a trial in one team, with an end date on which you decide together: keep, change or stop. Then someone can say it does not work without losing face.",
      "Agree a stop rule too: when do you stop early? Make it something you can observe, known beforehand, such as: “If more than one order in ten changes date, we stop and adjust.” Also name who takes that decision."
     ],
     "why": [
      "Once a number is on the board, nobody likes taking it down. With a date it becomes an ordinary agreement.",
      "Without a limit set beforehand you will always find a reason afterwards to carry on a little longer."
     ],
     "simpler": [
      "Think of a new route to work. You try it for two weeks and agree when you will turn back sooner, say if you are late twice.",
      "Think of a trial period on a subscription. You know when you choose, and you can leave without a fuss."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "bent",
     "title": "If figures do not add up",
     "teach": [
      "If you see danger, tell the supervisor on the floor at once and say that you are doing so.\n\nIf figures do not add up, first check whether it is a mistake: a different definition, a wrong date, a double count. If you see signs of fraud, tell only your own project lead what you saw or heard. He follows the client’s rules. Do not dig and do not confront anyone. There is more on this in the lesson What do you do with what you hear?",
      "If those signs are not there, ask the person who recorded it what happened. Say beforehand that you cannot keep it to yourself. Then go to the owner of the number. Then agree what changes in the number. This order is craft, not a proven method. How you correct is covered in the lesson Who may change a number?"
     ],
     "why": [
      "A difference is often harmless. Come with an accusation that turns out wrong and the trust is gone.",
      "That gives someone the chance to explain, and he knows beforehand where he stands. It is fairer than going behind his back."
     ],
     "simpler": [
      "Think of a till that does not add up. First you count again. Only then you ask your colleague what happened, and you say the manager will hear too.",
      "Think of a neighbour whose hedge hangs over your garden. You measure first, then ring the bell, and mention that you will discuss it with the landlord too."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "page",
     "title": "The plan on one page",
     "model": {
      "id": "perf.behaviour.redesign.page",
      "after": 0
     },
     "teach": [
      "Put the plan on one page, so the team sees what is coming and can argue back. Five lines, and for each line what goes in it:\n\nThe number: what you count.\nThe second number: which side effect it shows.\nThe spot check: who checks what.\nThe end date: when you decide.\nThe stop rule: when you stop early.\n\nOn the end date you take out the page and choose: keep, change or stop. If the second number got worse, you do not know whether the work is better."
     ],
     "why": [
      "What fits on one page, everyone reads. What sits in a report is mostly read by its writer."
     ],
     "simpler": [
      "Think of a recipe on a card. Whoever cooks sees at once what goes in, how long it takes and when it has to come off the heat."
     ],
     "pictures": [
      {
       "id": "perf.behaviour.redesign.plan",
       "alt": "Table with the five lines of the trial plan: number, second number, spot check, end date and stop rule."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. A workshop wants the share of maintenance orders ready on the promised day on the board. Technicians named two back doors: moving the promised date, and reporting a job as ready while something still has to follow. One crew is willing to take part.",
      "ask": "Fill in the five lines of the plan.",
      "reveal": "• The number: share of orders ready on the first promised day.\n• The second number: number of moved dates.\n• The spot check: every week the team leader walks through five jobs reported ready.\n• The end date: in six weeks, and the crew has a say.\n• The stop rule: stop and adjust if more than one date in ten moves; the workshop manager decides.\n\nWrite down what the technicians named, without names."
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear in projects: “Before we put this up: how would you get it green if it wasn’t working out?”",
   "recall": [
    {
     "q": "Before a trial starts, you ask planners how they could get round the new number, orders ready on the promised day. One says: “Then I just move that date a week later.” The team leader wants to tell him off. What do you do?",
     "options": [
      "Explain to him that this is not allowed and that the system will record it",
      "Call off the trial, since the number is clearly easy to get round",
      "Write the answer down and keep track of date changes in the trial",
      "Ask the team leader to collect the answers himself from now on, with names"
     ],
     "answer": "Write the answer down and keep track of date changes in the trial",
     "why": "This is the answer you asked for. Tell him off and nobody will say again how the number can be got round."
    },
    {
     "q": "Technicians are about to get a number for how many jobs they report ready. They tell you how to get round it: report a half finished job as ready anyway. Which check shows that soonest?",
     "options": [
      "Checking a few orders reported ready on the floor every week",
      "Comparing the monthly total of orders reported ready with last year",
      "Having the crew itself report when an order is not finished yet",
      "Setting the target for orders reported ready a good deal lower"
     ],
     "answer": "Checking a few orders reported ready on the floor every week",
     "why": "Half work called ready cannot be seen in the system. Looking on the floor shows it; totals and self-reports do not."
    },
    {
     "kind": "best",
     "q": "A manager wants to introduce the new number in five crews at once, as a trial takes time. What is the best proposal?",
     "options": [
      "Five crews at once, with a stop rule in case it goes wrong",
      "Five crews at once, and in a year look at what happened",
      "Try one crew until the figures are good enough for the rest",
      "One crew, six weeks, with an end date and a stop rule"
     ],
     "answer": "One crew, six weeks, with an end date and a stop rule",
     "close": "Five crews at once, with a stop rule in case it goes wrong",
     "why": "A stop rule helps, but with five crews at once the ways out settle in everywhere. “Until it is good enough” has no moment of decision."
    },
    {
     "q": "A team leader gave six orders an earlier ready date than the logbook shows. It is no system fault, it may still be a mistake, and no money or safety hangs on it. What do you do first?",
     "options": [
      "Ask him what happened and say that you cannot keep it to yourself",
      "Mail the plant manager the six orders before you speak to the team leader",
      "Put the six dates right yourself and then not mention it to anyone again",
      "Promise him it stays between you two if he stops doing it from now on"
     ],
     "answer": "Ask him what happened and say that you cannot keep it to yourself",
     "why": "With no sign of fraud or danger the person who recorded it gets the first chance, and knows at once it will not stay between you."
    },
    {
     "kind": "best",
     "q": "A crew tried a new number for six weeks, orders ready on the promised day. The number rose, but that date was moved twice as often as before. The trial has now ended. What is the best proposal?",
     "options": [
      "Roll it out to the other crews, as the number is up as intended",
      "Roll it out to the other crews and deal with the moved dates separately later",
      "Adjust and run one more trial, with the moving sorted out first",
      "Drop the numbers in planning, since people get round them anyway"
     ],
     "answer": "Adjust and run one more trial, with the moving sorted out first",
     "close": "Roll it out to the other crews and deal with the moved dates separately later",
     "why": "The number rose partly through shifting, so you do not know whether the work is better. Rolling out makes that way out normal."
    }
   ],
   "practice": [
    {
     "q": "For three new numbers you already know how people can get round them. Match each trick to the check that shows it.",
     "kind": "match",
     "pairs": [
      [
       "Moving a date later",
       "Number of moved dates"
      ],
      [
       "Reporting half work ready",
       "Spot check on the floor"
      ],
      [
       "Splitting one large order",
       "Counting the order lines"
      ]
     ],
     "why": "Each check looks at exactly the trick you expect."
    },
    {
     "q": "You are trying out a new number and agree a stop rule, to stop early if it goes wrong. What has to be settled for you to be able to use that rule? Select all that apply.",
     "kind": "all",
     "options": [
      "Who takes the decision",
      "At which observation you stop",
      "An appeal to record the number honestly",
      "A higher number for the weeks after",
      "That everyone knows it beforehand"
     ],
     "answers": [
      "Who takes the decision",
      "At which observation you stop",
      "That everyone knows it beforehand"
     ],
     "why": "Without an observation, a decider and prior knowledge, stopping becomes an argument afterwards. An appeal or a higher number decides nothing."
    },
    {
     "q": "You find figures that do not add up. Nothing points to fraud or danger. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Check whether another definition or a double count explains it",
      "If it is not a counting error, ask the person who filled it in what happened",
      "Tell the owner of the number what the person who filled it in said",
      "Agree with that owner what changes about the number"
     ],
     "why": "First rule out that it is harmless, then hear whoever filled it in, then go to the owner of the number, and only then change it."
    }
   ],
   "situation": {
    "scene": "A plant manager wants a new number on the board on Monday: “first time right”, the share of products finished without rework. He asks whether he can just put it up.",
    "ask": "What do you answer?",
    "model": "I would say: yes, as a trial in one crew. First I ask the people on the line how it could be got round. Then we put a second number and a spot check beside it, agree an end date and a stop rule, and write it on one page. That takes an hour or two this week.",
    "rubric": [
     "Says yes to the number, but as a trial with limits",
     "Asks the people doing the work beforehand how to get round it",
     "Names a second number or spot check, an end date and a stop rule"
    ],
    "pushback": {
     "lines": [
      "That takes too long. I want it on the board on Monday.",
      "If you ask the team how they could cheat, you give them ideas."
     ],
     "model": "Monday is fine, as a trial in one crew. They know the back doors already, or will find them soon enough. If we ask, we hear them too and can set something against them. Give me half an hour with two operators before the start. If it yields nothing, you have lost half an hour.",
     "rubric": [
      "Meets the date without giving up the trial",
      "Explains that the people doing the work already know the ways out",
      "Asks for a small, concrete slot"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you introduce a new number with a trial, an end date and a stop rule.",
   "terms": [
    {
     "term": "Back door",
     "def": "A way to hit the number without the work getting better."
    },
    {
     "term": "Spot check",
     "def": "A small number of cases you walk through yourself to see whether the figure is right."
    },
    {
     "term": "Stop rule",
     "def": "An observation agreed beforehand at which you end the trial early."
    },
    {
     "term": "Owner of the number",
     "def": "The person responsible for what the number counts and what is done with it."
    }
   ]
  },
  {
   "id": "perf.behaviour.fine",
   "gist": "A fine or bonus can also change how people see the deal; look at what happens now before you put money on it.",
   "title": "A fine is a price",
   "pre": [
    {
     "q": "A gym wants to charge five euros to anyone who cancels a class late. What is the best thing to say beforehand?",
     "options": [
      "It may happen less, and in the very worst case it stays the same",
      "It may happen less, but also more, if it starts to seem for sale",
      "It will surely happen more, as fines mostly backfire",
      "It will surely happen less, as nobody likes paying for nothing"
     ],
     "answer": "It may happen less, but also more, if it starts to seem for sale",
     "why": "A sum of money can reduce a behaviour, but it can also turn it into something you may buy. You cannot tell in advance which it will be."
    }
   ],
   "parts": [
    {
     "id": "daycare",
     "title": "The day-care centre",
     "model": {
      "id": "perf.behaviour.fine.daycare",
      "after": 0
     },
     "teach": [
      "In Haifa, parents sometimes picked up their child late from day care. Then a teacher had to stay. Researchers had six of ten centres bring in a fine: a small sum for ten minutes late or more.\n\nThen more parents came late, in the end about twice as many. The fine was scrapped again, but in the four weeks after it stayed that way.",
      "This is one study in one city. Later researchers put the situation to people in a questionnaire. There people said a fine would make them late less often. A questionnaire is not a real-life trial, but do not turn the day care into a law."
     ],
     "why": [
      "You expect a penalty to reduce behaviour. That it went the other way here shows that a fine does more than make something dearer.",
      "That way you can tell the story to a client without promising more than it holds."
     ],
     "simpler": [
      "Think of a friend who often keeps you waiting. While it is a favour, he feels bad about it. Agree on a euro each time and he may start to think waiting is simply for sale.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "price",
     "title": "What a fine tells people",
     "teach": [
      "The researchers give two possible explanations and do not choose between them. The first: a fine tells you what kind of deal this is. Coming late had been unkind to a teacher. With the fine it looked like an extra service with a price: you pay and it is allowed.\n\nThe second: parents learned that a fine was the worst that could happen. Neither is proven.",
      "So ask of any fine or bonus: what does this say about what we expect of each other?"
     ],
     "why": [
      "Someone who pays may no longer feel bad about it. Then that feeling no longer holds anyone back.",
      "You will not find that question written on the scheme itself, yet it shapes what people do."
     ],
     "simpler": [
      "Think of parking. A sign saying “not here” feels like a ban. A machine selling an hour feels like an offer. Same spot, a different message.",
      null
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "bonus",
     "title": "What a bonus does do",
     "teach": [
      "A bonus can get you more of the work it pays for. An American company that replaces car windscreens moved from hourly pay to pay per windscreen. Output per fitter rose by 44 percent. About half of that came from more able people joining and staying.",
      "That work is easy to count, and whoever fitted a windscreen badly had to redo it in his own time. Where quality or teamwork are hard to see, such a result cannot be taken for granted.\n\nWhat happens to what is not counted is in the lesson What you measure gets attention."
     ],
     "why": [
      "It shows the other side of the day care: money can really produce more work.",
      "Otherwise you carry a result from one kind of work to a kind where it does not fit."
     ],
     "simpler": [
      "Think of picking apples by the crate. More crates, more money, so people pick faster. It says little about caring for a sick tree.",
      null
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "timesheets",
     "title": "An example: timesheets",
     "example": {
      "kind": "worked",
      "text": "Made-up example. At an engineering firm, timesheets come in late. The manager wants a five-euro fine for each late sheet.\n\nYou first ask what happens now. The planner chases, and people feel a bit awkward. With a fine that feeling can vanish: whoever pays has bought the delay.\n\nThen you ask why the sheet comes late. Filling it in turns out to take twenty minutes. You fix that first.\n\nWhether the employer may collect money is a question for HR, the personnel department. That is not yours to decide."
     },
     "ask": [
      "r3",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What you hear at the client: “Put a fine on it, then it is solved.”",
   "recall": [
    {
     "q": "A colleague says: “Fines backfire. At a day care centre, more parents came late after a fine.” What do you say?",
     "options": [
      "“No, for adults at work it is in fact the reverse that was proven.”",
      "“True, so at our client we should certainly not bring in the fine.”",
      "“No, that study was disproved, fines work as you would think.”",
      "“That was one study in one city; it can happen, but it need not.”"
     ],
     "answer": "“That was one study in one city; it can happen, but it need not.”",
     "why": "The study is real but narrow. In a later questionnaire about that situation, people said a fine would in fact get them there on time more often. That does not disprove the study, nor does it prove the reverse."
    },
    {
     "q": "For a study, a day care centre started charging a small fine to parents who picked up their child late. After that, more parents came late. What was a possible reason, according to the researchers?",
     "options": [
      "Coming late now looked like something you could simply buy",
      "The parents were angry and wanted to get back at the centre",
      "The sum was so high that parents saw no other choice",
      "After the fine the teachers watched the clock less carefully"
     ],
     "answer": "Coming late now looked like something you could simply buy",
     "why": "The fine turned an unkind habit into a service with a price. This is one of their two explanations; neither was proven separately."
    },
    {
     "q": "A client wants to pay his fitters for each windscreen placed instead of by the hour. What may he expect from that, according to research at a windscreen company?",
     "options": [
      "In the end it brings nothing, because people get used to it",
      "Quality goes up because people earn more money from it",
      "More work can come out of it if the work is easy to count",
      "It works mainly in teams that already work well together"
     ],
     "answer": "More work can come out of it if the work is easy to count",
     "why": "At an American windscreen company output rose by 44 percent, partly because other people came in. Windscreens are easy to count, and a fitter redid a mistake in his own time. It does not follow that earning more raises quality."
    },
    {
     "kind": "all",
     "q": "A manager wants a fine for late timesheets. What do you want to know first? Choose all the right answers.",
     "options": [
      "What happens now when a timesheet is late",
      "Why the timesheets are handed in late",
      "What sum other firms in town charge",
      "Whether HR says the employer may collect money",
      "How to make the fine as strict as possible"
     ],
     "answers": [
      "What happens now when a timesheet is late",
      "Why the timesheets are handed in late",
      "Whether HR says the employer may collect money"
     ],
     "why": "First what works now, then the cause, and whether it is allowed. A sum from elsewhere or more severity does not help you understand why it comes late."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "Match each measure to the question you ask about it first.",
     "pairs": [
      [
       "A fine for a late timesheet",
       "What happens now when it is late?"
      ],
      [
       "A sum for each windscreen fitted",
       "Is this work easy to count?"
      ],
      [
       "A fine that may be dropped again later",
       "Does the behaviour then go back?"
      ]
     ],
     "why": "With a fine on timesheets, the sense of guilt that still works now may vanish. Pay per piece needs work that is easy to count. And at a day care centre parents kept coming late after the fine was dropped again."
    },
    {
     "kind": "best",
     "q": "The manager wants to announce a fine for late timesheets tomorrow. What is the best answer?",
     "options": [
      "“Bring it in for a month, then we will see whether it helps.”",
      "“Hold on: first ask why they are late, then choose.”",
      "“Ask the crew first what sum they find fair, and then bring it in.”",
      "“Don’t: the day care showed fines backfire.”"
     ],
     "answer": "“Hold on: first ask why they are late, then choose.”",
     "close": "“Bring it in for a month, then we will see whether it helps.”",
     "why": "Trying it for a month sounds careful, but at a day care centre parents kept coming late even after the fine was gone. Asking for the cause first costs little."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a maintenance firm the team leader says: “Whoever fills in their work order late puts ten euros in the pot. Then it is sorted.”",
    "ask": "What do you say?",
    "model": "I get that you want it gone. Do you know why the orders come late? A fine can actually say that late is fine, as long as you pay. Shall we first ask two fitters what makes it hard? And whether you may collect money, check that with HR.",
    "rubric": [
     "Asks for the cause before any fine",
     "Explains that a fine can make lateness something to buy",
     "Points to HR about collecting money"
    ],
    "pushback": {
     "lines": [
      "It is only ten euros, nobody will make a fuss about that.",
      "That day care was in another country, and it was a very different job."
     ],
     "model": "A small sum in particular can sound like a price. And you are right: it was one study somewhere else, so it need not go that way here. That is why I want to know first why the orders are late. It takes a quarter of an hour.",
     "rubric": [
      "Admits that the study is narrow",
      "Holds to finding the cause first",
      "Keeps the step small and concrete"
     ]
    }
   },
   "sayIt": "Tell the story of the day care in 60 seconds, and what you may and may not take from it.",
   "terms": [
    {
     "term": "Fine",
     "def": "Money someone pays for missing an agreement or rule."
    },
    {
     "term": "Bonus",
     "def": "Extra money someone gets when an agreed result is reached."
    }
   ]
  },
  {
   "id": "perf.behaviour.bonusread",
   "gist": "Read a bonus scheme with five questions and say aloud what people will do in the last week of the period.",
   "title": "Reading a bonus scheme",
   "pre": [
    {
     "q": "A crew gets a bonus at 95 percent on time. In the last week it stands at 94.8. What do you expect?",
     "options": [
      "They ask the manager to lower the limit a little",
      "They work just as in the other weeks of the month",
      "They give up because the limit cannot be reached anyway",
      "They first pick the orders that are quick to finish"
     ],
     "answer": "They first pick the orders that are quick to finish",
     "why": "Just under the limit, every extra order can make the difference. Then it pays to pick what counts fast."
    }
   ],
   "parts": [
    {
     "id": "five",
     "title": "Five questions",
     "teach": [
      "A bonus scheme is the agreement on who gets extra money, and for what. Read it with five questions:\n1. What does the scheme pay for?\n2. From which limit?\n3. Over which period?\n4. Can these people do anything about it?\n5. What is not in it?",
      "These five questions are a way of working from practice, not a research finding.\n\nIf a client ties money to OKRs, a way of setting goals, that is in Goals and targets (Linking OKRs to pay)."
     ],
     "why": [
      "With fixed questions you miss nothing, even when the scheme sounds complicated or is presented as obvious.",
      "That way you know what the questions are worth and where a special case is already worked out."
     ],
     "simpler": [
      "Think of a rental contract. You read what you get, what it costs, for how long, what you must do and what is missing. Only then do you sign.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "threshold",
     "title": "From which limit?",
     "model": {
      "id": "perf.behaviour.bonusread.threshold",
      "after": 0
     },
     "teach": [
      "The payout threshold is the point above which money comes. Often it is all or nothing, for example at 95 percent. Then every extra order counts for a crew just below it. For a crew well above it, it does not.",
      "A crew far below the limit may give up. This follows from the rule itself. What people really do, you have to check on the floor."
     ],
     "why": [
      "The money is not spread evenly over the scores. So behaviour changes mostly around the limit.",
      "A prediction from a scheme is a guess. Looking on the floor turns it into knowledge."
     ],
     "simpler": [
      "Think of a coffee stamp card. With nine stamps you drop in for the tenth. With one stamp you do not give it a thought.",
      null
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "influence",
     "title": "Can they do anything about it?",
     "teach": [
      "A fitter can affect his own work, but not a supplier’s delivery time. Money for something out of reach can feel like a lottery.",
      "Ask the people themselves: “What decides this number in an ordinary week?” If it is mostly things from outside, tell whoever decides on the scheme: the manager and HR, the personnel department."
     ],
     "why": [
      "A reward only steers behaviour if behaviour can change the result.",
      "You know the work and they hold the decision. That way what you know reaches the right person."
     ],
     "simpler": [
      "Think of a bonus for good weather on the school trip. The teacher can do nothing about it, so nobody will watch any better.",
      null
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "lastweek",
     "title": "Predict the last week",
     "teach": [
      "Look ahead to the last week of the period. Say: the limit is 95 percent and the crew stands at 93. Then they may do the easy orders first, or push hard work into the next period.",
      "Say your prediction as a question: “What will they do when they are just under the limit?”\n\nIf a number gets played, read the lesson When the number becomes the goal."
     ],
     "why": [
      "In the last week the gap between money and no money is sharpest. That is where you see what the scheme brings out.",
      "A question invites the manager to think along. A statement draws a defence sooner."
     ],
     "simpler": [
      "Think of the last evening before an exam. You mostly study what earns marks, not what is most useful to know.",
      null
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "page",
     "title": "A scheme on one page",
     "teach": [
      "Put one answer for each question on one page, with your prediction below. Let your project lead read it and give it to the manager, for HR. You do not decide on pay. You show what the scheme will probably do."
     ],
     "why": [
      "On one page they see in a minute what you see, and they can respond to it."
     ],
     "simpler": [
      "Think of a medicine leaflet. You do not write the prescription yourself, but you can list for them what may happen."
     ],
     "pictures": [
      {
       "id": "perf.behaviour.bonusread.scheme",
       "alt": "Table of the five questions and the answers for the made-up scheme of a warehouse crew."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. A warehouse crew gets 100 euros each if 96 percent of orders leave on time in a quarter.\n\nQuestion and answer:\n• What for? Orders that leave on time.\n• Limit? 96 percent, all or nothing.\n• Period? A quarter.\n• Influence? Partly: they cannot steer late supply.\n• Not in the scheme? Mistakes in the order.\n\nPrediction: in the last week small orders go first."
     },
     "ask": [
      "r4",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What you hear at the client: “It is a simple scheme: hit it and you get money.”",
   "recall": [
    {
     "kind": "all",
     "q": "A manager shows you his bonus scheme for fitters. You want to read from the scheme itself what behaviour it may bring out. Which questions help with that? Select all that apply.",
     "options": [
      "What does the scheme pay for?",
      "Over which period is it measured?",
      "What wage does the fitter get now?",
      "What is not in the scheme?",
      "Who once came up with the scheme?"
     ],
     "answers": [
      "What does the scheme pay for?",
      "Over which period is it measured?",
      "What is not in the scheme?"
     ],
     "why": "Look at what it pays for, from which limit, over which period, whether people can influence it and what is left out. The current wage and the author say nothing about which behaviour the scheme rewards."
    },
    {
     "q": "A crew gets the whole sum at 95 percent and nothing below it. Halfway it stands at 78. What is likely?",
     "options": [
      "The lower the score, the harder the scheme works",
      "The crew works extra hard, precisely because the limit is far away",
      "The bonus hardly does anything now, as 95 seems out of reach",
      "The crew will of its own accord ask the planner for help"
     ],
     "answer": "The bonus hardly does anything now, as 95 seems out of reach",
     "why": "If the limit no longer seems reachable, extra effort earns no money. Then the crew may give up."
    },
    {
     "q": "Fitters get a bonus for every visit that goes ahead, but the customer is often not at home. What do you tell the manager?",
     "options": [
      "“This money mostly hangs on something they do not control.”",
      "“Fine, then they will feel responsible for the customer too.”",
      "“Make the bonus a bit higher, then they will find a solution.”",
      "“Measure it daily, then their influence grows by itself.”"
     ],
     "answer": "“This money mostly hangs on something they do not control.”",
     "why": "If the result comes from outside, the bonus steers no behaviour. A higher sum or more frequent measuring does not change that."
    },
    {
     "q": "A crew gets a bonus if enough orders leave on time this quarter. It is the last week and they are just under that limit. You want to know what the bonus does to their work. What do you ask?",
     "options": [
      "“How many orders still have to leave on time this week?”",
      "“Who can lend a hand this week, so that the crew still reaches the limit?”",
      "“Where did the crew stand in the same week of last quarter?”",
      "“Which orders are they pulling forward, and what gets left?”"
     ],
     "answer": "“Which orders are they pulling forward, and what gets left?”",
     "why": "Asking what goes first and what gets left shows what behaviour the scheme brings out. The other questions are about the score and about reaching the limit."
    },
    {
     "kind": "match",
     "q": "A warehouse crew gets a bonus for orders that leave on time. Match each fact to the question about the scheme that it answers.",
     "pairs": [
      [
       "Money only from 96 percent on time",
       "From which limit?"
      ],
      [
       "The result is measured over three months",
       "Over which period?"
      ],
      [
       "Mistakes in the order are not counted",
       "What is not in it?"
      ],
      [
       "The parts come from a supplier who is sometimes late",
       "Can the people do anything about it themselves?"
      ]
     ],
     "why": "Limit, period, what is missing and influence. Add the question what is paid for, and you see what the scheme probably does to behaviour."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "As a consultant you have looked at a bonus scheme for a manager, on one page. Now he asks: “Should the scheme go ahead or not?” What is the best answer?",
     "options": [
      "“I would do it, and look after a quarter at whether it worked.”",
      "“You decide that with HR. This is what I expect people to do.”",
      "“Don’t, because a bonus leads to games with the numbers.”",
      "“I cannot say anything about that, pay is not my field.”"
     ],
     "answer": "“You decide that with HR. This is what I expect people to do.”",
     "close": "“I would do it, and look after a quarter at whether it worked.”",
     "why": "Looking after a quarter is sensible, but “I would do it” takes over the decision. Saying nothing keeps back what you see. Give your expectation and leave the decision where it belongs."
    },
    {
     "q": "The manager asks whether it is better to pay the bonus in December, for tax. What do you do?",
     "options": [
      "Look up online which month is better for tax and recommend that one",
      "Explain how tax on bonus money usually works",
      "Say that HR knows that, and put the question to them",
      "Keep the question until the scheme is completely ready"
     ],
     "answer": "Say that HR knows that, and put the question to them",
     "why": "Tax on wages is not your field, not even by a detour. Whoever knows the answer should get the question now."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a parts manufacturer the production manager says: “Every operator gets 200 euros if scrap stays under 2 percent in a month. What do you think?”",
    "ask": "What do you say?",
    "model": "May I check a few things first? How much of the scrap comes from the material, and what can operators do about that themselves? What happens in the last week if they stand at 2.1? I expect doubtful parts to be rejected only in the next month. The decision is for you and HR.",
    "rubric": [
     "Asks whether the operators can affect the scrap",
     "Predicts what happens close to the limit",
     "Leaves the decision with the manager and HR"
    ],
    "pushback": {
     "lines": [
      "It is a simple scheme, you are making it complicated.",
      "Other plants do this too, it works fine there."
     ],
     "model": "Simple is good, and this takes a quarter of an hour. That it works elsewhere does not tell us what it does here. If we check how much scrap comes from the material, you know whether you are paying operators for something they can steer.",
     "rubric": [
      "Says that it takes little time",
      "Explains why another company is no proof",
      "Proposes a concrete check"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds the five questions you use to read a bonus scheme and what you predict after that.",
   "terms": [
    {
     "term": "Bonus scheme",
     "def": "The agreement on who gets extra money, for what and when."
    },
    {
     "term": "Payout threshold",
     "def": "The point from which money is paid out."
    },
    {
     "term": "Period",
     "def": "The time over which the result is measured."
    }
   ]
  },
  {
   "id": "perf.behaviour.recognise",
   "gist": "Choose between money, a compliment, fixing something or nothing by looking at the work and at what people ask for.",
   "title": "A reward, a compliment or nothing",
   "pre": [
    {
     "q": "A fitter has solved a tricky fault. His boss wants to give him 25 euros. What do you want to know first?",
     "options": [
      "What kind of work it is and what the fitter asks for himself",
      "Whether this fitter has already solved faults like this before",
      "Whether the boss can pay the sum out of his own budget",
      "Whether the other fitters should then get 25 euros too"
     ],
     "answer": "What kind of work it is and what the fitter asks for himself",
     "why": "The kind of work and the person’s wish decide what fits. The other questions are about the money or the fault, not about what a reward does here."
    }
   ],
   "parts": [
    {
     "id": "work",
     "title": "What kind of work is it?",
     "model": {
      "id": "perf.behaviour.recognise.work",
      "after": 1
     },
     "teach": [
      "Look at the work first. Is it easy to count, like orders typed in? Or does the value lie in how good it is, like really fixing a fault?",
      "An overview of just over 150 studies from school, work and sport found a pattern. A reward mostly predicts how much someone does. Enjoying the work mostly predicts how well they do it. The two need not clash."
     ],
     "why": [
      "Money goes mostly with how much. So a sum per piece does not mean the work gets better too.",
      "It is a pattern over many studies, not a promise for one crew. Say it that way."
     ],
     "simpler": [
      "Think of cooking. You can pay per plate for washing up. You do not get a good sauce by paying per spoon; for that you need someone who likes doing it well.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "money",
     "title": "What money does",
     "teach": [
      "Money promised in advance can lessen the fun in enjoyable work. Researchers disagree about that: one overview of studies finds it, another says it is usually not so bad.",
      "Mind the stopping too. In a factory, staff could earn something for one day: a money bonus, a meal voucher or a compliment. Output was higher that day. Afterwards output after the money even fell below the old level; after the compliment it did not. It was one factory, over a short time."
     ],
     "why": [
      "When experts disagree, you promise a client nothing in either direction.",
      "After a temporary money bonus, less work may get done than before it."
     ],
     "simpler": [
      null,
      "Think of pocket money for washing up. Stop it and the dishes may simply stay. A thank-you might not have done that."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "praise",
     "title": "When a compliment is enough",
     "teach": [
      "In a trial, over 300 people, mostly students, typed in data for three hours. Some groups got thank-you cards they did not expect. Those groups then did better, also when everyone got one. Cards for only the best seemed to do a bit more, but that difference was not certain. There it was mainly those without a card who improved. It was a one-off job; for a permanent team it is not proven.",
      "How to word a compliment is in Leading people (Feedback that lands).\n\nFrom practice: the same praise for everyone, again and again, says little. And a compliment feels cheap when people have long been asking for something else."
     ],
     "why": [
      "Unexpected recognition costs little and can do something, but the trial is not like a crew of many years.",
      "A compliment only says something if it is about something particular and does not stand in for what someone needs."
     ],
     "simpler": [
      "Think of a teacher who tells the whole class “well done” every single day. After a week, nobody really hears it.",
      null
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "remove",
     "title": "Remove what bothers people",
     "teach": [
      "Sometimes the best reward is that the nuisance goes away: the broken tool, the double data entry. Ask: “What annoys you most?” If you solve something, say it happened because they reported it. That is recognition too. This is advice from practice.",
      "Seeing small progress themselves helps people too. That is in When you’re stuck (Moving again: small wins)."
     ],
     "why": [
      "A solved problem is felt every working day, a thank-you only briefly.",
      "That way you tie recognition to something people experience daily."
     ],
     "simpler": [
      "Think of a housemate complaining about a squeaking door. Oil the door. That says more than a bunch of flowers.",
      null
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "choose",
     "title": "Choosing in four situations",
     "model": {
      "id": "perf.behaviour.recognise.choose",
      "after": 0
     },
     "teach": [
      "You have four choices: money, a compliment, fixing something, or nothing. Nothing is sometimes right: ordinary work that goes well asks for no extra. The manager chooses; you advise."
     ],
     "why": [
      "Whoever rewards everything turns ordinary work into something that seems to need separate pay."
     ],
     "simpler": [
      "Think of a friend who helps you move, repairs something or just drops by. You respond to each differently, and sometimes nothing is needed."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. Four things in one week:\nA. A team enters work slips and the backlog has to go.\nB. A fitter searched for two days and found a tricky fault.\nC. A crew has complained for months about a broken tool trolley.\nD. Someone helped a new colleague without being asked.",
      "ask": "What do you advise for A, B, C and D?",
      "reveal": "• A: easy to count, so money can raise the amount; watch the mistakes and what happens when it stops.\n• B: a concrete compliment about what he did.\n• C: repair the trolley; a compliment feels cheap here.\n• D: a short, personal thank-you; a sum can turn helping into something for sale."
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear at the client: “Give them a voucher, then they feel seen.”",
   "recall": [
    {
     "q": "A client wants a bonus for one of two kinds of work: typing in data or tracking down faults. Where does a bonus fit better?",
     "options": [
      "On neither, because money spoils the enjoyment of the work",
      "On the faults, because money makes people a lot more careful there",
      "On both equally, because money works on any kind of work alike",
      "On the typing, because there the amount is easy to count"
     ],
     "answer": "On the typing, because there the amount is easy to count",
     "why": "A reward goes more strongly with amount. In solving faults quality counts. That money spoils all enjoyment has not been shown."
    },
    {
     "kind": "all",
     "q": "A manager asks what money does to motivation. What can you honestly say? Choose all the right answers.",
     "options": [
      "“Researchers disagree whether a reward harms the enjoyment.”",
      "“Money destroys people’s motivation, that has been proven.”",
      "“In one factory output fell below the old level after a money bonus.”",
      "“A reward and enjoying the work need not clash.”",
      "“A compliment costs nothing, so it works better than money.”"
     ],
     "answers": [
      "“Researchers disagree whether a reward harms the enjoyment.”",
      "“In one factory output fell below the old level after a money bonus.”",
      "“A reward and enjoying the work need not clash.”"
     ],
     "why": "That researchers disagree, that output fell in one factory and that reward and enjoyment need not clash are in the research, with its limits. That money destroys motivation, or that a compliment works better, nobody knows that firmly."
    },
    {
     "q": "In a trial, people typed in data for three hours. Groups that were unexpectedly given thank-you cards did better afterwards. A manager says: “So a card for my best fitters every month.” What do you say?",
     "options": [
      "“Good plan, the trial showed that this keeps working in a permanent team.”",
      "“Rather give everyone a card, that worked best in the trial.”",
      "“That was tested on one short job. It is not proven for a permanent team.”",
      "“You can, but expect the gain mainly from the fitters who get a card themselves.”"
     ],
     "answer": "“That was tested on one short job. It is not proven for a permanent team.”",
     "why": "It was three hours of work with a card nobody expected. Whether it works every month in a crew, you do not know. And where only the best got one, it was mainly those without a card who improved."
    },
    {
     "q": "A crew has asked for a second scanner for months. The manager now wants cake and a thank-you. What do you say?",
     "options": [
      "“Fine, cake shows that you really see the crew.”",
      "“Sort the scanner first, or the cake feels like buying them off.”",
      "“Rather give the fitters a voucher, that is much more personal than cake.”",
      "“Do the cake now, and look at that scanner in next year’s budget.”"
     ],
     "answer": "“Sort the scanner first, or the cake feels like buying them off.”",
     "why": "While the nuisance stays, the crew reads the gesture as a sticking plaster. Pushing the scanner to next year or giving a voucher solves nothing."
    },
    {
     "kind": "match",
     "q": "You are advising a manager. He can give money, pay a compliment, fix a nuisance or do nothing. What fits which situation?",
     "pairs": [
      [
       "Packing boxes, with a backlog to clear",
       "Money per piece can raise the amount"
      ],
      [
       "A colleague found a clever solution nobody expected",
       "A concrete compliment"
      ],
      [
       "The workshop printer has been jamming for weeks",
       "Fix the nuisance"
      ],
      [
       "The planning went as usual today",
       "Nothing extra"
      ]
     ],
     "why": "Countable work, special work, a nuisance and ordinary work each ask for something else."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "A client wants a temporary money bonus to clear a backlog. What is the best thing to add?",
     "options": [
      "“Bear in mind that output may drop when the money stops.”",
      "“Keep the bonus short, then the crew will hardly notice anything when it stops.”",
      "“Make the bonus permanent, then it need not stop either.”",
      "“Give nothing, bonuses do not work here.”"
     ],
     "answer": "“Bear in mind that output may drop when the money stops.”",
     "close": "“Keep the bonus short, then the crew will hardly notice anything when it stops.”",
     "why": "Keeping it short sounds safe, but in one factory output fell below the old level after a money bonus of just one day. Say so beforehand, and the manager chooses with open eyes."
    },
    {
     "q": "A team leader says: “I give everyone the same compliment, then nobody is jealous.” What do you answer?",
     "options": [
      "“Drop compliments, then there is nothing to be jealous of.”",
      "“Good idea, equal praise keeps the mood in the crew nice and calm.”",
      "“Then give the best one a prize, with the rest standing by.”",
      "“Then it says nothing about what went well. Name what someone did.”"
     ],
     "answer": "“Then it says nothing about what went well. Name what someone did.”",
     "why": "The same praise every time does not say what went well. A prize for one person or saying nothing does not fix that."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a grid operator the team leader says: “The fitters are listless. I want a bonus per finished job, that will bring the energy back.”",
    "ask": "What do you say?",
    "model": "Before we talk about a bonus: what has been hard for them lately? A job only counts here when it is good. Money per job can raise the numbers, and the repeat visits too. Shall we ask two fitters what bothers them most? Whether there will be a bonus is for you and HR.",
    "rubric": [
     "Asks first what bothers the fitters",
     "Says that quality counts in this work",
     "Leaves the money decision with the team leader and HR"
    ],
    "pushback": {
     "lines": [
      "Talking does not help, they just want to see money.",
      "A compliment does not buy groceries."
     ],
     "model": "If they say so themselves, it is a talk about pay, and that belongs to you and HR, not to me. A compliment does not replace pay, you are right there. But a bonus per job will not remove what they run into at work. Let us first hear what is going on.",
     "rubric": [
      "Acknowledges that pay is not a compliment",
      "Sends the pay talk to the right person",
      "Returns to what bothers the fitters in their work"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you choose between money, a compliment, fixing something and nothing.",
   "terms": [
    {
     "term": "Recognition",
     "def": "Letting someone notice that you see what they did."
    },
    {
     "term": "Money bonus",
     "def": "A reward in money on top of pay."
    },
    {
     "term": "Overview of studies",
     "def": "Research that takes the results of many earlier studies together."
    }
   ]
  },
  {
   "id": "perf.behaviour.payround",
   "gist": "If a client wants to tie money to your number, say how sound the number is and leave the decision to the employer and HR.",
   "title": "Having a say when pay is discussed",
   "pre": [
    {
     "q": "A client wants to tie a bonus to the number you brought in. What is your own contribution?",
     "options": [
      "Proposing a sum that is fair for the fitters",
      "Saying how sound the number is and what you expect",
      "Checking whether the scheme is allowed by law",
      "Writing out the scheme and explaining it to the crew"
     ],
     "answer": "Saying how sound the number is and what you expect",
     "why": "You know how the number comes about. Sum, law and introduction belong to the employer and HR."
    }
   ],
   "parts": [
    {
     "id": "notyours",
     "title": "What is not yours",
     "teach": [
      "Pay is decided by the employer and HR. The collective agreement and the works council can set limits to that. A collective agreement is a deal with trade unions on pay and conditions. The works council is the elected body of staff.\n\nWhat a fair wage is, you do not say.",
      "This is not legal advice. Ask HR whether the works council has a say, before anyone announces it. If you doubt whether this is part of your assignment, ask your project lead."
     ],
     "why": [
      "Whoever names a sum outside their role raises hopes that others must meet.",
      "An announcement that has to be taken back later costs trust that is hard to win again."
     ],
     "simpler": [
      "Think of a fitter checking the boiler at your home. He says what the boiler can take. What you may pay for power, he does not decide.",
      null
     ],
     "ask": [
      "r0",
      "c1"
     ]
    },
    {
     "id": "yours",
     "title": "What you do know",
     "model": {
      "id": "perf.behaviour.payround.yours",
      "after": 0
     },
     "teach": [
      "You know how the number comes about. Tell them three things:\n• How sound the number is: who fills it in, what is missing and who can affect it.\n• What you expect people to do.\n• What you do not know.\n\nSay it as an expectation, not as a certainty."
     ],
     "why": [
      "Nobody else at the table knows the weak spots of the number that well. With that overview they can choose."
     ],
     "simpler": [
      "Think of someone looking at a second-hand car with you. He says what he sees, what he expects and what he cannot see. You do the buying."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "existing",
     "title": "A bonus that already exists",
     "teach": [
      "You do not simply take away an existing bonus. People count on it. In a factory output fell below the old level after a one-day money bonus. That study says nothing about a bonus that has run for years.",
      "Propose steps, for example: first get the number right, then shift a small part, and look back together on a fixed date. Whether and how the scheme may change is for the employer and HR. The works council can have a say in changing or ending it too."
     ],
     "why": [
      "Scrapping it suddenly feels like taking pay away, and you cannot foresee the reaction to that.",
      "With steps people can adjust, and your advice remains something the other can still weigh."
     ],
     "simpler": [
      "Think of ending a regular Friday-afternoon treat. Even if it once was an extra, after a year it feels like yours.",
      null
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "trial",
     "title": "A trial instead of a scheme",
     "teach": [
      "First propose a cheap trial: a few months with the number on the board, without money. See whether it is right and what people do with it. Agree an end date beforehand.\n\nHow to set that up is in the lesson Introducing a number that stays honest.",
      "A trial without money does not show what people will do with money. Say so. As soon as money hangs on it, it is a scheme and it goes through HR."
     ],
     "why": [
      "A fault in the number is cheaper to find before money is fixed to it.",
      "That way you do not sell the trial as proof of something it cannot show."
     ],
     "simpler": [
      "Think of cooking a new recipe yourself before you invite guests for it. You then know whether it works, not yet whether they will like it.",
      null
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "halfpage",
     "title": "Half a page of advice",
     "teach": [
      "Ask what the client wants to achieve with the bonus. Then look at whether the number shows that aim. Write half a page: the request, how sound the number is, what you expect, a trial and what you do not know. Let your project lead read it and give it to your client contact, for HR and management. The decision is made there."
     ],
     "why": [
      "Half a page gets read. It shows what is certain, what you suspect and who must look further."
     ],
     "simpler": [
      "Think of a note for the family doctor: what you want, what you notice, what you do not know. The doctor decides, you make sure there is enough to go on."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. An operations director wants a team bonus on “first time right”, the share of jobs finished without rework. Fitters fill it in themselves. Rework after handover does not count. Some crews get much harder jobs than others.",
      "ask": "What do you put on your half page?",
      "reveal": "• The request: less rework.\n• The number now: self-reported, rework after handover is missing, crews cannot be compared.\n• Expectation: more jobs ticked as right, hard jobs get avoided.\n• Trial: three months without money, with rework after handover included.\n• Not known: what money does to the behaviour; HR checks whether the works council has a say."
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "What you hear at the client: “You invented that number, so just fix the bonus to it.”",
   "recall": [
    {
     "q": "The director says: “You know the numbers, so you tell me how high the bonus should be.” What do you answer?",
     "options": [
      "“The sum is for you and HR. I will gladly say how sound the number is.”",
      "“Fine, I think a sum of a few hundred euros a quarter will do.”",
      "“That is not my call, so I would rather not discuss the bonus at this table.”",
      "“I will ask the works council what is allowed and bring you a sum.”"
     ],
     "answer": "“The sum is for you and HR. I will gladly say how sound the number is.”",
     "why": "He hears that you help and where your limit lies. Name a sum and he will hold you to it. Refuse the talk and he decides without what you know. Arrange it yourself and you are doing HR’s job."
    },
    {
     "q": "A director wants a bonus on “first time right”, the share of jobs finished without rework. The fitters fill it in themselves, and rework after handover does not count. He asks: “Can we put a bonus on it?” What do you say?",
     "options": [
      "“Nobody can know that beforehand, so I would not dare to say anything.”",
      "“Yes, you can, as long as the bonus stays small and you look back after a year.”",
      "“Not yet: whoever fills it in gains from it, and later rework does not count.”",
      "“Let me keep the number myself for half a year, then you get a yes from me.”"
     ],
     "answer": "“Not yet: whoever fills it in gains from it, and later rework does not count.”",
     "why": "With the reason he can ask what is needed. A yes, even with a small bonus, he takes straight into the roll-out. If you say nobody knows, he drops the matter. Keeping it yourself makes the number depend on you."
    },
    {
     "q": "A team leader says of a piece bonus that has run for years: “It is rubbish, scrap it next month.” What do you say?",
     "options": [
      "“First measure for a month what it brings, then scrap it in one go.”",
      "“Good plan, the sooner it is gone, the better for the numbers.”",
      "“Just leave it, an existing bonus is not something you can touch.”",
      "“That can cost output and trust. Shall we work out steps with HR?”"
     ],
     "answer": "“That can cost output and trust. Shall we work out steps with HR?”",
     "why": "He hears the risk and a way forward. Scrapping in one go stays one go, even after a month of measuring. Going along or blocking closes the talk."
    },
    {
     "q": "A company has paid a bonus on a weak number for years. You propose changing it in steps. The manager says: “Steps? That will cost me a year.” What do you answer?",
     "options": [
      "“The first step can happen now: we check whether the number is really right.”",
      "“A year is quite normal with pay, you can count on that.”",
      "“Then we move the whole bonus in January and repair the number some time later.”",
      "“Then we skip the looking back, which easily saves you a couple of months.”"
     ],
     "answer": "“The first step can happen now: we check whether the number is really right.”",
     "why": "A small first step shows it need not drag. Moving the whole bonus at once or not looking back makes a mistake costly, and “a year is normal” confirms his worry."
    },
    {
     "q": "You propose putting a new number on the board for a few months first, without a bonus. The manager says: “A trial without money proves nothing at all.” What do you answer?",
     "options": [
      "“It does: what goes well without money will go well with money too.”",
      "“Not what money does. But whether the number is right, and you need that first.”",
      "“Then we start straight away with a small bonus, then you see the real behaviour.”",
      "“True, so forget the trial and bring the bonus in this January.”"
     ],
     "answer": "“Not what money does. But whether the number is right, and you need that first.”",
     "why": "You admit what the trial cannot do and hold to what it can. Starting with money, however little, makes a fault in the number costly."
    },
    {
     "kind": "all",
     "q": "A client is considering a bonus and you write half a page of advice on it. Which points belong on it? Select all that apply.",
     "options": [
      "What you expect people to do with the bonus",
      "What you do not know and who can find out",
      "Which sum you think is a fair wage",
      "How sound the number is and what it lacks",
      "Your judgement whether the scheme is lawful",
      "A trial that you propose first"
     ],
     "answers": [
      "What you expect people to do with the bonus",
      "What you do not know and who can find out",
      "How sound the number is and what it lacks",
      "A trial that you propose first"
     ],
     "why": "Expectation, uncertainty, how sound the number is and a trial are your part. A wage figure and a legal judgement do not belong on it."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "A client asks your advice on a bonus on a number. Put the steps in order.",
     "items": [
      "Ask the client what he wants to achieve with the bonus",
      "Look at whether the number really shows that aim",
      "Write half a page with your expectation and a trial",
      "Give it to your client contact",
      "HR and management take the decision"
     ],
     "why": "First the aim, then the number, then your advice. The decision comes last and is not yours."
    },
    {
     "q": "The director wants to announce the new bonus at Monday’s team meeting. What do you say?",
     "options": [
      "“Don’t, the works council is sure to be against it.”",
      "“Fine, if the works council objects, we will hear that soon enough afterwards.”",
      "“First ask HR whether the works council has a say in this.”",
      "“Call it a trial on Monday, then you need not ask anything.”"
     ],
     "answer": "“First ask HR whether the works council has a say in this.”",
     "why": "An announcement is hard to take back. You do not know what applies here, HR does."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a grid operator the operations director says: “Next year there will be a bonus on your first time right. Will you just set up the scheme?”",
    "ask": "What do you say?",
    "model": "I am glad to think along, but the scheme is for you and HR. What I can do is half a page on how sound this number is. Right now fitters fill it in themselves and later rework does not count. I would try three months without money first. Do ask HR whether the works council has a say. And I will check this with my project lead.",
    "rubric": [
     "Says that the scheme is not the consultant’s",
     "Names a weak spot of the number",
     "Offers a concrete, smaller step"
    ],
    "pushback": {
     "lines": [
      "Half a page is nice, but I need a scheme in January.",
      "HR knows nothing about this number, you do."
     ],
     "model": "January may be tight, I would rather say that now. So you get the half page this week, and HR can build on it. It is precisely because I know the number that I know it is not ready for money. I will gladly sit down with HR.",
     "rubric": [
      "Is honest about the time",
      "Explains why knowing the number makes them careful",
      "Offers to work with HR"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what you do and do not contribute when a client wants to tie a bonus to a number.",
   "terms": [
    {
     "term": "Collective agreement",
     "def": "A deal between employers and trade unions on pay and conditions of work."
    },
    {
     "term": "Works council",
     "def": "The elected body of staff in a company."
    }
   ]
  },
  {
   "id": "perf.behaviour.hidden",
   "gist": "Red often stays hidden for ordinary reasons: fear, feeling it is pointless, loyalty to a colleague, or hoping to fix it first.",
   "title": "Why red stays hidden",
   "pre": [
    {
     "q": "A planner has known for a week that an order will be late, but does not report it. He does phone suppliers himself and reshuffles the sequence. What is probably behind his silence?",
     "options": [
      "He does not mind if the customer has to wait longer",
      "He does not want to get a colleague into trouble",
      "He hopes to catch up before anyone notices it",
      "He thinks the daily meeting is not meant for that"
     ],
     "answer": "He hopes to catch up before anyone notices it",
     "why": "He is phoning and reshuffling, so he is still trying to solve it. Silence often has an ordinary reason like that; do not look for bad will first."
    }
   ],
   "parts": [
    {
     "id": "reasons",
     "title": "Four ordinary reasons",
     "model": {
      "id": "perf.behaviour.hidden.reasons",
      "after": 0
     },
     "teach": [
      "Red is a number or status that falls outside what was agreed. When someone does not tell you about it, you quickly think: he is hiding something. Often it is simpler.\n\nFour reasons come up a lot: fear of the reaction, the feeling that reporting changes nothing, loyalty to a colleague, and hoping to fix it first.",
      "These four are a handy way to sort what you meet in practice, not a law. Someone can have two at once. In a small interview study (Milliken and colleagues, 2003, 40 employees), the reason named most often was fear of being seen in a bad light."
     ],
     "why": [
      "Each reason asks something different of you. Think of hiding first and you will ask in the wrong tone.",
      "The study says what is common, not what is holding this one person back. That you have to ask."
     ],
     "simpler": [
      "Think of a child with a broken vase. It may fear the angry voice, think it will not matter anyway, or want to glue it first. You always see the same thing: silence.",
      "Think of a weather forecast. It says what usually happens. Whether it rains on your street you only see when you look outside."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "scared",
     "title": "Afraid or given up?",
     "teach": [
      "Two reasons look alike and ask for different things. Someone who is afraid watches faces, waits, and asks: “Will this stay between us?” Someone who has given up says: “I have said that so often, nothing happens anyway.”\n\nFear is helped by a quiet moment and knowing what happens with the news. Giving up is only helped by something happening, and by you reporting that back. Ask, for example: “What happened the last time you raised it?”"
     ],
     "why": [
      "Reassurance does not help someone who has given up, and promising change does not help someone who is afraid."
     ],
     "simpler": [
      "Think of two people who will not go to the dentist. One is scared of the drill, the other thinks it will not help anyway. The same words get neither into the chair."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "fix",
     "title": "Fix it myself first",
     "model": {
      "id": "perf.behaviour.hidden.fix",
      "after": 0
     },
     "teach": [
      "Someone who wants to fix it first means well. The price is time: the later the news, the less can still be done. Above all he needs to be allowed to report while he works on it: “Report it and carry on.”\n\nLoyalty to a colleague is different: someone does not want to get another person into trouble. He wants to know what will happen to his colleague.",
      "What can you do yourself? Ask the person privately what makes it hard, and look together at what the team leader needs to know. Go along if he wants. Deciding is not yours. If in doubt, talk to your own project lead."
     ],
     "why": [
      "Reporting early leaves room to help. Just before the date, the customer can only hear that it is too late.",
      "You have no authority over the planning. The team leader can decide, and your project lead knows your assignment."
     ],
     "simpler": [
      "Think of a leak under the sink. By all means put a bucket under it. But phone the landlord too. If he only hears about it after a month, the floor has rotted and there is far less he can do.",
      "Think of a new neighbour who asks for help. You help him carry things but you do not sign his contract. That is how you help someone report without taking over his decision."
     ],
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "planner",
     "title": "An example: the planner",
     "example": {
      "kind": "worked",
      "text": "This example is made up. Noor is a planner. For a week she has known that order 412 will be late because a part is not arriving on time. In the daily stand-up she says nothing.\n\nYou ask her privately: “What makes it hard to say this now?” She names two things. She hopes the supplier will deliver after all, and last time the team leader got angry in the meeting.\n\nYou agree that she tells him today, with a proposal. You offer to come along, but she is the one who tells him. How to bring bad news is in the lesson Honest status."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “I wanted to be sure it was really going wrong first.”",
   "recall": [
    {
     "q": "An operator says about a fault: “I have reported it three times. Nothing changes anyway.” Which reason do you mainly hear?",
     "options": [
      "He has given up: in his view reporting is pointless",
      "He is afraid: he expects to be punished for the fault",
      "He is loyal: he wants to keep a colleague out of trouble",
      "He wants to fix it himself before he reports it"
     ],
     "answer": "He has given up: in his view reporting is pointless",
     "why": "He says reporting gets him nothing. Reassurance will not help; showing that something happens will."
    },
    {
     "q": "A technician tells you something in a low voice and keeps glancing at the team leader’s door. What does he need most?",
     "options": [
      "A promise that something about the problem changes this week",
      "A list of the faults he still has to tell the team leader",
      "An instruction to try to sort it out himself once more",
      "To talk where nobody listens in, and hear what you will do"
     ],
     "answer": "To talk where nobody listens in, and hear what you will do",
     "why": "Watching the door points to fear of the reaction. A promise about the outcome is one you cannot keep."
    },
    {
     "q": "A planner says: “If I report it now, it looks as if I cannot cope. I will fix it first.” What is best to agree with him?",
     "options": [
      "He carries on and reports when it really does not work out",
      "He reports it today and meanwhile works on the solution",
      "He stops and hands the whole problem to the team leader",
      "He reports it at the next monthly meeting, with a plan"
     ],
     "answer": "He reports it today and meanwhile works on the solution",
     "why": "That way he keeps his own role and the team leader gets the chance to help in time."
    },
    {
     "kind": "best",
     "q": "A warehouse worker says: “I saw Sem miscounting, but he is my mate.” What is the best first reaction?",
     "options": [
      "Ask what he thinks will happen to Sem if this gets known",
      "Promise that you will tell nobody that Sem miscounted",
      "Say that loyalty is nice but that he has to report Sem",
      "Go to Sem yourself and tell him to count more carefully"
     ],
     "answer": "Ask what he thinks will happen to Sem if this gets known",
     "close": "Promise that you will tell nobody that Sem miscounted",
     "why": "He wants to know what will happen to his colleague. You cannot always keep a promise of silence made in advance."
    }
   ],
   "practice": [
    {
     "q": "Four people on the floor tell you why they have not reported something yet. What does each of them probably need from you?",
     "kind": "match",
     "pairs": [
      [
       "“I will end up with the blame.”",
       "Knowing beforehand who will hear it and what they do with it"
      ],
      [
       "“They never do anything with it.”",
       "Seeing that reporting really changes something"
      ],
      [
       "“I will get it right myself.”",
       "Being allowed to report and keep working on it"
      ],
      [
       "“I do not want to grass on Sanne.”",
       "Hearing what happens to that colleague"
      ]
     ],
     "why": "Behind each sentence is a different reason: fear of the reaction, giving up, wanting to fix it alone or loyalty to a colleague."
    },
    {
     "q": "You ask a fitter about a fault he has not reported. Which behaviour points to giving up rather than to fear of the reaction? Select all that apply.",
     "kind": "all",
     "options": [
      "He says it has often been reported and nothing came of it",
      "He keeps looking around him while he is talking",
      "He shrugs and starts talking about something else",
      "He asks whether you can leave his name out"
     ],
     "answers": [
      "He says it has often been reported and nothing came of it",
      "He shrugs and starts talking about something else"
     ],
     "why": "Looking around and asking to stay unnamed point more to fear of the reaction."
    },
    {
     "q": "You suspect a planner is keeping something to herself. Put the steps in a logical order.",
     "kind": "order",
     "items": [
      "Ask her privately what makes it hard",
      "Listen for the reason and ask further",
      "Agree who hears it and when"
     ],
     "why": "Ask first, then understand, and only then agree. Without knowing what holds her back, you agree the wrong thing."
    }
   ],
   "situation": {
    "scene": "The schedule shows that order 530 is waiting for a part and may be late. Planner Iris says nothing about it in the daily stand-up. After the meeting you are both at the coffee machine.",
    "ask": "What do you say to her?",
    "model": "I saw order 530 is still waiting for a part. I don’t want to put you on the spot, but is it hard to raise that in the meeting? We could look together at what you might propose to the team leader.",
    "rubric": [
     "Names what you saw, without blame",
     "Asks what makes it hard instead of guessing",
     "Offers help with reporting without taking it over"
    ],
    "pushback": {
     "lines": [
      "There is nothing going on, it will work out fine.",
      "If I say that, the whole room comes down on me."
     ],
     "model": "Maybe it will. How long do you give it before the customer needs to know? And if the meeting is hard: tell the team leader one to one. I’ll come with you if you like.",
     "rubric": [
      "Takes her worry seriously without pretending all is well",
      "Asks for a cut-off moment",
      "Offers a safer way to report"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why red often stays hidden, and what someone who is afraid needs that someone who has given up does not.",
   "terms": [
    {
     "term": "Red",
     "def": "A number or status that falls outside what was agreed and needs attention."
    },
    {
     "term": "Given up",
     "def": "No longer believing that anything will change, and so no longer trying."
    }
   ]
  },
  {
   "id": "perf.behaviour.askred",
   "gist": "Ask about worries instead of whether all is well, agree when to phone, and use the hour after.",
   "title": "Asking so that the bad news comes",
   "pre": [
    {
     "q": "You want to know whether a delivery is at risk. Which question will probably get you the most?",
     "options": [
      "“Is everything going well with next week’s delivery?”",
      "“You would have told me if anything was up, right?”",
      "“What worries you most about next week’s delivery?”",
      "“Next week’s delivery is on time, that is right, isn’t it?”"
     ],
     "answer": "“What worries you most about next week’s delivery?”",
     "why": "This question assumes there may be something to report. The other three invite a simple yes or no."
    }
   ],
   "parts": [
    {
     "id": "yes",
     "title": "A question that gets a yes",
     "teach": [
      "“Everything all right?” nearly always gets a yes. Yes is the easiest answer, it is friendly, and the talk is over.\n\nThe same goes for questions that offer the answer: “That will work out, won’t it?” You are asking for confirmation. Someone who doubts has to disagree with you first, and not everyone does."
     ],
     "why": [
      "You usually get the answer your question asks for. If you want to hear doubt, the question has to leave room for it."
     ],
     "simpler": [
      "Think of the waiter who asks: “Was everything to your liking?” You say yes even if the soup was cold. You want no fuss and he is busy."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "worry",
     "title": "A question that gets something",
     "model": {
      "id": "perf.behaviour.askred.worry",
      "after": 1
     },
     "teach": [
      "Ask an open question, a concrete one, and assume there is something: “What worries you most?” or “What could stop this?” Then wait. Silence is part of it.",
      "In experiments (Minson and colleagues, 2018), people admitted a problem more often when the question assumed there was one. These were negotiations and job interviews, not shop floors. When someone asked about something rare, the asker was liked less."
     ],
     "why": [
      "A question about worries makes worries normal. Nobody has to prove first that it is really going wrong.",
      "It is a pointer, not a guarantee. So ask about ordinary worries, never about something that sounds like an accusation."
     ],
     "simpler": [
      "Think of a doctor who asks where it hurts, instead of whether you feel fine. Then you are allowed to point at something.",
      "Think of a new recipe. It worked in a test kitchen, but you only know in your own kitchen whether it works for you."
     ],
     "ask": [
      "r1",
      "c1",
      "c2"
     ]
    },
    {
     "id": "call",
     "title": "Phone when in doubt",
     "teach": [
      "Help the team leader agree beforehand when his people phone him: as soon as they have doubts, not only once they are certain. He can say: “If you think you may not make it, phone me.”\n\nHe also says that a call for nothing now and then is no problem. Otherwise they still wait until it has certainly gone wrong."
     ],
     "why": [
      "Being sure usually comes too late. While there is doubt, there is still time to arrange something."
     ],
     "simpler": [
      "Think of a lookout at a level crossing. You want him to call when he sees something move, not once the train has arrived."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "hour",
     "title": "The hour after",
     "teach": [
      "After the bad news comes one sentence as a first reaction; that is in the lesson Building psychological safety. Then you say three things: what happens now, who will hear it from you and when he hears back. And then you do it. Then you report back what happened.\n\nAs a consultant you do not decide. Say who does, for instance the team leader, and talk to your own project lead if in doubt. Does a manager react badly to red? See the lesson “Coaching the leader in the review”."
     ],
     "why": [
      "Someone who reports something and hears nothing back will not report next time. So the hour after is the proof."
     ],
     "simpler": [
      "Think of a parcel you cannot find. A message saying “we are looking and will call you tomorrow” already helps. If someone then really calls, you will phone again next time."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Operator Yara cannot reach her team leader and phones you at ten: the filling machine is leaking and the evening order is at risk. After your first reaction you say: “I’ll go and find him now. You will hear from him or from me before eleven, even if nothing has been decided.”\n\nYou go straight to the team leader with what Yara saw. He decides about the machine and the order. At five to eleven you are back with her: the technician arrives at one."
     },
     "ask": [
      "r3",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “I did ask whether it was going well, and he said yes.”",
   "recall": [
    {
     "q": "A team leader asks the operators every morning whether all is well and never hears anything. What explains that best?",
     "options": [
      "The operators have no problems in this period",
      "Saying yes is easier for them than disagreeing",
      "The team leader asks the question too early in the day",
      "The operators want to get to know him better first"
     ],
     "answer": "Saying yes is easier for them than disagreeing",
     "why": "A question that invites yes gets yes. It says little about whether there are problems."
    },
    {
     "q": "A new consultant wants to find where the plan could break. Which sentence should he say to the planner?",
     "options": [
      "“I take it the plan holds this week, just say if that is so.”",
      "“Have you checked this week’s plan thoroughly enough?”",
      "“Are there problems with the plan you have not reported yet?”",
      "“Which order could go wrong first this week, and why?”"
     ],
     "answer": "“Which order could go wrong first this week, and why?”",
     "why": "The planner starts thinking and names an order. Assume the plan holds and he says yes. Ask whether he checked well enough or left something out, and he defends himself."
    },
    {
     "q": "A team leader says about his people: “They can phone me once they are sure an order will not make it.” What do you advise him?",
     "options": [
      "“Ask them to phone once the order officially shows as late in the system.”",
      "“Ask them to phone when it concerns a big customer.”",
      "“Ask them to phone as soon as they doubt, even if it turns out fine.”",
      "“Ask them to report it in the logbook at the end of the shift.”"
     ],
     "answer": "“Ask them to phone as soon as they doubt, even if it turns out fine.”",
     "why": "Then they phone while there is still time. Waiting for the system or the end of the shift is too late, and with big customers only, the small ones stay silent."
    },
    {
     "q": "A packer phones you because the labels are coming off. You have already thanked him. What is best to say next?",
     "options": [
      "“I’m telling your team leader now. You’ll hear from me before two.”",
      "“It’ll be fine, I’ll see to it. You just carry on with the packing.”",
      "“Could you tell your team leader yourself? It’s up to him.”",
      "“I’ll put it on the list, and we’ll go over it with everyone on Thursday.”"
     ],
     "answer": "“I’m telling your team leader now. You’ll hear from me before two.”",
     "why": "He knows who will hear it and when he hears back. After “it’ll be fine” he keeps guessing. Send him elsewhere or make him wait until Thursday, and he may not phone next time."
    }
   ],
   "practice": [
    {
     "q": "You drop by a colleague and want to know whether his work for Friday is going well. Which answer are you likely to get to each question?",
     "kind": "match",
     "pairs": [
      [
       "“All well here?”",
       "A quick “yes, fine”, with nothing about Friday"
      ],
      [
       "“That will work on Friday, won’t it?”",
       "A yes about Friday, even if he doubts it"
      ],
      [
       "“What worries you about Friday?”",
       "A concrete point, after some thought"
      ]
     ],
     "why": "The shape of the question helps decide which answer is easy. An open question that assumes a worry makes thinking it over normal."
    },
    {
     "q": "You ask operator Bram: “Where is the risk for you this week?” He says: “Oh, it’s all right. Only that one pump is acting up.” What do you say?",
     "options": [
      "“Fine, if it holds up, we will just look again next week.”",
      "“You really should have reported that pump long ago.”",
      "“Leave that pump to me, I will phone maintenance for you.”",
      "“Acting up how? What do you hear or see, and since when?”"
     ],
     "answer": "“Acting up how? What do you hear or see, and since when?”",
     "why": "You now hear what he knows. Put it off for a week and he drops the subject. Blame him and he says nothing next time. Take it over and you miss what he knows."
    },
    {
     "q": "Operator Bram tells you a pump has sounded odd since Monday. He says: “I didn’t want to make a fuss, it may be nothing.” What do you answer?",
     "options": [
      "“Since Monday? You really should have said so much earlier.”",
      "“Better once for nothing. Who needs to hear this from you today?”",
      "“No matter, we will wait a while until you are sure of it.”",
      "“That is no fuss, I will raise it in the meeting for you.”"
     ],
     "answer": "“Better once for nothing. Who needs to hear this from you today?”",
     "why": "He learns that phoning in doubt is right, and it stays his report. After blame he goes quiet, after waiting it may be too late."
    },
    {
     "q": "An operator on the production line comes to report something going wrong. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Let him finish and thank him briefly",
      "Say who will hear it and when he will hear back",
      "Take his report to the person you have just named",
      "Come back to him at the time you named, even without news"
     ],
     "why": "First listen, then say what you will do, then do it, and then come back. If he hears nothing, he may not report next time."
    }
   ],
   "situation": {
    "scene": "You walk along for a morning. The team leader asks every day “Everything all right?” and everyone says yes. Afterwards he asks you how he could hear sooner what is going wrong.",
    "ask": "What do you advise him?",
    "model": "Ask it differently: “What are you worried about for today?” And wait a moment. Agree that they phone you when in doubt, not when certain. And when someone says something, tell them what you’ll do with it and come back to it.",
    "rubric": [
     "Replaces the yes question with a question about worries",
     "Agrees to phone when in doubt",
     "Says he reports back what happens"
    ],
    "pushback": {
     "lines": [
      "I haven’t got time for long talks in the morning.",
      "If they start reporting all sorts of things, I have to do something with them."
     ],
     "model": "I get that. It’s one question each, two minutes. And yes, you have to do something, but not solve everything yourself. Say honestly what you’ll do, who handles it and when they’ll hear. Would you try it with one crew this week?",
     "rubric": [
      "Acknowledges the time pressure without dropping the plan",
      "Explains that reporting back is not the same as solving everything",
      "Proposes a small trial"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you ask so that bad news arrives in time.",
   "terms": [
    {
     "term": "Open question",
     "def": "A question you cannot answer with just yes or no."
    },
    {
     "term": "Report back",
     "def": "To let someone know what happened with what he reported."
    }
   ]
  },
  {
   "id": "perf.behaviour.confidence",
   "gist": "Decide for what you hear who gets to hear it, with or without the name, and promise only what you can keep.",
   "title": "What do you do with what you hear?",
   "pre": [
    {
     "q": "By the coffee a technician says: “I’ll tell you something, but you must not pass it on.” What do you answer?",
     "options": [
      "“I’m glad to listen, but with danger or fraud I cannot keep quiet.”",
      "“Fine, whatever you say stays between us, I promise you that.”",
      "“Then I’d rather not hear it, take it to your team leader.”",
      "“Go ahead, I’ll decide afterwards myself who needs to know.”"
     ],
     "answer": "“I’m glad to listen, but with danger or fraud I cannot keep quiet.”",
     "why": "He knows the limit and can now choose. Promise everything and he may feel deceived later. Send him away or leave the limit open and he will probably tell you nothing."
    }
   ],
   "parts": [
    {
     "id": "promise",
     "title": "Do not promise too much",
     "teach": [
      "Someone who tells you something sometimes asks: “Will this stay between us?” Promise only what you can keep. State the limit before he tells you: “I can keep a lot to myself. If it’s about danger, fraud or harassment, not all of it.”\n\nThen he chooses for himself. As a consultant you work for a client and have your own project lead; you may say that too."
     ],
     "why": [
      "A promise you later break costs more trust than an honest limit set beforehand."
     ],
     "simpler": [
      "Think of a friend who says: “I’ll keep your secret, unless you are in danger.” You know where you stand and can choose what you tell."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "name",
     "title": "With or without the name?",
     "teach": [
      "Ask: “May I pass this on, and may your name go with it?” Pass on what is needed and no more. Often the topic is enough, without a name.\n\nIf he says no, do not give his name. You can help him say it himself, or choose together what may be passed on. Danger, fraud and harassment follow other agreements; they come next."
     ],
     "why": [
      "The name belongs to him. Give it away and nobody will tell you anything next time."
     ],
     "simpler": [
      "Think of a neighbour who says the bin is always put out too late. You can pass the complaint on without saying who made it, if she wishes."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "five",
     "title": "A team of five",
     "teach": [
      "In a small team everyone knows who said something, even without a name. So if the complaint comes from a team of five, “without a name” is not the same as anonymous.\n\nSay that honestly to the person who told you. Then he can choose: say it himself, with your help, or not yet."
     ],
     "why": [
      "Someone is counting on protection that is not there, and finds out only when the other person looks at him."
     ],
     "simpler": [
      "Think of a cake in a family of five. Say that someone has taken a piece and everyone looks at once at who was just in the kitchen."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "routes",
     "title": "Three routes",
     "teach": [
      "Three kinds of news are not yours to solve alone.\n\nDanger: tell the supervisor on the floor at once. In an emergency, alert the company’s first-aiders. Keep people away; do not repair or test anything yourself. Give a name only if needed. Then tell your project lead, and do that at once if nothing happens.\n\nSigns of fraud: tell your own project lead what you saw or heard. The name goes only to him. He follows the client’s rules. Do not dig and do not confront anyone.",
      "Harassment: listen, and point to the confidential adviser at the company the person works for, or to HR if there is none. The person chooses the next step, unless there is immediate danger or a duty to report applies. Do not go to the team leader yourself; it may be him. In immediate danger, get help at once from someone who is not involved.\n\nDoes it happen to you? Go to your project lead or your own firm’s confidential adviser.\n\nThis is not legal advice: the client’s rules apply."
     ],
     "why": [
      "With danger, waiting is itself the risk. Do tell the person who told you that you are reporting it. With fraud, your own digging can spoil evidence and put people under suspicion wrongly.",
      "Someone who is harassed should keep control. Take it away and often nothing more comes. If you are in doubt yourself, ask the adviser for advice, without the name."
     ],
     "simpler": [
      "Think of smoke, an empty till and a nasty remark. With smoke you raise the alarm at once. The empty till you leave to whoever handles it. With the remark you ask what the other person wants.",
      "Think of a bunch of keys that is not yours. You take it to whoever handles it, you don’t go looking for the owner yourself, and you ask for advice when unsure."
     ],
     "pictures": [
      {
       "id": "perf.behaviour.confidence.routes",
       "alt": "Table with four kinds of news: danger, signs of fraud, harassment and other news, with who hears it and whether the name goes along."
      }
     ],
     "ask": [
      "r3",
      "c0",
      "c1"
     ]
    },
    {
     "id": "day",
     "title": "Five things in one day",
     "teach": [
      "You pass other news to whoever can act on it, with as little of a name as you can. A name goes along only if the person agrees. The table shows it as what you heard, who hears it and whether the name goes along.",
      "Find this out before you need it. At the start of an assignment, ask four things: whom you tell about danger, where a suspicion of fraud goes, who the confidential adviser is at the client, and who it is at your own firm. If there is none, ask where people can go instead. Your project lead helps you with this."
     ],
     "why": [
      "Most news is just work. It can help someone else fix things without anyone being suspected.",
      "When it happens you have to be quick. You do not want to start looking for the right person then."
     ],
     "simpler": [
      "Think of a complaint about the canteen. You tell the manager the soup is often cold, not who said so at the table.",
      "Think of a hotel. You check where the emergency exit is when you arrive, not once there is a fire. In the same way you ask for these names on your first day."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. In one day you hear this:\n• A technician says a guard has been taken off a machine and the machine is running.\n• An operator suspects that hours are being booked that were not worked.\n• A planner says a colleague makes remarks about her body.\n• A welder finds the new board awkward.\n• A team leader says an order will be late and that he will phone the customer himself on Friday.",
      "ask": "For each of the five, decide who hears it, whether the name goes along and when you act.",
      "reveal": "• The guard: straight to the supervisor on the floor, so that the machine stops. You tell the technician you are doing so, and then tell your project lead.\n• The hours: only your own project lead, no digging of your own.\n• The remarks: listen, name the confidential adviser, or HR if there is none. The planner herself chooses the next step.\n• The board: if he agrees, take the topic to whoever runs the board, without his name.\n• The order: the team leader has it in hand; you do nothing but remember it."
     },
     "ask": [
      "r4",
      "c2",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “I’m not telling you this officially, mind.”",
   "recall": [
    {
     "q": "An operator asks: “Can I tell you something without it going any further?” You do not know what it is about. Which reaction fits best?",
     "options": [
      "“Of course. Whatever you tell me now stays here at this table.”",
      "“Better not, because I discuss these things with my project lead.”",
      "“Mostly, yes. But if it’s dangerous, say, I can’t leave it there.”",
      "“Tell me first, and then I’ll say whether it can stay between us.”"
     ],
     "answer": "“Mostly, yes. But if it’s dangerous, say, I can’t leave it there.”",
     "why": "He knows the limit before he tells you and can choose. A promise made beforehand you may not be able to keep. Deciding afterwards feels like a trap. And if he hears that you will discuss it anyway, he keeps quiet."
    },
    {
     "q": "A technician says the tools are never complete after the night shift. He does not want his name mentioned. What do you do?",
     "options": [
      "Give his name anyway, or nothing happens with the complaint",
      "Ask if you may tell the shift leader, leaving out his name",
      "Leave it, as without a name there is little you can do anyway",
      "Say it in the team meeting and ask who else has noticed"
     ],
     "answer": "Ask if you may tell the shift leader, leaving out his name",
     "why": "This is ordinary news about the work, so he decides about his name. Often the topic can still go further. In the team meeting everyone guesses who it was."
    },
    {
     "q": "A welder from a team of three complains to you about shift handover. He does not want to be recognised. What do you tell him?",
     "options": [
      "“Without a name nobody will know it comes from you, don’t worry.”",
      "“Then I’ll say the whole team complains, that stands out less.”",
      "“I’ll leave out your name but do say which day it went wrong.”",
      "“I won’t give your name, but with three of you they may guess.”"
     ],
     "answer": "“I won’t give your name, but with three of you they may guess.”",
     "why": "He hears honestly how much leaving out his name helps, and can then choose. With the day added they guess even sooner, and it is not true that the whole team complains."
    },
    {
     "q": "A packer says a colleague keeps leaving her out and laughing at her. She does not want to do anything about it yet. What do you do?",
     "options": [
      "Tell the team leader, so that it can stop today",
      "Take it up with the colleague yourself, without saying who told",
      "Tell her where she can go and then leave the choice to her",
      "Promise that you will tell nobody, whatever happens"
     ],
     "answer": "Tell her where she can go and then leave the choice to her",
     "why": "She keeps control and knows where help is: the confidential adviser, or HR. Bringing in the team leader or the colleague takes that choice away. Silence whatever happens is something you cannot promise."
    },
    {
     "q": "An operator says an emergency stop does not work and asks you not to report it. What is your answer?",
     "options": [
      "“This can’t wait. I’m going to your team leader now. Coming with me?”",
      "“I understand. I’ll wait until you’ve raised it with your team tomorrow.”",
      "“You report it, then it is not my responsibility any more.”",
      "“I’ll first check for myself whether that stop really fails.”"
     ],
     "answer": "“This can’t wait. I’m going to your team leader now. Coming with me?”",
     "why": "This is immediate danger. He knows what you are doing and can come along. Waiting or testing it yourself leaves people at a machine without an emergency stop. Leave it to him and you do not know whether it happens."
    }
   ],
   "practice": [
    {
     "q": "A technician says: “It’s about a colleague who keeps making remarks about how I look.” What do you answer?",
     "options": [
      "“That’s unpleasant. I’ll keep your name out and have a word with them.”",
      "“Could it be meant as a joke? Try saying that you don’t find it funny.”",
      "“Then I’m reporting this to your team leader right now, I must.”",
      "“I’m glad you told me. There’s a confidential adviser. Want the name?”"
     ],
     "answer": "“I’m glad you told me. There’s a confidential adviser. Want the name?”",
     "why": "He sees that you take him seriously, knows where to find help and chooses for himself. Confronting the colleague or reporting at once takes that choice away. Call it a joke and he tells you nothing more."
    },
    {
     "q": "A fitter tells you a colleague keeps making remarks about how he looks. Then he says: “Just say nothing, I don’t want any fuss.” Nobody is at risk right now. What do you say?",
     "options": [
      "“Fine, then we forget this talk. Nobody will hear about it from me.”",
      "“It’s up to you. If I ever have to report it, I’ll tell you first.”",
      "“I can’t do that. I’m taking this to your team leader now.”",
      "“Then I’ll talk to that colleague myself and leave your name out.”"
     ],
     "answer": "“It’s up to you. If I ever have to report it, I’ll tell you first.”",
     "why": "He keeps control and knows there is a limit: immediate danger, or a rule that obliges you to report. You cannot promise silence for ever. Reporting or confronting takes away his choice."
    },
    {
     "q": "You work as a consultant at a client and hear four things. What do you do with each?",
     "kind": "match",
     "pairs": [
      [
       "A forklift is driving around with bad brakes",
       "Alert the supervisor on the floor at once"
      ],
      [
       "A suspicion of invoices for goods that never arrived",
       "Tell your own project lead, without digging yourself"
      ],
      [
       "A colleague keeps getting hurtful remarks",
       "Point him to the confidential adviser or HR; he chooses"
      ],
      [
       "Complaints about an awkward new form",
       "Pass it on if the teller agrees, preferably without a name"
      ]
     ],
     "why": "Danger and fraud have their own route. With hurtful behaviour the person chooses, and with other news the teller decides about their name."
    },
    {
     "q": "A colleague at the client wants to tell you something and asks whether it stays between you. Put the steps in a logical order.",
     "kind": "order",
     "items": [
      "Say beforehand what you cannot keep to yourself",
      "Listen to what he chooses to tell, now he knows that limit",
      "Check whether what you heard is danger, fraud or harassment",
      "Agree who hears it, in line with the kind of news it is"
     ],
     "why": "The limit comes before the story, and only once you know what kind of news it is do you know what you can agree."
    }
   ],
   "situation": {
    "scene": "A technician says by the machine that the weekly plan is never right and he is always chasing it. His team has five people. He asks you not to mention his name.",
    "ask": "What do you say to him?",
    "model": "Thanks for telling me. May I take the topic to the planner, without your name? To be honest, there are five of you, so he may guess. If you’d rather say it yourself, I’ll come with you. What would you prefer?",
    "rubric": [
     "Asks permission before anything goes further",
     "Is honest that in a small team people can guess who said it",
     "Offers an alternative in which he chooses"
    ],
    "pushback": {
     "lines": [
      "If you take it to the planner, he’ll know at once it was me.",
      "Then just keep it all to yourself."
     ],
     "model": "That’s fine, it’s your choice; this isn’t about danger. So I’ll take nothing with me. If you want, we can look at how you could say it yourself, or I can go through the plan with the planner without repeating anything of yours, if you’re happy with that.",
     "rubric": [
      "Respects his choice",
      "Offers help without passing it on",
      "Does nothing without his agreement"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what you promise before someone tells you something, and which three kinds of news you do not solve alone.",
   "terms": [
    {
     "term": "Confidential adviser",
     "def": "Someone who helps people with harassment and talks to them in confidence."
    },
    {
     "term": "Harassment",
     "def": "Behaviour such as bullying, intimidation or sexual remarks that troubles someone."
    },
    {
     "term": "Duty to report",
     "def": "A rule that obliges you to pass something on even if the person who told you does not want that."
    },
    {
     "term": "Anonymous",
     "def": "Nobody can trace who said something."
    }
   ]
  },
  {
   "id": "perf.behaviour.blame",
   "gist": "Where a company punishes red, put up no names yet, start with one team and advise your own project lead.",
   "title": "Working in a blame culture",
   "pre": [
    {
     "q": "On your first day with a client every figure on the board is green. What do you do with that observation?",
     "options": [
      "You first watch how people react when something turns red",
      "You tell your project lead that the figures here are in order",
      "You ask the director whether the figures are filled in honestly",
      "You put up a board at once with the red figures per team"
     ],
     "answer": "You first watch how people react when something turns red",
     "why": "All green may mean things go well, but also fear. What happens at red says more than the board."
    }
   ],
   "parts": [
    {
     "id": "signs",
     "title": "Spot it in your first week",
     "teach": [
      "In a blame culture whoever reports red gets punishment or scorn. In your first week watch for: lots of green while something stumbles on the floor, talk after the meeting instead of in it, reasons that avoid names, and a boss who asks first who did it.",
      "One sign proves nothing; two together are worth noting. Edmondson (1996) looked at eight hospital units. Where leadership and relationships were better, more medication errors came to light. One explanation is that people there dared to say more. Spotting this is craft, not a measuring tool."
     ],
     "why": [
      "These signs are about what people dare, not about how good the work is. So you see them before the figures.",
      "Few red reports may therefore be silence. You may not assume they are good news."
     ],
     "simpler": [
      "Think of a class where nobody asks a question. That may mean everyone understands, or that nobody dares. You see which when someone gets it wrong.",
      "Think of a doctor who hears few complaints. Is it because everyone is healthy, or because patients no longer dare to come? The count alone does not say."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "wait",
     "title": "What not to put up yet",
     "teach": [
      "Do not put up a public board with names or teams in red yet. In a company that punishes red, that mainly teaches people how to avoid red on paper. A scoreboard can turn into public shaming.\n\nStart without names and first look with the team itself at which kinds of problem keep coming back. Who becomes visible on a screen is in the lesson Whose dashboard is it?"
     ],
     "why": [
      "A public name turns a problem into a verdict. Then hiding it is the safest choice."
     ],
     "simpler": [
      "Think of a family that writes each child’s mistakes on the fridge. Nobody owns up any more; they just make sure their name does not go there."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "team",
     "title": "One team, one leader",
     "teach": [
      "Craft: start with one team and a leader who says beforehand what happens at red. On the daily board you write the reason next to the missed day and say who helps. One missed day starts no search. If a reason comes back, it becomes an action with an owner.",
      "If a weekly or monthly figure crosses an agreed action line, do what was agreed. Otherwise check for a signal; with no chart with limits, or fewer than about ten points in it, it is too early to tell. If the level is not good enough, it belongs in an improvement project. See the lesson A performance board that steers. One serious case you always look into.\n\nAgree an end date too. And the leader calls nobody out in the group on a red day."
     ],
     "why": [
      "Someone who knows beforehand what happens at red dares to report sooner than someone who has to wait and see.",
      "Without those rules every deviation becomes an interrogation, and the silence starts again there."
     ],
     "simpler": [
      "Think of a new sport. You agree the rules with a small group first, before you let the whole club join in.",
      "Think of a set of scales. One heavier day says little. If you have been too heavy for months, you make a plan. And after a fall down the stairs you go to the doctor at once."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "middle",
     "title": "The leader in the middle",
     "model": {
      "id": "perf.behaviour.blame.middle",
      "after": 0
     },
     "teach": [
      "A team leader can only give the safety he gets himself. If he is told off from above at red, he can promise his team nothing. Ask him: “What happens to you if your team reports red?”\n\nSupport from above is not yours to arrange. First ask him whether you may pass this on, and say honestly that his boss may guess who said it. If you may, ask your project lead to raise it with the client, without the name. If not, pass on only what you saw yourself."
     ],
     "why": [
      "A promise that the team leader’s boss breaks reaches the team as a deception."
     ],
     "simpler": [
      "Think of a parent who says a broken window is no disaster while grandpa flies into a rage. The child no longer believes the parent."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "advice",
     "title": "Go, go smaller or not yet",
     "teach": [
      "Finish with advice to your own project lead: go, go smaller or not yet. Add two things you saw, as observations and not as judgements of people. You do not decide alone. How to help a manager react well to red is in the lesson “Coaching the leader in the review”.\n\nThe advice has three steps:\nWhat you saw, two things.\nYour choice: go, go smaller or not yet.\nPut it to your own project lead."
     ],
     "why": [
      "With observations your project lead can hold the talk with the client. A judgement about the boss makes that hard."
     ],
     "simpler": [
      "Think of checking ice on a ditch. You say what you saw, a crack and water on it, and suggest waiting. The owner decides."
     ],
     "pictures": [
      {
       "id": "perf.behaviour.blame.advice",
       "alt": "Flow in three steps: what you saw, your choice of go, go smaller or not yet, and put it to your own project lead."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. At a client the plant manager says to a shift leader in the weekly meeting: “Red again, Joris? What is it this time?” After that the shift leaders keep quiet until the meeting is over. On the line you hear that stoppages are not written down “because it only causes trouble”. Your project lead asks whether the performance board can go up on Monday, with figures per shift.",
      "ask": "Write your advice: go, go smaller or not yet, with two observations.",
      "reveal": "Go smaller. Observation one: the plant manager called out a shift leader in front of everyone over a red figure, after which the shift leaders went quiet. Observation two: on the line stoppages are not recorded because it causes trouble.\n\nPropose: one shift, with a leader who says beforehand what happens at red, no names on the board, an end date after six weeks. And ask your project lead to discuss with the plant manager how he reacts to red."
     },
     "ask": [
      "r4",
      "c3"
     ]
    }
   ],
   "said": "What you hear in projects: “Everything here is green, and it has to stay that way.”",
   "recall": [
    {
     "q": "Which observation from your first week points most strongly to a culture where red is punished?",
     "options": [
      "A team has three red days on the board this week",
      "The planner fills in the board in the mornings",
      "At red the talk turns straight to the person who did it",
      "Operators find some figures on the board awkward"
     ],
     "answer": "At red the talk turns straight to the person who did it",
     "why": "Looking for a culprit before the cause teaches people to keep quiet. Red days as such are a sign that things get reported."
    },
    {
     "q": "The client wants a board in the canteen on Monday with the red figures per team. You saw that red is punished there. What do you propose?",
     "options": [
      "Put up the board, with the red figures of last week",
      "No team names yet; first look at the problems with the team",
      "Put up the board and ask the team leaders to be gentler",
      "Stop measuring altogether until the culture is better"
     ],
     "answer": "No team names yet; first look at the problems with the team",
     "why": "That way you can measure without anyone being put on show. You do not need to stop measuring."
    },
    {
     "q": "A team leader puts up a board on which his crew marks every day whether the goal was met. A missed day is red. What had he best agree for such a day?",
     "options": [
      "Find out thoroughly at once why the goal was missed",
      "Have the shift explain the red day to the whole department",
      "Discuss the red days that the plant manager notices himself",
      "Note the reason, arrange help, and act if it comes back"
     ],
     "answer": "Note the reason, arrange help, and act if it comes back",
     "why": "That makes a red day ordinary news. One missed day starts no search; if the same reason comes back, there is an action with an owner."
    },
    {
     "q": "A team leader says: “I’m happy to be open about red, but then my boss tears into me.” What do you do?",
     "options": [
      "Say he should simply promise his team that nothing will happen",
      "Go to his boss yourself and explain what his reaction does",
      "Ask him if you may tell your project lead, without his name",
      "Advise the team leader to soften the red figures for his boss"
     ],
     "answer": "Ask him if you may tell your project lead, without his name",
     "why": "He told you, so you ask him first. After that your project lead can talk to the client about it. A promise to the team that his boss breaks makes things worse."
    },
    {
     "q": "Your client wants a performance board. After a week you see that people keep quiet about red figures. What advice do you give your own project lead?",
     "options": [
      "Go smaller or not yet, with two things you saw yourself",
      "Go ahead, as measuring will move the culture by itself",
      "Not yet, because the plant manager is too hard on people",
      "Go ahead, provided the team leaders promise not to shout"
     ],
     "answer": "Go smaller or not yet, with two things you saw yourself",
     "why": "Your project lead can discuss an observation. A judgement about a person shuts the talk."
    }
   ],
   "practice": [
    {
     "q": "Which observations belong to a blame culture? Choose all that apply.",
     "kind": "all",
     "options": [
      "People talk about problems after the meeting, not in it",
      "A shift reports a missed day with its reason on the daily board",
      "Reasons are worded so that nobody can be named",
      "The team leader asks at red who can help",
      "At red the boss asks first who did it"
     ],
     "answers": [
      "People talk about problems after the meeting, not in it",
      "Reasons are worded so that nobody can be named",
      "At red the boss asks first who did it"
     ],
     "why": "Reporting a reason and asking for help are signs that reporting feels safe."
    },
    {
     "q": "A crew keeps track per day and per week of whether the goals were met. Match each case to what you do.",
     "kind": "match",
     "pairs": [
      [
       "A weekly figure that has been too low for months",
       "Propose an improvement project"
      ],
      [
       "Missed days have the same reason again and again",
       "Turn it into an action with an owner"
      ],
      [
       "A serious safety incident",
       "Look into this one case at once"
      ],
      [
       "One week is red, with no agreed limit crossed and nothing unusual to see",
       "Note it and seek no cause yet"
      ]
     ],
     "why": "A low level asks for a project, repetition for an action, a serious case for investigation, and ordinary variation only for a note. Never blame."
    },
    {
     "kind": "best",
     "q": "You sit in the weekly meeting at the client. A team leader tells you his boss tells him off for red figures. You ask whether your project lead may discuss that with the client. He says: “Rather not, then my boss will know it came from me.” What is the best next step?",
     "options": [
      "Pass it on anyway, as it won’t work without support from above",
      "Let it rest and simply carry on with your work",
      "Ask him to go and discuss it with his boss himself then",
      "Pass on only what you saw yourself in the weekly meeting"
     ],
     "answer": "Pass on only what you saw yourself in the weekly meeting",
     "close": "Ask him to go and discuss it with his boss himself then",
     "why": "What you saw yourself your project lead may know; his story stays with you. Passing it on anyway breaks his trust. Talking to his boss himself is possible, but then he runs the risk."
    },
    {
     "q": "A client wants a board with red and green figures. You have to advise whether that can happen now. Put the steps in the right order.",
     "kind": "order",
     "items": [
      "Watch for a week what happens when something is missed",
      "Based on that, choose: go, go smaller or not yet",
      "Put that choice to your project lead"
     ],
     "why": "Observe first, then choose, then put it to whoever decides with you."
    }
   ],
   "situation": {
    "scene": "On Monday the plant manager told off a shift leader over a red figure in front of everyone. Only after the meeting, in the corridor, did the shift leaders bring up the real problems. Your project lead asks whether you should still put up the performance board.",
    "ask": "What do you say to your project lead?",
    "model": "I’d go smaller. I saw two things: the plant manager called a shift leader to account in front of everyone, and the real problems only came up in the corridor. My proposal: one shift, no names, with a leader who says beforehand what happens at red. Could you discuss the reaction to red with the plant manager?",
    "rubric": [
     "Names two observations, no judgement of people",
     "Proposes a smaller start without names",
     "Puts it forward instead of deciding alone"
    ],
    "pushback": {
     "lines": [
      "The client has already ordered the board and is paying us for it.",
      "You’re too careful. Red is just red."
     ],
     "model": "I get that, and the board can go up. I propose we fill it without names and for one shift first. If after six weeks we see people report honestly, we widen it. Otherwise we’ll have a board full of green that helps nobody. Would you discuss that with the plant manager?",
     "rubric": [
      "Takes the client into account without denying the risk",
      "Explains why apparent green helps nobody",
      "Leaves the decision with the project lead"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you see that red is punished and what you then propose to your project lead.",
   "terms": [
    {
     "term": "Blame culture",
     "def": "A workplace where whoever reports bad news expects punishment or scorn."
    },
    {
     "term": "Client",
     "def": "The company you do an assignment for, or the person there who gave it and decides about it."
    },
    {
     "term": "Daily board",
     "def": "A board with the day’s figures that the team discusses together."
    },
    {
     "term": "Signal",
     "def": "A change in a number that is more than normal variation."
    }
   ]
  }
 ]
};
