export default {
 "lessons": [
  {
   "id": "perf.variation.normal",
   "gist": "A number moves every week, even when nobody changes anything; put the weeks in a line before you talk about the last one.",
   "title": "Every number moves",
   "pre": [
    {
     "q": "A team changes nothing about how it works for three weeks. What do you expect from the number of complaints per week?",
     "options": [
      "It slowly falls, because the team gets more experience",
      "It stays the same, since the work has stayed the same",
      "It goes up and down, even though nobody does anything",
      "It starts to change once a new customer comes on board"
     ],
     "answer": "It goes up and down, even though nobody does anything",
     "why": "The same work still gives different results: one week one more customer rings, another week fewer. A number hardly ever stands still."
    }
   ],
   "parts": [
    {
     "id": "move",
     "title": "Different every week",
     "teach": [
      "A weekly number is hardly ever the same two weeks running. Someone is off sick, a delivery arrives late, a job turns out harder. Nobody changed how they work, and yet the number is different."
     ],
     "why": [
      "Once you know this, a difference stops being a shock. You first ask whether it is more than this number usually does."
     ],
     "simpler": [
      "Think of your trip to work. You take the same road every day, and still one day is quicker than the next. Nothing needs to be going on."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "words",
     "title": "Noise and signal",
     "model": {
      "id": "perf.variation.normal.words",
      "after": 0
     },
     "teach": [
      "The ordinary ups and downs of a number are called noise. They come from many small things that are always there.\n\nA signal is a change bigger or different from that ordinary noise. Something happened, and it is worth going to look."
     ],
     "why": [
      "With two words you can say what you see. Noise needs no story each week; a signal needs someone to go and look in the work."
     ],
     "simpler": [
      "Think of radio hiss. The hiss is always there. Only when you hear a voice through it is there something to listen to."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "row",
     "title": "The line first, then this week",
     "teach": [
      "Put the weeks in a line, in time order, before you say anything about the last one. The line shows which values are ordinary for this number. One figure, or two side by side, does not show that."
     ],
     "why": [
      "Without the line, every difference from last week looks as big as any other. With it you see whether such a gap happens often."
     ],
     "simpler": [
      "Think of a child’s height. One measurement says little. With a few years of marks on the doorframe you can see whether the child is really shooting up now."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "example",
     "title": "An example: on-time delivery",
     "teach": [
      "Read the chart like this: time runs from left to right, and each point is one week. The on-time delivery percentage, the share of orders that arrived on the promised day, goes up the side. The axis starts at 70, not at zero. The ring points at this week."
     ],
     "why": [
      "At the top you see what a review often sees: one number. Below you see the same week with everything that came before it."
     ],
     "simpler": [
      "Both pictures show the same week. Above it has no history, below it has twenty weeks beside it. Only below can you tell whether this week’s figure is unusual."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. The plant manager says: “86 last week, 83 this week. What went wrong?” You put twenty weeks in a line. On-time delivery lies between 82 and 88 percent. In four earlier weeks it was 83 or lower. So 83 is nothing new for this plant. You can honestly say: I see nothing unusual yet."
     },
     "pictures": [
      {
       "id": "perf.variation.normal.row",
       "alt": "Above, week 20 alone at 83 percent; below, the same week as the last of twenty weeks that lie between 82 and 88."
      }
     ],
     "ask": [
      "r4",
      "c1"
     ]
    }
   ],
   "said": "What you hear at a client: “Down three percent. Who is going to explain that to me?”",
   "recall": [
    {
     "q": "A warehouse has worked the same way for half a year. Wrongly picked orders were 9 last week and 12 this week. What can you say?",
     "options": [
      "Such a gap can be ordinary noise; look at more weeks first",
      "Something has changed, since the count went up by a third",
      "Nothing has changed, since the way of working is the same",
      "The team is picking orders less carefully and needs a word"
     ],
     "answer": "Such a gap can be ordinary noise; look at more weeks first",
     "why": "Two figures do not tell you how much this number normally moves. An unchanged way of working does not rule out that something else happened, so look at the weeks in order."
    },
    {
     "kind": "all",
     "q": "Which of these statements are about noise? Choose all the correct answers.",
     "options": [
      "A week slightly lower, as happened before in recent months",
      "Lead time has been twice as long for good since the move",
      "A few complaints more or fewer than last week, as usual",
      "Since the new supplier, many more parts have been coming in late"
     ],
     "answers": [
      "A week slightly lower, as happened before in recent months",
      "A few complaints more or fewer than last week, as usual"
     ],
     "why": "Noise is the ordinary up and down. A lasting jump after an event, such as a move or a new supplier, is something else and calls for a look."
    },
    {
     "kind": "order",
     "q": "A manager rings to say that last week’s number was bad. You want to check whether that is unusual. Put your steps in the right order.",
     "items": [
      "Ask for the weekly values of the last few months",
      "Put those values in a chart, in time order",
      "In that chart, compare the last week with the weeks before",
      "Tell the manager whether you see anything unusual"
     ],
     "why": "Without the values there is no chart, and without a chart there is nothing to compare. Only after comparing do you have something to say."
    },
    {
     "q": "A manager compares this week’s number with last week’s and gets a fright. Why does that comparison say too little by itself?",
     "options": [
      "Because the number can then no longer be compared with the target",
      "Because last week is usually measured worse than this week",
      "Because a manager does not find such small gaps important",
      "Because two figures do not show how much the number normally moves"
     ],
     "answer": "Because two figures do not show how much the number normally moves",
     "why": "A gap between two weeks only means something next to the gaps you saw before."
    },
    {
     "q": "Over the last twenty weeks a number lay between 40 and 55. This week it is 42, last week 52. What do you say?",
     "options": [
      "Ten points lower is a lot, so something surely went wrong",
      "Ten points lower, but 42 still fits what this number does",
      "The target counts, so the twenty weeks do not matter",
      "Lower than last week, so the team must explain it"
     ],
     "answer": "Ten points lower, but 42 still fits what this number does",
     "why": "The earlier weeks show that values around 42 happen. A big gap with last week is then not yet a sign that something has changed."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "You are looking at a number that is measured every week. Match each word with what it means.",
     "pairs": [
      [
       "Noise",
       "The ordinary ups and downs of a number"
      ],
      [
       "Signal",
       "A change that does not fit the ordinary ups and downs"
      ],
      [
       "The line",
       "The weekly values in time order"
      ]
     ],
     "why": "Noise is always there and asks for nothing. A signal means you go and see what happened. You need the line of weeks to tell which of the two you have."
    },
    {
     "kind": "best",
     "q": "A team leader asks: “83 this week, 86 last week. Do I need to act?” What is the best first answer?",
     "options": [
      "“Let me first put a few months in a line.”",
      "“Yes, three points down is too much to leave.”",
      "“No, a few percent is just chance.”",
      "“That depends on who was working that week.”"
     ],
     "answer": "“Let me first put a few months in a line.”",
     "close": "“No, a few percent is just chance.”",
     "why": "Without the months before you do not know whether this is ordinary. A yes or no from two figures is a guess, and looking for a name skips the question."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At the Monday review the plant manager says: “86 percent on time last week, 83 now. I want to hear today what is wrong.” You have the twenty weeks with you: they lie between 82 and 88.",
    "ask": "What do you say?",
    "model": "I understand the worry. Look at these twenty weeks for a moment: they lie between 82 and 88. In four earlier weeks we were at 83 or lower. I see nothing unusual yet. I suggest we keep tracking the weeks, and I will go and look straight away if it drops below that range.",
    "rubric": [
     "Shows the line instead of two figures",
     "Says in plain words that nothing unusual shows",
     "Agrees what happens if that changes"
    ],
    "pushback": {
     "lines": [
      "Are you saying three percent does not matter?",
      "I have to tell senior management what we are doing about it."
     ],
     "model": "It matters if it is a change, and I do not see one now. If you want it higher than it usually is, that means improving the whole process, not fixing this week. You can tell senior management: we looked, and this is within what we are used to.",
     "rubric": [
      "Takes the worry about senior management seriously",
      "Separates this week from the level that must improve",
      "Gives a sentence the manager can use"
     ]
    }
   },
   "sayIt": "Explain in 30 seconds why you put the weeks in a line before you talk about the last one.",
   "terms": [
    {
     "term": "Noise",
     "def": "The ordinary ups and downs of a number, from small things that are always there."
    },
    {
     "term": "Signal",
     "def": "A change bigger or different from ordinary noise."
    },
    {
     "term": "On-time delivery",
     "def": "The share of orders that arrived on the promised day."
    }
   ]
  },
  {
   "id": "perf.variation.readchart",
   "gist": "Read a chart with limits for two things: a point outside the limits, or eight weeks in a row on one side.",
   "title": "Reading a chart with limits",
   "pre": [
    {
     "q": "You want to show in a chart how far a weekly number normally goes up and down. Where do you get those limits from?",
     "options": [
      "From the target set for this number this year",
      "From the least the customer expects of us",
      "From the weeks this number has already had",
      "From the best weeks of the last twelve months"
     ],
     "answer": "From the weeks this number has already had",
     "why": "The limits come from the number’s own weeks, good and bad. They say what it usually does, not what anyone wants."
    }
   ],
   "parts": [
    {
     "id": "lines",
     "title": "The line and the two limits",
     "teach": [
      "Read the chart like this. The long dashed line is the average of the first twelve weeks, about 85. The two dotted lines are the upper limit, about 93, and the lower limit, about 77. Between the limits lies ordinary noise. Each point is a week of on-time delivery; the axis starts at 70, not at zero.",
      "The limits come from the first twelve weeks. That shows how the number normally moves, and later weeks are held against it. Twelve weeks is few, so these are provisional limits. About twenty, if they exist, is better."
     ],
     "why": [
      "Once you know where the lines come from, you know they are neither a target nor a wish.",
      "Provisional means: good enough to start with, and to be worked out again once there are more weeks."
     ],
     "simpler": [
      "Think of the crash barriers on a road. The car weaves a little, and that is normal. Only when it touches a barrier is something going on.",
      "Think of new bathroom scales. After a few weighings you know roughly how they wobble, but after many more you know it for sure."
     ],
     "pictures": [
      {
       "id": "perf.variation.readchart.noise",
       "alt": "Twenty weeks of on-time delivery with the average at 85 and limits at 93 and 77. All points lie between the limits."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "rules",
     "title": "Two rules for a signal",
     "model": {
      "id": "perf.variation.readchart.rules",
      "after": 1
     },
     "teach": [
      "Rule one: a point outside the limits is a signal. Below, in the top chart, week 17 lies under the lower limit, with a ring and the words “outside the limits”. Something probably happened that week that is not part of normal work.",
      "Rule two: a long run, eight weeks on one side of the average, is a signal too, even within the limits. In the bottom chart weeks 13 to 20 sit above it: the bracket “eight above the average”. Some plants use seven or nine; follow the plant’s rule.\n\nA run chart is a different chart: it has no limits, and its middle line is the median, the middle value. There a run often counts from six. See “Seeing the data: check sheet, Pareto and run chart”."
     ],
     "why": [
      "A stable process rarely goes outside the limits. When it does, something special is probably behind it.",
      "Eight weeks landing on one side by chance is unlikely. Knowing the client’s rule saves an argument over the same chart."
     ],
     "simpler": [
      "Think of your journey time: it is usually between twenty and thirty minutes. If one day takes an hour, something surely happened, such as a crash on the road.",
      "Think of a coin landing heads eight times in a row. Each head is ordinary, but eight in a row makes you take a good look at the coin."
     ],
     "pictures": [
      {
       "id": "perf.variation.readchart.signals",
       "alt": "Two charts with the same lines: in the top one week 17 lies below the lower limit, in the bottom one weeks 13 to 20 lie above the average."
      }
     ],
     "ask": [
      "r1",
      "r2",
      "c0"
     ]
    },
    {
     "id": "request",
     "title": "How to ask for the chart",
     "teach": [
      "Most clients have no such chart. A quality engineer or data analyst can make it. Ask for an XmR chart, also called an I-MR chart: the weekly values in order, at least about twenty if they exist, with limits from the moving range (the difference from one week to the next). Also ask which weeks the limits come from."
     ],
     "why": [
      "Ask precisely and you get a chart you can work with. You do not have to calculate the limits yourself."
     ],
     "simpler": [
      "Think of a photo for an insurance claim. You do not just say “take a picture”; you also say from which side, when and how many. Then you get something useful."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. You email the analyst: “Can you make an XmR chart of on-time delivery: the last twenty weeks in order, with limits from the moving range? Please say which weeks the limits come from. If there are fewer weeks, note that they are provisional.”"
     },
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "sentence",
     "title": "Say it in one sentence",
     "teach": [
      "End with one sentence anyone can follow. No signal: “On-time delivery moves as usual, I see no signal.” A signal: “Week 17 is below the lower limit, that is a signal.” Or: “Eight weeks sit above the average, something has shifted.” Say whether the limits are provisional."
     ],
     "why": [
      "A manager remembers one sentence, not a chart with a lecture. The sentence says what you saw, so anyone can check it."
     ],
     "simpler": [
      "Think of the weather forecast. The presenter does not read out figures but says: dry tomorrow, showers possible on Thursday. Your sentence can be that short."
     ],
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear at a client: “Is that red bad, or is it just one of those weeks?”",
   "recall": [
    {
     "q": "A chart of a plant’s on-time delivery has calculated limits at 77 and 93 percent. This week is at 79. The weeks before were sometimes above and sometimes below the average. What do you read: is there a signal, a real change?",
     "options": [
      "Nothing, because limits need a full year before you can trust them",
      "A signal, because 79 is below this plant’s average",
      "A signal, because 79 is the lowest week in a long time",
      "No signal: 79 is within the limits and there is no long run"
     ],
     "answer": "No signal: 79 is within the limits and there is no long run",
     "why": "There is a signal with a point outside the limits, or with eight weeks in a row on one side of the average. Being below average or low is neither."
    },
    {
     "q": "A chart of a weekly number has limits at 77 and 93. In week 9 it is at 74, the weeks before and after lie around 85. Is week 9 noise, the ordinary ups and downs, or a signal that something happened?",
     "options": [
      "Noise: one low week can happen to any process",
      "A signal: the point lies outside the limits",
      "Noise: the weeks before and after are normal",
      "Unclear: you wait for eight low weeks"
     ],
     "answer": "A signal: the point lies outside the limits",
     "why": "A point outside the limits is a signal by itself, even if the weeks around it are ordinary. Eight weeks in a row on one side is a separate rule: you do not wait for that."
    },
    {
     "q": "Lead time, the time from order to delivery, has been below the average for eight weeks in a row, but within the limits on the chart. The plant also watches for runs of eight weeks on one side. What do you read?",
     "options": [
      "A mistake: the limits must be made wider",
      "No signal: not one point is outside the limits",
      "No signal: a shorter lead time is good news",
      "A signal: something has probably shifted"
     ],
     "answer": "A signal: something has probably shifted",
     "why": "Eight weeks in a row on one side of the average is a signal, even inside the limits and even in the good direction. Something is probably different from before."
    },
    {
     "kind": "all",
     "q": "You want to know whether on-time delivery has changed and ask an analyst for a chart with limits: lines that the number usually stays between. What do you ask for with it? Choose all the correct answers.",
     "options": [
      "The weekly values in time order",
      "The weeks the limits were worked out from",
      "The best three weeks at the top",
      "Limits worked out from the changes week to week",
      "The target for this number as the upper limit"
     ],
     "answers": [
      "The weekly values in time order",
      "The weeks the limits were worked out from",
      "Limits worked out from the changes week to week"
     ],
     "why": "The weeks in time order, the period behind the limits and limits from the week-to-week changes belong. Sorting throws away time. A target says what you want, not how the number moves."
    },
    {
     "kind": "best",
     "q": "A team leader asks what you see in the chart of their weekly number, with limits from their own weeks. No week is outside them, and there are never eight in a row on one side of the average. What is the best sentence?",
     "options": [
      "“The number is good, as nothing crosses the lines.”",
      "“The number looks fairly stable, but I would keep watching.”",
      "“This is the ordinary up and down, I see no change.”",
      "“You can say something after a year of weeks, not before.”"
     ],
     "answer": "“This is the ordinary up and down, I see no change.”",
     "close": "“The number looks fairly stable, but I would keep watching.”",
     "why": "The sentence says what you saw and what it means: no sign of change. “Stable” does not yet say it is good enough. Watching helps only if you say what you are watching for."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "You look at a weekly number in a chart with limits. A signal is a sign that something has really changed. Match what you see with what it means.",
     "pairs": [
      [
       "Long dashed line",
       "The average"
      ],
      [
       "Dotted lines",
       "The upper and lower limits"
      ],
      [
       "One point below the lower dotted line",
       "A signal, even if it is just one week"
      ],
      [
       "Eight points in a row on one side",
       "A signal, even between the limits"
      ]
     ],
     "why": "The middle line is the average and the dotted lines are the limits. A point outside and a run of eight are the two signals. What a ring points at is in the legend of each chart."
    },
    {
     "kind": "order",
     "q": "A client wants to know whether a number has really changed, but there is no chart yet. Put your steps in order.",
     "items": [
      "Ask the analyst for a chart with limits",
      "Look in the chart for a point outside the limits or a long run",
      "Tell the client in one sentence what you see there"
     ],
     "why": "The chart has to exist first. Only then can you look for a point outside the limits or eight weeks in a row on one side, and only then do you say something."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A team leader shows you on-time delivery: 79 percent this week, 86 last week. There is no chart with limits, only an Excel list of twenty weeks. An analyst sits on the same floor.",
    "ask": "What do you say, and what do you arrange?",
    "model": "Two weeks cannot tell me whether this is unusual. Could the analyst put these twenty weeks in order with limits from the moving range, and say which weeks those come from? Then we check whether 79 is outside the limits or part of a long run, and I will tell you in one sentence.",
    "rubric": [
     "Says that two weeks are not enough",
     "Asks the analyst for values, limits and period",
     "Promises to read it with the two rules"
    ],
    "pushback": {
     "lines": [
      "I have no time for statistics, just tell me if it is bad.",
      "Can’t you work those limits out yourself?"
     ],
     "model": "I understand you want an answer now, but a guess does not help you. The analyst can do it this week, because the data is already there. I do not do the sums myself: I read the chart and tell you what it means, and if it shows a signal, we go and look together.",
     "rubric": [
      "Acknowledges the time pressure",
      "Sticks to the chart without guessing",
      "Names who makes it and what happens next"
     ]
    }
   },
   "sayIt": "Explain in 45 seconds how you read a chart with limits, with the two rules.",
   "terms": [
    {
     "term": "Average",
     "def": "The middle line of the chart: the values added up and divided by how many there are."
    },
    {
     "term": "Limits",
     "def": "The upper and lower limits: ordinary noise of this number lies between them."
    },
    {
     "term": "Provisional limits",
     "def": "Limits from few weeks, to be worked out again later with more weeks."
    },
    {
     "term": "Long run",
     "def": "Enough weeks in a row on the same side of the middle line to be a signal."
    }
   ]
  },
  {
   "id": "perf.variation.signals",
   "gist": "In the review, ask not “why was this week red?” but “is there a signal?”, and follow the rule for red.",
   "title": "Signals and noise in the review",
   "pre": [
    {
     "q": "A weekly KPI went from 86% to 83%. What do you need to know before calling it a real change?",
     "options": [
      "Who was in charge of the team in the week of the drop",
      "What the annual target is for this KPI",
      "What the number was in the same week last year",
      "How much the number normally moves each week"
     ],
     "answer": "How much the number normally moves each week",
     "why": "If the number goes up and down about five points every week, three points off is quite normal. If it hardly ever moves, something has probably happened. The annual goal only tells you whether you are satisfied, not whether something changed."
    }
   ],
   "parts": [
    {
     "id": "two",
     "title": "Two questions, four decisions",
     "teach": [
      "A red-green board compares one point with a target. That mixes two questions: is it good enough (the target), and has anything changed (a signal)? Donald Wheeler’s Understanding Variation (1993) brings the control chart from the shop floor to management numbers, as a process behaviour chart. Reading one is in the lesson “Reading a chart with limits”.",
      "Together the two questions give four outcomes. No signal and good enough: note it, no action. No signal, not good enough: improvement project. A signal, good enough: find the cause, keep or fix it. If things got better, keep what helped; if they got worse, fix what went wrong. A signal, not good enough: find the cause and improvement project. With every signal, check the count first."
     ],
     "why": [
      "The answers to the two questions can differ: a week can be red and still nothing special.",
      "A set decision for each outcome stops the review from starting over at every red."
     ],
     "simpler": [
      "Think of your blood pressure. Whether it is too high is a different question from whether it is suddenly different from last month. Both count, but they need different answers.",
      "Two yes-or-no questions give four boxes. Each box already says what you do, so nobody has to invent it on the spot."
     ],
     "pictures": [
      {
       "id": "perf.variation.signals.four",
       "alt": "Grid of signal or no signal against good enough or not, with the decision in each box."
      }
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "limits",
     "title": "Where the limits come from",
     "model": {
      "id": "perf.variation.signals.limits",
      "after": 1
     },
     "teach": [
      "The analyst makes the chart, as an XmR chart: X for the values, mR for the moving range (the difference between a value and the one before). The natural process limits are the average plus and minus 2.66 times the average moving range. That factor is fixed. See also “Where control limits come from”.",
      "The limits say what this process does by itself, not what the customer wants. Signals: a point outside them, or eight in a row on one side (some plants use seven or nine). A jump above the upper range limit (3.268 times the average moving range) counts too."
     ],
     "why": [
      "You need not make the chart yourself, but you should recognise what the analyst did and be able to ask about it.",
      "Once you know what the limits say, you spot at once when someone mistakes them for a target."
     ],
     "simpler": [
      "Think of your weight going up and down day to day. The limits show how far it goes on its own. Only beyond that is there something.",
      "A limit is what the process does. A target is what someone would like. The two can be far apart."
     ],
     "ask": [
      "r0",
      "r2",
      "r3"
     ]
    },
    {
     "id": "redday",
     "title": "The rule for red: right away",
     "teach": [
      "This is how you handle a red number. One serious case, such as a safety incident, is always looked into, red or not. If someone could get hurt now, go straight to the supervisor on the floor.\n\nDuring the shift and at the daily board: write the reason next to the missed hour or day, while people still know it and someone can still help.",
      "One missed day does not start a search for causes. A reason that keeps coming back becomes an action with an owner. If a weekly or monthly KPI has an agreed action line and the line is crossed, do what was agreed."
     ],
     "why": [
      "Today people still know why the hour was missed. Next week it is guesswork.",
      "The daily board stays short, and only a returning reason gets real attention."
     ],
     "simpler": [
      "Think of a drawer that sticks. Once is worth a note. If it sticks every day, someone arranges a new drawer. A missed hour works the same way.",
      null
     ],
     "ask": [
      "r5"
     ]
    },
    {
     "id": "redweek",
     "title": "The rule for red: weekly numbers",
     "model": {
      "id": "perf.variation.signals.redweek",
      "after": 1
     },
     "teach": [
      "For any other weekly or monthly KPI, and when the line is not crossed: first ask whether there is a signal. Signal: check the count first, then look for the cause in the work. No signal: the note reads “within normal variation, no action this week” (or: this month). No chart with limits yet, or fewer than about ten points (weeks, or months for a monthly KPI): the note reads “too early to tell”, with the name of who arranges the chart and the date you look again.",
      "If the level is not good enough, with or without a signal, it goes to an improvement project. The level is the average over the weeks or months, not this one figure. So every red still has an action or a note. For checking the count, see the lesson “Two systems, two numbers”."
     ],
     "why": [
      "Each outcome has its own next step, so nobody has to make something up on the spot to look busy.",
      "That way a red number does not quietly vanish, even when nothing is done about it this week."
     ],
     "simpler": [
      "When a light comes on in your car, you write down what you are doing about it, even if that is “nothing, this is normal”.",
      null
     ],
     "ask": [
      "r6",
      "c0",
      "c1"
     ]
    },
    {
     "id": "target",
     "title": "The target next to the limits",
     "teach": [
      "Put the target next to the limits. If the target lies inside them, you meet and miss it by chance. If the process is stable but not good enough, the system has to change: an improvement project, not a meeting action. That chance also features in the lesson “Targets and variation: Deming’s challenge”."
     ],
     "why": [
      "A red week against a target in the middle of the noise says nothing about that week."
     ],
     "simpler": [
      "A target is a line someone drew. The limits show what the process can do. If the line sits in the middle of what the process does, red is often plain bad luck."
     ],
     "pictures": [
      {
       "id": "perf.variation.signals.ten",
       "alt": "Ten weeks of on-time delivery with average and target at 85 and limits at 96 and 74."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. Ten weeks of on-time delivery: 86, 82, 88, 84, 85, 90, 83, 87, 84, 81. The analyst works out: average 85, limits about 74 and 96. Ten weeks is few, so the limits are provisional. In the chart the axis runs from 70 to 100, and the dotted lines are the lower limit and the upper limit. The target is also 85: the long dashed line is average and target. This week, 81, is red. The plant manager asks the planner to explain it on Thursday.",
      "ask": "What do you say before Thursday?",
      "reveal": "81 is well within the limits and there is no long run: no signal, so explaining this week means explaining noise. A target equal to the average makes about half the weeks red by chance. If an average of 85 is not good enough, that belongs in an improvement project."
     },
     "ask": [
      "r1"
     ]
    },
    {
     "id": "redraw",
     "title": "When to redraw the limits",
     "model": {
      "id": "perf.variation.signals.redraw",
      "after": 0
     },
     "teach": [
      "Have the limits worked out again only after a real, explainable change, such as a new way of working that lasts. Not every week, and not to make red disappear. What goes wrong: limits from too few points, limits mistaken for targets or for the customer’s specification."
     ],
     "why": [
      "Limits that keep moving along make every change invisible."
     ],
     "simpler": [
      "If you reset the scales after every weighing, they always read nicely at zero and you will never know again whether you have really put on weight."
     ],
     "ask": [
      "r7"
     ]
    }
   ],
   "said": "What you hear in projects: “Before anyone explains this week, is it a signal or just a normal week for this process?”",
   "recall": [
    {
     "q": "Two plants average 85 percent on time. Plant A goes up and down about 2 points a week, plant B about 6. For each plant, limits have been calculated from its own weeks. This week both are at 78. At which plant does that point to a real change?",
     "options": [
      "At B, because its number goes up and down the most",
      "At A, because its limits lie closer to the 85",
      "At both, because 78 is just as far below the average",
      "At neither, because one week does not make a run"
     ],
     "answer": "At A, because its limits lie closer to the 85",
     "why": "Small jumps from week to week give narrow limits, so at A 78 falls outside them: a signal. At B the limits are wider and such a week is part of the ordinary up and down."
    },
    {
     "q": "A weekly figure has moved around 82% for half a year, without strange outliers. The target is 90%. The team faithfully discusses the bad weeks, but keeps finding a different cause. What brings the target closer?",
     "options": [
      "Look into the bad weeks more thoroughly, with more time",
      "Raise the target in steps: first 84%, then 87%",
      "Set up the work itself differently, for good and bad weeks",
      "Compare the bad weeks with the best weeks of the year"
     ],
     "answer": "Set up the work itself differently, for good and bad weeks",
     "why": "Without outliers a bad week is simply chance, and there you will not find a cause. This work delivers about 82%, so the work must change. Looking into a bad week is good when the figure falls outside its normal limits. Another target does not change the work."
    },
    {
     "q": "A weekly figure averages 85 and normally moves between 74 and 96. From week to week it differs by 13 points at most. The target is 90. Which pattern tells you that something has really changed?",
     "options": [
      "One week at 76, the lowest of the year",
      "Three weeks in a row below the target of 90",
      "Nine weeks in a row between 86 and 89",
      "A drop from 90 to 80 in one week"
     ],
     "answer": "Nine weeks in a row between 86 and 89",
     "why": "Without a change a week falls above 85 as easily as below it. Nine times on the same side is then very unlikely. The drop of ten points is alarming, but falls within the ordinary variation, just like 76. The target says what you want, not what has changed."
    },
    {
     "q": "With a team’s weekly numbers you work out between which limits the number normally moves up and down. What do you know then?",
     "hint": "Think of the difference between what a process does and what you want from it.",
     "options": [
      "What to expect if the work stays as it is",
      "What the customer still finds good enough",
      "What management agreed with this team",
      "What the company’s best team can achieve"
     ],
     "answer": "What to expect if the work stays as it is",
     "why": "You use only what the team really achieved, so the limits show what the work produces now. What the customer or management wants is not in those numbers. If the target lies outside the limits, something about the work has to change."
    },
    {
     "q": "A manager says: “This week was red, so something has changed.” What is wrong with that reasoning?",
     "options": [
      "Red says the target was missed, not that the work is different",
      "Red says nothing, as a target does not belong on a board",
      "Red means the week fell outside the limits",
      "Red matters once it lasts two weeks in a row"
     ],
     "answer": "Red says the target was missed, not that the work is different",
     "why": "Good enough and changed are two different questions. For change you look at the limits, and at many weeks in a row on one side of the average."
    },
    {
     "q": "Your crew notes on a daily board, hour by hour, whether the target was met. This hour is red: the line missed it, because a pallet came late. What do you do?",
     "options": [
      "Start an improvement project at once with an owner and end date",
      "Note the reason while people know it, without hunting for causes",
      "Note nothing, since one hour is not worth discussing",
      "Wait for the weekly review and then ask for an analysis"
     ],
     "answer": "Note the reason while people know it, without hunting for causes",
     "why": "Writing down the reason takes a minute, and now people still know it and someone can help. One missed hour starts no hunt for causes. A reason that keeps coming back becomes an action with an owner."
    },
    {
     "q": "A monthly number is red: the target was missed. There are only six months of values and no chart with limits yet, which would show how far the number usually goes up and down. What do you note?",
     "options": [
      "“Too early to tell”, with who makes the chart and when you look",
      "“Within normal variation”, since six months is enough",
      "“Something changed”, as it is red and nobody knows why",
      "“Action: the team pays more attention until next month”"
     ],
     "answer": "“Too early to tell”, with who makes the chart and when you look",
     "why": "Six months is only six points, and without limits you cannot say whether this is ordinary up and down or a change. With a name and a date the question does not just sit."
    },
    {
     "q": "Halfway through the year a team changes its way of working for good, and since then the weekly numbers are higher. The limits on the chart, which show what is ordinary, still come from before. What do you do with them?",
     "options": [
      "Widen them so the new weeks fall inside",
      "Recompute them weekly to keep them current",
      "Leave them, since limits ought to stay fixed",
      "Rework them from the weeks since that change"
     ],
     "answer": "Rework them from the weeks since that change",
     "why": "A lasting, explained change gives a new normal, and that needs new limits. Recomputing every week or widening them hides that something is changing."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "A weekly number is red: the target was missed. There is a chart with limits, and no fixed action has been agreed. Put the steps in order.",
     "items": [
      "See in the chart whether anything unusual is going on",
      "If so, check that the number was counted right",
      "If the count is right, look in the work for what went differently"
     ],
     "why": "First find out whether there is something special (a signal), then whether the number is right, and only then the cause. That way you do not chase ordinary ups and downs or a counting mistake."
    },
    {
     "kind": "match",
     "q": "Not every case in the meeting asks for the same approach. Match each case with what you do.",
     "pairs": [
      [
       "A safety incident, number not red",
       "Always look into it"
      ],
      [
       "The number drops below the value at which an action was agreed",
       "Do what was agreed"
      ],
      [
       "A red week that fits the ordinary ups and downs, average good enough",
       "Note it, no action"
      ],
      [
       "The average has not been good enough for months",
       "Send it to an improvement project"
      ]
     ],
     "why": "A serious case gets looked into, an agreement is kept, ordinary ups and downs are just noted, and a level that has long been too low needs a project."
    }
   ],
   "situation": {
    "scene": "At the monthly review of a packaging plant, the plant manager asks each department head to explain every red week of the past month. Most of the 90 minutes goes on explanations. You have XmR charts of the five main numbers: four show no signal, and scrap on line 2 has been above the upper limit since week 14.",
    "ask": "What do you propose to the plant manager?",
    "model": "I would show him the five charts and say: four show no signal, so there we need not look for a cause for every week. Scrap on line 2 has had a signal since week 14: first we check the count, then we look in the work. The time goes to that signal and to numbers that are not good enough, with an improvement project. Single red weeks without a signal get a note.",
    "rubric": [
     "Separates the signal from ordinary noise with the charts",
     "Moves meeting time to signals and improvement",
     "Stops explanations of single weeks without a signal"
    ],
    "pushback": {
     "lines": [
      "My bosses at group look at red and green. I can’t send them squiggly charts.",
      "So you’re telling me to ignore a bad week?"
     ],
     "model": "The group can keep its red and green; we use the charts to decide where your team spends its time. And no bad week is ignored: if it is outside the limits, we check the count and go and look. If it is inside, we write that down and give the hour to line 2. Shall we try it next time?",
     "rubric": [
      "Acknowledges the reporting to group and his fear of missing something",
      "Restates the difference between signal and noise",
      "Proposes trying it at the next review"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you decide in a review what happens to a red number.",
   "terms": [
    {
     "term": "Process behaviour chart",
     "def": "Wheeler’s name for a control chart used on management numbers, to tell signals from routine variation."
    },
    {
     "term": "XmR chart",
     "def": "A chart of individual values (X) with their moving ranges (mR), the usual process behaviour chart for weekly or monthly KPIs."
    },
    {
     "term": "Moving range",
     "def": "The difference between a value and the one before it, ignoring the sign."
    },
    {
     "term": "Upper range limit",
     "def": "The limit on the moving ranges: 3.268 times the average moving range; a jump above it is a signal too."
    },
    {
     "term": "Natural process limits",
     "def": "The average plus and minus 2.66 times the average moving range: the range a stable process produces by itself."
    }
   ]
  },
  {
   "id": "perf.variation.culture",
   "gist": "A team that has asked “why red?” for years learns to look differently with one number, a better question and nobody losing face.",
   "title": "A team that looks at red differently",
   "pre": [
    {
     "q": "A director has asked for an explanation of every red number for years, and his team delivers it. Why would he stop?",
     "options": [
      "Straight away, once someone explains the formula for the limits",
      "Often not on his own: it gives him the sense that he has a grip",
      "If a statistician first proves that he reads the numbers wrong",
      "By himself, since people soon see that explanations achieve nothing"
     ],
     "answer": "Often not on his own: it gives him the sense that he has a grip",
     "why": "A habit that seems useful does not vanish through an explanation. He has to see for himself that the other question brings more."
    }
   ],
   "parts": [
    {
     "id": "why",
     "title": "Why “why red?” stays",
     "model": {
      "id": "perf.variation.culture.why",
      "after": 0
     },
     "teach": [
      "Asking “why red?” feels like steering. The one who asks seems on top of things. The one who answers seems to understand. An explanation always turns up, even when the week was plain noise. So the habit lasts, although nothing changes in the work."
     ],
     "why": [
      "Once you see what the old habit rewards, you understand that a chart alone is not enough to change it."
     ],
     "simpler": [
      "Think of someone who stops the car at every sound to look. It feels careful, and he always finds something to talk about."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "one",
     "title": "Start with one number",
     "teach": [
      "Do not start with the whole board. Pick one number that is often red and whose weeks are in the system. Have the analyst put limits on it. Keep the group’s red-green report beside it, so nobody has to give anything up.",
      "Give the boss a better question instead of “why red?”: “Is this a signal, and if not, is the level good enough?” He still discusses a serious case or a crossed action line at once."
     ],
     "why": [
      "One number you can do well. Ten at once brings arguments about the charts instead of the work.",
      "A question the boss can ask himself survives after you have left."
     ],
     "simpler": [
      "Someone who wants to eat differently does not redo the whole kitchen. One meal changed, for a few weeks, then the next. That way he notices what it brings.",
      null
     ],
     "pictures": [
      {
       "id": "perf.variation.culture.red",
       "alt": "Twelve weeks of on-time delivery with the average at 83 and limits at 90 and 76. Nine weeks lie below the target of 85."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. The chart shows twelve weeks of on-time delivery: average 83, upper limit about 90 and lower limit about 76, provisional because there are few weeks. The axis starts at 70, not at zero. The nine rings point at the weeks below the target of 85, so red. Yet no point is outside the limits and there is no long run. The director has asked for an explanation of every red week.",
      "ask": "What do you tell him, without making him look a fool?",
      "reveal": "Nine red weeks, and still no signal. So there is no reason to look for a separate cause for each week. But 83 is not good enough against a target of 85, so that is an improvement project, not a weekly explanation. Put it as a question: what would have to change to get higher?"
     },
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "face",
     "title": "Nobody loses face",
     "teach": [
      "Talk your plan over with your project lead first, and agree who has the conversation. Then speak to the boss alone, not in the review.\n\nDo not say: “you have been explaining noise all along.” People did their best with the board they had. Offer the chart as a new tool, and let the boss ask the new question himself."
     ],
     "why": [
      "Someone who feels made a fool of defends his old way of working instead of trying the new one."
     ],
     "simpler": [
      "Say you show someone a shorter route. Tell him he has driven the long way like a fool for years and he stops listening. Say there is a new road now and he tries it."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "dispute",
     "title": "What experts dispute",
     "teach": [
      "Experts do not agree on everything. Wheeler holds that the limits work even when the figures are not bell-shaped: most around the middle, fewer and fewer towards both sides. Khakifirooz and colleagues (2021) advise other limits or another chart for figures that clearly differ from that shape. Wrong limits can give false alarms. There is no agreement on how many weeks you need, from five or six up to twenty or more. And on the run: seven, eight or nine."
     ],
     "why": [
      "A critical statistician knows this debate. Saying yourself what is still open is more credible than acting as if it is all settled."
     ],
     "simpler": [
      "Specialists disagree about exactly how to do it. About the core they agree: first see what a number usually does before you react."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "evidence",
     "title": "Honest about the evidence",
     "teach": [
      "In a sample of 30 English hospital trusts, 6 percent of the charts in board papers showed the role of chance (Schmidtke and colleagues, 2017). In a trial with 16 hospitals, use of control charts rose about as much with training as without (Schmidtke and colleagues, 2024). That trial was too small to rule out a difference. Neither study looked at whether boards then decide better."
     ],
     "why": [
      "You promise no more than you can deliver. You say what the chart does: separate noise from signal."
     ],
     "simpler": [
      "You know raincoats keep water out. Whether someone in a coat walks the right way more often is another matter. It is the same with this chart."
     ],
     "ask": [
      "r4",
      "c1"
     ]
    }
   ],
   "said": "What you hear in senior management: “I just want to know why it is red. Is that too much to ask?”",
   "recall": [
    {
     "q": "A leader keeps asking for an explanation of every red number, though it brings little. Why is this so stubborn?",
     "options": [
      "The team likes to talk about its own numbers each week",
      "Asking at once when it is red is the quickest way to the cause",
      "Asking feels like grip, and an explanation always turns up",
      "He does not know the formula, so he goes on asking"
     ],
     "answer": "Asking feels like grip, and an explanation always turns up",
     "why": "Both asking and answering feel useful. So explaining the statistics does not change it on its own."
    },
    {
     "kind": "best",
     "q": "A management team wants to stop having every red week explained and is thinking of charts with limits, which show what is ordinary up and down. What is the best first step for you to suggest?",
     "options": [
      "Turn the whole board into charts with limits at once",
      "One often-red number with limits, next to the current report",
      "Scrap the red-green report so nobody can fall back on it",
      "Offer the team leaders a day of training in statistics"
     ],
     "answer": "One often-red number with limits, next to the current report",
     "close": "Turn the whole board into charts with limits at once",
     "why": "Starting small keeps the talk on the work, and nobody gives anything up. Changing everything can come later, once the first chart has earned trust. Now the chart itself would become the topic."
    },
    {
     "q": "For months a director has asked for an explanation every red week, even when the number was just going up and down. You want to show him with a chart without making him look a fool. How do you go about it?",
     "options": [
      "Alone, with the chart as a new tool and his question as the start",
      "In the review, so the group sees in the chart what went wrong",
      "You do not, as he will work it out from the chart by himself",
      "With a list of the times his question was about nothing"
     ],
     "answer": "Alone, with the chart as a new tool and his question as the start",
     "why": "Alone and without blame, he keeps room to start asking a different question himself. In the group, or faced with a list of his misses, he has to defend himself."
    },
    {
     "kind": "all",
     "q": "You propose charts with limits, which tell ordinary ups and downs from real change. A statistician asks what experts do not agree on about this method. What do you name? Choose all the correct answers.",
     "options": [
      "How many weeks you need to work out the limits",
      "Whether the limits hold when the figures are not bell-shaped",
      "Whether the weeks have to be in time order",
      "How many weeks in a row on one side mean a change",
      "Whether the limits have to come from the figures themselves"
     ],
     "answers": [
      "How many weeks you need to work out the limits",
      "Whether the limits hold when the figures are not bell-shaped",
      "How many weeks in a row on one side mean a change"
     ],
     "why": "Experts differ on the number of weeks, figures that are not bell-shaped and the length of a run. Time order and limits from the figures themselves are the core of the method."
    },
    {
     "q": "A manager is thinking of adding limits to his weekly numbers, lines worked out from earlier weeks. He asks whether it has been proven that you decide better with them. What is the truthful answer?",
     "options": [
      "That training in the charts surely improves decisions",
      "That hospital research shows decisions become better",
      "They show what is ordinary; better decisions are unproven",
      "That they work well in hospitals, so here as well"
     ],
     "answer": "They show what is ordinary; better decisions are unproven",
     "why": "Hospital research looked at whether the charts were used, not at whether people decided better. Say what you know and no more, or you lose trust when someone asks further."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "You want a management team to look at red numbers using charts with limits. Match each hurdle with what you do about it.",
     "pairs": [
      [
       "A team gets too many charts at once",
       "Start with one number"
      ],
      [
       "The boss defends the old habit",
       "Talk it over with him alone first"
      ],
      [
       "A statistician presses on about the method",
       "Say what experts still argue about"
      ]
     ],
     "why": "Starting small, letting the boss save face and being honest about what is uncertain keep the talk on the work."
    },
    {
     "kind": "order",
     "q": "You want a management team to stop asking for an explanation at every red number. Put the steps in order.",
     "items": [
      "Pick one number that is often red",
      "Have an analyst work out what is ordinary up and down for that number",
      "Talk that chart over with the boss alone first",
      "Get the question asked in the review whether the number really changed"
     ],
     "why": "Without a number there is no chart, without a chart no talk with the boss, and only with his support does the question work in the group."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A director of three plants has every red week explained each month. For plant A you have twelve weeks of on-time delivery: average 83, limits about 76 and 90, target 85, nine red weeks, no signal. The limits are provisional. You agreed with your project lead that you will have the conversation.",
    "ask": "What do you say to the director, alone?",
    "model": "You watch closely, and I want to build on that. Look at these twelve weeks: nine reds, but nothing outside the limits and no long run. So I see no sign of anything special in any one of those weeks. What does count: an average of 83 is too low for your target of 85. Shall we change the question to: is this a signal, and if not, is it good enough? We try it on this one number.",
    "rubric": [
     "Gives the director credit for his attention",
     "Explains noise and level with the figures",
     "Proposes a small trial with the new question"
    ],
    "pushback": {
     "lines": [
      "If I stop probing, they will think I don’t care.",
      "Go on, prove that this works better."
     ],
     "model": "Then keep probing, but differently: at once on something serious or a signal, and on the level with an improvement project. It has not been shown that boards decide better this way, and I will say that honestly. What I can show is which weeks you need not look for an explanation for. After a few months we judge together whether it helps you.",
     "rubric": [
      "Takes the worry about commitment seriously",
      "Is honest about what has not been proven",
      "Agrees a time to judge it together"
     ]
    }
   },
   "sayIt": "Say in 60 seconds how you get a team to look at red differently without anyone losing face.",
   "terms": [
    {
     "term": "Red-green report",
     "def": "A report that colours each number red or green by comparing it with a target."
    },
    {
     "term": "False alarm",
     "def": "A signal when nothing has changed."
    }
   ]
  },
  {
   "id": "perf.variation.fair",
   "gist": "Before comparing two teams, check that you compare like with like, and look at more than one week.",
   "title": "Who is at the bottom?",
   "pre": [
    {
     "q": "Six teams do equally good work. You rank them by this week’s figure. What do you expect?",
     "options": [
      "They share first place, because they work equally well",
      "This week’s order will stay the same in the coming weeks",
      "The team that ends up last did something wrong this week",
      "One team ends up last, even though it is no worse"
     ],
     "answer": "One team ends up last, even though it is no worse",
     "why": "Figures move from week to week by chance. Put them in a row and someone comes out at the bottom."
    }
   ],
   "parts": [
    {
     "id": "last",
     "title": "Someone is always last",
     "teach": [
      "Suppose six teams are exactly equally good. Each team had 50 orders this week, and every order had the same chance of being on time. The chart shows the share on time per team. The dashed line at 85 is the average.\n\nStill, there are 10 points between top and bottom. That is noise: the ordinary ups and downs of a number. A ranking turns chance into a loser, and next week it may be someone else."
     ],
     "why": [
      "Telling off the last team for noise teaches it nothing and costs trust. So you first ask whether the gap means anything."
     ],
     "simpler": [
      "Picture six people who each toss a coin ten times. Someone gets the fewest heads. That person does not toss worse; in a new round it will probably be someone else."
     ],
     "pictures": [
      {
       "id": "perf.variation.fair.six",
       "alt": "Horizontal bars: six equally good teams ranked by one week’s figure, with a line at the average."
      }
     ],
     "ask": [
      "r0",
      "c1"
     ]
    },
    {
     "id": "same",
     "title": "Are you comparing like with like?",
     "model": {
      "id": "perf.variation.fair.same",
      "after": 0
     },
     "teach": [
      "Before you compare two teams or plants, ask three questions.\n\nDo they count in the same way? See Changing a definition, under Comparing plants.\n\nIs it the same period? A holiday week next to a normal week says little.\n\nDo they do the same kind of work? A team with many urgent jobs scores differently. Why a total can then mislead is in When the total tells a different story."
     ],
     "why": [
      "If one of the three is no, the gap measures something other than how well a team works."
     ],
     "simpler": [
      "Picture two runners. One ran on flat ground, the other up a hill, and one timed from the start line, the other from the first sign. That is no comparison at all."
     ],
     "ask": [
      "r1",
      "r3"
     ]
    },
    {
     "id": "weeks",
     "title": "More than one week",
     "teach": [
      "Put the two teams side by side week after week. The chart shows team A and team B over twelve weeks. The axis starts at 70, not at zero. The lines keep crossing: one is on top, then the other. Both have an average of 85. So you see no lasting difference.\n\nIf one line stays below the other nearly all the time, it is worth a closer look. What a signal is, you read in Reading a chart with limits."
     ],
     "why": [
      "One week is too little to tell one team from another. Over several weeks you see whether it is chance that swaps or a gap that stays."
     ],
     "simpler": [
      "Picture two friends playing darts. After one throw you do not know who is better. After a whole evening you see whether one is ahead all the time or they take turns."
     ],
     "pictures": [
      {
       "id": "perf.variation.fair.two",
       "alt": "Two lines over twelve weeks, team A and team B, crossing again and again."
      }
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. Last week team North finished 88 percent on time and team South 79. The manager wants to speak to South.\n\nSame counting? Yes, both use the promised date. Same period? Yes. Same work? No: South got most of the urgent faults that week. More weeks? In ten weeks North was on top six times and South four times.\n\nConclusion: there is no ground to call South worse. Do look at how the urgent work is shared out."
     },
     "ask": [
      "r2",
      "c0"
     ]
    }
   ],
   "said": "What you hear at the client: “Team South is bottom again, something has to happen.”",
   "recall": [
    {
     "q": "The manager says: “Team F is last of the six, I am going to take it up with them.” What do you say?",
     "options": [
      "“Do that today, then the team knows the ranking counts.”",
      "“Better speak to the six teams, then nobody is singled out.”",
      "“First ask them what went wrong this week, then you know the cause.”",
      "“Were they at the bottom in earlier weeks too? I will check that first.”"
     ],
     "answer": "“Were they at the bottom in earlier weeks too? I will check that first.”",
     "why": "One last place can be chance. The weeks before show whether there is a lasting gap. Speaking to all six solves nothing, and if you ask for a cause you will get one, even when it was chance."
    },
    {
     "kind": "all",
     "q": "You want to compare two plants on late orders. What do you check first? Choose all correct answers.",
     "options": [
      "Whether they count “late” in the same way",
      "Whether the figures cover the same weeks",
      "Whether the plants employ equally many people",
      "Whether they do the same kind of work",
      "Whether the plants were given the same target"
     ],
     "answers": [
      "Whether they count “late” in the same way",
      "Whether the figures cover the same weeks",
      "Whether they do the same kind of work"
     ],
     "why": "Counting, period and kind of work decide whether the figures can be compared. The number of people and the target do not tell you whether the figures measure the same thing."
    },
    {
     "q": "Team East has a lower on-time percentage than team West in eleven of the twelve weeks. They count the same way and do the same kind of work. The manager asks what you make of it. What do you say?",
     "options": [
      "“East does worse work, so East has to write a plan.”",
      "“This no longer looks like chance. I want to find out why.”",
      "“With two teams one has to be below, so this is chance.”",
      "“West was below for one week, so they just swap.”"
     ],
     "answer": "“This no longer looks like chance. I want to find out why.”",
     "why": "With two equally good teams the place keeps changing. Below in eleven of twelve weeks is then very unlikely. You do not know the reason yet, so it is too early to judge East."
    },
    {
     "q": "Plant 1 counts an order as on time if it meets the promised date, plant 2 uses the changed date. What do you do?",
     "options": [
      "First agree on one way of counting and only then compare",
      "Take the difference off plant 2’s figure by hand",
      "Compare the figures and put the counting in a footnote",
      "Leave plant 2 out of the comparison until next year"
     ],
     "answer": "First agree on one way of counting and only then compare",
     "why": "Without the same counting you measure two things. With a footnote the ranking still stands, and subtracting by hand is guessing."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "A manager asks which of two teams is better. Put your steps in order.",
     "items": [
      "Check that the two teams measure the same thing",
      "Put their weeks next to each other in one chart",
      "See whether one team stays below the other",
      "Say what you see, even if that is “no difference”"
     ],
     "why": "First whether they can be compared, then the figures over time, and only then a judgement."
    },
    {
     "kind": "best",
     "q": "A shift leader asks: “Why are we last?” You do not know yet. What is the best answer?",
     "options": [
      "“I will find out, but assume you are missing something.”",
      "“That is not for me to say, ask the manager.”",
      "“Being last is pure chance, you need not do anything.”",
      "“I cannot see it yet. I will first look at the weeks before.”"
     ],
     "answer": "“I cannot see it yet. I will first look at the weeks before.”",
     "close": "“That is not for me to say, ask the manager.”",
     "why": "Saying honestly what you do not know yet, with the next step, keeps them with you. Passing them on leaves them hanging, and saying it is chance is something you do not know either."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a grid operator a ranking of six teams hangs on the board. The operations manager says: “Team Delta is at the bottom. I want an improvement plan from them on Friday.” You have only seen this week’s figure.",
    "ask": "What do you say?",
    "model": "I understand that last place stands out. But with six teams one is always at the bottom, even if they are equally good. May I first put the figures of the weeks before side by side and check whether Delta does the same kind of work? I will have that on Wednesday, well before Friday.",
    "rubric": [
     "Explains that someone is always last",
     "Asks for more weeks and the kind of work",
     "Says when they will come back"
    ],
    "pushback": {
     "lines": [
      "The figure is the figure, last is last.",
      "If I do nothing, they will think it does not matter."
     ],
     "model": "The figure is right, I do not dispute that. The question is whether the gap stays. Do tell them it counts and that we look together on Wednesday. If Delta is below week after week, a plan is in order.",
     "rubric": [
      "Accepts the figure",
      "Holds on to looking over more weeks first",
      "Says when the manager is right"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why someone is always last in a ranking.",
   "terms": [
    {
     "term": "Ranking",
     "def": "Teams or sites in order of their figure."
    },
    {
     "term": "Period",
     "def": "The time over which a figure was counted."
    }
   ]
  },
  {
   "id": "perf.variation.regress",
   "gist": "After an extreme week usually comes a more ordinary one, so compare an action with the usual level, not the worst week.",
   "title": "After a bad week comes a better one",
   "pre": [
    {
     "q": "A team had its worst week of the year. The leader does nothing special. What do you expect the week after?",
     "options": [
      "Another bad week, because it is now going the wrong way",
      "The same kind of week, until someone changes the work",
      "A more ordinary week, even though nobody changed anything",
      "The best week of the year, to make up for the loss"
     ],
     "answer": "A more ordinary week, even though nobody changed anything",
     "why": "An extreme result is often partly bad luck. That luck rarely comes twice in a row, so the next week is usually closer to normal."
    }
   ],
   "parts": [
    {
     "id": "extreme",
     "title": "Extremes rarely stay extreme",
     "teach": [
      "The chart shows three weeks of six equally good teams. Nobody changed anything. Each week a different one is the lowest team, and the team that was lowest last week comes back up. A ring is the lowest team, a square last week’s lowest.\n\nThis is called regression to the mean. After an extreme value, up or down, usually comes a more ordinary one.\n\nIf a point lies outside the limits, do not wait: check the count first, then look for the cause in the work."
     ],
     "why": [
      "If you do not know this, you see each recovery as a result of what you did, and each drop as a sign that things are going wrong."
     ],
     "simpler": [
      "Picture a bad day on the bike: headwind, a flat tyre, red lights. The next day you usually go faster without doing anything different. That is how ordinary it is."
     ],
     "pictures": [
      {
       "id": "perf.variation.regress.three",
       "alt": "Three weeks with the same six teams. The lowest team gets one mark, and last week’s lowest team another."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "blame",
     "title": "Telling off seems to work",
     "teach": [
      "Team C and team D are equally good. In week 6 they both have a bad week. Team C gets a telling-off, nobody says anything to team D.\n\nWhat do you expect of week 7, for team C and for team D? Think of your answer first and then go on.",
      "The ring is the bad week. After it both teams are back around the usual level of 85, with and without a telling-off. The axis starts at 70, not at zero.\n\nIf you grumble after a bad week, things often improve. If you praise after a good week, they often drop. Tversky and Kahneman described flight instructors who concluded from this that punishment helps and praise harms. That conclusion is wrong. It was a discussion, not an experiment. Whether a telling-off ever helps, you cannot see here."
     ],
     "why": [
      "Predicting first shows the gap between what you think helped and what would have happened anyway.",
      "That is how a manager grows stricter than they want to be, because strictness seems to work and a compliment does not."
     ],
     "simpler": [
      null,
      "Picture a child who sleeps badly and well again the next night, with or without a lecture. Whoever gave the lecture thinks it helped, though it might have come by itself."
     ],
     "pictures": [
      {
       "id": "perf.variation.regress.blame",
       "alt": "Two lines over ten weeks. Both teams have a bad week of 74 in week 6 and are back around 85 after it; only team C got a telling-off."
      }
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "action",
     "title": "Did the action help?",
     "model": {
      "id": "perf.variation.regress.action",
      "after": 0
     },
     "teach": [
      "After the worst month someone starts an action. The next month is better, and the action gets the credit. But compared with the worst month almost anything looks like an improvement.\n\nSo compare with the usual level of the months before. If the month after the action is about there, nothing has been shown yet."
     ],
     "why": [
      "An action that does nothing can then stay alive and cost money and time, because the chart seems to prove it right."
     ],
     "simpler": [
      "Picture pain that is at its worst on the day you buy a remedy. A week later it is less. That may be the remedy, or the recovery that was coming anyway."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "checks",
     "title": "Three checks",
     "model": {
      "id": "perf.variation.regress.checks",
      "after": 0
     },
     "teach": [
      "You can run three checks yourself.\n\n1. Compare with the usual level over more weeks or months, not with the worst one.\n2. Look at a team where nothing was done, preferably after a bad month too. If it rises just as much, the rise is not necessarily due to the action.\n3. Wait and see whether it stays higher.\n\nResearchers use a comparison group for the same reason."
     ],
     "why": [
      "With these three checks you can say honestly whether something has changed, even if the answer is “we do not know yet”."
     ],
     "simpler": [
      "Picture a new fertiliser. You look at the plant that got it, at a plant without it, and whether the difference is still there after a month. One nice week says little."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. A crew delivers 85 percent on time on average; the months of the past year lay between 74 and 94. In March it was 74, and the manager started a daily meeting. April is 84.\n\nAgainst March that looks like a gain of 10 points. Against the usual level April is ordinary. The crew next door, with no meeting, also went from 75 to 85.\n\nConclusion: no proof yet that the meeting did anything. Watch for three more months, against 85."
     },
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "What you hear at the client: “Since I took it up with them, things are good again.”",
   "recall": [
    {
     "q": "After an unusually good week the leader praises the team. The week after the figure falls. What is most likely?",
     "options": [
      "The compliment made the crew lazy",
      "The good week was counted wrongly and is now put right",
      "The crew pushed back because it felt watched",
      "A more ordinary week came, whatever the leader said"
     ],
     "answer": "A more ordinary week came, whatever the leader said",
     "why": "After an extreme result upwards usually comes something more ordinary. Whether the compliment did anything cannot be seen from these two weeks."
    },
    {
     "q": "Team B had a bad week and got a telling-off from the manager. The week after, it went better. The manager says: “See, that works.” What do you say?",
     "options": [
      "“Then we know a telling-off works, do it more often.”",
      "“Tellings-off do not work, that has been proven.”",
      "“Good. Let’s take it up with them weekly now, then it stays.”",
      "“Good. Would it not have got better after such a week anyway?”"
     ],
     "answer": "“Good. Would it not have got better after such a week anyway?”",
     "why": "After a bad week usually comes a better one. That one week does not show that the telling-off did it, nor that tellings-off never help."
    },
    {
     "q": "An action started after the worst month. The next month is much better. What do you compare that month with?",
     "options": [
      "With the usual level of the months before",
      "With the worst month, because the action started then",
      "With the same month in the best year",
      "With the target senior management set for next year"
     ],
     "answer": "With the usual level of the months before",
     "why": "Compared with the worst month almost any next month looks better. The usual level shows whether something has really been added."
    },
    {
     "kind": "all",
     "q": "A team says their new meeting helps. Which checks can you do? Choose all correct answers.",
     "options": [
      "Compare with the level of the months before",
      "Look mainly at the first week after the start",
      "Look at a team without the meeting over the same weeks",
      "Watch for a few months whether it stays higher",
      "Ask whether the team likes the meeting"
     ],
     "answers": [
      "Compare with the level of the months before",
      "Look at a team without the meeting over the same weeks",
      "Watch for a few months whether it stays higher"
     ],
     "why": "These three show whether the figure really shifted. One week is too short, and whether they like it says nothing about the figure."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "After the worst month of the year one team brought in a new checklist. The month after, it went better. The director wants to bring the list in for all teams at once. What is the best advice?",
     "options": [
      "“Good idea, the sooner the other teams join in, the better.”",
      "“Do not do it, the improvement was surely just chance.”",
      "“First watch a few months, with a team without the list too.”",
      "“First ask who likes the list, and then decide.”"
     ],
     "answer": "“First watch a few months, with a team without the list too.”",
     "close": "“Good idea, the sooner the other teams join in, the better.”",
     "why": "After a very bad month usually comes a better one by itself. So you do not yet know whether the list helps, nor that it does nothing. Watching costs little. Roll it out if the difference stays."
    },
    {
     "kind": "match",
     "q": "Three managers tell what happened to their weekly number after they did something. Match each remark with what is probably going on.",
     "pairs": [
      [
       "“I gave them a stern talk and the week after it improved.”",
       "A more ordinary week after a bad one"
      ],
      [
       "“I paid them a compliment and the week after it slipped.”",
       "A more ordinary week after a good one"
      ],
      [
       "“Since we measure daily, it has been higher for months.”",
       "Something seems to have really changed"
      ]
     ],
     "why": "People usually give a stern talk or a compliment after an extreme week, and a more ordinary week follows. A difference that stays for months needs another explanation than chance."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a maintenance company the team leader says: “March was 74 percent on time, I gave them a good talking-to, and April was 86. It works.” You have seen the months of the past year: they lay between 74 and 94, with an average of 85.",
    "ask": "What do you say?",
    "model": "Good that April went well. Against March it looks like a big step, but April is around the usual level of 85. That could be expected after such a month even without the talk. Shall we hold the next three months against 85 and also look at a crew that heard nothing?",
    "rubric": [
     "Compares April with the usual level",
     "Says the recovery could have come without the talk",
     "Proposes a concrete check"
    ],
    "pushback": {
     "lines": [
      "So you are saying my talk did nothing.",
      "If I say nothing after such a month, they will think it is fine."
     ],
     "model": "No, I am not saying that. With one month we cannot see it. Talking after a bad month is fine, do carry on. I would only not yet draw the conclusion that it works.",
     "rubric": [
      "Does not dismiss the talk",
      "Holds on to one month not being enough",
      "Lets the team leader keep talking"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why a telling-off after a bad week seems to work.",
   "terms": [
    {
     "term": "Regression to the mean",
     "def": "After an extreme value usually comes a more ordinary one."
    },
    {
     "term": "Usual level",
     "def": "What a figure moves around over several weeks or months."
    },
    {
     "term": "Comparison group",
     "def": "A team where nothing was done, to set beside it."
    }
   ]
  },
  {
   "id": "perf.variation.smallcounts",
   "gist": "With small numbers one case weighs heavily, so show the count, pool periods, or group instead of ranking.",
   "title": "Small numbers and league tables",
   "pre": [
    {
     "q": "Of 6 sites, the two smallest sit at the very top and the very bottom of the ranking. What is the most likely reason?",
     "options": [
      "Small sites are managed worse than large ones",
      "With a small number one order weighs very heavily",
      "Large sites count their orders in a different way",
      "The ranking was made on the wrong date"
     ],
     "answer": "With a small number one order weighs very heavily",
     "why": "One late order in five is twenty points. In two hundred it is half a point. So small sites shoot to both ends."
    }
   ],
   "parts": [
    {
     "id": "small",
     "title": "Small means jumpy",
     "teach": [
      "The chart shows six made-up sites, with the share of orders on time. A ring is a small site: those are at the top and at the bottom. The large ones lie close together. With 5 orders one late order is 20 points, with 200 it is half a point.\n\nThe statistician Wainer described this for kidney cancer by American county: both the lowest and the highest rates came from thinly populated counties. Sometimes size itself also matters; both can be true."
     ],
     "why": [
      "If you do not know this, you give the smallest site the prize or the blame, while the number explains most of it."
     ],
     "simpler": [
      "Picture a quiz with two questions next to a quiz with a hundred. With two, it is easy to get all right or all wrong. With a hundred, everyone ends up closer to their own level."
     ],
     "pictures": [
      {
       "id": "perf.variation.smallcounts.sites",
       "alt": "Horizontal bars: six ranked sites, with the number of orders in each name. The small sites are at the top and the bottom."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "count",
     "title": "Count next to percentage",
     "model": {
      "id": "perf.variation.smallcounts.count",
      "after": 0
     },
     "teach": [
      "Show the number next to the percentage, such as 3 of 5. Then the reader sees how much the figure can carry. Pooling periods helps with small numbers. Add up all orders of those months, add up all orders on time, and only then divide.\n\nAccident figures work the same way: see Safety indicators: LTIF, leading indicators and Campbell’s law."
     ],
     "why": [
      "A percentage without a number invites comparison. With the number beside it, the reader asks the right question by themselves."
     ],
     "simpler": [
      "Picture a restaurant with two reviews of five stars. You also look at how many people voted. Over a whole year more people vote, and then the figure says more."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "group",
     "title": "Rank or group",
     "model": {
      "id": "perf.variation.smallcounts.group",
      "after": 0
     },
     "teach": [
      "A ranking gives places 1 to 6, even when the gap is chance. Grouping is fairer: clearly better, ordinary, clearly worse, with most sites in “ordinary”. Limits decide what “clearly” means; they are in the next step. If a site has too few orders, say so.\n\nWhat a ranking can do to people is in the lesson Measuring to learn or to judge in the module Behaviour and incentives. Limits for counts are in Choosing the right control chart."
     ],
     "why": [
      "An order suggests that place 3 is better than place 4. A group says what you can actually see."
     ],
     "simpler": [
      "Picture marks for an essay. A difference of one tenth says little. Saying “good, pass, fail” is fairer than giving everyone a place of their own."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "funnel",
     "title": "How far does chance go?",
     "teach": [
      "How small a site is decides how far chance can push its figure. Suppose all sites are equally good, with an average of 85 percent. See what then fits chance:\n\n• 5 orders: 20 to 100 percent\n• 20 orders: 55 to 100 percent\n• 100 orders: 73 to 95 percent\n• 400 orders: 79 to 90 percent\n\nThose are the limits for that size. You do not have to work them out; ask an analyst for them.",
      "If a site is inside its limits, its place in a ranking tells you nothing. If it is outside, that is a signal: check the count first, then look for the cause in the work.\n\nIn one chart this is a funnel plot. Each dot is a site. Further right means more orders; upwards is the percentage on time, from 50. The dashed line is the average. The dotted lines are the limits: by chance alone a site almost never falls outside. One site lies outside the limits: the ring."
     ],
     "why": [
      "A small site may stray further than a large one. With one limit for everybody the smallest keeps getting the blame or the prize.",
      "That way you only visit where something is probably going on, and not whoever had bad luck this month."
     ],
     "simpler": [
      "Picture a coin. Toss it five times and it may be heads five times. Toss it a hundred times and you always end up somewhere around half. The more tosses, the smaller the part chance plays.",
      null
     ],
     "pictures": [
      {
       "id": "perf.variation.smallcounts.funnel",
       "alt": "Funnel plot of twelve sites: number of orders to the right, percentage on time upwards. One site, with 180 orders and 68 percent, lies below the limit."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. Four depots, late deliveries this month: depot North 1 of 4, depot East 45 of 300, depot South 80 of 320, depot West 2 of 6. Senior management wants a ranking on Friday.",
      "ask": "What do you show, and what do you say about depot South?",
      "reveal": "No ranking. Show the number for each depot: 1 of 4, 45 of 300, 80 of 320, 2 of 6. North and West are too small to rank; pool more months. South has 25 percent late and East 15, both on three hundred orders or more. That gap is too large to ignore. First ask whether they count the same way and do the same kind of work."
     },
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "What you hear at the client: “Depot West is our best this year and the worst of last month.”",
   "recall": [
    {
     "q": "A small site is on time 100 percent and sits at the top. Senior management wants to copy its method everywhere. What do you say?",
     "options": [
      "“Good plan, a score of 100 percent speaks for itself.”",
      "“Small sites do not count, you can leave them out.”",
      "“With so few orders that can be chance. Shall we look over a year?”",
      "“Better give the prize to the largest site, it does the most work.”"
     ],
     "answer": "“With so few orders that can be chance. Shall we look over a year?”",
     "why": "With few orders 100 percent is soon reached. Over a year you see whether it stays. Leaving it out or rewarding the largest does not change that you do not know yet."
    },
    {
     "q": "A site has few orders, so you pool three months into one percentage of late orders. For each month you know how many orders there were and how many came late. How do you work it out?",
     "options": [
      "Take the average of the three monthly percentages",
      "Use the month with the most orders as the figure",
      "Take the best of the three months as the figure for the site",
      "Add up late orders and all orders and then divide"
     ],
     "answer": "Add up late orders and all orders and then divide",
     "why": "That way a busy month counts for more than a quiet one. With the average of three percentages a month with few orders weighs just as much, and that distorts the picture."
    },
    {
     "kind": "all",
     "q": "The manager wants eight depots ranked by the percentage of orders delivered on time. Some depots have only few orders. What can you better propose? Choose all correct answers.",
     "options": [
      "A ranking that shows one decimal place more",
      "The depots with their percentage and number of orders beside them",
      "The average of the eight percentages as one figure",
      "Three groups: clearly better, ordinary, clearly worse",
      "A list of the depots with the lowest percentage"
     ],
     "answers": [
      "The depots with their percentage and number of orders beside them",
      "Three groups: clearly better, ordinary, clearly worse"
     ],
     "why": "The number of orders and the groups show what you really know. A ranking pretends every difference means something, and one average hides which depot stands out."
    },
    {
     "q": "All sites together deliver 85 percent on time, one small site 70. An analyst works out that a site working just as well as the rest can land between 55 and 100 percent with so few orders. Those are its limits. What do you say?",
     "options": [
      "It is 15 points lower, so something is wrong",
      "It is doing fine, because it is inside the limits",
      "That 70 can quite simply be down to chance",
      "The limits are too wide to be of any use here"
     ],
     "answer": "That 70 can quite simply be down to chance",
     "why": "70 is within what chance can give. That does not prove the site is doing well: more months together tell you more. With few orders each one weighs heavily, so the limits are that wide."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "The director says: “I want to know who the worst site is, full stop.” What is the best answer?",
     "options": [
      "“I cannot say, because chance plays a part in this.”",
      "“Here is the ranking, the bottom one is the worst.”",
      "“I will show who clearly stands out and who does not yet.”",
      "“Give me a month, then the ranking is settled.”"
     ],
     "answer": "“I will show who clearly stands out and who does not yet.”",
     "close": "“I cannot say, because chance plays a part in this.”",
     "why": "That gives the director an answer that is right. Refusing gives nothing, and the bottom of a list is not automatically the worst, not even after a month."
    },
    {
     "kind": "match",
     "q": "Match each situation with what you do to show it fairly.",
     "pairs": [
      [
       "A site with four orders a month",
       "Pool periods"
      ],
      [
       "A percentage on a screen with no further explanation",
       "Add the number"
      ],
      [
       "Eight depots and a request for an order",
       "Divide into groups"
      ]
     ],
     "why": "Few cases calls for a longer period, a bare percentage for the number and a request for an order for groups."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a regional company depot West is at the top with 100 percent on time, on 4 orders. Depot South is at the bottom with 82 percent of 250 orders. The director wants to reward West and take South to task.",
    "ask": "What do you say?",
    "model": "May I say one thing first? West had four orders, so 100 percent is soon reached. South has 250, so that figure says more. I would put the numbers beside them and look over a year. For South I would ask the analyst for limits before we take anyone to task.",
    "rubric": [
     "Says West has too few orders to be ranked",
     "Puts the numbers beside the percentages",
     "Proposes looking over more time or with limits"
    ],
    "pushback": {
     "lines": [
      "Then I reward nobody, and that motivates nobody.",
      "South is simply at the bottom, I can see that myself."
     ],
     "model": "You can reward, just not on four orders. Pick something West can steer itself and that shows over more time. For South I would first check, with limits, whether 82 is clearly below the rest. If it is, a talk is fair.",
     "rubric": [
      "Does not dismiss the value of rewarding",
      "Holds on to numbers before a judgement",
      "Says when a talk with South is fair"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why small sites so often sit at the top and the bottom.",
   "terms": [
    {
     "term": "Funnel plot",
     "def": "A chart with each site as a dot and limits that come closer together as the number grows."
    },
    {
     "term": "Pooling periods",
     "def": "Adding up more weeks or months so that there are enough cases."
    }
   ]
  },
  {
   "id": "perf.variation.boardcompare",
   "gist": "See what a comparison with last year, budget or year to date hides, and bring a better one yourself, in private.",
   "title": "The comparison senior management makes",
   "pre": [
    {
     "q": "This month on-time delivery is 85 percent, the same month last year was 96. The director is shocked. What do you want to know first?",
     "options": [
      "Whether that month last year was an ordinary month",
      "Who was responsible for delivery this month",
      "How large the fall was in percentage points",
      "Whether the director was this shocked last year too"
     ],
     "answer": "Whether that month last year was an ordinary month",
     "why": "An odd month last year can cause the fall, even when this month is ordinary. Looking for a name does not help as long as you do not know whether anything is wrong."
    }
   ],
   "parts": [
    {
     "id": "lastyear",
     "title": "Against last year",
     "teach": [
      "Putting December next to December is smart when there is a season. But then you measure against one month, and that month may be an outlier.\n\nThe chart shows 24 months; the axis starts at 70, not at zero. The usual level is about 85. The ring is the same month last year: 96. The square is this month: 85, quite ordinary. Still, senior management sees a fall of 11 points. Also ask what was different last year: a counting error, or something good you can repeat?"
     ],
     "why": [
      "A fall against an outlier leads to action against nothing, and a rise against a bad month to praise without reason."
     ],
     "simpler": [
      "Picture someone saying they sleep much less than on holiday. That is true, but the holiday was the exception. You want to know how they sleep in an ordinary week."
     ],
     "pictures": [
      {
       "id": "perf.variation.boardcompare.years",
       "alt": "A line over 24 months around 85 percent, with a peak in month 12 and a mark at month 24."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "budget",
     "title": "Against budget",
     "teach": [
      "A budget is an estimate made months earlier, sometimes as a negotiation. A gap may say that the work went differently, or that the estimate was wrong.\n\nSo ask: how was this budget made, and has anything changed since, such as the number of orders or the price of materials?"
     ],
     "why": [
      "If the estimate was wrong, the team gets praise or blame for a guess that someone else made months earlier."
     ],
     "simpler": [
      "Picture a holiday budget. You spent more because prices rose and you stayed an extra day. That says nothing about how careful you were, but something about the estimate."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "ytd",
     "title": "What the year figure hides",
     "teach": [
      "Year to date adds all the months together. A good start can cover a bad quarter.\n\nThe chart shows the figure per month and the year to date, with the same number of orders each month. The axis starts at 75, not at zero. January to March were 95, then 83, 82 and 84. In June the year to date is 89: above the target of 88, while all of the last three months were below it."
     ],
     "why": [
      "A green year figure draws attention away from a problem that has been running for three months."
     ],
     "simpler": [
      "Picture a savings jar that still looks full after a good start. If you only spent during the last months, you only see it when you look month by month."
     ],
     "pictures": [
      {
       "id": "perf.variation.boardcompare.ytd",
       "alt": "Two lines over six months: the value per month and the year to date, with a line for the target."
      }
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "better",
     "title": "Bring a better comparison",
     "teach": [
      "Do not only say that a comparison is wrong, bring a better one. For example the last twelve months in one line, or this month next to the usual level, or the last three months next to the target.\n\nKeep it on one page, with source and period. Then the other person can check it."
     ],
     "why": [
      "Criticism without an alternative feels like an attack. A better picture gives the other person something to work with."
     ],
     "simpler": [
      "Picture a friend saying your route is a detour. It helps only if they also show you the map. With the map you can choose for yourself."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "polite",
     "title": "Disagreeing politely",
     "teach": [
      "Ask for a word in private, before the meeting. Start with what is right: “That is right, we are eleven points down.” Then put your comparison beside it, as a question: “May I show you the other months?” Let them show it to the rest.\n\nIf you only hear it in the meeting, wait until afterwards. If a decision is about to be made, ask: “May I add one chart?”\n\nThis comes from practice, it has not been studied. If in doubt, ask your project lead first."
     ],
     "why": [
      "Whoever is proved right in a room often loses the conversation afterwards. In private the other person can change their view without loss."
     ],
     "simpler": [
      "Picture spinach in your boss’s teeth. You do not say it in the meeting, but you do say it quietly aside. They can fix it themselves."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. The director has the slide ready: “On-time delivery 11 points down on last year.” The meeting is tomorrow. You know that month 12 last year was 96 and the other months around 85.",
      "ask": "What do you do today?",
      "reveal": "Ask whether they have five minutes. Start with what is right: “The eleven points are correct.” Then ask: “May I show you the 24 months? That one month last year was an outlier.” Give them the chart and let them choose what to do with it."
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "What you hear in projects: “We have dropped eleven points against last year.”",
   "recall": [
    {
     "q": "Senior management says: “On-time delivery is eleven points down on the same month last year.” You know that month last year stood far above the months around it. What do you say?",
     "options": [
      "“The fall is there, but that month last year was unusually high.”",
      "“That is just chance, a fall like this is part of the figure.”",
      "“Better compare with last month, that gives a fairer picture.”",
      "“You are right, we must do something about delivery straight away.”"
     ],
     "answer": "“The fall is there, but that month last year was unusually high.”",
     "why": "You start with what is right and add what is missing. Whether it is just chance you cannot know without the other months. Last month is again only one month. And acting at once solves nothing if this month is ordinary."
    },
    {
     "q": "Costs are 8 percent above budget. Which question do you ask first?",
     "options": [
      "How was the budget made, and what changed afterwards?",
      "Who spent the most money out of the budget this month?",
      "Can we make the budget much tighter from now on?",
      "Which crew caused the gap with the budget?"
     ],
     "answer": "How was the budget made, and what changed afterwards?",
     "why": "A budget is an estimate. First find out whether the estimate or the work was off, then judge."
    },
    {
     "q": "You are making an overview for senior management. All months of this year together meet the target, but each of the last three months was below it. What do you show?",
     "options": [
      "The year figure, because it sums the months up",
      "The three months apart, next to the year to date",
      "A lower target, so that both are green",
      "The figure of the best month, as an example"
     ],
     "answer": "The three months apart, next to the year to date",
     "why": "Then the reader sees the good start and what happened after it. Lowering the target hides the problem."
    },
    {
     "q": "A director compares this month with an exceptionally good month and is alarmed by the fall. You find that comparison misleading and are going to talk to him. What do you bring?",
     "options": [
      "An explanation of statistics, so that he can judge the comparison",
      "A better comparison on one page, with source and period",
      "Colleagues’ opinion that the comparison is wrong",
      "A proposal to make the slides yourself from now on"
     ],
     "answer": "A better comparison on one page, with source and period",
     "why": "With a picture he can check, he can choose for himself. After a lesson in statistics he still has no better comparison, and other people’s opinion corners him."
    },
    {
     "kind": "best",
     "q": "In the meeting the director compares this month with an exceptionally good month, so it looks bad. You know the other months were much like this one. Nothing is being decided today. What is the best thing to do?",
     "options": [
      "I say so in the meeting, calmly and politely, with the others there",
      "I mail the better chart to everyone who was at the meeting",
      "I ask for a word afterwards and show them the other months",
      "I ask the finance manager if she would tell the director"
     ],
     "answer": "I ask for a word afterwards and show them the other months",
     "close": "I mail the better chart to everyone who was at the meeting",
     "why": "Then the director can put it right. In the room or by mail to everyone they have to defend it, however polite you are. Through someone else they hear that you talk about them. There is no rush, because nothing is being decided."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "A director has a slide ready that compares this month with an exceptionally good month. You want to show him that this misleads. Put the steps in order.",
     "items": [
      "Ask for a short word in private before the meeting",
      "Start with what is right about his figure",
      "Set your own comparison beside it, with a question",
      "Let him show your comparison to the others himself"
     ],
     "why": "First in private, then agreeing with what is right, then the better picture. If he tells it himself, it stays his story."
    },
    {
     "kind": "match",
     "q": "An overview sets a number beside something else in three ways. Match each comparison with what it can hide.",
     "pairs": [
      [
       "Against the same month last year",
       "That the month back then was unusually high or low"
      ],
      [
       "Against the budget",
       "That the estimate made beforehand was wrong"
      ],
      [
       "Year to date",
       "That the last months were bad after a good start"
      ]
     ],
     "why": "Each yardstick has its own blind spot. If you know it, you know which question goes with it: was that month ordinary, how was the estimate made, and how did the last months go?"
    }
   ],
   "situation": {
    "scene": "Made-up situation. In the corridor the director says: “On-time delivery is at 89 this year, above the target of 88. Tomorrow I will tell the management team that things are going well.” You have seen the months. January to March were 95, April, May and June were 83, 82 and 84.",
    "ask": "What do you say?",
    "model": "That is right, over the whole year we are above target. Do you have two minutes? I have put the months on one page. The first quarter was 95. The last three months were 83, 82 and 84, all three below target. Would you like to show those as well? Then the team hears it from you tomorrow.",
    "rubric": [
     "Starts with what is right",
     "Puts the last three months beside the year figure",
     "Lets the director choose and tell it"
    ],
    "pushback": {
     "lines": [
      "The slides are done, I am not going to change them now.",
      "We steer by the year figure, and that is green."
     ],
     "model": "Your slide can stay as it is, because the year figure is right. This page can go straight behind it. If someone asks how the last few months went, you have the answer ready. If it goes on like this, the year figure will drop below target too. You decide what you show.",
     "rubric": [
      "Leaves the year figure standing",
      "Offers a small step that is still possible",
      "Says what the director gains"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you politely disagree with someone’s comparison.",
   "terms": [
    {
     "term": "Year to date",
     "def": "All months of this year together, up to and including the last."
    },
    {
     "term": "Budget",
     "def": "What was estimated or agreed beforehand that something would cost or bring in."
    },
    {
     "term": "In private",
     "def": "Only with the person, without others there."
    }
   ]
  },
  {
   "id": "perf.variation.react",
   "gist": "With a number you can act, look further or leave it; leaving it is also a choice, and you say it out loud.",
   "title": "Act, look further or leave it",
   "pre": [
    {
     "q": "A weekly number disappoints and everyone in the meeting looks at the team leader. What choices does he have?",
     "options": [
      "To act, because a setback simply calls for action",
      "To act, or to let someone else raise the number",
      "To act, to find out first, or to leave it on purpose",
      "To find out who caused it, and to speak to that person"
     ],
     "answer": "To act, to find out first, or to leave it on purpose",
     "why": "There are three reactions. Changing nothing is one of them, if you choose it on purpose and say so."
    }
   ],
   "parts": [
    {
     "id": "three",
     "title": "Three reactions",
     "model": {
      "id": "perf.variation.react.three",
      "after": 1
     },
     "teach": [
      "When a number is on the table, you can do three things.\n\nAct: you change something in the work now. That fits when you know what is wrong and what helps.\n\nLook further: you first ask what is going on, with a name and a date. That fits when something seems to be there, but you do not know what.\n\nLeave it: you change nothing. That fits when you see nothing unusual and the level is good enough.",
      "This is about ordinary numbers. One serious case, such as a safety incident, is always looked into, red or not."
     ],
     "why": [
      "If all you know is “action or no action”, you step in before you know where, or push the number quietly aside.",
      "A serious case is not something to count or wait out, because someone can get hurt."
     ],
     "simpler": [
      "Think of a beep in your car. You can stop now and do something, you can have the garage look, or you drive on because you know the sound.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "wrong",
     "title": "Two ways to be wrong",
     "teach": [
      "You can be wrong in two ways. Reacted to noise: there was nothing special and you do something anyway. People lose time and the work can become unsettled. Missed something real: something did change and you let it lie. The problem runs on.\n\nThe table sets “something real” and “nothing special” against “you react” and “you do not react”. It also shows the good outcomes: rightly reacted and rightly left alone. Looking further is reacting too. “Where control limits come from” calls the two errors Deming’s two mistakes."
     ],
     "why": [
      "No choice is free of risk. Someone who never wants to miss anything will react to noise more often."
     ],
     "simpler": [
      "Think of a smoke alarm. If it goes off with every slice of toast, that is a nuisance. If it stays silent in a real fire, that is worse. Both can happen."
     ],
     "pictures": [
      {
       "id": "perf.variation.react.ways",
       "alt": "Table of something real or nothing special against you react or not: two good outcomes and two mistakes."
      }
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "leave",
     "title": "Leaving it is also choosing",
     "teach": [
      "Changing nothing can be a good decision. Then you say it. Say four things: what you see, that you are changing nothing, when you will look again and what would still make you look into it.\n\n“On-time delivery is 83. Over the last twenty weeks it was between 82 and 88. We change nothing. I will look again on Monday. If it drops below 82, I will look into it.”",
      "Say nothing, and one person thinks it is arranged and another thinks nobody cares. Is there no chart with limits yet, one that shows how far the number normally moves? Then note “too early to tell”, and who arranges that chart.\n\nIf the number has not been good enough for a long time, do not leave it: that belongs in an improvement project."
     ],
     "why": [
      "A choice said aloud can be challenged or added to. Someone who stays silent gives the others nothing to respond to.",
      "People fill in silence themselves, and each does it differently."
     ],
     "simpler": [
      "Think of a doctor who says: “No medicine for now. Come back in two weeks.” You know someone has looked. If the doctor walks out without a word, you know nothing.",
      null
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "example",
     "title": "An example: complaints",
     "teach": [
      "A team leader sees ten complaints this week, after seven last week. Before changing anything, they look at the weeks before and read the complaints."
     ],
     "why": [
      "Two weeks side by side do not show whether ten is a lot. The earlier weeks and the complaints themselves do."
     ],
     "simpler": [
      "Think of a shopkeeper on a busy day. Before calling in extra staff, they check how busy other days were and who is in the queue now."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. At an installation firm, the twelve weeks before brought 7, 9, 6, 8, 11, 7, 9, 8, 6, 9, 8 and 7 complaints. This week there are 10.\n\nWhat do you see? Ten fits what happened before. The complaints are about different things and there is no serious case among them.\n\nThe firm wants to average nine at most, and it does.\n\nChoice: leave it. You say: “I see nothing unusual yet, but it is too early to be sure. We change nothing. I will ask the analyst for a chart with limits and look again on Monday. If more complaints are about the same thing, I will look into that.”"
     },
     "ask": [
      "r4",
      "c1"
     ]
    }
   ],
   "said": "What you hear at a client: “Something has to happen now.”",
   "recall": [
    {
     "q": "Quotes take twice as long this week as in any week of the past six months. Nobody knows why. Which reaction fits?",
     "options": [
      "Look further: someone checks what is going on by Friday",
      "Act: add an extra check on quotes from tomorrow",
      "Leave it: a higher week is simply part of the job",
      "Act: turn the planning of the quotes upside down"
     ],
     "answer": "Look further: someone checks what is going on by Friday",
     "why": "This is not ordinary, but you do not know what is going on. Stepping in is guessing, and leaving it may miss something real."
    },
    {
     "q": "Over the last fifteen weeks a crew made between 5 and 14 mistakes a week. This week there are 12, and the crew changes its order of work at once. How do you judge that reaction?",
     "options": [
      "Missed something real, as 12 is almost the highest count",
      "No mistake, because a new order of work does no harm",
      "Rightly reacted, because 12 mistakes are too many",
      "Reacted to ordinary ups and downs, as 12 is between 5 and 14"
     ],
     "answer": "Reacted to ordinary ups and downs, as 12 is between 5 and 14",
     "why": "Twelve fits the weeks before. The change costs time and can unsettle the work. If the level is too high, that belongs in an improvement project, not in a reaction to one week."
    },
    {
     "kind": "match",
     "q": "Match each case from a warehouse with the judgement that fits.",
     "pairs": [
      [
       "A week like all the others, yet a new method is brought in",
       "Reacted although there was nothing special"
      ],
      [
       "A new supplier delivers later and later and nobody looks into it",
       "Missed something real"
      ],
      [
       "An ordinary week, noted and nothing more",
       "Rightly did nothing"
      ],
      [
       "A broken printer on the packing table, replaced the same day",
       "Rightly reacted"
      ]
     ],
     "why": "Look at two things each time: was there something special, and was there a reaction? Reacting to ordinary ups and downs costs time; leaving something real lets the problem run on."
    },
    {
     "kind": "all",
     "q": "A weekly number disappoints. You have looked at it and decide not to react to it now. What do you tell your team with that? Choose all correct answers.",
     "options": [
      "What you see in the weeks before",
      "Which cause you suspect behind the number",
      "That you are changing nothing now",
      "When you will look again",
      "That next week will surely be better",
      "What would still make you look into the number"
     ],
     "answers": [
      "What you see in the weeks before",
      "That you are changing nothing now",
      "When you will look again",
      "What would still make you look into the number"
     ],
     "why": "That way everyone knows someone has looked and what comes next. You do not look for a cause when you see nothing special, and you do not know whether next week will be better."
    },
    {
     "q": "A warehouse had 9 wrong deliveries this week; in the twelve weeks before there were 6 to 12. Seven of the nine come from the new packing table. Which reaction fits?",
     "options": [
      "Leave it: nine simply fits the weeks before",
      "Look further: someone goes to that table this week",
      "Act: take the new table away before the day is over",
      "Leave it: only above twelve is there reason to look"
     ],
     "answer": "Look further: someone goes to that table this week",
     "why": "The count is ordinary, but the mistakes point to one place. That is why you also read the cases themselves. Taking the table away is guessing while you do not know what goes wrong."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "A disappointing number comes to the table. Put your steps in order.",
     "items": [
      "Put the earlier weeks beside it",
      "Choose: act, look further or leave it",
      "Say aloud what you choose and when you look again"
     ],
     "why": "First see what is ordinary, then choose, then make sure others know the choice."
    },
    {
     "kind": "best",
     "q": "The team leader says: “Seven complaints, just a normal week. I will not mention it.” What is the best answer?",
     "options": [
      "“Say it briefly: we leave it, and we look again Monday.”",
      "“Fine, then the meeting does not need to know anything.”",
      "“Change something anyway, or it looks as if it does not count.”",
      "“Make an improvement plan, one complaint is already too many.”"
     ],
     "answer": "“Say it briefly: we leave it, and we look again Monday.”",
     "close": "“Fine, then the meeting does not need to know anything.”",
     "why": "Their judgement may be right, but a choice nobody hears looks like forgetting. One sentence is enough."
    }
   ],
   "situation": {
    "scene": "Made-up situation. In the weekly meeting of a wholesaler the dispatch team leader says: “Twelve complaints, last week there were nine. From Monday we check every box twice.” You have seen the ten weeks before: between 8 and 13, and that level is good enough. The complaints have been read; there is no serious case among them. There is no chart with limits yet, but an analyst can make one.",
    "ask": "What do you say?",
    "model": "I can see you want to do something. In the ten weeks before we were between 8 and 13, so twelve is not new. Checking twice costs time every day. I would change nothing now. I will ask the analyst for a chart with limits, and on Monday we look again. If more complaints are then about the same thing, we look into it.",
    "rubric": [
     "Compares with the weeks before",
     "Says aloud which of the three reactions they choose",
     "Says when they will look again"
    ],
    "pushback": {
     "lines": [
      "Doing nothing is no answer to a customer, is it?",
      "If it is twelve again next week, you will say nothing again."
     ],
     "model": "A customer with a complaint still gets an answer, that is separate. The question is whether we change how we work. Next week we look again. If it stays higher than we are used to, I will find out what it is about and come back with that.",
     "rubric": [
      "Keeps helping the customer apart from changing the method",
      "Holds to changing nothing now",
      "Says when they will look further"
     ]
    }
   },
   "sayIt": "Explain the three reactions to a number, with the two mistakes, in 45 seconds.",
   "terms": [
    {
     "term": "Act",
     "def": "Change something in the work now."
    },
    {
     "term": "Look further",
     "def": "First find out what is going on, with a name and a date."
    },
    {
     "term": "Leave it",
     "def": "Change nothing on purpose, and say when you will look again."
    }
   ]
  },
  {
   "id": "perf.variation.nextdata",
   "gist": "Ask for an extra number only if some answer would change your decision, and write the rule down before the number arrives.",
   "title": "Do you need another number?",
   "pre": [
    {
     "q": "A manager wants one more breakdown before deciding. When does that make sense?",
     "options": [
      "When the breakdown can be made within one week",
      "When the meeting has not seen this number before",
      "When some possible answer would change the choice",
      "When more numbers make the decision easier to defend"
     ],
     "answer": "When some possible answer would change the choice",
     "why": "A number that leads to the same choice whatever it says costs time and changes nothing."
    }
   ],
   "parts": [
    {
     "id": "decision",
     "title": "Which decision hangs on it?",
     "teach": [
      "“Can you also split this by customer?” It sounds reasonable and easily costs a day of work. Ask first: which decision hangs on it? A decision is a choice someone has to make, such as: do we run a second van on Monday, yes or no. Also name who chooses, and when.\n\nIf you cannot name a decision, the question is curiosity. That is allowed, but it need not hold anyone up. Whether a number belongs on the board for good is another question: see “Choosing and retiring numbers”."
     ],
     "why": [
      "Without a decision nobody knows when enough has been found out. Each breakdown is then followed by the next."
     ],
     "simpler": [
      "Think of the weather forecast. You look at it to choose: bike or car. If you have already decided to stay home, you do not need to know when the shower comes."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "change",
     "title": "Which answer would change it?",
     "teach": [
      "Write down the answers you could get, and put behind each what you would then do. Then ask: “Does any answer change the decision?” No: decide now. Yes: weigh what waiting costs.\n\nThe question “What would you need to see to decide?” from “Getting decisions made” helps here. You also test the request itself, even when it is your own."
     ],
     "why": [
      "Going through the answers beforehand shows whether the number can do anything. Afterwards every number looks useful."
     ],
     "simpler": [
      "Suppose you are unsure about a coat. If you will buy it whatever a friend thinks, you need not ask. If their “no” would stop you, do ask."
     ],
     "pictures": [
      {
       "id": "perf.variation.nextdata.route",
       "alt": "Steps: the decision, the answers, does one change the decision, then decide now or weigh what waiting costs."
      }
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "wait",
     "title": "What waiting costs",
     "model": {
      "id": "perf.variation.nextdata.wait",
      "after": 0
     },
     "teach": [
      "Waiting for a number is not free. Count what happens meanwhile: late orders that keep piling up, an offer that lapses, people who do not know where they stand. Also count the work of making the number.\n\nPut the price of waiting next to what a wrong choice costs. If the choice is small and easy to undo, deciding now is often better. If waiting costs less, ask for the number. See “Acting under uncertainty”. How much proof a large choice needs is in “Defending the analysis at the tollgate”."
     ],
     "why": [
      "Someone who only sees the price of a mistake always finds waiting safe. Meanwhile the damage of not choosing runs on."
     ],
     "simpler": [
      "Think of a dripping tap. You could measure the drip for a month before buying a washer. Then you have a fine figure, and a month of water down the drain."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "rule",
     "title": "The rule first, then the number",
     "model": {
      "id": "perf.variation.nextdata.rule",
      "after": 0
     },
     "teach": [
      "Before the number arrives, write down an if-then rule: if this comes out, we do that, otherwise this. Add who delivers the number, when, and what you do if it falls in between or is late.\n\nHow to collect it is in “By hand, from the system or a sample?”.\n\nWith a trial you agree a stop criterion beforehand. This is the same idea for a single number: the answer points to the choice."
     ],
     "why": [
      "Once the number is in, everyone reads it towards what they already wanted. Beforehand nobody has anything to defend yet."
     ],
     "simpler": [
      "Think of two brothers rolling dice for the last piece of cake. They agree first what four or higher means. Agreeing after the throw starts a fight."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example. A maintenance firm wants to know whether it needs a second van on Monday. Someone asks for the late jobs by weekday.\n\nDecision: second van on Monday, yes or no. Answers: mostly Monday, or spread over the week. Does that change the choice? Yes. What does waiting cost? The data is in the planning system, so a few days.\n\nRule beforehand: if half or more of the late jobs fall on Monday, run the second van. Otherwise not, and then we look at the planning. The planner delivers the count on Thursday. If it is not there, the manager decides on Friday without it."
     },
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "What you hear at a client: “Let us first look at that by product group.”",
   "recall": [
    {
     "q": "A manager asks: “Can you also split the complaints by region?” What do you ask back first?",
     "options": [
      "“Over how many months should that split run?”",
      "“Which choice do you want to make with that split?”",
      "“Would you rather see it as a table or a chart?”",
      "“Have you asked customer service what they see?”"
     ],
     "answer": "“Which choice do you want to make with that split?”",
     "why": "Without a decision you do not know what the split must show, or when it is done. Period and form come after."
    },
    {
     "q": "The old printer is going in any case, because parts can no longer be bought. Someone wants to count its faults for three weeks first. What do you advise?",
     "options": [
      "Collect for three weeks first, so the decision stands stronger",
      "Count for one week, that costs less and gives a picture too",
      "Replace it now, and count the faults later as proof",
      "Replace it now, because no number will change the choice"
     ],
     "answer": "Replace it now, because no number will change the choice",
     "why": "If every answer leads to the same choice, the number adds nothing to this decision. It only costs time."
    },
    {
     "kind": "all",
     "q": "Your boss has to choose whether to hire extra people. He could first have the late orders broken down by customer, but that takes two weeks. Which costs come with waiting for that? Choose all correct answers.",
     "options": [
      "What a wrong choice would cost",
      "Late orders that keep piling up in the meantime",
      "An offer from an agency that lapses on Friday",
      "The hours that earlier breakdowns have already cost",
      "The hours needed to make the breakdown"
     ],
     "answers": [
      "Late orders that keep piling up in the meantime",
      "An offer from an agency that lapses on Friday",
      "The hours needed to make the breakdown"
     ],
     "why": "The late orders, the lapsing offer and the hours for the breakdown come with waiting. What a wrong choice costs is what you put next to them. Hours already spent are gone whether you wait or not."
    },
    {
     "q": "Breakdowns come in during the evening too. To choose whether an extra mechanic is needed then, you have them counted by time of day. What rule do you write down beforehand?",
     "options": [
      "“If many fall in the evening, we will talk about an extra mechanic.”",
      "“Once the count is in, the manager chooses with the mechanics.”",
      "“If half or more fall in the evening, we count for four more weeks.”",
      "“Ten or more evening breakdowns in four weeks: a mechanic, otherwise not.”"
     ],
     "answer": "“Ten or more evening breakdowns in four weeks: a mechanic, otherwise not.”",
     "why": "Only this rule points to a choice whatever comes out. With “many” or “the manager chooses” the discussion starts once the number is in, and counting again chooses nothing. Add who counts."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Someone asks you for an extra number, for example the late orders by customer. It takes a day’s work. Put the steps in order.",
     "items": [
      "Ask which choice hangs on it and who makes it",
      "Check whether some result of that number would change the choice",
      "If so, set what waiting costs beside what choosing wrong costs",
      "If waiting is worth it, write down what you do with each result",
      "Ask for the number"
     ],
     "why": "After each of the first three steps it may turn out that you do not need the number. You agree what each result means before asking, while nobody knows the answer yet."
    },
    {
     "kind": "best",
     "q": "A manager has to decide whether there will be a fourth shift. He says: “I decide nothing without another report.” What is the best answer?",
     "options": [
      "“Fine, I will make you as complete a report as I can.”",
      "“Which answer in that report would change your choice?”",
      "“More numbers will not help, you can simply decide now.”",
      "“Shall I ask your own manager whether she wants to decide?”"
     ],
     "answer": "“Which answer in that report would change your choice?”",
     "close": "“Fine, I will make you as complete a report as I can.”",
     "why": "That makes clear what the report must show, or that none is needed. A report that is as complete as possible takes much time, and nobody knows whether it helps the choice."
    }
   ],
   "situation": {
    "scene": "Made-up situation. At a wholesaler the operations manager has to choose on Friday: a temp for the evening shift, which starts at five, yes or no. On Monday they email you: “First give me the backlog by customer, by product and by driver for the whole year.” That is about a week of work. The system also shows what time orders were left undone; that overview takes you two days.",
    "ask": "What do you send back?",
    "model": "That is possible, but it takes a week and you want to choose on Friday. If the backlog mostly arises in the evening, the temp helps; if it arises during the day, it does not. I can get that from the system by Wednesday. If half or more arises after five, I would take the temp. Do you agree with that rule?",
    "rubric": [
     "Ties the number to Friday’s decision",
     "Asks for less, only what can change the choice",
     "Proposes an if-then rule beforehand"
    ],
    "pushback": {
     "lines": [
      "I simply want the whole picture.",
      "And if the director asks why I did not look by customer?"
     ],
     "model": "The whole picture can come later, if you want to take another decision with it. For Friday the split by customer says nothing about the evening shift. If the director asks, you can show the rule: this is what we checked, and this is what we had agreed.",
     "rubric": [
      "Does not flatly refuse the request",
      "Holds that a split by customer would not change the choice",
      "Gives the manager something to explain with"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you test whether you need another number.",
   "terms": [
    {
     "term": "If-then rule",
     "def": "An agreement written down beforehand: if this comes out, we do that."
    },
    {
     "term": "Price of waiting",
     "def": "What goes wrong or is lost while no choice is made, plus the work for the number."
    }
   ]
  },
  {
   "id": "perf.variation.threshold",
   "gist": "Start your action line at the normal variation, set it earlier or later by what misses and false alarms cost, and agree who does what.",
   "title": "Where do you set the action line?",
   "pre": [
    {
     "q": "For a weekly number that should be high, you agree a value below which someone takes a look. A missed problem costs a great deal here, a quick check almost nothing. Where do you put that value?",
     "options": [
      "Close to the average, even if there is often little to find",
      "At the target, because a week below it is not good enough",
      "Far from the average, so that an alarm is about something real",
      "At the worst week of last year, as a worse one hardly occurs"
     ],
     "answer": "Close to the average, even if there is often little to find",
     "why": "Looking for nothing costs little here, missing something costs a lot, so you would rather look too early. A target says what you want, not when something is wrong."
    }
   ],
   "parts": [
    {
     "id": "start",
     "title": "Start at the normal variation",
     "teach": [
      "An action line is the agreed value at which someone does something. For a number that should be high, it lies below the average; for complaints, above it.\n\nStart at the normal variation: the lower limit from the chart. A week rarely falls below it by chance. “Alerts without alert fatigue” explains why an alert belongs there, with one owner.\n\nAn action line is not a target. How to keep the two apart is in “Targets people believe”."
     ],
     "why": [
      "If the line sits in the middle of the noise, it often goes off for no reason and the team learns to ignore it."
     ],
     "simpler": [
      "Think of a child’s temperature. It varies over the day. You do not ring the doctor for every tenth of a degree, you do for a value that does not fit the ordinary swings."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "move",
     "title": "Earlier or later",
     "teach": [
      "Sometimes you move the line. Earlier, closer to the average: when a missed problem costs much more than a false alarm. You catch more and get alarms for nothing more often. Later, further away: when every alarm is expensive, for instance because someone from outside has to come. You get fewer alarms and see some problems later.\n\nThis is reasoning about two kinds of error, not a tested recipe with a fixed answer.",
      "The chart shows twenty weeks of on-time delivery. The long dashed line is the average, the dotted line the lower limit: 85 and 77, from the first twelve weeks and so provisional. The dash-dot line is the action line. A ring is a week below the action line. The axis starts at 70, not at zero.\n\nAbove, at 80, it goes off four times, also in two ordinary weeks. Below, at 74, only in week 15. Week 19 gives no alarm there, but is still a signal."
     ],
     "why": [
      "Each place for the line trades one mistake for the other. Which costs more differs from number to number.",
      "With the same weeks under two lines you see what you gain and what you pay for it in alarms."
     ],
     "simpler": [
      "Think of the alarm clock for a train. If missing it is very bad, you set it early and sometimes wait for nothing. If getting up early is hard, you set it later.",
      null
     ],
     "pictures": [
      {
       "id": "perf.variation.threshold.lines",
       "alt": "Twenty weeks, twice. At action line 80, weeks 13, 15, 17 and 19 fall below it, at 74 only week 15. Weeks 15 and 19 are below the lower limit."
      }
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "who",
     "title": "Who does what at the line",
     "model": {
      "id": "perf.variation.threshold.who",
      "after": 0
     },
     "teach": [
      "A line without an agreement does nothing. Write beside it: who looks, what they do first, by when, and who they report to. With an early line the first step is small, such as checking the count, because many alarms are noise.\n\nIf the action line is crossed, do what was agreed. If it is not crossed, you still ask whether there is a signal. A late line only postpones the costly step, not the search for the cause.\n\nFor a project budget with tolerances, see “Management by exception”."
     ],
     "why": [
      "Without a name and a first step the team only starts discussing whose turn it is when the alarm sounds, and the gain in time is lost."
     ],
     "simpler": [
      "Think of a fire drill. Not only the alarm is agreed, also who opens the door and who counts heads at the meeting point. Otherwise everyone looks at each other."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A supplier ships spare parts the same day, for 92 percent of orders on average; the lower limit is 84. If a part does not arrive, a machine at the customer stands still. Checking costs the planner half an hour.",
      "ask": "Where do you set the action line, and who does what?",
      "reveal": "Missing it costs far more here than half an hour for nothing, so set the line earlier, for instance at 88. Agree: the planner checks the count and the open orders on Monday, and reports to the team leader on Tuesday. Say that there will be alarms for nothing more often. A large search starts only if the planner finds something or there is a signal."
     },
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "one",
     "title": "When one case is enough",
     "teach": [
      "For a serious safety incident there is no action line. It is also serious when it only just ended well: someone could have been badly hurt. You look into it, however ordinary the month’s count is.\n\nIf someone could get hurt now, go straight to the supervisor on the floor."
     ],
     "why": [
      "A line counts how often something happens. With danger to people you do not wait until it has happened often enough."
     ],
     "simpler": [
      "Think of a stair rail coming loose. You do not wait until three people have pulled on it. The first time is reason enough to close it off and get it fixed."
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "What you hear at a client: “Just put an alarm on it as soon as we drop below target.”",
   "recall": [
    {
     "q": "A number that should be high averages 90 and does not usually drop below 82. The team wants an alarm as soon as a week falls below the target of 93. What happens then?",
     "options": [
      "The alarm goes off when things are going very badly",
      "The alarm goes off in the weeks where something really changed",
      "The alarm goes off in most of the ordinary weeks",
      "The alarm stays silent, because 93 lies above the average"
     ],
     "answer": "The alarm goes off in most of the ordinary weeks",
     "why": "The target lies above the average, so an ordinary week is mostly below it: the alarm keeps going off for nothing. Set the line at the ordinary lower edge and take the low level to an improvement project."
    },
    {
     "q": "A team agrees an action line: the value at which someone steps in. A missed problem costs little here, but every alarm stops production for an hour. Where do you set that line?",
     "options": [
      "Closer to the average, so that nothing slips through",
      "Further from the average, and you keep reading the chart",
      "At the target, so that the team stays sharp on the number",
      "Nowhere, because a costly alarm brings in far too little"
     ],
     "answer": "Further from the average, and you keep reading the chart",
     "why": "With costly alarms and cheap misses you set the line later. A week that then sets off no alarm can still differ from what is ordinary. So you keep reading the chart."
    },
    {
     "kind": "all",
     "q": "You agree an action line with a team: the value at which someone has to do something. What do you write down beside that value? Choose all correct answers.",
     "options": [
      "Who looks when the line is crossed",
      "Which cause is probably behind it",
      "What that person does first, and by when",
      "Who they report their findings to",
      "Which target the team wants to reach this year"
     ],
     "answers": [
      "Who looks when the line is crossed",
      "What that person does first, and by when",
      "Who they report their findings to"
     ],
     "why": "With a name, a first step and a report someone can start at once. You do not know the cause beforehand; you look for it once there is something. The target belongs to improving, not to the alarm."
    },
    {
     "q": "A warehouse had one incident this month, fewer than in any other month. A rack fell over, right next to a colleague. The spot is closed off. The manager wants to note it and carry on. What do you say?",
     "options": [
      "“Agreed, with one incident this is actually a good month.”",
      "“Note it, and see whether it happens again next month.”",
      "“Nobody was hurt, so adding it to the count is enough.”",
      "“We look into this one, however low the count may be.”"
     ],
     "answer": "“We look into this one, however low the count may be.”",
     "why": "Someone could have been badly hurt. The count says how often something happens, not how bad it is."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "An action line is the value at which someone does something. Match each case with the place where you put that line.",
     "pairs": [
      [
       "Missing a problem is costly, checking is cheap",
       "Earlier, closer to the average"
      ],
      [
       "Every alarm is costly, a missed week matters little",
       "Later, further from the average"
      ],
      [
       "Missing and a false alarm differ little in cost",
       "Where the ordinary ups and downs of the number end"
      ]
     ],
     "why": "Where the ordinary ups and downs end is the starting point. Only a clear difference between the cost of a miss and of a false alarm is a reason to move."
    },
    {
     "kind": "order",
     "q": "A team wants to agree at which value of a weekly number someone will do something. Put the steps in order.",
     "items": [
      "Have it worked out how low the number usually drops",
      "Check whether the costs are a reason to depart from that low point",
      "Having weighed that, fix the value at which someone has to take a look",
      "Agree who does what when the number passes that value"
     ],
     "why": "What is ordinary is your starting point. The cost of a miss and of a false alarm decide whether you move, and the agreement belongs to the value you choose."
    }
   ],
   "situation": {
    "scene": "Made-up situation. A customer service team leader says: “The target is 95 percent answered within a day. Put the action line there, then we are on top of it.” The chart of twenty weeks has an average of 92 and a lower limit of 85.",
    "ask": "What do you say?",
    "model": "With the line at 95 the alarm goes off almost every week, because you average 92. Then nobody looks at it any more. I would start at 85, or a bit higher if a late reply costs you a lot, and write down who then does what. Getting to 95 is an improvement project.",
    "rubric": [
     "Explains that a line at the target goes off on noise",
     "Starts at the variation and says when to go earlier",
     "Keeps the action line apart from improving towards the target"
    ],
    "pushback": {
     "lines": [
      "So with 85 you accept that we are below 95.",
      "I would rather be called ten times too often than once too late."
     ],
     "model": "No, 95 stays the target and we work on it through an improvement project. The action line only says when we do something special today. If you want to hear sooner, 88 is possible. Then expect some alarms that turn up nothing. Shall we agree who checks them?",
     "rubric": [
      "Keeps target and action line apart",
      "Takes the wish to know sooner seriously",
      "Names the price in false alarms"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds when you set an action line earlier or later than the lower limit.",
   "terms": [
    {
     "term": "Action line",
     "def": "The agreed value at which someone does something, separate from the target."
    },
    {
     "term": "Missed problem",
     "def": "A real change that nobody acts on."
    }
   ]
  },
  {
   "id": "perf.variation.pressure",
   "gist": "Agree beforehand what happens at the line, and judge a decision later by what was known then.",
   "title": "Deciding under pressure",
   "pre": [
    {
     "q": "A sponsor chose on good grounds, but it turned out badly. How do people often judge such a choice?",
     "options": [
      "More gently than after a good result, out of sympathy",
      "The same, as long as they know the grounds of the time",
      "More harshly than the same choice with a good result",
      "Hardly, since people would rather not discuss a bad result"
     ],
     "answer": "More harshly than the same choice with a good result",
     "why": "The result colours the judgement of the choice, even when the judge knows what the other person knew then."
    }
   ],
   "parts": [
    {
     "id": "before",
     "title": "Agree before it goes wrong",
     "teach": [
      "Under pressure people often choose differently than in a calm moment. So before the meeting, record what the sponsor will do if the number crosses the action line or shows a signal, and what they will then leave alone. One dated paragraph is enough.\n\nFirst discuss with your project lead who asks the sponsor. You know the one page and the decision log from “Getting decisions made”; here the reaction is there before the number arrives."
     ],
     "why": [
      "Beforehand the sponsor can weigh calmly. In the meeting, with a red number and an audience, the wish to be seen acting takes over."
     ],
     "simpler": [
      "Think of shopping with a list. Hungry in the shop you buy all sorts. The list you wrote after dinner keeps you to what you wanted."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "mind",
     "title": "What would change your mind?",
     "teach": [
      "If someone holds on to their view while the chart shows something else, ask: “What would change your mind?” Ask it with curiosity, not as a trap.\n\nIf they name something you can check, agree who will do it and when. If they say “nothing”, the talk is not about the numbers. Then do not push on in the room. Discuss afterwards with your project lead what you two will do."
     ],
     "why": [
      "Piling up more evidence does not help while it is unclear which evidence counts. The question lets them name it themselves."
     ],
     "simpler": [
      "Suppose a friend says their old car is fine. Arguments bounce off. Ask when they would get rid of it, and they may name the yearly inspection. You can wait for that together."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. Last month it was recorded: with on-time delivery below 80 percent the sponsor hires an extra driver. This week it is 83, inside the limits and with no long run. A large customer has grumbled, and the sponsor says: “I am hiring one anyway, my gut says it is going wrong.”",
      "ask": "What do you and your project lead do?",
      "reveal": "Calmly show the agreement: the line is 80, we are at 83 and there is no signal. You or your project lead asks: “What would change your mind, or what do you see that is not in the number?” They may know something new, such as an order on its way. If they still choose to hire, it is their decision: note what they chose and why, without blame."
     },
     "ask": [
      "r1"
     ]
    },
    {
     "id": "outcome",
     "title": "Good decision, bad outcome",
     "teach": [
      "A good decision can turn out badly and a bad one well. The outcome also depends on things nobody could know. The table sets “good decision” and “bad decision” against “good outcome” and “bad outcome”. Suppose many extra orders have been announced. The good decision is then an extra van: “extra van, on time” or “extra van, still late”. The bad one is arranging nothing on a gamble: “nothing arranged, still on time” or “nothing arranged, late”.",
      "Baron and Hershey (1988) had students judge described choices about medical matters and money gambles. They knew everything the person who chose had known. Still, with a good outcome they rated the thinking better. This is called outcome bias. These were students and cases on paper, not managers."
     ],
     "why": [
      "An outcome depends partly on chance. That is why it says too little about the choice itself.",
      "Judging by the outcome rewards luck and punishes bad luck. People then mostly learn to cover themselves."
     ],
     "simpler": [
      "Think of someone who drives after drinking and gets home safely. Nobody calls that clever. And someone who drives sober and is hit anyway did not choose wrongly.",
      null
     ],
     "pictures": [
      {
       "id": "perf.variation.pressure.four",
       "alt": "Table of good or bad decision against good or bad outcome, with an example about an extra van in each cell."
      }
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "lookback",
     "title": "Look back fairly",
     "model": {
      "id": "perf.variation.pressure.lookback",
      "after": 0
     },
     "teach": [
      "Look back in this order. First: what was known then, what had been agreed and which choices were there? Only then the outcome. Finally: should the line or the agreement change for next time?\n\nFor this you need the note from then. From memory it seems afterwards as if you could have seen it coming. Agreeing beforehand and looking back this way come from practice; we found no study for them."
     ],
     "why": [
      "The order keeps the outcome out of sight for a while, so it does not rewrite what people could reasonably think at the time."
     ],
     "simpler": [
      "Think of a referee reviewing a call. They look at what they could see at that moment, from their spot, not at what the camera behind the goal showed later."
     ],
     "ask": [
      "r3",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What you hear from senior management: “We should have seen that coming.”",
   "recall": [
    {
     "q": "You want the sponsor not to react on gut feeling to a red number later. What do you arrange with your project lead beforehand?",
     "options": [
      "A dated agreement on what they will then do and what not",
      "An explanation of noise and signal at the start of the meeting",
      "A second chart that the sponsor may put together themselves",
      "A promise that they will call you before deciding anything"
     ],
     "answer": "A dated agreement on what they will then do and what not",
     "why": "Agreed and written down beforehand, you can fall back on it together. An explanation, a chart of their own or a phone call does not settle what they will do."
    },
    {
     "q": "The sponsor wants an extra driver, but the chart of on-time delivery shows no change. You ask when he would think differently. He says: “If complaints are not going up.” What do you do?",
     "options": [
      "Show the chart once more, because it does not show a change",
      "Explain that complaints are not the same as on-time delivery",
      "Agree who checks the complaints and when they will hear",
      "Let the driver come, because his view is fixed anyway"
     ],
     "answer": "Agree who checks the complaints and when they will hear",
     "why": "He names what counts for him, and you can check it. The same chart again or an explanation passes that by. So his view is not fixed."
    },
    {
     "kind": "all",
     "q": "A planner hired no extra lorry, and by chance everything still arrived on time. Now you look back. What belongs in a fair judgement of his choice? Choose all correct answers.",
     "options": [
      "What the planner knew about the orders at that moment",
      "That it arrived on time, so the choice was good",
      "Which agreement applied about when he had to hire",
      "That a colleague would have done otherwise, looking back",
      "Which other choices were open then"
     ],
     "answers": [
      "What the planner knew about the orders at that moment",
      "Which agreement applied about when he had to hire",
      "Which other choices were open then"
     ],
     "why": "You weigh a choice by the knowledge, agreement and options of that moment. The good outcome and hindsight do not belong there."
    },
    {
     "q": "A decision of three months ago turned out badly. You lead the review with your project lead. Where do you start?",
     "options": [
      "With the note from then: what was known and agreed",
      "With what the outcome has cost in time and money",
      "With who carried the final responsibility at the time",
      "With what people remember about that decision"
     ],
     "answer": "With the note from then: what was known and agreed",
     "why": "That fixes what people could reasonably know before the outcome colours the picture. Memories shift along with what happened afterwards."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Now and then a sponsor has to choose what to do when a number turns bad. With your project lead you help him with that. Put the moments in order.",
     "items": [
      "Write down at which value he does something, and what",
      "In the meeting, put that agreement beside the new number",
      "Note what he chose and why",
      "Weeks later, first reread what he knew then, without looking at the outcome yet",
      "Only then look at the outcome and adjust the agreement if needed"
     ],
     "why": "What was recorded beforehand and at the time is later the only thing not coloured by the outcome."
    },
    {
     "kind": "best",
     "q": "After a setback the sponsor says: “That planner simply chose badly.” What is the best answer?",
     "options": [
      "“True, it went wrong, so the choice was not good.”",
      "“Nobody could know this, so it was just bad luck.”",
      "“Let us drop it, otherwise the planner feels attacked.”",
      "“Shall we first reread what the planner knew then?”"
     ],
     "answer": "“Shall we first reread what the planner knew then?”",
     "close": "“Nobody could know this, so it was just bad luck.”",
     "why": "Whether it was bad luck or a weak choice, you know only once you see what was known then. The other answers choose before looking."
    }
   ],
   "situation": {
    "scene": "Made-up situation. Last month on-time delivery stayed above the action line, with no signal in the chart, and the planner hired no extra driver, as agreed. Then a large order ran late. The sponsor says to you and your project lead: “The planner should have seen that coming.” Your project lead asks you to respond.",
    "ask": "What do you say to the sponsor?",
    "model": "I understand that order hurts. May I first bring in the agreement? The line was not crossed, there was no signal and the planner did what had been agreed. Shall we check what was known about that order then? If it could have been known, we learn from it. If not, we look at whether the line should change.",
    "rubric": [
     "Acknowledges the setback",
     "Keeps what was known then apart from the outcome",
     "Proposes looking at the agreement instead of looking for someone to blame"
    ],
    "pushback": {
     "lines": [
      "The result is what counts, that is what we are judged on.",
      "So the line was wrong and nobody did anything wrong?"
     ],
     "model": "The result certainly counts, which is why we want to know what to do differently next time. Whether the line was in the wrong place, I do not know yet. One late order can happen with a good line too. Let us see what was known then and decide after that whether to move it.",
     "rubric": [
      "Takes the pressure on results seriously",
      "Draws no conclusion from one outcome",
      "Names a concrete next step"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds why you do not judge a decision by its outcome.",
   "terms": [
    {
     "term": "Outcome bias",
     "def": "Thinking a choice better or worse because of how it turned out."
    },
    {
     "term": "Look back",
     "def": "Afterwards, checking what was known and agreed, and what to do differently next time."
    }
   ]
  }
 ]
};
