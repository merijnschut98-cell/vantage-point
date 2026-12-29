// speak.talk (EN), topic ask: Asking on. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.talk.open',
      gist: 'Start your question with what or how, ask one at a time, and leave your own answer out of it.',
      title: 'Questions that open',
      pre: [
        {
          q: 'A planner says: “The whole morning went on one delivery.” You want to know what happened. Which question gets you the most story?',
          hint: 'How long will his answer be to each question?',
          options: [
            '“Did the driver leave late, by any chance?”',
            '“Was this the delivery for the big site?”',
            '“How did that whole morning go for you?”',
            '“Have you been able to ring the customer?”',
          ],
          answer: '“How did that whole morning go for you?”',
          why: 'He can answer the other three with yes or no, and then you have to think of something again. With a question that starts with “how” he tells the story, also about things you had not thought of.',
        },
      ],
      parts: [
        {
          id: 'closed',
          title: 'Hear your own question',
          teach: [
            'Bilal, a planner at a scaffold hire firm, says: “The truck was back late again.” You ask: “Was it busy on the road?” “Yes.” Silence.\n\nA closed question often starts with a verb (was, did, have, is) and ends with yes or no. An open question starts with what or how: “How did that run go?” Now he talks, and you hear things you hadn’t thought of.\n\nOpen questions is the O in MORE PIES. All the letters are in “Listening under pressure”, under Projects.',
          ],
          why: [
            'With a closed question you do the thinking: you pick the subject and he only has to nod. With an open one, he picks what matters.',
          ],
          simpler: [
            'Think of a door. “Did you eat well?” is a door left ajar: yes, and it shuts. “What did you eat?” is a wide open door: something comes through.',
          ],
          ask: ['r0'],
        },
        {
          id: 'make',
          model: { id: 'speak.talk.open.make', after: 0 },
          title: 'Rebuild with what or how',
          teach: [
            'You already have the closed question in your head. Turn it round: take the answer out and put what or how in front.\n\n“Was it the traffic?” becomes: “What held him up?”\n\nOften this works: “Are you happy with it?” becomes “What do you make of it?”\n\nNot every question has to be open. To check or to decide, closed is fine: “Have the couplers been counted?” or “Do we load at seven or at eight?”',
          ],
          why: [
            '“Why” is open too, but in a heated talk it sounds like blame. “What made you…” asks the same and leaves the other person in peace.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'fake',
          title: 'The fake question',
          teach: [
            '“Wouldn’t it be easier if you made the route a day earlier?” It sounds like a question, but your answer is already in it. That is a fake question.\n\nBilal hears what you want. He says “yeah, maybe” and doesn’t do it.\n\nTwo honest ways out. If you know something, say it: “I think planning a day earlier would help.” If you don’t, ask for real: “When do you make the route now?” You practise that choice more in “Ask or tell”.',
          ],
          why: [
            'A fake question steers. You get your own idea back and think he agrees with it.',
          ],
          ask: ['r3'],
        },
        {
          id: 'one',
          title: 'One question at a time',
          teach: [
            '“What time did he leave, and did the customer know, and did you tell the workshop?”\n\nBilal takes the easiest one and leaves the rest. Often that is the last one.\n\nAsk one. Then you go quiet. If nothing comes within two counts, wait a little longer. A second question into the silence wipes out the first.',
          ],
          why: [
            'With three questions at once, the other person chooses which to answer, and can’t hold all three. With one, they know what you want to know.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Bilal is at the counter. “That builder always rings at the last minute.”\n\nYour first idea: “Can’t you agree a latest time?” That is your answer with a question mark.\n\nWhat you ask: “How does a call like that go?”\n\nHe thinks. “He rings at four. And then he wants the scaffold at seven, because otherwise his bricklayers can’t do anything.”\n\nYou wait. “And I always say yes.”\n\nHis scaffold and his yes: a closed question would not have got you that.',
          },
          ask: ['r4'],
        },
        {
          id: 'say',
          title: 'Rebuild them out loud',
          teach: [
            'Your screen shows three closed questions. Say each one again, as an open question with what or how. Wait two counts after each one, as if the other person is thinking.',
          ],
          why: [
            'Out loud it sounds different from in your head. That is how you notice where you still start with a verb.',
          ],
          voice: {
            kind: 'free',
            text: 'Was the delivery late again? Are you happy with the new schedule? Has the customer complained yet?',
            seconds: 30,
            measure: ['pauses', 'pace'],
            check: ['oneOpen', 'calmPace'],
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What you may hear after an open question: “Well, actually, it’s like this.”',
      recall: [
        {
          q: 'A fitter says: “I only got the scaffold half up.” Which question is open?',
          hint: 'For each question, think of the shortest answer he could give.',
          options: [
            '“What went differently from plan while building?”',
            '“Was that because some parts were missing?”',
            '“Did the scaffold go better this afternoon?”',
            '“Have you already told the planning desk?”',
          ],
          answer: '“What went differently from plan while building?”',
          why: 'He can’t say yes to “What went differently”. “Missing parts” is your explanation, and he can only say yes or no to it. That way you may never hear it was the rain.',
        },
        {
          q: 'A colleague says an inspection was strict. Which of these questions are closed? Select all that apply.',
          kind: 'all',
          hint: 'Look at the first word of each question.',
          options: [
            '“Did you find the inspector strict?”',
            '“What did the inspection look at most?”',
            '“Were you able to show everything?”',
            '“How did the workshop react?”',
            '“Was it about the guard rails too?”',
          ],
          answers: [
            '“Did you find the inspector strict?”',
            '“Were you able to show everything?”',
            '“Was it about the guard rails too?”',
          ],
          why: '“Did”, “were” and “was” start with a verb: yes or no is enough. “What did they look at” and “How did the workshop react” ask for a story.',
        },
        {
          q: 'The truck leaves in ten minutes. It may not go without chocks, and Bilal has loaded it. What do you ask him?',
          hint: 'Do you want a story or an answer?',
          options: [
            '“What have you put on the truck, Bilal?”',
            '“How did it go with the chocks today, Bilal?”',
            '“How do we make sure we don’t forget the chocks, Bilal?”',
            '“Are the chocks on the truck, Bilal?”',
          ],
          answer: '“Are the chocks on the truck, Bilal?”',
          why: 'You are checking something and there is a hurry, so a closed question is right. “What have you put on” gets you a list, and you have to hear for yourself whether the chocks are in it. “How do we make sure we don’t forget them” is a good question for after it leaves, when there is time.',
        },
        {
          q: 'You think the foreman gets the job sheet too late. You want to be honest about what you think, and find out how it is. What do you say?',
          hint: 'What can the foreman answer to each sentence?',
          options: [
            '“Wouldn’t it be nicer for you to get the job sheet earlier?”',
            '“I think the job sheet is late. When do you get it?”',
            '“Do you agree that the job sheet arrives too late?”',
            '“Doesn’t that job sheet often reach you at the last minute?”',
          ],
          answer: '“I think the job sheet is late. When do you get it?”',
          why: 'You say what you think and then really ask. The other three have your answer built in: the foreman hears what you want and repeats it back.',
        },
        {
          q: 'A colleague says: “The new planner doesn’t pick up the phone.” You know nothing more and want to hear what is going on. What do you ask?',
          hint: 'How many questions can he hold in his head?',
          options: [
            '“When did you ring, how often, and did you tell him?”',
            '“What happens when you try to ring him yourself?”',
            '“Does he not ring back, or does he just not pick up?”',
            '“How often is it, and do you think he does it on purpose?”',
          ],
          answer: '“What happens when you try to ring him yourself?”',
          why: 'One question, open, about what happens. With three at once he answers the easiest, and “does he not ring back, or does he just not pick up” only offers your two options.',
        },
        {
          q: 'Turn “Have you rung the builder yet?” into an open question. Fill in one word.',
          kind: 'gap',
          hint: 'Which first word stops a yes or no?',
          why: 'With “What” he can’t say yes or no. With “Did” it stays a closed question.',
          text: '___ did you discuss with the builder?',
          accept: ['What'],
          choices: ['What', 'Or', 'Have', 'So'],
        },
      ],
      practice: [
        {
          q: 'A colleague is back from a customer visit. You ask: “Did it go well?” “Yes.” “Did you talk about the schedule?” “Yes.” Which question gets the story going?',
          hint: 'What have you got back so far, and why?',
          options: [
            '“Did the customer find it a pleasant visit too?”',
            '“Where did the conversation stick the longest?”',
            '“Was anything else agreed about the schedule?”',
            '“Did you have the schedule with you on paper too?”',
          ],
          answer: '“Where did the conversation stick the longest?”',
          why: 'After two yeses a third check doesn’t help. “Where did the conversation stick” makes him tell you something, and you hear what was going on.',
        },
      ],
      situation: {
        scene: 'The scaffold hire firm, four o’clock. Bilal puts his cup down. “Today’s return doesn’t add up. We’re short of boards.”',
        ask: 'Which one question do you ask?',
        model: '“What came back today?” Then I wait two counts. I don’t start on the customer or on who should have counted.',
        rubric: [
          'Your question starts with what or how',
          'You asked only one',
          'Your explanation isn’t inside the question',
        ],
      },
      sayIt: 'Think of the last closed question you asked at work. Say it again out loud, with what or how.',
      terms: [
        { term: 'open question', def: 'A question you can’t answer with yes or no; it often starts with what or how.' },
        { term: 'fake question', def: 'A question with your own answer in it. The other person hears what you want.' },
      ],
    },
    {
      id: 'speak.talk.hook',
      gist: 'Build your next question from a word the other person just said, and pick the word with the most in it.',
      title: 'Hook onto their words',
      pre: [
        {
          q: 'Vera, from a sewing workshop, says: “That new fabric is a disaster under the needle.” You have a list of five questions. You want to know what is bothering her. What do you ask?',
          hint: 'Which of her words asks to be unpacked?',
          options: [
            '“What makes that new fabric such a disaster for you?”',
            '“How many people work here in the workshop?”',
            '“What does a normal week with that fabric look like?”',
            '“A disaster? Would a different needle help with that?”',
          ],
          answer: '“What makes that new fabric such a disaster for you?”',
          why: '“Disaster” is a strong word, and you don’t know yet what she means by it. With the different needle you already offer a solution before you know the problem. The other two questions come from your list and are not about what bothers her.',
        },
      ],
      parts: [
        {
          id: 'list',
          title: 'Your list, or their sentence',
          teach: [
            'Vera says: “The fire jackets are going well. Only the zips…” You look at your list and ask: “How many people work here?” Vera gives a number and stops. The zips are gone.\n\nYour own list of questions is for when the talk dries up. As long as the other person is talking, the next question comes from their last sentence: “What’s going on with the zips?”\n\nThat is the same step as the I in MORE PIES: one layer deeper.',
          ],
          why: [
            'A question from your list says: my order matters more than your story. After a couple of those, she is mainly waiting for your next question. That list, with five open questions, is in “Running an interview round”.',
          ],
          ask: ['r0'],
        },
        {
          id: 'word',
          title: 'Take over their word',
          teach: [
            'Vera: “Those reflective strips are a fiddle.” You ask: “What’s the problem with the quality?”\n\nNow it is about quality, and she didn’t mention quality. Maybe she means it takes ages, or that it tires her eyes.\n\nAsk with her word: “What makes them a fiddle?” The word you carry on with is your hook word.',
          ],
          why: [
            'Any other word is your explanation. With her own word she can say what is in it.',
          ],
          ask: ['r1'],
        },
        {
          id: 'which',
          model: { id: 'speak.talk.hook.which', after: 0 },
          title: 'Which word holds most',
          teach: [
            'One sentence often has several hooks. Pick the word with something still behind it.\n\nWatch for: a judgement (disaster, hassle), a repeat (again, always), or something unfinished (actually, to be honest, as long as…).\n\nNumbers and names usually hold less. You can ask those later.',
          ],
          why: [
            '“Again” says there is a story before this story. “Actually” says something else follows than what you think. There is more in those than in a number.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Vera says: “We’ve got twenty jackets back from the hospital service again, the seams, actually.”\n\nHooks: twenty, again, hospital service, actually, seams.\n\nWhat you pick: “again”. There is a history in that.\n\nYou ask: “Again, you said. What happened last time?”\n\nShe puts the scissors down. “Last time we redid them for nothing. Nobody had told us they go in the dryer.”\n\nYou can ask about the twenty later, if you still need to.',
          },
          ask: ['r2'],
        },
        {
          id: 'round',
          title: 'One question after one line',
          teach: [
            'Now a round of Follow-up question. You hear or read one line from someone and then ask one question back.\n\nPick your hook word first. Then ask an open question with that word in it. One question, then quiet.',
          ],
          why: [
            'In a round you have no list. Only what was said counts.',
          ],
          drill: { id: 'followUp', promptId: 'followUp:u02' },
          ask: ['r3'],
        },
        {
          id: 'reply',
          title: 'Two hooks in every line',
          teach: [
            'Vera is talking to you. Tap “Hear it”, look away and listen. Her sentences hold two hooks. Pick one and ask further, with her word. Then comes another line.',
          ],
          why: [
            'You don’t have to guess the best hook. Any hook from her sentence beats a question from your own head.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Those trousers for the ambulance service are coming back, Friday already. And only the oldest seamstress still gets the old pattern.',
              'Yeah, that too. Though actually I’m more worried about August. She’s off for three weeks, and the boss reckons the new one can do it.',
            ],
            earFirst: true,
            after: 'Line one: the trousers that are coming back, and the pattern only the oldest seamstress gets. Line two: August, when she is off for three weeks, and the boss who reckons the new one can do it.',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['hisWord', 'oneOpen'],
            compare: 'none',
          },
          ask: ['r4', 'r5', 'c0'],
        },
      ],
      said: 'What you may hear after a good hook: “Yes, that’s exactly what I mean.”',
      recall: [
        {
          q: 'A tailor says: “The new coats are fine. Just the buttons, I’ve had it with those.” Your list says: “What is going well?” Which question is best to keep him talking?',
          hint: 'Where is his voice, and where is your list’s?',
          options: [
            '“What is going well about the new coats?”',
            '“How many buttons are there on a coat?”',
            '“What is the matter with those buttons?”',
            '“How long have you been working on these coats?”',
          ],
          answer: '“What is the matter with those buttons?”',
          why: 'The buttons are on his mind, so that is what he has most to say about. How many there are takes just one number to answer. The question on your list and the one about his work can wait.',
        },
        {
          q: 'A seamstress says: “The fabric delivery is always a drama.” Which question lets her say for herself what is in that word?',
          hint: 'In which sentences have you filled something in already?',
          options: [
            '“So that drama is a risk for the schedule?”',
            '“How big is the backlog with the fabric?”',
            '“Is that drama worse than with the last supplier?”',
            '“What makes that delivery such a drama for you?”',
          ],
          answer: '“What makes that delivery such a drama for you?”',
          why: 'Three of them fill it in already: a risk, a backlog, a comparison. So repeating her word is not enough. Only she knows what is in it: waiting, explaining to the customer, or overtime.',
        },
        {
          q: 'Vera says: “Yesterday six pairs of trousers came back from the client. Still the hem. I’ve stopped saying anything about it.” Which words show there is more behind it, worth following up? Select all that apply.',
          kind: 'all',
          hint: 'Which words make you want to know what came before?',
          options: ['still', 'yesterday', 'stopped saying anything', 'six', 'the customer'],
          answers: ['still', 'stopped saying anything'],
          why: '“Still” points to a history, and if she has stopped, she did say something before. “Yesterday”, “six” and “the customer” are facts you can ask later.',
        },
        {
          q: 'A colleague says: “I’ve done the whole course, and actually I don’t know yet whether I’ll use it.” You want to know what is behind that. Which question gets you furthest?',
          hint: 'Which word announces something that hasn’t been said yet?',
          options: [
            '“The whole course, you said. How many days was that?”',
            '“Actually, you said. What is still holding you back?”',
            '“Use it, you said. Shall I help you with that?”',
            '“Not yet, you said. Was the course no good?”',
          ],
          answer: '“Actually, you said. What is still holding you back?”',
          why: 'At “actually” you hear that he has doubts, and with an open question he can tell you why. “Was the course no good?” is about the doubt too, but it already fills in the answer. You can offer help later, once you know what it is.',
        },
        {
          q: 'Vera is telling you about a problem in her sewing workshop. You want to follow up on one word that stands out. Put your steps in the right order.',
          kind: 'order',
          hint: 'What must you have heard before you can pick anything?',
          items: [
            'Listen until she has finished',
            'Pick the word with something behind it',
            'Ask with that word what is behind it',
            'Be quiet and let her answer',
          ],
          why: 'Listen first, then pick, then ask, then go quiet. If you pick while she is still talking, you miss the end of her sentence, and that is often where the best hook is.',
        },
        {
          q: 'Three colleagues say something with more behind it. Which question do you ask after which sentence?',
          kind: 'match',
          hint: 'In each line, look for what comes back, what doesn’t sit right, or what is hanging on.',
          pairs: [
            ['“The packing went wrong again.”', '“What happened last time?”'],
            ['“To be honest I don’t trust the sizes.”', '“What makes you not trust them?”'],
            ['“As long as the customer doesn’t ring early.”', '“What if he does ring early?”'],
          ],
          why: '“Again” points to an earlier time, “don’t trust” to a worry, and “as long as the customer doesn’t” to something she is afraid of. The packing room and the sizes themselves can wait.',
        },
      ],
      practice: [
        {
          q: 'At a birthday an uncle says: “I bought a caravan. From 1978.” You have no idea what to do with a caravan. You want to let him enjoy telling you about it. What do you ask?',
          hint: 'Which bit of his sentence sounds the proudest?',
          options: [
            '“Isn’t an old caravan like that expensive to keep up?”',
            '“Are you still taking the caravan to France this year?”',
            '“From 1978! What has it got that a new one hasn’t?”',
            '“I know someone with a new caravan, do you know those makes?”',
          ],
          answer: '“From 1978! What has it got that a new one hasn’t?”',
          lintOk: 'a light case; the key repeats his year on purpose, that is the hook',
          why: 'His year is the hook, because that is what he is proud of. Within a minute you hear about an orange curtain and a heater that still works. Especially the heater.',
        },
      ],
      situation: {
        scene: 'The sewing workshop, before the break. Vera holds up a sleeve. “Another half hour gone on this seam. As long as the fire brigade don’t ring before Monday.”',
        ask: 'Which hook do you pick, and how do you ask?',
        model: '“As long as they don’t ring, you said. What is happening on Monday?” Then I wait.',
        rubric: [
          'Your question uses one of her words',
          'You picked a hook with something behind it',
          'You asked one question and then went quiet',
        ],
      },
      sayIt: 'Put on a podcast, stop after a sentence and say which word you would take and which question you would ask with it.',
      terms: [
        { term: 'hook word', def: 'A word from the other person’s sentence that you tie your next question to.' },
        { term: 'own list', def: 'The questions you thought up in advance; good for when the talk dries up, not for while the other person is talking.' },
      ],
    },
    {
      id: 'speak.talk.funnel',
      gist: 'Ask wide first, then narrow, then check; in danger or a hurry you start narrow straight away.',
      title: 'From wide to narrow',
      pre: [
        {
          q: 'Stefan works in the kitchen of a zoo. “Something’s off with this morning’s feed.” There is no rush and you know nothing else. What do you ask first?',
          hint: 'How much of the story do you know already?',
          options: [
            '“What did you notice about the feed this morning?”',
            '“Was the weight in the flamingos’ feed tub right?”',
            '“Was it the cook who took the wrong feed?”',
            '“So it went wrong this morning at the scales, right?”',
          ],
          answer: '“What did you notice about the feed this morning?”',
          why: 'You know nothing yet, so you let him tell you first what he saw. The other three questions are about one thing you are guessing at. Guess wrong, and he says no, and you still know next to nothing.',
        },
      ],
      parts: [
        {
          id: 'broad',
          title: 'Start wide',
          teach: [
            'Stefan, a keeper in the zoo kitchen: “The bird feed doesn’t add up.” You think: the scales.\n\nAsk wide first: “What happened this morning?” Let him finish.\n\nHe says: “The bags were mixed up, and the new lad had no list.” It wasn’t the scales.\n\nYou ask wide to hear what he thinks matters, before you pick what to go into.',
          ],
          why: [
            'Start narrow and you get an answer to your guess, and the rest stays put. Interviewers call this wide-to-narrow a funnel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'precise',
          model: { id: 'speak.talk.funnel.precise', after: 0 },
          title: 'Narrow, then check',
          teach: [
            'Now you pick one piece: “Which list was missing?” That is narrow.\n\n“The flamingos’. And the new colleague gave them some of the penguins’.”\n\nLast, you check: say in one sentence what you heard and ask if it is right. “So the flamingos got penguin feed this morning, because the list wasn’t there. Is that right?”\n\nWide, narrow, check: that is the funnel.',
          ],
          why: [
            'After the wide question you have a lot, but not for sure. The narrow question sharpens it, and the check catches what you misheard before you act on it.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Stefan: “That fish delivery man is a problem.” You: “What happens with the fish?” He: “He’s late, and then the seals have to wait.”',
            ask: 'What do you ask narrow now, and what do you check after?',
            reveal: 'Narrow: “What time does he usually come?” or “Which feeding time shifts then?” One of the two, not both at once.\n\nCheck: “So he comes after ten, and then the seals’ feeding moves. Is that right?”\n\nWhat you did not do: suggest another supplier straight away.',
          },
          ask: ['r1'],
        },
        {
          id: 'aim',
          title: 'Find out, or make him think',
          teach: [
            'Sometimes you want to know something: “Who fills the cart?” Sometimes you want him to think for himself: “What would have to go differently tomorrow for you?” That is a thinking question.\n\nDecide before you speak. If you already know the answer and want him to say it, it is not a thinking question but a question with your answer in it.\n\nIn “Coach, direct or delegate” you learn GROW: goal, where things stand, options, what will you do.',
          ],
          why: [
            'People who think it through come up with something from their own work. People who have to guess look for your answer and learn nothing.',
          ],
          ask: ['r3'],
        },
        {
          id: 'start',
          title: 'Sometimes you start narrow',
          teach: [
            'A keeper shouts: “The gate of the monkey house is open!”\n\nNo wide start. Ask narrow and short: “Which gate? Is anyone inside?” And report it at once to the supervisor who is there. Danger comes before any order of questions.\n\nWith little time you also start narrow: the truck leaves in five minutes.',
          ],
          why: [
            'A wide question takes time. If someone can get hurt, that time isn’t there, and you need the place and the people first.',
          ],
          ask: ['r4'],
        },
        {
          id: 'round',
          title: 'Your own funnel',
          teach: [
            'Now a round of Real life, on the shop floor. Ask your questions in order: wide, one narrow, check. Say them out loud, with a short silence between them.',
          ],
          why: [
            'The order has to sit in your mouth before you need it in a real conversation.',
          ],
          drill: { id: 'real', promptId: 'work:w05' },
          ask: ['r5'],
        },
        {
          id: 'coach',
          title: 'Let him think',
          teach: [
            'A new keeper says: “I never know if I’ve got the portion right.” Ask him three questions out loud that make him think, wide to narrow. Wait after each one. Give no solution.',
          ],
          why: [
            'You may know the answer. If he finds it himself, it is his.',
          ],
          voice: {
            kind: 'free',
            text: 'A new keeper says: “I never know if I’ve got the portion right.” Ask on, wide to narrow.',
            seconds: 30,
            measure: ['pauses', 'pace'],
            check: ['noFix', 'oneOpen'],
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What you may hear after a good funnel: “Yes, that’s it exactly.”',
      recall: [
        {
          q: 'Stefan says: “Since the rebuild the kitchen hasn’t been running right.” There is no rush. What is your first question?',
          hint: 'What do you know already, and what not yet?',
          options: [
            '“What has been different since the rebuild?”',
            '“What is wrong with the new kitchen layout?”',
            '“So it’s because of the rebuild. Is that right?”',
            '“How far do you have to walk with a cart now?”',
          ],
          answer: '“What has been different since the rebuild?”',
          why: 'Wide first, with no guess in it. “What is wrong with the layout” starts with what too, but he said nothing about the layout. The walking is your idea as well. And you can only check once you have heard something.',
        },
        {
          q: 'Stefan, a zookeeper, comes to you with a problem about the feed. Put your four sentences in a good order.',
          kind: 'order',
          hint: 'What do you end with, and why not start there?',
          items: [
            '“What happened this morning?”',
            '“Which tub was with the flamingos?”',
            '“So the wrong tub was on the cart. Is that right?”',
            '“Right, then I know what I’m going to look into.”',
          ],
          why: 'Wide, narrow, check, and only then what you are going to do. Check before the narrow question and you are checking your guess.',
        },
        {
          q: 'Stefan wants to get better at planning the feeding rounds. Which question makes him think?',
          hint: 'Which question can only he himself answer?',
          options: [
            '“What time does your first round start?”',
            '“How would you feel about starting the rounds earlier?”',
            '“How will you be able to tell that a round went well?”',
            '“Who fills the cart for the first round?”',
          ],
          answer: '“How will you be able to tell that a round went well?”',
          why: 'The start time and who fills the cart are facts: useful for you, but he doesn’t have to think about them. “How would you feel about starting earlier” sounds open, and your answer is already in it.',
        },
        {
          q: 'You are teaching Stefan to think for himself, so you often ask him open questions. Now your supervisor calls: how much fish went through today? He is holding the line, and Stefan knows. What do you ask Stefan?',
          hint: 'Do you want him to learn, or do you want a number?',
          options: [
            '“Where can you look up how much fish went through?”',
            '“How many kilos of fish did you use today?”',
            '“Tell me, how did it go with the fish today?”',
            '“Did more fish go through today than normal?”',
          ],
          answer: '“How many kilos of fish did you use today?”',
          why: 'You want a number, and he has it. A thinking question costs time here and sounds like a test. If you ask whether it was more than normal, you get yes or no and still have no number. Let him look it up himself another time, when nobody is holding the line.',
        },
        {
          q: 'A colleague runs in: “There’s ammonia on the floor by the cold room!” What do you do first?',
          hint: 'Can someone get hurt?',
          options: [
            'You ask wide what happened by the cold room this morning',
            'You sum up what you heard and ask if that is right',
            'You ask what he would like to happen now',
            'You ask where and who is there, and warn the supervisor',
          ],
          answer: 'You ask where and who is there, and warn the supervisor',
          why: 'Someone can get hurt: place, people and report. A wide question, a summary or a thinking question takes time that isn’t there.',
        },
        {
          q: 'A zookeeper tells you: the cold room has moved, carts collide in the corridor and the birds are fed too late. You want to know exactly what goes wrong with the birds. Which questions help? Select all that apply.',
          kind: 'all',
          hint: 'What do you not know exactly yet about the birds?',
          options: [
            '“What else is going on in the kitchen, besides the birds?”',
            '“What time did the birds get their feed yesterday?”',
            '“So the cold room has to go back where it was. Is that right?”',
            '“Which cart gets to the birds last?”',
            '“Shall we arrange a separate cart for the birds?”',
          ],
          answers: [
            '“What time did the birds get their feed yesterday?”',
            '“Which cart gets to the birds last?”',
          ],
          why: 'You now know what is going on, so you ask further about one thing: what time, or which cart. He didn’t say the cold room has to go back, so you can’t sum that up either. A separate cart is your solution, and you don’t even know yet how late “too late” is.',
        },
      ],
      practice: [
        {
          q: 'Stefan, a zookeeper, complains: in the mornings one penguin eats herring from the left tub and nowhere else. You know nothing more and want to hear his whole story. Which question do you ask?',
          hint: 'Does that question start with his story or with the tub?',
          options: [
            '“Does the right tub have a different kind of herring?”',
            '“Does he eat the right tub too once the left is empty?”',
            '“What happens when you feed him in the morning?”',
            '“So he only wants the left one, is that exactly right?”',
          ],
          answer: '“What happens when you feed him in the morning?”',
          lintOk: 'a light case; the key is the only wide question',
          why: 'Wide first. Maybe someone stands next to the right tub in the mornings whom he can’t stand. Penguins have office politics too.',
        },
      ],
      situation: {
        scene: 'The zoo kitchen, half past eight. Stefan: “The feed for the reptiles is wrong again.” You have ten minutes and nobody is in danger.',
        ask: 'Which three questions do you ask, and in what order?',
        model: '“What went wrong with the feed this morning?” Then: “Which tub was it?” Then: “So the tortoises got the lizards’ feed. Is that right?”',
        rubric: [
          'You started wide, not at your own guess',
          'Your narrow question was about one thing',
          'You ended with a check',
        ],
      },
      sayIt: 'Pick a complaint you heard today. Say your wide question, your narrow question and your check out loud.',
      terms: [
        { term: 'funnel', def: 'The order wide, narrow, check: everything open first, then one thing, then making sure you have it right.' },
        { term: 'thinking question', def: 'A question that makes the other person think for themselves, without your answer already in it.' },
      ],
    },
    {
      id: 'speak.talk.upward',
      gist: 'Say briefly why you are asking, ask one question and stay quiet; hand a half answer back.',
      title: 'A hard question upwards',
      pre: [
        {
          q: 'The sponsor of your project has said nothing about the budget for three weeks. The team keeps asking you about it. You have just got her alone. You want a clear answer and no quarrel. How do you start?',
          hint: 'What does she not know about why you are asking?',
          options: [
            '“Has the budget been scrapped or not?”',
            '“Some people are worried about money.”',
            '“Shall I just estimate the budget myself?”',
            '“The team asks me: what about the budget?”',
          ],
          answer: '“The team asks me: what about the budget?”',
          why: 'She first hears why you are asking, and then the question itself. “Scrapped or not?” sounds like an attack. If you say that people are worried, you ask nothing, and you may get no answer either.',
        },
      ],
      parts: [
        {
          id: 'reason',
          title: 'The reason first',
          teach: [
            'Margriet is sponsor at a housing association. You want to know if the money for phase two is coming. Ask it bare and she thinks: who has been talking?\n\nGive your reason first, one true sentence: “The builder has to order materials on Friday.” Then the question: “Is the money for phase two coming?”\n\n“Humble consulting: a Level 2 relationship” has more about really asking.',
          ],
          why: [
            'Without a reason she fills one in herself, often a worse one than the real one. With a true reason she knows what you will do with the answer.',
          ],
          ask: ['r0'],
        },
        {
          id: 'place',
          title: 'Alone or in the meeting',
          teach: [
            'Pick the place by what you need.\n\nDoes everyone at the table need the answer, and can she give it there? Then in the meeting.\n\nIs it about something she still has to decide, or could it put her on the spot in front of others? Then in private.\n\nIf she has just told you something in confidence, you don’t bring it into the group yourself.',
          ],
          why: [
            'In front of an audience people have to save face. Then you are more likely to get the safe answer than the real one.',
          ],
          ask: ['r1'],
        },
        {
          id: 'quiet',
          model: { id: 'speak.talk.upward.quiet', after: 0 },
          title: 'One question, then nothing',
          teach: [
            'You have asked it. Now comes the hardest count.\n\nDon’t fill the silence with: “…or maybe it’s too early, I understand that too.” That hands her the way out she didn’t need.\n\nLook at her and wait. In “Silence as an instrument” you practise that silence with your voice.',
          ],
          why: [
            'If you make your own question smaller, you usually get the small answer. She is thinking, and her thinking time is not your discomfort.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Margriet walks to the car park with you. You: “The residents hear the schedule on Friday. What do I say about the balconies?” She stops by her car and looks at the ground. Three counts. Four.',
            ask: 'What do you do now, and what don’t you do?',
            reveal: 'You wait. You don’t say “Never mind” and you offer no proposal of your own.\n\nAfter six counts she says: “The balconies aren’t in yet. I want to tell them that myself.”\n\nYou give it back: “So not in Friday’s schedule, and you tell them yourself. Is that right?”\n\n“Yes. And thanks for asking me first.”',
          },
          ask: ['r2'],
        },
        {
          id: 'noanswer',
          title: 'When she doesn’t answer',
          teach: [
            'She says: “I won’t get ahead of that.” Ask once, smaller: “When will you know?” Then it is done for now.\n\nOr she gives a half answer: “It runs on until the summer.” Say what you have and ask the rest: “Until the summer, then. Who decides what comes after?”\n\nDon’t push three times in a room. Agree a moment.',
          ],
          why: [
            'A half answer is not a no. If you don’t hand it back, you will carry the whole answer to your team with a hole in it.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'reply',
          title: 'Margriet answers',
          teach: [
            'You have just asked whether the money for phase two is there. Tap “Hear it” and look away. React to what she says: hand a half answer back and ask the rest. Then she says something else.',
          ],
          why: [
            'The first one sounds like an answer. The second is half one. You practise hearing both.',
          ],
          voice: {
            kind: 'reply',
            text: 'You have just asked the sponsor whether the money for phase two is there. This is what she says.',
            lines: [
              'Good question. We’re in a busy spell, so I don’t want to get ahead of that now.',
              'Look, we can pay for the first two blocks of flats. The rest is up to the board.',
            ],
            earFirst: true,
            after: 'The first line sounded like an answer, but there was none in it. The second was half: there is money for two blocks. Still open: what happens to the rest, and when the board decides.',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['oneOpen', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What you may hear after a good question upwards: “I hadn’t thought about that one myself.”',
      recall: [
        {
          q: 'The director has chosen new opening hours without saying why. You have to explain it to residents, so you drop by her office. She should not think you are criticising. What do you say first?',
          hint: 'Which one tells her what you will do with the answer?',
          options: [
            '“I have to explain it to residents. What is the reason?”',
            '“Why did those opening hours get changed like that?”',
            '“Lots of people find the new times really awkward.”',
            '“Wouldn’t it be better to turn the hours back?”',
          ],
          answer: '“I have to explain it to residents. What is the reason?”',
          why: 'First what you need it for, then one question. “Why” with no reason sounds like criticism. Saying what people think, or what you want undone, isn’t asking.',
        },
        {
          q: 'Your director is in the team meeting this afternoon. Which questions do you save for a private moment? Select all that apply.',
          kind: 'all',
          hint: 'Who may not hear it yet, and who could be put on the spot?',
          options: [
            'Which day the builder starts this spring',
            'When the merger starts that she told you about in confidence yesterday',
            'Who answers the team phone in summer',
            'Why her own budget proposal was turned down',
            'Whether the team gets a day off after Ascension Day',
          ],
          answers: [
            'When the merger starts that she told you about in confidence yesterday',
            'Why her own budget proposal was turned down',
          ],
          why: 'What was told in confidence you don’t bring into the group. She would rather not discuss a rejected proposal with everyone there. The builder, the phone and the day off are for the whole team, and she can simply answer them.',
        },
        {
          q: 'You ask your director: “Do we get the extra person in January?” She looks out of the window and says nothing for five seconds. You really need that person in January. What do you do?',
          hint: 'What happens to her answer if you talk now?',
          options: [
            'You add that the person could also start in February',
            'You wait and keep looking at her until she speaks',
            'You say you quite understand if it can’t be done now',
            'You explain once more why you need that person',
          ],
          answer: 'You wait and keep looking at her until she speaks',
          why: 'She is probably thinking about your question. If you wait, an answer will come. Mention February yourself, or say you understand, and you give January away before she has said anything. And with more explaining you interrupt her thinking.',
        },
        {
          q: 'You ask the director about the budget. She says: “I don’t want to get ahead of that now.” Your team is waiting for it, so you don’t want to leave empty-handed. What is the best next sentence?',
          kind: 'best',
          hint: 'What can you still get from her?',
          options: [
            '“I understand. I’ll ask again at the next meeting, then.”',
            '“Come on, you must know whether it’s going ahead or not?”',
            '“Just tell me whether it will probably be yes or no.”',
            '“When can I come back to you on it? The team keeps asking.”',
          ],
          answer: '“When can I come back to you on it? The team keeps asking.”',
          close: '“I understand. I’ll ask again at the next meeting, then.”',
          why: 'You ask smaller: a moment instead of the answer, and she picks it. “I’ll ask again” is polite, and enough if you know it will be settled by then. Here she may still not know. Pushing only makes her more careful.',
        },
        {
          q: 'You asked the director whether the extra fitter will be there in March and in May. Answer: “March is sorted.” Which sentence takes this in and asks the rest?',
          hint: 'What did she say, and what didn’t she?',
          options: [
            '“So March is settled. What is still needed for May?”',
            '“Great, then I’ll put him down for March and May.”',
            '“Shame, then we’ll do May without an extra fitter.”',
            '“Clear. Then I’ll tell the team it’s sorted.”',
          ],
          answer: '“So March is settled. What is still needed for May?”',
          why: 'She said nothing about May: no yes and no no. Fill in either one and you promise the team something she didn’t say. And with “clear” you walk off with a half answer.',
        },
        {
          q: 'You want to ask your director something awkward, for instance whether your department is going to disappear. Put the steps in the right order.',
          kind: 'order',
          hint: 'What must she know before the question arrives?',
          items: [
            'Choose whether to ask alone or in the meeting',
            'Say in one sentence why you are asking',
            'Ask one question and then go quiet',
            'Repeat what you did hear and ask for the rest or a time',
          ],
          why: 'The place first, because the answer depends on it. Then the reason, then the question, and only after the silence what you do with the answer.',
        },
      ],
      practice: [
        {
          q: 'Your mother-in-law is coming for Christmas dinner. Last year she found the turkey dry. You are doing the shopping tomorrow. You want to know what she would most like on her plate. What do you ask her?',
          hint: 'What do you know after her answer, and what not yet?',
          options: [
            '“I’m making salmon this year. You like that too, don’t you?”',
            '“Was the turkey too dry last year? You can be honest with me.”',
            '“I’m doing the shopping tomorrow. What do you like at Christmas?”',
            '“I’ll surprise you this year. Is there anything you really hate?”',
          ],
          answer: '“I’m doing the shopping tomorrow. What do you like at Christmas?”',
          why: 'She knows why you ask, and she can answer anything. Asking what she hates is handy if you want to surprise her, but then you still don’t know what she likes best. With salmon you have already chosen. If she says “oh, anything”: that is a half answer.',
        },
      ],
      situation: {
        scene: 'A meeting with Margriet, the sponsor. The residents’ evening is on Thursday, and nobody knows if the new lifts are going ahead. The two of you stay behind afterwards.',
        ask: 'What do you say, and what do you do then?',
        model: '“On Thursday the residents will ask about the lifts, so I don’t want to promise anything untrue. Are they going ahead?” Then I wait. If she says: “I don’t know yet”, I ask when she will.',
        rubric: [
          'Your reason is one sentence before your question',
          'You ask one question and then go quiet',
          'You ask for a moment if she doesn’t answer',
        ],
      },
      sayIt: 'Which question are you a bit afraid to ask your manager? Say your reason out loud, then the question.',
      terms: [
        { term: 'reason first', def: 'Saying in one sentence why you are asking, before you ask.' },
        { term: 'half answer', def: 'An answer that covers part of your question; you hand it back and ask the rest.' },
      ],
    },
  ],
};
