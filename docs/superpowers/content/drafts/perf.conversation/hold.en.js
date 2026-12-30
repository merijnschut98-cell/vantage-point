// perf.conversation (English, draft): topic C3 Agreements and holding people to them, four levels.
// Basis (owner): whose action is this. Working knowledge (agree): an agreement that holds. Advanced (promise): not kept.
// Expert (peers): a team that holds each other to it, and you step back.
export default {
  lessons: [
    {
      id: 'perf.conversation.owner',
      gist: 'Give every action one name, one day and something you can see when it is done.',
      title: 'Whose action is this?',
      pre: [
        {
          q: 'At the end of a meeting about a leaking tap someone says: “We’ll look into it.” What will probably happen to the leak?',
          options: ['Nobody does it, because each thinks someone else will', 'The team leader picks it up, he was there', 'It gets done faster, because the whole meeting heard it', 'It comes back by itself on the board at the next meeting'],
          answer: 'Nobody does it, because each thinks someone else will',
          why: 'Without a name nobody feels addressed. The word “we” sounds like teamwork, but nobody starts tomorrow.',
        },
      ],
      parts: [
        {
          id: 'we',
          title: '“We’ll look into it”',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. You sit in on the daily meeting; the people do not work for you. The team leader hands out the work.\n\n“We’ll look into it” sounds fine, but it is still a vague action: no name goes with it. Everyone can think someone else will do it.',
            'You may ask about it, even as a guest. The sentence you say in the meeting: “Who makes sure this happens?” Ask it calmly, as a question and not as a reproach.',
          ],
          why: [
            'An action without a name sits there until someone happens to see it. Meanwhile everyone believes it is handled.',
            'A question about the action accuses nobody. It shows what is missing, and the group fills it in themselves.',
          ],
          simpler: [
            'Think of a student house. “We should put the bins out” leaves you with a full kitchen. “Will you put them out tonight?” does not.',
            'Think of dinner with friends. Everyone says someone should get more wine. Only when somebody asks who will, does anyone go.',
          ],
          ask: ['r0'],
        },
        {
          id: 'day',
          title: 'One name, one day',
          teach: [
            'An action has three things: one name, one day and something you can see when it is done. Not “Sara and Mark”, because each will wait for the other. Not “soon”, but a day.',
            '“Something you can see” is, for example, a list on the board or a part on the shelf. The sentence you say in the meeting: “What will be there on Thursday?”',
          ],
          why: [
            'With two names nobody is really the owner. With a day the other person knows when to start, and you know when to look.',
            'Something visible prevents an argument about whether it is done. You look at it together instead of talking about it.',
          ],
          simpler: [
            'Think of a parcel. “It will arrive soon” does not help. “Thursday at your front door” does, because you know where to look.',
            'Think of a birthday cake. If two people were meant to get it, you end up with none or two. One person, one day, and it is there.',
          ],
          ask: ['r1', 'c2', 'c3'],
        },
        {
          id: 'arrange',
          title: 'Making sure, or doing it',
          teach: [
            'The owner makes sure it happens. He need not do it himself: he may ask a colleague, order something or let someone else help. He is the one who knows where it stands.',
            'More on owners is in Plan (Roles and the sponsor) and in Run (Tracking and solving issues). The sentence in the meeting: “You make sure of it; who does the work?”',
          ],
          why: [
            'Someone who thinks being the owner means doing it all himself would rather say nothing. Then the action stays nameless.',
            'One person who knows where it stands is enough to spare you ringing around. The work itself can be shared.',
          ],
          simpler: [
            'Think of arranging a day out. One person makes sure there is a bus, but does not drive it himself.',
            'Think of a leaking tap in your rented house. You make sure it gets fixed; the plumber does the actual work.',
          ],
          ask: ['r2', 'c0', 'c1'],
          model: { id: 'perf.conversation.owner.arrange', after: 1 },
        },
        {
          id: 'example',
          title: 'Example: four vague actions',
          example: {
            kind: 'worked',
            text: 'This example is made up. A daily meeting in a workshop. At the end four vague actions are on the board. With the team leader you make them concrete; the table shows each action vague and clear.\n\nVague: “Check stock.” Clear: “Kees counts the bearings, Thursday, number on the board.”\nVague: “Call planning.” Clear: “Sara calls planning, today, new date on the job slip.”\nVague: “Make an instruction.” Clear: “Mark arranges the instruction, Friday, at the machine.”\nVague: “Have a look.” Clear: “Ahmed tests the pump, tomorrow, result in the log.”\n\nWhether the action then helped is in the lesson “Actions that really close”.',
          },
          pictures: [
            {
              id: 'perf.conversation.owner.table',
              alt: 'Table of four actions: vague in one column, clear with name, day and visible result in the other.',
            },
          ],
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “But we talked about that? I thought you were doing it.”',
      recall: [
        {
          q: 'At the end the team leader says: “We really must sort that out.” You may think along. What do you say?',
          options: ['“Good point. I’ll note it, done.”', '“Good point. I’ll pick up that action myself, then it’s sorted.”', '“Good point. Whose name goes down next to that action?”', '“Good point. Next week we can have another look at it together in the meeting.”'],
          answer: '“Good point. Whose name goes down next to that action?”',
          why: 'Putting it on the list does not yet say who will do it. Take it yourself and the consultant does the crew’s work. Putting it off leaves it lying.',
        },
        {
          q: 'The action board says: “Sara and Mark: check pumps, this week.” Next week you want to be able to see whether it was done. Which line is best to write for that?',
          options: ['“Sara and Mark: look at the pumps together, done by Friday.”', '“Crew: check pumps, Friday, result on the board.”', '“Sara: check pumps, this week, as soon as it is quiet.”', '“Sara: check pumps, Friday, result on the board.”'],
          answer: '“Sara: check pumps, Friday, result on the board.”',
          why: 'With two names or with “crew” each can wait for another. “As soon as it is quiet” does not say when you look.',
        },
        {
          q: 'A broken pump is on the action board. You ask Kees to own that action. He says: “I can’t own it, I can’t fix that pump myself.” What do you say?',
          options: ['“Then we’ll find someone in the crew who can fix that pump himself.”', '“You needn’t fix it. Can you make sure it happens and know where it stands?”', '“I get it. I’ll put my own name next to it for now.”', '“Come on, with a bit of effort you can surely fix it yourself, and then the action is done too.”'],
          answer: '“You needn’t fix it. Can you make sure it happens and know where it stands?”',
          why: 'Owning is not the same as repairing it yourself: an owner makes sure it happens and knows where it stands. Put your name on it and it is no longer the crew’s, and pushing turns a question into a reproach.',
        },
        {
          q: 'There are five lines with agreements on the action board. For which ones can you check later whether it really happened? Choose all that apply.',
          kind: 'all',
          options: ['“Kees counts the filters, Wednesday, number on the board.”', '“The crew will keep filters in mind at the meeting.”', '“Sara arranges the new label, Friday, on the machine.”', '“Filters get checked as soon as possible.”', '“Mark and Ahmed sort out the delivery.”'],
          answers: ['“Kees counts the filters, Wednesday, number on the board.”', '“Sara arranges the new label, Friday, on the machine.”'],
          why: 'Those two have one name, a day and something to see. “The crew”, “as soon as possible” and two names leave open who and when.',
        },
      ],
      practice: [
        {
          q: 'In the daily meeting Sara says: “We’ll do that.” The team leader looks at you. What do you say?',
          options: ['“Say clearly what you mean, we can’t work with an action like that.”', '“Fine, sorted then.”', '“I’ll keep out of it, it’s your own meeting and action.”', '“Which of you is the owner of that one?”'],
          answer: '“Which of you is the owner of that one?”',
          why: 'A sharp tone puts Sara on the defensive, and assuming it works out leaves the action nameless. Looking away does not help the team leader.',
        },
        {
          q: 'In the meeting you ask who will take on an action. Mark says: “Me, but I don’t know when I’ll manage.” What do you say now?',
          options: ['“Pick a day when you can show something, even if it isn’t finished.”', '“No problem, just do it whenever you have time for it, we’ll see how it goes.”', '“Then the action must be done tomorrow, or it slips.”', '“Then someone else had better take the action, someone who does know a day.”'],
          answer: '“Pick a day when you can show something, even if it isn’t finished.”',
          why: 'Without a day nothing comes. Impose a day or find someone else and you take the choice away from Mark, who knows his own week.',
        },
        {
          q: 'After a meeting four vague lines are on the board. Match each line with what it lacks.',
          kind: 'match',
          pairs: [
            ['“There will be a new cart on Friday.”', 'A name'],
            ['“Kees emails the supplier a photo of the damage.”', 'A day'],
            ['“Sara looks at the instruction on Friday.”', 'Something to see'],
            ['“We’ll look at it as soon as possible.”', 'All three'],
          ],
          why: 'Every action needs a name, a day and something visible. What is missing, you ask out loud.',
        },
        {
          q: 'You spot something broken that a team leader’s crew has to sort out. He says: “You saw it, just put your name on it on the action board.” What do you say?',
          options: ['“Fine, I’ll arrange it myself, I know about this work anyway.”', '“I won’t, that work belongs to your crew and not to me.”', '“Happy to think along. Who in your crew will make sure of it?”', '“Put both our names down and we’ll see who does the action and when it happens.”'],
          answer: '“Happy to think along. Who in your crew will make sure of it?”',
          why: 'With your name on it the crew stops watching. A flat no costs goodwill, and with two names nobody really feels responsible.',
        },
      ],
      situation: {
        scene: 'As a junior consultant you sit in on the daily meeting of a maintenance crew. Team leader Ingrid closes with: “That rattling fan, we’ll look into it.” Nobody writes anything down.',
        ask: 'What do you say?',
        model: '“Before we finish: who makes sure someone looks at that fan, and what will be there on Thursday? Ingrid, who in the crew would you ask?”',
        rubric: [
          'Asks for a name and a day',
          'Asks what will be there to see',
          'Lets the team leader and crew choose',
        ],
        pushback: {
          lines: [
            'Does it all have to be so formal?',
            'We know perfectly well who does it.',
          ],
          model: 'It needn’t be formal, one line on the board is enough. If everyone already knows, adding the name takes ten seconds. And whoever is not here tomorrow can see it too.',
          rubric: [
            'Keeps it small',
            'Explains what the name brings',
            'Does not push as a reproach',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you recognise an action that really belongs to someone.',
      terms: [
        { term: 'Owner', def: 'The one person who makes sure it happens and knows where it stands.' },
        { term: 'Vague action', def: 'An action without a name, a day or something to see.' },
      ],
    },
    {
      id: 'perf.conversation.agree',
      gist: 'Ask directly, check time, ability and permission, and make an honest no possible.',
      title: 'Making an agreement that holds',
      pre: [
        {
          q: 'You ask a mechanic for something by Thursday. Which answer can you rely on least?',
          options: ['“Thursday won’t work, but Friday after lunch will.”', '“Yeah sure, it’ll be fine.”', '“Yes, if it’s in.”', '“I’ll have to check that with my team leader first.”'],
          answer: '“Yeah sure, it’ll be fine.”',
          why: 'A yes without a day or condition says little about what will happen. A no, a condition or checking first are more honest.',
        },
      ],
      parts: [
        {
          id: 'direct',
          title: 'Ask directly',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. You ask people for things they agree with you; they do not work for you.\n\nAsk by name and with a day: “Ahmed, can you have the count ready on Tuesday?”',
            'Then be quiet. Silence gives him time to think. Fill it with “it needn’t be perfect” and you withdraw the question. More on keeping quiet is in the lesson “Silence as an instrument”.',
          ],
          why: [
            'A question to the whole group gets a nod. A question to one person asks for a real answer.',
            'Someone who talks on immediately never hears the answer. A few seconds of silence feel long, and the other person uses them.',
          ],
          simpler: [
            'Think of moving house. “Who can help?” in the group stays silent. “Sam, can you do Saturday at ten?” gets an answer.',
            'Think of a marriage proposal. After the question you wait. Talk on and nobody knows any more what was asked.',
          ],
          ask: ['r0'],
        },
        {
          id: 'check',
          title: 'Time, ability, permission',
          teach: [
            'A yes is only worth something if three things hold. Does he have the time? Can he do it, that is, does he know how? And may he, for example from his team leader or in a system?',
            'Ask each briefly: “Does this fit your week?”, “Have you got what you need?”, “Does someone have to approve this?” When it is about his hours, his team leader decides, not you and not he alone.',
          ],
          why: [
            'People say yes out of politeness. These three questions bring up the ordinary reasons why a yes still fails.',
            'A yes that the team leader later reverses costs you both. So ask him beforehand.',
          ],
          simpler: [
            'Think of asking a babysitter. Is she free, can she handle a baby, and may she stay out until eleven? Only then you have a sitter.',
            'Think of asking to borrow a car. It must be at home, spare for the day, and his to lend.',
          ],
          ask: ['r1', 'c0', 'c2'],
        },
        {
          id: 'no',
          title: 'An honest no is a gain',
          teach: [
            'Make it easy to say no now: “If it doesn’t fit, I’d rather hear it now than on Thursday.” A no now leaves time for another day or another way. Keeping quiet and not delivering leaves none.',
            'If he says no, ask what would work. Do not push until he says yes after all: that yes will not hold. More on saying no is in Negotiating and holding your ground (Saying no and offering a trade).',
          ],
          why: [
            'Someone who has to say yes to get rid of you will not do it. The agreement then exists only on paper.',
            'With a no on the table you can trade, move or ask the team leader together. With silence you cannot.',
          ],
          simpler: [
            'Think of a dinner. You would rather hear on Tuesday that a friend cannot come than sit beside an empty chair on Saturday.',
            'Think of a builder who honestly says he can only come in three weeks. Annoying, but you can plan around it.',
          ],
          ask: ['r2', 'c1'],
          model: { id: 'perf.conversation.agree.no', after: 1 },
        },
        {
          id: 'if',
          title: '“If Wednesday fails”',
          teach: [
            'Think through the if-then beforehand: “If the part is not in on Wednesday, what will you do?” He picks the step, for instance phoning or doing other work first.',
            'Research, mostly on personal goals such as exercise or health, found that such an if-then thought out in advance helps people do what they meant to. That it holds for work agreements too is our own step.',
          ],
          why: [
            'A setback you have talked about beforehand is no surprise. He need not invent what to do on the spot.',
            'A step he thinks up himself usually fits his work better than one you dictate. So ask for his step, do not give it.',
          ],
          simpler: [
            'Think of a walk. You agree: if it rains, we go the next day. Then nobody hesitates on the day.',
            'Think of running. Someone who knows beforehand that rain means the treadmill will skip the planned training session less often.',
          ],
          ask: ['r3'],
          model: { id: 'perf.conversation.agree.if', after: 1 },
        },
        {
          id: 'repeat',
          title: 'Have it said back',
          teach: [
            'Ask him to say the agreement back: “Can you tell me what we agreed, so I know I put it well?” That way any mistake lies in how you explained it, not in him.',
            'If you hear something else than you meant, correct it at once. Then write it where he can see it. Saying it back is a habit from practice; that it gets more agreements kept is not proven.',
          ],
          why: [
            'Two people can hear different things in one conversation. Saying it back shows that before a week is lost.',
            'Saying it is about your own explanation keeps it from feeling like a test. Otherwise it sounds as if you do not trust him.',
          ],
          simpler: [
            'Think of an order in a café. The waiter repeats it, and you hear in time that your tea became coffee.',
            'Think of an address over the phone. You read it back to the caller, because one digit is easily misheard.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. You ask Sara, a planner, for the parts list.\n\nYou: “Sara, can you send me the parts list on Thursday?” You wait.\nSara: “I think so.”\nYou: “Does it fit your week, have you got the data, and should your team leader know?”\nSara: “I have the data. Kees will need to be fine with it.”\nYou: “Then I’ll ask Kees today. And if it turns out on Wednesday that it won’t work?”\nSara: “Then I’ll ring you.”\nYou: “Could you say it back? Then I know I put it well.”',
          },
          ask: ['r4', 'r5', 'c3'],
        },
      ],
      said: 'What you hear in projects: “He said yes, didn’t he? Then he should have done it.”',
      recall: [
        {
          q: 'You want Sara to send the fault list by Tuesday. Which sentence fits best?',
          options: ['“Can someone send that list Tuesday?”', '“Sara, while you’re at it, that fault list will surely turn up some time this week, right?”', '“Sara, can you send me the fault list on Tuesday?”', '“Sara, I need that list on Tuesday, I’m counting on it.”'],
          answer: '“Sara, can you send me the fault list on Tuesday?”',
          why: 'Nobody feels asked by “someone”. A vague request gets a vague yes, and saying you count on it is an order without a question.',
        },
        {
          q: 'You ask Ahmed to count something before Tuesday. He says yes. Which questions show you whether he can really manage it? Choose all that apply.',
          kind: 'all',
          options: ['“Does this fit your week?”', '“Do you know how the count is done?”', '“Do you find the count important enough?”', '“Does your team leader need to approve this?”', '“You really will do this, won’t you?”'],
          answers: ['“Does this fit your week?”', '“Do you know how the count is done?”', '“Does your team leader need to approve this?”'],
          why: 'Time, knowing how and permission are about the task itself. “Important enough” and “you really will” ask for a promise, not for a fact.',
        },
        {
          q: 'You ask Kees to spend half an hour with you on Tuesday. He says: “Tuesday’s no good, I have three breakdowns waiting.” What do you say?',
          options: ['“Come on, it’s just half an hour, that’ll fit your week.”', '“Shame. Then I’ll ask someone else in the crew.”', '“Put it on Tuesday anyway, we’ll see.”', '“Good that you say so. Which day does work?”'],
          answer: '“Good that you say so. Which day does work?”',
          why: 'Pushing gets a yes that will not hold. Going to someone else at once teaches that no is risky, and planning it anyway makes the date false.',
        },
        {
          q: 'On Friday Mark will pull figures for you from a system that is sometimes down. You want to agree an if-then now: what he does if that happens. What do you ask?',
          options: ['“Say the system is down on Friday, what will you do then?”', '“You’ll let me know if it goes wrong on Friday, won’t you?”', '“Shall we agree that you simply wait until it works again?”', '“The system won’t be down again on Friday, I hope?”'],
          answer: '“Say the system is down on Friday, what will you do then?”',
          why: 'He thinks up his own step. “You’ll let me know” does not say what he does, waiting is no step, and hoping is no plan.',
        },
        {
          q: 'You want to know whether you both agreed the same thing. What do you say?',
          options: ['“Repeat what I said, so I know whether you were listening.”', '“What will you do now, as you see it? Then I hear if I was clear.”', '“That’s clear, isn’t it? Then I needn’t say more about the agreement.”', '“I’ll email you the agreement, then it’s on paper.”'],
          answer: '“What will you do now, as you see it? Then I hear if I was clear.”',
          why: '“Whether you were listening” sounds like a test. “That’s clear” gets a nod, and a later email comes too late to spot a misunderstanding.',
        },
        {
          q: 'You ask Sara to make a list of spare parts before Friday. She says: “Yes, if my team leader is fine with it.” The team leader is not there. What do you do?',
          options: ['Ask the team leader for approval and then agree the day', 'Put it on the board, Sara said yes', 'Ask Sara to make the list without telling the team leader', 'Make the parts list yourself, then it is there quickly'],
          answer: 'Ask the team leader for approval and then agree the day',
          why: 'Her hours belong to her team leader. Without approval the action hangs loose, going round him costs trust, and doing it yourself is not your role.',
        },
      ],
      practice: [
        {
          q: 'You ask Ahmed for the count by Tuesday. He says: “Yes, fine.” What do you say?',
          options: ['“Great, I’ll see the count turn up on Tuesday then. Good luck with it!”', '“Are you sure? I don’t want to sit in Tuesday’s meeting with empty hands.”', '“Good. Does it fit beside your usual work, and do you have what you need?”', '“Lovely, then I’ll put your name on the board with an exclamation mark.”'],
          answer: '“Good. Does it fit beside your usual work, and do you have what you need?”',
          why: 'A bare “yes” says little. Pressing for “sure” or adding an exclamation mark puts on pressure without telling you anything.',
        },
        {
          q: 'Ahmed agreed to count something before Tuesday. Now he says: “Honestly, I don’t know how to do that count.” What do you say?',
          options: ['“Then I’ll ask Mark. He is sure to know how that count is done.”', '“You could have said so sooner, we had already agreed on Tuesday for it.”', '“Look in the folder, the count is probably described there.”', '“Shall we do it together once, before Tuesday? When do you have time?”'],
          answer: '“Shall we do it together once, before Tuesday? When do you have time?”',
          why: 'He dares to say what he cannot do. Punish that or pass it on, and next time you get a false yes.',
        },
        {
          q: 'You ask three people for a task and get three different answers. Where is the problem in each answer?',
          kind: 'match',
          pairs: [
            ['“I’m full this week.”', 'He has no time for it'],
            ['“I’ve never done that.”', 'He does not know how to do it'],
            ['“My team leader has to approve that.”', 'He cannot decide it himself'],
          ],
          why: 'Each problem needs another step: another day, doing it together, or bringing in the team leader.',
        },
        {
          q: 'You ask a colleague to do something and want the agreement to work out. Put the steps in the right order.',
          kind: 'order',
          items: ['Ask him by name and give a day', 'Check the request is workable: time, ability and permission', 'If it is workable, have him plan for that day going wrong', 'Have him say back the whole agreement, plan included'],
          why: 'First there is a question, then a workable yes, then the plan for setbacks. Saying it back comes last, because by then everything is in it.',
        },
      ],
      situation: {
        scene: 'You have discussed with planner Mark that he supplies the lead times for your improvement analysis. He says: “Yeah, that’ll be fine.” His team leader is Kees.',
        ask: 'What do you say to Mark now?',
        model: '“Good. Does Thursday work next to your normal work?” I wait. “Have you got the data, and should Kees know? I’d rather have a no now than nothing on Thursday.” I wait again. “Can you tell me what we’re agreeing? Then I know if I was clear.”',
        rubric: [
          'Asks for a day and for time, ability and permission',
          'Makes a no now possible',
          'Asks to say it back without testing him',
        ],
        pushback: {
          lines: [
            'That’s quite a checklist for something so small.',
            'Kees needn’t be in this, I’ll just do it.',
          ],
          model: 'You’re right that it is small, so it is three short questions. Kees needn’t look on, but these are his hours. Shall we send him one line? Then you are not on your own if it runs over.',
          rubric: [
            'Keeps it short and takes the irritation seriously',
            'Lets the team leader decide on the hours',
            'Says what Mark gets out of it',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why an honest no is better than a vague yes.',
      terms: [
        { term: 'If-then', def: 'Agreed beforehand: if this goes wrong, then I do that.' },
        { term: 'Saying it back', def: 'The other person repeats the agreement, so misunderstandings show up.' },
      ],
    },
    {
      id: 'perf.conversation.promise',
      gist: 'Not kept? Say it soon and plainly, ask what happened, and take a heavier step with each repeat.',
      title: 'When an agreement was not kept',
      pre: [
        {
          q: 'A colleague promised to send you figures on Thursday. It is Friday and you have nothing. What is a good start?',
          options: ['Wait until next week, the figures may turn up by themselves', 'Say they are not there and ask what happened', 'Email his team leader at once', 'Mention in the meeting that his figures are late again'],
          answer: 'Say they are not there and ask what happened',
          why: 'A late action is not yet a person who fails. First you hear what got in the way, then you decide what fits.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'The first sentence',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. This is about agreements someone made with you. Agreements between the team leader and his people are his.\n\nSay it soon and plainly: “We agreed Thursday. I haven’t got it. What happened?”',
            'Plainly means: no sigh, no “again” and no account of how awkward it is for you. A late action is not a failed person. First find out what got in the way.',
          ],
          why: [
            'Wait too long and it looks as if the agreement did not matter. What you say now need not pile up into irritation later.',
            'A question leaves room for an ordinary cause. A reproach makes the other defend himself before you know anything.',
          ],
          simpler: [
            'Think of a friend who borrowed your bike and did not bring it back. “Were you going to bring it Friday? Is something up?” works better than “you always”.',
            'Think of a train that does not come. First you ask what is going on, only then do you decide to take a taxi.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'once',
          title: 'The first time',
          teach: [
            'The first time you ask and help. Perhaps time was short, something was missing or the agreement was understood differently. Remove the obstacle together, and pick a new day that he names.',
            'If he says he forgot, take that seriously too. Ask what would help: a reminder, a note by the machine. Do not preach: forgetting once is human.',
          ],
          why: [
            'Usually something is in the way that you do not see. Take it away, and next time he more often makes it.',
            'Preaching after one time teaches that admitting mistakes is risky. From then on you hear them too late.',
          ],
          simpler: [
            'Think of a housemate who forgot the bins. A calendar on the fridge helps more than ten minutes of preaching.',
            'Think of a child who forgets the gym bag. You help with a fixed spot by the door, not with an angry look.',
          ],
          pictures: [
            {
              id: 'perf.conversation.promise.flow',
              alt: 'Flow in three steps: first time ask and help, second time name the pattern, third time go to who decides.',
            },
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'twice',
          title: 'The second time: the pattern',
          teach: [
            'The second time you name the pattern, as a fact: “This is the second time the day has passed.” Then ask what keeps getting in the way. Agree something smaller or a later day that he can make.',
            'First, second and third time is a rule of thumb from practice, not research. In danger you do not count times. If someone can get hurt now, from a leak of hot oil for instance, you go straight to the supervisor on the floor. An action that is only late is not that.',
          ],
          why: [
            'Twice is no longer bad luck, but not yet a verdict. Naming the pattern is honest and lets him think along.',
            'A smaller step that succeeds is worth more than a big promise that fails again. You build trust.',
          ],
          simpler: [
            'Think of a bus that is late twice. You do not conclude the driver is lazy, you wonder what keeps going wrong on that route.',
            'Think of a sports buddy who cancels twice. Perhaps the hour does not suit him. Agree another one that does.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Mark was to send you the breakdown figures on Tuesday. The first time they did not come he said it was busy, and they arrived on Wednesday. Now another Tuesday has passed without figures.',
            ask: 'What do you say to Mark, and what do you agree?',
            reveal: 'One-to-one: “This is the second time Tuesday has passed. What keeps getting in the way?” If Tuesday is full, you agree a later day or fewer figures. If it happens a third time, you first tell Mark that you will go to his team leader.',
          },
          ask: ['r2', 'c4'],
        },
        {
          id: 'third',
          title: 'Third time: him first',
          teach: [
            'The third time calls for escalating: you take it to someone who can decide, usually his team leader. He hears that from you first: “I’m going to talk to Kees about this, because without those figures I can’t go on. Do you want to be there?”',
            'Tell Kees the facts: what was agreed, what did not come and what you already tried. No verdict on the person. His effort is for the team leader to judge.',
          ],
          why: [
            'If he hears it from someone else, it feels like an attack behind his back. From you he can still do something.',
            'The team leader divides time and work. You cannot decide what goes first, he can.',
          ],
          simpler: [
            'Think of a neighbour with loud music. After asking twice you go to the landlord, but you tell the neighbour first that you will.',
            'Think of a group assignment. Before going to the teacher, you tell the classmate first. Then he can still respond.',
          ],
          ask: ['r3', 'c2', 'c3'],
        },
        {
          id: 'where',
          title: 'In the group or apart?',
          teach: [
            'A missed agreement is usually discussed apart, one-to-one. In the group it feels like a sentence, and people save face. Only the status may show: the board says the action is still open.',
            'If the whole crew promised you something, the group is fine. Then you talk about the action and not about who failed.',
          ],
          why: [
            'Nobody learns anything while feeling ashamed. Apart, he can say honestly what went wrong.',
            'A group talk about a group agreement lets everyone think along. About one person it becomes a public reckoning.',
          ],
          simpler: [
            'Think of a choir member who misses a note. A word after rehearsal works better than saying it before the whole choir.',
            'Think of a family. If everyone forgot the chores, you discuss it at the table. If one child did, you take them aside.',
          ],
          ask: ['r4'],
        },
        {
          id: 'older',
          title: 'When he is older than you',
          teach: [
            'If he is much older or more experienced, say the same sentence, without an apology first and without a lecture. Ask for his knowledge: “What do you see that I missed?” Respect is in asking, not in keeping quiet.',
            'Do not skirt the issue out of awe. Say it, one-to-one, and stick to the agreement. Disagreeing with someone senior is in Negotiating and holding your ground (Disagreeing with someone more senior).',
          ],
          why: [
            'Keeping quiet out of respect helps nobody: you lack the figures and he does not know it matters. A calm sentence does no harm.',
            'Someone with long experience often sees a reason you do not know. Asking brings it to the table.',
          ],
          simpler: [
            'Think of a grandad who promised to fix your bike. Kindly asking how it stands is not rude. Silence leaves you walking.',
            'Think of an elderly neighbour who was to take in a parcel. You just ask, with a smile, and listen.',
          ],
          ask: ['r5'],
          model: { id: 'perf.conversation.promise.older', after: 1 },
        },
      ],
      said: 'What you hear in projects: “I didn’t say anything, he’s been here twenty years.”',
      recall: [
        {
          q: 'Kees promised to send the readings on Thursday. They are not there. What do you say?',
          options: ['“Late again, Kees. Thursday was clear, surely?”', '“Kees, send them whenever it suits.”', '“Kees, I have passed it on to your team leader, so now you know.”', '“Kees, Thursday was the day. What got in the way?”'],
          answer: '“Kees, Thursday was the day. What got in the way?”',
          why: 'With “again” he starts defending himself. “Whenever it suits” removes the agreement, and telling the lead at once skips the question.',
        },
        {
          q: 'Kees promised to deliver figures and did not. It is the first time. He says: “I simply forgot.” What do you do?',
          options: ['Agree a reminder or fixed spot and a new day', 'Explain why agreements matter so much for the project', 'Ask his team leader to say something about it', 'Pull the figures from the system yourself and drop the agreement'],
          answer: 'Agree a reminder or fixed spot and a new day',
          why: 'Forgetting once needs help, not a lecture or a boss. Do it yourself, and Kees learns that you will always catch it.',
        },
        {
          q: 'Kees promised you something and misses the agreed day for the second time. Which steps fit now? Choose all that apply.',
          kind: 'all',
          options: ['Say he obviously doesn’t find the agreement important', 'Say that this is the second time', 'Ask what keeps getting in the way', 'Inform the director straight away', 'Agree something smaller or a later day'],
          answers: ['Say that this is the second time', 'Ask what keeps getting in the way', 'Agree something smaller or a later day'],
          why: 'You name the pattern as a fact and look for the cause. A verdict on his effort or bringing in the director is a leap.',
        },
        {
          q: 'Kees promised some readings. Now he has failed to deliver them for the third time, even after a new day. What do you say to him?',
          options: ['“I’ll drop it, but your team leader hears it from me this afternoon.”', '“Like this you are holding up the project and you know it.”', '“I’m taking this to your team leader. I’m telling you first.”', '“Forget it, I’ll find someone else who does send the readings.”'],
          answer: '“I’m taking this to your team leader. I’m telling you first.”',
          why: 'Going behind his back destroys trust. A verdict on him does not help, and finding a replacement is not up to you.',
        },
        {
          q: 'A mechanic has not finished his action for you. Where do you discuss it?',
          options: ['In the daily meeting, so that the crew learns from it', 'Apart, one-to-one, and the board shows it is still open', 'In an email to the whole crew with his name on the action', 'Nowhere, since an unfinished action happens to the best of us'],
          answer: 'Apart, one-to-one, and the board shows it is still open',
          why: 'In front of the group he saves face. An email to all is public, and saying nothing makes the agreement worthless.',
        },
        {
          q: 'On Tuesday you agreed that a mechanic would check something on a machine. He did not. He is twenty years older than you and knows the machine better. What do you say?',
          options: ['“Sorry to mention it, it’s probably me, but I’m waiting for the action.”', '“With your experience I honestly expected better.”', '“We agreed Tuesday. What do you see in that machine that I missed?”', '“I won’t mention the agreement, you surely know what you’re doing.”'],
          answer: '“We agreed Tuesday. What do you see in that machine that I missed?”',
          why: 'Apologising shrinks the question, a jab about experience hurts, and silence leaves you without data. A question draws out what he knows.',
        },
      ],
      practice: [
        {
          q: 'Ahmed was to send you the list on Monday, late for the first time. What do you say?',
          options: ['“Ahmed, I’m missing Monday’s list. Is something not working?”', '“Ahmed, I expected the list on Monday. That was the agreement, you know.”', '“No stress, I’ll see if I can make the list myself.”', '“Ahmed, I can’t work like this, do you get that?”'],
          answer: '“Ahmed, I’m missing Monday’s list. Is something not working?”',
          why: 'The open question makes it easy to say what is going on. A reproach or taking over shuts that talk down.',
        },
        {
          q: 'Ahmed promised you a list from the system. It is not there. He says: “The export hasn’t worked since the update.” What do you say now?',
          options: ['“We agreed Monday, you could have told me that then.”', '“Then let’s sort it out together. By which day can you have the list?”', '“Annoying for you, but the list is still needed.”', '“Then I’ll sort the export with IT and you needn’t do a thing, I’ll give you the list.”'],
          answer: '“Then let’s sort it out together. By which day can you have the list?”',
          why: 'What holds him up is now on the table. A reproach or just repeating the demand does not help, and taking over everything removes the agreement from him.',
        },
        {
          q: 'Someone does not deliver what he promised you. Match the first, second and third time to the step that fits.',
          kind: 'match',
          pairs: [
            ['First time', 'Ask what happened and help'],
            ['Second time', 'Say it keeps happening and agree something smaller'],
            ['Third time', 'Go to his team leader, after telling him'],
          ],
          why: 'The step gets heavier as it repeats. At every step you stick to the facts.',
        },
        {
          q: 'A colleague fails to deliver for the third time, and you are taking it to his team leader. Put the steps in the right order.',
          kind: 'order',
          items: ['Tell the colleague you are going to his team leader', 'Give the team leader the facts, and say the colleague knows', 'Let the team leader decide, on those facts, what happens'],
          why: 'He hears it first. Only then the facts go to the team leader, and he decides on time and effort.',
        },
        {
          q: 'You see a mechanic working on a running machine without its guard. There is already an action about that guard on the board, with a day that has not passed yet. What do you do?',
          options: ['Bring in the supervisor on the floor at once', 'Wait until the agreed day of that action has passed', 'Mention the missing guard at the next meeting about safety', 'Speak to the mechanic about the action tomorrow'],
          answer: 'Bring in the supervisor on the floor at once',
          why: 'Safety does not wait for a rule of thumb about repeats. Waiting, meeting or putting it off until tomorrow leaves the danger in place.',
        },
      ],
      situation: {
        scene: 'Now you are not the consultant: you captain your hockey team. Wim, twenty years older than you, was to bring the goalkeeper kit. It was not there, for the first time. After training you stand by the cars.',
        ask: 'What do you say to Wim?',
        model: '“Wim, the keeper kit wasn’t there this afternoon. Did something come up?” I wait. If he forgot, I say: “It happens. Shall I message you on Thursday evening, or will you put it in your boot now?”',
        rubric: [
          'Says it plainly, without apology or reproach',
          'Asks what got in the way',
          'Offers help for next time',
        ],
        pushback: {
          lines: [
            'I’ve been playing longer than you’ve been alive.',
            'It was only a training session, wasn’t it?',
          ],
          model: 'True, and that is why I ask you: you know how it should go. It was training, but the keeper couldn’t join in. Would it help if I send you a message on Thursday?',
          rubric: [
            'Acknowledges his experience without dropping the matter',
            'Names what the effect was',
            'Brings something for next time',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what you do differently the first, second and third time.',
      terms: [
        { term: 'Missed agreement', def: 'What was promised and is not there on the agreed day.' },
        { term: 'Escalating', def: 'Taking it to someone who can decide, after the other has heard it from you.' },
      ],
    },
    {
      id: 'perf.conversation.peers',
      gist: 'As long as you chase everyone, the team need not: hand it back and step back.',
      title: 'A team that holds each other to it',
      pre: [
        {
          q: 'Every week you remind everyone of their action, and it works. What happens when you leave?',
          options: ['The team carries on, because the habit of doing actions is there now', 'The actions go faster without your messages', 'It will probably stop, because you were the engine', 'Someone on the team takes over your reminders at once'],
          answer: 'It will probably stop, because you were the engine',
          why: 'Someone who is always reminded need not watch. When the reminder goes, nothing stands in its place.',
        },
      ],
      parts: [
        {
          id: 'chase',
          title: 'You chase everyone',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. You guide a team; you are not their boss and one day you leave.\n\nAs long as you chase everyone, nobody has to hold each other to anything. Leading people (Team dynamics) lists it as a warning sign: only the consultant chases missed actions.',
            'You usually do it with good intentions: it has to happen. In practice, though, the team learns that you guard the agreements. In group tasks people often do less when nobody sees their share. A name everyone can see helps against that.',
          ],
          why: [
            'A consultant who is the engine delivers a result that stops when he leaves. The client pays to be able to do it himself.',
            'If you always ask, the team leader need not. Then the question stays yours.',
          ],
          simpler: [
            'Think of a parent who checks the school bag every single morning. The child never learns to do it alone.',
            'Think of a friend who keeps checking the date of the dinner. The others stop remembering it, because he does.',
          ],
          ask: ['r0'],
        },
        {
          id: 'own',
          title: 'The team’s own agreements',
          teach: [
            'Agree with the team leader that the team chooses its own goal and agreements. Each piece gets an owner everyone can see, on the board. The team leader asks the question, not you: “Who has something open, and what do you need?” If one team member asks another about an action, let it happen.',
            'Whether holding each other to it also makes teams perform better we do not know for sure; the research is thin. The aim is that the work also runs without you.',
          ],
          why: [
            'What people chose themselves they are more willing to defend and guard. A visible name makes quietly dropping out harder.',
            'The team leader is still there when you have gone. His question stays, yours does not.',
          ],
          simpler: [
            'Think of a group of friends planning a day out together. Each picks a job and everyone sees who does what.',
            'Think of a class making its own rules. They point them out to each other sooner than rules from the teacher.',
          ],
          ask: ['r1', 'c3'],
        },
        {
          id: 'between',
          title: 'Between two departments',
          teach: [
            'Two departments each think the other is the owner, say of a delivery. As long as nobody says so, it lies there.',
            'Suggest that the two team leaders sit down together, and ask: “Whose piece is this, and what does the other expect from it?” You may ask the question and help write it down. They decide the owner, or else their shared boss.',
          ],
          why: [
            'Two teams pointing at each other usually both have a good reason. Without a talk nobody wins.',
            'If you pick the owner, it is your decision and either side can later ignore it.',
          ],
          simpler: [
            'Think of two neighbours with a shared hedge. Each thinks the other trims it, and it grows. One talk fixes it.',
            'Think of two housemates and the shared fridge. As long as nobody says who cleans it, it does not get done.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mine',
          title: 'Your own missed agreement',
          teach: [
            'If you miss an agreement yourself, say so first, in front of everyone who was there: “I promised the list for Friday. It isn’t there. That’s on me, I’ll have it Tuesday.”',
            'Short: what you promised, that it is not there, and when it will be. No long excuses. The team sees that a missed agreement may be said out loud.',
          ],
          why: [
            'What you do with your own mistake teaches more than what you say about other people’s. If you keep quiet, so do they.',
            'A long explanation sounds like a defence. One short line and a new day are enough.',
          ],
          simpler: [
            'Think of a coach who is late and simply says so. After that the players dare to say it too.',
            'Think of a parent who forgot a promise and simply admits it. The child learns that admitting it is not scary.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'back',
          title: 'A step back',
          teach: [
            'Take a step back: tell the team leader beforehand that you will stop reminding, and ask whether he takes over. Then really stop. Something will be left lying once. Let the team see and solve it. If the team leader skips his question once, do not ask it yourself, but talk with him one-to-one.',
            'In danger you do not wait: go straight to the supervisor on the floor. Danger means that someone can get hurt. If the client risks serious harm, tell the team leader. How to keep the action list itself short is in the lesson “Actions that really close”.',
          ],
          why: [
            'Without a missed action the team does not notice it must now look itself. A small cost teaches more than your message.',
            'Stopping is not walking away if you announce it and someone takes over. Simply vanishing is.',
          ],
          simpler: [
            'Think of stabilisers on a child’s bike. Taking them off gives one wobble, and after that the child rides alone.',
            'Think of a parent who stops asking about homework. One time it goes wrong, and after that the child watches.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. An assembly team has a board with actions. You sent the reminders every Monday and have stopped, as agreed with the team leader. Ahmed’s action, a new label on the cart, is left lying.',
            ask: 'What do you do, and what does the team leader do?',
            reveal: 'You say nothing and wait. There is no danger. The team leader asks in the meeting: “Who has something open?” Ahmed names it himself, or a colleague asks about it. Afterwards you go over with the team leader what went well.',
          },
          ask: ['c0', 'c1', 'r4'],
          model: { id: 'perf.conversation.peers.back', after: 1 },
        },
      ],
      said: 'What you hear in projects: “As long as you’re here it happens. After that, I don’t know.”',
      recall: [
        {
          q: 'You notice that a team picks up its actions only after you send a message. What is the best first step?',
          options: ['Send a message more often, so that the pace holds', 'Send a stricter message with the team leader in copy', 'Take over the actions yourself, then they are surely on time', 'Discuss with the team leader how the team can track this itself'],
          answer: 'Discuss with the team leader how the team can track this itself',
          why: 'More or sharper messages make you even more the one who keeps it all going. Taking over the actions removes the work from the team altogether.',
        },
        {
          q: 'You want the people in a team to hold each other to their agreements. Which things help? Choose all that apply.',
          kind: 'all',
          options: ['The consultant phones whoever is behind', 'The team chooses the agreements itself', 'A fine for anyone whose agreement is late', 'Each action has a visible name next to it', 'The consultant dictates the actions'],
          answers: ['The team chooses the agreements itself', 'Each action has a visible name next to it'],
          why: 'If you phone or dictate the actions, it stays with you. A fine turns holding each other to it into punishing, and then people hide their mistakes.',
        },
        {
          q: 'Planning and the warehouse each say the other must call off the material under the contract, meaning order a delivery. Nothing happens. What do you do?',
          options: ['Decide yourself that the warehouse calls it off, to move on', 'Ask the two team leaders together whose job this is', 'Email the call-off rules to the people involved', 'Wait until one of the two departments takes up the call-off'],
          answer: 'Ask the two team leaders together whose job this is',
          why: 'If you choose, it is your rule. An email to many is nobody’s own, and if you wait, nothing gets delivered.',
        },
        {
          q: 'You promised the analysis for Friday and do not have it. What do you say in the meeting?',
          options: ['“The analysis is on its way, a lot has been going on at work lately.”', '“There was a problem with the data for the analysis, I couldn’t help that.”', '“I’ll send the analysis on later, let’s not make a big thing of it.”', '“I promised it for Friday and haven’t got it. It will be here Tuesday.”'],
          answer: '“I promised it for Friday and haven’t got it. It will be here Tuesday.”',
          why: 'Vagueness or blaming the data sounds like an excuse. Playing it down teaches the team that a missed day does not count.',
        },
        {
          q: 'You and a team leader agreed that he would ask in his weekly meeting how the actions stand. A week later he forgets. What do you do?',
          options: ['Ask the question yourself so the actions still move', 'Say in the meeting that he is forgetting the question again', 'Talk with him after the meeting about what got in the way', 'Leave the question, since it is his meeting now'],
          answer: 'Talk with him after the meeting about what got in the way',
          why: 'Step in and everyone leans on you again. Pointing it out in the meeting costs him face, and saying nothing leaves him alone with it.',
        },
      ],
      practice: [
        {
          q: 'You are nearly done at this client. Until now you sent the team a reminder about the actions every week. The team leader asks: “You’ll remind them again, won’t you?” What do you say?',
          options: ['“Yes, I’ll do that, then the whole team can count on my weekly reminder.”', '“I want to stop doing that. Will you ask about the actions in your meeting?”', '“No, that really isn’t my job now, you should have known.”', '“Maybe, if I have time for the actions that week.”'],
          answer: '“I want to stop doing that. Will you ask about the actions in your meeting?”',
          why: 'Say yes and it stays with you, even once you are gone. A blunt no costs goodwill, and with “maybe” nobody knows where they stand.',
        },
        {
          q: 'You are stopping your reminders: the team tracks its actions on a board itself. The team leader asks, worried: “And if something then goes wrong?” What do you say?',
          options: ['“That’s for the department then, I’ll be gone by that time.”', '“Then I’ll take over the actions again, don’t you worry.”', '“The board will show it. In danger I go to the supervisor on the floor.”', '“That won’t happen, the team can carry those actions perfectly well and I’ll watch.”'],
          answer: '“The board will show it. In danger I go to the supervisor on the floor.”',
          why: 'Waving it off or promising everything does not ease his worry. Say what he can see and when you would still step in.',
        },
        {
          q: 'You work with a team as a consultant and are slowly stepping back. Match what happens to what you do.',
          kind: 'match',
          pairs: [
            ['Actions move only after your message', 'Have the team leader ask about the actions himself from now on'],
            ['Two crews point at each other over who does something', 'Have the two team leaders choose together who does it'],
            ['You miss an agreement yourself', 'Say so out loud and name a new day'],
          ],
          why: 'Each case asks for something else, but every time ownership becomes visible again.',
        },
        {
          q: 'You want a crew to hold each other to their agreements. In the meeting one mechanic says to another, about an action left undone: “That was yours, wasn’t it?” What do you do?',
          options: ['Step in and explain how to ask about an agreement politely', 'Take over the question yourself', 'Tell the one who asked afterwards not to do that', 'Do nothing for a moment and let the other answer'],
          answer: 'Do nothing for a moment and let the other answer',
          why: 'This is what it sounds like when colleagues hold each other to it. Cut in or forbid it, and they stop, leaving you as referee again.',
        },
      ],
      situation: {
        scene: 'For two months you have been guiding an assembly team as a junior consultant. Every Monday you send the reminders. Team leader Sara says: “Great that you do that, I never get round to it.” You leave in six weeks.',
        ask: 'What do you say to Sara?',
        model: '“I’m gone in six weeks, so I want to stop reminding now. Will you ask on Monday in the meeting: what is open and what do you need? I’ll sit in the first weeks and say nothing, unless there is danger. What gets in your way if you want to do that?”',
        rubric: [
          'Announces that they will stop and why',
          'Lets the team leader take over the question',
          'Asks what stands in her way',
        ],
        pushback: {
          lines: [
            'I really don’t have time for that.',
            'If you stop, nothing will happen.',
          ],
          model: 'I believe time is tight. It is a five-minute question in a meeting you already have. If something stalls, you see it on the board, and we can talk about it while I am still here.',
          rubric: [
            'Acknowledges that her time is short',
            'Makes the step small',
            'Admits that something may be left lying',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why a consultant must stop reminding in time.',
      terms: [
        { term: 'Holding each other to it', def: 'Team members ask about one another’s agreements themselves.' },
        { term: 'Step back', def: 'Announced end to guarding, so the team takes it over.' },
      ],
    },
  ],
};
