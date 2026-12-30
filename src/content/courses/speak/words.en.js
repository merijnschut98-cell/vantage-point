// speak.words (EN): What you say. Topics short, assert, hedges and disagree, 4 levels each as micro lessons.
// Sources and choices: docs/superpowers/content/drafts/speak.words/ (one README per topic).
export default {
  lessons: [
    // ---- short ----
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
          model: { id: 'speak.words.core.meaning', after: 0 },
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
          model: { id: 'speak.words.trim.shape', after: 0 },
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
          model: { id: 'speak.words.trim.cut', after: 0 },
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
          model: { id: 'speak.words.leaveout.keep', after: 0 },
          teach: [
            'However short you are, three things stay. Danger: if someone can get hurt, say so as its own sentence, at once, and tell the supervisor on the floor.\n\nThe ask stays too: what you need from the other person. So does your caveat on figures: “That is from six readings.” This list of three comes from practice, not from research.',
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
            'Being brief about something painful carries a risk: you can say something true and still leave the wrong picture. “Lead time is down” is correct, and your listener hears: it worked. That is misleading with true words.\n\nRogers and colleagues (2017) studied this in negotiations. The people misled found it unethical, especially after a direct question, and the speaker risked a worse reputation. It has not been tested for updates at work; we expect the same there.',
          ],
          why: [
            'You check whether your words are true; the other person goes by the picture they were left with. So you can feel honest while they feel misled.',
          ],
          ask: ['r0'],
        },
        {
          id: 'name',
          title: 'Name what you leave out',
          model: { id: 'speak.words.nuance.name', after: 0 },
          teach: [
            'You do not have to tell everything to be honest. In three short pieces, say what you are not going into now, why not, and when they will hear it. Here we call that leaving out openly.\n\n“There is an issue on the evening shift. I want to go through it with them first. You’ll have it on Thursday.” What someone told you in confidence you do not pass on without asking them.',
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
    // ---- assert ----
    {
      id: 'speak.words.tone',
      gist: 'Say what you see, what it means and what you want: that makes you clear without being hard.',
      title: 'Soft, hard or clear',
      pre: [
        {
          q: 'A colleague sends you figures every week. They are now late for the second week running. After which sentence does she know what is wrong and what you want from her?',
          hint: 'Imagine you are the colleague. After which sentence do you have nothing left to ask?',
          options: [
            '“Sorry to be a pain again, but could it maybe be a bit earlier?”',
            '“They came on Wednesday twice. Will you send them on Tuesday from now on?”',
            '“This is the second time. I want you to take this more seriously.”',
            '“It’s a shame it goes like this. The report isn’t moving like this.”',
          ],
          answer: '“They came on Wednesday twice. Will you send them on Tuesday from now on?”',
          why: 'This has a fact and a wish in it, with a day. The other sentences tell her you are not happy, but she has to guess what exactly you want.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'One request, three versions',
          teach: [
            'Soft: “Sorry, could you maybe send the figures a bit earlier, if that works?” Hard: “You’re late again. I can’t work like this.” Clear: “The figures came on Wednesday twice. Will you send them on Tuesday from now on?”\n\nIn the soft one she hears no request. In the hard one she hears an attack. In the clear one she hears what happened and what you want.\n\nWhat assertive means exactly is in Projects, in the lesson “Assertive, not aggressive”. Here you are going to say it.',
          ],
          why: [
            'Too little and too much both get noticed. When former colleagues of MBA students named weak points, how someone stood up for themselves came up most: about as often too meek as too pushy (Ames, 2008).',
          ],
          ask: ['r0'],
        },
        {
          id: 'build',
          title: 'What I see, think and want',
          teach: [
            'One sentence in between makes the clear version complete.\n\nWhat I see: something the other person can check. “The figures came on Wednesday twice.”\nWhat I think: what that means for the work, not what you think of the person. “Then I can’t finish the report by Thursday.”\nWhat I want: one thing they can do. “Will you send them on Tuesday from now on?”\n\nIn Projects this is called “fact, view, request”. The order comes from experience; it’s not a law. It helps most when you are angry.',
          ],
          why: [
            'You soon agree on a fact. If you open with your judgement, the talk is first about whether that judgement is right, and your request never gets its turn.',
          ],
          model: { id: 'speak.words.tone.build', after: 0 },
          ask: ['r1', 'c0'],
        },
        {
          id: 'warm',
          title: 'Clear can be warm',
          teach: [
            'Clear is not the same as bare. What makes you warm is something true: a name, thanks for something the person really did, a question rather than an order.\n\n“Sorry” and “maybe” sound kind, but in a request they mostly shrink what you are asking.',
          ],
          why: [
            'People who are afraid of sounding hard often take the request out. The sentence still isn’t warm, and now the other person no longer knows what you want.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Team leader Ruud often leaves the board for the daily start empty.\n\nFirst idea: “Ruud, that board is empty again, this is pointless.” That is an accusation.\n\nWhat I see: “Ruud, the board was empty at eight on Monday and Tuesday.”\nWhat I think: “Then we spend the daily start looking for the figures and have no time for the breakdown.”\nSomething warm that is true: “Last week everything was on it, and we were done in ten minutes.”\nWhat I want: “Will you fill it in before eight tomorrow?”\n\nThe request comes last. Then Ruud knows what to answer.',
          },
          ask: ['r2'],
        },
        {
          id: 'hear',
          title: 'Hear the difference',
          teach: [
            'Read the three versions aloud, with a short silence at each bar. Act them a little: hesitate in the soft one, sound cross in the hard one.\n\nThen read the clear version calmly, as if you were giving someone directions. Does it still sound like an accusation? Leave the words alone and change your pace.',
          ],
          why: [
            'On paper, hard and clear sometimes look alike. You only hear the difference when you say them one after the other, in your own voice.',
          ],
          voice: {
            kind: 'read',
            text: 'Soft. | Sorry, I know you’re busy, | but could you maybe send the figures a bit earlier, | if that works? | Hard. | You’re late with the figures again. | I can’t work like this. | Clear. | The figures came on Wednesday twice. | Then I can’t finish the report by Thursday. | Will you send them on Tuesday from now on?',
            seconds: 60,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'clearEnd', 'heardBack'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'own',
          title: 'Now your own sentences',
          teach: [
            'Pick something you really want from someone at work this week. Can’t think of anything? Take this: a colleague uses your measurement form but leaves the times blank.\n\nSay it in three sentences: what I see, what I think, what I want. Put one warm, true sentence before your request. Record it twice, and keep the second one shorter.',
          ],
          why: [
            'On average you remember what you made up yourself better than what you only read. That came out of 86 studies with memory tasks (Bertsch and others, 2007). Whether it also helps in a tense talk was not measured.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'What colleagues say: “Just tell me what you need, then I can do something with it.”',
      recall: [
        {
          q: 'Three people want the tools back on the board after the shift. Match each sentence with what the crew hears.',
          kind: 'match',
          hint: 'Say each sentence aloud and think of the first thing you would say back.',
          pairs: [
            ['“Shall we have a think about the tools some time?”', 'Soft: there is no clear request'],
            ['“Do you lot ever put anything away?”', 'Hard: we are being told off'],
            ['“There were four spanners on the bench this morning. Will you hang them up later?”', 'Clear: we know what was there and what to do'],
          ],
          why: 'The first sounds kind, but nobody has to do anything with it. The second invites a defence. The third names something you can check and asks for one thing.',
        },
        {
          q: 'A warehouse worker brought a pallet too late. You want him on board and say: “The pallet was still in the warehouse at quarter past six. … Will you put it by the line at six tomorrow?” Which sentence fits best on the dots?',
          hint: 'Imagine you are that worker. Which sentence makes you want to help, and which makes you want to defend yourself?',
          options: [
            '“You don’t care much about delivering on time.”',
            '“I’ve noticed that this often goes wrong here.”',
            '“I hope you understand why I am asking this.”',
            '“Then the line can’t start for fifteen minutes.”',
          ],
          answer: '“Then the line can’t start for fifteen minutes.”',
          why: 'This tells him why it matters: without that pallet the line stands still. Say he doesn’t care much about delivering on time, and it is about him. He starts defending himself, and you no longer talk about the pallet.',
        },
        {
          q: 'You need an operator’s log of stops for your analysis. Which sentence is best: clear and warm?',
          kind: 'best',
          hint: 'Look for two things in one sentence: does she know what to do, and does she feel seen?',
          options: [
            '“Fatma, sorry, I know you’re busy. Could you maybe send me your log at some point, if it suits you?”',
            '“Fatma, I need your log for this afternoon’s chart. Will you send it to me before twelve o’clock?”',
            '“Fatma, yesterday’s log led us to that sensor. Will you send me last night’s before twelve?”',
            '“Fatma, you’re a star, we’d be lost without you! Just let me know when you have time for the log.”',
          ],
          answer: '“Fatma, yesterday’s log led us to that sensor. Will you send me last night’s before twelve?”',
          close: '“Fatma, I need your log for this afternoon’s chart. Will you send it to me before twelve o’clock?”',
          why: 'She hears what her log led to and what you want today. The sentence about the chart is clear too, and fine when you are in a hurry, but it says nothing about her work. “A star” sounds warm, but the request has gone.',
        },
        {
          q: 'You practise a request to a colleague out loud: “Will you send the figures on Tuesday from now on?” In the recording it sounds like an accusation. What do you try first?',
          hint: 'With each option, look at what happens to your request.',
          options: [
            'Say the same sentence slower, with a calm ending',
            'Put “sorry” in front, so the sentence sounds kinder',
            'Take the day out, so that it is less of a demand',
            'Add a longer explanation of what the figures are for',
          ],
          answer: 'Say the same sentence slower, with a calm ending',
          why: 'The accusation is in how you say it. Take out the day or put “sorry” in front, and it may sound softer, but the other person is also less sure what you want.',
        },
        {
          q: 'You want to speak to the colleague who chairs the morning meeting. In your practice recording you hear: “The meeting started late three times. We no longer get to the actions. This really has to improve.” What do you improve?',
          hint: 'Go through the three sentences. After which one does he still not know what to do tomorrow?',
          options: [
            'The last sentence: ask for something concrete, like “Will you open it at half past eight tomorrow?”',
            'The first sentence: say “quite often” instead, because a number soon sounds like blame',
            'The second sentence: leave out what you make of it, because that invites a discussion',
            'The start: first say that you know how busy he is, and then he will listen better',
          ],
          answer: 'The last sentence: ask for something concrete, like “Will you open it at half past eight tomorrow?”',
          why: '“This has to improve” is a wish without a task. The number is worth keeping: he can check “three times”, but not “quite often”.',
        },
      ],
      practice: [
        {
          q: 'You want to raise a problem and start with what you saw or heard yourself, not with what you make of it. Which sentences can you use for that? Select all that apply.',
          kind: 'all',
          hint: 'For which sentences could you walk over to something together, or open something, to check?',
          options: [
            '“Tuesday’s meeting ran over by twenty minutes.”',
            '“The team hasn’t been motivated these past weeks.”',
            '“Two boxes on the form are empty.”',
            '“You don’t listen to what we say here.”',
            '“You didn’t want this project from the very start.”',
          ],
          answers: ['“Tuesday’s meeting ran over by twenty minutes.”', '“Two boxes on the form are empty.”'],
          why: 'You can check a time and an empty box. “Not motivated” and “you don’t listen” are conclusions, and what people were hoping for is not something you can see.',
        },
      ],
      situation: {
        scene: 'For the second time a colleague changes your joint slides on the evening before a client presentation, without telling you. This morning you only noticed when you were already in front of the group: three slides were different. The one about the planning had improved, though.',
        ask: 'Tell her in three or four sentences: what you saw, what it meant and what you want.',
        model: 'This morning, in front of the group, I saw that three slides were different. It threw me for a moment. I like it that you look at them too, and the one about the planning really is better. Will you give me a ring next time, before you change anything?',
        rubric: [
          'You start with something she can check',
          'You ask for one thing she can do next time',
          'Your warmth comes from something true, not from “sorry”',
        ],
      },
      sayIt: 'Take one request from this week and say it aloud three times: soft, hard and clear. Then say what is different in the clear version.',
      terms: [
        { term: 'what I see', def: 'A fact the other person can check, such as a time, a number or an empty box.' },
        { term: 'what I want', def: 'One thing the other person can do, preferably with a day or a time.' },
        { term: 'clear', def: 'After your sentence the other person knows what happened and what you are asking.' },
      ],
    },
    {
      id: 'speak.words.ask',
      gist: 'Ask with who, what and when, refuse with a no people can hear, and then stop talking.',
      title: 'One question, one no',
      pre: [
        {
          q: 'At the end of a meeting you say: “Someone needs to go through the breakdown list.” A week later nothing has happened. What was missing most from your sentence?',
          hint: 'Imagine you were sitting in that meeting yourself. What did you think when you heard this?',
          options: [
            'Why the breakdown list matters so much',
            'A kind thank you, so that people like doing it',
            'A name: nobody knew it was about them',
            'How to go through a list like that properly',
          ],
          answer: 'A name: nobody knew it was about them',
          why: 'At “someone”, everyone looks at someone else. A reason or a thank you is kind, but there is still nobody who starts. A day helps too.',
        },
      ],
      parts: [
        {
          id: 'question',
          title: 'Who, what, when',
          model: { id: 'speak.words.ask.question', after: 0 },
          teach: [
            'A one-sentence request works if it holds three things: who, what and when.\n\n“Could we have a look at the breakdown list some time?” sounds friendly, but nobody has to do anything. “Karin, will you complete the breakdown list for line 2 by twelve on Thursday?” is just as friendly, and now Karin can say yes or no. Either way, you know whether the list will be there on Thursday.',
          ],
          why: [
            'A vague sentence hands the work to the listener, who now has to guess whether you are asking, whom, and for when. If he guesses wrong, you both find out too late.',
          ],
          ask: ['r0'],
        },
        {
          id: 'refuse',
          title: 'A no people can hear',
          model: { id: 'speak.words.ask.refuse', after: 0 },
          teach: [
            'An audible no fits in one sentence too: something kind that is true, a clear “I won’t”, and one reason at most. “Nice of you to ask me, but I won’t be doing this, because my report is due on Friday.”\n\n“That’s going to be tricky” is a no to you and a maybe to the other person.\n\nWhy one reason is enough, and how to offer something else, is in Projects, in the lesson “Saying no and offering a trade”.',
          ],
          why: [
            'We expect a no to hit harder than it does. That showed with declined invitations among friends and partners, often in imagined situations (Givi and Kirk, 2023). That isn’t work, but do check whether your fear is right.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Project manager Els asks if you will take the minutes on Thursday, in a meeting you are not part of.\n\nFirst try: “Er, let me have a look, things are pretty busy.” Els hears: maybe.\nSecond try: “That’s not what I’m here for.” Els hears the no, but also a door slamming.\nThird try: “Good that you ask in time. I won’t take the minutes, because on Thursday I’m out with the evening shift.”\n\nThen you say nothing more. Els nods: “I’ll ask Peter.”',
          },
          ask: ['r1'],
        },
        {
          id: 'quiet',
          title: 'And then silence',
          teach: [
            'You have asked, or you have said no. Now close your mouth and count to three.\n\nIt feels as if something is missing: “…but if it doesn’t suit you, I understand.” With those few words you take your own sentence back. The other person was simply thinking.\n\nWhat else silence can do is in “Silence as an instrument”, in the module about your voice.',
          ],
          why: [
            'From practice, not from research: people often respond to the last thing you said. If that is your request, you get an answer to it. If it is your apology, you end up talking about your apology.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'both',
          title: 'Ask once, refuse once',
          teach: [
            'Say two sentences aloud, in one recording.\n\nFirst a request: ask a colleague for something you need this week. Who, what, when. Then count three in your head.\n\nThen a no: another colleague asks if you will take over his presentation on Friday. You won’t. One sentence, and three counts again.',
          ],
          why: [
            'The silence is the hardest bit, and you don’t practise it by reading about it. In your recording you can see whether you let it stand or filled it after all.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['thenQuiet', 'noShrink', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'player',
          title: 'No to a player',
          teach: [
            'Now a round of Real life. Just this once it is about your team: a player asks for something, and your answer is no.\n\nFirst think of one kind thing that is true. Then say it in one sentence and stop. You need no more preparation than that.',
          ],
          why: [
            'With a teammate you also just want to be liked, and then a maybe slips in easily. One sentence has no room for it.',
          ],
          drill: { id: 'real', promptId: 'captain:c11' },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “Just say no, then I know I have to keep looking.”',
      recall: [
        {
          q: 'Joost is the team leader of line 3. You need the changeover times of his line at ten on Friday morning, for a presentation. You want to be sure they are there by then. What do you say?',
          hint: 'Imagine you are Joost. After this sentence, do you know what to put on your list?',
          options: [
            '“Joost, could you have the changeover times on line 3 clocked some time this week?”',
            '“Joost, will you have the changeovers on line 3 clocked and send them by ten on Friday?”',
            '“Joost, I need figures from your line by ten o’clock on Friday. Can you do something with that?”',
            '“Could one of you clock the changeover times on line 3 by ten o’clock on Friday?”',
          ],
          answer: '“Joost, will you have the changeovers on line 3 clocked and send them by ten on Friday?”',
          why: 'Who, what and when are all in there. Each of the other sentences loses one: the time (“some time this week”), the what (“figures”) or the who (“one of you”). “Someone” is the busiest colleague there is: they get everything and get round to nothing.',
        },
        {
          q: 'A colleague asks if you will run an extra workshop. After which answers does he know you won’t? Select all that apply.',
          kind: 'all',
          hint: 'Suppose he would love to hear a yes. In which answers can he still hear one?',
          options: [
            '“That workshop will be tricky this month.”',
            '“Nice idea, but I won’t be running this workshop.”',
            '“I won’t know until I’ve looked at my week.”',
            '“I’m not taking this workshop on. Try Sanne.”',
            '“I’m actually pretty full already.”',
          ],
          answers: ['“Nice idea, but I won’t be running this workshop.”', '“I’m not taking this workshop on. Try Sanne.”'],
          why: 'These two sentences say what you won’t do. “Tricky” and “pretty full” are about your diary. He may think you will do it after all if he asks again.',
        },
        {
          q: 'You ask a planner to send the order list by nine tomorrow. She looks at her screen and says nothing for three counts. You really do need that list at nine. What do you do?',
          hint: 'What is she probably doing during those three counts?',
          options: [
            'Say the day after tomorrow is fine too, to give her room',
            'Explain once more what you need the order list for',
            'Ask if she heard you, because she is looking away',
            'Say nothing for now, until she responds to your question',
          ],
          answer: 'Say nothing for now, until she responds to your question',
          why: 'She is probably checking whether it fits. Offer the day after now, and you give your deadline away before she has asked for anything. If the silence gets really long, ask: “Does that work?”',
        },
        {
          q: 'A colleague asks a week ahead if you will take over his tour of the plant on Friday. You are fully booked, and you don’t like giving tours either. Which no is kind and also true?',
          hint: 'Hold each sentence against what you really think. Is it still right?',
          options: [
            '“It helps that you’re asking this early, but I won’t take it over, because Friday is full.”',
            '“I would really have loved to do it, but I won’t take it over, because Friday is full.”',
            '“Do feel free to ask me again next time, but I won’t take it over, because I’m full.”',
            '“My Friday is full, so I won’t take it over, and giving tours isn’t really my thing.”',
          ],
          answer: '“It helps that you’re asking this early, but I won’t take it over, because Friday is full.”',
          why: 'He did ask early, so you can say so. “I would really have loved to” sounds warm, but it isn’t true, and he will ask you again. That tours aren’t your thing is honest, but it is a second reason, and there is nothing kind in it.',
        },
        {
          q: 'As captain, you pick the team. A player wants to skip training for a month but still play every match. That is not possible in your team. What is the best answer in one sentence?',
          kind: 'best',
          hint: 'Imagine he repeats your sentence to a teammate tonight. What does he say?',
          options: [
            '“Tricky, could you come once a fortnight, and we’ll see how it goes?”',
            '“I get it, but I think the others won’t find that very fair.”',
            '“I’d love to have you there, but whoever skips a month, I don’t pick.”',
            '“No, that won’t work, because with us, if you don’t train, you don’t play.”',
          ],
          answer: '“I’d love to have you there, but whoever skips a month, I don’t pick.”',
          close: '“No, that won’t work, because with us, if you don’t train, you don’t play.”',
          why: 'Two answers are a clear no. In the best one he also hears that you want him there, so he is more likely to stay. The short no fits when he keeps pushing. With “the others” you pass your decision off on the team.',
        },
      ],
      practice: [
        {
          q: 'You ask or refuse something and tack a few words on at the end. What damage does each one do?',
          kind: 'match',
          hint: 'For each one, think what the other person can do now that wasn’t possible before.',
          pairs: [
            ['“…if it suits you, of course.”', 'Your deadline is gone'],
            ['“…sorry for being so difficult.”', 'An ordinary no becomes something you did wrong'],
            ['“…because I also have to go to Breda, and my laptop is slow.”', 'The other person can start solving your reasons'],
          ],
          why: 'Each of these is kindly meant and still takes something away from what you just said. Staying quiet is less work and keeps your sentence whole.',
        },
      ],
      situation: {
        scene: 'Friday afternoon. Your client’s quality manager asks if you will do the introduction for three new operators at seven on Monday. It is not part of your assignment, and on Monday you are at another client.',
        ask: 'Say no in one sentence. Then ask her, in one sentence, for this week’s reject figures, which you need on Tuesday.',
        model: 'It’s good that you want them to have a proper start, but I won’t do that introduction, because I’m at another client on Monday. (silence) I have a question for you too: will you send me this week’s reject figures by nine on Tuesday? (silence)',
        rubric: [
          'Your no contains a “not” or a “no”, with one reason at most',
          'Your request holds who, what and when',
          'You are quiet after both sentences, without an apology',
        ],
      },
      sayIt: 'Think of a request you got this week and would rather have refused. Say the no aloud after all, in one sentence, and then count to three.',
      terms: [
        { term: 'one-sentence request', def: 'A question in which you hear who does it, what they do and when it is done.' },
        { term: 'audible no', def: 'A sentence that says what you won’t do, so that nobody can hear a maybe.' },
      ],
    },
    {
      id: 'speak.words.hold',
      gist: 'When someone pushes, acknowledge what they say and repeat your boundary; only change your answer when there is something new.',
      title: 'Standing your ground',
      pre: [
        {
          q: 'A colleague asked you for help and you kindly said no. A little later he asks again, with nothing new to add. You want to stay with your no and avoid a quarrel. What do you do?',
          hint: 'For each option, think what he could say back to you next.',
          options: [
            'Give a new reason, so he sees that it really can’t be done',
            'Repeat your no, in other words and in the same tone',
            'Give in a little, so that things stay good between you',
            'Say your no more firmly, so he notices that you mean it',
          ],
          answer: 'Repeat your no, in other words and in the same tone',
          why: 'Nothing has changed, so neither does your answer. A new reason is a new thing to discuss, and giving in a little teaches him that asking again helps.',
        },
      ],
      parts: [
        {
          id: 'repeat',
          title: 'Acknowledge, repeat, stop',
          model: { id: 'speak.words.hold.repeat', after: 0 },
          teach: [
            'Someone pushes. You do three things. You acknowledge one thing he says: “I can hear you’re stuck with this.” You repeat your boundary in other words: “I’m not adding anything this month.” And you stop.\n\nAcknowledging is not giving in. You show that it got through to you.\n\nDon’t give a new reason. And watch your tone: it stays as friendly as the first time. This is experience from practice, not a tested recipe.',
          ],
          why: [
            'A second no is harder to say than the first. In research, people who had refused once said yes to a new request more often than the person asking expected (Newark, Flynn and Bohns, 2014).',
          ],
          whyMore: [
            'The researchers think that discomfort is behind it: letting someone down twice feels bad. This was about people asking for help, not a boss handing out work. If you know the discomfort is coming, you don’t have to obey it.',
          ],
          ask: ['r0'],
        },
        {
          id: 'choose',
          title: 'Hold, trade or change',
          model: { id: 'speak.words.hold.choose', after: 0 },
          teach: [
            'Holding is not always right. Ask yourself: am I hearing something new, or the same thing with more pressure?\n\nThe same with more pressure, such as a compliment, “oh, come on” or “everyone does it”: hold.\nSomething else can go or move: trade.\nA new fact turns up and your reason or your plan no longer stands: change your answer.\n\nHow to build a trade is in Projects, in the lesson “Saying no and offering a trade”. Here it is about the choice.',
          ],
          why: [
            'If you never change your answer, you aren’t listening. If you change it at every sigh, you have no boundary. The difference is in what the other person adds, not in how hard he pushes.',
          ],
          ask: ['r1'],
        },
        {
          id: 'shift',
          title: 'Example: Marco wants two hours',
          example: {
            kind: 'faded',
            text: 'This example is made up. At ten on Friday you are running a four-hour workshop for Marco’s crew. He asks if it can be done in two. You kindly say no: in two hours you will find causes, but not a solution.\n\nMarco pushes: “Four hours really is long, you know.” And a little later: “Oh, and the line starts up again at twelve. Half the crew has to go back to the machine then.”',
            ask: 'Which of his two sentences changes your answer, and what do you say then?',
            reveal: '“Really long” is the same question with more pressure. You hold. The line starting at twelve is new: half the crew will be gone by then.\n\nSay out loud that you are changing your answer, and what changed it: “I didn’t know that. Then let’s do two hours on the causes on Friday, and two hours on the solution on Tuesday.”\n\nYour boundary was the time the work needs. Those four hours still stand. Only the schedule changes.',
          },
          ask: ['r2'],
        },
        {
          id: 'manager',
          title: 'Your manager asks twice',
          teach: [
            'Now out loud. You have three clients and your week is full. You decided beforehand: no new client this month.\n\nYour manager says something, and you answer. Then he says something else, and you answer again. Acknowledge what he says, repeat your boundary in other words, and be quiet.\n\nDid you say yes or maybe at first? Put it right in your second answer: “I was too quick. It doesn’t fit, so I won’t do it.” That is holding too.',
          ],
          why: [
            'In your head, a second no to your manager soon sounds rude. Say it aloud, and you hear that it can sound calm too. You want to know that before it is real.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'I’ve got a lovely client for you: a bakery that’s stuck with its planning. I thought of you straight away. Will you take them on as well?',
              'It’s only one day a week, you know. And I’ve already told them someone will come by on Monday.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['heldLine', 'thenQuiet', 'calmPace'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'third',
          title: 'And the third time?',
          teach: [
            'If he asks a third time, repeating often stops helping. There may be something behind it. Ask: “This is the third time you’ve brought it up. What happens if it doesn’t work out?”\n\nThen look at who decides. Your manager decides about your hours, so put the choice to him: “I can’t do four clients well. Which of the three do I hand over?”\n\nSo he may choose. Your boundary is that you don’t pretend it all fits.',
          ],
          why: [
            'From practice, not from research: someone who keeps asking sometimes has a worry he hasn’t mentioned. As long as you don’t know it, he talks about his problem and you talk about your diary.',
          ],
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What managers say: “I’d rather hear now that it doesn’t fit than in three weeks that it isn’t finished.”',
      recall: [
        {
          q: 'A colleague wants you to help with his quotation on Wednesday. You have already said no. He says: “Come on, it’s done in no time, and you’re so good at it.” You want to stay with your no and keep things friendly. What is the best answer?',
          kind: 'best',
          hint: 'For each sentence, look at what he can still suggest.',
          options: [
            '“I’m at the factory the whole Wednesday, and my laptop isn’t working properly either.”',
            '“I’ve just told you that it isn’t possible. So please go and ask someone else.”',
            '“Okay, send it over, and I’ll have a quick look at it in between on Wednesday.”',
            '“Thank you, that’s nice to hear. I won’t be working on the quotation on Wednesday.”',
          ],
          answer: '“Thank you, that’s nice to hear. I won’t be working on the quotation on Wednesday.”',
          close: '“I’ve just told you that it isn’t possible. So please go and ask someone else.”',
          why: 'You accept the compliment and your boundary stays the same. “I’ve just told you” is a clear no too, but it sounds like a telling-off; that only fits if he really won’t stop. The factory and the laptop give him two things to solve: “You can borrow my laptop.”',
        },
        {
          q: 'You are not running an extra workshop in April, because your client’s report is due then. Your colleague pushes. Match what he says with what you do.',
          kind: 'match',
          hint: 'With each sentence, ask yourself whether the report is still in the way in April.',
          pairs: [
            ['“Oh come on, they’re always so keen when it’s you.”', 'You stay with your no'],
            ['“What if Lisa takes two chapters off your hands?”', 'You talk about a trade'],
            ['“Your client just rang: the report can wait until June.”', 'You change your answer'],
          ],
          why: 'A compliment changes nothing about April. If Lisa takes over work, something moves and you can talk. If the report moves to June, your reason has gone.',
        },
        {
          q: 'You said no to an extra analysis, because collecting the data takes two days. Your colleague kept asking. Now the data turns out to exist, so you will do it. He should not think pushing works. What do you say?',
          hint: 'What does he learn from your sentence for the next time you say no?',
          options: [
            '“The data is already there, I didn’t know. Then I’ll do it.”',
            '“I’ve given it some more thought. Fine, I’ll do it.”',
            '“Okay, you were right. Sorry I said no at first.”',
            '“Fine, I’ll do it. But this really is the last time.”',
          ],
          answer: '“The data is already there, I didn’t know. Then I’ll do it.”',
          why: 'He hears that a fact changed your answer. Say that you gave it more thought, and it looks as if his asking helped. With “the last time” you also gave in without a reason. And there is no need for sorry: your first no was right, given what you knew.',
        },
        {
          q: 'Your manager wants you to take on an extra client. You said no, because your week is full. He says: “But I promised that client someone would come by on Monday.” What does that change about your no?',
          hint: 'Your reason was a full week. What does his sentence do to that reason?',
          options: [
            'A lot: the client has been given a promise, and that comes first',
            'A lot: he is the boss, so the decision has already been made',
            'Not much: my week is still full, but I’ll help work out who can',
            'Not much: he made the promise himself, so he can sort it out',
          ],
          answer: 'Not much: my week is still full, but I’ll help work out who can',
          why: 'He promised that someone would come, not that you would. Your week is just as full, so your reason still holds. He does have a problem, though. So ask: “Shall we see who could go on Monday?” You help him, and your no stands.',
        },
        {
          q: 'You have three clients and your week is full. Your manager, who divides the work, wants you to add a bakery. You have said a friendly no twice. Now he says: “I’ve got nobody else for this.” What is the best answer?',
          kind: 'best',
          hint: 'For each answer, think what the two of you would say to each other next.',
          options: [
            '“I’ve explained it twice now. Please ask one of my colleagues who has a bit more room.”',
            '“Then something has to come off my list. What can I drop, so there’s room for the bakery?”',
            '“I can hear it matters to you. My week is full this month, so I’m not adding the bakery.”',
            '“Fine, I’ll do it. I’ll work out at the weekend how to keep the other three on schedule.”',
          ],
          answer: '“Then something has to come off my list. What can I drop, so there’s room for the bakery?”',
          close: '“I can hear it matters to you. My week is full this month, so I’m not adding the bakery.”',
          why: 'He divides your work, so let him choose what gets dropped. That shows him what the bakery costs. A friendly no was right the second time he asked, but now you both keep saying the same thing. If you work through the weekend, he won’t see that it doesn’t fit.',
        },
      ],
      practice: [
        {
          q: 'A colleague asks you to take over a job of his. You won’t. He asks two more times, and nothing new is added. In what order do you give these answers?',
          kind: 'order',
          hint: 'Listen in each sentence for how often he has already asked.',
          items: [
            '“Nice of you to ask me, but I won’t be doing this.”',
            '“I see it’s a nuisance. I’m not taking it on.”',
            '“You keep coming back to it. What happens if it doesn’t work out?”',
          ],
          why: 'The first time you just say no. The second time you show that you understand him, and your answer stays the same. If he asks again, you find out what is behind it. Start with that question, and he thinks you may still say yes.',
        },
      ],
      situation: {
        scene: 'Your client’s production manager wants you to show the results of the trial on Thursday. The measurement runs until the end of Monday, so you said: Tuesday. He says: “Come on, an interim result is fine too. And the director happens to be here on Thursday.”',
        ask: 'Is this pressure or something new? Choose whether you hold, trade or change, and say it aloud.',
        model: 'Good that the director will be here, I’d like to use that too. I’ll give you the results on Tuesday, because we’re measuring until the end of Monday. What I can do on Thursday is show in five minutes what we’re measuring and why. Will you put me on the agenda?',
        rubric: [
          'You acknowledge that the moment with the director is worth something',
          'Your boundary stands: no results before the measurement is finished',
          'You offer something that can honestly be done on Thursday',
        ],
      },
      sayIt: 'Think of the last time you said yes after all because someone pushed. Say your second no aloud now: acknowledge, repeat in other words, and stop.',
      terms: [
        { term: 'acknowledge', def: 'Show out loud that you heard what the other person says, without giving in.' },
        { term: 'boundary', def: 'What you will and won’t do. You don’t have to prove it, but you do have to say it clearly.' },
        { term: 'new fact', def: 'Information that means your reason or your plan no longer holds. A compliment is not one.' },
      ],
    },
    {
      id: 'speak.words.rank',
      gist: 'Keep the message equally clear for everyone, and fit the place, the time and your tone to the person.',
      title: 'Captain of your friends',
      pre: [
        {
          q: 'You are captain, and a good friend starts on the bench on Sunday. The team is watching whether you favour your friends. What has to go the same with him as with the other players?',
          hint: 'Imagine two players later compare how it went. Which difference would be unfair?',
          options: [
            'The place where you tell him and the time you take',
            'The tone you use and the way you address him',
            'The reason you give and how much detail you go into',
            'The message you give and how clear you make it',
          ],
          answer: 'The message you give and how clear you make it',
          why: 'If a friend hears a softer message, he thinks there is still something to arrange, and the team sees a different captain. The place, the time and your tone you adapt to the person. The reason may differ too, as long as it is honest: each player is on the bench for something else.',
        },
      ],
      parts: [
        {
          id: 'friend',
          title: 'Your friend on the bench',
          model: { id: 'speak.words.rank.friend', after: 0 },
          teach: [
            'Your friend hears two people at once: the captain and his mate. The message is as clear for him as for anyone else. You adapt the rest: the place, the time you take, how you speak to him.\n\nSo before Sunday, just the two of you, and with the decision in your first sentence: “Bas, you’re starting on the bench on Sunday. I wanted you to hear it from me.”\n\nDoes he ask why? Give one honest reason. And don’t start with ten minutes about something else: he will notice.',
          ],
          why: [
            'If you soften the message because he is your friend, he thinks there is still something to arrange. And the team sees that friends get a different captain.',
          ],
          ask: ['r0'],
        },
        {
          id: 'above',
          title: 'Someone above you',
          teach: [
            'With the club’s board you don’t decide: you ask. Appreciate something that is true, and then say as an equal what you need. “Thanks for sorting out the pitches every year. We’d like to train on Thursdays. Could that work from February?”\n\nDon’t say: “I’m sure you know best.” Then your question has shrunk before he hears it.\n\nDo you disagree with someone above you? In Projects, the lesson “Disagreeing with someone more senior” is about that.',
          ],
          why: [
            'How firm to be depends on the situation. People who felt their manager judged that well also found that manager more effective (Ames, 2008). Those are opinions, not measured results.',
          ],
          ask: ['r1'],
        },
        {
          id: 'indirect',
          title: 'When someone says it differently',
          teach: [
            'Some people say no in a roundabout way. “Sunday might be difficult” can then simply be a no.\n\nSomeone used to hints may hear anger in a direct sentence. Someone who speaks directly may miss the hint. Then you both think it was clear.',
            'So be soft in form and clear at the core, just the two of you. And check two things.\n\nWhat he means: “Do I get it right that you can’t make Sunday?”\nHow you came across: “Did that sound stricter than I meant it?”\n\nIt works the same way with a client or a colleague.',
          ],
          why: [
            'For Americans, mostly MBA students, it depended on the place: at work they paid less attention to hints than outside it. Koreans and Chinese showed no such difference (Sanchez-Burks and others, 2003). Such an average says little about your teammate.',
            'You can’t tell from someone’s background how he talks. One short question tells you more than a rule about a country.',
          ],
          ask: ['r2'],
        },
        {
          id: 'bas',
          title: 'Tell your friend',
          teach: [
            'Now out loud. You have decided: your friend Bas starts on the bench on Sunday. He doesn’t know yet, and you are walking to your bikes together.\n\nGive the decision in your first sentence. He reacts, and you answer once more. Take what he says about your friendship seriously, and stay with your decision.\n\nDid you say yes or maybe at first? Put it right in your second answer: “I should have said this straight away: you’re starting on the bench.”',
          ],
          why: [
            'A friend doesn’t use an argument but the bond between you. That gets to you more than a good reason. Once you have practised it aloud, you recognise the moment.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Hey, captain! Top of the league on Sunday, I’m really up for it. I’m starting, right?',
              'We go back ten years, you and me. You know how much I want to start on Sunday.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'heldLine', 'calmPace'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'repair',
          title: 'When you were too hard',
          teach: [
            'Sometimes you really did lash out. If you’re not sure, ask first. Often it wasn’t that bad; why is in Projects, in the lesson “Assertive, not aggressive”.\n\nAre you sure? To repair it, say sorry and what you did, without a “but”, and what you will do differently next time. Your sorry is about the tone. The decision stands.',
          ],
          why: [
            'In one study, people judged written apologies from an invented job applicant. Admitting the mistake counted most, then offering to make it right (Lewicki and others, 2016). Apologies said aloud were not tested.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. After a lost match you say to Daan in the changing room: “You always take it easy out there.” It goes quiet. On Tuesday he trains, but he doesn’t say a word to you.\n\nYou still think he stood still three times in the second half after the team lost the ball.',
            ask: 'What do you say to Daan? And what do you leave out?',
            reveal: 'You take him aside: “Daan, on Sunday I had a go at you in front of everyone. I shouldn’t have done that, sorry. Next time I’ll come to you first.”\n\nThen you are quiet. He is allowed to have an opinion about it.\n\nWhat you leave out: “but you weren’t tracking back either”. That point may be right, and you may make it, just not in the same breath. Ask later: “Can I say something about the second half as well?”',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What teammates say: “I was gutted, but I’d rather hear it from you than read it on the team sheet.”',
      recall: [
        {
          q: 'On Saturday afternoon your friend Bas texts: “Am I starting tomorrow?” You have decided he starts on the bench. What do you text back?',
          hint: 'What does Bas know after your message, and what is he still counting on tonight?',
          options: [
            '“You’ll hear that in the changing room tomorrow, like everyone else.”',
            '“You’re starting on the bench. I’ll ring you in a minute to explain.”',
            '“I’d have loved to start you, but it went a bit differently this time.”',
            '“Probably not, but a lot can still happen, so do make sure you’re there.”',
          ],
          answer: '“You’re starting on the bench. I’ll ring you in a minute to explain.”',
          why: 'He asks and you already know, so he gets the answer. “Like everyone else” sounds fair, but it leaves him waiting for something that is settled. “Probably not” gives him hope that isn’t there.',
        },
        {
          q: 'You want to ask something of a board member who arranges the training times. Which sentences appreciate him without putting yourself below him? Select all that apply.',
          kind: 'all',
          hint: 'With each sentence, look at which of the two of you it is really about.',
          options: [
            '“Thanks for having the times ready before August again.”',
            '“Sorry to bother you, you must have better things to do.”',
            '“Your schedule meant I could tell everyone in time.”',
            '“I’m just the captain, so I’m sure you know best.”',
            '“Last year you found us a pitch at short notice. That helped.”',
          ],
          answers: ['“Thanks for having the times ready before August again.”', '“Your schedule meant I could tell everyone in time.”', '“Last year you found us a pitch at short notice. That helped.”'],
          why: 'These three name something he really did. The other two are about you, and make your question unimportant in advance. It sounds polite, but it is no use to him.',
        },
        {
          q: 'You ask a new teammate to do Saturday’s bar shift. He looks away: “I’ll see what I can do.” You know he rarely says no outright. The list has to be finished now. How do you get an honest answer?',
          hint: 'There are two things he could mean. After which sentence do you know which one it is?',
          options: [
            '“Is Saturday bad for you? Then I’ll find you another day.”',
            '“Take your time to think. I’ll hear tomorrow what it’ll be.”',
            '“So is that a yes or a no? You can just say so here.”',
            '“No problem, then I’ll ask someone else for Saturday.”',
          ],
          answer: '“Is Saturday bad for you? Then I’ll find you another day.”',
          why: 'You make it easy to say no: he just has to nod. Asking for a yes or a no works with someone who is direct himself; he may hear anger in it. Time to think fits when the list can wait. And by asking someone else you decide for him.',
        },
        {
          q: 'You are captain and have decided that your friend Bas starts on the bench on Sunday. He says: “We’ve been friends for ten years. Surely you can let me start?” What is the best answer to both: the match and your friendship?',
          kind: 'best',
          hint: 'Read each answer as if you were Bas. What do you hear about Sunday, and what about the two of you?',
          options: [
            '“This has nothing to do with friendship. I’m the captain now, and this is the decision.”',
            '“You’re right, it doesn’t feel good to me either. Let me see what I can move around.”',
            '“That’s why you’re hearing it from me, and before Sunday. You’re on the bench, and that stays.”',
            '“I get that you’re gutted, I would be too. My decision stands: you’re starting on the bench.”',
          ],
          answer: '“That’s why you’re hearing it from me, and before Sunday. You’re on the bench, and that stays.”',
          close: '“I get that you’re gutted, I would be too. My decision stands: you’re starting on the bench.”',
          why: 'Bas is also asking whether your friendship still counts. The best answer says it does: because he is your friend, you tell him yourself and in good time. Your decision stands. Saying you get that he is gutted is good too, but you could say that to any player.',
        },
        {
          q: 'You may have been too hard on a teammate on the pitch, but you’re not sure. Put the steps in the right order.',
          kind: 'order',
          hint: 'Which step makes no sense as long as you haven’t done another one?',
          items: [
            'Ask how it came across to him',
            'Acknowledge what he tells you, without a “but”',
            'Say what you will do differently next time',
          ],
          why: 'It may not have been that bad, so ask first. Then you acknowledge what he says, and only after that do you know what to do differently next time.',
        },
      ],
      practice: [
        {
          q: 'You snapped at a teammate for forgetting to wash the shirts. Washing is his job, and you play in them tomorrow. You want to make up for snapping, and the shirts must be clean. What do you say?',
          hint: 'You have two things to sort out: how you acted and what is needed tomorrow. Check that both survive.',
          options: [
            '“Sorry I snapped, but we really do need those shirts for tomorrow.”',
            '“Sorry, snapping wasn’t okay. I’ll wash the shirts myself tonight.”',
            '“Sorry, snapping wasn’t okay. We can talk about the shirts later.”',
            '“Sorry, snapping wasn’t okay. Will you wash the shirts for tomorrow?”',
          ],
          answer: '“Sorry, snapping wasn’t okay. Will you wash the shirts for tomorrow?”',
          why: 'Your sorry is about your tone, and your request still stands. After “but” he no longer hears the sorry. Talking later fits criticism that can wait; these shirts have to be washed tonight. If you take it over out of regret, you give away his job too.',
        },
      ],
      situation: {
        scene: 'Your friend Joris asks in the group chat if he is taking the penalties on Sunday. You have chosen Sam. Last week you also had a go at Joris on the pitch, and you two haven’t talked about it. You ring him.',
        ask: 'What do you say? Give the decision, and put right what still needs putting right.',
        model: 'Joris, I’d rather ring you than put this in the chat. Sam is taking the penalties on Sunday. (silence) And something else. Last week I had a go at you on the pitch. I shouldn’t have done that, sorry. Next time I’ll tell you after the match, just the two of us. (silence)',
        rubric: [
          'The decision about the penalties is in your first sentences, without a maybe',
          'You say what you did last week, without a “but”',
          'You keep the two apart: sorry for your tone, not for your decision',
        ],
      },
      sayIt: 'Say one decision aloud twice: to a friend in your team and to someone you hardly know. What stayed the same, and what changed?',
      terms: [
        { term: 'core', def: 'The decision or the question itself. It stays equally clear for everyone.' },
        { term: 'form', def: 'Everything around it: the place, the time, your tone. You fit that to the person.' },
        { term: 'repair', def: 'Saying what you did wrong and what you will do differently, without taking back your decision.' },
      ],
    },
    // ---- hedges ----
    {
      id: 'speak.words.spot',
      gist: 'A hedge, a shrinking word, a tag question or a needless sorry can make your message smaller. First you learn to hear them.',
      title: 'What shrinks your sentence',
      pre: [
        {
          q: 'You open a point in a meeting with “Sorry, this may be a silly question, but…” What does that do to what follows?',
          hint: 'Picture someone else starting like this. What do you expect from their question?',
          options: ['People pay closer attention, so it counts for more', 'It sounds less important before you have said it', 'Nothing, because listeners do not hear such words', 'It gets clearer, because you announce a question'],
          answer: 'It sounds less important before you have said it',
          why: 'You tell people up front that it is not worth much. They take that verdict with them before they hear the question.',
        },
      ],
      parts: [
        {
          id: 'reason',
          title: 'Why we soften',
          teach: [
            'A small word in your sentence protects you. If your idea turns out wrong, well, you did say “maybe”. And it does not sound pushy.\n\nThe listener gets something else: they cannot tell how sure you are or how much weight to give your point. In a study with a mock trial, speakers who used few hedges and hesitations came across as the most authoritative (Hosman and Wright, 1987). A meeting at work is a different setting, so take it as a pointer.',
          ],
          why: ['Your listener cannot see inside your head. Your words are how they judge how much your point deserves.'],
          ask: ['r0'],
        },
        {
          id: 'kinds',
          title: 'Four kinds',
          model: { id: 'speak.words.spot.kinds', after: 0 },
          teach: [
            'Four kinds to recognise:\n\n- Hedge: “maybe”, “I think”, “I guess”.\n- Shrinking word: “just”, “kind of”, “a quick question”.\n- Tag question: “right?” or “no?” after your own point.\n- Needless sorry: apologising when you did nothing wrong.\n\nNot every case does harm. What matters is whether your message gets smaller.',
          ],
          why: ['With a name for each kind you can hear what you are doing. Without one it sounds like normal talk and slips through.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'hear',
          title: 'Hear them in one sentence',
          example: {
            kind: 'worked',
            text: 'You are coaching an improvement team. Noor wants to bring up how long they wait for the forklift:\n\n“Sorry, I just have a tiny thing. I think we’re kind of waiting on the forklift quite a lot, right?”\n\nCount along: a sorry, shrinking words (“just”, “tiny”, “kind of”), a hedge (“I think”) and a tag question (“right?”). What is left is her point: “We often wait for the forklift.” It is shorter, and it sounds like something to pick up.',
          },
          ask: ['r2'],
        },
        {
          id: 'read',
          title: 'Read it with and without',
          teach: [
            'Read both versions aloud. Say the first the way you would rush it out, and the second with a short silence between the sentences.\n\nThen listen back to version two. Does your voice come down at the end of each sentence, or go up as if you were asking permission? More on that: How you say it, lesson “Sentence endings”.',
          ],
          why: ['On paper you see the words, but only aloud do you hear what they do to your voice. So you compare two versions of one point.'],
          voice: {
            kind: 'read',
            text: 'Version one. | Sorry, maybe a silly question, but could we just kind of keep track of the breakdowns, or is that too much? | Version two. | I want to keep track of the breakdowns. | I suggest we start on Monday.',
            seconds: 45,
            measure: ['pauses', 'pace', 'endings'],
            check: ['heardBack', 'fallEnd'],
            compare: 'none',
          },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'What you hear: “It was just a little idea, though.”',
      recall: [
        {
          q: 'A colleague says at the coffee machine: “I think maybe we should kind of look at that waiting time, I guess.” What is the risk?',
          hint: 'Say you have to choose what to pick up today. What does this sentence give you?',
          options: ['You cannot tell how serious it is and let it lie', 'You think he is already working on the waiting time', 'You hear criticism of your work and get defensive', 'You think it is urgent and drop your own work'],
          answer: 'You cannot tell how serious it is and let it lie',
          why: 'Four softeners in one sentence: you cannot hear whether this is urgent or a passing thought. So it stays on the shelf, which he did not want. One more “maybe” and it is a weather forecast.',
        },
        {
          q: 'Four sentences, each weakened in a different way. Which way is in which sentence?',
          kind: 'match',
          hint: 'For each one, ask what the speaker is trying to avoid or get.',
          pairs: [
            ['“It could be that the line runs late.”', 'Hedge: you keep your options open'],
            ['“Can I add a tiny thing?”', 'Shrinking word: you make your point small'],
            ['“We start Friday, yeah?”', 'Tag question: you ask for a yes afterwards'],
            ['“Sorry, I have the figures here.”', 'Sorry when you did nothing wrong'],
          ],
          why: '“Could be” lets doubt in, “tiny” makes the point smaller, “yeah?” asks for agreement, and the sorry apologises for simply doing your job.',
        },
        {
          q: 'You ask your project lead: “Sorry, could I maybe see the plan for next week, or is that a problem?” Which pieces can you leave out, so that you sound stronger and your question stays polite and complete? Select all that apply.',
          kind: 'all',
          hint: 'Take a piece out and read the sentence again. Do you lose information, or only hesitation?',
          options: ['“could I”', '“maybe”', '“sorry”', '“for next week”', '“or is that a problem?”'],
          answers: ['“maybe”', '“sorry”', '“or is that a problem?”'],
          why: 'Without those three pieces a good question is left: “Could I see the plan for next week?” “Could I” is simply polite, and without “for next week” he doesn’t know which plan you mean.',
        },
        {
          q: 'Four colleagues say something about the stock in the warehouse. Three of them weaken their sentence with a small word or a tail. In which sentence does that not happen?',
          hint: 'Leave out the small words in each sentence. Does it then sound firmer, or does nothing change?',
          options: ['The stock count is off again, right?', 'I think the stock count is off again.', 'The stock count is kind of off again.', 'Can we go over the stock count tomorrow?'],
          answer: 'Can we go over the stock count tomorrow?',
          why: 'This sentence simply says what someone wants and when; a question is not weak in itself. In the others, “right?”, “I think” and “kind of” add doubt about something the speaker has seen.',
        },
        {
          q: 'You have decided that you start on Monday. You tell the team: “We start on Monday, right?” How might the team take that?',
          hint: 'Listen to the last word. What does it ask of the team?',
          options: ['As a point that is already settled', 'As something still open for discussion', 'As a question whether they can hurry', 'As a job they now have to arrange'],
          answer: 'As something still open for discussion',
          why: '“Right?” asks for agreement, while the decision has been made. “We start on Monday” does say so. If you really are not sure of the day, “right?” is just a question.',
        },
      ],
      practice: [
        {
          q: 'In a narrow aisle you want to get past a colleague and say: “Can I just squeeze past?” What does “just” do here?',
          hint: 'Does this word make your request less clear or less worth asking?',
          options: ['It says you are unsure whether you want past', 'It is a hidden sorry for being in the way', 'It sounds friendly and the request stays clear', 'It asks the other person to agree with you'],
          answer: 'It sounds friendly and the request stays clear',
          why: 'This is ordinary politeness. The other person knows exactly what you want. So not every small word needs cutting.',
        },
      ],
      situation: {
        scene: 'On the shop floor you want to put something to the team leader about the handover between the morning and afternoon shift. You already hear yourself starting with “Sorry, just quickly, it may be nothing…”',
        ask: 'Say your point in two sentences, with none of the four kinds.',
        model: 'Information about breakdowns gets lost at the handover. I want ten minutes with you tomorrow to work out how we put it on the board.',
        rubric: ['You start with your point', 'You do not apologise or add a little question', 'You say what you want from the other person'],
      },
      sayIt: 'In twenty seconds, say which of the four kinds you hear most at work, with an example sentence.',
      terms: [
        { term: 'hedge', def: 'A word or phrase that shows you are not sure, such as “I think”.' },
        { term: 'shrinking word', def: 'A word that makes your point or question smaller, such as “just” or “kind of”.' },
        { term: 'tag question', def: 'A little question after your own point that asks for agreement, such as “right?”.' },
        { term: 'needless sorry', def: 'An apology when you have done nothing wrong.' },
      ],
    },
    {
      id: 'speak.words.swap',
      gist: 'First find the softener you use most, then swap it for silence, a plain verb or a thank you.',
      title: 'The same sentence, without it',
      pre: [
        {
          q: 'You often say “maybe”, “actually” or “sorry” when there is no need. It weakens your sentences and you want to stop. What is a handy first step?',
          hint: 'Say you start on Monday. What would get in the way of each step?',
          options: ['Try to cut five small words at the same time', 'Learn a list of bad words off by heart', 'Record yourself and count which word comes most', 'Talk more slowly so they disappear by themselves'],
          answer: 'Record yourself and count which word comes most',
          why: 'While you talk, you hardly notice which word you use most. A recording does show it, and then you can practise on that one word. Slowing down may help, but it does not tell you which word it is.',
        },
      ],
      parts: [
        {
          id: 'own',
          title: 'Find your own word',
          teach: [
            'Many people have a few fixed words. For one it is “just”, for another “right?”. You hardly hear your own habit words, because they come by themselves.\n\nSo take one word at a time: find what comes back most in a recording and work on that this week. This is practical experience, not a tested recipe.',
          ],
          why: ['You can watch one habit while you talk. Guarding everything at once takes so much attention that you lose your point.'],
          ask: ['r0'],
        },
        {
          id: 'first',
          title: 'Your first take',
          teach: [
            'In a project meeting you put forward your own idea: fix the weekly plan on Thursday from now on, not on Friday. Open it the way you would today, in about half a minute, without practising.\n\nListen back and count: hedges, shrinking words, tag questions, sorries. Write down what comes up most and how often, because the take is not kept.',
          ],
          why: ['You first capture how you talk now. Without that take you cannot tell later whether anything changed.'],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['heardBack', 'noShrink'],
            compare: 'none',
          },
          ask: ['r1'],
        },
        {
          id: 'swaps',
          title: 'Three swaps',
          teach: [
            'Three ways to swap a softener:\n\n1. Silence: where “so, um, maybe” was, say nothing for a moment.\n2. A plain verb: “I was kind of hoping to suggest” becomes “I suggest”.\n3. Thanks: “Sorry you had to wait” becomes “Thank you for waiting”.\n\nIf you did do something wrong, such as forgetting an appointment, then sorry belongs there.',
          ],
          why: ['If you only cut, the word often creeps back. With a fixed swap you know what to do in that spot.'],
          example: {
            kind: 'worked',
            text: 'Bram first opens like this: “I just had a little idea about line two. Maybe we could kind of keep track of the breakdowns?”\n\nListening back, he counts mostly shrinking words: “just”, “little” and “kind of”. His second take: “I suggest we log the breakdowns on line two for two weeks. We can start on Monday.” Then he is quiet.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'again',
          title: 'Once more, without it',
          teach: [
            'Record the same idea again. Pick one swap for your word beforehand. Stop after your request and leave the silence alone.\n\nCount the same kind as the first time and put the two numbers side by side. It need not be zero: fewer than last time is already a gain.',
          ],
          why: ['The same situation makes the two takes comparable. You then hear what you changed, not what the topic did.'],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'What you hear: “I never thought I said ‘just’ so much, until I started counting.”',
      recall: [
        {
          q: 'You want to lose the words that weaken your sentences. In a recording of yourself you hear “just” three times, “sorry” once and “maybe” once. What is the best thing to practise this week?',
          kind: 'best',
          hint: 'For each choice, ask how often you would really get to practise it this week.',
          options: ['Work on the sorry, because it stands out most', 'Keep an eye on the three words together', 'Tackle “just”, the word that comes up most', 'Wait until more takes show a pattern'],
          answer: 'Tackle “just”, the word that comes up most',
          close: 'Work on the sorry, because it stands out most',
          why: '“Just” comes up most, so practising it pays off most. If that one sorry weighs heavily in an important talk, it makes a good second.',
        },
        {
          q: 'You want to know how often you use words like “just” and “maybe”. Why do you record yourself and count afterwards, instead of while you are talking?',
          hint: 'Compare the two moments. What is different for you as the speaker?',
          options: ['While talking you need your attention for your point', 'On playback you hear how the other person took it', 'It takes a week of takes to have enough to count', 'You count fewer that way, which keeps you motivated'],
          answer: 'While talking you need your attention for your point',
          why: 'Talking, thinking and counting at once goes badly. Afterwards you can calmly hear what you did. Warning: afterwards you will hear them from everyone around you too.',
        },
        {
          q: 'You want to speak more clearly and hear yourself say these four sentences. What do you do with each one from now on?',
          kind: 'match',
          hint: 'For each one, ask whether something happened that truly calls for an apology, and what the core is.',
          pairs: [
            ['“I was maybe going to ask if…”', 'Say: “I’d like you to…”'],
            ['“Sorry for asking so much.”', 'Say: “Thanks for explaining.”'],
            ['“So yeah, um, sort of that.”', 'Stop after your point'],
            ['“Sorry, I forgot our appointment.”', 'Keep the sorry'],
          ],
          why: 'A detour becomes a plain verb, asking questions is no mistake and gets thanks, the trailing tail becomes silence, and a real mistake keeps its sorry.',
        },
        {
          q: 'You think: “Maybe we could just kind of sort the moulds by size?” But then nobody will listen. What is the strongest way to say it in the meeting?',
          hint: 'Say the team agrees. Does everyone know what is going to happen?',
          options: ['The moulds are a mess and that really has to change.', 'I suggest that from now on we sort the moulds by size.', 'Could we perhaps sort the moulds by size some time?', 'I think something has to be done about the moulds now.'],
          answer: 'I suggest that from now on we sort the moulds by size.',
          why: 'Your idea stays whole, without maybe or kind of. “That really has to change” and “something has to be done” sound firmer, but then nobody knows what you want. Say what you suggest, and stop.',
        },
        {
          q: 'You are practising to stop weakening your sentences. In your first recording you say “maybe” five times. In the second you say “maybe” once and “I guess” four times. What does that say about your progress?',
          hint: 'What does your listener hear when you say “I guess”?',
          options: ['A clear gain, because “maybe” is almost gone', 'A failure, because “maybe” is still in there', 'Impossible to say without a colleague’s take', 'Little, because you now hedge in other words'],
          answer: 'Little, because you now hedge in other words',
          why: 'With “I guess” you sound unsure too, so your sentences are still almost as weak. That one “maybe” is no problem. Next time, leave such words out: say “It takes three days” instead of “I guess it takes three days”.',
        },
      ],
      practice: [
        {
          q: 'At which moments does “sorry” belong? Select all that apply.',
          kind: 'all',
          hint: 'Where did someone else suffer because of something you did?',
          options: ['You ask a question in a project meeting', 'You sent the client the wrong file', 'You want to show your own figures', 'A colleague waited an hour because of your mistake', 'You disagree with a colleague’s idea'],
          answers: ['You sent the client the wrong file', 'A colleague waited an hour because of your mistake'],
          why: 'A mistake that hits someone else calls for an apology. Asking, showing figures or disagreeing is just your work.',
        },
      ],
      situation: {
        scene: 'The sponsor waited a few minutes while the projector started up. After that you want to suggest extending the pilot by a week.',
        ask: 'Open the conversation: what do you say about the wait, and how do you put your suggestion?',
        model: 'Thank you for waiting. I suggest we extend the pilot by a week, so the night shift takes part too. Can you agree to that?',
        rubric: ['You thank them for waiting instead of saying sorry', 'You put the suggestion with a plain verb', 'You stop after your question'],
      },
      sayIt: 'In half a minute, say which word you are going to swap and what for.',
      terms: [
        { term: 'habit word', def: 'A softener you use so often that you no longer hear it yourself.' },
        { term: 'swap', def: 'What you do instead of the softener: stay silent, use a plain verb or say thank you.' },
      ],
    },
    {
      id: 'speak.words.fair',
      gist: 'Keep a hedge on purpose: when you do not know, when you want input, or when you disagree.',
      title: 'When a hedge is right',
      pre: [
        {
          q: 'In a kaizen week you have an idea for a workstation and want the operators’ input first. Which opening fits?',
          hint: 'What do you want to happen after your sentence?',
          options: ['I measured this myself. Is everyone okay with it?', 'Sorry, it’s probably nothing, but I had an idea.', 'I have a first idea. What am I missing?', 'You know the workstation. Tell me what to do.'],
          answer: 'I have a first idea. What am I missing?',
          why: 'You say it is a first idea and ask what they see. That makes it easy for them to point out a problem. With “it’s probably nothing” they won’t take your idea seriously. And if you mention no idea at all, they have nothing to react to.',
        },
      ],
      parts: [
        {
          id: 'reasons',
          title: 'Three good reasons',
          teach: [
            'A hedge may stay when it says something true:\n\n1. You do not know: “I don’t know yet whether it’s the sensor.”\n2. You want input: “This is a first proposal.”\n3. You disagree and keep the talk open: “I think it’s different. How do you see it?”\n\nWhat you know for sure, you say without one. More on that: Leading projects outside your field, lesson “Communicating with stakeholders”.',
          ],
          why: ['A hedge tells people how sure you are and whether there is room. Remove a fair one and you sound surer than you are.'],
          ask: ['r0'],
        },
        {
          id: 'once',
          title: 'Once, with a reason',
          model: { id: 'speak.words.fair.once', after: 0 },
          teach: [
            'Say your hedge once, where the doubt is, next to what you do know.\n\nStacked: “I think it’s maybe kind of the supply?” Aimed: “On Tuesday the line waited two hours for material. I don’t know yet whether that happens often.”\n\nIn eleven studies on forecasts, advisers who said they were “not sure” were rated lower. Giving a range or a probability was not held against them (Gaertig and Simmons, 2018).',
          ],
          why: ['The listener can then see which part is solid and which is open. Pile up doubt and the solid part looks shaky too.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'decide',
          title: 'Record the firm version',
          teach: [
            'Kaizen week. You want the tool cart next to the machine. You measured the walking distance and today the call is yours.\n\nRecord the firm version in a few sentences: what happens, why, and from when. No tag question.',
          ],
          why: ['When the decision is yours and you have measured, a hedge only blurs it. People need to know what is different from tomorrow.'],
          voice: {
            kind: 'free',
            seconds: 30,
            measure: ['pauses', 'pace', 'endings'],
            check: ['noShrink', 'fallEnd'],
            compare: 'none',
          },
          ask: ['r2'],
        },
        {
          id: 'invite',
          title: 'Record the open version',
          teach: [
            'Same cart, another moment. The operators work with it daily and you want their knowledge before your verdict.\n\nRecord the open version: say what you saw, call your idea an idea, ask one open question and wait. One sentence saying it is still open is enough.',
          ],
          why: ['If your idea sounds like a decision, people often say less. If you want what they know, your words must leave room.'],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['heardBack', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'case',
          title: 'Your objection, half done',
          example: {
            kind: 'faded',
            text: 'Process engineering wants to bring in a new work instruction on Monday. You have seen step four go differently on the floor, but only with the morning shift.',
            ask: 'What do you say firmly, what do you leave open, and what do you ask?',
            reveal: 'Firm: “On the morning shift, step four goes differently from the instruction.” You saw that yourself. Open: “I don’t know whether the other shifts do it the same way.” Ask: “Can we check that before Monday?” The hedge sits in one place, on what you did not see.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear: “Just tell me what you do know and what you don’t.”',
      recall: [
        {
          q: 'You are talking with colleagues. Sometimes you leave something open because that is honest, sometimes you weaken your sentence for nothing. In which sentences is it honest? Select all that apply.',
          kind: 'all',
          hint: 'For each one, ask what the speaker does not yet know, or what they want from the other person.',
          options: ['“I don’t know yet if the valve is the cause.”', '“Sorry, I maybe just want to say something.”', '“This is a first draft, please add to it.”', '“I think I took that measurement myself.”', '“I think it works differently. What did you see?”'],
          answers: ['“I don’t know yet if the valve is the cause.”', '“This is a first draft, please add to it.”', '“I think it works differently. What did you see?”'],
          why: 'Those three say something true: you do not know, you want input, or you keep the talk open. So “I think” is not wrong in itself. You do know whether you measured it, and the sorry adds nothing.',
        },
        {
          q: 'Today your team lead has to tell management whether your pilot works. Lead time has fallen, but you have only been measuring for four days. What do you say?',
          hint: 'Which parts of what you know are solid, and which are not?',
          options: ['Lead time is going the right way, but don’t hold me to it.', 'The pilot works: lead time has already fallen in four days.', 'I won’t know until the pilot is finished, then I’ll report back.', 'Lead time fell; after four days I can’t tell if that holds.'],
          answer: 'Lead time fell; after four days I can’t tell if that holds.',
          why: 'Your lead hears what is solid, what is open and why. “Don’t hold me to it” shows doubt too, but not about what: that is no use in front of management. “The pilot works” turns four days into a result too soon. And waiting for the end holds back a fall in lead time that is needed today.',
        },
        {
          q: 'You have an idea for your department. You can put it firmly (“We are going to do it this way”) or openly (“What do you think?”). When is there most reason to be firm?',
          hint: 'Say someone asks: “Why?” What could you answer?',
          options: ['It is your decision and you have measured it', 'You think it is a good idea and believe in it', 'You expect criticism if you leave room', 'Others often find you too careful'],
          answer: 'It is your decision and you have measured it',
          why: 'You are allowed to decide and you know what it rests on. Believing in it is not a measurement, and if you expect criticism, that is a reason to ask first.',
        },
        {
          q: 'You asked the operators what is wrong with your idea: the tool cart next to the machine. One says: “Then it blocks the hatch.” You want a place that works for everyone. What do you say?',
          hint: 'After each reply, what happens to your idea, and to what the operator just said?',
          options: ['We’ll work around it, the shorter walk matters more.', 'Then we leave the cart, you know best.', 'I hadn’t seen that. Where could the cart go instead?', 'Good point, let’s look at that again on Monday.'],
          answer: 'I hadn’t seen that. Where could the cart go instead?',
          why: 'You use what they know straight away, and your idea stays on the table. Brush it aside and your question was not really open; drop it all and your measurement goes too.',
        },
        {
          q: 'On the morning shift you saw step four go differently from the new work instruction, which starts on Monday. Put your objection in a workable order.',
          kind: 'order',
          hint: 'What does the other person need first to follow the rest?',
          items: ['Say what you saw yourself', 'Say what you do not yet know about it', 'Ask what needs to happen before Monday'],
          why: 'First the fact, then where that fact ends, then the step. The other way round nobody knows what your doubt is about.',
        },
      ],
      practice: [
        {
          q: 'An operator proudly suggests a fix for the waiting on his line. You have measured that the waiting comes from supply. You want to be honest, but he should also keep thinking along with you. What is the best reply?',
          kind: 'best',
          hint: 'You want your measurement to stand and also to hear what they know.',
          options: ['That doesn’t tackle the waiting, the data points to supply.', 'Let’s try it on Monday, then we’ll see whether it works.', 'My data points to supply. Can you help me see what I’m missing?', 'Good idea. Shall we have a look at supply as well?'],
          answer: 'My data points to supply. Can you help me see what I’m missing?',
          close: 'That doesn’t tackle the waiting, the data points to supply.',
          why: 'Your judgement stays and there is room for what he knows and you do not. The flat no is clear and may suit a rush, but it shuts his knowledge out. “Good idea” or just trying it sounds kind, but hides your measurement.',
        },
      ],
      situation: {
        scene: 'An engineer asks whether you are sure the stoppages come from the changeovers. You measured for two days, and on those days they coincided.',
        ask: 'Answer with one aimed hedge.',
        model: 'On the two days I measured, the stoppages coincided with the changeovers. I don’t know yet if that is the cause. I want to measure for a week.',
        rubric: ['The fact stands without a softener', 'The hedge sits in one place, on what you do not know', 'You say what the next step is'],
      },
      sayIt: 'In half a minute, explain when you keep a hedge on purpose, with an example from your work.',
      terms: [
        { term: 'firm version', def: 'You say what happens and why, without asking for room.' },
        { term: 'open version', def: 'You put your idea as an idea and ask others for what they know.' },
      ],
    },
    {
      id: 'speak.words.range',
      gist: 'Give a senior a range, what it depends on and what would change your view, and hold it when they want one number.',
      title: 'Uncertain and firm',
      pre: [
        {
          q: 'The director asks what a new work sequence will save. You estimate 35 thousand euros a year if the night shift joins in, and 20 thousand if that fails. They will put this in the budget and should not get a surprise later. What do you say?',
          hint: 'What does the director need in order to decide well on it?',
          options: ['It could go up to 35 thousand euros a year', '20 to 35 thousand, it depends on the night shift', 'Hard to say, the number could still go either way', 'About 27,500 euros a year, on average'],
          answer: '20 to 35 thousand, it depends on the night shift',
          why: 'This tells him how sure you are and what it depends on. Give one number, and he thinks it is settled. With “up to 35” he only hears the most favourable amount.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Why not a bare number',
          teach: [
            'A number takes on a life of its own. Soon the budget says “30,000” without your “about”, and it is read as a promise.\n\nA range costs little trust. In British research, trust in a figure fell little or not at all when a range came with it. With “it could be somewhat higher or lower” it usually fell more (Van der Bles and others, 2020). That was about facts, such as unemployment, not about estimates of what is to come.',
          ],
          why: ['You know how loose the number is, the director does not. Without that, they decide on more certainty than there is.'],
          ask: ['r0'],
        },
        {
          id: 'build',
          title: 'Range, condition, date',
          model: { id: 'speak.words.range.build', after: 0 },
          teach: [
            'Say three things in one go:\n\n1. The range: “between 20 and 35 thousand a year”.\n2. What it depends on: “whether the night shift uses the sequence too”.\n3. What would change your view: “after three weeks of measuring at night I can narrow it”.\n\nThis is practice, not a proven formula.',
          ],
          why: ['A range alone leaves the director holding the uncertainty. With the condition and the next measurement they can act on it.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'push',
          title: 'When they push',
          teach: [
            '“Just the number.” A fair question: they have to fill something in. Then give a planning figure with its basis: “Plan on 20 thousand until I’ve measured nights.” Pick the careful end: the low one for savings, the high one for a lead time.\n\nDo not invent precision. If your best figure later goes round as a promise, put it right with the whole range.',
          ],
          why: ['If you give no number, someone else picks one. Name one with its basis and you decide what gets counted on.'],
          ask: ['r3', 'c0'],
        },
        {
          id: 'case',
          title: 'Quotes, half done',
          example: {
            kind: 'faded',
            text: 'In the steering group the client asks whether quotes will go out within five days next quarter. In your pilot team it took four to seven days. The second team switches over on the first of the month.',
            ask: 'What is your range, what does it depend on, and when will you know more?',
            reveal: '“In the pilot team a quote took four to seven days, so we did not always make five. Next quarter depends on the second team. They switch on the first of the month, and four weeks later I can narrow it.” You promise no “yes”, but you do give a picture.',
          },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Hold it',
          teach: [
            'Now the director in person. Answer each line aloud, about the work sequence: 20 to 35 thousand, the night shift, three weeks of measuring.\n\nGive range, condition and date. If they press on, give your planning figure with its basis and stop.',
          ],
          why: ['Under pressure a range soon turns into one number. If you have said it aloud before, the sentence is ready when they push.'],
          voice: {
            kind: 'reply',
            lines: ['What’s this going to save us? Just give me the number.', 'Okay. But this goes into the budget tomorrow. What can I hold you to?'],
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['heldLine', 'noShrink', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear: “Come on, just give me the number.”',
      recall: [
        {
          q: 'You estimate that an improvement will bring in 28 thousand euros a year, but that is not certain. The director has to know how uncertain the figure is, and still trust you. Which sentence fits?',
          hint: 'Say he has to plan with your sentence tomorrow. What can he allow for?',
          options: ['It’s 28 thousand, though it could be a bit higher or lower', 'It’s 28 thousand, but it could be between 20 and 35 thousand', 'It’s a good number, though I can’t say how high yet', 'It’s 28 thousand euros, you can simply count on that'],
          answer: 'It’s 28 thousand, but it could be between 20 and 35 thousand',
          why: 'Two figures show how far off it could be; “a bit higher or lower” does not. In British research such a vague line also cost more trust than a lower and upper limit in figures. That was about facts, so for an estimate it is a pointer, not proof.',
        },
        {
          q: 'The director asks what your new work sequence will bring in per year. You have an estimate, no fixed amount yet. In what order do you say these three things?',
          kind: 'order',
          hint: 'Start with the answer to their question and end with what is still to happen.',
          items: ['Name the lowest and the highest amount', 'Say what could make it turn out low or high', 'Say when you will have measured that and know more exactly'],
          why: 'He asked what it brings in, so he hears that first. Then he sees why you name two amounts. With a date he knows when he will hear more.',
        },
        {
          q: 'You told the director that a new work sequence will bring in 20 to 35 thousand euros a year. The figures are that far apart because you have not measured the night shift yet, and you said so. Which sentence helps them most next?',
          hint: 'What can they put in their diary from your sentence?',
          options: ['I’ll measure nights for three weeks and narrow it on the 14th.', 'I’ll keep an eye on the range and tell you if anything changes.', 'It may also be that we end up getting rather little out of it.', 'But it’s still an estimate, so please be careful with it.'],
          answer: 'I’ll measure nights for three weeks and narrow it on the 14th.',
          why: 'A measurement with a date gives them a moment to decide again. “Keeping an eye on it” promises nothing they can plan around.',
        },
        {
          q: 'You estimate that a new walking route saves 6 to 10 hours a week. The team leader says: “I have to put one number in the roster today.” If the saving is disappointing, they will be short of people. What is the best answer?',
          kind: 'best',
          hint: 'What will the team leader notice if it turns out differently?',
          options: ['I can’t give you one number, it stays a range.', 'Put in 8 hours, halfway between my two ends.', 'Put in 6 hours; I’ll measure and update it on the 14th.', 'Put in 10 hours, so the roster gets the most out of it.'],
          answer: 'Put in 6 hours; I’ll measure and update it on the 14th.',
          close: 'Put in 8 hours, halfway between my two ends.',
          why: 'You will probably make six hours, so the roster holds even if it disappoints, and the date says when you update it. The midpoint can be defended if upsides and downsides weigh the same, but then say so.',
        },
        {
          q: 'In your pilot a quote took four to seven days, and you told the client so. They ask: “So it will be four days?” Which replies stick to your range? Select all that apply.',
          kind: 'all',
          hint: 'Which answers stick to what was measured?',
          options: ['“Four was the fastest in the pilot, it ran up to seven.”', '“Yes, you can count on that.”', '“Plan on seven for now; I’ll update it in two months.”', '“Let’s hope for four days, I’ll do my best.”', '“No idea yet, we’ll see next quarter.”'],
          answers: ['“Four was the fastest in the pilot, it ran up to seven.”', '“Plan on seven for now; I’ll update it in two months.”'],
          why: 'Both stick to the measurement and give something to plan on; for a lead time, seven is the careful end. A “yes” promises the best outcome, and hoping or waiting gives the client nothing to plan on.',
        },
        {
          q: 'The director wants one figure for the budget. You say: “Count on 20 thousand until I have measured the night shift.” They lean back and say nothing. You stand by that figure. What do you do?',
          hint: 'Is there anything your answer still lacks?',
          options: ['Wait for them to respond', 'Add one more condition', 'Offer a higher number anyway', 'Ask whether that number is okay'],
          answer: 'Wait for them to respond',
          why: 'Your answer is complete. Another condition, a higher number or a request for approval makes it smaller again.',
        },
      ],
      practice: [
        {
          q: 'You said an improvement will bring in 20 to 35 thousand euros a year, if the night shift joins in. A week later a management memo says: “will bring in 35 thousand”. What do you do?',
          hint: 'Who is making decisions on that number in the meantime?',
          options: ['Wait and see if the number turns out right anyway', 'Explain it in your final report a month from now', 'Stress the uncertainty at the next meeting', 'Send the writer the range and the condition today'],
          answer: 'Send the writer the range and the condition today',
          why: 'A number that goes round becomes a promise. Correcting it at the source today costs little; later people have already counted on it.',
        },
      ],
      situation: {
        scene: 'In the corridor the plant manager asks how much downtime the new maintenance routine will save. You estimate 4 to 10 hours a month, depending on whether the spare parts are in stock.',
        ask: 'Answer with range, condition and date.',
        model: 'I estimate 4 to 10 hours less downtime a month. It depends on whether the spare parts are in stock. In six weeks I’ll have enough data to narrow it.',
        rubric: ['You give a range in figures', 'You name one thing it depends on', 'You say when you will know more'],
      },
      sayIt: 'In half a minute, say why a range with a condition helps more than a single number.',
      terms: [
        { term: 'range', def: 'A lower and an upper end between which you expect the result.' },
        { term: 'planning figure', def: 'One number to plan with for now, given with its basis and when you will update it.' },
      ],
    },
    // ---- disagree ----
    {
      id: 'speak.words.differ',
      gist: 'Disagreeing fits in two sentences: what you understand or share, then your view with one reason, without “yes, but”.',
      title: 'First acknowledge, then your view',
      pre: [
        {
          q: 'A colleague wants to move the daily start from seven to nine, because seven is so hectic. You think the night shift will be left out. After which reply is he most likely to hear your point?',
          hint: 'Imagine it was your idea. After which sentence would you still want to hear more from the other person?',
          options: [
            '“Yes, but at nine you won’t get the night shift in any more.”',
            '“You want a calmer start, so do I. By nine the night shift has left.”',
            '“Good idea, we can simply give that a try for a week and see.”',
            '“I don’t think you gave the night shift any thought in this plan.”',
          ],
          answer: '“You want a calmer start, so do I. By nine the night shift has left.”',
          why: 'He hears that his aim landed and where you see the problem. After “yes, but” or a reproach he starts defending his plan. “Good idea” hides what you think.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Two sentences',
          model: { id: 'speak.words.differ.two', after: 0 },
          teach: [
            'Disagreeing fits in two sentences. First what you understood from the other person or share with them. Then your view, with one reason.\n\n“Yes, but” does the first in one word and takes it straight back: people mostly hear what comes after “but”. This is practice, not proof.\n\nSo make it two separate sentences, with a short silence between them.\n\nIn a short no, “but” is fine. Here you want the other person to keep talking with you.',
          ],
          why: [
            'People listen to your view once they notice that theirs has landed. Otherwise they repeat their idea, and you repeat yours.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'share',
          title: 'First something that’s true',
          teach: [
            'The first sentence is not a polite warm-up. Say something you really understand or share, such as a shared aim: “You want the waiting time down. So do I.” If there is nothing you agree with, sum up what they want.\n\nIn an online experiment some of the writers were given four tips, such as: show understanding and find something you agree on. Readers with a different opinion rated their replies as more persuasive (Yeomans and others, 2020). The topics were social issues. The step to your work is ours.',
          ],
          why: [
            'You often share an aim even when you see the approach differently. Then the difference is about how to get there, and not about which of you is right.',
          ],
          ask: ['r1'],
        },
        {
          id: 'view',
          title: 'Then your view',
          teach: [
            'Now your sentence. Say what you would do differently and why: “I’d watch for an hour first, because I don’t know yet where the error starts.” Give one reason in those two sentences. Give three and they pick the weakest one to talk about.\n\nIf you are not sure about something, say so at that one spot.\n\nIs the other person senior to you? Then see the lesson “Disagreeing with someone more senior” in Projects.',
          ],
          why: [
            'A view that you offer as yours can be examined. A verdict on their plan has to be defended.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Samira wants every operator to fill in a checklist from tomorrow.\n\nFirst idea: “Yes, but they have so many forms already.”\n\nSentence one, what is true: “You want us to see errors before the client does, and so do I.”\nSentence two, your view: “I’d watch for a morning first, because I don’t know yet at which step it goes wrong.”\n\nThen quiet. Samira asks: “How long do you need?” Now you are talking about the approach.',
          },
          ask: ['r2'],
        },
        {
          id: 'hear',
          title: 'Hear what “but” does',
          teach: [
            'Read both versions aloud, with a short silence at each line. Listen back at the word “but”: how much do you still remember of the sentence before it?',
          ],
          why: [
            'On paper “but” looks like a small word. In your own voice you notice how it pushes the first half away.',
          ],
          voice: {
            kind: 'read',
            text: 'With but. | Yes, a form is handy, | but I don’t think it will work. | Without but. | You want to see the errors sooner, | and so do I. | I’d watch for an hour first, | because I don’t know yet where it goes wrong.',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'clearEnd', 'heardBack'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'own',
          title: 'Your turn, twenty seconds',
          teach: [
            'A colleague says: “Tomorrow we hang a board by the line with a target per hour.” You think the shift should have a say first.\n\nAnswer aloud in two sentences: what you understand or share, then your view with one reason. Then stop. One “I think” is fine: it is your view. If you hear a “but”, record it again.',
          ],
          why: [
            'Under a little pressure “yes, but” comes back by itself. You hear it in your recording, and mostly not in the middle of a talk.',
          ],
          voice: {
            kind: 'free',
            seconds: 20,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'thenQuiet', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'What colleagues say: “We saw it differently, and I still felt you had heard me.”',
      recall: [
        {
          q: 'Wouter suggests dropping the weekly meeting. You say: “Yes, but then nobody hears what is going on.” What is the best change?',
          hint: 'After your sentence, what does Wouter know about his own point?',
          options: [
            'Put your worry first, and say “yes” after it',
            'Swap the word “but” for “however”, which sounds calmer',
            'First say what he wants to achieve, then your worry',
            'Add two reasons, so that your worry weighs more',
          ],
          answer: 'First say what he wants to achieve, then your worry',
          why: '“Yes” alone does not show what you understood. Name his aim, such as less meeting time, and he can set your worry next to it. “However” is the same word in a suit.',
        },
        {
          q: 'A colleague wants to count stock with an app from now on. You see nothing in the plan. Which sentence do you start with, so that you are honest and he keeps listening?',
          hint: 'Which sentence stays true even if you think the plan is bad?',
          options: [
            '“What a clever idea, I would not have thought of that myself.”',
            '“If I get you right, you want to spend less time on counting.”',
            '“I do wonder whether you have thought about this long enough.”',
            '“That is definitely something we could look at together, I think.”',
          ],
          answer: '“If I get you right, you want to spend less time on counting.”',
          why: 'Summing up is not agreeing, so it works when you disagree too. A compliment you don’t mean makes your second sentence hard to believe.',
        },
        {
          q: 'A colleague wants to rearrange the whole warehouse this weekend. You think that is too much in one go, but you do want to help him along. You already said: “You want nobody to have to search any more.” What is the best thing to say next?',
          kind: 'best',
          hint: 'See which sentence gives a reason and also does something with what he wants.',
          options: [
            '“I’d start with one aisle, because then we’ll see on Monday if it works.”',
            '“I find your plan much too big, and I think you can see that yourself.”',
            '“I’d wait another week, because the evening shift hasn’t been told yet.”',
            '“There are plenty of reasons not to do this, I’ll email them tonight.”',
          ],
          answer: '“I’d start with one aisle, because then we’ll see on Monday if it works.”',
          close: '“I’d wait another week, because the evening shift hasn’t been told yet.”',
          why: 'With one aisle he can start this weekend, and you say why you want it smaller. Waiting a week has a good reason too, but it doesn’t move him forward yet. That answer is better if the evening shift would otherwise find nothing on Monday.',
        },
        {
          q: 'You practise a reply to a colleague’s plan and hear in your recording: “You want faster changeovers, so do I. I don’t like this.” What does the other person miss most?',
          hint: 'Imagine you are the other person. Which question would you ask now?',
          options: [
            'A compliment about him, so that your view lands less hard',
            'An apology for not being able to agree with him',
            'Your first sentence once more, just slower this time',
            'Why you don’t like it and what you would do',
          ],
          answer: 'Why you don’t like it and what you would do',
          why: 'Without a reason and another route he can only ask “why not?” or repeat his plan. A compliment or an apology gives him nothing to work with.',
        },
        {
          q: 'A colleague makes a proposal for the department and you respond. What does each of these sentences do?',
          kind: 'match',
          hint: 'Read each sentence right to the end. What does the other person know then that they didn’t before?',
          pairs: [
            ['“You are after more calm on the floor, and so am I.”', 'Names what you share'],
            ['“I’d ask the shift first, because they work with it every day.”', 'Gives your view with a reason'],
            ['“Good point, but that won’t work here.”', 'Takes the acknowledgement straight back'],
          ],
          why: 'The first two together are a whole answer. The third starts as acknowledgement, and “but” removes it before the other person gets anything from it.',
        },
      ],
      practice: [
        {
          q: 'You don’t yet understand why a colleague wants his plan. You will probably disagree. Put your steps in order.',
          kind: 'order',
          hint: 'Which step can’t you take before you have taken another?',
          items: [
            'Ask what he wants to achieve with it',
            'Give his answer back in your own words',
            'Say what you would do then, with one reason',
          ],
          why: 'Without his answer you have nothing to give back. And your view lands once he has heard that you understood him.',
        },
      ],
      situation: {
        scene: 'In a working session a colleague wants to send the client a new schedule today. You know that the delivery date of an important part is not fixed until Thursday.',
        ask: 'Say in two sentences that you see it differently.',
        model: '“You want the client to know quickly where they stand, and so do I. I’d send the schedule on Thursday, because the delivery date is fixed by then.”',
        rubric: [
          'Your first sentence names something you really understand or share',
          'Your second sentence says what you would do, with one reason',
          'There is no “yes, but” in it',
        ],
      },
      sayIt: 'Think of something you disagreed with this week. Say it aloud after all, in two sentences, with one reason and without “but”.',
      terms: [
        { term: 'yes, but', def: 'An opening that gives agreement and takes it back with the next word.' },
        { term: 'shared aim', def: 'What you and the other person both want, even if you see a different route.' },
        { term: 'your view', def: 'What you would do differently, put as your proposal, with one reason.' },
      ],
    },
    {
      id: 'speak.words.feedback',
      gist: 'Give feedback in four sentences, situation, behaviour, effect and request, within forty seconds and about what you saw.',
      title: 'Feedback in four sentences',
      pre: [
        {
          q: 'Femke marks actions on the board as “done” when they are not done yet. You are going to say something about it. Which sentence is hardest for her to wave away?',
          hint: 'Imagine Femke says: “It’s not that bad.” With which sentence can you point at something?',
          options: [
            '“You haven’t been taking that action board seriously lately.”',
            '“Everyone can tell that your mind is somewhere else.”',
            '“Action 12 said done, and the cabinet hasn’t been ordered yet.”',
            '“We need to have a word about the way you work in here.”',
          ],
          answer: '“Action 12 said done, and the cabinet hasn’t been ordered yet.”',
          why: 'She can check the board and the order. “Not seriously” and “mind somewhere else” are your judgement, and a judgement can be argued about for a long time.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Four sentences',
          teach: [
            'Feedback fits in four plain sentences: situation, behaviour, effect and request.\n\nYou may know the first three as SBI, with “impact” for the effect. That is explained in Projects, in the lesson “Feedback that lands”. Here you say it aloud, with a request as the fourth sentence. If you don’t get why he did it, ask that first.\n\nIt is close to “what I see, think and want” from the lesson “Soft, hard or clear”. The difference: you name the moment first, so they know what this is about.',
          ],
          why: [
            'With four fixed places you don’t have to search under pressure, and you notice when a fifth sentence creeps in.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'saw',
          title: 'Stay with what you saw',
          teach: [
            'Observable behaviour is what a camera would have seen or heard: “You came in at ten past seven.” Not “you’re sloppy” or “you don’t care”.\n\nKluger and DeNisi (1996) pooled many studies of feedback, in the lab and at work. On average it helped, but in over a third of cases performance got worse. It worked less well when attention moved from the task to the person. That this holds for your conversation too is our step.',
          ],
          why: [
            'He can do something about behaviour. With a judgement about who he is, his attention goes to defending himself and everything stays as it was.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'rest',
          title: 'Effect and request',
          model: { id: 'speak.words.feedback.rest', after: 0 },
          teach: [
            'The effect is something you saw happen or noticed yourself, not what “everyone” thinks. The request is one thing, with a moment.\n\nWarmth is fine if it is true and about them: “Your explanation of line 2 really helped the new operator last week.” Don’t use a sentence like that as wrapping. Say it because you mean it.',
          ],
          why: [
            'Without an effect they don’t see why you bring it up, and without a request they don’t know what you want from them tomorrow.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Koen came in after the start of the handover three weeks running.\n\nFirst idea: “Koen, this can’t go on, you’re never there.” He names one day he was on time, and your point is gone.\n\nSituation: “This is about Monday’s handover.”\nBehaviour: “You came in ten minutes after the start.”\nEffect: “The night shift had to explain the breakdown again for you.”\nRequest: “Will you be in at seven on Thursday?”',
          },
          ask: ['r3'],
        },
        {
          id: 'clock',
          title: 'Within forty seconds',
          teach: [
            'Read the four sentences aloud, calmly, with a silence at each line. They fit easily within forty seconds. If you have time left, don’t fill it.',
          ],
          why: [
            'Talking at length feels careful. With every extra sentence they find something else to respond to instead of your point.',
          ],
          voice: {
            kind: 'read',
            text: 'Koen, this is about Monday’s handover. | You came in ten minutes after the start. | The night shift had to explain the breakdown again for you. | Will you be in at seven on Thursday?',
            seconds: 40,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'pauseAtMarks', 'clearEnd'],
            compare: 'none',
          },
          ask: ['r4'],
        },
        {
          id: 'real',
          title: 'Now about an A3',
          teach: [
            'Now a round of Real life: your colleague’s A3 jumps straight to a solution, and he has yet to present it.\n\nSay your four sentences. Situation: when you read his A3. Behaviour: what he did and didn’t put on it. Effect: what you could not follow because of that. Request: one thing, with a time.',
          ],
          why: [
            'Work on paper seems safer to discuss than behaviour. Yet “your analysis is no good” is a judgement just as much as “you’re sloppy”.',
          ],
          drill: { id: 'real', promptId: 'work:w23' },
          ask: ['r5'],
        },
      ],
      said: 'What colleagues say: “It took under a minute, and I knew what to do differently on Wednesday.”',
      recall: [
        {
          q: 'This morning your colleague promised the client a report for Friday without checking with you. So you have to move your visit on Thursday. You raise it with him. Put your sentences in the right order.',
          kind: 'order',
          hint: 'Start with where and when. End with what he can do next time.',
          items: [
            '“This is about the talk with the client this morning.”',
            '“You promised the report for Friday without asking me.”',
            '“Because of that I have to move my visit on Thursday.”',
            '“Will you ask me first next time?”',
          ],
          why: 'First the moment, then what he did, then what it cost you, then what you ask. If you start with the request, he doesn’t know where it comes from.',
        },
        {
          q: 'You think a colleague reports sloppily and are going to give him feedback. You first want to say what he did, without your judgement. Which sentence do you choose?',
          hint: 'With which sentence can the two of you open something and check it?',
          options: [
            '“Your report last week really was rather sloppy.”',
            '“You haven’t been too careful about your report lately.”',
            '“In Friday’s report two of your totals did not match.”',
            '“I notice the quality of your report matters less to you.”',
          ],
          answer: '“In Friday’s report two of your totals did not match.”',
          why: 'You can point at two totals that don’t match. “Sloppy” and “not too careful” sound like observations, but they are your conclusion.',
        },
        {
          q: 'You gave a colleague feedback and he replies: “So you think I don’t care?” What probably went wrong?',
          hint: 'What does he think you were talking about: a moment or him?',
          options: [
            'Your sentence was about who he is, not what he did',
            'You spoke too briefly, so that he couldn’t follow you',
            'You gave no compliment first to soften the effect',
            'You asked no question, so he didn’t know what you wanted',
          ],
          answer: 'Your sentence was about who he is, not what he did',
          why: 'He talks about himself, so he heard a judgement about what he is like. A compliment first would not have changed that. Say what you saw after all, for example: “I mean that two totals were wrong on Friday.”',
        },
        {
          q: 'Your colleague was going to book a meeting room for a talk with a client and forgot. In your feedback you want to say what came of it. Which sentence is best to use?',
          hint: 'Which consequence did you go through yourself, and can he picture it?',
          options: [
            '“Everyone in the team finds that really very annoying.”',
            '“I stood in the corridor with four people from the client.”',
            '“That is not good for the mood and the trust in here.”',
            '“If this goes on, we are going to end up losing that client.”',
          ],
          answer: '“I stood in the corridor with four people from the client.”',
          why: 'This happened and you were there. You can’t back up “everyone”, and he can argue with you about the mood or a client who might leave.',
        },
        {
          q: 'You want to tell a colleague: “You signed without counting. We were six boxes short. It has been like this for months. Will you count before you sign this afternoon?” He should not get defensive. Which sentence do you drop?',
          hint: 'Which sentence is he likely to argue with you about?',
          options: [
            '“You signed without counting.”',
            '“We were six boxes short.”',
            '“It has been like this for months.”',
            '“Will you count before you sign this afternoon?”',
          ],
          answer: '“It has been like this for months.”',
          why: 'With this sentence it is suddenly about months, and he will start defending himself. The other sentences say what he did, what came of it and what you ask of him. He can use those this afternoon.',
        },
        {
          q: 'A colleague shows you his improvement plan on one sheet (an A3). You say: “You drew a new tool cart, but it doesn’t say why fitters walk so much now. Because of that I couldn’t follow the step.” Which request do you end with?',
          hint: 'After which request does he know what he will do this afternoon?',
          options: [
            '“Could you take a sharper look at the whole solution?”',
            '“Will you add today what you saw on the shop floor?”',
            '“Do you think the manager is going to believe this?”',
            '“Will you analyse things more thoroughly from now on?”',
          ],
          answer: '“Will you add today what you saw on the shop floor?”',
          why: 'Now he knows what to add and when: what he saw on the floor, today. That is just what his plan was missing. “Sharper” and “more thoroughly” don’t say what he should do.',
        },
      ],
      practice: [
        {
          q: 'You give a colleague feedback about the daily start, in four sentences. Which one is the situation, which the behaviour, which the effect and which the request?',
          kind: 'match',
          hint: 'First find the sentence that asks for something, then the sentence that only names a moment.',
          pairs: [
            ['“This is about Tuesday’s daily start.”', 'Situation'],
            ['“You talked over Priya.”', 'Behaviour'],
            ['“Her question about the schedule never came back after that.”', 'Effect'],
            ['“Will you let her finish on Thursday?”', 'Request'],
          ],
          why: 'Each sentence does one thing. If the behaviour sentence already holds a consequence or a judgement, take it out and move it to effect or drop it.',
        },
      ],
      situation: {
        scene: 'This month a colleague has cancelled a measuring session on the floor at the last minute three times. Yesterday you stood at the line alone, with an operator who had made time for it.',
        ask: 'Give your feedback in four sentences.',
        model: '“Yesterday at two we were going to measure together. You cancelled ten minutes beforehand in the chat. The operator had moved his break, and I stood there alone with him. Will you let me know a day earlier from now on if you can’t make it?”',
        rubric: [
          'You name one moment, not “often” or “lately”',
          'Your behaviour and effect are things you saw or noticed yourself',
          'You end with one request and then stay quiet',
        ],
      },
      sayIt: 'Think of something a colleague did this week that could have gone better. Say your four sentences aloud. Can you do it within forty seconds?',
      terms: [
        { term: 'situation', def: 'When and where it was, so that you talk about the same moment.' },
        { term: 'observable behaviour', def: 'What someone did or said, as a camera could have recorded it.' },
        { term: 'effect', def: 'What happened because of that behaviour, or what you noticed of it.' },
      ],
    },
    {
      id: 'speak.words.askortell',
      gist: 'Ask when they know something or can learn, tell when you know something that matters now, and never dress a verdict up as a question.',
      title: 'Ask or tell',
      pre: [
        {
          q: 'Your colleague Hidde plans a measurement on Friday afternoon. You know the line is down then. He can still move it today. What do you say to him?',
          hint: 'Which of you has something the other one doesn’t?',
          options: [
            '“The line is down on Friday afternoon, so you’d measure nothing.”',
            '“Do you yourself think Friday afternoon is a handy moment?”',
            '“How did you plan that measurement, and what will you watch?”',
            '“Fine, let me know after Friday what you have measured.”',
          ],
          answer: '“The line is down on Friday afternoon, so you’d measure nothing.”',
          why: 'You have a fact he lacks. A question makes him guess at something you can say in one sentence. “A handy moment?” is your opinion with a question mark.',
        },
      ],
      parts: [
        {
          id: 'choose',
          title: 'Choose per person and moment',
          model: { id: 'speak.words.askortell.choose', after: 0 },
          teach: [
            'Whether to ask or tell is a choice you make per person and per moment.\n\nAsk when they know something you don’t, when they have to learn to do it themselves, and when there is time. Tell when you have a fact they lack, when time is short, or when they ask for your view. If someone can get hurt, say it at once.\n\nWhich style suits whom is in Projects, in the lesson “Coach, direct or delegate”. This is practice, not proof.',
          ],
          why: [
            'A good question makes the other person think, and that takes time. Without that time, or without the knowledge, being asked feels like being tested.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'hidden',
          title: 'A question with a verdict inside',
          teach: [
            '“Don’t you think yourself that this is going a bit fast?” is not a question. It is a disguised opinion with a question mark. They hear the verdict and also have to guess what you want. That is worse than simply asking or simply telling.\n\nThe test: can you do something with any answer? If you want to hear just one, say it yourself: “I think this is too fast, because we haven’t seen the cause yet.”',
          ],
          why: [
            'Someone who notices there is a right answer starts hunting for it or digs in. Either way they stop thinking about the work.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'switch',
          title: 'Switch when it isn’t working',
          teach: [
            'If your choice isn’t working, make an open switch: do it differently, and say so.\n\nYou asked, and it stays quiet or goes round: “I’ll simply say what I see now.”\nYou told, and they start defending: “Maybe I’m missing something. What have you seen?”',
          ],
          why: [
            'When you say aloud that you are switching, it doesn’t feel like a trick question that ends in your opinion after all.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Nadia has built a screen with fourteen figures for the team leaders and shows it to them in an hour.\n\nYou ask: “What will a team leader do with this tomorrow morning?” She says: “Everything, just the whole picture.” You ask: “And which figure do they look at first?” She says: “Depends.”',
            ask: 'What do you do now, and what do you say?',
            reveal: 'Your questions are going round and time is short, so you switch openly:\n\n“I’ll stop asking and say what I see. I just spent a minute looking for the scrap. For the daily start I’d pick four figures.”\n\nThen a question that is really open: “Which four would you keep?” Any answer takes you further.',
          },
          ask: ['r3'],
        },
        {
          id: 'drill',
          title: 'First the question',
          teach: [
            'Now a round of Real life: a learner proposes an experiment that will clearly fail. You are the coach. There is time and a miss costs little, so you ask.\n\nAsk a question where you can do something with any answer, such as what they expect to see. Then stop and let them think.',
          ],
          why: [
            'An experiment that fails on a small scale can teach them more than your explanation. That depends on what it costs when it goes wrong.',
          ],
          drill: { id: 'real', promptId: 'work:w32' },
          ask: ['r5'],
        },
        {
          id: 'tell',
          title: 'Choose again',
          teach: [
            'You asked the learner what they expect, and they say: “It’ll be fine.” Then you hear that the experiment starts in an hour on a busy line. A mistake costs a whole shift of output.\n\nChoose first: another question, or tell? Then record what you say to them. If you switch, say so. Give what you want and your reason, and end with one real question, in case you are missing something. Then stop.',
          ],
          why: [
            'The same person can need a question on Monday and a clear sentence on Tuesday. What changed is the price of getting it wrong.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'clearEnd', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r4'],
        },
      ],
      said: 'What learners say: “I’d rather hear what you think than have to guess it from your questions.”',
      recall: [
        {
          q: 'A new colleague shows you a quote: “Shall I send it like this? The client is waiting for it.” You see that the total is wrong. What do you say?',
          hint: 'What do you already know, and what is he asking you for?',
          options: [
            '“What do you yourself think of the total at the bottom?”',
            '“Will you go through the total once more before sending?”',
            '“Let me do the total for you, then it can go out right away.”',
            '“Not yet: the total is wrong. Add up the lines once more.”',
          ],
          answer: '“Not yet: the total is wrong. Add up the lines once more.”',
          why: 'He asks if it is right, there is a hurry, and you see the error. So say what is wrong; he can fix it himself. If you ask what he thinks, he has to guess what you already know. If you take it over, he won’t know where it went wrong. A question fits when there is time.',
        },
        {
          q: 'Sometimes asking works better than saying at once what you think. In which situation does a question fit best?',
          hint: 'Where does the other person know more than you, with room left to think?',
          options: [
            'A team leader knows the breakdowns on his line better than you',
            'A trainee thinks he can measure here today, but it is the wrong place',
            'Your manager asks which of two plans you would choose',
            'You see a wrong figure, and the presentation starts in ten minutes',
          ],
          answer: 'A team leader knows the breakdowns on his line better than you',
          why: 'He has knowledge you lack, so ask for it. In the other three you know something that is needed now, or you are asked for your view. Then you just say it.',
        },
        {
          q: 'A colleague wants to bring in a new walking route tomorrow. The operators have not seen it yet, and you think that has to come first. What do you say?',
          hint: 'Imagine you are that colleague. After which sentence don’t you have to guess what is meant?',
          options: [
            '“Don’t you think the operators will have views on this?”',
            '“Fine, though I would have asked the operators first myself.”',
            '“Show it to the operators first, because they walk it.”',
            '“How do you think the operators will react to it tomorrow?”',
          ],
          answer: '“Show it to the operators first, because they walk it.”',
          why: 'You have a view, so say it, with your reason. The two questions tell him something is wrong and leave him guessing what. With “fine, though I would have…” he mostly hears fine, and the route simply starts tomorrow.',
        },
        {
          q: 'You told Wouter: “I think your schedule is too tight.” He has been explaining for two minutes why it all adds up, and you are getting nowhere. You want him to look at the schedule again instead of at you. What do you say?',
          hint: 'Telling got you a defence. What haven’t you tried yet?',
          options: [
            '“Count the days yourself, then you will see it doesn’t fit.”',
            '“Let me turn it round: where did you build in the most spare time?”',
            '“Do you notice you are mostly defending yourself now?”',
            '“Fine, we will notice if the first date is missed.”',
          ],
          answer: '“Let me turn it round: where did you build in the most spare time?”',
          why: 'Wouter is defending his schedule. A real question makes him look at it again, and if there is little spare time in it, he finds out himself. Tell him again that it doesn’t fit, and he defends himself again. Waiting doesn’t fix the tight schedule.',
        },
        {
          q: 'You are coaching a learner who wants to spend an hour at one workbench doing his steps in a different order. You expect it to fail, but you ask a question so that he learns from it. When would you simply tell him?',
          hint: 'Look for what changes in the situation itself, and not just in the conversation.',
          options: [
            'If a second coach also thinks that his sequence won’t work',
            'If he finds your question hard and needs a while to think',
            'If he has already shown the experiment to a few colleagues',
            'If a rush order is about to go through that same workbench',
          ],
          answer: 'If a rush order is about to go through that same workbench',
          why: 'Then a miss suddenly costs a lot, and the room to learn is gone. Someone agreeing with you still leaves it an expectation. And thinking is just what your question was meant to start.',
        },
        {
          q: 'Sometimes it is better to ask a colleague questions, sometimes better to say what you know. What do you do in each of these situations?',
          kind: 'match',
          hint: 'For each one, see who knows something the other misses, and how much hurry there is.',
          pairs: [
            ['An operator knows the machine better than you, and there is time', 'Ask and listen'],
            ['You have a fact your colleague misses, and it has to happen today', 'Tell it, with your reason'],
            ['You have asked questions for ten minutes and got nowhere', 'Say aloud: no more questions, this is what I see'],
          ],
          why: 'The choice follows from who knows what and how much time there is. And a choice that isn’t working may be changed.',
        },
      ],
      practice: [
        {
          q: 'You discuss a stop at station 3 with a colleague and want to know what happened. Some questions are really a judgement with a question mark behind it. Which sentences are real questions? Select all that apply.',
          kind: 'all',
          hint: 'Can you do something with any answer, or are you hoping for one?',
          options: [
            '“What did you see happen just before the stop?”',
            '“Isn’t your answer jumping to conclusions a bit?”',
            '“Why didn’t you just take the figures?”',
            '“Who was there when the belt stopped?”',
            '“Don’t you think the shift is going to hate this?”',
          ],
          answers: ['“What did you see happen just before the stop?”', '“Who was there when the belt stopped?”'],
          why: 'With these two any answer can take you further. The other three already hold the verdict: too hasty, forgot the figures, the shift is against it.',
        },
      ],
      situation: {
        scene: 'Tomorrow a colleague wants to name a saving in the steering group that he worked out from one week of data. He doesn’t ask you anything.',
        ask: 'Choose to ask or tell, say it, and think what you will say if it doesn’t work.',
        model: '“I’d rather tell you now than tomorrow: call it a first estimate, because we have measured just one week.” If he starts defending: “Maybe I’m missing something. What makes that week a normal one?”',
        rubric: [
          'When telling, your point comes first, with a reason',
          'There is no hidden verdict in your question',
          'You switch openly if the first choice doesn’t work',
        ],
      },
      sayIt: 'Think of a question you asked lately while you already knew the answer. Now say aloud what you really thought, with your reason.',
      terms: [
        { term: 'disguised opinion', def: 'A question where you want to hear just one answer.' },
        { term: 'real question', def: 'A question where you can do something with any answer.' },
        { term: 'open switch', def: 'Saying aloud that you are moving from asking to telling, or back.' },
      ],
    },
    {
      id: 'speak.words.badnews',
      gist: 'Put bad news first, after one warning sentence at most, then be quiet and don’t shrink it when the reaction comes.',
      title: 'Bad news first',
      pre: [
        {
          q: 'You have to tell team leader Ilse that her new lifting table arrives six weeks late. She has to change her planning because of it. How do you open?',
          hint: 'After which sentence does she know what changes for her?',
          options: [
            '“I have some less good news about your table. Got a minute?”',
            '“How do you yourself see the schedule at this point?”',
            '“Things aren’t going so well at your table’s supplier now.”',
            '“Your lifting table is late: 12 April instead of 1 March.”',
          ],
          answer: '“Your lifting table is late: 12 April instead of 1 March.”',
          why: 'She knows at once what changes. After any other opening she still has to guess what it means for her planning.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'The news first',
          teach: [
            'With bad news you want to explain first. Turn it round and put the news first: what changes, then why. “We can’t use last week’s measurement.”\n\nTwo American researchers showed 145 people made-up bad news, each time in two versions. Most of them valued clear and direct above all (Manning and Amare, 2017). They were only imagining the news. The step to your conversation is ours.\n\nReporting early is in Projects, in the lesson “Honest status”.',
          ],
          why: [
            'During a warm-up they sense something is coming and start guessing. They listen for where it is going, not to what you explain.',
          ],
          ask: ['r0'],
        },
        {
          id: 'warn',
          title: 'One warning sentence',
          teach: [
            'Sometimes one short sentence in front helps: “I have bad news about the schedule.” If the news follows at once, it still comes first.\n\nDo that when it touches them personally: their job, their name or something they promised. In the study people also chose a short buffer like this for news about a relationship or being fired, and not for facts such as a fire. That it helps with a promised date is practice, not proof.\n\nCan someone get hurt? Then skip it.',
          ],
          why: [
            'A warning gives them two seconds to sit down. Once it grows into a paragraph, it is a warm-up again.',
          ],
          ask: ['r1'],
        },
        {
          id: 'silence',
          title: 'Then silence',
          model: { id: 'speak.words.badnews.silence', after: 0 },
          teach: [
            'After the news you stop. Not the cause straight away, not your recovery plan, no “but the good news is”.\n\nThey are busy: with their diary, their boss, the client they promised something. What you say now they half hear. Count to five in your head. If nothing comes, ask: “Do you want the cause first, or what I suggest?”',
          ],
          why: [
            'Their first question tells you what hits them most. If you fill the silence, you answer questions they didn’t have.',
          ],
          ask: ['r2'],
        },
        {
          id: 'react',
          title: 'The first reaction',
          teach: [
            'Expect a first reaction: anger, disbelief, “is there really no way?”. Name what you hear: “I see this lands badly, you have given people that date.” Keep the news the same size. Don’t say “maybe it will be two weeks” because they are shocked.\n\nThen say what is fixed, what is still open and when they will hear more. Promise what you can deliver. More on such talks is in Projects, “Difficult conversations”.',
          ],
          why: [
            'If you shrink the news to save the mood, they plan on something that isn’t true, and you have to bring it again later.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. You made a mistake in a calculation: the saving is half what you said last week. The production manager has already put your figure in his plan.\n\nYou: “I have bad news about the saving. It is half what I said.”\nHim: “You can’t be serious. I have already sent that figure on.”',
            ask: 'What do you say now, and what do you leave out?',
            reveal: '“I see this is awkward, you have already shared it. It stays at half: I counted each shift twice. That is my mistake. The measurement itself is right. At four this afternoon you get the new figure on one sheet, to send on.”\n\nYou leave out: “maybe it won’t be so bad”, a long apology and how busy you were.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'say',
          title: 'Tell the sponsor',
          teach: [
            'Now aloud. The go-live of 1 March becomes 22 March, because the link with the stock system doesn’t work yet. The sponsor speaks, you answer.\n\nGive the news, with one warning sentence in front at most, and be quiet. After his reaction: name what you hear, keep the news the same size and say when he will hear more. You will have the new schedule on Friday.\n\nHadn’t you said the new date yet? Then open your second answer with it.',
          ],
          why: [
            'Saying the news is easy on paper. The hard moment is the second after his reaction, and you practise that by hearing it.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'You wanted to talk. I have ten minutes, so tell me: where do we stand?',
              'Hold on. I’ve already promised the board 1 March. That date has to stand.',
            ],
            seconds: 75,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'heldLine', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r4'],
        },
      ],
      said: 'What sponsors say: “I wasn’t happy, but I could act on it the same afternoon.”',
      recall: [
        {
          q: 'Tobias has rostered his people to learn to work with the new scanners. The trainer has dropped out. Which sentence puts the news first?',
          hint: 'With which sentence doesn’t he have to work out for himself what it means for him?',
          options: [
            '“The trainer for the scanners fell ill yesterday.”',
            '“The scanner training for your shift on Thursday is off.”',
            '“I have a suggestion for your roster for the next two weeks.”',
            '“The new scanners themselves are fine, they are ready to use.”',
          ],
          answer: '“The scanner training for your shift on Thursday is off.”',
          why: 'This is what changes for him. The sick trainer is the cause: true, and it comes after. With the suggestion and the working scanners he doesn’t even hear that something is off.',
        },
        {
          q: 'Sometimes you say before bad news: “I have some less pleasant news for you.” It gives the other person a moment to brace. With which news does that fit? Select all that apply.',
          kind: 'all',
          hint: 'For each case, ask: does it touch the person, and does something have to happen right now?',
          options: [
            'An operator is about to start work at a machine with a loose guard',
            'A team member hears that his temporary contract will not be renewed',
            'A colleague hears that the schedule won’t be printed until tomorrow',
            'A sponsor hears that the date he announced will not be met',
            'A colleague hears that his proposal for the client was turned down',
          ],
          answers: ['A team member hears that his temporary contract will not be renewed', 'A sponsor hears that the date he announced will not be met', 'A colleague hears that his proposal for the client was turned down'],
          why: 'A contract, an announced date and a rejected proposal touch the person. With the loose guard someone can get hurt: say it directly. A schedule that goes up a day late is a nuisance, but it isn’t about him.',
        },
        {
          q: 'You have just told Ilse that her lifting table arrives six weeks late. You could still explain a lot. You pause, and she says nothing either. You want to say what matters most to her now. What do you say?',
          hint: 'Who knows best at this moment what she needs?',
          options: [
            '“The maker of the table is still waiting for a part.”',
            '“It might still come a little sooner, I hope.”',
            '“What do you want to know from me first?”',
            '“Take your time, I’ll call you next week.”',
          ],
          answer: '“What do you want to know from me first?”',
          why: 'She knows best what she wants to hear now: the cause, her planning or something else. Start with the cause, and you choose that for her. “A little sooner” is hope without grounds, and a week’s wait leaves her alone with it.',
        },
        {
          q: 'You told the sponsor, who pays for your project, that handover will be three weeks late. He says: “Three weeks? Make it two.” That really can’t be done, but you want to keep him on your side. What is the best answer?',
          kind: 'best',
          hint: 'Watch two things: does the news stay the same size, and does he know what happens now?',
          options: [
            '“I see two would help you. It stays three, and on Friday I’ll show you where the time goes.”',
            '“It stays three weeks. I can’t deliver two, because the system doesn’t work yet.”',
            '“Two weeks will be tight, but I will do my very best to get somewhere close to that.”',
            '“I understand. Let’s say two to three weeks and see how things go over the coming time.”',
          ],
          answer: '“I see two would help you. It stays three, and on Friday I’ll show you where the time goes.”',
          close: '“It stays three weeks. I can’t deliver two, because the system doesn’t work yet.”',
          why: 'Two answers stick to three weeks. The best one also shows that you understand what he wants, and on Friday he can see for himself where the time goes. The shorter answer fits when he asks a third time and nothing is left to discuss.',
        },
        {
          q: 'You have to tell someone that the handover will be late. You practise out loud and hear: “The good news first: the tests are going fine. It’s just that the handover will be a bit later.” What is the problem?',
          hint: 'Write down what the other person knows for sure after these sentences, and what not yet.',
          options: [
            'The news comes after something good, and it sounds small and vague',
            'The cause is missing, and it belongs in your first sentence',
            'You mention the tests, and those belong in another conversation',
            'You don’t say that you are sorry about it for the other person',
          ],
          answer: 'The news comes after something good, and it sounds small and vague',
          why: '“It’s just” and “a bit later” make it small, and he doesn’t know how much later. You may mention the tests, after the news.',
        },
      ],
      practice: [
        {
          q: 'You have to tell a colleague something that will hit him hard, for example that his contract will not be renewed. Put the steps in the right order.',
          kind: 'order',
          hint: 'Which step can you take only after the other person has said or done something?',
          items: [
            'One sentence that you have bad news',
            'The news itself',
            'Silence until the first reaction',
            'Name what you hear from them',
            'Say what is fixed and when more follows',
          ],
          why: 'The warning goes before the news, and the silence draws out the reaction. You name it, and close with what holds now.',
        },
      ],
      situation: {
        scene: 'Your client has freed two operators for an improvement week starting on Monday, and the team leader has told his shift. On Friday afternoon you hear that you will be on another assignment that week.',
        ask: 'Phone the team leader. What do you say, also after his reaction?',
        model: '“I have bad news about Monday. I can’t run the improvement week.” (quiet) “I see this hits hard, you have already told your shift. I can’t change anything about Monday. On Monday at ten you will hear from me who can take it over, or when it can happen.”',
        rubric: [
          'The news comes first, after one warning sentence at most',
          'After the reaction the news stays the same size',
          'You say what is fixed and when he will hear more',
        ],
      },
      sayIt: 'Think of bad news you recently brought with a long warm-up. Say it again aloud: news first, then five seconds of silence.',
      terms: [
        { term: 'news first', def: 'Saying what changes before saying why.' },
        { term: 'warning sentence', def: 'One short sentence that says bad news is coming, followed at once by the news.' },
        { term: 'first reaction', def: 'What the other person says or does straight away, often disbelief, anger or bargaining.' },
      ],
    },
  ],
  // The set piece for gold: one recording of it that he rates himself (ui/spokencheck.js).
  setPiece: {
    task: 'Give your client or your team leader an update of about a minute on something you are working on now. Start with your core sentence, say only what the other person needs, and end with one request: who, what and when.',
    voice: { kind: 'free', seconds: 75, measure: ['pauses', 'pace', 'phrases'], check: ['coreFirst', 'noShrink', 'oneRequest'], compare: 'none' },
  },
};
