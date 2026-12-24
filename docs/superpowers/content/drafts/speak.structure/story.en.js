// speak.structure (EN), topic story: Stories with a point. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.structure.turn',
      gist: 'A story has a moment where something changes and a reason to tell it; choose that reason before you start.',
      title: 'Start, turn, point',
      pre: [
        {
          q: 'A colleague asks how your first day at the new client went. You tell him about the journey, your badge, the tour and lunch. After a minute he looks at his phone. What did he miss?',
          hint: 'What could he pass on to someone tonight?',
          options: [
            'More about the client, so that he can picture the place',
            'An overview at the start of the parts your day consisted of',
            'A moment where things went differently from what you expected',
            'A faster pace, so that the whole day fits into that minute',
          ],
          answer: 'A moment where things went differently from what you expected',
          why: 'He heard a row of things that came one after another. Nothing changed, so he couldn’t guess where it was going. More about the client only makes the row longer.',
        },
      ],
      parts: [
        {
          id: 'turn',
          title: 'Something has to change',
          teach: [
            '“So how was your first day there?” You can tell it all in order. That’s an agenda.\n\nA story has a turn: a moment where things go differently from what you thought. “I thought the queue at the packing machine came from the machine. Then I watched the operator spend ten minutes looking for the key to the film cupboard.”\n\nAt that second sentence people look up. So find that moment first.',
          ],
          why: [
            'Across studies, people understood and remembered a story better on average than an explanatory text (Mar and colleagues, 2021). This was reading and listening in experiments. Whether it still holds weeks later has hardly been studied.',
          ],
          ask: ['r0'],
        },
        {
          id: 'point',
          title: 'Know why you’re telling it',
          teach: [
            'A turn on its own is still an anecdote. You also need a point: what the other person should remember, or can do with it.\n\nTest it before you start. Finish this sentence in your head: “I’m telling this because…”\n\nWith the key: “…because we were looking for the waiting time in the wrong place.” Does nothing come, or just “because it was funny”? That’s fine at the bar. In a meeting, hold it back for now.',
          ],
          why: [
            'If you don’t know the point, you don’t know what can go either. So you tell everything and hope a reason turns up on the way. With the point in your head, you can choose while you talk.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'start',
          title: 'Start just before the turn',
          teach: [
            'Don’t start with how the project began. Start in a place and at a moment, just before something happens: “On Tuesday I was in the warehouse when a box came back.”\n\nThen the turn, and after that your point in one sentence.',
          ],
          why: [
            'Given a place and a time, the other person sees something. After four sentences of run-up he still doesn’t know whether this is the story yet.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. In the warehouse meeting Hanneke says:\n\n“On Tuesday a box came back. On top was a note from the customer: ‘Lovely lamp. Shame there’s no plug.’ (start)\nI was about to send a new one. Then I found the plug, under two layers of cardboard. (turn)\nWe pack so that nothing breaks. The customer has to be able to find it too.” (point)',
          },
          ask: ['r2'],
        },
        {
          id: 'say',
          title: 'Hold on to your point',
          teach: [
            'Now a round of Story chain. You get an opening sentence, and every few seconds something odd is added. Here you may make everything up.\n\nLook at the opening first and choose where you want to end up. When something cuts in, use it as your turn or as a detail, and carry on to your point.',
          ],
          why: [
            'At work things cut in too: a question, a phone, someone walking in. If you know your point, you can take a detour and still get there.',
          ],
          drill: { id: 'story', promptId: 'story:st02' },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'What a colleague may say after a long story: “Right… and then?”',
      recall: [
        {
          q: 'Four colleagues tell you about their morning. Who is telling a story with a turn? Choose all that apply.',
          kind: 'all',
          hint: 'Where had the speaker expected something else?',
          options: [
            '“This morning I left at seven, got stuck in traffic and came in at nine.”',
            '“I went to complain about late material. It had been there since six.”',
            '“First the stand-up, then two measurements, then coffee with purchasing.”',
            '“I went to report the printer, and the receptionist turned out to be fixing it herself.”',
          ],
          answers: [
            '“I went to complain about late material. It had been there since six.”',
            '“I went to report the printer, and the receptionist turned out to be fixing it herself.”',
          ],
          why: 'In these two something went differently from what the speaker thought. The traffic jam is annoying too, but it does what you expect of a jam, and the stand-up is a list.',
        },
        {
          q: 'Dennis waited an hour at a client’s gate because his name wasn’t on the visitor list. He’s telling the planner in his own team. Which sentence is his point?',
          hint: 'What can the planner do differently after the story?',
          options: [
            '“Book visits a day ahead, and nobody has to wait there for an hour.”',
            '“It’s about the gate at that client and how strict they are there.”',
            '“The moment the porter phoned for the third time was really something.”',
            '“I spent that whole hour sitting in the car, getting really wound up.”',
          ],
          answer: '“Book visits a day ahead, and nobody has to wait there for an hour.”',
          why: 'The planner can do something with this. “It’s about the gate” is the subject, not the point. The porter is a detail.',
        },
        {
          q: 'In a meeting you want to tell how a customer phoned about a parcel that was at the neighbours’. What is the best first sentence?',
          kind: 'best',
          hint: 'With which sentence is the listener somewhere straight away?',
          options: [
            '“It might help if I first explain how we send things out.”',
            '“Something funny happened to me, you really have to hear it.”',
            '“We had something with the carrier last month too, remember?”',
            '“Friday at five I picked up the phone: a customer wanted his parcel.”',
          ],
          answer: '“Friday at five I picked up the phone: a customer wanted his parcel.”',
          close: '“Something funny happened to me, you really have to hear it.”',
          why: 'A time, a place and someone looking for something: you’re in it at once. “Something funny” makes people curious and works at the kitchen table, but it promises a laugh instead of a point.',
        },
        {
          q: 'Put this story in the order start, turn, point.',
          kind: 'order',
          hint: 'Which sentence can you only say once the other two have happened?',
          items: [
            '“On Monday I was waiting at reception for the team leader.”',
            '“Then it turned out the visitor next to me had been there since eight, for the same man.”',
            '“Since then I send a short message that morning to say I’m coming.”',
          ],
          why: 'First where you are, then what went differently, then what you take from it.',
        },
        {
          q: 'At work you’re telling about a missed delivery; your point is that you phone the supplier the day before. Halfway someone asks: “Was that the one with the blue lorry?” What do you do?',
          hint: 'He gets an answer. Where do you want to end up after it?',
          options: [
            '“Yes, that one. I’ve got another story about that supplier, actually.”',
            '“Yes, that one. So these days I ring him a day ahead.”',
            '“I’ll get to that, just let me go back to the beginning first.”',
            '“I’m not sure where I was. Shall I start the story again?”',
          ],
          answer: '“Yes, that one. So these days I ring him a day ahead.”',
          why: 'A short answer and on to your point. Another story about that supplier takes you further from your point, and starting again uses up the patience you still had.',
        },
      ],
      practice: [
        {
          q: 'At a birthday your uncle has reached “and then” number seven about his caravan. Which question rescues him, kindly?',
          hint: 'He may no longer know where he was heading either.',
          options: [
            '“Hang on, how old was that caravan, roughly speaking?”',
            '“Hang on, which road did you take to get there then?”',
            '“Hang on, before the story goes on, who wants more cake?”',
            '“Hang on, when did you think: this is going wrong?”',
          ],
          answer: '“Hang on, when did you think: this is going wrong?”',
          why: 'That takes him straight to the turn, and the point often follows by itself. Questions about age or route bring more “and then”.',
        },
      ],
      situation: {
        scene: 'Over coffee a colleague asks: “So, that first week at the client?” On Tuesday you had an appointment with the manager. It fell through. An operator took you along and showed you a piece of cardboard on which she keeps track of the faults herself. They aren’t in the system.',
        ask: 'Tell it in a few sentences: start, turn, point.',
        model: '“On Tuesday I was ready for the manager, and he didn’t show. An operator took me along and showed me a piece of cardboard: she tracks the faults on it herself, and they aren’t in the system. So before I pull figures from it, I’ll ask at the line what’s missing.”',
        rubric: [
          'You start at a moment, not with the reason for the project',
          'There is a moment where things went differently',
          'You end with one sentence that says why you’re telling this',
        ],
      },
      sayIt: 'What went differently from what you expected this week? Tell it in three sentences: where you were, what happened, what you take from it.',
      terms: [
        { term: 'turn', def: 'The moment in your story where things go differently from what was expected.' },
        { term: 'point', def: 'What the other person should remember from your story, or can do with it.' },
      ],
    },
    {
      id: 'speak.structure.star',
      gist: 'Tell about your own work in four steps, say “I” where you did it and be honest about what it delivered.',
      title: 'Say what you did',
      pre: [
        {
          q: 'Your manager asks what you did at your last client. You say: “We tackled the planning and we talked to people a lot.” What does she still not know?',
          hint: 'She wants to know what she can give you to do next time.',
          options: [
            'How big the team was and how long the work there took',
            'Which part of that work was yours, and what came out of it',
            'Which method the team used and why it was that method',
            'What the client paid for the work and whether there was more',
          ],
          answer: 'Which part of that work was yours, and what came out of it',
          why: 'She hears that something happened, but not what you can do. The method may be interesting, but she doesn’t know whether you chose it either.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Situation, task, action, result',
          teach: [
            '“What did you do there?” For a question like that there is STAR, four pieces in a fixed order.\n\nSituation: where you were and what was going on, in one or two sentences. Task: what you had to do. Action: what you did, step by step. Result: what was different afterwards.\n\nMost of the time goes to the action. That’s where the other person hears how you work.',
          ],
          why: [
            'A long situation is easy to tell, because you know it well. It just leaves little time for the piece the question was about.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Dennis says:\n\n“At a grid company, fitters filled in the same form twice after every job. (situation)\nI had to find out why. (task)\nI rode along for a day and laid the two forms side by side. The second was for the invoicing department. I asked them which fields they really needed, and made one form with two fitters. (action)\nThree of the four crews now fill it in once. The fourth will follow; their tablets still need replacing.” (result)',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'i',
          title: 'I or we',
          teach: [
            '“We made a new form.” Who is we? Say “I” where you did it and “we” where the team did it. So: “I put the fields side by side. The fitters tested what was left.”\n\nThat isn’t showing off. You’re also giving the others their own work back.',
          ],
          why: [
            'DDI, a firm that says it invented STAR, advises interviewers to ask what the candidate did, not what the team did. If you only say “we”, a listener can’t find your part.',
          ],
          ask: ['r2'],
        },
        {
          id: 'result',
          title: 'The result, even if it’s half',
          teach: [
            'End with what is different now. If you have a number you can explain, give it. If you don’t, say what you see.\n\nIf it half worked, say so: “Two lines do it this way, the third doesn’t yet.” Or: “I don’t know yet whether it’ll last.”',
          ],
          why: [
            'Anyone who asks at the client hears how things really are. A half result that is true survives that question. A neatly finished story doesn’t.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'say',
          title: 'Tell it out loud',
          teach: [
            'Now a round of Structure frames, about a time you had to convince someone. Pick something that really happened, even if it’s small. If the app asks which order fits, you know it already: the four steps of this lesson.\n\nThink of your last sentence first: what was different afterwards? Keep the beginning to two sentences.',
          ],
          why: [
            'A small story that is real can be filled out whatever they ask next. With a polished one you have to remember, while talking, what you added.',
          ],
          drill: { id: 'frame', promptId: 'frame:f02' },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What you hear in a talk about your work: “Nice project. But what did you actually do?”',
      recall: [
        {
          q: 'Put this answer in the order situation, task, action, result.',
          kind: 'order',
          hint: 'First find the sentence that sets the place, then the one about what was asked of you.',
          items: [
            '“At a wholesaler, visitors sometimes stood at the desk for a quarter of an hour.”',
            '“I was asked to find out where that waiting time came from.”',
            '“I counted who came in for a week and put a bell at the second desk.”',
            '“Since then someone steps in, and the queue is shorter.”',
          ],
          why: 'First the place, then what you had to do, then what you did, then what was different afterwards.',
        },
        {
          q: 'You’re telling about an archive move. Which sentence is your task?',
          hint: 'What was on your plate before you had done anything at all?',
          options: [
            '“I had to make sure nobody spent a day without their files.”',
            '“The archive was spread over three places in the building.”',
            '“I agreed a moving day with the departments, one by one, myself.”',
            '“After two weeks the archive was together in one single place.”',
          ],
          answer: '“I had to make sure nobody spent a day without their files.”',
          why: 'This is what was asked of you. Agreeing days with departments is already what you did to make it happen.',
        },
        {
          q: 'In your appraisal you talk about a new cleaning schedule. You wrote the first version and the shift improved it. What is the best thing to say?',
          kind: 'best',
          hint: 'In which sentence can she tell your work and the shift’s apart?',
          options: [
            '“We made a new schedule together and then we improved it.”',
            '“I made a new schedule, and it is now being used at the line.”',
            '“I wrote the first version; the shift took four lines out of it.”',
            '“There is a new schedule at the line now and the shift likes it.”',
          ],
          answer: '“I wrote the first version; the shift took four lines out of it.”',
          close: '“We made a new schedule together and then we improved it.”',
          why: 'She now knows what you did and what the shift did. “We” is a good answer when someone asks about the project, but this conversation is about you.',
        },
        {
          q: 'You helped a team with the store for spare parts. Which sentences are a result? Choose all that apply.',
          kind: 'all',
          hint: 'Imagine someone asks what is different now from before you came.',
          options: [
            '“I watched for three days and took notes.”',
            '“Fitters can now see for themselves whether a part is in stock.”',
            '“It was a difficult team, but in the end they joined in.”',
            '“Finding a part now takes five minutes; it used to take half an hour.”',
          ],
          answers: [
            '“Fitters can now see for themselves whether a part is in stock.”',
            '“Finding a part now takes five minutes; it used to take half an hour.”',
          ],
          why: 'These two say what has changed, with or without a number. Watching is action, and “a difficult team” says how it felt.',
        },
        {
          q: 'Your manager asks whether your proposal for order intake works. Two of the three salespeople use it, the third doesn’t. What do you say?',
          hint: 'She will run into that third salesperson herself next week.',
          options: [
            '“Yes, it’s running. The salespeople speak well of it.”',
            '“With two of the three, yes. I’m seeing the third on Monday.”',
            '“That’s hard to say, it depends a lot on the person.”',
            '“No, not really, because not everyone has joined in yet.”',
          ],
          answer: '“With two of the three, yes. I’m seeing the third on Monday.”',
          why: 'She knows how far it is and what you’re still doing. “It’s running” stops being true once she talks to the third, and “no” throws away what did work.',
        },
        {
          q: 'You play back your one-minute recording. After forty seconds you’re still on the state the client was in. What do you change?',
          hint: 'Which of the four pieces was the question about?',
          options: [
            'I talk faster, so that the four pieces still fit inside it',
            'I leave out the result, because they can work that out themselves',
            'I ask for two minutes, so that the situation can go in as well',
            'I cut the situation to two sentences and give the action room',
          ],
          answer: 'I cut the situation to two sentences and give the action room',
          why: 'The other person wants to know what you did. Talking faster keeps the long run-up, and without a result he doesn’t know whether it got anywhere.',
        },
      ],
      practice: [
        {
          q: 'You’re asked: “Tell me about something that failed.” Can you use the same four pieces?',
          hint: 'What could you give as the result if it didn’t work?',
          options: [
            'No, because after a failure there is nothing you can call a result',
            'Yes, if you tell the result so that it sounds as if it worked',
            'Yes, with as result what happened and what you now do differently',
            'No, you start with your excuses and tell the rest after that',
          ],
          answer: 'Yes, with as result what happened and what you now do differently',
          why: 'A result is what came after, also when it disappointed. Making it prettier shows at the first follow-up question.',
        },
      ],
      situation: {
        scene: 'In a conversation your manager asks: “Name something you sorted out yourself.” At a food plant there were three versions of the same work instruction. You collected them, chose the right one with the team leader and hung it at the line. Two weeks later there was still an old one in a drawer.',
        ask: 'Answer in four steps, in about half a minute.',
        model: '“At a food plant there were three versions of the same work instruction. I had to make sure one was left. I collected all three, chose the right one with the team leader and hung it at the line. Everyone there works with that one now, though after two weeks I still found an old one in a drawer.”',
        rubric: [
          'The situation takes two sentences at most',
          'You say “I” for what you did',
          'You give the result as it is, including what isn’t right yet',
        ],
      },
      sayIt: 'What did you do this week that wouldn’t have happened without you? Say it in four sentences, one per step.',
      terms: [
        { term: 'STAR', def: 'An order for something you’ve been through: situation, task, action, result.' },
        { term: 'task', def: 'What you had to do or get done in that situation.' },
        { term: 'result', def: 'What was different afterwards, even if only half.' },
      ],
    },
    {
      id: 'speak.structure.detail',
      gist: 'Choose the one detail that carries your point for this listener, cut the rest, and give a figure when he needs one.',
      title: 'One detail, one point',
      pre: [
        {
          q: 'One night in a cheese warehouse the turning machine stood still for four hours. The lamp that signals this hangs by the entrance; the night worker works at the back. You tell maintenance. Which detail must be in?',
          hint: 'What do they need to know to be able to change something?',
          options: [
            'That the lamp hangs by the entrance and the man works at the back',
            'That the cheeses that night had been on the shelf for seven weeks',
            'That the night worker has worked in that warehouse for twenty years',
            'That it was freezing outside, so the door stayed shut that night',
          ],
          answer: 'That the lamp hangs by the entrance and the man works at the back',
          why: 'That’s where maintenance sees the gap: the signal doesn’t reach him. The twenty years make the man real, but change nothing about what has to happen.',
        },
      ],
      parts: [
        {
          id: 'choose',
          title: 'Choose the detail per listener',
          teach: [
            'In Projects, in “Lessons that travel”, you tell a lesson as a story. Here you choose what stays in it.\n\nOne story has ten details. You keep the load-bearing detail: take it away and your point falls over.\n\nThat depends on who’s listening. Maintenance needs to hear where the lamp hangs. The plant manager needs to hear that nobody knew for four hours.',
          ],
          why: [
            'A listener doesn’t remember it all. Give him five details and he picks for himself, and he may pick the frost instead of the lamp.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'cut',
          title: 'What can go?',
          teach: [
            'Test each detail: take it out and say your point. If it stands just as well, that was a side detail.\n\nOften the one you liked most is what goes, such as everything you had to do yourself to find it out.',
          ],
          why: [
            'What cost you the most effort feels important. The other person wasn’t there and doesn’t need that effort to get your point.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Hanneke wants to tell the plant manager about that night:\n\n“At two the machine stopped. It was freezing, so the doors were shut. Kees has worked there for twenty years. The lamp by the entrance came on. I cycled over there myself at six. Kees noticed at six.”',
            ask: 'Her point: a fault can go unseen for four hours. What does she keep?',
            reveal: '“At two the turning machine stopped. The lamp by the entrance came on, Kees was working at the back, and he saw it at six. That’s how a fault here can go unseen for four hours.”\n\nThe frost, the twenty years and the bike go.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'figure',
          title: 'When a figure is better',
          teach: [
            'A story shows how it went one time. If someone asks how often, how much or what it costs, give the figure. “Four times since September” tells no story.\n\nIf you have both, they can go together: first the figure, then that one night, or the other way round. If you don’t have the figure, say you still have to count it.',
          ],
          why: [
            'In research on health campaigns, figures changed more what people believed and thought, and stories more what they intended to do (Zebregs and colleagues, 2015). That was not about work.',
          ],
          ask: ['r3'],
        },
        {
          id: 'first',
          title: 'Sixty seconds, first time',
          teach: [
            'Pick something you saw at work, and one listener by name. Don’t write anything out.\n\nTell it in a minute: where you were, what changed, your point. Choose beforehand the one detail that has to stay. Listen back and count what hung around it.',
          ],
          why: [
            'Listening back shows what you missed while talking: a second example, an explanation nobody asked for, a point that changed shape twice.',
          ],
          voice: {
            kind: 'free',
            seconds: 60,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['endPoint', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
        {
          id: 'again',
          title: 'Once more, with less',
          teach: [
            'Tell the same story again, to the same person. Take out one thing you mentioned the first time.\n\nYou may finish well within the minute. Then listen: do you hear your point more clearly at the end?',
          ],
          why: [
            'The second time you already know the turn. Then you dare to let go of the run-up, because you know you’ll get there.',
          ],
          voice: {
            kind: 'free',
            seconds: 60,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['endPoint', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you may hear after a story full of details: “And what are you trying to tell me?”',
      recall: [
        {
          q: 'A fitter stood at an empty house: the customer had moved in April. Match each listener to the detail you keep for them.',
          kind: 'match',
          hint: 'What can each of them do after the story?',
          pairs: [
            ['The fitters’ planner', 'He drove an hour and a half for nothing'],
            ['The person who runs the customer system', 'The system still had the old address'],
            ['The head of customer service', 'The customer had taken a day off for it'],
          ],
          why: 'The planner has lost the trip, whoever runs the system can have the address updated, and customer service has something to put right with the customer.',
        },
        {
          q: 'The plant manager has one minute and wants to know why the morning ran late. What is the best sentence to start with?',
          kind: 'best',
          hint: 'Which detail answers his question, and which one is about the fix?',
          options: [
            '“Last night the turning machine stood still for four hours, unnoticed.”',
            '“The fault lamp for the turning machine hangs by the warehouse entrance.”',
            '“This morning the night worker told me the whole story.”',
            '“The turning machine has been playing up a while, the night worker says.”',
          ],
          answer: '“Last night the turning machine stood still for four hours, unnoticed.”',
          close: '“The fault lamp for the turning machine hangs by the warehouse entrance.”',
          why: 'He asks why the morning ran late: four hours of standstill is the answer. The lamp comes after; that sentence belongs first when he asks how to prevent it.',
        },
        {
          q: 'Your point: the customer can’t find the manual because it is at the bottom of the box. Which details can go? Choose all that apply.',
          kind: 'all',
          hint: 'Take out one at a time and say the point again.',
          options: [
            'The customer’s note: “Where is the manual?”',
            'That you opened that return just before lunch',
            'That the manual turned out to be under the packing fill',
            'That the box came back with a different carrier',
            'That you first had to go and find three colleagues',
          ],
          answers: [
            'That you opened that return just before lunch',
            'That the box came back with a different carrier',
            'That you first had to go and find three colleagues',
          ],
          why: 'The note and the place of the manual carry the point. Lunch, carrier and your search can be taken out without anything falling over.',
        },
        {
          q: 'You have told about that night. The plant manager asks: “Was that one time or does it happen more often?” You counted four reports since September. What do you say?',
          hint: 'What does he need in order to compare it with his other problems?',
          options: [
            '“Kees already mentioned it once last winter, back then.”',
            '“That one night says enough: four hours really is a lot.”',
            '“Four times since September. Three of those at night.”',
            '“I can also tell you how things went the second time.”',
          ],
          answer: '“Four times since September. Three of those at night.”',
          why: 'He asks how often, so a count belongs there. A second story still leaves him guessing.',
        },
        {
          q: 'You tell about a visitor who walked around in the rain, lost: there is no sign at the entrance. In your first recording you also mention his expensive car and your busy morning. What do you do in the second?',
          hint: 'What can you take out without anyone missing anything?',
          options: [
            'Leave the story as it is and say at the end it was about the sign',
            'Keep the sign and cut the rest to half a sentence or to nothing',
            'Save the sign for the end, as a surprise after everything else',
            'Keep your busy morning, because it shows that you were there',
          ],
          answer: 'Keep the sign and cut the rest to half a sentence or to nothing',
          why: 'The load-bearing detail gets the room. If you only say at the end that it was about the sign, the other person has to forget the car and your morning again.',
        },
        {
          q: 'You play your two recordings one after the other. The second is twenty seconds shorter. How do you know whether it is also better?',
          hint: 'What were you telling the story for?',
          options: [
            'Check whether you talked faster in the second than the first',
            'Count whether the second has fewer sentences than before',
            'Check that you didn’t fall silent anywhere in the second',
            'Play it to someone and ask what they remember from it',
          ],
          answer: 'Play it to someone and ask what they remember from it',
          why: 'If he names your point, it works. Shorter, faster or without silences can also mean the point went out with the rest.',
        },
      ],
      practice: [
        {
          q: 'Your friend is telling about his holiday and starts with the alarm clock on day one. His point turns out to be: the best meal was at a petrol station. What may stay?',
          hint: 'There are nine more days of holiday on the way. Save yourself.',
          options: [
            'The alarm, the traffic jams and the view from the campsite',
            'The daily weather, so that you feel what the holiday was like',
            'The hunger, the petrol station and the first bite there',
            'The price of petrol and the route that ran along the coast',
          ],
          answer: 'The hunger, the petrol station and the first bite there',
          why: 'Those three carry the point: you expected nothing of a petrol station. The rest is a photo album.',
        },
      ],
      situation: {
        scene: 'You want to persuade the IT manager of a grid company to look at the job sheet. A fitter with thirty years in the job filled it in last week in a cellar. With no signal it was all gone, and in the van he typed it again, twenty minutes. His coffee was cold.',
        ask: 'Tell it in three sentences, with one detail that carries your point.',
        model: '“Last week a fitter filled in his job sheet in a cellar. There was no signal, it was all gone, and in the van he spent twenty minutes typing the same thing again. So the sheet has to be saved without a signal, and I’d like to look at that with you.”',
        rubric: [
          'You keep the detail the IT manager can act on',
          'The coffee and the years of service are out',
          'Your last sentence says what you want from him',
        ],
      },
      sayIt: 'Take a story you tell more often. Which detail can go? Try telling it without.',
      terms: [
        { term: 'load-bearing detail', def: 'The detail your point rests on: without it, the point falls over.' },
        { term: 'side detail', def: 'Something in your story that you can take out without changing your point.' },
      ],
    },
    {
      id: 'speak.structure.move',
      gist: 'To get a group to do something, tell a story you are allowed to tell, without dressing it up, and ask one thing.',
      title: 'A story that gets things moving',
      pre: [
        {
          q: 'On Saturday your teammate Dennis had to umpire a youth match on his own. He grumbled to you about it. On Thursday you want to ask the team to cancel earlier. What do you do first?',
          hint: 'Whose story is this?',
          options: [
            'Tell it on Thursday without his name, so nobody can complain',
            'Find out who didn’t turn up, so that you can speak to that person',
            'Turn it up a bit, so the team feels how unpleasant it was',
            'Ask Dennis whether you may tell it, with or without his name',
          ],
          answer: 'Ask Dennis whether you may tell it, with or without his name',
          why: 'He told you, not the team. Leaving out the name seems safe, but in a team people soon know who had to umpire on Saturday.',
        },
      ],
      parts: [
        {
          id: 'whose',
          title: 'Whose story is it?',
          teach: [
            'A story about yourself is yours to tell. If someone else is in it, it’s theirs too.\n\nAsk yourself: who will recognise himself? Could it bother him? Did he tell you in confidence? In that last case you don’t pass it on without asking.\n\nOften you can also take your own side of it: what you saw, or did yourself once.',
          ],
          why: [
            'In a team or a department, “someone” is rarely anonymous. If he hears his own day told back without having known, he’ll tell you less next time.',
          ],
          ask: ['r0'],
        },
        {
          id: 'group',
          title: 'What should they do next?',
          teach: [
            'A story for a group ends with an invitation: one thing they can do, when, and where.\n\n“Can’t umpire? Put it in the app by Thursday evening at the latest, and I’ll find someone else.”\n\n“We all need to pay more attention to this” sounds good, and nobody knows what to do differently on Saturday.',
          ],
          why: [
            'Right after a story you have their attention. Give them something small and clear and someone can say yes there and then. A lesson about responsibility is more likely to make people defend themselves.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ask',
          title: 'Ask permission',
          teach: [
            'Ask beforehand and in private: “On Thursday I’d like to tell them about Saturday. Is that all right, with your name? No is fine too.”\n\nAlso tell him what you’re going to say. Permission for “something about Saturday” is not permission for his grumbling about someone else.\n\nIf it’s no, you don’t tell it, not even half.',
          ],
          why: [
            'Without “no is fine too”, people easily say yes because you’re the captain or the consultant. Then you have a yes they didn’t mean.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. On Saturday Dennis said: “Two halves on my own, and the other side’s coach had a comment on everything.”\n\nOn Thursday you want to ask your team for help. In your head it is already becoming: “Dennis got shouted at and the children were in tears.”',
            ask: 'What do you ask Dennis, and what do you say on Thursday?',
            reveal: 'To Dennis: “May I say on Thursday that you were umpiring on your own on Saturday?”\n\nOn Thursday: “On Saturday Dennis umpired a youth match alone, both halves. If you can’t make it, put it in the app by Thursday.”\n\nNobody told you about tears or shouting. You didn’t need the coach’s comments.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'say',
          title: 'Say it to the team',
          teach: [
            'Now a round of Real life: a short talk to your team, with many new players. The card asks for what, why, and one thing everyone does now.\n\nYour why is a story of your own: your first training session here. One moment, no bigger than it was. Tell it first. End with your invitation and stop.',
          ],
          why: [
            'A group notices when you lay it on. An ordinary moment that is true, with a date and a place in it, is one you can also repeat later.',
          ],
          drill: { id: 'real', promptId: 'captain:c36' },
          ask: ['r3'],
        },
        {
          id: 'repair',
          title: 'When it turns out wrong',
          teach: [
            'You tell stories like this at work too. At the morning meeting you said a fitter had to go back to the warehouse three times. Afterwards he tells you it was once.\n\nCorrect it with the same people: “I said three times. It was once. My request stands: check your bag before you drive off.”\n\nNo long story about how it happened.',
          ],
          why: [
            'If someone else finds out first, the talk is about your story instead of your request. Correct it yourself and your request can stand.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What a teammate may say: “Couldn’t you have asked me first?”',
      recall: [
        {
          q: 'On Thursday you want to tell something. Match each story to what you do first.',
          kind: 'match',
          hint: 'For each story, look at who is in it and what they have already said.',
          pairs: [
            ['You forgot the shirts yourself', 'Tell it, the story is yours'],
            ['A teammate grumbled to you about his Saturday', 'Ask him first whether you may'],
            ['A player said no when you asked', 'Don’t tell it, not even without a name'],
          ],
          why: 'Your own mistake is yours. The grumbling is his, so you ask. After a no, leaving out the name is no way out, because in a team they recognise him.',
        },
        {
          q: 'You told the team how two balls were left on the pitch last week because you hadn’t counted them. What is the best last sentence?',
          kind: 'best',
          hint: 'With which sentence does everyone know what they’ll do on Saturday?',
          options: [
            '“Whoever is last off the pitch on Saturday counts the balls.”',
            '“Let’s try to pay a bit more attention to it as a team this season.”',
            '“I think we really have to grow up as a team about this.”',
            '“Next time I’ll count the balls properly myself, no problem.”',
          ],
          answer: '“Whoever is last off the pitch on Saturday counts the balls.”',
          close: '“Let’s try to pay a bit more attention to it as a team this season.”',
          why: 'One thing, with a moment and a person. “Pay more attention” sounds pleasant and will do if you only want to set the mood, but nobody knows what to do.',
        },
        {
          q: 'An operator told you about a mistake she made herself. You want to use it at the team start. Which sentences really ask her permission? Choose all that apply.',
          kind: 'all',
          hint: 'With which sentence can she say no, and does she know what she says yes to?',
          options: [
            '“I’ll mention that order at the team start tomorrow, you won’t mind.”',
            '“May I tell them tomorrow how that order went wrong, with your name?”',
            '“I’ve already told your boss, is that okay with you now?”',
            '“Shall I mention it tomorrow without you? You can say no.”',
          ],
          answers: [
            '“May I tell them tomorrow how that order went wrong, with your name?”',
            '“Shall I mention it tomorrow without you? You can say no.”',
          ],
          why: 'Beforehand, with what you’re going to say, and with room for no. “I’m sure you won’t mind” fills in her answer, and afterwards it is no longer a question.',
        },
        {
          q: 'You’re telling new colleagues how a delivery went wrong. This is what you know: one order sat for a day, and the customer rang about it twice. Which sentence do you keep?',
          hint: 'What can you still maintain with the planner in the room?',
          options: [
            '“Orders were left lying that week, and customers kept on ringing.”',
            '“An order didn’t move for a day, and the customer had to ring twice.”',
            '“An order sat there for a day, and the customer was furious.”',
            '“That one order very nearly cost us the customer for good.”',
          ],
          answer: '“An order didn’t move for a day, and the customer had to ring twice.”',
          why: 'Ringing twice is what happened. That the customer was furious or nearly left is something you add. And with “orders” and “customers”, one case becomes a whole week.',
        },
        {
          q: 'In the meeting you told them about a broken lamp: the box was too empty, so fill them better. Afterwards Hanneke says: “The carrier dropped that box.” What do you do?',
          hint: 'Who still has the wrong picture now?',
          options: [
            'Admit it to Hanneke and leave it at that between you',
            'Explain that the request was good, so the example was too',
            'Wait until someone asks about it, and explain it then',
            'In that same meeting, correct the part that was wrong',
          ],
          answer: 'In that same meeting, correct the part that was wrong',
          why: 'Everyone who heard it now thinks the box was badly filled. Talking only to Hanneke helps her, but not that picture.',
        },
      ],
      practice: [
        {
          q: 'Dennis says: “Go ahead and tell it, but not with my name.” Your whole team knows he had to umpire on Saturday. What do you say to him?',
          hint: 'Can you promise what he asks?',
          options: [
            '“They know you were umpiring. Still fine, or shall I drop it?”',
            '“Sure, I’ll leave your name out, so the team won’t know it was you.”',
            '“Don’t worry, the team will think it’s great that you umpired.”',
            '“Then I’ll say a player from another team was umpiring, okay?”',
          ],
          answer: '“They know you were umpiring. Still fine, or shall I drop it?”',
          why: 'You don’t promise what you can’t deliver, and you leave the choice with him. Making up another team means it’s no longer a true story.',
        },
      ],
      situation: {
        scene: 'You want your team to put the goals back themselves after training. Last week the groundsman did it alone and got home late. He told you and is happy for you to mention it.',
        ask: 'Say it to your team, with the story and your request.',
        model: '“Last week the groundsman dragged the goals back on his own after our training, and he got home late because of it. He’s fine with me telling you. From Thursday, four of us put them back before we shower. Who’s in this week?”',
        rubric: [
          'You say what happened without making it bigger',
          'The other person in the story has agreed to it',
          'You end with one thing, with a moment to it',
        ],
      },
      sayIt: 'Whose is the story you wanted to tell this week? Ask them before you tell it.',
      terms: [
        { term: 'permission', def: 'A yes from the person it is about, beforehand, to what you are really going to say.' },
        { term: 'invitation', def: 'The one thing you ask the group to do after your story.' },
      ],
    },
  ],
};
