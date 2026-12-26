// speak.words (EN), topic short: Short and clear. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.words.core',
      gist: 'A core sentence says what is going on and what it means for the listener, not just what it is about.',
      title: 'Your core sentence',
      pre: [
        {
          q: 'A colleague asks in passing: “So, yesterday’s audit?” What do you think helps him most?',
          options: [
            'The outcome, and what it changes for him',
            'A rundown of the topics the audit looked at',
            'How the audit went, from start to finish',
            'A promise that you will email him the point later',
          ],
          answer: 'The outcome, and what it changes for him',
          why: 'With the outcome and what follows from it, he can act. The topics and the course of the day are background he can still ask for.',
          hint: 'He is walking past and has half a minute. What should he be able to do afterwards?',
        },
      ],
      parts: [
        {
          id: 'message',
          title: 'Topic or message',
          teach: [
            '“The changeover time” is a topic. “The changeover time has halved” is a message: it says something about that topic that can be true or false.\n\nIf you only name the topic, your listener has to guess whether good or bad news is coming. A quick test: could someone reply “oh, so...”? Then you have a message.',
          ],
          why: [
            'A listener can respond to a statement: ask on, object or act. A bare topic gives him nothing to respond to yet.',
          ],
          ask: ['r1'],
        },
        {
          id: 'meaning',
          title: 'What it means for them',
          teach: [
            'After your point, say what it means for this listener: “The changeover time has halved, so you can fit in an extra order on Friday.”\n\nShort is not the goal in itself: three words without a consequence help nobody. You may know “conclusion first” from Projects, in the lesson “Communicating with stakeholders”. Here you practise saying it aloud.',
          ],
          why: [
            'The same result matters differently to a planner and an operator, so without the consequence each has to work out whether it concerns them.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'example',
          title: 'Example: at the coffee machine',
          example: {
            kind: 'worked',
            text: 'A colleague asks: “How’s the pilot going?” Youssef is about to start with: “Well, we’ve been at it for two weeks and first we measured...” He stops and picks his point. What is true? Changeovers are faster. What does she notice? Her department waits less for parts. He says: “Changeovers are quicker, so your team waits less for parts.” Then he stops talking. She asks how much less, and he has that figure ready.',
          },
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Say your core sentence',
          teach: [
            'Think of something you are working on this week. Imagine a colleague asks: “Where are you with that?”\n\nSay only your core sentence aloud: the point, and what it means for her. Then stop. You have 15 seconds. Record it a second time and try to make it shorter without losing the consequence. Listen back.',
          ],
          why: [
            'A sentence you only form in your head always seems finished. Saying it aloud shows you the warm-up in front of it, or the missing consequence.',
          ],
          voice: {
            kind: 'free',
            seconds: 15,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'thenQuiet'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'Something you often hear from a manager: “Give me the point first. If I want more, I’ll ask.”',
      recall: [
        {
          q: 'Operators now write on a new board which machine is playing up. The team leader, who has to get that fixed, asks you how the trial with the board is going. What is the best opening sentence?',
          kind: 'best',
          options: [
            'About the board: it has been up for a week or two now',
            'The board works: faults now reach you the same day',
            'There is a lot to say, so I will start with the set-up',
            'The board works well and most people seem happy with it',
          ],
          answer: 'The board works: faults now reach you the same day',
          close: 'The board works well and most people seem happy with it',
          why: 'He hears at once that it works and what he will notice: he knows about faults sooner. “Works well” and “people are happy” don’t say what changes for him. That answer would be better if he had only asked about the mood.',
          hint: 'For each sentence, check what the team leader can do with it tomorrow.',
        },
        {
          q: 'In the weekly meeting people briefly name their point. After one sentence you want to know what is going on. Which sentences are a message, and not just a topic? Select all that apply.',
          kind: 'all',
          options: [
            'The changeover times around the maintenance stop',
            'The stop will not fit into one weekend, so an order moves',
            'Something about the complaints of the past weeks',
            'The complaints come mostly from one department',
            'Progress of the pilot in the packing department',
          ],
          answers: [
            'The stop will not fit into one weekend, so an order moves',
            'The complaints come mostly from one department',
          ],
          why: '“Will not fit into one weekend” and “mostly from one department” can be true or false, and you can act on them. The other three only say what it is about. The listener still doesn’t know what you want to say about it.',
          hint: 'Try saying “oh, so...” after each one. Does it work?',
        },
        {
          q: 'You walk over to the team lead of the packing department. You have one sentence: “The delivery is a week late, …” How do you finish it, so that it is of use to him?',
          options: [
            'because the delivery got held up at the supplier',
            'and I have already phoned purchasing about it three times',
            'according to the plan a colleague sent round this morning',
            'so next week there will be no boxes for your people to fill',
          ],
          answer: 'so next week there will be no boxes for your people to fill',
          why: 'The consequence tells him what changes in his work. The cause is useful if he asks, but it does not tell him what to arrange.',
          hint: 'Think about his Monday morning, not your Friday afternoon.',
        },
        {
          q: 'Someone suddenly asks how your project is going. You want to answer with one good sentence. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Pick what is going on in your project now',
            'Work out what the other person will notice',
            'Say the point and its effect in one sentence',
            'Stop talking and wait for a question',
          ],
          why: 'First you pick your point, then you work out what the other person will notice. Together that makes one sentence. Then you stop, so they can ask what they still want to know.',
          hint: 'What needs to be in your head before you open your mouth?',
        },
        {
          q: 'A buyer asks where things stand with the stock list. Your first take: “The list is right again, so you can order on Monday.” Your second: “The list is right again.” What is the best choice?',
          kind: 'best',
          options: [
            'The second, because the point is there and she can ask the rest',
            'The second, because the fewer words, the better she listens',
            'The first, because it tells her what she can now do with it',
            'The first, because a longer sentence sounds less abrupt',
          ],
          answer: 'The first, because it tells her what she can now do with it',
          close: 'The second, because the point is there and she can ask the rest',
          why: 'The consequence costs a few words and saves her working it out. The second take is enough if she just wants to know whether the list is right. Shorter is not a goal in itself.',
          hint: 'Put the two takes side by side. What has gone?',
        },
      ],
      practice: [
        {
          q: 'You report on three topics in the weekly meeting. Which sentence goes with which topic?',
          kind: 'match',
          pairs: [
            ['Scrap at the press', 'The first parts after a changeover are often bad, so check those separately'],
            ['Night shift training', 'Two people cannot start the machine yet, so put someone extra on'],
            ['New software', 'The link is not working yet, so you will get orders on paper too'],
          ],
          why: 'A topic alone leaves the listener guessing. Each sentence here says what is going on and, after “so”, what he should do about it: check the parts, plan in someone extra or watch the paper orders.',
          hint: 'For each sentence, first read just the part before the comma.',
        },
      ],
      situation: {
        scene: 'In the corridor the production manager asks: “So, that new way of working on line 3?” Your measurements show start-up is quicker, but only the day shift has been measured.',
        ask: 'What is your one sentence?',
        model: '“Start-up is quicker on days, so you can count on it there; I still have to measure nights.”',
        rubric: [
          'Your point comes first',
          'You say what the manager can do with it',
          'You do not make the result bigger than what you measured',
        ],
      },
      sayIt: 'In one sentence, say where your main job this week stands and what it means for a colleague. Then stop.',
      terms: [
        {
          term: 'core sentence',
          def: 'One sentence with your point and what it means for the listener.',
        },
        {
          term: 'message',
          def: 'What you claim about a topic: something that can be true or false.',
        },
      ],
    },
    {
      id: 'speak.words.trim',
      gist: 'A short update is your core sentence, three points at most, then stop; warm-up, repetition and history come out.',
      title: 'Cut it in half',
      pre: [
        {
          q: 'Your stand-up update takes two minutes and you get one. What do you think you can cut first?',
          options: [
            'What goes wrong today if nobody acts',
            'The question you have for the others',
            'How you got your figures together last week',
            'The result, the point the team is waiting for',
          ],
          answer: 'How you got your figures together last week',
          why: 'How you got the figures is history. The team needs the risk, the question and the result today.',
          hint: 'Which part can wait until someone asks?',
        },
      ],
      parts: [
        {
          id: 'shape',
          title: 'Core sentence, three points, stop',
          teach: [
            'An update is your core sentence, then at most three points that support it or affect someone today, and then you stop.\n\nThree is a rule of thumb from practice, not science. The gain is in choosing: if you have five points and must drop two, you decide what counts instead of leaving that to your listener.',
          ],
          why: [
            'In speech nobody can scroll back. When everything sounds equally heavy, your listener keeps whatever happened to stick.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cut',
          title: 'Warm-up, repeats, back story',
          teach: [
            'Three things can almost always go. The warm-up: “Yeah, so, just about yesterday...” The repeat: the same thing again in other words. The back story: everything you did before you found something.\n\nBut shorter is not automatically better; we found no good study that shows it is. A reason the other person needs in order to believe you or decide stays in.',
          ],
          why: [
            'These three mostly serve the speaker: they buy thinking time or show effort, while the listener learns nothing new from them.',
          ],
          ask: ['r1'],
        },
        {
          id: 'example',
          title: 'Example: the Monday update',
          example: {
            kind: 'worked',
            text: 'Last week Mila said: “Just quickly, so on Friday I sat down with the operators, which didn’t work at first...” and talked for two minutes. This time she chooses first and says: “The tool trolley works at station 2, so station 4 can have one too. People at 2 spend less time searching. For 4 we are still one wrench short. Who can sort that today?” One core sentence, three points, silence. She keeps the Friday story for anyone who asks where this comes from.',
          },
          ask: ['r2'],
        },
        {
          id: 'minute',
          title: 'One minute on one topic',
          teach: [
            'Your turn. The topic is “A small improvement that made a big difference”. Pick one you have really seen and talk for a minute, as if it were your turn at the stand-up.\n\nStart with your core sentence, give at most three points and stop when you are done, even with time left.',
          ],
          why: [
            'Choosing while the clock runs differs from choosing on paper, and only speaking aloud shows you where you start to ramble.',
          ],
          drill: { id: 'minute', promptId: 'topic:t35' },
          ask: ['r4'],
        },
        {
          id: 'half',
          title: 'Now in half',
          teach: [
            'Tell the same thing again, now in 30 seconds.\n\nDo not talk faster. Take something out: first the warm-up, the repeats and the back story. Still too long? Drop your weakest point. Record it, listen back and ask yourself whether anything the other person needed is gone.',
          ],
          why: [
            'Talking faster delivers the same amount in less time, which makes your listener work harder rather than less.',
          ],
          voice: {
            kind: 'free',
            seconds: 30,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'thenQuiet'],
            compare: 'previous',
          },
          ask: ['r3', 'r5'],
        },
      ],
      said: 'What colleagues say after a tight update: “Now I know what you want from me.”',
      recall: [
        {
          q: 'At the packing stand-up you have said: “The new labels are staying on at line 1.” You have time for one more sentence. You want your colleagues to do something with it today. Which sentence is the best?',
          kind: 'best',
          options: [
            '“The supplier had to come out three times for it.”',
            '“This week 1,200 boxes were labelled correctly.”',
            '“The old labels mostly came off in the cold.”',
            '“Line 2 gets them tomorrow, so use up the old roll.”',
          ],
          answer: '“Line 2 gets them tomorrow, so use up the old roll.”',
          close: '“This week 1,200 boxes were labelled correctly.”',
          why: 'Line 2 has to do something about it today. The number of boxes supports your core sentence and would win if someone doubted that the labels stay on. The other two are back story.',
          hint: 'After each point, what does someone in the circle do differently?',
        },
        {
          q: 'You want to shorten your stand-up update and hear these sentences in your recording. What kind of sentence is each one?',
          kind: 'match',
          pairs: [
            ['“Yeah, um, I just wanted to say something about...”', 'Warm-up'],
            ['“So again, what it comes down to is...”', 'Repeat'],
            ['“First I went through three systems...”', 'Back story'],
            ['“I need a mechanic before noon.”', 'A point that stays'],
          ],
          why: 'The first three tell the listener nothing new. The request for a mechanic asks something of someone today.',
          hint: 'For each one, check whether the listener learns or can do something.',
        },
        {
          q: 'The planner doubts that changeovers are shorter and has to change his schedule on the strength of it. What do you do with your measurements?',
          options: [
            'Say briefly how many changeovers you timed and what came out',
            'Leave them out, because a short update sounds more convincing',
            'Read out the full list of readings, leaving him no questions',
            'Email them later and for now say the changeovers are shorter',
          ],
          answer: 'Say briefly how many changeovers you timed and what came out',
          why: 'He has to decide on it, so the reason to believe you belongs in. Every single reading is more than he needs; just repeating that they are shorter does not remove his doubt.',
          hint: 'What will he have to justify himself afterwards?',
        },
        {
          q: 'Your update takes a minute now, but tomorrow you get just half of that. You are preparing. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Cut the words that tell the listener nothing new',
            'Is it still too much? Drop your weakest point',
            'Record what is left after all the cutting',
            'Listen back for anything the listener now misses',
          ],
          why: 'First goes what costs the listener nothing, and only then content. You hear whether you cut too much in the recording. Cutting takes time. More than 350 years ago Blaise Pascal wrote that he had only made a letter so long because he had no time to make it shorter. So cut before the stand-up, not during it.',
          hint: 'Which step has to wait until another is finished?',
        },
        {
          q: 'You have a minute for your update at the stand-up. After forty seconds you have given your main message and three points. What do you do?',
          options: [
            'Stop there, and leave the others some room to ask',
            'Add a fourth point that has just occurred to you',
            'Sum up your three points again to use the time',
            'Go back and tell how you came by your three points',
          ],
          answer: 'Stop there, and leave the others some room to ask',
          why: 'The time is a limit, not something to fill. Anything you add now is a repeat, back story or a point you did not choose.',
          hint: 'Who gains from the twenty seconds that are left?',
        },
        {
          q: 'At the stand-up you had a minute for your update, and from tomorrow you get half a minute. What do you do to shorten it well? Select all that apply.',
          kind: 'all',
          options: [
            'You open straight with your point',
            'You talk at a faster pace than before',
            'You leave out your weakest point',
            'You tell how you found it out when someone asks',
            'You drop your request for help as well',
          ],
          answers: [
            'You open straight with your point',
            'You leave out your weakest point',
            'You tell how you found it out when someone asks',
          ],
          why: 'You shorten by choosing: warm-up, detective work and weakest point go. Speaking faster leaves the amount as it was, and without your request you do not get what you need.',
          hint: 'For each choice, ask: is there less material, or just less time?',
        },
      ],
      situation: {
        scene: 'At the morning stand-up you have thirty seconds. Yesterday you spent hours finding out why the label printer keeps jamming: a new type of roll. There are enough old rolls for one more day.',
        ask: 'What do you say?',
        model: '“The label printer jams on the new rolls, and we have old ones for just one more day. So we need more of the old type today. Who will sort that out with purchasing with me?”',
        rubric: [
          'Your first sentence says what is going on and what it means',
          'Yesterday’s search stays out',
          'You end with what has to happen today',
        ],
      },
      sayIt: 'Give a half-minute update on yesterday’s work: what came out of it, three points at most, then stop.',
      terms: [
        { term: 'warm-up', def: 'Words before your point that tell nothing yet.' },
        {
          term: 'back story',
          def: 'What you did before you knew something; often only needed if someone asks.',
        },
      ],
    },
    {
      id: 'speak.words.leaveout',
      gist: 'Choose what to drop for each listener, but always keep danger, the decision you need and doubt about your own figures.',
      title: 'What do you leave out?',
      pre: [
        {
          q: 'A batch of boxes tears during packing. You tell the buyer, who can take it up with the supplier, and the operator, who fills the boxes. What differs between your two accounts?',
          options: [
            'Nothing: give both the full story, so neither person misses out',
            'Which facts you pick, because each has to act on it differently',
            'What happened, so that it sounds right to both of them',
            'Just the length, since the operator has less time',
          ],
          answer: 'Which facts you pick, because each has to act on it differently',
          why: 'There is one truth, but not each fact is useful to both. The buyer wants to know which delivery the boxes came from, the operator which boxes to put aside.',
          hint: 'Think about what each of them does after you have finished.',
        },
      ],
      parts: [
        {
          id: 'listener',
          title: 'Choose per listener',
          teach: [
            'Ask what this listener has to do or decide after hearing you. Whatever does not help with that can go.\n\nIf your proposal affects them personally, give your strongest reasons and leave the weak ones out. Petty and Cacioppo (1984) had students read a case for an extra exam. Those who would have to sit it looked at how good the arguments were. For the others, the number of arguments counted most. That was on paper, not in conversation.',
            'Also translate trade terms for people who do not use them. Projects covers how, in the lesson “Translating jargon back”.',
          ],
          why: [
            'Time and attention go to what the other person must do with your account, so material outside that pushes out what they do need.',
            'A word your listener does not know costs them the rest of your sentence, because they stay stuck on what it meant.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'keep',
          title: 'Three things stay in',
          teach: [
            'However short you are, three things stay. Danger: if someone can get hurt, say so as its own sentence, at once, and tell the supervisor on the floor.\n\nThe ask stays too: what you need from the other person. So does the caveat on your figures: “That is from six readings.” This list of three comes from practice, not from research.',
          ],
          why: [
            'If you drop one of these, the other person finds out after acting. With danger, someone may be hurt by then.',
          ],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Example: two versions',
          example: {
            kind: 'faded',
            text: 'Femke has run a trial: changeovers on the filling machine drop from 40 to 28 minutes. She timed four of them, all on the day shift. During two, the guard was open while the machine was still running. In an hour she sees the plant manager, tonight the night shift. The plant manager wants to know whether to roll it out to the other lines.',
            ask: 'What does she tell the plant manager, what the night shift, and what both?',
            reveal: 'First and on its own, and straight away to the shift leader: the guard was open with the machine running. The plant manager: 28 minutes instead of 40, but on four day-shift timings, two of them with the guard open. So that figure is not solid yet. Her request: may she time it again first, nights included? The night shift: what changes at their next changeover, that the guard stays shut until the machine has stopped, and that nobody has timed them yet. Neither hears how she worked it all out.',
          },
          ask: ['r3'],
        },
        {
          id: 'real',
          title: 'Three observations for the plant manager',
          teach: [
            'Picture a gemba walk you know. At the end the plant manager asks for your three main observations.\n\nChoose them by what he can do with them: decide, speak to someone or have something looked into. If you saw something that could hurt someone, it comes first and on its own. Say how sure you are.',
          ],
          why: [
            'What struck you most is not necessarily something the plant manager can use. So choose first by what he can do.',
          ],
          drill: { id: 'real', promptId: 'work:w36' },
          ask: ['r4'],
        },
        {
          id: 'shift',
          title: 'Now for the shift',
          teach: [
            'Take the same walk. Now tell it to the shift that works there tonight, in 45 seconds.\n\nChoose again: what will they notice, what do they need to do, what must they know to stay safe. Whatever matters only to the plant manager goes. Use plain words, and no “sort of” or “a bit” on things you are sure of.',
          ],
          why: [
            'The shift has to do something else with the same observations than the plant manager. So you choose again; trimming is not enough.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'noShrink'],
            compare: 'previous',
          },
          ask: ['r5'],
        },
      ],
      said: 'What operators say about a good briefing: “She told us exactly what changes for us.”',
      recall: [
        {
          q: 'You have two minutes with the buyer about a run of faulty boxes. He must decide whether to take it up with the supplier. What is the best content?',
          kind: 'best',
          options: [
            'How the crew now sorts the boxes by hand, and how they feel about it',
            'The steps behind your figures, so that he can check them himself',
            'How many boxes were faulty, from which delivery, and what you need from him',
            'That the boxes are bad and that he needs to phone the supplier, full stop',
          ],
          answer: 'How many boxes were faulty, from which delivery, and what you need from him',
          close: 'The steps behind your figures, so that he can check them himself',
          why: 'He is deciding about the supplier: the count, the delivery and your request give him that. The steps behind your figures are right if he doubts the count; here they eat up your two minutes. “Bad” alone gives him nothing to take to the supplier.',
          hint: 'What does he have in hand when he picks up the phone?',
        },
        {
          q: 'An experienced engineer who will have to work with the machine himself doubts your proposal. You have six reasons, two strong and four weak. What do you give him?',
          options: [
            'The six of them, since more arguments carry more weight with a doubter',
            'The two strong ones, because he will look at their quality',
            'The four weak ones first, so the strong ones land at the end',
            'Your proposal once more without reasons, so you are not pushing',
          ],
          answer: 'The two strong ones, because he will look at their quality',
          why: 'He will have to work with the machine, so he looks at your reasons critically. A weak one is easy for him to knock down, and then the conversation is about that. A long list helps more with someone the subject hardly affects.',
          hint: 'How much is at stake for this man?',
        },
        {
          q: 'You are keeping your report to the team leader as short as you can. What stays in regardless? Select all that apply.',
          kind: 'all',
          options: [
            'That someone can get hurt: a safety guard is switched off',
            'How long you searched before you had your figures',
            'That you need a choice from him today',
            'That your figure rests on a single shift',
            'Which colleagues helped you with the readings',
          ],
          answers: [
            'That someone can get hurt: a safety guard is switched off',
            'That you need a choice from him today',
            'That your figure rests on a single shift',
          ],
          why: 'Danger, the decision you need and your doubt about the figure always belong. Your search and your helpers can wait.',
          hint: 'What would the team leader blame you for if it had been missing?',
        },
        {
          q: 'Since today, packs on one line have been getting the wrong labels. You tell three people. What do you start with for each of them?',
          kind: 'match',
          pairs: [
            ['The operator on the line', 'Which roll of labels to check before you start'],
            ['The quality manager', 'How many mislabelled packs may have left the building'],
            ['The planner', 'How many hours the line will be down today'],
          ],
          why: 'Each first hears what they need for their next step. The operator has to pick the right roll, the quality manager has to stop the wrong packs, and the planner has to make up for the lost hours.',
          hint: 'For each person, ask what they will do first.',
        },
        {
          q: 'On the walk you saw three things: a messy bench, a lot of stock between two machines and a loose cable across a walkway. You are briefing the plant manager. What is the best order?',
          options: [
            'The three in the order of your route, so that he can retrace it',
            'The stock first, because it costs the most money',
            'The messy bench first, since that is what you know most about',
            'The cable first and by itself, then the other two with what you know',
          ],
          answer: 'The cable first and by itself, then the other two with what you know',
          why: 'Someone can get hurt on a cable across a walkway, so it goes first and alone, and the floor supervisor hears of it at once. The route helps him walk, not decide.',
          hint: 'Suppose he is called away after your first sentence.',
        },
        {
          q: 'You have told a team lead about a problem. Soon you will tell a buyer. You practise that first with a recording on your phone. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Ask yourself what the buyer has to do',
            'Pick the facts he needs for that',
            'Record those facts, in words he knows',
            'Listen back: did you leave out a danger or a doubt?',
          ],
          why: 'What the buyer has to do decides which facts you pick. Only when you have recorded them can you listen back for anything important that is missing.',
          hint: 'Which step needs the outcome of another step?',
        },
      ],
      situation: {
        scene: 'Your study shows a new work sequence saves seven minutes per order, measured over one afternoon. The department manager has five minutes and must decide whether the trial continues.',
        ask: 'What do you say in the first thirty seconds?',
        model: '“The new sequence saves seven minutes an order, though that comes from a single afternoon. Can the trial run two more weeks, evenings included?”',
        rubric: [
          'Your point comes first',
          'You say how solid your figure is',
          'You ask for a clear decision',
        ],
      },
      sayIt: 'Report one result from this week twice, in twenty seconds each: to whoever decides on it and to whoever works with it.',
      terms: [
        {
          term: 'the ask',
          def: 'What you need from the other person: a choice, permission or an action.',
        },
        {
          term: 'caveat on figures',
          def: 'One sentence saying how solid your number is, such as how many readings it rests on.',
        },
      ],
    },
    {
      id: 'speak.words.nuance',
      gist: 'You can be brief about something painful and still honest if you say what you leave out, why, and when they will hear it.',
      title: 'Brief about something difficult',
      pre: [
        {
          q: 'A manager asks whether the change you brought in has succeeded. You know that it partly has and partly has not. Which answer can do you the most harm later?',
          options: [
            'An answer that opens with a caveat and so sounds vague',
            'Saying that you do not yet have a good picture',
            'A true answer that names just the good half',
            'Asking whether you may explain the rest after the meeting',
          ],
          answer: 'A true answer that names just the good half',
          why: 'Naming just the good half leaves a false impression. When the rest comes out, it looks like you hid it.',
          hint: 'What picture does the manager walk away with, and is it right?',
        },
      ],
      parts: [
        {
          id: 'mislead',
          title: 'True and still misleading',
          teach: [
            'Being brief about something painful carries a risk: you can say something true and still leave the wrong picture. “Lead time is down” is correct, and your listener hears: it worked.\n\nRogers and colleagues (2017) studied this in negotiations. The people misled found it unethical, especially after a direct question, and the speaker risked a worse reputation. It has not been tested for updates at work; we expect the same there.',
          ],
          why: [
            'You check whether your words are true; the other person goes by the picture they were left with. So you can feel honest while they feel misled.',
          ],
          ask: ['r0'],
        },
        {
          id: 'name',
          title: 'Name what you leave out',
          teach: [
            'You do not have to tell everything to be honest. In three short pieces, say what you are not going into now, why not, and when they will hear it.\n\n“There is an issue on the evening shift. I want to go through it with them first. You’ll have it on Thursday.” What someone told you in confidence you do not pass on without asking them.',
          ],
          why: [
            'Someone who knows more is coming, and when, will not decide on half a picture and has no later reason to suspect you hid something.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'cold',
          title: 'When brief sounds cold',
          teach: [
            'A short sentence can steady people, but it can also sound distant or evasive. Watch out when it concerns someone’s own work or job, when the news is bad, or when someone asks the same question again.\n\nThen add one sentence that shows you see what it means for them, or ask whether they want more now. This comes from practice, not from a tested recipe.',
          ],
          why: [
            'The length that feels clear to you can feel like a closed door to the person affected, and a repeated question tells you so.',
          ],
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Example: “Did it work?”',
          example: {
            kind: 'faded',
            text: 'At the management meeting the director asks: “Did it work?” Thijs has measured a shorter lead time. The evening shift is unhappy: they now lay out the parts, which used to be done during the day. One operator told him in confidence that she is thinking of moving to days. He has one turn of half a minute, and the agenda is full.',
            ask: 'What does he say, what does he leave out, and why?',
            reveal: '“Partly. Lead time is down, but the evening shift has picked up extra work and is unhappy about it. I won’t say yet what we’ll do about that: I want to discuss it with them first. You’ll have my proposal on Tuesday.” Then he stops. So he says what is still missing, why, and when it comes. About the operator he says nothing at all: that was in confidence. If the director asks on, he tells him how much extra work it is.',
          },
          ask: ['r4'],
        },
        {
          id: 'say',
          title: 'Your half minute',
          teach: [
            'Take Thijs’s situation, or something of your own that half worked. Someone asks: “So, did it work?”\n\nAnswer aloud within 30 seconds: the honest answer first, then what you are not telling yet and why, then when they will hear it. Then stop. Listen back as if you were the person it affects.',
          ],
          why: [
            'A painful answer easily grows longer or softer than you meant once you are under pressure, and you only hear that on playback.',
          ],
          voice: {
            kind: 'free',
            seconds: 30,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'thenQuiet'],
            compare: 'previous',
          },
          ask: ['r5'],
        },
      ],
      said: 'What someone says who did not feel brushed off: “It was short, but I knew there was more coming and when.”',
      recall: [
        {
          q: 'The sponsor asks whether the trial worked. Scrap fell, but lead time got longer. Which answer misleads, although each word is true?',
          options: [
            '“Partly: less scrap, but lead time went up.”',
            '“Scrap has come down a lot since we started the trial.”',
            '“On scrap yes, on lead time no; I’ll know why on Friday.”',
            '“Not entirely: lead time has become a problem.”',
          ],
          answer: '“Scrap has come down a lot since we started the trial.”',
          why: 'Mentioning just scrap, when asked whether it worked, leaves the sponsor thinking the whole thing did. The other three show there is more to it.',
          hint: 'After each answer, what does the sponsor believe about the whole?',
        },
        {
          q: 'In the corridor the sponsor asks whether the new roster works. It does on days. About nights you heard one complaint, which you have not looked into yet. You want to be honest without causing alarm. What is the best sentence?',
          kind: 'best',
          options: [
            '“It is heading the right way; the day shift is really happy with it.”',
            '“On days, yes, but the night shift simply cannot work with it.”',
            '“On days, yes; there is not much I can say about nights yet.”',
            '“On days, yes; I am looking into nights, more on Thursday.”',
          ],
          answer: '“On days, yes; I am looking into nights, more on Thursday.”',
          close: '“On days, yes; there is not much I can say about nights yet.”',
          why: 'With “looking into nights” and a day, the sponsor knows what is missing, why, and when it comes. “Not much I can say yet” is honest too, and better if you really cannot name a day. Turning one complaint into a fact about the whole shift is not honest.',
          hint: 'What do you know for certain, and what will the sponsor wonder after your sentence?',
        },
        {
          q: 'A team leader asks how the trial is going. You say: “Fine, although there is still an issue on the evening shift.” What do you add to be brief and still open? Select all that apply.',
          kind: 'all',
          options: [
            'Who on the evening shift brought it up',
            'That you want to go through it with that shift first',
            'That the evening shift will surely have it solved soon',
            'On which day he will hear more',
          ],
          answers: ['That you want to go through it with that shift first', 'On which day he will hear more'],
          why: 'The reason and the moment show that you are not hiding anything. Giving a name harms whoever told you, and “surely solved soon” is a promise you cannot make yet.',
          hint: 'What would you want to know if someone said this to you, and what is none of your business?',
        },
        {
          q: 'For the third time an operator asks whether his workstation is going. You kept saying: “I can’t comment on that.” The director decides on Friday. You do not know what it will be. What do you do?',
          options: [
            'Say that you will come back to it once you know more',
            'Ask what worries him most about Friday’s decision',
            'Say you see his worry, and who decides on Friday',
            'Say what you expect yourself, so he can prepare',
          ],
          answer: 'Say you see his worry, and who decides on Friday',
          why: 'Who decides and when gives him something to hold on to, without a promise. Asking what worries him fits when you do not know. He has said it three times: his workstation. Another question then sounds like dodging. “I’ll come back to it” fits when you have no date, but you do. Your own expectation soon sounds like a promise.',
          hint: 'What does the third time tell you about how your answer landed?',
        },
        {
          q: 'Your trial has half succeeded and you report the result briefly in the team meeting. A team member who took part told you in confidence that he wants to move to another department. What fits your report? Select all that apply.',
          kind: 'all',
          options: [
            'Say that part of it does not work yet',
            'Mention his plan, since it belongs to the result',
            'Say when you will come back with more',
            'Check with him first whether you may share it',
            'Hold the bad part back until someone asks',
          ],
          answers: [
            'Say that part of it does not work yet',
            'Say when you will come back with more',
            'Check with him first whether you may share it',
          ],
          why: 'The bad part belongs to the result; keep quiet about it and you give a false picture. His plan is his own, so you check with him first.',
          hint: 'What belongs to the work, and what belongs to him?',
        },
        {
          q: 'Your new way of working gives the evening shift an extra hour a day. Asked whether it worked, you want to say: “Partly. It’s faster. Evenings must get used to it, but that’ll be fine.” What do you change?',
          options: [
            'Name that hour, and take out “that’ll be fine”',
            'Leave out the evening shift, since you said “partly”',
            'Add an apology, so that your answer lands less hard',
            'Start with the figures, so that “partly” has support',
          ],
          answer: 'Name that hour, and take out “that’ll be fine”',
          why: '“Get used to it a bit” turns an hour of extra work into something small, and you do not know yet that it will be fine. So the picture is wrong again, even though you began honestly. Opening with “partly” is right.',
          hint: 'Listen as someone on the evening shift. Where do you stop believing it?',
        },
      ],
      situation: {
        scene: 'The client asks in passing: “Are we still on schedule?” You will make the first milestone, but the test after it will probably slip. You have not yet discussed this with your project lead.',
        ask: 'What do you say now?',
        model: '“For the first milestone, yes; for the test after it, probably not. By how much I want to discuss with my project lead first. You’ll hear tomorrow morning.”',
        rubric: [
          'You answer honestly in the first sentence',
          'You say what you are not telling yet, and why',
          'You say when the client will hear more',
        ],
      },
      sayIt: 'Pick something that half worked. In half a minute, give the answer, what you are not telling yet and why, and when you will come back.',
      terms: [
        {
          term: 'misleading with true words',
          def: 'Saying something true, chosen so that the other person gets the wrong picture.',
        },
        {
          term: 'leaving out openly',
          def: 'Saying what you are not telling yet, why, and when it will follow.',
        },
      ],
    },
  ],
};
