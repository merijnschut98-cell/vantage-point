// speak.structure, written by scripts/speakwire.mjs from docs/superpowers/content/drafts/speak.structure/: change it there and run the script.
export default {
 "lessons": [
  {
   "id": "speak.structure.first",
   "gist": "Use your first sentence to answer what the other person wants to know, then give one reason, and stop.",
   "title": "Your answer in the first sentence",
   "pre": [
    {
     "q": "On the stairs your manager asks: “Will we make Friday?” You know it will be Tuesday. How do you start?",
     "hint": "Ten steps from now she is upstairs. What does she want to know by then?",
     "options": [
      "“We’re still waiting for data from the supplier.”",
      "“Good question, there’s a lot to do before Friday.”",
      "“No, Friday won’t work. It’ll be Tuesday.”",
      "“It’s like this: last week something went wrong.”"
     ],
     "answer": "“No, Friday won’t work. It’ll be Tuesday.”",
     "why": "She asked if it will be Friday, and now she knows. The supplier is a good reason, but it goes after that. Start with it, and she has to guess whether it is a yes or a no."
    }
   ],
   "parts": [
    {
     "id": "sentence",
     "title": "Yes or no first",
     "teach": [
      "“Will we make Friday?” You begin: “Well, the supplier was going to send it yesterday, and then he rang to say…” Your manager waits. Is that a yes or a no?\n\nTurn it round: answer first, then one reason. “No, it’ll be Tuesday. The supplier isn’t sending it until Monday.” Done. If she wants more, she will ask.\n\nFor a whole story you know this from Projects, from “Communicating with stakeholders”. Here it is about that one sentence on the stairs."
     ],
     "why": [
      "Readers of a vague text remembered more when they got a title or picture first (Long and Spooner, 2010). That was reading, not talking. From practice: once you know the answer, the reason makes sense sooner."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Ruud, head of planning, asks Iris: “Can the new roster start on Monday?”\n\nFirst try: “We tested it with two departments, and in purchasing we saw…” Ruud still knows nothing.\nSecond try: “Sure.” Ruud puts it in the plan, and in purchasing it gets stuck.\nThird try: “Yes, for two of the three departments. Purchasing follows a week later, because their working hours aren’t right yet.”\n\nRuud says: “Then I’ll ring purchasing.”"
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "behind",
     "title": "The question behind the question",
     "teach": [
      "“Are you busy?” It sounds like friendly interest. Often your colleague wants to know if you can take something on.\n\nIf you hear a question behind the question, answer that one: “I can fit in one more small job this week.” If you’re not sure, say what you think you hear: “Are you asking if I can take something over?”\n\nDon’t spend long guessing. If someone asks yes or no, say yes or no first."
     ],
     "why": [
      "Answer the literal words neatly, and he still has to come out with his real question. Asking what he means costs you one sentence."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "unknown",
     "title": "When you don’t know yet",
     "teach": [
      "You don’t know yet if Friday will work. Then that is your answer: “I don’t know yet. I’m ringing the supplier at three, and I’ll tell you right after.”\n\nDon’t say yes because she would like to hear it. And don’t start with everything you do know. She would listen for a minute to an answer that never comes."
     ],
     "why": [
      "With a time in it she can get on: she knows when she will hear something and doesn’t have to chase you."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "say",
     "title": "Say it in fifteen seconds",
     "teach": [
      "Think of something that has to be finished this week. Your manager asks: “Will we make Friday, yes or no?”\n\nSay yes, no, or when you will know. Then one reason. Stop.\n\nListen back and notice the bit before your answer. Then record it once more, without that bit."
     ],
     "why": [
      "“Well”, “look”, “the thing is”: while you’re talking you hardly notice words like that. In your recording you do."
     ],
     "voice": {
      "kind": "free",
      "seconds": 15,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "coreFirst",
       "thenQuiet"
      ],
      "compare": "previous"
     },
     "ask": [
      "r3",
      "r4"
     ]
    }
   ],
   "said": "What you hear managers say: “Yes or no? You can tell me the rest in a minute.”",
   "recall": [
    {
     "q": "A colleague from sales asks: “Can my client come and see the line on Wednesday?” There is maintenance that day. What do you say?",
     "hint": "He has the client on the other line. What can he pass on after your first words?",
     "options": [
      "“No, not Wednesday. The line runs again on Thursday.”",
      "“There’s maintenance on Wednesday, it’s been planned for ages.”",
      "“Nice that he’s coming! How many people will he bring?”",
      "“I’d have to look into that, it’s a busy week for us.”"
     ],
     "answer": "“No, not Wednesday. The line runs again on Thursday.”",
     "why": "He asked if it was possible, and he hears straight away that it isn’t. The maintenance is true, but it leaves him to work out whether the client can still come."
    },
    {
     "q": "You have been standing by the line with a stopwatch for an hour. The shift leader asks: “How long will you be here?” You don’t know why he asks. What is the best answer?",
     "kind": "best",
     "hint": "Two things could be going on. Which sentence gets you to both?",
     "options": [
      "“That depends on what happens on the line this afternoon.”",
      "“Until three or so, then I’ll have enough readings.”",
      "“I’m nearly done, I’ll be out of your hair in a bit.”",
      "“Until three or so. Am I in your way, or is it all right?”"
     ],
     "answer": "“Until three or so. Am I in your way, or is it all right?”",
     "close": "“Until three or so, then I’ll have enough readings.”",
     "why": "He gets his time, and he can say what is going on. Giving your readings as the reason is a good answer too, if all he wants is the time. But you don’t know that here."
    },
    {
     "q": "Your manager rings: “Do those new pallets fit in our rack?” You haven’t measured it yet. What do you say?",
     "hint": "She has to tell the supplier something soon. What helps her with that?",
     "options": [
      "“I think so. The supplier says it’s a fairly common size.”",
      "“I don’t know yet. I’ll measure tomorrow and ring you by noon.”",
      "“The rack is a bit older and the pallets are new, so it could go either way.”",
      "“I can’t say much about the pallets, they came in yesterday.”"
     ],
     "answer": "“I don’t know yet. I’ll measure tomorrow and ring you by noon.”",
     "why": "Now she knows where she stands, and when she will hear more. “I think so” sounds helpful, but she may pass it on as if it were settled."
    },
    {
     "q": "The client asks: “Is the presentation ready?” In which answers does he hear that in the first sentence? Pick every correct answer.",
     "kind": "all",
     "hint": "Suppose the connection drops after each first sentence. Does he know?",
     "options": [
      "“All but one page. I’m getting that from Ruud this afternoon.”",
      "“I was still working on it late last night. It looks great.”",
      "“No, the May figures are missing. Tomorrow it will be.”",
      "“It’s a hard story to keep short. Nearly there.”",
      "“Yes, it’s in the project folder. Have a look.”"
     ],
     "answers": [
      "“All but one page. I’m getting that from Ruud this afternoon.”",
      "“No, the May figures are missing. Tomorrow it will be.”",
      "“Yes, it’s in the project folder. Have a look.”"
     ],
     "why": "Yes, no and “all but one page” are all answers. In the other two the first sentence is about you or about the story, and he has to wait a little longer."
    },
    {
     "q": "In your recording you hear: “Well, look, the thing is: we’ll make it, because the last test worked.” What do you leave out the second time?",
     "hint": "Take away one bit at a time. When does your manager miss nothing?",
     "options": [
      "The reason, because she didn’t actually ask for it",
      "“The last”, because she doesn’t know how many tests",
      "The bit before “we’ll make it”: it says nothing yet",
      "Nothing, because a start like that sounds friendlier"
     ],
     "answer": "The bit before “we’ll make it”: it says nothing yet",
     "why": "Without “well, look, the thing is” your sentence starts at the answer. The reason can stay: it is short and she can use it."
    }
   ],
   "practice": [
    {
     "q": "Which question is probably behind it? Match them.",
     "kind": "match",
     "hint": "For each one, think of the moment someone asks it. What is he worried about?",
     "pairs": [
      [
       "“What does a day with you lot cost, actually?”",
       "Am I getting enough for this?"
      ],
      [
       "“Have you done this before?”",
       "Can I leave this to you?"
      ],
      [
       "“How much longer will your project take?”",
       "Who does this once you’re gone?"
      ]
     ],
     "why": "You can’t be sure. So give a short answer to the question itself first, and then check what you think you hear."
    }
   ],
   "situation": {
    "scene": "In the canteen the plant manager asks: “Is that study of yours finished yet?” She will have the report on Wednesday, because two charts aren’t right yet. The outcome is already certain. This afternoon she talks to her director.",
    "ask": "What do you say?",
    "model": "“No, you’ll have the report on Wednesday, because two charts aren’t right yet. The outcome is certain, though. Do you need it for this afternoon?”",
    "rubric": [
     "Your first sentence says if it is finished, or when",
     "You give one reason at most",
     "You pick up on her meeting this afternoon"
    ]
   },
   "sayIt": "What were you asked at work today? Say your answer again, now in one sentence with one reason.",
   "terms": [
    {
     "term": "answer first",
     "def": "Your first sentence answers the question; your reason comes after it."
    },
    {
     "term": "question behind the question",
     "def": "What someone really wants to know when he asks something else."
    }
   ]
  },
  {
   "id": "speak.structure.prep",
   "gist": "With PREP you give an opinion in four steps: point, reason, an example that shows that reason, and your point again.",
   "title": "Thirty seconds with PREP",
   "pre": [
    {
     "q": "In a meeting someone asks if new planners should spend a week on the shop floor first. You say: “Yes, I just think that’s important.” What does the other person miss most?",
     "hint": "Suppose you hear it yourself and you have doubts. What would you ask?",
     "options": [
      "An introduction, so that he knows the subject first",
      "A why, with something you have seen yourself",
      "A proviso, because others may see it differently",
      "A calmer tone, because this sounds rather strict"
     ],
     "answer": "A why, with something you have seen yourself",
     "why": "He knows what you think now, but he can’t do anything with it. With a reason and something that really happened, he can think along or push back."
    }
   ],
   "parts": [
    {
     "id": "steps",
     "title": "Point, reason, example, point",
     "teach": [
      "“Should new planners spend a week on the shop floor first?” Everyone looks at you. One sentence is a bit thin now.\n\nPREP gives you an order: point, reason, example, point. You say what you think and why. Then something that really happened. And you end where you began.\n\nYou don’t name the steps. Nobody in a meeting says: “And now for my reason.”"
     ],
     "why": [
      "With the order fixed, you don’t have to work out what comes next while you talk. That is what trainers find in practice, not research. Who came up with PREP, we don’t know."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. In that meeting Iris says:\n\n“Yes, let them spend a week on the floor first. (point)\nThen they understand why an order sometimes can’t be done. (reason)\nIn my first month I planned two orders in a row that needed the same mould. On my screen it was fine. By the line everyone stood waiting. (example)\nSo: a week on the floor first, and only then planning.” (point)\n\nThat easily fits in thirty seconds."
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "proof",
     "title": "Does your example show your reason?",
     "teach": [
      "Iris could also have said: “Ruud spent a week there last year, and he loved it.” Good for Ruud, but her reason was that planners then understand why an order can’t be done.\n\nIn a fitting example you see the reason happen. In your head, stick your reason on the end: “…and then he understood why that order couldn’t be done.” Does it sound odd? Find another example.\n\nAnd don’t make it bigger than it is. Once is once."
     ],
     "why": [
      "If your example is about something else, people carry on about that. Before you know it, the meeting is about Ruud."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "round",
     "title": "A round of PREP",
     "teach": [
      "Your turn, in a round of PREP. The question: should managers spend most of their time on the shop floor?\n\nPick a side, even if you’re in two minds. Then look for your example first: something you saw at a client or in the office. Often that gives you your reason too."
     ],
     "why": [
      "A reason without an example is quickly made up, and then you’re stuck with big words. Start from something you saw, and you already have something to tell."
     ],
     "drill": {
      "id": "prep",
      "promptId": "opinion:o03"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "thirty",
     "title": "Finish on your point",
     "teach": [
      "“So yeah… that’s it, more or less.” That is how many opinions end. Say your point once more instead, in nearly the same words, and then be quiet.\n\nRecord yourself. The question: is half an hour enough for most meetings? You have thirty seconds.\n\nListen back. Do you hear the same point in your last sentence as in your first?"
     ],
     "why": [
      "With your point at the end, everyone hears that you’re done. Without it they wait for the rest, or it is your example that sticks and not your opinion."
     ],
     "voice": {
      "kind": "free",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "coreFirst",
       "endPoint",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "What you hear in a meeting: “OK, so that’s what you think. But where have you seen it?”",
   "recall": [
    {
     "q": "Someone asks: “Do we really need to ring the client every week?” Put the answer in the order of PREP.",
     "kind": "order",
     "hint": "First find the sentence that is an answer even without the others.",
     "items": [
      "“Yes, ring him every week, even when nothing is going on.”",
      "“Then he hears things from us and not from someone else.”",
      "“In April he read in the haulier’s email that his order was late.”",
      "“So: ring him every week, even if it’s two minutes.”"
     ],
     "why": "First what you think, then why, then the time it went wrong. With “so” you come back to your point."
    },
    {
     "q": "You think operators should count their own rejects. Your reason: people trust a number they counted themselves. Which example fits?",
     "hint": "Stick this on the end of each: “…and that’s why they trust the number.”",
     "options": [
      "“On line 2 they count themselves. It takes five minutes a shift.”",
      "“On line 2 the number hangs by the machine, next to the coffee.”",
      "“On line 2 rejects have gone down since they got a new mould.”",
      "“On line 2 they count themselves. No one there says: that’s wrong.”"
     ],
     "answer": "“On line 2 they count themselves. No one there says: that’s wrong.”",
     "why": "Here you see the reason happen: they count for themselves, and the doubt has gone. Five minutes a shift is a fine example too, but for another reason: that it takes little time."
    },
    {
     "q": "You tell people about an order that was entered twice. A colleague says: “Yes, well, that happened once.” You don’t know if it happens more often. What is the best answer?",
     "kind": "best",
     "hint": "He has a point. What do you know, and what don’t you know yet?",
     "options": [
      "“True. It shows how it goes wrong; I’ll check how often.”",
      "“True, but that one time did cost us half a day.”",
      "“I hear others mention it, so it’s probably more often.”",
      "“It’s the idea that matters to me, not that one order.”"
     ],
     "answer": "“True. It shows how it goes wrong; I’ll check how often.”",
     "close": "“True, but that one time did cost us half a day.”",
     "why": "You agree with him, and you say what your example does show. The half day is a strong answer when once is already too much. Here he wants to know if it happens more often."
    },
    {
     "q": "You think managers should be on the shop floor more. Your example: on a walk round, a manager saw a puddle that everyone had been stepping around for a week. Which reason goes with it?",
     "hint": "What does that puddle show that you wouldn’t have heard in the office?",
     "options": [
      "“Then they get to know the people on the floor.”",
      "“Then managers see what no one has reported.”",
      "“Then people find it easier to ask them things.”",
      "“Then managers need to read fewer reports.”"
     ],
     "answer": "“Then managers see what no one has reported.”",
     "why": "Everyone stepped around it and no one said a word: that is what the puddle shows. The other reasons may well be true, but they need a different example."
    },
    {
     "q": "You began with: “Hang the instruction on the machine, not in a folder.” Which sentences bring you back to that point? Pick every correct answer.",
     "kind": "all",
     "hint": "Suppose someone walks in at your last sentence. Does he know what you want?",
     "options": [
      "“Well, that’s sort of how I look at it.”",
      "“So: hang it up, right where you need it.”",
      "“And that folder is three years old, by the way.”",
      "“But maybe you see that point quite differently.”",
      "“That’s why I’d put it on the machine.”"
     ],
     "answers": [
      "“So: hang it up, right where you need it.”",
      "“That’s why I’d put it on the machine.”"
     ],
     "why": "In these two you hear again what you want. The old folder is a new point, and the other two are about your doubts. If you want to hear what others think, ask after your point, in a separate sentence."
    }
   ],
   "practice": [
    {
     "q": "Your sixteen-year-old nephew knows PREP too: “I want to stay until one. Then I can cycle home with the others. Last time I had to leave at eleven and I cycled alone.” Which sentence finishes it?",
     "hint": "His dad is about to say something. What should he hear last?",
     "options": [
      "“And in my class everyone is allowed to, just ask.”",
      "“And around eleven it’s just starting to be fun there.”",
      "“So can I stay till one? Then I’ll ride with the others.”",
      "“So what do you think is a normal time, Dad?”"
     ],
     "answer": "“So can I stay till one? Then I’ll ride with the others.”",
     "why": "He comes back to what he wants. His class and the fun are new reasons, and they invite a new argument. With “what do you think is a normal time” he gives his point away."
    }
   ],
   "situation": {
    "scene": "In a team meeting your project leader asks: “Should a second person always look at a report before it goes to the client?” Last month your report said 4.5 percent where it should have said 45. A colleague spotted it in time.",
    "ask": "Give your opinion in about thirty seconds, with PREP.",
    "model": "“Yes, let a second person look at it. You easily read past a mistake in your own text, because you know what should be there. Last month mine said 4.5 percent where it should have said 45. I had read it three times; a colleague saw it at once. So: a second pair of eyes first, and only then send it.”",
    "rubric": [
     "Your opinion is in your first sentence",
     "Your example shows your reason, and not something else",
     "Your last sentence brings your point back"
    ]
   },
   "sayIt": "What did you agree or disagree with at work this week? Say it in four sentences: point, reason, example, point.",
   "terms": [
    {
     "term": "PREP",
     "def": "An order for an opinion: point, reason, example, point."
    },
    {
     "term": "fitting example",
     "def": "An example in which you see the reason happen that you just gave."
    }
   ]
  },
  {
   "id": "speak.structure.pick",
   "gist": "Choose the order of your story by what the other person wants to know, and drop it when one sentence will do.",
   "title": "Which frame fits?",
   "pre": [
    {
     "q": "A team leader asks: “What’s going on at the gate?” You begin: “I think we should work with fixed times, because…” Why do you lose him?",
     "hint": "Put his question and your first sentence side by side.",
     "options": [
      "You give an opinion, and he doesn’t know what’s going on",
      "You start with yourself, and that sounds a bit stubborn",
      "You name a solution that may not be feasible just yet",
      "You give a reason before he has asked you for one"
     ],
     "answer": "You give an opinion, and he doesn’t know what’s going on",
     "why": "For an opinion this is a fine start. But he asked for news. First he has to know what is happening at the gate, and only then can he do something with your idea."
    }
   ],
   "parts": [
    {
     "id": "four",
     "title": "What does he want to know?",
     "teach": [
      "PREP fits when someone asks what you think. Often he wants to know something else, and then another frame fits: a fixed order for your story.\n\nWhat have you been through? STAR, from “Say what you did”: situation, task, action, result.\nWhat is going on? What, so what, now what.\nWhat do you suggest? Problem, solution, benefit.\n\nSo listen to the question first. Your favourite order can wait."
     ],
     "why": [
      "Matt Abrahams, who teaches at Stanford, recommends orders like these: you know how you will say it, and can think about what. That is his advice, not an experiment."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "news",
     "title": "What, so what, now what",
     "teach": [
      "“There were four lorries waiting at the gate this morning.” And? News alone is no use to anyone.\n\nSo what: what does this listener notice of it? For the warehouse it is a rush at half past seven. For the planner it is a run that leaves late. Here you choose, person by person.\n\nNow what: what are you going to do, or what do you want from him?"
     ],
     "why": [
      "The three questions come from education, from Terry Borton (1970), as a help for looking back on an experience. For updates at work we use them because they’re handy."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. For two weeks now, four lorries have stood at the gate at seven. The warehouse opens at half past. Because of that the first run leaves half an hour late. Reception gets angry drivers on the phone.\n\nYou bump into Ruud, the head of planning. He asks: “Is something up at the gate?”",
      "ask": "What do you tell Ruud? And what do you leave out?",
      "reveal": "“Yes, for two weeks now four lorries have been waiting at seven for the warehouse to open. That’s why your first run leaves half an hour late. I’m asking the warehouse today if someone can start at seven. You’ll hear from me by four.”\n\nYou leave out the angry drivers: Ruud doesn’t notice them. At reception, that would be exactly your “so what”."
     },
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "same",
     "title": "Same facts, different question",
     "teach": [
      "You can tell four stories about those lorries. “What do you think of fixed times?” “Have you solved this before?” “What’s going on?” “What do you suggest?” The facts are the same, your first sentence isn’t.\n\nSometimes two fit: your news has a proposal in it as well. Then look at what he has to do next. Know something, or say yes?",
      "And sometimes none fits. “Are they there now?” simply gets “yes, three”. A frame would turn that into a speech.\n\nIf there is danger, you shout. That is no time to think about the order."
     ],
     "why": [
      "Your first sentence follows from the question. Start a different kind of story, and the other person is looking for the answer while you talk on.",
      "A short answer to a short question can be over in a moment. That leaves him time for whatever else he wanted to ask."
     ],
     "ask": [
      "r3",
      "r4",
      "c0"
     ]
    },
    {
     "id": "round",
     "title": "Choose, and talk",
     "teach": [
      "Now a round of Structure frames, about a stand-up at a client. If you’re further along in that drill, you choose the order yourself. First think who you’re talking to and what they want to know next.\n\nDo you notice halfway that you chose the wrong one? Don’t start again. Finish your sentence and go to the part the other person needs."
     ],
     "why": [
      "You often notice a wrong choice only while talking: the next step won’t come. Better here than at the client’s."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f03"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "What an experienced colleague might tell you: “Nice story. But that’s not what he asked.”",
   "recall": [
    {
     "q": "Four people ask you something. Match each question to the order that fits.",
     "kind": "match",
     "hint": "For each question, first say in one word what he wants to hear.",
     "pairs": [
      [
       "“Would you let everyone work from home on Fridays?”",
       "Point, reason, example, point"
      ],
      [
       "“Tell me about a job that went badly at first.”",
       "Situation, task, action, result"
      ],
      [
       "“I saw an email about the move. What’s happening?”",
       "What, so what, now what"
      ],
      [
       "“You had an idea for that overfull archive?”",
       "Problem, solution, benefit"
      ]
     ],
     "why": "Would you: an opinion. Tell me about: something you’ve been through. What’s happening: news. An idea: a proposal."
    },
    {
     "q": "From Monday the side entrance is closed for three weeks. You tell the head of reception. Which sentence is her “so what”?",
     "hint": "In your mind, spend an hour with her on Monday morning.",
     "options": [
      "“They’re putting in a new floor, and it needs time to dry.”",
      "“Could you have a sign put up near the car park?”",
      "“It was in last week’s email to reception.”",
      "“Visitors will be standing at a door that won’t open.”"
     ],
     "answer": "“Visitors will be standing at a door that won’t open.”",
     "why": "This is what she will notice. The new floor is the cause. The sign is a good next step, but without this sentence she doesn’t know why."
    },
    {
     "q": "You ring a colleague in IT. Put your sentences in the order what, so what, now what.",
     "kind": "order",
     "hint": "Which sentence only makes sense once you know the other two?",
     "items": [
      "“This morning the badge reader at the main door refuses half the badges.”",
      "“So there are twenty people queueing outside right now.”",
      "“Can you restart it? I’ll let them in through reception for now.”"
     ],
     "why": "First what is happening, then what it means, then what you do and what he can do. Start with the request, and he will ask at once: why?"
    },
    {
     "q": "You spent a day with the cleaning team. The facilities manager asks: “So, do I need to change the schedule?” What is the best first sentence?",
     "kind": "best",
     "hint": "What kind of question is this: what you saw, or what you make of it?",
     "options": [
      "“The bins are emptied twice a day, even when they are empty.”",
      "“Yes, drop the midday round, because the bins are empty then.”",
      "“The schedule was made when twice as many people sat here.”",
      "“I joined the team from six, and one thing struck me at once.”"
     ],
     "answer": "“Yes, drop the midday round, because the bins are empty then.”",
     "close": "“The bins are emptied twice a day, even when they are empty.”",
     "why": "He asks for your judgement, so that is where you start. The sentence about emptying twice is a strong start if he asks what you saw. Now he has to work out for himself what you make of it."
    },
    {
     "q": "The director puts his head round the door: “Is that mess at the gate sorted today?” Not today; from tomorrow someone starts at seven. What do you say?",
     "hint": "His hand is still on the door handle.",
     "options": [
      "“Nearly. The warehouse has worked hard on it today.”",
      "“At seven there were four lorries, and it hit the first run.”",
      "“No, tomorrow. From then on someone starts at seven.”",
      "“Have you got a minute? I’ll tell you the story of the gate.”"
     ],
     "answer": "“No, tomorrow. From then on someone starts at seven.”",
     "why": "He asks a short question and has little time. The story about the lorries and the run is neatly built, but afterwards he still doesn’t know if it is sorted."
    },
    {
     "q": "You’re telling Ruud how you solved the queue at another client. Halfway he says: “Yes, but what do you want to do here?” What do you say?",
     "hint": "Which part of your story is still useful to him now?",
     "options": [
      "“Two more sentences, and you’ll see why I’m telling you.”",
      "“Here I’d give the early runs a fixed time.”",
      "“Sorry, let me start again, then it will be clearer.”",
      "“It took a month over there, you should know that.”"
     ],
     "answer": "“Here I’d give the early runs a fixed time.”",
     "why": "His question is now what you suggest, so that is where you go. Starting again feels tidy, but he would hear the beginning twice and wait even longer."
    }
   ],
   "practice": [
    {
     "q": "At her birthday your gran asks: “So what do you actually do all day?” Which answer do you give?",
     "hint": "Tomorrow she wants to be able to tell the neighbour.",
     "options": [
      "“I watch the work in factories and, with the people there, find handier ways.”",
      "“I’m a junior consultant. I help clients with Lean.”",
      "“The situation was that a client missed its delivery times, and my task was…”",
      "“It really differs from day to day, Gran. Yesterday I was at a client’s.”"
     ],
     "answer": "“I watch the work in factories and, with the people there, find handier ways.”",
     "why": "She can pass this on. Your job title is right, but she would need a dictionary for it. And save STAR for a job interview, not for over the birthday cake."
    }
   ],
   "situation": {
    "scene": "You’re walking out with the site manager of a food factory. He asks: “Seen anything this week?” The evening shift isn’t using the new scales, because they stand too far from the line. They still weigh on the old ones, and those don’t pass on any figures. You want to move the new ones closer tomorrow, with the shift leader.",
    "ask": "Choose your order and say it in four sentences at most.",
    "model": "“Yes, the evening shift isn’t using the new scales, because they’re too far from the line. So you’re missing the evening figures. I’d like to move them closer tomorrow, with the shift leader. Is that all right with you?”",
    "rubric": [
     "You start with what is going on, not with what you think",
     "You say what he himself notices of it",
     "You end with what happens now"
    ]
   },
   "sayIt": "Take one thing from work today. Tell it as news first, and then as a proposal. Do you hear your first sentence change?",
   "terms": [
    {
     "term": "frame",
     "def": "A fixed order for what you’re going to tell."
    },
    {
     "term": "so what",
     "def": "The part of your news where you say what this listener will notice of it."
    }
   ]
  },
  {
   "id": "speak.structure.mt",
   "gist": "Take the management team to one decision in two minutes, and let go of your build-up when they need something else.",
   "title": "Two minutes for the management team",
   "pre": [
    {
     "q": "You get two minutes with the management team and need a decision. Everyone at the table knows your project. Where does most of the time go?",
     "hint": "What don’t they know yet when they sit down?",
     "options": [
      "Why the project started, so that everyone is back in it",
      "How you measured, so that they trust your figures",
      "What went well, so that they decide in a good mood",
      "What has changed, and what you need from them now"
     ],
     "answer": "What has changed, and what you need from them now",
     "why": "They know how it began. What has changed is why you’re here today. If they have doubts about how you measured, they will ask; so have that answer ready."
    }
   ],
   "parts": [
    {
     "id": "build",
     "title": "From known to decision",
     "teach": [
      "For a colleague, what, so what, now what is enough. A management team also has to choose, and then SCQA helps: situation, complication, question, answer.\n\nThe first three are Barbara Minto’s. You know them from Projects, from “Writing the proposal”. On paper you explain the situation. Here it gets one sentence, because they know it already.",
      "“In May the lab released a batch within three days. With the new sauces it’s back to five. Do we wait until the lab gets used to them, or do we help now? I advise helping: an extra analyst two days a week for four weeks, from Monday.”\n\nThe second sentence is the complication: it is why there is something to choose today. In the last one you hear who, how much and from when. That is something they can say yes to."
     ],
     "why": [
      "A long situation feels safe, because no one disagrees with it. But your two minutes keep running.",
      "At “we should support the lab better” everyone nods, and then nothing happens. It takes a name, a number and a date before anyone can say yes or no."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "order",
     "title": "Decision first or last?",
     "teach": [
      "With SCQA your advice comes last. In Projects, in “In front of the board”, you start with the decision instead. So which is it?\n\nIf they know there is something to choose, start with the decision: “I need an extra analyst today, for four weeks.” Only then say why.\n\nIf your request comes out of the blue, first give one sentence of situation and one of complication. When in doubt, the decision goes first: anyone who misses the build-up will ask for it."
     ],
     "why": [
      "Without a cause, a decision sounds like an order at a counter. If they know the cause, they’re waiting for you to say what you want. This is a judgement from practice."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "round",
     "title": "A round for the management team",
     "teach": [
      "Now a round of Structure frames: you update a management team on lead time.\n\nFirst think of your sentence with the decision: what, how much, from when. Then the sentence you start with. What has to go in between is less than you think."
     ],
     "why": [
      "If you know where you’ll end up, you dare to cut on the way there. If you begin at the beginning, your time is often gone before your request."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f45"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "drop",
     "title": "When they interrupt you",
     "teach": [
      "You’re at your second sentence, and the director asks: “What does that analyst cost?” Give the figure, now. Then one sentence back to your decision: “About 3,000 euros. Can she start on Monday?”\n\nWith “I’ll come to that” you save your build-up, not your decision. He is waiting for that figure.",
      "Sometimes your whole story has to go. If the head of the lab says: “My people can’t take any more”, then that is the subject now. Respond to it and ask what she needs. Your update can go in an email.\n\nA frame is there to help you talk. They don’t need you to finish it."
     ],
     "why": [
      "Someone who interrupts you lets you hear what is on his mind. That is worth more than the sentence you had prepared.",
      "If you talk on about figures when someone says things are too much, they’ll remember that, and not your figures."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. You’re asking the management team to try fixed times for the four early lorries, for six weeks.\n\nAfter two sentences the director says: “Fixed times? We tried that three years ago. It was no good.” You know from Ruud that it covered every run back then, all day long.",
      "ask": "What do you say? And what do you do with the rest of your story?",
      "reveal": "“True, and back then it covered every run. This is about the four earliest ones, for six weeks. Can I start on Monday?”\n\nHe is right, you name the difference, and you ask for your decision. The rest of your story stays where it is.\n\nDidn’t you know about three years ago? Say so, and ask what went wrong then. If you pretend you knew, he’ll notice."
     },
     "ask": [
      "r4",
      "c0"
     ]
    },
    {
     "id": "reply",
     "title": "Two minutes, with an interruption",
     "teach": [
      "Now out loud. In spring the leaks in the compressed air were repaired, and consumption went down. Since the summer it has been rising again, because no one looks for new leaks.\n\nThis is the decision you want: a mechanic looks for leaks half a day a month, from January.\n\nThe facts stay on screen. Update the management team in a minute at most and ask for that decision. Then someone cuts in. Answer him first, and then go back to your decision."
     ],
     "why": [
      "You can practise an update in front of the mirror. Getting back to your decision after someone pulls you out of your story takes a round like this."
     ],
     "voice": {
      "kind": "reply",
      "text": "Spring: leaks repaired, consumption down. Since the summer: consumption up, no one looks for new leaks. Decision: a mechanic looks for leaks half a day a month, from January.",
      "lines": [
       "You had something on the compressed air. The leaks were repaired in spring, and still we’re using more again. You’ve got two minutes.",
       "Hang on. A mechanic looking for leaks every month? They were repaired, weren’t they? So why are we back here?"
      ],
      "seconds": 120,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "decisionSaid",
       "heldLine",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "What you might hear a director say: “Good story. So what do you want from us now?”",
   "recall": [
    {
     "q": "You’re updating the management team on the help desk. Put your sentences in the order situation, complication, question, answer.",
     "kind": "order",
     "hint": "Which sentence could they have told you themselves? Start there.",
     "items": [
      "“In March the help desk solved most questions the same day.”",
      "“Since the new laptops, questions have been waiting three days.”",
      "“Do we wait for it to die down, or do we add someone?”",
      "“I advise one extra intern, until the end of February.”"
     ],
     "why": "You begin with something familiar, then something changes, and the question follows from that. Your advice answers it, with a number and an end date."
    },
    {
     "q": "You’re closing your update on the lab. To which sentence can the management team say yes or no today?",
     "hint": "Suppose they say yes. Who then does something different on Monday?",
     "options": [
      "“I suggest we really help the lab better in the coming months.”",
      "“I suggest Iris helps out one day a week, from the first of March.”",
      "“I’d like to hear from you how we take this forward together.”",
      "“I want the lab to be as quick as it used to be by the summer.”"
     ],
     "answer": "“I suggest Iris helps out one day a week, from the first of March.”",
     "why": "Who, how much and from when: that is something they can decide on. As quick as it used to be is a fine goal, but after their yes no one knows what to do."
    },
    {
     "q": "Last month the management team asked you to compare two places for the archive. Today you’re back, with the same people at the table. What is the best first sentence?",
     "kind": "best",
     "hint": "What have they been waiting for all month?",
     "options": [
      "“Last month you asked me to compare two places for the archive.”",
      "“Both places have their advantages, and I’ll go through them with you.”",
      "“I advise the north site, and I need your approval for that today.”",
      "“The archive is quite a bit bigger than most of us thought it was.”"
     ],
     "answer": "“I advise the north site, and I need your approval for that today.”",
     "close": "“Last month you asked me to compare two places for the archive.”",
     "why": "They know there is something to choose, so the advice can go first. The sentence about last month is better when there are new people at the table: they would miss the reason."
    },
    {
     "q": "Since September there has been a dedicated mechanic at night, as a trial. The management team knows that. You have two minutes and want the trial to go on. Which sentences do you keep? Pick every correct answer.",
     "kind": "all",
     "hint": "Cut a sentence and see if they can still choose.",
     "options": [
      "“Since September there’s been a mechanic at night.”",
      "“The breakdown form took us three weeks at first.”",
      "“The day shift now borrows him two nights a week.”",
      "“The shift leaders have been a real pleasure to work with.”",
      "“I’m asking you: keep him on nights until March.”"
     ],
     "answers": [
      "“Since September there’s been a mechanic at night.”",
      "“The day shift now borrows him two nights a week.”",
      "“I’m asking you: keep him on nights until March.”"
     ],
     "why": "One sentence on what they know, one on where it rubs, and your decision. The form is over and done with. The compliment is deserved, but give it to the shift leaders themselves."
    },
    {
     "q": "At your second sentence the finance director asks: “And what will that cost?” You have one quote of 8,000 euros. The second comes on Friday. What do you say?",
     "hint": "What does she write on her notepad after your answer?",
     "options": [
      "“Around 8,000 euros. I’ll have the second quote on Friday.”",
      "“I’m still working that out, you’ll have a firm figure on Friday.”",
      "“Not that much, if you see what a day of downtime costs.”",
      "“That depends on the quotes, and they aren’t complete yet.”"
     ],
     "answer": "“Around 8,000 euros. I’ll have the second quote on Friday.”",
     "why": "She gets the figure you have, and you say what is still missing. “Not complete yet” is honest, but you know more than that. And “not that much” isn’t a figure."
    },
    {
     "q": "You asked the management team for an intern on the help desk, until March. Someone says: “Those laptops were handed out ages ago, weren’t they?” Which answer brings you back to your decision?",
     "hint": "He gets an answer. Where does your last sentence end up?",
     "options": [
      "“They were, and the help desk worked very hard on that.”",
      "“Let me get the help desk figures, then you can see for yourself.”",
      "“They were. The questions come now, so I want an intern until March.”",
      "“They were. New laptops just bring some bother, it’ll die down.”"
     ],
     "answer": "“They were. The questions come now, so I want an intern until March.”",
     "why": "You agree with him, he gets an answer, and you’re back at your request. Bring in the figures, and it becomes a talk about laptops while your two minutes run out."
    }
   ],
   "practice": [
    {
     "q": "You’re updating the management team on the workload in dispatch. The head of dispatch says quietly: “Two of my people are already off sick.” What is the best answer?",
     "kind": "best",
     "hint": "Look up from your notes for a moment, and look at her.",
     "options": [
      "“That’s the very reason I need this decision from you today.”",
      "“I didn’t know that. What do you need from us this week?”",
      "“Good that you say so. I’ll put it in the next update.”",
      "“I’m sorry. I’ll keep my story short, so there’s time for it.”"
     ],
     "answer": "“I didn’t know that. What do you need from us this week?”",
     "close": "“I’m sorry. I’ll keep my story short, so there’s time for it.”",
     "why": "You put your story aside and ask on. Finishing it briefly is fine if the decision really has to be made today. With “that’s the very reason” you use her sick colleagues as an argument, and the whole table feels it."
    }
   ],
   "situation": {
    "scene": "The management team of a grid company. In May, anyone who applied for a new connection got an answer within a week. Now it takes three weeks, because of all the applications for charging points. You want two people from Maintenance, one day a week, from Monday until the end of January. The team knows you’re coming to ask for help. Halfway, the director asks: “Can’t that be automated?” It can, but not until after the summer.",
    "ask": "Give your update in a few sentences, and answer the interruption.",
    "model": "“I’m asking you for two people from Maintenance, one day a week, from Monday until the end of January. In May a customer got an answer within a week. Now it takes three weeks, because of the applications for charging points.” (the director asks) “Yes, it can, but not until after the summer. Until then the applications are piling up. Can those two start on Monday?”",
    "rubric": [
     "You say which decision you need: who, how much, until when",
     "What they already know takes you one or two sentences at most",
     "You answer the director first and then ask for your decision again"
    ]
   },
   "sayIt": "For which decision do you need someone above you right now? Say just that sentence: who, how much, from when.",
   "terms": [
    {
     "term": "SCQA",
     "def": "An order that leads to a decision: situation, complication, question, answer."
    },
    {
     "term": "complication",
     "def": "What has changed, so that there is something to choose now."
    }
   ]
  },
  {
   "id": "speak.structure.picture",
   "gist": "Start an explanation from something the listener already knows, and only then name the technical term.",
   "title": "Picture first, then the term",
   "pre": [
    {
     "q": "At the coffee table Fatma from admin asks: “What do you lot mean by ‘first time right’?” How do you start?",
     "hint": "What was she busy with at her own desk yesterday?",
     "options": [
      "“It’s the share of products that get through the process without any repair.”",
      "“That’s a Lean concept, it belongs with quality and with rework and so on.”",
      "“Think of a form that comes back three times. We want it right in one go.”",
      "“In short, it means quality is properly arranged at the source already.”"
     ],
     "answer": "“Think of a form that comes back three times. We want it right in one go.”",
     "why": "A form that keeps coming back is something she knows from her own desk. The other sentences are roughly right, but they use new words to explain a new word."
    }
   ],
   "parts": [
    {
     "id": "known",
     "title": "Start from something known",
     "teach": [
      "Fatma asks why you want to work in smaller batches. You say: “It brings the lead time down.” She nods politely.\n\nStart with something she knows: “Picture a ferry that only leaves when it is full. Whoever drives on first waits longest. Our parts wait like that for the rest of their batch.”\n\nThat familiar thing is your picture. Take one from her life, not from yours."
     ],
     "why": [
      "Something new is easier to keep when you can hang it on something old."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "term",
     "title": "Then name the word",
     "teach": [
      "Once she has seen the ferry, give her the word too: “The parts that wait together, we call a batch.” She will hear it next week anyway.\n\nThe word from your trade is the technical term. Say it once and then stick to it. Switch between “batch”, “lot” and “run”, and she thinks they are three different things."
     ],
     "why": [
      "With the word she can join in later and ask her own questions. Without it, it stays a chat at the coffee table."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Wouter, new in sales, asks Iris: “Why does a quote take us three weeks?”\n\nFirst try: “Because of the waiting times between departments.” Wouter: “Right.”\nSecond try: “Picture a laundry basket you only wash when it is full. Your favourite jumper waits too. Your quote waits like that for the others in the tray. That tray of waiting work we call work in progress.”\n\nWouter says: “So I shouldn’t save mine up till Friday.”"
     },
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "curse",
     "title": "Why knowing gets in the way",
     "teach": [
      "Tap a well-known song on the table. You hear the tune in your head; the other person hears tapping.\n\nElizabeth Newton had people do this at Stanford in 1990: of 120 songs, listeners guessed 3. The tappers expected about half.\n\n“Lead time” works the same way. You hear a whole process behind it, your colleague hears a word. This is called the curse of knowledge."
     ],
     "why": [
      "You can’t switch off what you know. That is why your own explanation feels clear. Ask someone outside your trade to listen to it."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Explain one yourself",
     "teach": [
      "Now a round of Explain it. You get a concept from your trade and a person who has to understand it.\n\nBefore the clock starts, find something that person already knows. Begin there. Name the word only once the picture stands, and then stick to that word."
     ],
     "why": [
      "Under time pressure you reach for the textbook definition. Have your picture ready and you start there instead."
     ],
     "drill": {
      "id": "explain",
      "promptId": "concept:c02"
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear after an explanation full of jargon: “Yes, yes. And what is that in plain English?”",
   "recall": [
    {
     "q": "A colleague in finance asks why a lot of half-finished work is a problem. Which opening starts from something she already knows?",
     "hint": "What does her own department do with money?",
     "options": [
      "“Think of bills you have paid up front and not been paid back for.”",
      "“That is the work we have started on and not yet finished.”",
      "“That is one of the wastes in Lean, just like waiting and inventory.”",
      "“We have about forty half-finished orders lying in the hall right now.”"
     ],
     "answer": "“Think of bills you have paid up front and not been paid back for.”",
     "why": "Paying up front and waiting for your money is her world. The forty orders are good to mention next, but they don’t yet say why that is bad."
    },
    {
     "q": "You used a pit stop to show why the line stands still between two products, and he nods. What do you do with the word “changeover”?",
     "hint": "Where will this colleague run into that word this week?",
     "options": [
      "Leave it out, because the pit stop was already enough for him",
      "Add “set-up” and “retooling” too, so he gets to know the three",
      "First explain which kinds of changeover your trade knows",
      "Say it once with the picture and keep using that same word"
     ],
     "answer": "Say it once with the picture and keep using that same word",
     "why": "He will hear it on the floor anyway, so give it to him. Three words for one thing sound like three things."
    },
    {
     "q": "You drew a diagram of the process and find it crystal clear. Your colleague in HR gets little from it. What is probably going on?",
     "hint": "Think of what you hear while tapping, and what she hears.",
     "options": [
      "She has too little attention to spare for it right now",
      "You fill the gaps yourself with things you already know",
      "The diagram is too big to take in properly in one look",
      "She has simply less experience with diagrams like that"
     ],
     "answer": "You fill the gaps yourself with things you already know",
     "why": "For you every box comes with a story. For her it is a box with a name in it. Attention or experience may play a part, but they don’t explain why it is so clear to you."
    },
    {
     "q": "It is a new colleague’s first day. Which sentences can he follow without further explanation? Pick all the right ones.",
     "kind": "all",
     "hint": "Is there a word in it you didn’t know on your own first day?",
     "options": [
      "“We are going to map the root cause of the NOKs.”",
      "“We are working out why these parts were rejected.”",
      "“You now often spend ten minutes searching here.”",
      "“The OTIF has to go up before we meet the SLA.”",
      "“The customer wants it to arrive on the agreed day.”"
     ],
     "lintOk": "offtopic: the jargon he cannot follow is the point of these options",
     "answers": [
      "“We are working out why these parts were rejected.”",
      "“You now often spend ten minutes searching here.”",
      "“The customer wants it to arrive on the agreed day.”"
     ],
     "why": "Rejecting, searching and arriving on time are things anyone knows. The other two hold an abbreviation or a term he doesn’t have on day one."
    },
    {
     "q": "In your recording you hear that you explain the concept with two other technical words. What do you do the second time?",
     "hint": "What does your colleague hear at the moment you say those words?",
     "options": [
      "Explain those two words as well, one after the other",
      "Swap those two for something the other person knows",
      "Talk a bit more slowly, so he can think along with you",
      "Move the explanation of those two right to the front"
     ],
     "answer": "Swap those two for something the other person knows",
     "why": "Explaining two new words to explain a third costs time and makes it three times as hard. Slowing down doesn’t help if he doesn’t know the words."
    }
   ],
   "practice": [
    {
     "q": "Match each concept to a picture that someone outside the trade already knows.",
     "kind": "match",
     "hint": "For each concept, think of what goes wrong or gets counted.",
     "pairs": [
      [
       "Standard work",
       "A recipe you are allowed to improve"
      ],
      [
       "Rework",
       "An email you have to send a second time"
      ],
      [
       "Inventory",
       "A full freezer: paid for, not yet eaten"
      ]
     ],
     "why": "Each picture shows the main thing: the agreed way, the double work and the money that is waiting."
    }
   ],
   "situation": {
    "scene": "Fatma from admin asks why an order takes two weeks with you when the work itself is an afternoon. The rest of the time the order sits waiting for others. In your trade the whole time from start to finish is called lead time.",
    "ask": "Explain it to her in a few sentences.",
    "model": "“You know the queue at the till? Paying takes a minute, but you stand there ten. Our order is like that: an afternoon of work, the rest is waiting for others. That whole time from start to finish we call the lead time.”",
    "rubric": [
     "You start with something she lives through herself",
     "You name the technical word only after the picture",
     "There is no second technical word in your explanation"
    ]
   },
   "sayIt": "Which work word did you use on an outsider this week? Say a picture to them first, then the word. The concept from the round is in Engineering, in “The bottleneck sets the output”.",
   "terms": [
    {
     "term": "picture",
     "def": "Something the listener already knows that you use to show the new thing."
    },
    {
     "term": "technical term",
     "def": "A word that means something exact in your trade and says little outside it."
    }
   ]
  },
  {
   "id": "speak.structure.floor",
   "gist": "On the floor, say in a minute what it is, where the other person sees it and what changes for him today.",
   "title": "Sixty seconds on the floor",
   "pre": [
    {
     "q": "On the line at a coffee roaster Wouter asks: “FIFO, what is that again?” What helps him most?",
     "hint": "What can he look at while you talk?",
     "options": [
      "“It stands for first in, first out, a rule for how to manage your stock.”",
      "“What arrived first goes out first. Look, that pallet over there.”",
      "“The point is to stop beans from sitting on the shelves for too long.”",
      "“We explained that on the floor last month, do you remember?”"
     ],
     "answer": "“What arrived first goes out first. Look, that pallet over there.”",
     "why": "He is standing next to the pallets and can look along. Spelling out the letters gives him three words, not what to do with the pallet."
    }
   ],
   "parts": [
    {
     "id": "where",
     "title": "What it is, and where",
     "teach": [
      "Wouter is standing at the rack of green beans. First say what it is in plain words: “What came in first goes into the roaster first.”\n\nThen point at something he sees today: “Monday’s pallet is in front of Wednesday’s here.”\n\nHis rack, his pallets: that is using his own work as the example. An example from a car plant tells him little."
     ],
     "why": [
      "What he can see, he can check and argue with. “That’s not how they stand” starts a good conversation."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "today",
     "title": "What changes today",
     "teach": [
      "When he gets it, the question comes that he doesn’t say out loud: and me?\n\nName one thing he does today: “Put a new pallet at the back, not at the front.”\n\nIf nothing changes for him, just say so: “Nothing changes for you, the warehouse puts them down differently.” Then he knows he doesn’t have to do anything."
     ],
     "why": [
      "An explanation without a consequence sounds like news. With one action in it, it becomes something he can do or turn down."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Iris explains to Wouter that every measuring scoop gets a fixed place.\n\n“Each scoop gets its own hook with its weight above it. (what)\nLook, the 250 gram scoop was under the scales this morning. (where)\nFrom today you hang it back on the hook after your shift. (today)”\n\nWouter: “And if the hook is full?” Iris: “Then we have one scoop too many, and I want to hear about it.”"
     },
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "length",
     "title": "Keep it to a minute",
     "teach": [
      "On the floor the line doesn’t stop for you. Three short pieces fit in a minute: what, where, today.\n\nLeave out what doesn’t help: where the method comes from, the Japanese name, your own project. If he wants to know, he asks.\n\nCatch yourself starting on the theory anyway? Say: “Come on, I’ll show you.”"
     ],
     "why": [
      "Background feels like being thorough. For him it is time spent thinking about his machine."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Say it to an operator",
     "teach": [
      "Now a round of Real life: you explain to an operator what a concept from your trade means for him. He has never heard of it.\n\nThink of his line first: what does it make, and what does he see all day? Then your three pieces: what, where, today."
     ],
     "why": [
      "Say it out loud once and you will know tomorrow which piece runs long. Usually it is the first one."
     ],
     "drill": {
      "id": "real",
      "promptId": "work:w02"
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "What an operator may say: “Nice story. But what do I do differently now?”",
   "recall": [
    {
     "q": "You explain 5S to an operator who has just been hunting for a spanner. Which opening starts from what he sees?",
     "hint": "What has he just lost a few minutes on?",
     "options": [
      "“That spanner you were just hunting for gets a fixed place.”",
      "“A fixed place like that is one of five steps we set up on the floor.”",
      "“It is a foundation that we build other methods on later.”",
      "“On line 4 nobody hunts for a spanner now, it is neat there.”"
     ],
     "answer": "“That spanner you were just hunting for gets a fixed place.”",
     "why": "He has just had the problem himself, so he doesn’t have to take your word for anything. Line 4 is interesting, but he doesn’t work there."
    },
    {
     "q": "You told Wouter that you want to note the reason for every rejected bag. He asks: “And what am I supposed to do with that?” What is the best answer?",
     "kind": "best",
     "hint": "What does he do differently tomorrow if he nods?",
     "options": [
      "“We are going to see which reasons come up most often and why that is.”",
      "“It helps us get fewer rejected bags, and that is the aim.”",
      "“From now on, tick the reason on this sheet for each rejected bag.”",
      "“In the end this changes a lot for you: fewer complaints to handle.”"
     ],
     "answer": "“From now on, tick the reason on this sheet for each rejected bag.”",
     "close": "“It helps us get fewer rejected bags, and that is the aim.”",
     "why": "His question is about his hands, so he gets an action. The aim is a good second sentence if he asks why he should do it."
    },
    {
     "q": "From Monday the orders come in a day earlier. Wouter works on the line and will not notice anything. What do you tell him?",
     "hint": "After your sentence, what does he want to know: do I have to do anything?",
     "options": [
      "“This will touch the whole chain, so keep a bit of an eye on the planning.”",
      "“Nothing changes for you. The planner gets the orders a day earlier.”",
      "“You will notice it by itself after we have been at it for a few weeks.”",
      "“Ask your shift leader, who heard about it at the meeting the other day.”"
     ],
     "answer": "“Nothing changes for you. The planner gets the orders a day earlier.”",
     "why": "Now he knows he can carry on as usual, and why you mention it. “Keep an eye on it” leaves him with a task that does not exist."
    },
    {
     "q": "You explain quick changeover to an operator. Which sentences do you keep? Pick all the right ones.",
     "kind": "all",
     "hint": "For each sentence, ask: is this what, where or today?",
     "options": [
      "“I did a week-long course on changeovers myself two years ago.”",
      "“A changeover is the time from the last good part to the first new one.”",
      "“The method has a four letter English name, you will hear it later.”",
      "“For you it is that half hour you spend lugging the mould around.”",
      "“Today I will film one changeover, and you work as you always do.”"
     ],
     "answers": [
      "“A changeover is the time from the last good part to the first new one.”",
      "“For you it is that half hour you spend lugging the mould around.”",
      "“Today I will film one changeover, and you work as you always do.”"
     ],
     "why": "Those are what, where and today. The name of the method and your course don’t help him with his mould."
    },
    {
     "q": "Put the explanation of a reorder card in the order of this lesson: what, where, today.",
     "kind": "order",
     "hint": "Start with the sentence that says what the thing is.",
     "items": [
      "“A card is an order: make another full bin of these.”",
      "“Look, that yellow card at the bottom of the bin of caps.”",
      "“From today you put it on the board as soon as you see it.”"
     ],
     "why": "First what it is, then where he sees it, then what he does. Start with the action and he doesn’t know yet what you are talking about."
    }
   ],
   "practice": [
    {
     "q": "At one minute you notice you still haven’t said what changes for the operator. What do you take out next time?",
     "hint": "Which piece would he not miss if it went?",
     "options": [
      "The example at his own machine, since that takes a while",
      "The sentence about what he does differently from today",
      "The bit about where the method originally comes from",
      "The explanation of the word, since he knows the machine"
     ],
     "answer": "The bit about where the method originally comes from",
     "why": "The origin is needed least. His machine and his action are exactly what it was about."
    }
   ],
   "situation": {
    "scene": "At the filling line of a coffee roaster an operator asks: “Takt time, what is that?” Together the customers want one bag every half minute. The filling machine takes 25 seconds, so there is little slack. Today you only ask him to write down why the line stops.",
    "ask": "Explain it in a minute.",
    "model": "“Takt time is how often a bag has to be ready to keep up with the customers. For you that is every half minute. Your filler takes 25 seconds a bag, so there is little slack. Today I ask one thing: when the line stops, write down why.”",
    "rubric": [
     "You first say what it is, in plain words",
     "You use his own machine as the example",
     "You end with what he does today"
    ]
   },
   "sayIt": "Pick something you have to explain to a colleague on the floor this week. Say it in three sentences: what, where, today. Takt time is also in Engineering, in “Takt, cycle and lead time”.",
   "terms": [
    {
     "term": "own work as the example",
     "def": "You explain with something from his day: his machine, his rack or his shift."
    },
    {
     "term": "what, where, today",
     "def": "The three pieces of a short explanation on the floor: what it is, where he sees it and what he does today."
    }
   ]
  },
  {
   "id": "speak.structure.check",
   "gist": "First ask what the other person knows, let them use your explanation, and say where your picture stops working.",
   "title": "What do they know already?",
   "pre": [
    {
     "q": "Fatma, an R&D engineer, points at your control chart: “What are those two lines? I really want to understand it.” You don’t know her yet. What do you say first?",
     "hint": "Suppose she knows all about it. Now suppose she knows nothing. Which sentence suits both?",
     "options": [
      "“Those lines sit three standard deviations either side of the mean.”",
      "“I’ll get to that, first what a control chart is in general terms.”",
      "“Have you worked with a chart like this before, or is it your first?”",
      "“They are the limits that the process normally stays inside.”"
     ],
     "answer": "“Have you worked with a chart like this before, or is it your first?”",
     "why": "Her answer decides where you begin. “They are the limits” is a good answer when one sentence will do, but she really wants to understand it. And you don’t know yet if standard deviations mean anything to her."
    }
   ],
   "parts": [
    {
     "id": "ask",
     "title": "Ask first",
     "teach": [
      "Fatma asks what the lines on your control chart are. If she just wants an answer, give it in your first sentence. If she wants to understand it, you need to know what she knows already.\n\nThen ask one question first: “Have you worked with a chart like this?” or “What do you read in it now?” That is the opening question.\n\nReally listen to the answer. Ask it only for form and you end up giving your old speech."
     ],
     "why": [
      "One question tells you whether to skip or to build up. Without it you guess, and the guess usually drifts to your own level."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "depth",
     "title": "Choose how deep",
     "teach": [
      "“I do statistics every day, but I don’t know this chart.” Then skip the spread and start at the difference: the lines come from what the process itself does, not from the drawing.\n\n“Never seen one”? Then use a picture: “Your drive to work takes 25 to 35 minutes. If it takes 55, something is going on.” Only then the lines."
     ],
     "why": [
      "Too deep and she loses the thread, too shallow and she feels talked down to. Her answer to the opening question picks for you."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "breaks",
     "title": "Where the picture stops",
     "teach": [
      "Every picture stops somewhere. Your drive doesn’t tell you what time you have to be there. The chart is the same: the lines show what is ordinary, not what the customer demands.\n\nSo say yourself where it stops, before she stretches it further than you meant: “Only, the time you have to be there isn’t on it.”"
     ],
     "why": [
      "A picture that is wrong on the main point sticks too. One extra sentence keeps her from remembering it wrong."
     ],
     "ask": [
      "r4",
      "c0"
     ]
    },
    {
     "id": "apply",
     "title": "Let her use it",
     "teach": [
      "“Is that clear?” Nearly everyone says yes. Let her do something with what you said: “Say a point lands above the top line tomorrow. What would you do?” A question like that is an application question.\n\nIf she gets it wrong, that is your signal. Say: “Then I didn’t put that well”, and try another way."
     ],
     "why": [
      "In healthcare this is called teach-back: ask someone to say in their own words what you explained, without it feeling like a test. NHS Scotland is one place that advises it."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. You have explained the two lines to Fatma: they come from last month’s measurements. She nods and says: “Right, so if a point is inside them, it meets our requirement.”",
      "ask": "What do you say? And which question do you ask her next?",
      "reveal": "“Not quite, then I cut a corner there. Inside the lines means the process is doing what it usually does. The customer’s requirement is a separate limit. Suppose every point is inside the lines, but the requirement is tighter. What do you tell sales then?”\n\nYou say what went wrong, and she gets to use it straight away."
     },
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "reply",
     "title": "She asks, you explain",
     "teach": [
      "Now out loud. Your chart shows the fill weight per bag and two lines. Those lines were worked out from last month’s measurements. The customer has a requirement too, and that is something else.\n\nWhat you need to know about the chart stays on screen. Explain it to her and end with a question where she has to use it. After that she responds once more."
     ],
     "why": [
      "In your head you explain it smoothly. Out loud you find out where your sentence starts to drift, and whether you still have a question left."
     ],
     "voice": {
      "kind": "reply",
      "text": "Fill weight per bag. Two lines, at 247 and 253 grams, worked out from last month’s measurements.",
      "lines": [
       "Your fill-weight chart has two lines, at 247 and 253 grams. Can you explain? I do statistics every day, but I don’t know this kind of chart.",
       "Right. But the customer requires 245 to 255 grams. So those lines are just the requirement, aren’t they?"
      ],
      "seconds": 90,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "coreFirst",
       "heldLine",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "What you often hear after “Is that clear?”: “Sure.” And a week later the same question.",
   "recall": [
    {
     "q": "A team leader wants to know what a kanban board is. Which opening question best shows where you need to begin?",
     "kind": "best",
     "hint": "Which question gets you a story instead of a yes or no?",
     "options": [
      "“How do you make sure things get reordered in time right now?”",
      "“Have you ever heard of a kanban board before, or not yet?”",
      "“Is it fine with you if I start right from the very beginning?”",
      "“Do you already know how you can reorder with cards?”"
     ],
     "answer": "“How do you make sure things get reordered in time right now?”",
     "close": "“Have you ever heard of a kanban board before, or not yet?”",
     "why": "His answer shows what he does already and which words he uses. If he says yes to “have you ever heard of it”, you still don’t know what he knows about it."
    },
    {
     "q": "Wouter says: “Stock is my daily work, but I don’t know those cards.” Where do you begin?",
     "hint": "What do you no longer have to teach him?",
     "options": [
      "At what stock costs, so the basics are in place",
      "At a company where it works well, as an example",
      "At what a card does that his order list doesn’t",
      "At an exercise with cards, explaining it later"
     ],
     "answer": "At what a card does that his order list doesn’t",
     "why": "He knows stock better than you do. What is new is what the cards change, so begin there."
    },
    {
     "q": "Which questions make the other person use your explanation? Pick all the right ones.",
     "kind": "all",
     "hint": "Can he answer it with just “yes”?",
     "options": [
      "“Say this bin is empty. What do you do?”",
      "“Is it clear to you now, do you think?”",
      "“Which card do you hang up first tomorrow?”",
      "“Any questions before I carry on?”",
      "“Do you see now why we do it this way?”"
     ],
     "answers": [
      "“Say this bin is empty. What do you do?”",
      "“Which card do you hang up first tomorrow?”"
     ],
     "why": "These two can only be answered with something he does. The other three allow a polite yes."
    },
    {
     "q": "After your explanation Fatma says: “So if a point is above the line, I reject that batch.” What is the best answer?",
     "kind": "best",
     "hint": "Whose slip is it that she thinks this now, and what does she need?",
     "options": [
      "“No, that is not right, the line and the requirement differ.”",
      "“Have another look at the requirement, it is on the other sheet.”",
      "“Nearly. Wait until two points in a row are above that line.”",
      "“Then I put it badly: the line says that something changed.”"
     ],
     "answer": "“Then I put it badly: the line says that something changed.”",
     "close": "“No, that is not right, the line and the requirement differ.”",
     "why": "You keep it about your explanation and give her the right idea. “No, that is not right” is also true, but what she mostly hears is that she was wrong."
    },
    {
     "q": "A friend who only knows football asks what a penalty corner is. You say: “Something like a corner, from the back line.” What do you add because it differs from football?",
     "hint": "What are you allowed to try straight away from a football corner?",
     "options": [
      "“The attackers can wait in the circle with five players, ready for it.”",
      "“You can only score once the ball has been outside the circle first.”",
      "“The defenders all five stand at the top of the circle to block it.”",
      "“You may hit it at goal right away, as hard and high as you like.”"
     ],
     "lintOk": "offtopic: the wrong options are hockey rules, the one question about his team",
     "answer": "“You can only score once the ball has been outside the circle first.”",
     "why": "A football corner can go straight in, this one can’t. The attackers wait outside the circle, the five defenders are behind the back line, and a high hard hit as first shot is not allowed."
    },
    {
     "q": "Put the steps of an explanation to a colleague in the order of this lesson.",
     "kind": "order",
     "hint": "What do you need to know before you choose a picture?",
     "items": [
      "“Ask what she already knows about it.”",
      "“Explain at the level that fits her answer.”",
      "“Say where your picture stops working.”",
      "“Let her use it on a new case.”"
     ],
     "why": "First know where she stands, then explain, mark the edge of the picture and only then let her use it. The other way round she uses a picture that is not yet right."
    }
   ],
   "practice": [
    {
     "q": "Match each picture to the sentence that says where it stops.",
     "kind": "match",
     "hint": "What do you do in real life that your picture leaves out?",
     "pairs": [
      [
       "“A work instruction is like a recipe.”",
       "“Quietly doing it differently is not allowed, you propose it.”"
      ],
      [
       "“A dashboard is like the one in a car.”",
       "“In the car you look every minute, here once a week.”"
      ],
      [
       "“A bottleneck is like a narrow bridge.”",
       "“The bridge stays where it is, a bottleneck can move.”"
      ]
     ],
     "why": "Each picture helps part of the way, and the extra sentence stops the other person stretching it."
    }
   ],
   "situation": {
    "scene": "An R&D engineer asks what the lines on your chart of filling time are. She says she works with statistics a lot. The lines come from last week’s measurements, and the customer asks nothing of filling time.",
    "ask": "Explain it and check that she can use it.",
    "model": "“Those lines come from the measurements themselves, not from a requirement. They show what filling time usually does. A point outside means something changed. Say three points are far above the top line on Monday. Where would you look first?”",
    "rubric": [
     "You don’t start at standard deviations, since she knows those",
     "You say that the lines are not a requirement",
     "You end with a question where she has to use it"
    ]
   },
   "sayIt": "Which colleague did you explain something to this week? Next time ask an opening question first, and end with an application question. Putting other people’s jargon back into plain words is “Translating jargon back” in Projects.",
   "terms": [
    {
     "term": "opening question",
     "def": "A question before your explanation that shows what the other person already knows."
    },
    {
     "term": "application question",
     "def": "A question where the other person has to use your explanation on a new case."
    }
   ]
  },
  {
   "id": "speak.structure.tradeoff",
   "gist": "Put two or three options on the same measures, name what each one costs and give your advice fairly.",
   "title": "Explaining a choice",
   "pre": [
    {
     "q": "A director asks whether to have one specialist crew or two regional crews. Someone says: “One crew is cheaper, two crews are faster.” What does the director miss most?",
     "hint": "Put the two sentences side by side: what are they about?",
     "options": [
      "Each option is judged on something else, so they cannot be compared",
      "The order is wrong: the downside should come before the upside",
      "A third option is missing, because with two it feels like a push",
      "There is no figure in it, and without figures there is nothing to pick"
     ],
     "answer": "Each option is judged on something else, so they cannot be compared",
     "why": "He doesn’t know what the cheap crew does for speed, or the other way round. Figures help, but two separate winners with figures still cannot be compared."
    }
   ],
   "parts": [
    {
     "id": "measures",
     "title": "The same measures",
     "teach": [
      "Your grid company has to choose: one specialist crew for cable faults, or two regional crews. First pick two or three points the director cares about: how long customers are without power, the cost per year, how well fitters keep up the skill.\n\nA point you compare on is a measure. Put both options on each measure, in the same order."
     ],
     "why": [
      "Without the same points each option wins its own race. With the same measures the director can see for himself what the choice turns on."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "fair",
     "title": "Fair to the other one",
     "teach": [
      "You want two crews. Then also say where one crew is better, the way its supporter would: “That crew does this work every week and gets very good at it.”\n\nAnd say what your option costs: that is the price of a choice. “Two crews cost two more fitters.”\n\nTest: would the supporter of the other option nod?"
     ],
     "why": [
      "Someone at the table often backs the other option. Sell it short and the talk turns to that instead of the choice."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "advice",
     "title": "Give your advice",
     "teach": [
      "After the comparison comes your advice, in one sentence with the reason and what you give up: “I advise two crews, because customers get power back sooner. It costs us two more fitters.”\n\nIf the director already knows a choice has to be made, the advice may go first. If you don’t know something yet, say what would change your advice.\n\nOptions plus advice you know from “Getting decisions made” in Projects."
     ],
     "why": [
      "A list without advice hands the work back to the director. Advice without a price sounds like selling."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. One crew: 4 fitters, 70 minutes’ drive on average, does this work every week. Two crews: 6 fitters in all, 40 minutes’ drive, each does the work half as often. The two extra fitters cost about 150,000 euros a year. The director asked about long outages last week.",
      "ask": "What do you say? Start with your advice.",
      "reveal": "“I advise two regional crews: on average we would reach the cable half an hour sooner. One crew does this work more often and stays better at it, and costs 150,000 euros a year less. We pay that price for the shorter drive. Is half an hour worth that to you?”"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "round",
     "title": "A round about a choice",
     "teach": [
      "Now a round of Structure frames. Your plant manager puts a choice about production in front of you.\n\nBefore the clock starts, think: what does he care about, what does each side bring, what does each side cost, and what do you advise? Then speak."
     ],
     "why": [
      "With a choice you haven’t weighed first, you start with whatever argument comes to mind. That is rarely the weightiest one."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f51",
      "frameKnown": true
     },
     "ask": [
      "r5"
     ]
    },
    {
     "id": "take",
     "title": "Ninety seconds, another choice",
     "teach": [
      "Take a choice that is live in your work right now. No choice to hand? Take the crews from before and advise the one crew this time.\n\nRecord ninety seconds. Say which measures count, what both options cost, what you advise and which decision you need."
     ],
     "why": [
      "Arguing for an option that is not yours shows you whether you compare fairly. Hear yourself naming only upsides? That is your homework."
     ],
     "voice": {
      "kind": "free",
      "seconds": 90,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "coreFirst",
       "decisionSaid",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r6",
      "c0"
     ]
    }
   ],
   "said": "What a decision maker may ask: “And what do I give up if I choose this?”",
   "recall": [
    {
     "q": "You compare two maintenance systems. The director cares about cost per year and training time. Which sentence compares them fairly?",
     "hint": "Do both systems get the same two questions?",
     "options": [
      "“A costs 20,000 a year, and B needs just half a day of training for staff.”",
      "“A needs two days of training and B half a day, and B is reliable too.”",
      "“A costs 20,000 a year and B 35,000, and B has a more pleasant screen.”",
      "“A costs 20,000 a year and two days of training, B 35,000 and half a day.”"
     ],
     "answer": "“A costs 20,000 a year and two days of training, B 35,000 and half a day.”",
     "why": "Both systems get the same two points. Each of the other sentences leaves out something the director cares about: the cost, the training, or one of the two for each system."
    },
    {
     "q": "The director said last week: “I don’t want another customer without power for four hours.” You compare one crew with two. Which measure is best to put first?",
     "kind": "best",
     "hint": "Which figure answers exactly his worry?",
     "options": [
      "“How often an outage lasts more than four hours, for each option.”",
      "“The average drive of the crew to an outage, for each option.”",
      "“How pleasant the fitters find the different shift patterns.”",
      "“The total number of outages the area has in a year.”"
     ],
     "answer": "“How often an outage lasts more than four hours, for each option.”",
     "close": "“The average drive of the crew to an outage, for each option.”",
     "why": "His worry is the long outage. An average drive hides exactly those extremes, and the total number of outages is the same for both options."
    },
    {
     "q": "You want two crews. Which sentence about the one crew would its supporter recognise?",
     "hint": "What does the supporter say as an argument?",
     "options": [
      "“That crew is cheap, but customers do then wait longer for power.”",
      "“That crew does this work every week, so it spots faults sooner.”",
      "“That crew is mainly what we have been used to doing here for years.”",
      "“That crew can also work, if we put up with the long drive times.”"
     ],
     "answer": "“That crew does this work every week, so it spots faults sooner.”",
     "why": "That is how he would explain his own proposal. The other sentences start with a downside or turn his proposal into a habit."
    },
    {
     "q": "You advise two crews. Which sentences name the price of your advice? Pick all the right ones.",
     "kind": "all",
     "hint": "Which sentences are about what you have to give up?",
     "options": [
      "“This costs us two more fitters.”",
      "“Each fitter does the special work less often.”",
      "“Customers in the north wait less long.”",
      "“We have to make two rosters side by side.”",
      "“The fitters are quite keen on this plan.”"
     ],
     "answers": [
      "“This costs us two more fitters.”",
      "“Each fitter does the special work less often.”",
      "“We have to make two rosters side by side.”"
     ],
     "why": "Money, experience and rostering work are what you give up. Shorter waits are the gain, and what the fitters think of it is not a price."
    },
    {
     "q": "The director knows a choice has to be made and has two minutes. What is the best first sentence?",
     "kind": "best",
     "hint": "What does he want to hear before he looks at the clock?",
     "options": [
      "“I advise two crews: more cost, but sooner at the customer.”",
      "“There are two options, and both have clear pros and cons.”",
      "“It’s your choice, I’ll just line up the figures for you.”",
      "“Let me first explain how I worked out the drive times.”"
     ],
     "answer": "“I advise two crews: more cost, but sooner at the customer.”",
     "close": "“There are two options, and both have clear pros and cons.”",
     "why": "He gets the advice with the price attached. That both options have pros and cons is honest, but afterwards he still doesn’t know what you want."
    },
    {
     "q": "You listen back to your round. You named three upsides for your own option and two downsides for the other. What do you do the second time?",
     "hint": "How would the supporter of the other option hear this?",
     "options": [
      "Say for both options what they bring and what they cost",
      "Add one more upside of the other option at the very end",
      "Drop one of your three upsides, so it looks more balanced",
      "Say up front that you have a preference for the first one"
     ],
     "answer": "Say for both options what they bring and what they cost",
     "why": "Only then do you compare along the same points. Announcing a preference is polite, but it doesn’t make the story any fairer."
    },
    {
     "q": "You record your advice and hear at the end: “So yes, those are sort of the two sides.” How do you end the second time?",
     "hint": "What should the decision maker do after your last sentence?",
     "options": [
      "“So: both sides have their advantages and disadvantages.”",
      "“Do you have any questions about either of the two options?”",
      "“May I start rostering two crews from the first of March?”",
      "“The choice could of course also be different, you’re the boss.”"
     ],
     "answer": "“May I start rostering two crews from the first of March?”",
     "why": "He can say yes or no to that. A summary or a request for questions sounds tidy, but he still doesn’t know which decision you need."
    }
   ],
   "practice": [
    {
     "q": "Match each choice to the price that comes with it.",
     "kind": "match",
     "hint": "What do you have to give up to get the choice?",
     "pairs": [
      [
       "Ringing the customer every week",
       "The planner’s time"
      ],
      [
       "Buying a spare machine",
       "Money sitting idle until a breakdown"
      ],
      [
       "Outsourcing maintenance",
       "Know-how that leaves the company"
      ]
     ],
     "why": "Every choice has something you give up for it. Say it yourself and nobody has to ask."
    }
   ],
   "situation": {
    "scene": "A coffee roaster: overhaul the old roaster for 40,000 euros, with one week out of use and about three years of life left, or buy a new one for 200,000 euros, with three weeks out of use and fifteen years. The director wants to deliver in December. It is November now.",
    "ask": "Explain the choice and give your advice.",
    "model": "“I advise overhauling now and deciding on a new one in spring. An overhaul costs 40,000 euros and a week’s stop, and gives about three years. A new one costs 200,000 and three weeks’ stop, but lasts fifteen. Three weeks out and we miss December. May I plan the overhaul week?”",
    "rubric": [
     "Both options are put on money, downtime and lifetime",
     "You say what your advice costs",
     "You ask for a decision"
    ]
   },
   "sayIt": "Which choice is in front of you? Say in three sentences what the decision maker cares about, what each side costs and what you advise.",
   "terms": [
    {
     "term": "measure",
     "def": "A point on which you judge each option in the same way."
    },
    {
     "term": "price of a choice",
     "def": "What you give up by making this choice instead of the other."
    }
   ]
  },
  {
   "id": "speak.structure.turn",
   "gist": "A story has a moment where something changes and a reason to tell it; choose that reason before you start.",
   "title": "Start, turn, point",
   "pre": [
    {
     "q": "A colleague asks how your first day at the new client went. You tell him about the journey, your badge, the tour and lunch. After a minute he looks at his phone. What did he miss?",
     "hint": "What could he pass on to someone tonight?",
     "options": [
      "More about the client, so that he can picture the place",
      "An overview at the start of the parts your day consisted of",
      "A moment where things went differently from what you expected",
      "A faster pace, so that the whole day fits into that minute"
     ],
     "answer": "A moment where things went differently from what you expected",
     "why": "He heard a row of things that came one after another. Nothing changed, so he couldn’t guess where it was going. More about the client only makes the row longer."
    }
   ],
   "parts": [
    {
     "id": "turn",
     "title": "Something has to change",
     "teach": [
      "“So how was your first day there?” You can tell it all in order. That’s an agenda.\n\nA story has a turn: a moment where things go differently from what you thought. “I thought the queue at the packing machine came from the machine. Then I watched the operator spend ten minutes looking for the key to the film cupboard.”\n\nAt that second sentence people look up. So find that moment first."
     ],
     "why": [
      "Across studies, people understood and remembered a story better on average than an explanatory text (Mar and colleagues, 2021). This was reading and listening in experiments. Whether it still holds weeks later has hardly been studied."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "point",
     "title": "Know why you’re telling it",
     "teach": [
      "A turn on its own is still an anecdote. You also need a point: what the other person should remember, or can do with it.\n\nTest it before you start. Finish this sentence in your head: “I’m telling this because…”\n\nWith the key: “…because we were looking for the waiting time in the wrong place.” Does nothing come, or just “because it was funny”? That’s fine at the bar. In a meeting, hold it back for now."
     ],
     "why": [
      "If you don’t know the point, you don’t know what can go either. So you tell everything and hope a reason turns up on the way. With the point in your head, you can choose while you talk."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "start",
     "title": "Start just before the turn",
     "teach": [
      "Don’t start with how the project began. Start in a place and at a moment, just before something happens: “On Tuesday I was in the warehouse when a box came back.”\n\nThen the turn, and after that your point in one sentence."
     ],
     "why": [
      "Given a place and a time, the other person sees something. After four sentences of run-up he still doesn’t know whether this is the story yet."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. In the warehouse meeting Hanneke says:\n\n“On Tuesday a box came back. On top was a note from the customer: ‘Lovely lamp. Shame there’s no plug.’ (start)\nI was about to send a new one. Then I found the plug, under two layers of cardboard. (turn)\nWe pack so that nothing breaks. The customer has to be able to find it too.” (point)"
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "say",
     "title": "Hold on to your point",
     "teach": [
      "Now a round of Story chain. You get an opening sentence, and every few seconds something odd is added. Here you may make everything up.\n\nLook at the opening first and choose where you want to end up. When something cuts in, use it as your turn or as a detail, and carry on to your point."
     ],
     "why": [
      "At work things cut in too: a question, a phone, someone walking in. If you know your point, you can take a detour and still get there."
     ],
     "drill": {
      "id": "story",
      "promptId": "story:st02"
     },
     "ask": [
      "r3",
      "r4"
     ]
    }
   ],
   "said": "What a colleague may say after a long story: “Right… and then?”",
   "recall": [
    {
     "q": "Four colleagues tell you about their morning. Who is telling a story with a turn? Choose all that apply.",
     "kind": "all",
     "hint": "Where had the speaker expected something else?",
     "options": [
      "“This morning I left at seven, got stuck in traffic and came in at nine.”",
      "“I went to complain about late material. It had been there since six.”",
      "“First the stand-up, then two measurements, then coffee with purchasing.”",
      "“I went to report the printer, and the receptionist turned out to be fixing it herself.”"
     ],
     "answers": [
      "“I went to complain about late material. It had been there since six.”",
      "“I went to report the printer, and the receptionist turned out to be fixing it herself.”"
     ],
     "why": "In these two something went differently from what the speaker thought. The traffic jam is annoying too, but it does what you expect of a jam, and the stand-up is a list."
    },
    {
     "q": "Dennis waited an hour at a client’s gate because his name wasn’t on the visitor list. He’s telling the planner in his own team. Which sentence is his point?",
     "hint": "What can the planner do differently after the story?",
     "options": [
      "“Book visits a day ahead, and nobody has to wait there for an hour.”",
      "“It’s about the gate at that client and how strict they are there.”",
      "“The moment the porter phoned for the third time was really something.”",
      "“I spent that whole hour sitting in the car, getting really wound up.”"
     ],
     "answer": "“Book visits a day ahead, and nobody has to wait there for an hour.”",
     "why": "The planner can do something with this. “It’s about the gate” is the subject, not the point. The porter is a detail."
    },
    {
     "q": "In a meeting you want to tell how a customer phoned about a parcel that was at the neighbours’. What is the best first sentence?",
     "kind": "best",
     "hint": "With which sentence is the listener somewhere straight away?",
     "options": [
      "“It might help if I first explain how we send things out.”",
      "“Something funny happened to me, you really have to hear it.”",
      "“We had something with the carrier last month too, remember?”",
      "“Friday at five I picked up the phone: a customer wanted his parcel.”"
     ],
     "answer": "“Friday at five I picked up the phone: a customer wanted his parcel.”",
     "close": "“Something funny happened to me, you really have to hear it.”",
     "why": "A time, a place and someone looking for something: you’re in it at once. “Something funny” makes people curious and works at the kitchen table, but it promises a laugh instead of a point."
    },
    {
     "q": "Put this story in the order start, turn, point.",
     "kind": "order",
     "hint": "Which sentence can you only say once the other two have happened?",
     "items": [
      "“On Monday I was waiting at reception for the team leader.”",
      "“Then it turned out the visitor next to me had been there since eight, for the same man.”",
      "“Since then I send a short message that morning to say I’m coming.”"
     ],
     "why": "First where you are, then what went differently, then what you take from it."
    },
    {
     "q": "At work you’re telling about a missed delivery; your point is that you phone the supplier the day before. Halfway someone asks: “Was that the one with the blue lorry?” What do you do?",
     "hint": "He gets an answer. Where do you want to end up after it?",
     "options": [
      "“Yes, that one. I’ve got another story about that supplier, actually.”",
      "“Yes, that one. So these days I ring him a day ahead.”",
      "“I’ll get to that, just let me go back to the beginning first.”",
      "“I’m not sure where I was. Shall I start the story again?”"
     ],
     "answer": "“Yes, that one. So these days I ring him a day ahead.”",
     "why": "A short answer and on to your point. Another story about that supplier takes you further from your point, and starting again uses up the patience you still had."
    }
   ],
   "practice": [
    {
     "q": "At a birthday your uncle has reached “and then” number seven about his caravan. Which question rescues him, kindly?",
     "hint": "He may no longer know where he was heading either.",
     "options": [
      "“Hang on, how old was that caravan, roughly speaking?”",
      "“Hang on, which road did you take to get there then?”",
      "“Hang on, before the story goes on, who wants more cake?”",
      "“Hang on, when did you think: this is going wrong?”"
     ],
     "answer": "“Hang on, when did you think: this is going wrong?”",
     "why": "That takes him straight to the turn, and the point often follows by itself. Questions about age or route bring more “and then”."
    }
   ],
   "situation": {
    "scene": "Over coffee a colleague asks: “So, that first week at the client?” On Tuesday you had an appointment with the manager. It fell through. An operator took you along and showed you a piece of cardboard on which she keeps track of the faults herself. They aren’t in the system.",
    "ask": "Tell it in a few sentences: start, turn, point.",
    "model": "“On Tuesday I was ready for the manager, and he didn’t show. An operator took me along and showed me a piece of cardboard: she tracks the faults on it herself, and they aren’t in the system. So before I pull figures from it, I’ll ask at the line what’s missing.”",
    "rubric": [
     "You start at a moment, not with the reason for the project",
     "There is a moment where things went differently",
     "You end with one sentence that says why you’re telling this"
    ]
   },
   "sayIt": "What went differently from what you expected this week? Tell it in three sentences: where you were, what happened, what you take from it.",
   "terms": [
    {
     "term": "turn",
     "def": "The moment in your story where things go differently from what was expected."
    },
    {
     "term": "point",
     "def": "What the other person should remember from your story, or can do with it."
    }
   ]
  },
  {
   "id": "speak.structure.star",
   "gist": "Tell about your own work in four steps, say “I” where you did it and be honest about what it delivered.",
   "title": "Say what you did",
   "pre": [
    {
     "q": "Your manager asks what you did at your last client. You say: “We tackled the planning and we talked to people a lot.” What does she still not know?",
     "hint": "She wants to know what she can give you to do next time.",
     "options": [
      "How big the team was and how long the work there took",
      "Which part of that work was yours, and what came out of it",
      "Which method the team used and why it was that method",
      "What the client paid for the work and whether there was more"
     ],
     "answer": "Which part of that work was yours, and what came out of it",
     "why": "She hears that something happened, but not what you can do. The method may be interesting, but she doesn’t know whether you chose it either."
    }
   ],
   "parts": [
    {
     "id": "steps",
     "title": "Situation, task, action, result",
     "teach": [
      "“What did you do there?” For a question like that there is STAR, four pieces in a fixed order.\n\nSituation: where you were and what was going on, in one or two sentences. Task: what you had to do. Action: what you did, step by step. Result: what was different afterwards.\n\nMost of the time goes to the action. That’s where the other person hears how you work."
     ],
     "why": [
      "A long situation is easy to tell, because you know it well. It just leaves little time for the piece the question was about."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Dennis says:\n\n“At a grid company, fitters filled in the same form twice after every job. (situation)\nI had to find out why. (task)\nI rode along for a day and laid the two forms side by side. The second was for the invoicing department. I asked them which fields they really needed, and made one form with two fitters. (action)\nThree of the four crews now fill it in once. The fourth will follow; their tablets still need replacing.” (result)"
     },
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "i",
     "title": "I or we",
     "teach": [
      "“We made a new form.” Who is we? Say “I” where you did it and “we” where the team did it. So: “I put the fields side by side. The fitters tested what was left.”\n\nThat isn’t showing off. You’re also giving the others their own work back."
     ],
     "why": [
      "DDI, a firm that says it invented STAR, advises interviewers to ask what the candidate did, not what the team did. If you only say “we”, a listener can’t find your part."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "result",
     "title": "The result, even if it’s half",
     "teach": [
      "End with what is different now. If you have a number you can explain, give it. If you don’t, say what you see.\n\nIf it half worked, say so: “Two lines do it this way, the third doesn’t yet.” Or: “I don’t know yet whether it’ll last.”"
     ],
     "why": [
      "Anyone who asks at the client hears how things really are. A half result that is true survives that question. A neatly finished story doesn’t."
     ],
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "say",
     "title": "Tell it out loud",
     "teach": [
      "Now a round of Structure frames, about a time you had to convince someone. Pick something that really happened, even if it’s small. The four steps of this lesson are on the screen.\n\nThink of your last sentence first: what was different afterwards? Keep the beginning to two sentences."
     ],
     "why": [
      "A small story that is real can be filled out whatever they ask next. With a polished one you have to remember, while talking, what you added."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f02",
      "frameKnown": true
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "What you hear in a talk about your work: “Nice project. But what did you actually do?”",
   "recall": [
    {
     "q": "Put this answer in the order situation, task, action, result.",
     "kind": "order",
     "hint": "First find the sentence that sets the place, then the one about what was asked of you.",
     "items": [
      "“At a wholesaler, visitors sometimes stood at the desk for a quarter of an hour.”",
      "“I was asked to find out where that waiting time came from.”",
      "“I counted who came in for a week and put a bell at the second desk.”",
      "“Since then someone steps in, and the queue is shorter.”"
     ],
     "why": "First the place, then what you had to do, then what you did, then what was different afterwards."
    },
    {
     "q": "You’re telling about an archive move. Which sentence is your task?",
     "hint": "What was on your plate before you had done anything at all?",
     "options": [
      "“I had to make sure nobody spent a day without their files.”",
      "“The archive was spread over three places in the building.”",
      "“I agreed a moving day with the departments, one by one, myself.”",
      "“After two weeks the archive was together in one single place.”"
     ],
     "answer": "“I had to make sure nobody spent a day without their files.”",
     "why": "This is what was asked of you. Agreeing days with departments is already what you did to make it happen."
    },
    {
     "q": "In your appraisal you talk about a new cleaning schedule. You wrote the first version and the shift improved it. What is the best thing to say?",
     "kind": "best",
     "hint": "In which sentence can she tell your work and the shift’s apart?",
     "options": [
      "“We made a new schedule together and then we improved it.”",
      "“I made a new schedule, and it is now being used at the line.”",
      "“I wrote the first version; the shift took four lines out of it.”",
      "“There is a new schedule at the line now and the shift likes it.”"
     ],
     "answer": "“I wrote the first version; the shift took four lines out of it.”",
     "close": "“We made a new schedule together and then we improved it.”",
     "why": "She now knows what you did and what the shift did. “We” is a good answer when someone asks about the project, but this conversation is about you."
    },
    {
     "q": "You helped a team with the store for spare parts. Which sentences are a result? Choose all that apply.",
     "kind": "all",
     "hint": "Imagine someone asks what is different now from before you came.",
     "options": [
      "“I watched for three days and took notes.”",
      "“Fitters can now see for themselves whether a part is in stock.”",
      "“It was a difficult team, but in the end they joined in.”",
      "“Finding a part now takes five minutes; it used to take half an hour.”"
     ],
     "answers": [
      "“Fitters can now see for themselves whether a part is in stock.”",
      "“Finding a part now takes five minutes; it used to take half an hour.”"
     ],
     "why": "These two say what has changed, with or without a number. Watching is action, and “a difficult team” says how it felt."
    },
    {
     "q": "Your manager asks whether your proposal for order intake works. Two of the three salespeople use it, the third doesn’t. What do you say?",
     "hint": "She will run into that third salesperson herself next week.",
     "options": [
      "“Yes, it’s running. The salespeople speak well of it.”",
      "“With two of the three, yes. I’m seeing the third on Monday.”",
      "“That’s hard to say, it depends a lot on the person.”",
      "“No, not really, because not everyone has joined in yet.”"
     ],
     "answer": "“With two of the three, yes. I’m seeing the third on Monday.”",
     "why": "She knows how far it is and what you’re still doing. “It’s running” stops being true once she talks to the third, and “no” throws away what did work."
    },
    {
     "q": "You play back your one-minute recording. After forty seconds you’re still on the state the client was in. What do you change?",
     "hint": "Which of the four pieces was the question about?",
     "options": [
      "I talk faster, so that the four pieces still fit inside it",
      "I leave out the result, because they can work that out themselves",
      "I ask for two minutes, so that the situation can go in as well",
      "I cut the situation to two sentences and give the action room"
     ],
     "answer": "I cut the situation to two sentences and give the action room",
     "why": "The other person wants to know what you did. Talking faster keeps the long run-up, and without a result he doesn’t know whether it got anywhere."
    }
   ],
   "practice": [
    {
     "q": "You’re asked: “Tell me about something that failed.” Can you use the same four pieces?",
     "hint": "What could you give as the result if it didn’t work?",
     "options": [
      "No, because after a failure there is nothing you can call a result",
      "Yes, if you tell the result so that it sounds as if it worked",
      "Yes, with as result what happened and what you now do differently",
      "No, you start with your excuses and tell the rest after that"
     ],
     "answer": "Yes, with as result what happened and what you now do differently",
     "why": "A result is what came after, also when it disappointed. Making it prettier shows at the first follow-up question."
    }
   ],
   "situation": {
    "scene": "In a conversation your manager asks: “Name something you sorted out yourself.” At a food plant there were three versions of the same work instruction. You collected them, chose the right one with the team leader and hung it at the line. Two weeks later there was still an old one in a drawer.",
    "ask": "Answer in four steps, in about half a minute.",
    "model": "“At a food plant there were three versions of the same work instruction. I had to make sure one was left. I collected all three, chose the right one with the team leader and hung it at the line. Everyone there works with that one now, though after two weeks I still found an old one in a drawer.”",
    "rubric": [
     "The situation takes two sentences at most",
     "You say “I” for what you did",
     "You give the result as it is, including what isn’t right yet"
    ]
   },
   "sayIt": "What did you do this week that wouldn’t have happened without you? Say it in four sentences, one per step.",
   "terms": [
    {
     "term": "STAR",
     "def": "An order for something you’ve been through: situation, task, action, result."
    },
    {
     "term": "task",
     "def": "What you had to do or get done in that situation."
    },
    {
     "term": "result",
     "def": "What was different afterwards, even if only half."
    }
   ]
  },
  {
   "id": "speak.structure.detail",
   "gist": "Choose the one detail that carries your point for this listener, cut the rest, and give a figure when he needs one.",
   "title": "One detail, one point",
   "pre": [
    {
     "q": "One night in a cheese warehouse the turning machine stood still for four hours. The lamp that signals this hangs by the entrance; the night worker works at the back. You tell maintenance. Which detail must be in?",
     "hint": "What do they need to know to be able to change something?",
     "options": [
      "That the lamp hangs by the entrance and the man works at the back",
      "That the cheeses that night had been on the shelf for seven weeks",
      "That the night worker has worked in that warehouse for twenty years",
      "That it was freezing outside, so the door stayed shut that night"
     ],
     "answer": "That the lamp hangs by the entrance and the man works at the back",
     "why": "That’s where maintenance sees the gap: the signal doesn’t reach him. The twenty years make the man real, but change nothing about what has to happen."
    }
   ],
   "parts": [
    {
     "id": "choose",
     "title": "Choose the detail per listener",
     "teach": [
      "In Projects, in “Lessons that travel”, you tell a lesson as a story. Here you choose what stays in it.\n\nOne story has ten details. You keep the load-bearing detail: take it away and your point falls over.\n\nThat depends on who’s listening. Maintenance needs to hear where the lamp hangs. The plant manager needs to hear that nobody knew for four hours."
     ],
     "why": [
      "A listener doesn’t remember it all. Give him five details and he picks for himself, and he may pick the frost instead of the lamp."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "cut",
     "title": "What can go?",
     "teach": [
      "Test each detail: take it out and say your point. If it stands just as well, that was a side detail.\n\nOften the one you liked most is what goes, such as everything you had to do yourself to find it out."
     ],
     "why": [
      "What cost you the most effort feels important. The other person wasn’t there and doesn’t need that effort to get your point."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. Hanneke wants to tell the plant manager about that night:\n\n“At two the machine stopped. It was freezing, so the doors were shut. Kees has worked there for twenty years. The lamp by the entrance came on. I cycled over there myself at six. Kees noticed at six.”",
      "ask": "Her point: a fault can go unseen for four hours. What does she keep?",
      "reveal": "“At two the turning machine stopped. The lamp by the entrance came on, Kees was working at the back, and he saw it at six. That’s how a fault here can go unseen for four hours.”\n\nThe frost, the twenty years and the bike go."
     },
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "figure",
     "title": "When a figure is better",
     "teach": [
      "A story shows how it went one time. If someone asks how often, how much or what it costs, give the figure. “Four times since September” tells no story.\n\nIf you have both, they can go together: first the figure, then that one night, or the other way round. If you don’t have the figure, say you still have to count it."
     ],
     "why": [
      "In research on health campaigns, figures changed more what people believed and thought, and stories more what they intended to do (Zebregs and colleagues, 2015). That was not about work."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "first",
     "title": "Sixty seconds, first time",
     "teach": [
      "Pick something you saw at work, and one listener by name. Don’t write anything out.\n\nTell it in a minute: where you were, what changed, your point. Choose beforehand the one detail that has to stay. Listen back and count what hung around it."
     ],
     "why": [
      "Listening back shows what you missed while talking: a second example, an explanation nobody asked for, a point that changed shape twice."
     ],
     "voice": {
      "kind": "free",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "endPoint",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "again",
     "title": "Once more, with less",
     "teach": [
      "Tell the same story again, to the same person. Take out one thing you mentioned the first time.\n\nYou may finish well within the minute. Then listen: do you hear your point more clearly at the end?"
     ],
     "why": [
      "The second time you already know the turn. Then you dare to let go of the run-up, because you know you’ll get there."
     ],
     "voice": {
      "kind": "free",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "endPoint",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "What you may hear after a story full of details: “And what are you trying to tell me?”",
   "recall": [
    {
     "q": "A fitter stood at an empty house: the customer had moved in April. Match each listener to the detail you keep for them.",
     "kind": "match",
     "hint": "What can each of them do after the story?",
     "pairs": [
      [
       "The fitters’ planner",
       "He drove an hour and a half for nothing"
      ],
      [
       "The person who runs the customer system",
       "The system still had the old address"
      ],
      [
       "The head of customer service",
       "The customer had taken a day off for it"
      ]
     ],
     "why": "The planner has lost the trip, whoever runs the system can have the address updated, and customer service has something to put right with the customer."
    },
    {
     "q": "The plant manager has one minute and wants to know why the morning ran late. What is the best sentence to start with?",
     "kind": "best",
     "hint": "Which detail answers his question, and which one is about the fix?",
     "options": [
      "“Last night the turning machine stood still for four hours, unnoticed.”",
      "“The fault lamp for the turning machine hangs by the warehouse entrance.”",
      "“This morning the night worker told me the whole story.”",
      "“The turning machine has been playing up a while, the night worker says.”"
     ],
     "answer": "“Last night the turning machine stood still for four hours, unnoticed.”",
     "close": "“The fault lamp for the turning machine hangs by the warehouse entrance.”",
     "why": "He asks why the morning ran late: four hours of standstill is the answer. The lamp comes after; that sentence belongs first when he asks how to prevent it."
    },
    {
     "q": "Your point: the customer can’t find the manual because it is at the bottom of the box. Which details can go? Choose all that apply.",
     "kind": "all",
     "hint": "Take out one at a time and say the point again.",
     "options": [
      "The customer’s note: “Where is the manual?”",
      "That you opened that return just before lunch",
      "That the manual turned out to be under the packing fill",
      "That the box came back with a different carrier",
      "That you first had to go and find three colleagues"
     ],
     "answers": [
      "That you opened that return just before lunch",
      "That the box came back with a different carrier",
      "That you first had to go and find three colleagues"
     ],
     "why": "The note and the place of the manual carry the point. Lunch, carrier and your search can be taken out without anything falling over."
    },
    {
     "q": "You have told about that night. The plant manager asks: “Was that one time or does it happen more often?” You counted four reports since September. What do you say?",
     "hint": "What does he need in order to compare it with his other problems?",
     "options": [
      "“Kees already mentioned it once last winter, back then.”",
      "“That one night says enough: four hours really is a lot.”",
      "“Four times since September. Three of those at night.”",
      "“I can also tell you how things went the second time.”"
     ],
     "answer": "“Four times since September. Three of those at night.”",
     "why": "He asks how often, so a count belongs there. A second story still leaves him guessing."
    },
    {
     "q": "You tell about a visitor who walked around in the rain, lost: there is no sign at the entrance. In your first recording you also mention his expensive car and your busy morning. What do you do in the second?",
     "hint": "What can you take out without anyone missing anything?",
     "options": [
      "Leave the story as it is and say at the end it was about the sign",
      "Keep the sign and cut the rest to half a sentence or to nothing",
      "Save the sign for the end, as a surprise after everything else",
      "Keep your busy morning, because it shows that you were there"
     ],
     "answer": "Keep the sign and cut the rest to half a sentence or to nothing",
     "why": "The load-bearing detail gets the room. If you only say at the end that it was about the sign, the other person has to forget the car and your morning again."
    },
    {
     "q": "You play your two recordings one after the other. The second is twenty seconds shorter. How do you know whether it is also better?",
     "hint": "What were you telling the story for?",
     "options": [
      "Check whether you talked faster in the second than the first",
      "Count whether the second has fewer sentences than before",
      "Check that you didn’t fall silent anywhere in the second",
      "Play it to someone and ask what they remember from it"
     ],
     "answer": "Play it to someone and ask what they remember from it",
     "why": "If he names your point, it works. Shorter, faster or without silences can also mean the point went out with the rest."
    }
   ],
   "practice": [
    {
     "q": "Your friend is telling about his holiday and starts with the alarm clock on day one. His point turns out to be: the best meal was at a petrol station. What may stay?",
     "hint": "There are nine more days of holiday on the way. Save yourself.",
     "options": [
      "The alarm, the traffic jams and the view from the campsite",
      "The daily weather, so that you feel what the holiday was like",
      "The hunger, the petrol station and the first bite there",
      "The price of petrol and the route that ran along the coast"
     ],
     "answer": "The hunger, the petrol station and the first bite there",
     "why": "Those three carry the point: you expected nothing of a petrol station. The rest is a photo album."
    }
   ],
   "situation": {
    "scene": "You want to persuade the IT manager of a grid company to look at the job sheet. A fitter with thirty years in the job filled it in last week in a cellar. With no signal it was all gone, and in the van he typed it again, twenty minutes. His coffee was cold.",
    "ask": "Tell it in three sentences, with one detail that carries your point.",
    "model": "“Last week a fitter filled in his job sheet in a cellar. There was no signal, it was all gone, and in the van he spent twenty minutes typing the same thing again. So the sheet has to be saved without a signal, and I’d like to look at that with you.”",
    "rubric": [
     "You keep the detail the IT manager can act on",
     "The coffee and the years of service are out",
     "Your last sentence says what you want from him"
    ]
   },
   "sayIt": "Take a story you tell more often. Which detail can go? Try telling it without.",
   "terms": [
    {
     "term": "load-bearing detail",
     "def": "The detail your point rests on: without it, the point falls over."
    },
    {
     "term": "side detail",
     "def": "Something in your story that you can take out without changing your point."
    }
   ]
  },
  {
   "id": "speak.structure.move",
   "gist": "To get a group to do something, tell a story you are allowed to tell, without dressing it up, and ask one thing.",
   "title": "A story that gets things moving",
   "pre": [
    {
     "q": "On Saturday your teammate Dennis had to umpire a youth match on his own. He grumbled to you about it. On Thursday you want to ask the team to cancel earlier. What do you do first?",
     "hint": "Whose story is this?",
     "options": [
      "Tell it on Thursday without his name, so nobody can complain",
      "Find out who didn’t turn up, so that you can speak to that person",
      "Turn it up a bit, so the team feels how unpleasant it was",
      "Ask Dennis whether you may tell it, with or without his name"
     ],
     "answer": "Ask Dennis whether you may tell it, with or without his name",
     "why": "He told you, not the team. Leaving out the name seems safe, but in a team people soon know who had to umpire on Saturday."
    }
   ],
   "parts": [
    {
     "id": "whose",
     "title": "Whose story is it?",
     "teach": [
      "A story about yourself is yours to tell. If someone else is in it, it’s theirs too.\n\nAsk yourself: who will recognise himself? Could it bother him? Did he tell you in confidence? In that last case you don’t pass it on without asking.\n\nOften you can also take your own side of it: what you saw, or did yourself once."
     ],
     "why": [
      "In a team or a department, “someone” is rarely anonymous. If he hears his own day told back without having known, he’ll tell you less next time."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "group",
     "title": "What should they do next?",
     "teach": [
      "A story for a group ends with an invitation: one thing they can do, when, and where.\n\n“Can’t umpire? Put it in the app by Thursday evening at the latest, and I’ll find someone else.”\n\n“We all need to pay more attention to this” sounds good, and nobody knows what to do differently on Saturday."
     ],
     "why": [
      "Right after a story you have their attention. Give them something small and clear and someone can say yes there and then. A lesson about responsibility is more likely to make people defend themselves."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "ask",
     "title": "Ask permission",
     "teach": [
      "Ask beforehand and in private: “On Thursday I’d like to tell them about Saturday. Is that all right, with your name? No is fine too.”\n\nAlso tell him what you’re going to say. Permission for “something about Saturday” is not permission for his grumbling about someone else.\n\nIf it’s no, you don’t tell it, not even half."
     ],
     "why": [
      "Without “no is fine too”, people easily say yes because you’re the captain or the consultant. Then you have a yes they didn’t mean."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. On Saturday Dennis said: “Two halves on my own, and the other side’s coach had a comment on everything.”\n\nOn Thursday you want to ask your team for help. In your head it is already becoming: “Dennis got shouted at and the children were in tears.”",
      "ask": "What do you ask Dennis, and what do you say on Thursday?",
      "reveal": "To Dennis: “May I say on Thursday that you were umpiring on your own on Saturday?”\n\nOn Thursday: “On Saturday Dennis umpired a youth match alone, both halves. If you can’t make it, put it in the app by Thursday.”\n\nNobody told you about tears or shouting. You didn’t need the coach’s comments."
     },
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "say",
     "title": "Say it to the team",
     "teach": [
      "Now a round of Real life: a short talk to your team, with many new players. The card asks for what, why, and one thing everyone does now.\n\nYour why is a story of your own: your first training session here. One moment, no bigger than it was. Tell it first. End with your invitation and stop."
     ],
     "why": [
      "A group notices when you lay it on. An ordinary moment that is true, with a date and a place in it, is one you can also repeat later."
     ],
     "drill": {
      "id": "real",
      "promptId": "captain:c36"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "repair",
     "title": "When it turns out wrong",
     "teach": [
      "You tell stories like this at work too. At the morning meeting you said a fitter had to go back to the warehouse three times. Afterwards he tells you it was once.\n\nCorrect it with the same people: “I said three times. It was once. My request stands: check your bag before you drive off.”\n\nNo long story about how it happened."
     ],
     "why": [
      "If someone else finds out first, the talk is about your story instead of your request. Correct it yourself and your request can stand."
     ],
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What a teammate may say: “Couldn’t you have asked me first?”",
   "recall": [
    {
     "q": "On Thursday you want to tell something. Match each story to what you do first.",
     "kind": "match",
     "hint": "For each story, look at who is in it and what they have already said.",
     "pairs": [
      [
       "You forgot the shirts yourself",
       "Tell it, the story is yours"
      ],
      [
       "A teammate grumbled to you about his Saturday",
       "Ask him first whether you may"
      ],
      [
       "A player said no when you asked",
       "Don’t tell it, not even without a name"
      ]
     ],
     "why": "Your own mistake is yours. The grumbling is his, so you ask. After a no, leaving out the name is no way out, because in a team they recognise him."
    },
    {
     "q": "You told the team how two balls were left on the pitch last week because you hadn’t counted them. What is the best last sentence?",
     "kind": "best",
     "hint": "With which sentence does everyone know what they’ll do on Saturday?",
     "options": [
      "“Whoever is last off the pitch on Saturday counts the balls.”",
      "“Let’s try to pay a bit more attention to it as a team this season.”",
      "“I think we really have to grow up as a team about this.”",
      "“Next time I’ll count the balls properly myself, no problem.”"
     ],
     "answer": "“Whoever is last off the pitch on Saturday counts the balls.”",
     "close": "“Let’s try to pay a bit more attention to it as a team this season.”",
     "why": "One thing, with a moment and a person. “Pay more attention” sounds pleasant and will do if you only want to set the mood, but nobody knows what to do."
    },
    {
     "q": "An operator told you about a mistake she made herself. You want to use it at the team start. Which sentences really ask her permission? Choose all that apply.",
     "kind": "all",
     "hint": "With which sentence can she say no, and does she know what she says yes to?",
     "options": [
      "“I’ll mention that order at the team start tomorrow, you won’t mind.”",
      "“May I tell them tomorrow how that order went wrong, with your name?”",
      "“I’ve already told your boss, is that okay with you now?”",
      "“Shall I mention it tomorrow without you? You can say no.”"
     ],
     "answers": [
      "“May I tell them tomorrow how that order went wrong, with your name?”",
      "“Shall I mention it tomorrow without you? You can say no.”"
     ],
     "why": "Beforehand, with what you’re going to say, and with room for no. “I’m sure you won’t mind” fills in her answer, and afterwards it is no longer a question."
    },
    {
     "q": "You’re telling new colleagues how a delivery went wrong. This is what you know: one order sat for a day, and the customer rang about it twice. Which sentence do you keep?",
     "hint": "What can you still maintain with the planner in the room?",
     "options": [
      "“Orders were left lying that week, and customers kept on ringing.”",
      "“An order didn’t move for a day, and the customer had to ring twice.”",
      "“An order sat there for a day, and the customer was furious.”",
      "“That one order very nearly cost us the customer for good.”"
     ],
     "answer": "“An order didn’t move for a day, and the customer had to ring twice.”",
     "why": "Ringing twice is what happened. That the customer was furious or nearly left is something you add. And with “orders” and “customers”, one case becomes a whole week."
    },
    {
     "q": "In the meeting you told them about a broken lamp: the box was too empty, so fill them better. Afterwards Hanneke says: “The carrier dropped that box.” What do you do?",
     "hint": "Who still has the wrong picture now?",
     "options": [
      "Admit it to Hanneke and leave it at that between you",
      "Explain that the request was good, so the example was too",
      "Wait until someone asks about it, and explain it then",
      "In that same meeting, correct the part that was wrong"
     ],
     "answer": "In that same meeting, correct the part that was wrong",
     "why": "Everyone who heard it now thinks the box was badly filled. Talking only to Hanneke helps her, but not that picture."
    }
   ],
   "practice": [
    {
     "q": "Dennis says: “Go ahead and tell it, but not with my name.” Your whole team knows he had to umpire on Saturday. What do you say to him?",
     "hint": "Can you promise what he asks?",
     "options": [
      "“They know you were umpiring. Still fine, or shall I drop it?”",
      "“Sure, I’ll leave your name out, so the team won’t know it was you.”",
      "“Don’t worry, the team will think it’s great that you umpired.”",
      "“Then I’ll say a player from another team was umpiring, okay?”"
     ],
     "answer": "“They know you were umpiring. Still fine, or shall I drop it?”",
     "why": "You don’t promise what you can’t deliver, and you leave the choice with him. Making up another team means it’s no longer a true story."
    }
   ],
   "situation": {
    "scene": "You want your team to put the goals back themselves after training. Last week the groundsman did it alone and got home late. He told you and is happy for you to mention it.",
    "ask": "Say it to your team, with the story and your request.",
    "model": "“Last week the groundsman dragged the goals back on his own after our training, and he got home late because of it. He’s fine with me telling you. From Thursday, four of us put them back before we shower. Who’s in this week?”",
    "rubric": [
     "You say what happened without making it bigger",
     "The other person in the story has agreed to it",
     "You end with one thing, with a moment to it"
    ]
   },
   "sayIt": "Whose is the story you wanted to tell this week? Ask them before you tell it.",
   "terms": [
    {
     "term": "permission",
     "def": "A yes from the person it is about, beforehand, to what you are really going to say."
    },
    {
     "term": "invitation",
     "def": "The one thing you ask the group to do after your story."
    }
   ]
  },
  {
   "id": "speak.structure.shape",
   "gist": "Say first what they will get, make at most three points, and close with something they can do.",
   "title": "Open, three points, close",
   "pre": [
    {
     "q": "At the end of a workshop in the invoicing department you get three minutes. Which sentence do you open with?",
     "hint": "They want to go home. What should they know after your first sentence?",
     "options": [
      "“Before I start: thank you for being here this whole afternoon.”",
      "“We began this afternoon with a walk past the invoice steps.”",
      "“I’ll tell you what we found and what I need from you.”",
      "“It was a full afternoon, with plenty to think about afterwards.”"
     ],
     "answer": "“I’ll tell you what we found and what I need from you.”",
     "why": "Now they know what is coming and that something will be asked of them. Thanks or a look back can come later, but neither tells anyone where you are heading."
    }
   ],
   "parts": [
    {
     "id": "open",
     "title": "Say what they will get",
     "teach": [
      "It is a quarter to five. The workshop in the invoicing department is over, someone is looking at his phone, and you get three minutes.\n\nStart with what they will get: “I’ll tell you what we found, and then I’ll ask you one thing.” That is your opening. Now they know why they should stay with you a little longer.\n\nYou know conclusion first from Projects, from “Closing report and presentation”. Here you are the one saying it."
     ],
     "why": [
      "If you don’t know where a story is going, you have to hold on to every sentence until it becomes clear."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Yvonne closes the workshop.\n\n“Three things we found, then one request. One: invoices without an order number sit the longest. Two: nobody knows who chases them. Three: they pile up on Fridays. My request: this week, write down which invoice got you stuck. On Tuesday we lay the notes side by side.”\n\nTom, who heads the department, nods. He knows what is being asked of his people."
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "three",
     "title": "Three points at most",
     "teach": [
      "There are seven findings on the flip chart. Name all seven and nobody knows which one counts.\n\nPick three at most: the points that belong with your question. You can simply call the others the rest: “I’ll email you the other four on Friday.”\n\nThree is a rule of thumb from practice, not a law. If you have two, then there are two."
     ],
     "why": [
      "Choosing is your job. If everything sounds equally heavy, the listener decides what to remember, and it may be your smallest point."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "close",
     "title": "A close that asks something",
     "teach": [
      "“Well, that was about it. Any questions?” That is how a talk drains away. Your close says what happens now, who does something and by when.\n\n“This week, write down where you get stuck. On Tuesday we look at it together.”\n\nWant to collect questions? Do that before your close. Then the last sentence of the afternoon is yours."
     ],
     "why": [
      "People get up after your last sentence. End on an open round of questions and the smallest detail may be what they carry out into the corridor."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "read",
     "title": "Read a toolbox talk aloud",
     "teach": [
      "Now out loud. You read a short toolbox talk for the fitters of a grid company. At every bar, stop for one beat.\n\nListen back and check three places. After the opening, do you know what is coming? Can you count the three points? At the end, do you hear what is being asked of you, and by when?"
     ],
     "why": [
      "With a text you have nothing to invent. That way you hear how an opening, three points and a close sound when you say them calmly."
     ],
     "voice": {
      "kind": "read",
      "text": "Three minutes on reversing on our site. | Then I’ll ask you one thing. | One: last week a van nearly hit a cyclist. | Two: it happened at the gate, where cyclists are hard to see. | Three: from Monday we park with the nose facing out. | My request: start doing it today, | and tell me on Friday where it doesn’t work.",
      "seconds": 45,
      "measure": [
       "pauses",
       "phrases",
       "pace"
      ],
      "check": [
       "pauseAtMarks",
       "calmPace",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear after a good close: “Clear. Tuesday it is.”",
   "recall": [
    {
     "q": "You have five minutes to explain a new report form to fitters. Which first sentence says what they will get?",
     "hint": "A fitter in a hurry hears the first sentence. What can he expect after it?",
     "options": [
      "“A lot has been said about that new form in recent weeks.”",
      "“I’m Yvonne, and I’ve been working on this form since summer.”",
      "“The form came after complaints from fitters and planning.”",
      "“Two things: what changes, and what you do differently on Monday.”"
     ],
     "answer": "“Two things: what changes, and what you do differently on Monday.”",
     "why": "They now know what is coming and what it asks of them. Your name and the history are true, but neither tells anyone why to pay attention."
    },
    {
     "q": "Visitors are about to go into the sorting hall and you have three minutes. What belongs in it, because they will need it inside? Choose all that apply.",
     "kind": "all",
     "hint": "Imagine they are inside a minute from now. What must they already know?",
     "options": [
      "Where they may walk and where not",
      "How many parcels the sorting hall handles a minute",
      "That earplugs go in inside the hall",
      "When the building was put up",
      "Where to gather if the alarm sounds",
      "Which system in the sorting hall gives parcels a route"
     ],
     "answers": [
      "Where they may walk and where not",
      "That earplugs go in inside the hall",
      "Where to gather if the alarm sounds"
     ],
     "why": "Route, earplugs and meeting point are needed inside. Numbers, age and system are nice to tell along the way, at the machine itself."
    },
    {
     "q": "You have told fitters your three points about the digital job sheet. Which close can they act on this week?",
     "hint": "Pick one and ask yourself: who does something differently tomorrow?",
     "options": [
      "“Those were my three points. Who has something to add?”",
      "“I hope you’ll get to work on this in the coming weeks.”",
      "“Thanks for your energy, we really made progress today.”",
      "“Tomorrow, log your first job by phone; I’ll ring on Friday.”"
     ],
     "answer": "“Tomorrow, log your first job by phone; I’ll ring on Friday.”",
     "why": "Who does what, and by when: that can start tomorrow. Hoping they will get to work sounds friendly, but nobody knows what to do."
    },
    {
     "q": "Put the sentences of a short talk about the front desk in order.",
     "kind": "order",
     "hint": "Which sentence announces, and after which one does everyone get up?",
     "items": [
      "“I’ll tell you what I saw at the desk, and then I’ll ask something.”",
      "“Between twelve and one the queue reaches the door.”",
      "“Is anything about that unclear? Tell me now.”",
      "“My request: next week, try spreading out your breaks.”"
     ],
     "why": "First what they will get, then the point, then room for questions and last your request. That way the sentence that sticks is yours."
    },
    {
     "q": "In your recording of the toolbox talk you hear, after point three: “Yeah, er, so that’s that. Questions?” What do you change the second time?",
     "hint": "What will the fitters walk out with?",
     "options": [
      "End on your request, with who does what and by when",
      "Repeat the three points once more, a bit slower than before",
      "Thank the group and say you are there for any questions",
      "Start with the questions, so no close is needed any more"
     ],
     "answer": "End on your request, with who does what and by when",
     "why": "“So that’s that” asks nothing. Repeating can help people remember, but without a request the crew still doesn’t know what changes today."
    }
   ],
   "practice": [
    {
     "q": "Which piece of the close is each sentence? Match them.",
     "kind": "match",
     "hint": "Read each one and ask whether it looks ahead, tells something, keeps something back or asks something.",
     "pairs": [
      [
       "“I’ll show where visitors get stuck, then ask you something.”",
       "Opening"
      ],
      [
       "“At the desk there is just one chair for people waiting.”",
       "One of the points"
      ],
      [
       "“What I saw in the car park, I’ll email on Friday.”",
       "What you keep back"
      ],
      [
       "“On Monday, send visitors by the side door and report back.”",
       "Close"
      ]
     ],
     "why": "The opening announces, a point tells what you found, the rest goes in the email and the close asks for something with a moment attached."
    }
   ],
   "situation": {
    "scene": "Ten visitors stand at the door of a sorting hall. You open the tour. They will see the packing line, the sorter and the loading dock. In the hall they must wear earplugs and stay inside the yellow lines.",
    "ask": "Open the tour in about half a minute.",
    "model": "“Welcome. I’ll show you three places: packing, sorting and loading. It’s loud in the hall, so earplugs in, and stay inside the yellow lines. Questions? Ask them at every stop. Put your earplugs in now, and we’ll go inside.”",
    "rubric": [
     "Your first sentences say what they will see",
     "You name no more than three points or rules at once",
     "Your last sentence says what they do now"
    ]
   },
   "sayIt": "Think of the next time you have to tell people something. Say your opening sentence and your last sentence out loud.",
   "terms": [
    {
     "term": "opening",
     "def": "Your first sentence or two, in which you say what the listener will get."
    },
    {
     "term": "close",
     "def": "The end of your talk: what happens now, who does something and by when."
    }
   ]
  },
  {
   "id": "speak.structure.bridge",
   "gist": "Put a bridge sentence between two points that says what you just had and what comes now.",
   "title": "From point to point",
   "pre": [
    {
     "q": "You are showing visitors round and have finished at the sorter. Now you are walking to the loading dock. What do you say on the way?",
     "hint": "Someone at the back stopped listening for a moment. What helps her most?",
     "options": [
      "“Right, we’ll head over that way now, just follow me.”",
      "“That was sorting. Now: how a parcel gets out the door.”",
      "“Is the part about the sorter clear, or was I too fast?”",
      "“One more thing about the sorter: it also runs at night.”"
     ],
     "answer": "“That was sorting. Now: how a parcel gets out the door.”",
     "why": "You close the last part and say what comes next. “That way” says where they walk, not where your story is."
    }
   ],
   "parts": [
    {
     "id": "sentence",
     "title": "The bridge sentence",
     "teach": [
      "You have told them about the sorter and you want to get to the loading dock. “Er, yes, and then another thing.” The visitors can’t tell whether the last bit is finished.\n\nA bridge sentence says two things: what was that, and what comes now. “That was sorting. Now: how a parcel gets out the door.”\n\nOne sentence is enough. Then simply start the new point."
     ],
     "why": [
      "A listener can’t turn back a page. The bridge sentence tells her that a new part begins, and where to put it."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Tom gives a tour.\n\nAt the packing tables he tells them how a box is filled. Then: “Now the box is closed. The question is which lorry it belongs on.” At the sorter he answers that. Then: “So every box knows its door. Come along and you’ll see those doors.”\n\nA visitor who glanced at her phone picks up the thread again at every bridge."
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "why",
     "title": "Let them hear the link",
     "teach": [
      "“And point two” is allowed, but a bridge with a link says more: “So the boxes are sorted. Only: what time do they have to leave?”\n\nThat keeps a thread: every point hangs on the one before or on your opening.\n\nIf you can’t find a link between two points, check whether one of them belongs in this talk at all."
     ],
     "why": [
      "The link is in your head. If you don’t say it, the other person has to make it herself, or she remembers two loose facts."
     ],
     "ask": [
      "r1",
      "r2",
      "c1"
     ]
    },
    {
     "id": "round",
     "title": "A round of Word bridge",
     "teach": [
      "Now a round of Word bridge. You get a topic and three words that have little to do with each other. Treat them as your three points. In between, say what you just had and how you get to the next: “That was the coffee. And if you fetch coffee, you pass the stairs.”\n\nThis isn’t a real presentation yet, that comes next. If you stall, be quiet for a moment. Then say what you just told, then what comes now, and carry on."
     ],
     "why": [
      "With words that odd you can’t lean on the content. What holds your talk together is the sentence in between, and that is what you practise here."
     ],
     "drill": {
      "id": "bridge",
      "promptId": "topic:t13"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Ninety seconds, three points",
     "teach": [
      "Record yourself for a minute and a half. Pick three things a new colleague should know about your project. Name them in your opening and put a bridge sentence between them.\n\nA gap is fine: a few beats of silence, then the bridge. More about daring to be quiet is in “Silence as an instrument”."
     ],
     "why": [
      "A pause only sounds like being lost when nothing connecting follows it. The bridge sentence shows that you know where you are."
     ],
     "voice": {
      "kind": "free",
      "seconds": 90,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "wholePhrases",
       "fewFillers",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "What visitors say after a good tour: “I always knew where we were.”",
   "recall": [
    {
     "q": "You tell fitters first how a new form works and then when it takes effect. Which sentence is the bridge?",
     "hint": "Look for the sentence that faces both ways.",
     "options": [
      "“Okay, and now comes my second point for your crew.”",
      "“That’s how you fill it in. Now: when your crew starts using it.”",
      "“The form really isn’t difficult, you’ll notice that soon.”",
      "“Does anyone have a question so far about what I said?”"
     ],
     "answer": "“That’s how you fill it in. Now: when your crew starts using it.”",
     "why": "This sentence closes the filling in and opens the start date. With “my second point” you know something is coming, but not what."
    },
    {
     "q": "Which bridge sentences let you hear what one point has to do with the other? Choose all that apply.",
     "kind": "all",
     "hint": "After the sentence, can you explain why the second point follows the first?",
     "options": [
      "“So that’s how big the scrap is. Only: who takes it on?”",
      "“That was point two, now comes point three on my list.”",
      "“That waiting costs us a trip. So I’m looking at planning now.”",
      "“Now a new point, quite separate: the bike shed out the back.”",
      "“Then I’ve still got a few things here on my note.”"
     ],
     "answers": [
      "“So that’s how big the scrap is. Only: who takes it on?”",
      "“That waiting costs us a trip. So I’m looking at planning now.”"
     ],
     "why": "In these two the second follows from the first. “Point three” and “quite separate” are clear, but don’t say why this comes now."
    },
    {
     "q": "Your talk opens with the queue at the canteen till. Point two is the waiting time, point three the new chairs. You can’t find a bridge. What is best?",
     "kind": "best",
     "hint": "Lay your third point next to your first sentence.",
     "options": [
      "Check that the chairs belong with your opening, else drop them",
      "Say: “One other thing”, and tell them briefly about the chairs",
      "Make a longer bridge sentence that ties the two together anyway",
      "Swap the order around, so the chairs come first in your talk"
     ],
     "answer": "Check that the chairs belong with your opening, else drop them",
     "close": "Say: “One other thing”, and tell them briefly about the chairs",
     "why": "No bridge is often a sign the point doesn’t belong. “One other thing” is honest and works if they really must know today, but check that first."
    },
    {
     "q": "Halfway through your talk you lose the thread for a moment. Put in order what you do.",
     "kind": "order",
     "hint": "First win some time, then look back, then ahead.",
     "items": [
      "You pause and look at the group",
      "You say in one sentence what you just told them",
      "You say what comes now",
      "You start on that point"
     ],
     "why": "The silence gives you air, the look back puts you and them in the same place, and the look ahead brings the next point back."
    },
    {
     "q": "In your recording you hear four seconds of silence after point one, then: “That was the check-in. Now the waiting room.” What do you make of it?",
     "hint": "What does a listener know after that second sentence?",
     "options": [
      "Wrong: next time, fill a silence like that with “let me see”",
      "Wrong: after a long silence, start again from your first point",
      "So-so: you should have said sorry for those silent seconds",
      "Fine: after the silence the listener knows at once where you are"
     ],
     "answer": "Fine: after the silence the listener knows at once where you are",
     "why": "The bridge sentence catches the silence. “Let me see” fills the time, but the listener learns nothing from it."
    }
   ],
   "practice": [
    {
     "q": "Which bridge fits which step? Match them.",
     "kind": "match",
     "hint": "Which sentence looks back at something you see, and which at something you know?",
     "pairs": [
      [
       "From the problem to the cause",
       "“That’s what it looks like. Where does it come from?”"
      ],
      [
       "From the cause to your proposal",
       "“Now we know that. What do we do about it?”"
      ],
      [
       "From your last point to your close",
       "“Those were the three. Now my request.”"
      ]
     ],
     "why": "Each bridge names what is done and opens what comes: from seeing to explaining, from explaining to acting, from acting to asking."
    },
    {
     "q": "A friend is showing you his new house. In the kitchen he says: “So no cooking happens here.” Which sentence takes you upstairs with a bridge?",
     "hint": "A good bridge carries something from one room into the next.",
     "options": [
      "“Right, up the stairs we go then, mind the little step.”",
      "“Cooking I don’t do, sleeping I do. Come on, I’ll show you.”",
      "“There’s new flooring upstairs, by the way, that was a job.”",
      "“Coffee in the kitchen first, or shall I show you the rest?”"
     ],
     "answer": "“Cooking I don’t do, sleeping I do. Come on, I’ll show you.”",
     "why": "From not cooking to sleeping: the room behind and the room ahead share one sentence. The step and the flooring are useful to know, but the thread is gone."
    }
   ],
   "situation": {
    "scene": "You are showing visitors through a distribution centre. At the packing tables you have told them how a box is made to size. Now you are walking to the loading dock, where the boxes go into lorries by region.",
    "ask": "What do you say on the way?",
    "model": "“So every order gets its own box. Only, a full box isn’t a delivered box yet. Come to the dock and you’ll see how it gets into the right lorry.”",
    "rubric": [
     "You say what you just had",
     "You say what comes now",
     "One can hear why the one follows the other"
    ]
   },
   "sayIt": "Tonight, tell someone two things about your day, with a bridge sentence between them that names the link.",
   "terms": [
    {
     "term": "bridge sentence",
     "def": "A sentence between two points: what was that, and what comes now."
    },
    {
     "term": "thread",
     "def": "What connects your points to each other and to your opening."
    }
   ]
  },
  {
   "id": "speak.structure.pitch",
   "gist": "Say what this listener has to hear to say yes: his problem, your solution, what it gives him and one step.",
   "title": "Pitching a proposal",
   "pre": [
    {
     "q": "Small orders go out in boxes that are too big. You want Tom, the packing lead, to say yes to a smaller size. Which sentence do you start with?",
     "hint": "What annoys Tom himself, leaving your idea aside?",
     "options": [
      "“I’ve got an idea for a new box size, with a drawing to show you.”",
      "“Big boxes and waste are a theme across the sector these days.”",
      "“Your people spend half the day stuffing paper into big boxes.”",
      "“I’ve measured for two weeks and want to show you the set-up.”"
     ],
     "answer": "“Your people spend half the day stuffing paper into big boxes.”",
     "why": "This is his department and his burden. Your idea, your measurements and the sector are material for later, once he is listening."
    }
   ],
   "parts": [
    {
     "id": "problem",
     "title": "Start with his problem",
     "teach": [
      "You bump into Tom and start on box sizes. He nods politely and looks over your shoulder.\n\nStart with what he finds awkward himself, in his words: “Your people spend half the day stuffing paper into boxes.” Now it is about his department.\n\nOnly then comes your idea, briefly: “For small orders I want one smaller size.”"
     ],
     "why": [
      "People say yes more readily to a solution for something that bothers them. Your finest detail is rarely that thing."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. Tom runs packing. Small orders go out in boxes that are too big: his people fill them with paper, and the roll keeps running out. You want to try one smaller size on table three for two weeks. Tom has two minutes.",
      "ask": "How do you start, and what do you ask him for?",
      "reveal": "“Your people fill half the box with paper, and then the roll is empty again. With a smaller size there is much less of that for small orders. Then someone has to fetch a new roll less often. May I try it on table three for two weeks, from Monday?”"
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "benefit",
     "title": "What will he notice?",
     "teach": [
      "“A smaller box saves cardboard.” Nice for the buyer. But what does Tom notice?\n\nName the benefit for him: what he will see differently on his own floor. “Someone has to fetch a roll of paper less often.”\n\nIf you aren’t sure, say you will count it during the trial. Don’t promise a number you haven’t got."
     ],
     "why": [
      "The same idea gives each person something different. Hearing someone else’s benefit, the listener has to work out for himself why it matters to him."
     ],
     "ask": [
      "r1",
      "c0",
      "c1"
     ]
    },
    {
     "id": "step",
     "title": "Ask for one next step",
     "teach": [
      "Tom says: “Interesting.” And nothing happens, because you asked for nothing.\n\nAsk for one next step, small enough to say yes to now, with what and when: “May I try it on table three for two weeks, from Monday?”\n\nYou know the written version from Projects, from “Writing the proposal”. Here you have two minutes and no paper."
     ],
     "why": [
      "A whole plan needs thinking over and asking around first. A trial at a single table he can often answer straight away."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "objection",
     "title": "When he objects",
     "teach": [
      "Tom says: “Another size? Then my people have to choose again.” That isn’t a no yet. It is what he needs to hear about before he says yes.\n\nAgree where he is right, say what you’ll do about it and ask for your step again: “True. That’s why we try one extra size, on one table. All right?”"
     ],
     "why": [
      "An objection shows what is on his mind. Talk past it and it stays there, and it comes back later as a no."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Your pitch, on the clock",
     "teach": [
      "Now a round of Structure frames: you pitch an improvement on the shop floor. The steps are on the screen.\n\nDecide two things before the clock runs: who is in front of you, and what he should say yes to at the end. Build the rest between those."
     ],
     "why": [
      "If you know whom you are talking to and where you want to end up, you only have to make the middle while the clock runs."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f10",
      "frameKnown": true
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear after a good pitch: “Okay, and what do you need from me?” If you already said it, you hear: “Go ahead.”",
   "recall": [
    {
     "q": "You want to try a digital job sheet at a grid company. You are talking to the head of admin, who gets the hours in late every month. Which first sentence is best?",
     "kind": "best",
     "hint": "Who is in front of you, and what bothers her?",
     "options": [
      "“You wait every month for the hours from the fitters.”",
      "“The fitters find that paper job sheet very awkward.”",
      "“I’d like to run a trial with a digital job sheet.”",
      "“Paper is a thing of the past, a lot of people say.”"
     ],
     "answer": "“You wait every month for the hours from the fitters.”",
     "close": "“The fitters find that paper job sheet very awkward.”",
     "why": "She is stuck with the late hours, so that is what she listens to. The fitters’ trouble is a good first sentence for their team leader."
    },
    {
     "q": "You propose to Tom that the boxes on the rack are arranged by size. Which sentence names the benefit for him?",
     "hint": "Tom walks round his own department tomorrow. What does he see?",
     "options": [
      "“The rack then looks tidy, just as we agreed under 5S.”",
      "“Your new people then grab the wrong box less often.”",
      "“I can do it myself in one afternoon, with a roll of stickers.”",
      "“The buyer then sees sooner what he has to reorder.”"
     ],
     "answer": "“Your new people then grab the wrong box less often.”",
     "why": "This touches Tom’s people and their work. It is true that the buyer can reorder sooner, but that is the buyer’s benefit, not Tom’s."
    },
    {
     "q": "You want a fixed bay for empty pallets at the loading dock. The woman in charge there quite likes it. Which last sentence asks for something she can say yes to now?",
     "hint": "Suppose she says yes. Do you both know what happens on Tuesday?",
     "options": [
      "“Think it over in peace and let me know what you make of it.”",
      "“Shall we sit down with everyone about the whole thing sometime?”",
      "“May I tape off one bay at door four for a week, from Tuesday?”",
      "“Can you approve bays along the whole loading dock today?”"
     ],
     "answer": "“May I tape off one bay at door four for a week, from Tuesday?”",
     "why": "One bay, one week, a start date: that is manageable. Approving bays along the whole dock is a request too, but too big for a short talk."
    },
    {
     "q": "The woman in charge of the dock says: “A bay like that costs me space.” You want the trial at door four. What is the best answer?",
     "kind": "best",
     "hint": "She gets something back on her worry first. Where do you end after that?",
     "options": [
      "“True. So it’s one bay, at one door. May we try it at door four?”",
      "“True, I see that. Shall I measure up the space again first?”",
      "“It isn’t that bad, your people will soon walk round it.”",
      "“I’ll come to that, first how much time your people gain.”"
     ],
     "answer": "“True. So it’s one bay, at one door. May we try it at door four?”",
     "close": "“True, I see that. Shall I measure up the space again first?”",
     "why": "You take her worry seriously, make the trial small and ask for your step. Measuring first is fair if you really have no answer, but here you have one."
    },
    {
     "q": "Twenty seconds into your pitch you notice you are still telling him how you worked it all out. He looks at his watch. What do you do?",
     "hint": "What does he need in order to say yes or no in a moment?",
     "options": [
      "Finish your working-out neatly first, so the story holds up",
      "Talk faster, so the rest of your pitch still fits in",
      "Go to what he will notice, and then to what you ask of him",
      "Stop and say you would rather explain it another time"
     ],
     "answer": "Go to what he will notice, and then to what you ask of him",
     "why": "How you worked it out can wait until he asks. Finishing feels neat, but it eats the time you need for his benefit and your request."
    }
   ],
   "practice": [
    {
     "q": "You propose reusable crates between two sites. Which sentences say what the warehouse manager will notice himself? Choose all that apply.",
     "kind": "all",
     "hint": "What is the manager standing next to tomorrow, with his own people?",
     "options": [
      "“Your people have fewer empty boxes to flatten.”",
      "“Our CO2 figures will look better next year.”",
      "“Your cardboard skip fills up less quickly.”",
      "“The supplier of the crates is very keen.”"
     ],
     "answers": [
      "“Your people have fewer empty boxes to flatten.”",
      "“Your cardboard skip fills up less quickly.”"
     ],
     "why": "Less flattening and a slower-filling skip he sees himself. CO2 figures count too, but someone else notices them."
    },
    {
     "q": "Who gets which first sentence? Match them.",
     "kind": "match",
     "hint": "For each person, think about what is on their desk this week.",
     "pairs": [
      [
       "The head of packing",
       "“Your people fetch new paper rolls all day long.”"
      ],
      [
       "The buyer",
       "“You order filling paper that ends up in the bin.”"
      ],
      [
       "Customer service",
       "“Customers email you about half-empty giant boxes.”"
      ]
     ],
     "why": "The idea is the same every time: a smaller box. The first sentence follows from what bothers this person."
    }
   ],
   "situation": {
    "scene": "In the returns department whole boxes go into the skip, while the packing tables take new ones. You want a one-week trial: stack good boxes separately. Fatma, who runs returns, has her skip emptied twice a day. She says at once: “That’s extra work for us.”",
    "ask": "Pitch in a few sentences and answer her objection.",
    "model": "“Your skip fills up twice a day with boxes that are still good. I want to stack them separately for the packing tables, so the skip needs emptying less often. (objection) True, stacking is extra. That’s why it’s one week first, and we see whether it is less work or more. May we start on Monday?”",
    "rubric": [
     "You start with what bothers her now",
     "You name what she will notice, without a number you haven’t got",
     "You agree where she is right and ask for one step with a date"
    ]
   },
   "sayIt": "Which idea do you have at work right now? Say out loud who has to say yes, what they will notice and which one step you ask for.",
   "terms": [
    {
     "term": "benefit for him",
     "def": "What the listener himself will notice differently if he says yes."
    },
    {
     "term": "next step",
     "def": "Something small, with what and when, that the other person can say yes to now."
    }
   ]
  },
  {
   "id": "speak.structure.cut",
   "gist": "When you get less time, keep your request and your strongest reason, don’t speed up and hand over the rest.",
   "title": "When your time is halved",
   "pre": [
    {
     "q": "You have ten minutes with the steering group of a haulier. The chair says: “We’re running late, you get three.” What do you do first?",
     "hint": "What has to happen in that room today, even if nothing else does?",
     "options": [
      "Click through the slides faster, so they see the whole story",
      "Ask for your full ten minutes, because it is too important",
      "Just start at the beginning and stop when the time is up",
      "Settle what they must decide today, and begin with that"
     ],
     "answer": "Settle what they must decide today, and begin with that",
     "why": "The decision is what your time was for. Start at the beginning and you are often still on the background when the three minutes are gone."
    }
   ],
   "parts": [
    {
     "id": "stays",
     "title": "What stays in",
     "teach": [
      "“We’ve run over: you get three minutes instead of ten.” You had eight slides.\n\nWhat stays: your request, the strongest reason and the one number or example that carries that reason. That is your core version. Make it in advance, on half a card, even when nobody asks.\n\nThe background, the measuring and the second idea don’t come along."
     ],
     "why": [
      "Under pressure you easily keep whatever comes first or what you worked on hardest. A choice you made at home only needs carrying out."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. Your story for the steering group: how you measured, three causes of waiting at the dock, a proposal for fixed loading times and the planning. Drivers now often wait 40 minutes. The chair says: “We’re running over. Three minutes.”",
      "ask": "What do you keep, and what do you say first?",
      "reveal": "“I’m asking today for a trial with fixed loading times, four weeks long. Drivers now often wait 40 minutes at the dock. You’ll get the measurements and the causes on one page this afternoon. May the trial start on Monday?”"
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "say",
     "title": "Don’t speed up",
     "teach": [
      "Don’t talk faster. Squeezing ten minutes into three gives a story nobody follows and that still doesn’t finish.\n\nNor should you say three times that you’ll be brief. Say it once: “Then I’ll give you the request and the reason.” And begin.\n\nNo need to apologise for the agenda. You didn’t make it."
     ],
     "why": [
      "Every sentence about the time comes out of your time. And someone who hears you hurrying listens to the hurry and less to your point."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "slot",
     "title": "Hand over the rest",
     "teach": [
      "If the decision won’t fit in three minutes, don’t cram it in. Give what you can and ask for a new moment: “This needs ten minutes with questions. May we do it Tuesday?”\n\nSend the rest today: one page, with a name they can phone.\n\nThere is more on this in Projects, in “In front of the board”."
     ],
     "why": [
      "A yes given in a hurry can be taken back later. A new moment costs a week; a decision that has to be redone usually costs more."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "long",
     "title": "First the long version",
     "teach": [
      "Take a proposal from your own work. You have a minute and a half.\n\nSay in your first sentence what you are asking. Then two or three reasons, with bridge sentences between them. End with your request.\n\nRemember your first sentence and your strongest reason. You’ll need them again in a moment, on the clock."
     ],
     "why": [
      "With your request in the first sentence, someone can cut you off anywhere without the most important thing missing."
     ],
     "voice": {
      "kind": "free",
      "seconds": 90,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "coreFirst",
       "endPoint",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "short",
     "title": "Cut while you talk",
     "teach": [
      "Same proposal, now thirty seconds. Simply start your long version.\n\nAs soon as you begin your third sentence, the chair in your head says: “Wrap up.” Don’t start again. Finish your sentence and breathe. Give your strongest reason, say what you’ll send and make your request once more. Then be quiet.\n\nDidn’t work? Record again."
     ],
     "why": [
      "At home you shorten with a pen. In a meeting it has to happen halfway through your story, and that goes better once you’ve done it aloud."
     ],
     "voice": {
      "kind": "free",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "endPoint",
       "calmPace",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "What a chair may say after a good short version: “Clear. Send that page and we’ll decide.”",
   "recall": [
    {
     "q": "You had ten minutes on half-empty return trips and now get three. You are asking for a four-week trial. What belongs in your core version? Choose all that apply.",
     "kind": "all",
     "hint": "What must someone know to say yes? The rest can go on paper.",
     "options": [
      "That you want to combine return trips for four weeks",
      "How you collected the data on the trips",
      "That the lorries now often come back half empty",
      "Who helped to prepare the trial",
      "How many trips that was last week",
      "Which other trial ideas you dropped"
     ],
     "answers": [
      "That you want to combine return trips for four weeks",
      "That the lorries now often come back half empty",
      "How many trips that was last week"
     ],
     "why": "Request, reason and the one number. How you got the data and who helped belongs on the page you send, or waits until someone asks."
    },
    {
     "q": "You are on the second of three causes and haven’t made your request yet. The chair says: “Half a minute left.” What is the best way to go on?",
     "kind": "best",
     "hint": "What must be said in those thirty seconds, whatever happens?",
     "options": [
      "“Then my request: a four-week trial. I’ll send the rest.”",
      "“Right, I’ll just finish this cause and then get to my question.”",
      "“Sorry, I prepared too many causes, I’ll try to be quick.”",
      "“Could I have five more minutes? This really matters.”"
     ],
     "answer": "“Then my request: a four-week trial. I’ll send the rest.”",
     "close": "“Right, I’ll just finish this cause and then get to my question.”",
     "why": "Your request is on the table even if you are cut off now. Finishing the cause is fine for half a sentence, but with half a minute you risk missing your request."
    },
    {
     "q": "Tom hears he gets half the time and wants to keep everything by talking faster. What do you advise him?",
     "hint": "What use is a story to a listener who can’t follow it?",
     "options": [
      "Faster is fine, if he pauses between the slides",
      "Show the slides first and then pick what counts",
      "Cut until the request, the reason and the number remain",
      "Say in advance he’ll be quick, so they pay close attention"
     ],
     "answer": "Cut until the request, the reason and the number remain",
     "why": "Saying less is not the same as saying it faster. Pauses between slides help little if the material stays the same."
    },
    {
     "q": "You get three minutes for a choice between two warehouse layouts, with many questions still open. What do you do?",
     "hint": "Can anyone choose responsibly in three minutes? If not, what do you need?",
     "options": [
      "Push for a quick yes, since that is why you’re here today",
      "Give your advice and strongest reason and ask for a new moment",
      "Make the request without a reason and send the reasoning later",
      "Show both layouts briefly and let them choose for themselves"
     ],
     "answer": "Give your advice and strongest reason and ask for a new moment",
     "why": "They hear where you stand and get time to choose. A quick yes on a choice with many open questions often comes back."
    },
    {
     "q": "Your long version builds up and puts the request in the last sentence. Halfway, the chair says: “Wrap up, your time’s gone.” What has the steering group heard?",
     "hint": "Picture your story in two halves. What is in the second?",
     "options": [
      "The main reasons, so most of the gain is already in",
      "A run-up, but not yet what you need from them",
      "The request too, since it follows from your reasons",
      "A calmly built picture, because you began at the start"
     ],
     "answer": "A run-up, but not yet what you need from them",
     "why": "With the request at the back, it is the first thing to be lost. Reasons without a request leave the steering group guessing."
    },
    {
     "q": "Your request was already in your first sentence. In the middle of your story you hear: “Wrap up.” Put in order what you do then.",
     "kind": "order",
     "hint": "First the sentence you are on, last the silence.",
     "items": [
      "You finish your sentence and take a breath",
      "You give your strongest reason",
      "You say what you will send today",
      "You make your request again and stop talking"
     ],
     "why": "Your reason goes before the rest, in case they cut you off again. They know your request already; now it is your close, and after it you say nothing more."
    }
   ],
   "practice": [
    {
     "q": "Your phone is on 3 per cent and you are locked out at your own front door. You ring your housemate. What do you say first?",
     "hint": "Suppose the phone dies after your first sentence.",
     "options": [
      "“Hey, it’s me. Guess what happened to my phone this morning.”",
      "“Quickly, my phone is nearly dead, so listen really carefully.”",
      "“Remember how I rushed out of the door this morning?”",
      "“I’m locked out without a key, can you please come and let me in?”"
     ],
     "answer": "“I’m locked out without a key, can you please come and let me in?”",
     "why": "If the phone dies now, your housemate knows enough. “Listen carefully” is well meant, but it costs the last per cent."
    }
   ],
   "situation": {
    "scene": "Toolbox talk at a grid company. You had ten minutes on three things: from Monday everyone drives in by the side gate, there is a new report button in the app, and the Christmas hampers are coming. A fault call comes in: the crew has to leave in two minutes.",
    "ask": "What do you say, and what do you do with the rest?",
    "model": "“One thing for now: from Monday you drive in by the side gate, the main gate is closing. I’ll put the report button and the hampers in the app this afternoon. Questions about the gate now, the rest tomorrow. So Monday: side gate.”",
    "rubric": [
     "Your first sentence is the one thing that cannot wait",
     "You say where the rest can be found",
     "Your last sentence repeats what they have to do"
    ]
   },
   "sayIt": "Take the next presentation in your diary and write its core version on half a card: request, strongest reason, one number.",
   "terms": [
    {
     "term": "core version",
     "def": "The short form you have ready in advance: your request, your strongest reason and the one number."
    },
    {
     "term": "run over",
     "def": "Of a meeting: take longer than planned, so your time shrinks."
    }
   ]
  }
 ],
 "setPiece": {
  "task": "Update the management team in about a minute and a half on something you are working on now and need a decision for. They already know there is something to decide, so start with that decision. Then tell them only what they need to know to say yes or no, and end with what you ask of them.",
  "voice": {
   "kind": "free",
   "seconds": 105,
   "measure": [
    "pauses",
    "pace",
    "phrases"
   ],
   "check": [
    "coreFirst",
    "decisionSaid",
    "clearEnd"
   ],
   "compare": "none"
  }
 }
};
