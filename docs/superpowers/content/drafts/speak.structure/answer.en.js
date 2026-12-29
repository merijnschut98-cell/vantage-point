// speak.structure (EN), topic answer: Answer first. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.structure.first',
      gist: 'Use your first sentence to answer what the other person wants to know, then give one reason, and stop.',
      title: 'Your answer in the first sentence',
      pre: [
        {
          q: 'On the stairs your manager asks: “Will we make Friday?” You know it will be Tuesday. How do you start?',
          hint: 'Ten steps from now she is upstairs. What does she want to know by then?',
          options: [
            '“The supplier won’t send it until Monday, so it’ll be Tuesday.”',
            '“Friday will be tight, but we might still make it.”',
            '“No, Friday won’t work. It’ll be Tuesday.”',
            '“Nearly. We’re still waiting for the supplier.”',
          ],
          answer: '“No, Friday won’t work. It’ll be Tuesday.”',
          why: 'She asked if it will be Friday, and now she knows. Start with the supplier and she gets the same news, but only at the end. And “tight” or “nearly” sounds as if Friday is still possible.',
        },
      ],
      parts: [
        {
          id: 'sentence',
          title: 'Yes or no first',
          teach: [
            '“Will we make Friday?” You begin: “Well, the supplier was going to send it yesterday, and then he rang to say…” Your manager waits. Is that a yes or a no?\n\nTurn it round: answer first, then one reason. “No, it’ll be Tuesday. The supplier isn’t sending it until Monday.” Done. If she wants more, she will ask.\n\nFor a whole story you know this from Projects, from “Communicating with stakeholders”. Here it is about that one sentence on the stairs.',
          ],
          why: [
            'Readers of a vague text remembered more when they got a title or picture first (Long and Spooner, 2010). That was reading, not talking. From practice: once you know the answer, the reason makes sense sooner.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Ruud, head of planning, asks Iris: “Can the new roster start on Monday?”\n\nFirst try: “We tested it with two departments, and in purchasing we saw…” Ruud still knows nothing.\nSecond try: “Sure.” Ruud puts it in the plan, and in purchasing it gets stuck.\nThird try: “Yes, for two of the three departments. Purchasing follows a week later, because their working hours aren’t right yet.”\n\nRuud says: “Then I’ll ring purchasing.”',
          },
          ask: ['r0'],
        },
        {
          id: 'behind',
          title: 'The question behind the question',
          model: { id: 'speak.structure.first.behind', after: 0 },
          teach: [
            '“Are you busy?” It sounds like friendly interest. Often your colleague wants to know if you can take something on.\n\nIf you hear a question behind the question, answer that one: “I can fit in one more small job this week.” If you’re not sure, say what you think you hear: “Are you asking if I can take something over?”\n\nDon’t spend long guessing. If someone asks yes or no, say yes or no first.',
          ],
          why: [
            'Answer the literal words neatly, and he still has to come out with his real question. Asking what he means costs you one sentence.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'unknown',
          title: 'When you don’t know yet',
          model: { id: 'speak.structure.first.unknown', after: 0 },
          teach: [
            'You don’t know yet if Friday will work. Then that is your answer: “I don’t know yet. I’m ringing the supplier at three, and I’ll tell you right after.”\n\nDon’t say yes because she would like to hear it. And don’t start with everything you do know. She would listen for a minute to an answer that never comes.',
          ],
          why: [
            'With a time in it she can get on: she knows when she will hear something and doesn’t have to chase you.',
          ],
          ask: ['r2'],
        },
        {
          id: 'say',
          title: 'Say it in fifteen seconds',
          teach: [
            'Think of something that has to be finished this week. Your manager asks: “Will we make Friday, yes or no?”\n\nSay yes, no, or when you will know. Then one reason. Stop.\n\nListen back and notice the bit before your answer. Then record it once more, without that bit.',
          ],
          why: [
            '“Well”, “look”, “the thing is”: while you’re talking you hardly notice words like that. In your recording you do.',
          ],
          voice: {
            kind: 'free',
            seconds: 15,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'thenQuiet'],
            compare: 'previous',
          },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'What you hear managers say: “Yes or no? You can tell me the rest in a minute.”',
      recall: [
        {
          q: 'A colleague from sales asks: “Can my client come and see the line on Wednesday?” There is maintenance that day and no visitors are allowed. He will pass on your answer straight away, and the client must not come for nothing. What do you say?',
          hint: 'He has the client on the other line. What can he pass on after your first words?',
          options: [
            '“No, not Wednesday. The line runs again on Thursday.”',
            '“Thursday is better, there’s maintenance on Wednesday.”',
            '“There’s maintenance on Wednesday, so the line is down.”',
            '“That’ll be tricky. I’ll check with the maintenance team.”',
          ],
          answer: '“No, not Wednesday. The line runs again on Thursday.”',
          why: 'He asked if it was possible, and he hears straight away that it isn’t. “Thursday is better” comes close, but it sounds like a preference: he may still promise Wednesday. And there is nothing to check, because you already know.',
        },
        {
          q: 'You have been standing by the line with a stopwatch for an hour. The shift leader asks: “How long will you be here?” You don’t know why he asks. What is the best answer?',
          kind: 'best',
          hint: 'Two things could be going on. Which sentence gets you to both?',
          options: [
            '“Am I in your way? I could carry on measuring tomorrow.”',
            '“Until three or so, then I’ll have enough readings.”',
            '“A while yet. I’d like to see this afternoon’s change too.”',
            '“Until three or so. Am I in your way, or is it all right?”',
          ],
          answer: '“Until three or so. Am I in your way, or is it all right?”',
          close: '“Until three or so, then I’ll have enough readings.”',
          why: 'He gets his time, and he can say what is going on. Giving your readings as the reason is a good answer too, if all he wants is the time. But you don’t know that here. Ask first whether you’re in the way, and he is still waiting for his answer.',
        },
        {
          q: 'Your manager rings: “Do those new pallets fit in our rack?” You haven’t measured it yet. She has to decide the day after tomorrow whether to order the pallets. What do you say?',
          hint: 'She has to tell the supplier something soon. What helps her with that?',
          options: [
            '“Probably. The supplier says it’s a fairly common size.”',
            '“I don’t know yet. I’ll measure tomorrow and ring you by noon.”',
            '“I don’t know yet. I’ll look into it and get back to you soon.”',
            '“I think so, but I’ll measure it tomorrow just to be sure.”',
          ],
          answer: '“I don’t know yet. I’ll measure tomorrow and ring you by noon.”',
          why: 'Now she knows where she stands, and when she will hear more. “I’ll get back to you soon” is just as honest, but she’ll end up ringing you. And she may pass on “probably” as if it were settled.',
        },
        {
          q: 'The client asks: “Is the presentation ready?” In which answers does he hear that in the first sentence? Select all that apply.',
          kind: 'all',
          hint: 'Suppose the connection drops after each first sentence. Does he know?',
          options: [
            '“All but one page. I’m getting that from Ruud this afternoon.”',
            '“Ruud had a look at it this morning. It’s nearly ready.”',
            '“No, the May figures are missing. Tomorrow it will be.”',
            '“I was still working on it last night. Yes, it’s ready.”',
            '“Yes, it’s in the project folder. Have a look.”',
          ],
          answers: [
            '“All but one page. I’m getting that from Ruud this afternoon.”',
            '“No, the May figures are missing. Tomorrow it will be.”',
            '“Yes, it’s in the project folder. Have a look.”',
          ],
          why: 'Yes, no and “all but one page” are all answers. The other two hold an answer as well, but only in the second sentence. The first is about Ruud, or about your evening.',
        },
        {
          q: 'Your manager wants to know whether you will make the date. In your practice recording you hear yourself: “So, look, the last test passed, so we’ll make it.” How do you say it the second time?',
          hint: 'Suppose she walks on after four words. Which version tells her enough?',
          options: [
            '“The last test worked, so we’ll make it.”',
            '“It’s looking good, the last test worked.”',
            '“We’ll make it, because the last test worked.”',
            '“The tests were a struggle at first, but we’ll make it.”',
          ],
          answer: '“We’ll make it, because the last test worked.”',
          why: 'Now your sentence starts at the answer. If you just drop “well, look”, it is shorter, but the reason still comes first. “It’s looking good” is less than you know.',
        },
      ],
      practice: [
        {
          q: 'You are working as a consultant at a client and someone asks you these questions. What do they probably really want to know?',
          kind: 'match',
          hint: 'For each one, think of the moment someone asks it. What is he worried about?',
          pairs: [
            ['“What does a day with you lot cost, actually?”', 'Am I getting enough for this?'],
            ['“Have you done this before?”', 'Can I leave this to you?'],
            ['“How much longer will your project take?”', 'Who does this once you’re gone?'],
          ],
          why: 'You can’t be sure. So give a short answer to the question itself first, and then check what you think you hear.',
        },
      ],
      situation: {
        scene: 'In the canteen the plant manager asks: “Is that study of yours finished yet?” She will have the report on Wednesday, because two charts aren’t right yet. The outcome is already certain. This afternoon she talks to her director.',
        ask: 'What do you say?',
        model: '“No, you’ll have the report on Wednesday, because two charts aren’t right yet. The outcome is certain, though. Do you need it for this afternoon?”',
        rubric: [
          'Your first sentence says if it is finished, or when',
          'You give one reason at most',
          'You pick up on her meeting this afternoon',
        ],
      },
      sayIt: 'What were you asked at work today? Say your answer again, now in one sentence with one reason.',
      terms: [
        { term: 'answer first', def: 'Your first sentence answers the question; your reason comes after it.' },
        { term: 'question behind the question', def: 'What someone really wants to know when he asks something else.' },
      ],
    },
    {
      id: 'speak.structure.prep',
      gist: 'With PREP you give an opinion in four steps: point, reason, an example that shows that reason, and your point again.',
      title: 'Thirty seconds with PREP',
      pre: [
        {
          q: 'In a meeting someone asks if new planners should spend a week on the shop floor first. You say: “Yes, because then they get to know the real work.” A colleague still has doubts. What do you add?',
          hint: 'Suppose you hear it yourself and you have doubts. What would you ask?',
          options: [
            'A second reason, so that you don’t lean on one argument',
            'A time you saw what went wrong without a week like that',
            'A proviso, because it may be different in your company',
            'A summary, so that he remembers your opinion properly',
          ],
          answer: 'A time you saw what went wrong without a week like that',
          why: 'He has your point and your reason already. With something that really happened, he can see why that reason counts. A second reason looks stronger, but then he has two claims and still nothing he can picture.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Point, reason, example, point',
          model: { id: 'speak.structure.prep.steps', after: 0 },
          teach: [
            '“Should new planners spend a week on the shop floor first?” Everyone looks at you. One sentence is a bit thin now.\n\nPREP gives you an order: point, reason, example, point. You say what you think and why. Then something that really happened. And you end where you began.\n\nYou don’t name the steps. Nobody in a meeting says: “And now for my reason.”',
          ],
          why: [
            'With the order fixed, you don’t have to work out what comes next while you talk. That is what trainers find in practice, not research. Who came up with PREP, we don’t know.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. In that meeting Iris says:\n\n“Yes, let them spend a week on the floor first. (point)\nThen they understand why an order sometimes can’t be done. (reason)\nIn my first month I planned two orders in a row that needed the same mould. On my screen it was fine. By the line everyone stood waiting. (example)\nSo: a week on the floor first, and only then planning.” (point)\n\nThat easily fits in thirty seconds.',
          },
          ask: ['r0'],
        },
        {
          id: 'proof',
          title: 'Does your example show your reason?',
          teach: [
            'Iris could also have said: “Ruud spent a week there last year, and he loved it.” Good for Ruud, but her reason was that planners then understand why an order can’t be done.\n\nIn a fitting example you see the reason happen. In your head, stick your reason on the end: “…and then he understood why that order couldn’t be done.” Does it sound odd? Find another example.\n\nAnd don’t make it bigger than it is. Once is once.',
          ],
          why: [
            'If your example is about something else, people carry on about that. Before you know it, the meeting is about Ruud.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'round',
          title: 'A round of PREP',
          teach: [
            'Your turn, in a round of PREP. The question: should managers spend most of their time on the shop floor?\n\nPick a side, even if you’re in two minds. Then look for your example first: something you saw at a client or in the office. Often that gives you your reason too.',
          ],
          why: [
            'A reason without an example is quickly made up, and then you’re stuck with big words. Start from something you saw, and you already have something to tell.',
          ],
          drill: { id: 'prep', promptId: 'opinion:o03' },
          ask: ['r3'],
        },
        {
          id: 'thirty',
          title: 'Finish on your point',
          teach: [
            '“So yeah… that’s it, more or less.” That is how many opinions end. Say your point once more instead, in nearly the same words, and then be quiet.\n\nRecord yourself. The question: is half an hour enough for most meetings? You have thirty seconds.\n\nListen back. Do you hear the same point in your last sentence as in your first?',
          ],
          why: [
            'With your point at the end, everyone hears that you’re done. Without it they wait for the rest, or it is your example that sticks and not your opinion.',
          ],
          voice: {
            kind: 'free',
            seconds: 30,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'endPoint', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What you hear in a meeting: “OK, so that’s what you think. But where have you seen it?”',
      recall: [
        {
          q: 'Someone asks: “Do we really have to phone the client every week?” You think so, and want to say that straight away. Put your four sentences in a good order.',
          kind: 'order',
          hint: 'First find the sentence that is an answer even without the others.',
          items: [
            '“Yes, ring him every week, even when nothing is going on.”',
            '“Because then he hears things from us and not from someone else.”',
            '“Take April: he read in the haulier’s email that his order was late.”',
            '“So: ring him every week, even if it’s two minutes.”',
          ],
          why: 'First what you think, then why, then the time it went wrong. With “so” you come back to your point.',
        },
        {
          q: 'You think operators should count their own rejects. Your reason: people trust a number they counted themselves. Which example fits?',
          hint: 'Stick this on the end of each: “…and that’s why they trust the number.”',
          options: [
            '“On line 2 they count themselves. It takes five minutes a shift.”',
            '“On line 2 they count themselves. The number hangs by the machine.”',
            '“On line 2 they count themselves. Rejects have gone down a lot.”',
            '“On line 2 they count themselves. No one there says: that’s wrong.”',
          ],
          answer: '“On line 2 they count themselves. No one there says: that’s wrong.”',
          why: 'Here you see the reason happen: they count for themselves, and the doubt has gone. Fewer rejects is the best news, but it goes with another reason: that counting helps. Whether they trust the number, you still don’t know.',
        },
        {
          q: 'You tell people about an order that was entered twice. A colleague says: “Yes, but that happened once. Does it happen more often?” You don’t know. What is the best answer?',
          kind: 'best',
          hint: 'He has a point. What do you know, and what don’t you know yet?',
          options: [
            '“True. It shows how it goes wrong; I’ll check how often.”',
            '“True, but that one time did cost us half a day.”',
            '“True, but if it can happen once, it’s bound to happen more.”',
            '“True. I’ll look for an example that happens more often.”',
          ],
          answer: '“True. It shows how it goes wrong; I’ll check how often.”',
          close: '“True, but that one time did cost us half a day.”',
          why: 'You agree with him, and you say what your example does show. The half day is a strong answer when once is already too much. Here he wants to know if it happens more often. “Bound to happen more” makes it bigger than you know.',
        },
        {
          q: 'You think managers should be on the shop floor more. Your example: on a walk round, a manager saw a puddle that everyone had been stepping around for a week. Which reason goes with it?',
          hint: 'In this example, what did the manager do, and what did the others do?',
          options: [
            '“Then managers hear from the people what’s going on.”',
            '“Then managers see what no one has reported.”',
            '“Then managers can fix small things on the spot.”',
            '“Then people notice that managers care about safety.”',
          ],
          answer: '“Then managers see what no one has reported.”',
          why: 'Everyone stepped around it and no one said a word: that is what the puddle shows. “Hear from the people” is close, but here nobody told him anything. That reason needs a different example.',
        },
        {
          q: 'You opened your short argument with: “Hang the instruction on the machine, not in a folder.” At the end you want to make that point again. Which sentences do that? Select all that apply.',
          kind: 'all',
          hint: 'Suppose someone walks in at your last sentence. Does he know what you want?',
          options: [
            '“So let’s take a good look at that instruction on the machine.”',
            '“So: hang it up, right where you need it.”',
            '“That way no one has to leaf through a folder.”',
            '“How do you see it: on the machine or in the folder?”',
            '“That’s why I’d put it on the machine.”',
          ],
          answers: [
            '“So: hang it up, right where you need it.”',
            '“That’s why I’d put it on the machine.”',
          ],
          why: 'In these two you hear again what you want. “Take a good look” is less than you just asked for, and no more leafing through folders is a reason. If you want to hear what others think, ask after your point, in a separate sentence.',
        },
      ],
      practice: [
        {
          q: 'Your nephew tells his dad: “I want to stay at the party until one. Then I can cycle back with the others. Last time I had to leave at eleven and cycled alone.” Which last sentence completes his story?',
          hint: 'His dad is about to say something. What should he hear last?',
          options: [
            '“And around eleven it’s just starting to be fun there.”',
            '“So I really don’t want to cycle back on my own again.”',
            '“So can I stay till one? Then I’ll ride with the others.”',
            '“So what do you think is a normal time, Dad?”',
          ],
          answer: '“So can I stay till one? Then I’ll ride with the others.”',
          why: 'He comes back to what he wants. If he ends on the cycling, his dad says: “Then I’ll pick you up at eleven.” With “what do you think is a normal time” he gives his point away.',
        },
      ],
      situation: {
        scene: 'In a team meeting your project leader asks: “Should a second person always look at a report before it goes to the client?” Last month your report said 4.5 percent where it should have said 45. A colleague spotted it in time.',
        ask: 'Give your opinion in about thirty seconds, with PREP.',
        model: '“Yes, let a second person look at it. You easily read past a mistake in your own text, because you know what should be there. Last month mine said 4.5 percent where it should have said 45. I had read it three times; a colleague saw it at once. So: a second pair of eyes first, and only then send it.”',
        rubric: [
          'Your opinion is in your first sentence',
          'Your example shows your reason, and not something else',
          'Your last sentence brings your point back',
        ],
      },
      sayIt: 'What did you agree or disagree with at work this week? Say it in four sentences: point, reason, example, point.',
      terms: [
        { term: 'PREP', def: 'An order for an opinion: point, reason, example, point.' },
        { term: 'fitting example', def: 'An example in which you see the reason happen that you just gave.' },
      ],
    },
    {
      id: 'speak.structure.pick',
      gist: 'Choose the order of your story by what the other person wants to know, and drop it when one sentence will do.',
      title: 'Which frame fits?',
      pre: [
        {
          q: 'A team leader asks: “What’s going on at the gate?” Which sentence do you start with?',
          hint: 'Put his question next to each sentence. What does he want to know?',
          options: [
            '“At seven there are four lorries in front of a closed gate.”',
            '“I think we should work with fixed times at the gate.”',
            '“With fixed times we can get rid of the queue at the gate.”',
            '“A previous client had a queue like that at the gate too.”',
          ],
          answer: '“At seven there are four lorries in front of a closed gate.”',
          why: 'He asks for news: what is happening there? Fixed times may be a good idea, but he can only weigh that once he knows what is going on. Save the previous client until he asks if you have seen this before.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'What does he want to know?',
          model: { id: 'speak.structure.pick.four', after: 0 },
          teach: [
            'PREP fits when someone asks what you think. Often he wants to know something else, and then another frame fits: a fixed order for your story.\n\nWhat have you been through? STAR, from “Say what you did”: situation, task, action, result.\nWhat is going on? What, so what, now what.\nWhat do you suggest? Problem, solution, benefit.\n\nSo listen to the question first. Your favourite order can wait.',
          ],
          why: [
            'Matt Abrahams, who teaches at Stanford, recommends orders like these: you know how you will say it, and can think about what. That is his advice, not an experiment.',
          ],
          ask: ['r0'],
        },
        {
          id: 'news',
          title: 'What, so what, now what',
          model: { id: 'speak.structure.pick.news', after: 0 },
          teach: [
            '“There were four lorries waiting at the gate this morning.” And? News alone is no use to anyone.\n\nSo what: what does this listener notice of it? For the warehouse it is a rush at half past seven. For the planner it is a run that leaves late. Here you choose, person by person.\n\nNow what: what are you going to do, or what do you want from him?',
          ],
          why: [
            'The three questions come from education, from Terry Borton (1970), as a help for looking back on an experience. For updates at work we use them because they’re handy.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. For two weeks now, four lorries have stood at the gate at seven. The warehouse opens at half past. Because of that the first run leaves half an hour late. Reception gets angry drivers on the phone.\n\nYou bump into Ruud, the head of planning. He asks: “Is something up at the gate?”',
            ask: 'What do you tell Ruud? And what do you leave out?',
            reveal: '“Yes, for two weeks now four lorries have been waiting at seven for the warehouse to open. That’s why your first run leaves half an hour late. I’m asking the warehouse today if someone can start at seven. You’ll hear from me by four.”\n\nYou leave out the angry drivers: Ruud doesn’t notice them. At reception, that would be exactly your “so what”.',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'same',
          title: 'Same facts, different question',
          teach: [
            'You can tell four stories about those lorries. “What do you think of fixed times?” “Have you solved this before?” “What’s going on?” “What do you suggest?” The facts are the same, your first sentence isn’t.\n\nSometimes two fit: your news has a proposal in it as well. Then look at what he has to do next. Know something, or say yes?',
            'And sometimes none fits. “Are they there now?” simply gets “yes, three”. A frame would turn that into a speech.\n\nIf there is danger, you shout. That is no time to think about the order.',
          ],
          why: [
            'Your first sentence follows from the question. Start a different kind of story, and the other person is looking for the answer while you talk on.',
            'A short answer to a short question can be over in a moment. That leaves him time for whatever else he wanted to ask.',
          ],
          ask: ['r3', 'r4', 'c0'],
        },
        {
          id: 'round',
          title: 'Choose, and talk',
          teach: [
            'Now a round of Structure frames, about a stand-up at a client. If you’re further along in that drill, you choose the order yourself. First think who you’re talking to and what they want to know next.\n\nDo you notice halfway that you chose the wrong one? Don’t start again. Finish your sentence and go to the part the other person needs.',
          ],
          why: [
            'You often notice a wrong choice only while talking: the next step won’t come. Better here than at the client’s.',
          ],
          drill: { id: 'frame', promptId: 'frame:f03' },
          ask: ['r5'],
        },
      ],
      said: 'What an experienced colleague might tell you: “Nice story. But that’s not what he asked.”',
      recall: [
        {
          q: 'Four people ask you something. In what order do you build each answer?',
          kind: 'match',
          hint: 'For each question, first say in one word what he wants to hear.',
          pairs: [
            ['“Would you let everyone work from home on Fridays?”', 'Point, reason, example, point'],
            ['“Tell me about a job that went badly at first.”', 'Situation, task, action, result'],
            ['“I saw an email about the move. What’s happening?”', 'What is going on, what it means, what now'],
            ['“You had an idea for that overfull archive?”', 'Problem, solution, benefit'],
          ],
          why: 'With an opinion, people first want your point and then why. An experience you tell as a story, from start to outcome. With news they first hear what is going on and then what to do with it. An idea makes sense once they know the problem.',
        },
        {
          q: 'The side entrance closes on Monday for three weeks. You are telling the head of reception. Which sentence says what she is going to notice of it?',
          hint: 'In your mind, spend an hour with her on Monday morning.',
          options: [
            '“They’re putting in a new floor, and it needs time to dry.”',
            '“Could you have a sign put up near the entrance?”',
            '“The warehouse has to take its pallets the long way round.”',
            '“Visitors will be standing at a door that won’t open.”',
          ],
          answer: '“Visitors will be standing at a door that won’t open.”',
          why: 'This is what she will notice. The warehouse going the long way round is a consequence too, but someone else’s. The sign is a good next step; without this sentence she doesn’t know why.',
        },
        {
          q: 'You phone a colleague in IT about the badge reader at the entrance. Order your three sentences so that he sees at once why you are asking him for something.',
          kind: 'order',
          hint: 'Which sentence only makes sense once you know the other two?',
          items: [
            '“This morning the badge reader at the main door refuses half the badges.”',
            '“So there are twenty people queueing outside right now.”',
            '“Can you restart it? I’ll let them in through reception for now.”',
          ],
          why: 'First what is happening, then what it means, then what you do and what he can do. Start with the request, and he will ask at once: why?',
        },
        {
          q: 'At the cleaners’ midday round the bins are still empty. You think that round can go. The head of facilities asks: “Should I change the rota?” Which first sentence gives him the best answer?',
          kind: 'best',
          hint: 'What kind of question is this: what you saw, or what you make of it?',
          options: [
            '“The bins are emptied twice a day, even when they are empty.”',
            '“Yes, drop the midday round, because the bins are empty then.”',
            '“Another client dropped the midday round, and that went well.”',
            '“That depends: do you want to save time, or get it cleaner?”',
          ],
          answer: '“Yes, drop the midday round, because the bins are empty then.”',
          close: '“The bins are emptied twice a day, even when they are empty.”',
          why: 'He asks for your judgement, so that is where you start. The sentence about emptying twice is strong if he asks what you saw. Now he has to work out what you make of it. The other client is a good example, after your answer.',
        },
        {
          q: 'The director puts his head round the door: “Is that mess at the gate sorted today?” Not today; from tomorrow someone starts at seven. What do you say?',
          hint: 'His hand is still on the door handle.',
          options: [
            '“There were four lorries again, the run was late, and tomorrow there’s someone.”',
            '“Yes, as good as. There’s someone at seven tomorrow.”',
            '“No, tomorrow. From then on someone starts at seven.”',
            '“The gate opens too late. I suggest that someone starts earlier.”',
          ],
          answer: '“No, tomorrow. From then on someone starts at seven.”',
          why: 'He asked if it is sorted today, so the first word is no, followed by when it will be. Start with the lorries and the late run, and he has to look for his answer. “As good as” isn’t true: today it is not sorted yet.',
        },
        {
          q: 'You’re telling Ruud how you solved the queue at another client. Halfway he says: “Yes, but what do you want to do here?” What do you say?',
          hint: 'Which part of your story is still useful to him now?',
          options: [
            '“Two more sentences, and you’ll see why I’m telling you.”',
            '“Here I’d give the early runs a fixed time.”',
            '“Over there the early runs got a fixed time.”',
            '“I’d like to hear that from you first: what do you want?”',
          ],
          answer: '“Here I’d give the early runs a fixed time.”',
          why: 'His question is now what you suggest, so that is where you go. Two sentences sounds like little, but he has just told you he knows enough about over there. Ask what he wants, and he is still waiting for your idea.',
        },
      ],
      practice: [
        {
          q: 'At her birthday your gran asks: “So what do you actually do all day?” You want her to picture it, and to be able to tell her neighbour. Which answer do you give?',
          hint: 'Tomorrow she wants to be able to tell the neighbour.',
          options: [
            '“I look at the work in factories and find handier ways with the people there.”',
            '“I’m a junior consultant. I help clients with Lean.”',
            '“I help clients to make their processes run better.”',
            '“The situation was that a client missed its delivery times, and my task was…”',
          ],
          answer: '“I look at the work in factories and find handier ways with the people there.”',
          why: 'She can picture this, and she can pass it on. “Processes” sounds ordinary enough, but then the neighbour asks: what processes? A story with a situation and a task suits a job interview, not the birthday cake.',
        },
      ],
      situation: {
        scene: 'You’re walking out with the site manager of a food factory. He asks: “Seen anything this week?” The evening shift isn’t using the new scales, because they stand too far from the line. They still weigh on the old ones, and those don’t pass on any figures. You want to move the new ones closer tomorrow, with the shift leader.',
        ask: 'Choose your order and say it in four sentences at most.',
        model: '“Yes, the evening shift isn’t using the new scales, because they’re too far from the line. So you’re missing the evening figures. I’d like to move them closer tomorrow, with the shift leader. Is that all right with you?”',
        rubric: [
          'You start with what is going on, not with what you think',
          'You say what he himself notices of it',
          'You end with what happens now',
        ],
      },
      sayIt: 'Take one thing from work today. Tell it as news first, and then as a proposal. Do you hear your first sentence change?',
      terms: [
        { term: 'frame', def: 'A fixed order for what you’re going to tell.' },
        { term: 'so what', def: 'The part of your news where you say what this listener will notice of it.' },
      ],
    },
    {
      id: 'speak.structure.mt',
      gist: 'Take the management team to one decision in two minutes, and let go of your build-up when they need something else.',
      title: 'Two minutes for the management team',
      pre: [
        {
          q: 'You get two minutes with the management team and need a decision. Everyone at the table knows your project. Where does most of the time go?',
          hint: 'What don’t they know yet when they sit down?',
          options: [
            'Why the project started, so that everyone is back in it',
            'How you measured, so that they trust your figures',
            'What you’ve done since last time, so that they see progress',
            'What has changed, so that they see why there’s a choice to make',
          ],
          answer: 'What has changed, so that they see why there’s a choice to make',
          why: 'What has changed is why you’re here today. Listing everything you did feels proper, but there is nothing in it for them to decide. If they have doubts about how you measured, they will ask; so have that answer ready.',
        },
      ],
      parts: [
        {
          id: 'build',
          title: 'From known to decision',
          model: { id: 'speak.structure.mt.build', after: 1 },
          teach: [
            'For a colleague, what, so what, now what is enough. A management team also has to choose, and then SCQA helps: situation, complication, question, answer.\n\nThe first three are Barbara Minto’s. You know them from Projects, from “Writing the proposal”. On paper you explain the situation. Here it gets one sentence, because they know it already.',
            '“In May the lab released a batch within three days. With the new sauces it’s back to five. Do we wait until the lab gets used to them, or do we help now? I advise helping: an extra analyst two days a week for four weeks, from Monday.”\n\nThe second sentence is the complication: it is why there is something to choose today. In the last one you hear who, how much and from when. That is something they can say yes to.',
          ],
          why: [
            'A long situation feels safe, because no one disagrees with it. But your two minutes keep running.',
            'At “we should support the lab better” everyone nods, and then nothing happens. It takes a name, a number and a date before anyone can say yes or no.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'order',
          title: 'Decision first or last?',
          model: { id: 'speak.structure.mt.order', after: 0 },
          teach: [
            'With SCQA your advice comes last. In Projects, in “In front of the board”, you start with the decision instead. So which is it?\n\nIf they know there is something to choose, start with the decision: “I need an extra analyst today, for four weeks.” Only then say why.\n\nIf your request comes out of the blue, first give one sentence of situation and one of complication. When in doubt, the decision goes first: anyone who misses the build-up will ask for it.',
          ],
          why: [
            'Without a cause, a decision sounds like an order at a counter. If they know the cause, they’re waiting for you to say what you want. This is a judgement from practice.',
          ],
          ask: ['r2'],
        },
        {
          id: 'round',
          title: 'A round for the management team',
          teach: [
            'Now a round of Structure frames: you update a management team on lead time.\n\nFirst think of your sentence with the decision: what, how much, from when. Then the sentence you start with. What has to go in between is less than you think.',
          ],
          why: [
            'If you know where you’ll end up, you dare to cut on the way there. If you begin at the beginning, your time is often gone before your request.',
          ],
          drill: { id: 'frame', promptId: 'frame:f45' },
          ask: ['r3'],
        },
        {
          id: 'drop',
          title: 'When they interrupt you',
          teach: [
            'You’re at your second sentence, and the director asks: “What does that analyst cost?” Give the figure, now. Then one sentence back to your decision: “About 3,000 euros. Can she start on Monday?”\n\nWith “I’ll come to that” you save your build-up, not your decision. He is waiting for that figure.',
            'Sometimes your whole story has to go. If the head of the lab says: “My people can’t take any more”, then that is the subject now. Respond to it and ask what she needs. Your update can go in an email.\n\nA frame is there to help you talk. They don’t need you to finish it.',
          ],
          why: [
            'Someone who interrupts you lets you hear what is on his mind. That is worth more than the sentence you had prepared.',
            'If you talk on about figures when someone says things are too much, they’ll remember that, and not your figures.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. You’re asking the management team to try fixed times for the four early lorries, for six weeks.\n\nAfter two sentences the director says: “Fixed times? We tried that three years ago. It was no good.” You know from Ruud that it covered every run back then, all day long.',
            ask: 'What do you say? And what do you do with the rest of your story?',
            reveal: '“True, and back then it covered every run. This is about the four earliest ones, for six weeks. Can I start on Monday?”\n\nHe is right, you name the difference, and you ask for your decision. The rest of your story stays where it is.\n\nDidn’t you know about three years ago? Say so, and ask what went wrong then. If you pretend you knew, he’ll notice.',
          },
          ask: ['r4', 'c0'],
        },
        {
          id: 'reply',
          title: 'Two minutes, with an interruption',
          teach: [
            'Now out loud. In spring the leaks in the compressed air were repaired, and consumption went down. Since the summer it has been rising again, because no one looks for new leaks.\n\nThis is the decision you want: a mechanic looks for leaks half a day a month, from January.\n\nThe facts stay on screen. Update the management team in a minute at most and ask for that decision. Then someone cuts in. Answer him first, and then go back to your decision.',
          ],
          why: [
            'You can practise an update in front of the mirror. Getting back to your decision after someone pulls you out of your story takes a round like this.',
          ],
          voice: {
            kind: 'reply',
            text: 'Spring: leaks repaired, consumption down. Since the summer: consumption up, no one looks for new leaks. Decision: a mechanic looks for leaks half a day a month, from January.',
            lines: [
              'You had something on the compressed air. The leaks were repaired in spring, and still we’re using more again. You’ve got two minutes.',
              'Hang on. A mechanic looking for leaks every month? They were repaired, weren’t they? So why are we back here?',
            ],
            seconds: 120,
            measure: ['pauses', 'pace'],
            check: ['decisionSaid', 'heldLine', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you might hear a director say: “Good story. So what do you want from us now?”',
      recall: [
        {
          q: 'You’re updating the management team on the help desk. You give your advice once they see why there is something to choose. Put your sentences in an order they can follow.',
          kind: 'order',
          hint: 'Which sentence could they have told you themselves? Start there.',
          items: [
            '“In March the help desk solved most questions the same day.”',
            '“Since the new laptops, questions have been waiting three days.”',
            '“Do we wait for it to die down, or do we add someone?”',
            '“I advise one extra intern, until the end of February.”',
          ],
          why: 'First something they already know: the situation. Then what changed: the complication. That is why they understand your question, and your advice is the answer to it. Start with the intern, and they don’t know yet what the intern is for.',
        },
        {
          q: 'You’re closing your update on the lab. To which sentence can the management team say yes or no today?',
          hint: 'Suppose they say yes. Who then does something different on Monday?',
          options: [
            '“I suggest we give the lab extra support from the first of March.”',
            '“I suggest Iris helps out one day a week, from the first of March.”',
            '“I suggest Iris gives the lab some extra help for a while.”',
            '“I suggest the lab is back to three days for a batch by May.”',
          ],
          answer: '“I suggest Iris helps out one day a week, from the first of March.”',
          why: 'Who, how much and from when: that is something they can decide on. With just a date or just a name, the rest still has to be arranged. Three days is a fine goal, but after their yes no one knows what to do.',
        },
        {
          q: 'Last month the management team asked you to compare two places for the archive. Today you’re back, with the same people at the table. Which first sentence best helps them reach a decision?',
          kind: 'best',
          hint: 'What have they been waiting for all month?',
          options: [
            '“Last month you asked me to compare two places for the archive.”',
            '“Of the two places north is the cheaper, and that counts for me.”',
            '“I advise the north site, and I need your approval for that today.”',
            '“After a month, which of the two places do you prefer?”',
          ],
          answer: '“I advise the north site, and I need your approval for that today.”',
          close: '“Last month you asked me to compare two places for the archive.”',
          why: 'They have known for a month that there is something to choose, so the advice can go first. The sentence about last month is better when there are new people at the table: they would miss the reason. Cheaper is a reason, and that comes after your advice. Ask what they prefer, and the comparing starts all over again.',
        },
        {
          q: 'In September the management team approved a trial: a dedicated mechanic at night. Since then they have heard nothing about it. You want them to extend the trial today, and you have two minutes. Which sentences do you keep? Select all that apply.',
          kind: 'all',
          hint: 'Cut a sentence and see if they can still choose.',
          options: [
            '“Since September there’s been a mechanic at night.”',
            '“We first looked at three ways of arranging this.”',
            '“The day shift now borrows him two nights a week.”',
            '“The shift leaders have been a real pleasure to work with.”',
            '“I’m asking you: keep him on nights until March.”',
          ],
          answers: [
            '“Since September there’s been a mechanic at night.”',
            '“The day shift now borrows him two nights a week.”',
            '“I’m asking you: keep him on nights until March.”',
          ],
          why: 'They have heard nothing for months, so you first say again what this is about. Then they hear what goes wrong: the day shift borrows him. Now they can decide on your request. How the trial came about and who helped doesn’t change their decision.',
        },
        {
          q: 'At your second sentence the finance director asks: “And what will that cost?” You have one quote, of 8,000 euros. The second comes on Friday, and you do not know how high it will be. You want to answer now without making anything up. What do you say?',
          hint: 'What does she write on her notepad after your answer?',
          options: [
            '“Around 8,000 euros. I’ll have the second quote on Friday.”',
            '“I’ll know for certain on Friday, when I have two quotes.”',
            '“Between 6,000 and 10,000 euros, I’ll know more on Friday.”',
            '“It’s 8,000 euros. May I go ahead and sign for it today?”',
          ],
          answer: '“Around 8,000 euros. I’ll have the second quote on Friday.”',
          why: 'She gets the figure you have, and you say what is still missing. Going straight back to your decision is a good habit, but then you keep quiet about the second quote. And you made up that 6,000 to 10,000 yourself.',
        },
        {
          q: 'You asked the management team for an intern on the help desk, until March. Someone says: “Those laptops were handed out ages ago, weren’t they?” Which answer brings you back to your decision?',
          hint: 'He gets an answer. Where does your last sentence end up?',
          options: [
            '“They were, but the questions come now. The figures show that too.”',
            '“Most of them were. The last ten went out just last week.”',
            '“They were. The questions come now, so I want an intern until March.”',
            '“They were. We could also wait until March and see if it dies down.”',
          ],
          answer: '“They were. The questions come now, so I want an intern until March.”',
          why: 'You agree with him, he gets an answer, and you’re back at your request. End on the figures, and the talk will be about figures. With “we could also wait” you give your decision away, when all he did was ask.',
        },
      ],
      practice: [
        {
          q: 'You’re updating the management team on the workload in dispatch. The head of dispatch says quietly: “Two of my people are already off sick.” Your decision can also wait until next week. What is the best answer?',
          kind: 'best',
          hint: 'Look up from your notes for a moment, and look at her.',
          options: [
            '“That’s the very reason I need this decision from you today.”',
            '“I didn’t know that. What do you need from us this week?”',
            '“Good that you say so. That also explains the May figures.”',
            '“I’m sorry. I’ll keep my story short, so there’s time for it.”',
          ],
          answer: '“I didn’t know that. What do you need from us this week?”',
          close: '“I’m sorry. I’ll keep my story short, so there’s time for it.”',
          why: 'You put your story aside and ask on. Finishing it briefly is fine if the decision really has to be made today. With “that’s the very reason” you use her sick colleagues as an argument, and with the May figures it is about your story again.',
        },
      ],
      situation: {
        scene: 'The management team of a grid company. In May, anyone who applied for a new connection got an answer within a week. Now it takes three weeks, because of all the applications for charging points. You want two people from Maintenance, one day a week, from Monday until the end of January. The team knows you’re coming to ask for help. Halfway, the director asks: “Can’t that be automated?” It can, but not until after the summer.',
        ask: 'Give your update in a few sentences, and answer the interruption.',
        model: '“I’m asking you for two people from Maintenance, one day a week, from Monday until the end of January. In May a customer got an answer within a week. Now it takes three weeks, because of the applications for charging points.” (the director asks) “Yes, it can, but not until after the summer. Until then the applications are piling up. Can those two start on Monday?”',
        rubric: [
          'You say which decision you need: who, how much, until when',
          'What they already know takes you one or two sentences at most',
          'You answer the director first and then ask for your decision again',
        ],
      },
      sayIt: 'For which decision do you need someone above you right now? Say just that sentence: who, how much, from when.',
      terms: [
        { term: 'SCQA', def: 'An order that leads to a decision: situation, complication, question, answer.' },
        { term: 'complication', def: 'What has changed, so that there is something to choose now.' },
      ],
    },
  ],
};
