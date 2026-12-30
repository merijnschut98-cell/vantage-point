// speak.pressure (EN), topic quick: Thinking fast. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.pressure.choice',
      gist: 'No opinion ready yet? Choose anyway: your choice first, then one reason, and stop.',
      title: 'Lead with your choice',
      pre: [
        {
          q: 'Over coffee a colleague asks: “Teams call or walk over, for that question to purchasing?” You honestly don’t mind, and your colleague wants to get on. What do you say?',
          hint: 'What does your colleague still have to do after your answer?',
          options: [
            '“Let me think about that for a bit, okay?”',
            '“Both reach purchasing, which do you prefer?”',
            '“A call is quick, but walking is more personal.”',
            '“Walk over, you’ll get an answer right away.”',
          ],
          answer: '“Walk over, you’ll get an answer right away.”',
          why: 'Your colleague can get up now. “Which do you prefer?” sounds friendly, but the choice is back on their plate. Lining up two advantages is thinking they have to sit through.',
        },
      ],
      parts: [
        {
          id: 'choose',
          title: 'Choose, even without an opinion',
          teach: [
            'In the lift the site manager asks: “Walk round tomorrow, or Thursday?” You have no preference, and he gets out on the third floor.\n\nChoose anyway. “Thursday.” That is your first choice: what you pick now when both are fine. No “I don’t mind” and no round of pros and cons. He can use a day. Your doubt is no use to him.\n\nIf it turns out wrong, you simply move it.',
          ],
          why: [
            'Matt Abrahams, who teaches at Stanford, gives his students advice that sounds odd: aim for ordinary, and it gets better (masterclass, Stanford GSB). Hunting for the best sentence often leaves you with none.',
          ],
          ask: ['r0'],
        },
        {
          id: 'reason',
          title: 'One reason, then stop',
          teach: [
            'After your choice comes one reason, in one breath. Pick a reason the other person will notice.\n\n“Thursday, the night shift is in then too.”\n\nThen you stop talking. A second reason sounds like a defence, and a third like doubt. If he wants more, he’ll ask.\n\nYou know this order from “Your answer in the first sentence”, in Structures. What is new here is that you choose before you are sure.',
          ],
          why: [
            'From practice: give three reasons and people answer the weakest one. With one reason the other person knows exactly what to respond to.',
          ],
          ask: ['r1'],
        },
        {
          id: 'enough',
          title: 'Good enough, or not',
          model: { id: 'speak.pressure.choice.enough', after: 0 },
          teach: [
            'For a walk round, a date or a font, good enough really is enough. You can change it tomorrow.\n\nMoney or someone’s job is different. You don’t choose those off the top of your head. Do say when you will: “I want to check the figures first. You’ll have it Friday at ten.”\n\nIf you see a danger, there is nothing to choose: you report it to the shift leader straight away.',
          ],
          why: [
            'The test is simple: can you still undo it tomorrow, and who pays if it goes wrong? If it can be undone and a mistake costs next to nothing, choose now.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. A colleague from purchasing puts her head round the door: “Boxes from the old supplier or the new one, for the trial run of fifty?”\n\nYou: “The new one, then we see straight away whether their boxes survive the trip.”\n\nTen minutes later she asks: “And for the whole year’s contract?”\n\n“I won’t pick that here in the doorway. Thursday after the trial you’ll have my advice.”\n\nThe first choice costs fifty boxes. The second costs a year.',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'Rapid fire: five questions',
          teach: [
            'Now a round of Rapid fire: five questions, ten seconds each. Start each time with your answer or your choice, add one reason if there is time, and stop. Half an answer that arrives on time counts. A beautiful one that never arrives does not.\n\nFinish every answer, even if you think of a better one halfway.',
          ],
          why: [
            'Ten seconds is too short to dither. That is why you practise with it: in the lift you won’t get more either.',
          ],
          drill: { id: 'rapid', promptId: 'rapid:r02' },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What a busy manager may tell you: “Great. An answer. Now I can get on.”',
      recall: [
        {
          q: 'The site manager asks in the corridor: “Are you putting the results on the board or in an email?” You haven’t thought about it. It could be changed again tomorrow anyway. He is in a hurry. What do you say?',
          hint: 'What does he hear in your first words?',
          options: [
            '“That depends on who reads the results.”',
            '“On the board. The crew walks past it every day.”',
            '“Good point, I’ll come back to that tomorrow.”',
            '“Whatever you prefer. I can do both just fine.”',
          ],
          answer: '“On the board. The crew walks past it every day.”',
          why: 'You choose first and give one reason. “That depends on who reads the results” is sensible, but he hears nothing he can act on. Putting it off makes no sense: you can change it tomorrow.',
        },
        {
          q: 'A colleague is arranging food for a training and asks: “Sandwiches or soup?” You choose soup. She wants to order now, without talking about it any further. What is the best answer to give?',
          hint: 'How much does someone need before they start doubting your choice?',
          options: [
            '“Soup. I gave it some thought and weighed it up.”',
            '“Soup. Warm, cheap and quicker to arrange.”',
            '“Soup. Though sandwiches are fine if you prefer.”',
            '“Soup. Everyone comes off the floor cold.”',
          ],
          answer: '“Soup. Everyone comes off the floor cold.”',
          why: 'One reason she recognises at once, and she can order. With three reasons you give her three things to talk about: is soup really cheaper? That fits if she still has doubts. And with “sandwiches are fine” she has to choose herself after all.',
        },
        {
          q: 'Some things at work you can choose straight away, because you can still change them tomorrow. For others you take some time first. For which choices do you take time first? Select all that apply.',
          kind: 'all',
          hint: 'What can easily be undone tomorrow, and who pays if it goes wrong?',
          options: [
            'Your choice of colour for the rack stickers',
            'Whether the temp can stay on after January',
            'Your choice of day for the tour',
            'Ordering a new machine for two hundred thousand',
            'Which coffee place you choose for breakfast',
          ],
          answers: [
            'Whether the temp can stay on after January',
            'Ordering a new machine for two hundred thousand',
          ],
          why: 'Those touch someone’s job and a lot of money. Stickers, the tour and breakfast can be chosen differently tomorrow. Choosing off the top of your head saves time there.',
        },
        {
          q: 'Three things that come up at work. What do you say to each one there and then?',
          kind: 'match',
          hint: 'Ask yourself each time: can I still change this tomorrow?',
          pairs: [
            ['“Room A or room B for the kick-off?”', '“Room B, it’s closer to the coffee.”'],
            ['“Are you cutting that role in the new plan?”', '“Not off the cuff. Monday, with figures.”'],
            ['“There’s a loose cable across the walkway.”', '“Keep people off it. I’ll get the shift leader now.”'],
          ],
          why: 'The room is small and easy to undo. A role touches someone’s job. A loose cable across a walkway is a danger: there is nothing to choose, you report it straight away.',
        },
        {
          q: 'You practise quick answers with colleagues: you get a question and have ten seconds. The question is: “What would you change about your workplace?” After four seconds you still have nothing. What do you do?',
          hint: 'What can you still say with six seconds left?',
          options: [
            'You wait until you know the best answer',
            'You say: “Tricky, I could talk about my workplace for ages”',
            'You name the first thing you see, with one reason',
            'You ask whether you may skip that question',
          ],
          answer: 'You name the first thing you see, with one reason',
          why: 'You are practising to choose something in time, and a small answer is an answer too. Saying that it’s tricky uses up the seconds you had left. So does waiting for the best answer, and then your time is up.',
        },
      ],
      practice: [
        {
          q: 'A friend wants a new bike and asks: “Black or green?” You think both are fine. He has been in doubt for half an hour and wants to know what you would do. What do you say?',
          hint: 'What does he have after your answer that he can use?',
          options: [
            '“Both nice, which one suits you better?”',
            '“Black is calm, green stands out more, so, well.”',
            '“Green, then you’ll spot it in the bike shed.”',
            '“That’s personal, I really can’t say anything.”',
          ],
          answer: '“Green, then you’ll spot it in the bike shed.”',
          why: 'A bike asks for a quick choice with one reason. Laying two features side by side leaves him with the same question.',
        },
      ],
      situation: {
        scene: 'The team lead asks in the corridor: “That briefing tomorrow, are you doing it in the canteen or at the line?” It takes ten minutes. You haven’t thought about it.',
        ask: 'What do you say? Two sentences.',
        model: '“At the line. Then I can point at what I mean.”',
        rubric: [
          'You start with your choice',
          'You give exactly one reason',
          'You stop, without taking your choice back',
        ],
      },
      sayIt: 'Which small question do you get more than once this week? Say your choice and your reason aloud, in one breath.',
      terms: [
        { term: 'first choice', def: 'The choice you make now when two options are both fine, so the other person can move on.' },
        { term: 'good enough', def: 'Choosing without much weighing, when you can still undo it tomorrow.' },
      ],
    },
    {
      id: 'speak.pressure.holding',
      gist: 'Buy time honestly with a short silence or the core of the question in your own words, not with a compliment.',
      title: 'Three seconds, then a sentence',
      pre: [
        {
          q: 'A planner asks: “Can we still get that delivery on Friday?” You need a few seconds to work it out. What do you do first?',
          hint: 'What gives you time and gives her something too?',
          options: [
            'You say: “What a great question, I’m glad you asked”',
            'You say: “Whether Friday still works. Let me think”',
            'You start talking and see where you end up',
            'You say: “Friday? You’ll hear from me tomorrow”',
          ],
          answer: 'You say: “Whether Friday still works. Let me think”',
          why: 'She hears that you got her question, and you have a few seconds. A compliment about the question says nothing, and tomorrow is a long wait for a few seconds of thinking. Starting right away often produces an answer you have to take back.',
        },
      ],
      parts: [
        {
          id: 'silence',
          title: 'Quiet is fine, empty is not',
          teach: [
            'Two beats of silence after a question you already know from “Silence as an instrument”. Now comes the sentence after it. Silence alone can look like freezing, especially when everyone is watching.\n\nLook at the person asking, breathe out, and say a holding sentence: a short, honest sentence that says what you are doing. “Let me see where to start.” Or: “Give me a moment on that.”\n\nThat is all. A long holding sentence is an answer with nothing in it.',
          ],
          why: [
            'People answer fast. For yes/no questions in ten languages, the reply came on average about a fifth of a second later (Stivers and colleagues, 2009). That makes three seconds feel like an age, mostly to you.',
          ],
          ask: ['r0'],
        },
        {
          id: 'core',
          title: 'Say the core back',
          teach: [
            'You can also repeat the question yourself, shorter and in your own words: “Whether we can still bottle on Friday, is that what you mean?” Here that is called handing the question back.\n\nYou gain a few seconds, and you check right away that you understood it. Then you answer that question, not an easier one.\n\nIf the question is already clear, skip this. Repeating the obvious sounds like stalling.',
          ],
          why: [
            'Abrahams says he restates what someone said to check he has it right, and that doing so does not mean agreeing with it (masterclass, Stanford GSB).',
          ],
          ask: ['r1'],
        },
        {
          id: 'praise',
          title: 'No compliment for the question',
          model: { id: 'speak.pressure.holding.praise', after: 0 },
          teach: [
            '“Good question.” Everyone knows that sentence, and the other person knows you’re buying time. By the third time it sounds like a tic. And once you call one question good, it’s hard to call the next one anything else.\n\nSay what you’re doing instead: “Let me find the right example.” Or name the core. If the question really is new to you, say why: “I hadn’t thought of that yet.”',
          ],
          why: [
            'From practice: “I hadn’t thought of that yet” is honest, because it says something about you. “Good question” says something about the question, and nobody asked you to rate it.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Planner Marleen at a brewery asks in the meeting: “And what does our consultant think?”\n\nYou look at her and breathe out. “Your question is whether the bottling plan can be fixed on Fridays. Give me a moment.”\n\nTwo beats. Then: “Fixed until Thursday noon, after that only for breakdowns. I’d try that for two weeks first.”\n\nNo praise, the core, and then an answer.',
          },
          ask: ['r2'],
        },
        {
          id: 'theirs',
          title: 'When they say nothing',
          teach: [
            'You gave your answer. The director says: “Hm.” And then nothing.\n\nThe urge is to keep talking. Don’t. Wait a few seconds. If nothing comes, ask one open question: “What are you doubtful about?” Then go quiet again.\n\nSilence from the other person can mean they disagree, but also that they are doing the sums. You only know once you ask.',
          ],
          why: [
            'In an experiment people watched a video of a conversation with a four-second silence in it. Without noticing the silence they felt more rejected (Koudenburg, Postmes and Gordijn, 2011). So that feeling is no proof.',
          ],
          ask: ['r3'],
        },
        {
          id: 'reply',
          title: 'At the brewery',
          teach: [
            'Now out loud. You are talking with the planner at the brewery, and the facts stay on screen. After each thing the other person says, wait two beats, then start with a holding sentence or the core of the question.\n\nThe last line has no question in it. Wait, and ask one of your own.\n\nAfterwards the app shows how long you waited each time.',
          ],
          why: [
            'Three seconds only feels normal once you have heard it. The recording usually shows it sounded shorter than it felt.',
          ],
          voice: {
            kind: 'reply',
            text: 'You watched the brewery for two days. The bottling plan often changes on Friday afternoon. The people on the line only hear on Monday.',
            lines: [
              'You’ve looked at our planning. What stands out?',
              'And how many hours does that cost us a month, do you think?',
              'Hm.',
            ],
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['twoCounts', 'thenQuiet', 'calmPace'],
            compare: 'none',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What you may hear after a meeting: “You waited a moment, and then it really landed.”',
      recall: [
        {
          q: 'The production manager suddenly asks: “Why was the line down so long yesterday?” You know the cause, but not how to put it briefly. What do you do?',
          hint: 'What does he hear while you are thinking?',
          options: [
            'You say: “Let me line up the cause for you”',
            'You say: “That is a very good and difficult one”',
            'You say nothing until you can put the cause perfectly',
            'You say: “Well, um, the line has several sides to it”',
          ],
          answer: 'You say: “Let me line up the cause for you”',
          why: 'A holding sentence says what you are doing and costs a few seconds. Waiting silently for the perfect line soon looks like freezing. “Several sides” sounds like dodging, and praising the question says nothing.',
        },
        {
          q: 'A buyer asks: “Those boxes, if we switch, will I notice it in my stock?” You want to check what she means first. Which sentence fits?',
          hint: 'Which sentence is about her question, not yours?',
          options: [
            '“I’ll get to that in a moment, the big picture first.”',
            '“Let me first explain what that new box is like.”',
            '“What do you think yourself, will you notice it?”',
            '“Do you mean whether you’ll need to hold more?”',
          ],
          answer: '“Do you mean whether you’ll need to hold more?”',
          why: 'You hand back the core in your own words and check it at once. Bouncing her question back makes her do the work. The other two talk about something she didn’t ask.',
        },
        {
          q: 'You get a tricky question and need a few seconds to think. Which sentences show that you are really working on the question? Select all that apply.',
          kind: 'all',
          hint: 'Does the other person learn something about you or about their question?',
          options: [
            '“I hadn’t thought of that yet, one moment.”',
            '“What a sharp question you’re asking again.”',
            '“Let me find the example that fits your question.”',
            '“So good you’re asking that, really very good.”',
            '“So you’re asking if it can be done by summer?”',
          ],
          answers: [
            '“I hadn’t thought of that yet, one moment.”',
            '“Let me find the example that fits your question.”',
            '“So you’re asking if it can be done by summer?”',
          ],
          why: 'These three say what you are doing or what you have understood. So the other person knows an answer is coming. A compliment about the question sounds kind, but it is no use to them, and often they notice that you are stalling.',
        },
        {
          q: 'You’ve just explained your proposal. The manager says “Hm” and looks at her notes. Put your steps in order.',
          kind: 'order',
          hint: 'What do you do before you know why she is quiet?',
          items: [
            'You stay quiet for a few seconds',
            'You ask: “What are you doubtful about?”',
            'You wait for her answer',
            'You respond to that one point',
          ],
          why: 'First you give her room, because she may be doing the sums. Only if nothing comes do you ask. Then you wait again, so you don’t fill in an answer she never gave.',
        },
        {
          q: 'After your advice the client stays silent for five seconds. You feel turned down and want to water your advice down. You don’t know why he is silent. What is best now?',
          hint: 'What do you know about their view right now?',
          options: [
            'You say: “Of course we could make the advice smaller”',
            'You say: “What do you see as the main objection?”',
            'You calmly explain your advice again, at length',
            'You say nothing and wrap up the meeting quickly',
          ],
          answer: 'You say: “What do you see as the main objection?”',
          why: 'You don’t know yet whether they mean no. One open question finds out. Explaining again sounds careful, but it answers an objection nobody named. Making it smaller gives something away for no reason.',
        },
      ],
      practice: [
        {
          q: 'A six-year-old asks at the table: “Why is the sky blue?” You half know. Which sentence buys time honestly?',
          hint: 'Which sentence tells what you are about to do?',
          options: [
            '“Good question! Lots of people ask that.”',
            '“Let me think. How do I explain that?”',
            '“I’ll answer that question another day.”',
            '“Because the sea is blue, I think.”',
          ],
          answer: '“Let me think. How do I explain that?”',
          why: 'The child hears that you are working on it. “Because the sea is blue” is a guess, and a wrong one. A compliment is kind, but brings the answer no closer.',
        },
      ],
      situation: {
        scene: 'You’re with the planner at the brewery. She asks: “Why do the empty crates arrive so late on Mondays?” You don’t know the exact cause. You do know the lorry leaves later than it used to.',
        ask: 'What do you say, from your first sentence to your answer?',
        model: '“Why the crates arrive so late. Let me think. The lorry leaves later than it used to, that much I know. Whether that is the only reason, I’ll find out.”',
        rubric: [
          'You start with the core of the question or a holding sentence',
          'You give no compliment about the question',
          'You say what you know and what you will find out',
        ],
      },
      sayIt: 'Make up your own holding sentence. Say it three times, the last time after two beats of silence.',
      terms: [
        { term: 'holding sentence', def: 'A short, honest sentence that says what you are doing, so you gain a few seconds.' },
        { term: 'handing the question back', def: 'Saying the core of the question in your own words, to check it and win time.' },
      ],
    },
    {
      id: 'speak.pressure.hanger',
      gist: 'Within a few seconds, pick a peg from one word in the question, and drop it halfway if it doesn’t fit.',
      title: 'A peg in five seconds',
      pre: [
        {
          q: 'Someone asks out of the blue: “How did that trial with the new planning go?” You have five seconds. You want a short answer that is easy to follow. What do you do?',
          hint: 'Which answer tells you what to say after your first sentence?',
          options: [
            'You say what you still know, just as it comes to mind',
            'You tell how it was, how it is now and what comes next',
            'You ask if you can tell them about the trial tomorrow',
            'You first say that it is quite a complicated story',
          ],
          answer: 'You tell how it was, how it is now and what comes next',
          why: 'With three fixed steps you know after each sentence what comes next, and the other person can follow you. Saying what comes to mind gives a muddled story. And if you say it’s complicated or has to wait until tomorrow, they still know nothing.',
        },
      ],
      parts: [
        {
          id: 'word',
          title: 'One word picks your peg',
          model: { id: 'speak.pressure.hanger.word', after: 0 },
          teach: [
            'A peg is a fixed order to hang your words on. You know a few from Structures already. Under pressure you pick one from a single word in the question.\n\n“Why” asks for a reason: point, reason, example. “How did it go” or “since” asks for time: then, now, next. “What does it mean for us” asks for what, so what, now what. “Or” asks for two options side by side.',
          ],
          why: [
            'Then, now, next is listed as a technique in the magazine of the Toastmasters speaking clubs (Peggy Beach, 2020). What, so what, now what is recommended by Matt Abrahams of Stanford (2017).',
          ],
          ask: ['r0'],
        },
        {
          id: 'two',
          title: 'Two that nearly always work',
          model: { id: 'speak.pressure.hanger.two', after: 0 },
          teach: [
            'Remembering six pegs won’t work while your heart is thumping. Keep two ready that nearly always fit.\n\nThen, now, next: for anything that changes. “Last month the cardboard stood by the door, now it’s at the tables, next week we measure whether that helps.”\n\nTwo sides: for anything someone is unsure about. “On one hand it saves walking, on the other it takes space.” End with what you would do.',
          ],
          why: [
            'From practice: two pegs you know in your sleep work better than six you have to look up. You add the rest once these two come by themselves.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'leave',
          title: 'Doesn’t fit? Drop it',
          teach: [
            'Halfway you find there is no then and no next. Nobody knows which peg you chose, so you can simply let it go.\n\nThat is called switching: “Really there is just one thing that matters.” Then you say it. No explaining your story, no “let me start again”.\n\nIf you don’t know that either, end with a question: “Which part do you want to go into?”',
          ],
          why: [
            'Finish your shape anyway and you talk through empty boxes. The listener notices that sooner than a switch.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. On a trade podcast the host asks: “What has the digital checklist done since the summer?”\n\nYou start with then: “Everyone used to walk round with paper.” At now you know little, because you have no figures yet.',
            ask: 'What do you say instead of the rest of your three hooks?',
            reveal: '“Really there is one thing: since the summer you can see by afternoon who did what. Whether that saves errors, we’ll know after three months.”\n\nYou drop then, now, next, say what you do know and say honestly what you don’t. Nobody missed the peg.',
          },
          ask: ['r3'],
        },
        {
          id: 'round',
          title: 'Expert on something odd',
          teach: [
            'Now the Expert interview: five questions, twelve seconds each. You are the leading expert on something odd and may invent everything.\n\nWith each question, listen for the first word that says something: why, how, what. Pick your peg on it and hang something on straight away. Nonsense is fine, stumbling is not.',
          ],
          why: [
            'On a subject where there is nothing to know, you can’t lean on knowledge. What is left is the shape, and that is what you practise here.',
          ],
          drill: { id: 'expert', promptId: 'expert:x11' },
          ask: ['r4', 'c0'],
        },
        {
          id: 'again',
          title: 'The podcast',
          teach: [
            'Now something real. The question is on screen, and you have half a minute. Pick your peg while you read, say your first sentence and go. If a hook stays empty, switch.\n\nAt the end, say once more what you think.',
          ],
          why: [
            'On a podcast you can’t rewind while you’re talking. Half a minute with a fixed shape is enough.',
          ],
          voice: {
            kind: 'free',
            text: 'Trade podcast: “How is an improvement board like that doing after six months?” You saw: full at first, empty after two months, now the crew discusses one point a week.',
            seconds: 30,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'clearEnd', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What a host may say afterwards: “You had prepared that, hadn’t you?” And you know you hadn’t.',
      recall: [
        {
          q: 'The planner suddenly asks: “Why do you want to move those tables?” Which way of building your answer fits best?',
          lintOk: 'offtopic: the options are names of frames, the tables stand in the question',
          hint: 'What does she want to hear from you?',
          options: [
            'Then, now and next',
            'Point, reason and example',
            'Two options side by side',
            'Situation, task, action, result',
          ],
          answer: 'Point, reason and example',
          why: '“Why” asks for a reason, and an example shows that reason. Then, now, next suits how something changes. “Situation, task, action, result” is for something you have already done, and she didn’t ask that.',
        },
        {
          q: 'A colleague asks what you think: “I’m not sure: do we order now or wait until January?” Which answer is built best for a choice like this?',
          hint: 'What is side by side in the question?',
          options: [
            '“There’s a lot to say about it, so let’s sit down some time.”',
            '“We used to order late, now early, next time we’ll see.”',
            '“Ordering is needed, as stock is low, just look in the cupboard.”',
            '“Now saves waiting, January saves money. I’d order now.”',
          ],
          answer: '“Now saves waiting, January saves money. I’d order now.”',
          why: 'Two sides, then what you would do. The point about stock is a good reason, but it chooses before the other side has been heard. Then, now, next doesn’t suit a choice.',
        },
        {
          q: 'For an unexpected question you can build your answer in a set way. Which way fits which question?',
          kind: 'match',
          hint: 'In each question, look for the word that says what kind of answer is wanted.',
          pairs: [
            ['“How has the team changed since May?”', 'How it was, how it is now, what comes next'],
            ['“That notice just now, what do we do with it?”', 'What there is, what it means, what you do now'],
            ['“One big training or three small ones?”', 'What speaks for one and for the other, then your advice'],
          ],
          why: '“Since May” asks how something changed over time. “What do we do with it” asks what the notice means for them and what they have to do. And with “one or three” someone wants to choose, so you put both side by side and say what you would do.',
        },
        {
          q: 'Someone asks about the start time of the line. You answer in three steps: how it was, how it is now and what comes next. At the third step you find you have nothing to say. Which sentence helps you most?',
          hint: 'What does the other person actually want to know, and what do you still have?',
          options: [
            '“Really it comes down to one thing: the line now starts earlier.”',
            '“And next, well, next, that is of course the question of how.”',
            '“Sorry, I was getting lost there, let me start over again.”',
            '“And next there will be a plan, you’ll have it next week.”',
          ],
          answer: '“Really it comes down to one thing: the line now starts earlier.”',
          why: 'You finish with what you know for sure, and nobody notices that a third step should have come. Promise a plan that doesn’t exist, and you have to deliver it next week. And saying sorry draws attention to something nobody saw.',
        },
        {
          q: 'You are doing a speaking exercise: you are interviewed as an expert in the made-up field of ‘queueing’. The question is: “Which rule does everyone in your field follow?” You are practising to start talking at once. What do you do first?',
          hint: 'What do you need within two seconds to carry on?',
          options: [
            'You first look for a rule that really exists',
            'You explain that queueing is an unusual field',
            'You name a rule at once and add a reason',
            'You ask the interviewer what they mean',
          ],
          answer: 'You name a rule at once and add a reason',
          why: 'The field doesn’t exist, so there is no real rule either. Name one at once, with a reason, and you have started and the rest will follow. Asking what someone means is often smart in a real conversation, but here the question is clear.',
        },
        {
          q: 'A colleague asks: “What do we do about the broken scanner at dock two?” Put your answer in order.',
          kind: 'order',
          hint: 'What does he need first, before the consequences mean anything?',
          items: [
            '“The scanner at dock two has been out since this morning.”',
            '“So we don’t know which pallets have been loaded.”',
            '“Today the driver writes them down, IT arrives at two.”',
          ],
          why: 'First what there is, then what it means, then what happens now. Start with the fix and he doesn’t know which problem it solves. “I’ve been saying this for weeks” is not a fourth sentence.',
        },
      ],
      practice: [
        {
          q: 'At a birthday an uncle asks: “How was your holiday?” You want to answer in three steps: what happened then, how things are now and what comes next. Which sentence do you start with?',
          hint: 'Which sentence can have two more follow it?',
          options: [
            '“Well, where do I start, there was so much.”',
            '“First it rained for three days on end.”',
            '“A holiday like that is usually too short, eh?”',
            '“Nice of you to ask, a really nice question.”',
          ],
          answer: '“First it rained for three days on end.”',
          why: 'That sentence is “then”, and what came after and what you’ll do next year follow by themselves. The others give you no next step.',
        },
        {
          q: 'Someone asks out of the blue what you think of a plan. You give your point and your reason, and you want to finish with an example. Then you find you have none. What do you do?',
          hint: 'Who knows that an example was going to come?',
          options: [
            'You say your point once more and stop there',
            'You quickly make up an example that wasn’t there',
            'You say that you have lost the example',
            'You keep searching until the example turns up',
          ],
          answer: 'You say your point once more and stop there',
          why: 'The other person doesn’t know you wanted to give an example, so nothing is missing. This way you end on what you wanted to say. Make something up, and someone may ask more about it. Saying you’ve lost it, or searching on, turns something small into a problem.',
        },
      ],
      situation: {
        scene: 'A trade podcast about lean. The host suddenly asks you: “Has the daily start at your client got shorter since spring, and why?” You know it went from twenty to ten minutes, because they fill in the figures in advance. After the summer line 2 will do the same.',
        ask: 'Which peg do you choose, and how do you begin?',
        model: '“Yes. In spring it took twenty minutes. Now it’s ten, because the figures are already on the board. After the summer line 2 will do it that way too.”',
        rubric: [
          'You picked a peg from a word in the question',
          'Your first sentence is an answer straight away',
          'You add no facts you don’t have',
        ],
      },
      sayIt: 'Look around you and name an object. Say something about it in fifteen seconds with then, now and next.',
      terms: [
        { term: 'peg', def: 'A fixed order you hang your words on, such as then, now and next.' },
        { term: 'switching', def: 'Letting go of your peg halfway and saying what matters most.' },
      ],
    },
    {
      id: 'speak.pressure.impromptu',
      gist: 'First ask whether this is your moment; then say one person, one moment and one wish, and stop.',
      title: '“Say a few words too”',
      pre: [
        {
          q: 'At farewell drinks, the oldest friends of a departing colleague have already spoken. Someone calls out: “You say something too!” You have known him for three weeks. You want him to remember your words. What do you do?',
          hint: 'What did you see in those three weeks that nobody else saw?',
          options: [
            'You tell one thing he did in your first week, and add a wish',
            'You tell what colleagues have told you about his thirty years',
            'You pass the floor to someone who knows him much better',
            'You name three good qualities you saw in him in those weeks',
          ],
          answer: 'You tell one thing he did in your first week, and add a wish',
          why: 'One moment you saw yourself is easy to picture, and nobody else can tell it. A list of good qualities is soon forgotten. Passing the floor is kind when a close friend has not spoken yet, but they have all had their turn.',
        },
      ],
      parts: [
        {
          id: 'yours',
          title: 'Is this your moment?',
          model: { id: 'speak.pressure.impromptu.yours', after: 0 },
          teach: [
            'Someone calls your name. One quick question: do I have something true to say here?\n\nWere you there, or do you know something nobody else saw? Then yes. Is someone far closer to him standing by and hasn’t spoken? Then pass it on: “Marleen has known him longer, she goes first.” You don’t have to refuse.\n\nIf it doesn’t fit because you know nothing about it, just say: “Cheers to Wim.”',
          ],
          why: [
            'A speech anyone could have given takes attention away from the person it is about. So passing it on is sometimes the kindest thing.',
          ],
          ask: ['r0'],
        },
        {
          id: 'person',
          title: 'One person, one moment',
          teach: [
            'Talk about one person, and take one moment you saw yourself. Not his career, not “always so helpful”.\n\n“In my first week Wim didn’t point, he let me look. Only then did he say what he saw.”\n\nThat is a moment: someone does something, somewhere, on a day. Choose something he won’t be embarrassed by. A joke about his worst day belongs at the bar, not in a toast.',
          ],
          why: [
            'You can picture a small event. A list of good qualities is forgotten at once, even by the person himself.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wish',
          title: 'One wish',
          model: { id: 'speak.pressure.impromptu.wish', after: 0 },
          teach: [
            'End with one wish that fits the moment. Not three, not “all the very best”.\n\n“Wim, I wish your grandson a teacher like that in the shed.” Or simpler: “I hope they let you look first in your new job too.”\n\nA wish looks ahead and is the last sentence. Then you raise your glass or step back. No “well, that’s all I wanted to say”.',
          ],
          why: [
            'A wish lets people hear that your speech is over. The room then knows when to clap or drink.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Ria from reception at a client is retiring. Someone calls out: “Say something too!” Once you saw her walk a lost driver to the right dock herself, through the rain.',
            ask: 'What do you say, in three sentences?',
            reveal: '“In October Ria walked a lost driver all the way to dock three in the rain. She came back soaked herself. Ria, I wish you someone who walks with you like that now.”\n\nOne person, one moment, one wish, and done. Nobody heard her years of service.',
          },
          ask: ['r2'],
        },
        {
          id: 'stop',
          title: 'Stop while they listen',
          teach: [
            'Your speech should be short: under a minute is plenty. After your wish you stop, even if a second story comes to mind. Keep that one for the table.\n\nIf people put their glasses down or look around, you have gone on too long. Go straight to your wish.\n\nStop on your wish and it sounds as if you had planned it that way.',
          ],
          why: [
            'From practice: nobody complains a toast was too short. A second story often makes the first one smaller.',
          ],
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Out loud, no preparation',
          teach: [
            'Now the real thing. The situation is on screen. Choose while you read: which moment will you take, and what do you wish him? Then start straight away, without writing anything down.\n\nThe clock allows a minute, but you’ll be done sooner. That is fine.',
          ],
          why: [
            'In real life you get no more than a few seconds. By doing it at once you find you already have enough.',
          ],
          voice: {
            kind: 'free',
            text: 'Farewell drinks at the brewery. Shift leader Harm is leaving. You knew him for three weeks. On your second day he spent his break walking you past all the tanks. “Say a few words too!”',
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['clearEnd', 'thenQuiet', 'calmPace'],
            compare: 'none',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What someone may say after a toast: “I didn’t know that about the rain. Nice that you remembered it.”',
      recall: [
        {
          q: 'At drinks a fitter is saying goodbye. Someone points at you: “Will you say something?” You never worked with him. His shift leader is next to you. The fitter should hear something that really fits him. What do you say?',
          lintOk: 'absolute: spoken praise, the exaggeration is what people say at drinks',
          hint: 'Who has something to tell here?',
          options: [
            '“For years he was there for everyone who works here.”',
            '“I don’t know him that well, but I’ll do my best.”',
            '“You’re his shift leader, you know him. Will you start?”',
            '“I hear he was a really nice colleague. Cheers!”',
          ],
          answer: '“You’re his shift leader, you know him. Will you start?”',
          why: 'The shift leader has the moments you lack, and he is right there. That the fitter was there for everyone, you never saw. And “a nice colleague” is something you can say of anyone, so it is not really about him. Doing your best is kind, but you have nothing to tell.',
        },
        {
          q: 'Your colleague Wim is leaving and you say something about him. You want to tell about a moment you had with him yourself. Which sentences do that? Select all that apply.',
          lintOk: 'absolute and offtopic: a quality is what people say at a farewell, and the lesson is that it is no moment',
          kind: 'all',
          hint: 'Can you picture it: who, where, what did he do?',
          options: [
            '“Wim always stays calm, whatever happens.”',
            '“Last Tuesday Wim stayed at the machine until I got it.”',
            '“Wim has built up a lot of knowledge over the years.”',
            '“On Friday Wim let me start the oven up myself.”',
            '“Wim is someone you can build on.”',
          ],
          answers: [
            '“Last Tuesday Wim stayed at the machine until I got it.”',
            '“On Friday Wim let me start the oven up myself.”',
          ],
          why: 'These two are about one day and something Wim did then. The others can picture that. The other three say what he is like: that sounds kind, but you can say it about almost anyone.',
        },
        {
          q: 'You give a short toast to someone, three sentences long, and then raise your glass. Put these in the right order.',
          kind: 'order',
          hint: 'What must people know before the moment makes sense, and what closes it?',
          items: [
            'Who you are talking about',
            'What you saw him do',
            'What you wish him',
            'Glass up and stop',
          ],
          why: 'First who, then the moment, then the wish. After the wish you raise your glass: then everyone knows it is over.',
        },
        {
          q: 'You are halfway through your toast. Two people look at their phones, and a second story comes to mind. You want it to end well. What do you do?',
          hint: 'Which sentence can still come before they are gone?',
          options: [
            'You tell the second story, because it is even better',
            'You talk louder so they look up again',
            'You say you’re nearly done and carry on',
            'You go straight to your wish and raise your glass',
          ],
          answer: 'You go straight to your wish and raise your glass',
          why: 'They are drifting, so the wish now, not later. Talking louder holds nobody. “Nearly done” promises an end you don’t give.',
        },
        {
          q: 'At a leaving do you close your speech with: “I wish you a boss who listens as well as you do.” It goes quiet, and people look at you. What do you do?',
          hint: 'Which sentence do you want them to remember?',
          options: [
            'You add: “Well, I just wanted to say that.”',
            'You raise your glass and say nothing more',
            'You give one more example of how well he listens',
            'You ask who else would like to say something',
          ],
          answer: 'You raise your glass and say nothing more',
          why: 'What you say last is what stays, and this was a fine wish. The silence means that it lands. If you fill it, you end on something smaller: a little sentence about yourself, or an example that really belonged before the wish.',
        },
      ],
      practice: [
        {
          q: 'At a wedding someone asks you to say something about the groom. You want to start with one thing you saw happen yourself. Which first sentence does that?',
          hint: 'Where is he, and what is he doing?',
          options: [
            '“The groom is the most loyal friend I know.”',
            '“I have known him since secondary school.”',
            '“In the rain he pushed my car for a kilometre.”',
            '“I’m not much of a speaker, so this is short.”',
          ],
          answer: '“In the rain he pushed my car for a kilometre.”',
          why: 'You can see him pushing. The other three tell of his character, of how long you have been friends, or of you.',
        },
      ],
      situation: {
        scene: 'Team party at the end of the season. Someone calls out: “Say something about our coach too!” Once after a lost match you saw her clear up all the balls alone, while everyone else had gone.',
        ask: 'What do you say, in three sentences?',
        model: '“After that lost match in October our coach was still picking up balls on her own. We had already gone. I wish you a season where someone always stays to help.”',
        rubric: [
          'One person and one moment you saw yourself',
          'One wish as your last sentence',
          'No excuse beforehand and nothing after',
        ],
      },
      sayIt: 'Think of a colleague. In twenty seconds, say one moment you saw them in, and one wish.',
      terms: [
        { term: 'one moment', def: 'A small event you saw yourself: who did what, and where.' },
        { term: 'wish', def: 'The last sentence of your speech: what you wish them, looking ahead.' },
      ],
    },
  ],
};
