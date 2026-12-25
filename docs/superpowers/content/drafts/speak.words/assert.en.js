// speak.words (EN), topic "Assertive without being hard" (assert): four lessons, Basis to Expert.
// Sources, choices and doubts: assert.README.md. Contract: docs/superpowers/content/briefs/speak-words-contract.md.
export default {
  lessons: [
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
          q: 'You want to raise a problem and start with what you saw or heard yourself, not with what you make of it. Which sentences can you use for that? Pick every correct answer.',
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
          teach: [
            'A request fits in one sentence if it holds three things: who, what and when.\n\n“Could we have a look at the breakdown list some time?” sounds friendly, but nobody has to do anything. “Karin, will you complete the breakdown list for line 2 by twelve on Thursday?” is just as friendly, and now Karin can say yes or no. Either way, you know whether the list will be there on Thursday.',
          ],
          why: [
            'A vague sentence hands the work to the listener, who now has to guess whether you are asking, whom, and for when. If he guesses wrong, you both find out too late.',
          ],
          ask: ['r0'],
        },
        {
          id: 'refuse',
          title: 'A no people can hear',
          teach: [
            'A no fits in one sentence too: something kind that is true, a clear not, and one reason at most. “Nice of you to ask me, but I won’t be doing this, because my report is due on Friday.”\n\n“That’s going to be tricky” is a no to you and a maybe to the other person.\n\nWhy one reason is enough, and how to offer something else, is in Projects, in the lesson “Saying no and offering a trade”.',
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
            'You have asked, or you have said no. Now close your mouth and count to three.\n\nIt feels as if something is missing: “…but if it doesn’t suit you, I understand.” With those few words you take your own sentence back. The other person was simply thinking.\n\nWhat else silence can do is in “Silence as a tool”, in the module about your voice.',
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
          q: 'A colleague asks if you will run an extra workshop. After which answers does he know you won’t? Pick every correct answer.',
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
          q: 'As captain, you pick the team. A player wants to skip training for a month but still play every match. You won’t allow that, but you do want to keep him in the team. What is the best answer in one sentence?',
          kind: 'best',
          hint: 'Imagine he repeats your sentence to a teammate tonight. What does he say?',
          options: [
            '“Tricky, could you make half of the sessions instead, and we’ll see how it goes?”',
            '“I get it, but I don’t think the others will find skipping training very fair.”',
            '“I’d love to have you there, but I don’t pick anyone who misses a month of training.”',
            '“No, that won’t work, because with us, if you don’t train, you don’t play either.”',
          ],
          answer: '“I’d love to have you there, but I don’t pick anyone who misses a month of training.”',
          close: '“No, that won’t work, because with us, if you don’t train, you don’t play either.”',
          why: 'Two answers are a clear no. In the best one he also hears that you want him there, and that was your aim. The short no fits when he keeps pushing. With “the others” you pass your decision off on the team.',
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
          teach: [
            'Holding is not always right. Ask yourself: am I hearing something new, or the same thing with more pressure?\n\nThe same with more pressure, such as a compliment, “oh, come on” or “everyone does it”: hold.\nSomething else can go or move: trade.\nA fact turns up and your reason or your plan no longer stands: change your answer.\n\nHow to build a trade is in Projects, in the lesson “Saying no and offering a trade”. Here it is about the choice.',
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
          q: 'A colleague asked you a few times for an extra analysis. You said no, because collecting the data takes two days. Now it turns out the data is already there, so you want to do it after all. But he should not learn that pushing works with you. What do you say?',
          hint: 'What does he learn from your sentence for the next time you say no?',
          options: [
            '“The data is already there, I didn’t know that. Then I’ll do it, and you’ll have it on Thursday.”',
            '“Go on then, because it’s you. But this really is the last time I’m doing it this way.”',
            '“Okay, you win. I shouldn’t have made such a fuss about it in the first place, sorry.”',
            '“Fine, I’ll do the analysis. You’ve asked a few times now, so it must be important.”',
          ],
          answer: '“The data is already there, I didn’t know that. Then I’ll do it, and you’ll have it on Thursday.”',
          why: 'He hears that a fact changed your answer. Tell him he asked often enough, and he learns that pushing works with you. And there is no need for sorry: your first no was right, given what you knew.',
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
          q: 'You are captain, and your friend starts on the bench on Sunday. You tell him. What do you do the same as with any other player?',
          hint: 'Imagine two players later compare how it went. Which difference would be unfair?',
          options: [
            'The tone: as businesslike as with players you hardly know',
            'The place: in the changing room, with the whole team there',
            'The explanation: very short, or it looks like favouritism',
            'The message: the decision itself, and how clearly you say it',
          ],
          answer: 'The message: the decision itself, and how clearly you say it',
          why: 'The decision is the same for everyone. The tone, the place and the time you take may differ. Be businesslike with a friend, and it can feel like a punishment to him.',
        },
      ],
      parts: [
        {
          id: 'friend',
          title: 'Your friend on the bench',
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
            'Sometimes you really did lash out. If you’re not sure, ask first. Often it wasn’t that bad; why is in Projects, in the lesson “Assertive, not aggressive”.\n\nAre you sure? Then say sorry and what you did, without a “but”, and what you will do differently next time. Your sorry is about the tone. The decision stands.',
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
          q: 'You want to ask something of a board member who arranges the training times. Which sentences appreciate him without putting yourself below him? Pick every correct answer.',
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
          q: 'You ask a new teammate if he will do a bar shift at the club on Saturday. He looks away and says: “I’ll see what I can do.” You would rather have an honest answer than half a promise. What do you say?',
          hint: 'There are two things he could mean. After which sentence do you know which one it is?',
          options: [
            '“Is Saturday bad for you? Do say so, and I’ll look for another day.”',
            '“Great, I’ll put you on the list for Saturday. Thanks for helping us!”',
            '“Just be direct, that’s how we do it here. So is it a yes or a no?”',
            '“Fine, just let me know what it’ll be. I’ll hear from you before then.”',
          ],
          answer: '“Is Saturday bad for you? Do say so, and I’ll look for another day.”',
          why: 'Maybe this is his no, maybe he really will check his diary. You make it easy to say no, and then you will hear it. “Just be direct” asks him to talk the way you do.',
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
          q: 'You snapped at a teammate who had forgotten to wash the shirts. You want to put that right, but the shirts do have to be clean on Sunday and that is still his job. What do you say?',
          hint: 'You have two things to sort out: how you acted and what is needed on Sunday. Check that both survive.',
          options: [
            '“Sorry for how I acted, but you did forget them. They need to be clean on Sunday.”',
            '“Sorry, just leave the shirts. I’ll quickly wash them myself on Sunday morning.”',
            '“I’m sorry you experienced it that way. I’m counting on clean shirts on Sunday.”',
            '“Sorry, I snapped at you, and that wasn’t okay. Will you make sure they’re clean on Sunday?”',
          ],
          answer: '“Sorry, I snapped at you, and that wasn’t okay. Will you make sure they’re clean on Sunday?”',
          why: 'You say sorry for what you did, without a “but”, and your request still stands. With “but you did forget them” your sorry never reaches him. “You experienced it that way” makes it his problem.',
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
  ],
};
