// speak.pressure (EN), topic nerves: Nerves and calm. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.pressure.visible',
      gist: 'You feel your nerves more than others see them, so you can start while they are still there.',
      title: 'They see less than you think',
      pre: [
        {
          q: 'After your first update you tell a colleague: “Everyone could see how nervous I was.” She was there. What will she probably say?',
          hint: 'What could you feel that she couldn’t pick up from her chair?',
          options: [
            '“Yes, and I saw it before you even started talking.”',
            '“I noticed a bit, but far less than you think I did.”',
            '“No, there was honestly nothing to notice.”',
            '“Yes, and your hands shook from start to finish.”',
          ],
          answer: '“I noticed a bit, but far less than you think I did.”',
          why: 'It usually goes like this: others see less than you think, but they do see something. You feel your heart and your hands, they just see the outside. “Nothing to notice” is kindly meant, but often a little too good to be true.',
        },
      ],
      parts: [
        {
          id: 'inside',
          title: 'Louder inside than outside',
          model: { id: 'speak.pressure.visible.inside', after: 0 },
          teach: [
            'Your first update for the management team of a big laundry. Your heart is pounding, your mouth is dry, and you think: they can all see this.\n\nIt’s not that bad. You feel your heart. They only see what gets out: a rushed sentence, a hand that moves. Thinking that they see it all is called the illusion of transparency.\n\nLess visible isn’t invisible. Sometimes someone does notice. Your news about the sheets stays the same.',
          ],
          why: [
            'In a speaking course, 93 students thought the audience found them more nervous than the audience itself reported (MacInnis and colleagues, 2010). That is an average, and these were fellow students, not a management team.',
          ],
          ask: ['r0'],
        },
        {
          id: 'wait',
          title: 'They don’t have to go first',
          teach: [
            '“Once I feel a bit more confident, I’ll say something.” Meanwhile the meeting has moved on two items.\n\nYou can talk while your heart pounds. Tell yourself plainly: “I’m nervous, and I’m starting.” Notice the word ‘and’. With ‘but’ you begin by arguing with yourself.\n\nIf you want to help your body a little, use your breath. How to do that is in “Breath under tension”, in How you say it.',
          ],
          why: [
            'From practice: waiting for calm feels sensible, but the moment doesn’t wait with you. And after your first sentence you have something to do, namely the second.',
          ],
          ask: ['r1'],
        },
        {
          id: 'them',
          title: 'From yourself to them',
          model: { id: 'speak.pressure.visible.them', after: 0 },
          teach: [
            '“How am I coming across?” As long as you think that, you’re half listening to yourself. Give your head another question: what do they need to know from me now?\n\nThat is called moving your attention. Pick one person and finish your sentence for him. Theo from dispatch wants to know what time his trolleys will be ready. You have an answer to that.',
          ],
          why: [
            '“Do I look calm?” gets no answer in the middle of a sentence. “What does Theo want to know?” does, and you can say that answer straight away.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'excuse',
          title: 'Don’t open with a confession',
          teach: [
            '“Sorry, I find this quite nerve-racking.” It’s honest and it helps for a second. But now everyone starts watching for it, even those who hadn’t noticed.\n\nStart with your news. Tell someone you trust beforehand, or afterwards. And if someone asks, don’t deny it: “A bit, yes.” Full stop. Then your first sentence.',
          ],
          why: [
            'Your first sentence tells people what to pay attention to. You can give that away to your nerves, or to the linen.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Esther gives her first update at the laundry. Her hands are cold.\n\nWhat she was going to say: “Sorry, it’s my first time, so I’m a bit nervous.”\n\nWhat she says: “The hotel linen is coming back on time again. Just not on Saturdays.”\n\nTheo asks: “Why not on Saturdays?” She knows the answer, and she gives it.\n\nIn the corridor she says: “I was shaking.” Theo thinks about it. “Were you? I was busy with that Saturday.”',
          },
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Guess first, then listen',
          teach: [
            'The management team asks: “What’s the story with those missing towels?” The figures stay on screen.\n\nGive yourself a score beforehand: how nervous will you sound, from 1 to 10? Then give your update, with the news in your first sentence.\n\nListen back as if it were a colleague, and score it again. It may well be lower. If it’s higher, pick one thing to change, such as a slower first sentence.',
          ],
          why: [
            'You aren’t the room. But in a recording you hear your voice without your heartbeat, and that comes fairly close.',
          ],
          voice: {
            kind: 'free',
            text: 'In October 300 towels a week went missing. Now it’s 120. They get left behind at gyms. Next week we’ll join the count at the biggest customer.',
            seconds: 30,
            measure: ['pauses', 'pace'],
            check: ['calmerThanFelt', 'coreFirst'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you may hear after a nerve-racking meeting: “Nervous? Oh. I hadn’t noticed.”',
      recall: [
        {
          q: 'An intern comes out of his first presentation. “Everyone could see I was boiling.” You were in the room and saw a red patch on his neck, nothing else. He wants an honest answer. What do you say?',
          hint: 'What did you really see, and what is he filling in himself?',
          options: [
            '“I saw a patch on your neck. The rest only you could feel.”',
            '“Not at all, you gave that presentation like an old hand.”',
            '“We could, but no one minds that sort of thing.”',
            '“A bit. Have a drink of water before you start next time.”',
          ],
          answer: '“I saw a patch on your neck. The rest only you could feel.”',
          why: 'Now he hears what there was to see, and how much stayed inside. “No one minds that sort of thing” is friendly, but it confirms what isn’t true: that everyone saw it. Water solves something he didn’t ask about.',
        },
        {
          q: 'Your item is up: the lift for the trolleys keeps faltering. Your heart is pounding and your sentence is ready. The chair looks round and is about to move on. That lift has to be repaired this week. What do you do?',
          hint: 'What will still be possible in half a minute, and what won’t?',
          options: [
            'You breathe out until your heart slows down, then raise your hand',
            'You email your point this afternoon, as you write better than you talk',
            'You say your sentence about the lift, with your heart still pounding',
            'You say you would like to come back to it at next week’s meeting',
          ],
          answer: 'You say your sentence about the lift, with your heart still pounding',
          why: 'Your sentence is ready, and your heart doesn’t have to settle first. Breathing out until your heart slows is a good idea before the meeting. Now it costs you your turn, and then no one will talk about that lift this week.',
        },
        {
          q: 'You’re standing in front of six drivers and you think: I bet I’m talking too fast. You want your attention on them, not on how you come across. Which thoughts help with that? Select all that apply.',
          kind: 'all',
          hint: 'Which questions can you answer with something you’ll say out loud in a moment?',
          options: [
            '“Is anyone looking bored by my story?”',
            '“What do they need to know before they leave?”',
            '“If I slow down, will I seem more confident?”',
            '“Which of them passes the hotel today?”',
            '“What does the man in front want to know?”',
          ],
          answers: [
            '“What do they need to know before they leave?”',
            '“Which of them passes the hotel today?”',
            '“What does the man in front want to know?”',
          ],
          why: 'You have an answer to these three, and that gives you something to say. “Is anyone looking bored by my story?” seems to be about them as well. But you’re still trying to find out what they think of you.',
        },
        {
          q: 'In a minute you give an update on how busy last Saturday was. The woman next to you whispers: “Nervous?” You are. You don’t want to lie, and you want to open with your news, not with your nerves. What do you say?',
          hint: 'One of the answers does both.',
          options: [
            '“A bit, yes. I’m going to start with Saturday.”',
            '“Not really. I’m going to start with Saturday.”',
            '“Quite. Can you tell by looking at my face?”',
            '“Yes. I’ll tell them in a minute, to get it over with.”',
          ],
          answer: '“A bit, yes. I’m going to start with Saturday.”',
          why: 'It is honest, and you are thinking about what you are going to tell again. Ask if she can see it in your face, and you will still be thinking about that later. And if you tell everyone, you do open with your nerves.',
        },
        {
          q: 'You recorded a short update. Beforehand you thought your nerves would sound like an 8 out of 10; on playback you hear a 5. Your first sentence alone goes much too fast. What do you do in the second recording?',
          hint: 'One thing stood out. So how much needs to change?',
          options: [
            'You wait until you feel calmer, and then record',
            'You slow the whole update and watch your words',
            'You slow your first sentence and leave the rest',
            'You say first that you still find this a bit scary',
          ],
          answer: 'You slow your first sentence and leave the rest',
          why: 'The rest was fine, so leave it alone. Slowing the whole update sounds thorough, but then you’re listening to yourself again while you talk. And waiting until you’re calm won’t be possible in real life either. In one study students in an embarrassing T-shirt thought half the room had noticed it. It was a quarter at most.',
        },
      ],
      practice: [
        {
          q: 'Your uncle gives a speech at a wedding. What does he feel, and what do you see from table six? Match them.',
          kind: 'match',
          hint: 'For each feeling, look for the one small thing that gets out.',
          pairs: [
            ['His mouth is as dry as cardboard', 'He takes a sip of water'],
            ['His knees are knocking behind the table', 'You see a table with some flowers on it'],
            ['He wants it to be over', 'He reads the last bit a little faster'],
          ],
          why: 'What is enormous to him is a sip of water and some flowers to you. Meanwhile someone at table six is wondering when the cake will come.',
        },
      ],
      situation: {
        scene: 'It’s your first time with the directors of a laundry. Your hands are cold. The managing director says: “Go ahead.” Your news: the machine that folds the sheets hasn’t jammed since Monday. The crew now clears out the lint every afternoon.',
        ask: 'What are your first two sentences?',
        model: '“The folding machine hasn’t jammed since Monday. The crew now clears out the lint every afternoon.”',
        rubric: [
          'You start with the news',
          'You say nothing about your nerves or about this being your first time',
          'Your second sentence tells the director something she wants to know',
        ],
      },
      sayIt: 'When did you feel tense this week while you were talking? Say in two sentences what you felt, and what someone else could see of it.',
      terms: [
        { term: 'illusion of transparency', def: 'The idea that others can see what you feel, while they see less of it than you think.' },
        { term: 'moving your attention', def: 'From “how am I coming across?” to “what do they need to know now?”' },
      ],
    },
    {
      id: 'speak.pressure.start',
      gist: 'Have your first two sentences ready word for word, and start like this: stand still, breathe out, look at someone, talk.',
      title: 'Your first thirty seconds',
      pre: [
        {
          q: 'In ten minutes you open a workshop. The content is fine, but the start is always the part you dread most. What do you do with those ten minutes?',
          hint: 'When will you have the least room in your head to think something up?',
          options: [
            'You read calmly through your slides one more time',
            'You say your first two sentences out loud a few times',
            'You write out your whole opening, to read it aloud later',
            'You think up answers to the most difficult questions',
          ],
          answer: 'You say your first two sentences out loud a few times',
          why: 'The start is what you dread, so that is the bit you don’t want to have to search for. Reading out your whole opening seems even safer, but then you look at your sheet and not at the group.',
        },
      ],
      parts: [
        {
          id: 'sentence',
          title: 'Your first sentence is ready',
          teach: [
            'You’re opening a workshop for eight planners at a bus company. They’re all older than you. And now you have to come up with a sentence too.\n\nSo do that beforehand. In Projects, in “Leading yourself”, you read that you prepare the start word for word. Write down two sentences and say them out loud until you can do it while looking out of the window. For the rest, a few words on a card will do.',
            'Write in spoken language. “The purpose of this session is the identification of bottlenecks” looks fine in an email. Out loud you trip over it.\n\n“After this morning we’ll know which trips get moved every week.” You can say that one with a dry mouth.',
          ],
          why: [
            'Ralph Behnke studied the fear of speaking. According to him, the tension in your body is highest at the moment you begin (interview, 1999). You don’t have to look for a sentence that is ready.',
            'A sentence full of long words has to be remembered exactly. A sentence you might also say at the kitchen table comes back by itself.',
          ],
          ask: ['r0'],
        },
        {
          id: 'stand',
          title: 'Stand first, then talk',
          model: { id: 'speak.pressure.start.stand', after: 0 },
          teach: [
            'Many people start on the way there: they talk to the projector cable. Use the same fixed start every time instead:\n\n1. Stand in your spot, with your hands empty.\n2. Breathe out calmly.\n3. Look at one person, preferably someone with a friendly face.\n4. Say your first sentence.\n\nIt takes a few seconds. To you that feels long. To them, someone is about to begin.',
          ],
          why: [
            'From practice: when the order is fixed, you have nothing to choose at the tensest moment. More about that breath is in “Breath under tension”.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wobble',
          title: 'When the start goes wrong',
          teach: [
            'The screen stays black. Someone walks in late. Or you trip over your own first sentence. It’s part of the job, and your answer is the same each time: stop, wait until it’s quiet, and say your first sentence again. No explanation needed.\n\nAnd never let your start depend on the screen. Your first sentence has to work while the projector is still warming up.',
          ],
          why: [
            'If you explain what went wrong, the start of your workshop is about a cable. If you simply say the sentence again, that is where your story begins.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Esther is standing in front of the eight planners. She is halfway through her first sentence when the door opens. “Sorry, traffic.” A chair scrapes across the floor.\n\nEsther waits. She nods to the man. Once he’s sitting down she breathes out, looks at Theo in the front row, and says the whole sentence: “After this morning we’ll know which trips get moved every week.”\n\nTheo says: “Line 12. I can tell you that now.”\n\n“Great,” says Esther. “Then that’s the first one on the board.”',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'A round with silences',
          teach: [
            'Now a round of Pause, don’t fill. You talk about a topic, and where you would say ‘um’, you’re quiet for a moment.\n\nThe topic: why people resist change. Think up only your first sentence beforehand. Stand up, breathe out, look at one spot in the room and say it. The rest you make up as you go.',
          ],
          why: [
            'After your fixed sentence there is always a stretch that isn’t fixed. Here you practise that crossing: a silence at the end of a sentence, and only then the next one.',
          ],
          drill: { id: 'pause', promptId: 'topic:t22' },
          ask: ['r4'],
        },
        {
          id: 'say',
          title: 'You open, and then a question',
          teach: [
            'Now the real thing. Eight planners are looking at you. Do your fixed start and say two or three sentences: what will be done by the end of the morning, and what you’ll do first.\n\nThen someone cuts in, and he isn’t keen. Give him a short answer. Then go back to your first sentence, or to the first step.',
          ],
          why: [
            'You can practise an opening in the shower too. But no one in there ever tells you they’re busy.',
          ],
          voice: {
            kind: 'reply',
            text: 'Until eleven. By then there’s a list of the trips that get moved every week, and we choose two to work on. First step: everyone writes down three trips.',
            lines: [
              'Good morning. I think that’s everyone. Off you go.',
              'Hang on. How long is this going to take? My phone won’t stop ringing, and we’ve talked about those trips often enough.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What an experienced trainer might tell you: “Learn your first sentence. You already know the rest.”',
      recall: [
        {
          q: 'You’re asking twelve drivers to choose one place for lost property together. You want a first sentence that is easy to say, and that tells them what will be different. Which ones work? Select all that apply.',
          kind: 'all',
          hint: 'Say them out loud, in one breath. What do you picture?',
          options: [
            '“The objective is the centralisation of lost property.”',
            '“Soon a lost umbrella will always have the same home.”',
            '“What we’ll be talking about today is lost property.”',
            '“Good to see you here. Let me start with who I am.”',
            '“From tomorrow you won’t have to drive around with that one glove.”',
          ],
          answers: [
            '“Soon a lost umbrella will always have the same home.”',
            '“From tomorrow you won’t have to drive around with that one glove.”',
          ],
          why: 'You can picture the umbrella and the glove, and you say them without tripping. “The objective is the centralisation” says the same in written language. And “we’ll be talking about” names the subject, not what will change.',
        },
        {
          q: 'You are about to open a meeting. Your bag is still on the table and you have a cable in your hand. Eight people fall silent. Put your steps in the right order.',
          kind: 'order',
          hint: 'What has to be done before you look at someone? And what comes only once you have someone?',
          items: [
            'You put the cable down and stand still',
            'You breathe out calmly, not looking at anyone yet',
            'You look at the woman by the window, she looks back',
            '“By eleven we’ll know where it gets stuck.”',
          ],
          why: 'First your hands empty and your feet still. You breathe out before you look at someone, because your sentence comes right after that. If you look at her first and then calmly breathe out, she’ll wonder if something is wrong.',
        },
        {
          q: 'Your first sentence was meant to be: “By four o’clock the new roster is on the wall.” It came out as: “By four o’clock we have… it hangs…” They are all looking at you. What do you say now?',
          hint: 'Which sentence are they actually waiting for?',
          options: [
            '“Sorry, let me start again. I’m still warming up.”',
            '“So, the roster. It’s new, and it will be up soon.”',
            '“By four o’clock the new roster is on the wall.”',
            '“Anyway, I’m sure you know what I mean.”',
          ],
          answer: '“By four o’clock the new roster is on the wall.”',
          why: 'A short silence, and then the whole sentence. That’s all they need. Saying sorry is polite, but then your second start is about what went wrong. With “it will be up soon” you carry on, but nobody has properly heard four o’clock.',
        },
        {
          q: 'You’re two sentences into your opening. Someone comes in and drags a chair across the floor. No one can hear you any more. You want the whole group to hear your opening. What do you do?',
          hint: 'How much of your first sentence did the others catch?',
          options: [
            'You talk louder, because the others did arrive on time',
            'You wait until he sits, then say your first sentence again',
            'You wait until he sits, then sum up what he has missed',
            'You make a joke about the traffic and then carry on',
          ],
          answer: 'You wait until he sits, then say your first sentence again',
          why: 'The noise is gone by then, and everyone hears your start properly in one go. Summing up for the latecomer is kind, but after two sentences there is little to sum up, and the rest are waiting. A joke is fine, as long as you then go back to your first sentence.',
        },
        {
          q: 'You practised a one-minute talk out loud. In the recording you hear ‘um’ five times, each time just before a new sentence. Tomorrow you open a meeting. What do you do differently then?',
          hint: 'Where do they sit? What else could be there?',
          options: [
            'You learn your whole opening by heart, so there is no gap',
            'You run on a little faster from one sentence into the next',
            'You tie your sentences together with ‘and’ or with ‘so’',
            'You finish your sentence and stay quiet until the next one',
          ],
          answer: 'You finish your sentence and stay quiet until the next one',
          why: 'The gap between two sentences is allowed to be there; it just doesn’t need a sound. Learning everything by heart looks like the safe way, but if you forget one sentence then, you have nothing left to go on with.',
        },
        {
          q: 'You open a meeting. Right after your first sentence a planner asks: “How long is this going to take?” It takes until eleven, as the invitation said. You want to answer him and get to work at once. What is the best answer?',
          kind: 'best',
          hint: 'He wants to know something, and you want to get on. Where does your answer end?',
          options: [
            '“Until eleven. Grab a pen, we’ll start with your trips.”',
            '“Until eleven. Does that suit you, or must you leave?”',
            '“That’s up to us. If we get on with it, it’ll be quick.”',
            '“I can see you’re busy, so I’m going to keep it short.”',
          ],
          answer: '“Until eleven. Grab a pen, we’ll start with your trips.”',
          close: '“Until eleven. Does that suit you, or must you leave?”',
          why: 'He knows when it ends, and you have started. Asking if it suits him is right if he could not have known the time. Here it was in the invitation, and you would first talk about the length. With “I’m going to keep it short” he still has no time.',
        },
      ],
      practice: [
        {
          q: 'Your sister is giving a speech at your parents’ party. She has tried four first sentences. Which one takes everyone straight to your parents?',
          hint: 'Who is the sentence about?',
          options: [
            '“I’m no good at opening a speech, but I’ll try.”',
            '“Can everyone hear me? You lot by the bar as well?”',
            '“Dad couldn’t dance, and Mum said yes anyway.”',
            '“I’ve been asked to say a few words, so here goes.”',
          ],
          answer: '“Dad couldn’t dance, and Mum said yes anyway.”',
          why: 'You can see them straight away, thirty years ago, on each other’s toes. The other three are about your sister, the sound or the invitation. Whether people can hear her is something to check with someone at the bar before she starts.',
        },
      ],
      situation: {
        scene: 'Friday afternoon, the canteen of a bus company. You have five minutes with twelve drivers. The coffee machine is grinding and your colleague is still looking for a socket. Your news: the new roster starts on Monday, as a two-week trial. After that they get to say whether it stays.',
        ask: 'What do you do before you talk? And what are your first two sentences?',
        model: 'I stand where everyone can see me, wait until the machine has finished and breathe out. Then I look at the driver in the front: “The new roster starts on Monday, as a two-week trial. After that, you tell us if it stays.”',
        rubric: [
          'You stand still, and it is quiet, before you start',
          'You don’t wait for the screen',
          'Your two sentences are spoken language, with the news first',
        ],
      },
      sayIt: 'Which meeting will you open soon, or where will you be the first to say something? Say your first sentence out loud three times, the last time standing up.',
      terms: [
        { term: 'fixed start', def: 'The same four things every time: stand, breathe out, look at someone, your first sentence.' },
        { term: 'spoken language', def: 'Sentences the way you would say them at the table, not the way you put them in an email.' },
      ],
    },
    {
      id: 'speak.pressure.blank',
      gist: 'If you lose the thread, say your last point again, jump to your core sentence, or simply say so.',
      title: 'When you lose the thread',
      pre: [
        {
          q: 'Halfway through your update your mind goes blank. You still know what you just said, but not what comes next. What do you try first?',
          hint: 'What do you still have, and what is gone?',
          options: [
            'You search your mind for the sentence that should come now',
            'You go back to the beginning, and then you’ll get there',
            'You carry on with a later point that you do remember',
            'You say what you just told them again, in other words',
          ],
          answer: 'You say what you just told them again, in other words',
          why: 'You still have your last point, and the next one often follows by itself. Searching for the missing sentence is what nearly everyone does. But that is exactly the sentence you haven’t got.',
        },
      ],
      parts: [
        {
          id: 'back',
          title: 'Look behind you',
          teach: [
            'Steering group of a furniture maker. You say: “In the paint shop, one cupboard in six goes through the booth twice.” And then nothing. Five faces.\n\nDon’t look for the next sentence. Take your last point and say it in other words: “So every day they do work there twice.” We call that picking up your last point. While you’re talking, the rest often comes by itself: oh yes, the dust.',
          ],
          why: [
            'Matt Abrahams, who teaches at Stanford, recommends this: focus on what you just said, not on what still has to come. It’s his advice, not a test. All the room hears is a summary.',
          ],
          ask: ['r0'],
        },
        {
          id: 'core',
          title: 'Or jump to your core sentence',
          teach: [
            'Sometimes your last point is gone too. Then you still have your core sentence, from “Your core sentence” in What you say: the one thing they have to remember.\n\n“What matters is this: we need a door between the saw room and the paint shop.” You skipped a bit, and only you know that.\n\nIf that bit was important, say so as soon as it comes back: “I left one thing out.” Risks and costs always belong there.',
          ],
          why: [
            'You have practised your core sentence most, so chances are you still know it. And if your time ran out now, they would have heard what matters most.',
          ],
          ask: ['r1'],
        },
        {
          id: 'open',
          title: 'Or simply say so',
          teach: [
            '“I’ve lost my place. One moment.” You look at your sheet, and you go on. That is your emergency sentence. Think of it beforehand, so you don’t have to invent it when your mind is blank.\n\nSaying it once is enough. Three sorries take longer than the silence itself.\n\nIf you’ve lost a figure, don’t guess. “Let me look that up” is always better than a figure you have to take back later.',
          ],
          why: [
            'From practice: a room is less bothered by a silence than by a speaker who is bothered by it. After one ordinary sentence everyone knows you’ll go on in a moment.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'choose',
          title: 'Which one suits this room?',
          model: { id: 'speak.pressure.blank.choose', after: 0 },
          teach: [
            'First look at what you still have, and then at who is there.\n\nYou still have your last point: pick it up. That works anywhere.\nYou have nothing left, and they’re about to decide: your core sentence.\nIt has been quiet for a while and everyone can see it: your emergency sentence. Pretending now costs more than one honest line.\n\nWith three colleagues you can also ask: “Where was I?” In a boardroom, reach for your own notes first.',
          ],
          why: [
            'A rescue that doesn’t suit the room draws more attention than the gap did. People forget a silence. They remember a speaker who tries everything.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Esther is updating the directors of the furniture maker. She has two minutes left, and then they choose.\n\nShe has told them that dust from the saw room lands on the wet paint. Now she wants to say how long the building work takes, but she can’t remember: two days or four? It’s in her folder. She does know that she is asking for 4,000 euros for a door.',
            ask: 'What does she say, and what does she do about those two or four days?',
            reveal: '“So the dust comes from next door. That’s why I’m asking you for 4,000 euros today, for a door. Let me look up how long the work takes, because the paint shop will be down.”\n\nShe picks up her last point, jumps to her request and doesn’t guess. She doesn’t leave the number of days out: they want to know it before they choose.\n\nWith half an hour to go, looking it up first would have been fine.',
          },
          ask: ['r3', 'r4'],
        },
        {
          id: 'reply',
          title: 'Pulled out of your story',
          teach: [
            'Now out loud. You’re updating the steering group on the paint shop. The facts stay on screen.\n\nJust keep talking. Somewhere around your second sentence someone pulls you out of your story. Let him finish, then come back: pick up your last point, or go to your core sentence. After that he has one more question.\n\nNot recording? Then tap “Next line” yourself, in the middle of a sentence.',
          ],
          why: [
            'You rarely lose the thread out of nowhere. A phone rings, coffee arrives. So the way back is best practised when you really have been out of it for a moment, and didn’t choose where.',
          ],
          voice: {
            kind: 'reply',
            text: 'One cupboard in six goes through the paint booth twice. Cause: dust from the saw room on wet paint. Proposal: a door between them, 4,000 euros, in February. The paint shop is then down for two days.',
            lines: [
              'You’ve been watching in the paint shop. Tell us, what’s going on?',
              'Sorry, my phone. That was the director of the southern site. Right. Where were you?',
              'OK. And what do you need from us now?',
            ],
            cutIn: 15,
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['cameBack', 'decisionSaid', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What you may hear after an update: “You went quiet for a moment, and then you summed it up. That helped.”',
      recall: [
        {
          q: 'You’re explaining why cupboards get held up: “In the morning the paint is too cold.” Then your mind is empty. Which sentence is most likely to get you going again?',
          hint: 'Which sentence uses something you still have?',
          options: [
            '“So for the first few hours the paint they use is too thick.”',
            '“Right, then I’ll move on to the second part of my story.”',
            '“That’s it so far. Any questions on the paint or the cupboards?”',
            '“Sorry, yesterday I still had this quite clear in my mind.”',
          ],
          answer: '“So for the first few hours the paint they use is too thick.”',
          why: 'You make the same point again, and thick paint leads you to what the crew does next. Asking for questions buys you time. If no one speaks, you’re in the same place, except that everyone is now waiting for you.',
        },
        {
          q: 'You are asking management for a one-month trial with new paint. Halfway through you lose your thread completely. The chair says: “One more minute, then we’ll choose.” What do you say?',
          hint: 'Suppose this is your last sentence. What must they have heard?',
          options: [
            '“One moment, let me just look up where I was.”',
            '“What matters is this: I want to trial this paint for a month.”',
            '“Briefly how it began: the old paint kept coming off, and so…”',
            '“Then I’ll leave it here. I’ll email you the rest today.”',
          ],
          answer: '“What matters is this: I want to trial this paint for a month.”',
          why: 'Now they can choose, even if they missed part of your story. Looking up where you were is fine when there is time, but here your last minute goes on turning pages. And with the start of the story they still don’t know what you are asking.',
        },
        {
          q: 'The finance director asks how many cupboards a week go through the paint shop twice. This morning you knew. It’s somewhere in the folder in front of you. She is taking notes and needs it now. What do you say?',
          hint: 'What does she write down, and will it still be right later?',
          options: [
            '“About forty, I think. It might be a few more or fewer.”',
            '“I’ll email it this afternoon. Then you know it’s right.”',
            '“One moment, and I’ll give you the right figure.”',
            '“What matters to me now is the cause, not the number.”',
          ],
          answer: '“One moment, and I’ll give you the right figure.”',
          why: 'Ten seconds of turning pages, and she has the right figure. Emailing it is careful, but why wait for something that is in front of you? “About forty” sounds cautious, and still she writes down 40.',
        },
        {
          q: 'You’ve lost the thread. What fits each moment best? Match them.',
          kind: 'match',
          hint: 'Keep asking yourself: what do I still have, and what does the room see?',
          pairs: [
            ['You still have your last sentence. No one has noticed', 'Say that sentence in other words'],
            ['You have nothing left, and they vote in a minute', 'Go straight to your core sentence'],
            ['It has been quiet for ten seconds. Someone looks worried', 'Say “I’ve lost my place”'],
          ],
          why: 'If you still have your last sentence, that’s the shortest way back. If time is nearly up, the core goes first. And once everyone can see it, one ordinary sentence is calmer than pretending.',
        },
        {
          q: 'The steering group is about to say yes to your plan. Then you remember what you skipped: it stops the paint shop for two days. There is one minute left. What do you say?',
          hint: 'What exactly are they saying yes to now?',
          options: [
            '“Great. I’ll email you today what it means for the paint shop.”',
            '“Before you choose, let me take you through the whole plan once more.”',
            '“It does have some effects on the paint shop, but I’ll sort that out.”',
            '“I left one thing out: the paint shop will be down for two days.”',
          ],
          answer: '“I left one thing out: the paint shop will be down for two days.”',
          why: 'They hear it before they say yes, in one sentence. Email it afterwards, and they said yes to something they didn’t know. “Some effects” sounds honest, but leaves them guessing how big it is, and if they find out later, you have lost their trust.',
        },
        {
          q: 'Coffee came in, and you’ve lost your place. The chair asks: “Where were you?” You remember talking about dust from the saw room. You had not finished yet. What do you say?',
          hint: 'You don’t need the exact word you stopped at.',
          options: [
            '“Good question. Does anyone here happen to remember?”',
            '“At the dust from the saw room. It lands on the wet paint.”',
            '“I was nearly done, to be honest, so I’ll leave it there.”',
            '“To be safe, I’ll start again at the saw room itself.”',
          ],
          answer: '“At the dust from the saw room. It lands on the wet paint.”',
          why: 'You pick up your last point, and you’re off again. Asking the room is fine with a few colleagues. But here you did remember. “I’ll leave it there” spares you an awkward minute, but then nobody hears what you still wanted to say.',
        },
      ],
      practice: [
        {
          q: 'A friend is telling a joke: “A penguin walks into a café, sits down at the bar, and…” Then for a moment he loses the rest of the joke. How does he best carry on?',
          hint: 'What was the last thing the penguin did?',
          options: [
            '“So there he is, this penguin, at the bar, with his little legs…”',
            '“Well, anyway, it was really funny, you’ll have to trust me.”',
            '“Wait, I’ll start again. So a penguin walks into a café…”',
            '“Oh, but do you know the other one, with the two policemen?”',
          ],
          answer: '“So there he is, this penguin, at the bar, with his little legs…”',
          why: 'He keeps the penguin at the bar, and meanwhile he looks for the punchline. Starting all over can help too, but then he’ll soon be stuck in exactly the same spot. The punchline was never found.',
        },
        {
          q: 'Some colleagues prepare a sentence for when they lose their thread during a presentation. Which sentences let them carry on well? Select all that apply.',
          kind: 'all',
          hint: 'Say the sentence out loud. Does the room know afterwards that you’ll go on?',
          options: [
            '“Let me grab my sheet, and I’ll go on.”',
            '“Sorry, I’ve lost it. Sorry. This isn’t like me, really sorry.”',
            '“My story got ahead of me. One second, I’ll catch up.”',
            '“Right, I think you’ve got the most important part now.”',
            '“Let me see where I was. There, we’re back.”',
          ],
          answers: [
            '“Let me grab my sheet, and I’ll go on.”',
            '“My story got ahead of me. One second, I’ll catch up.”',
            '“Let me see where I was. There, we’re back.”',
          ],
          why: 'These three say briefly what is going on, and that you’ll continue. A bit of humour is fine if it suits you. Three sorries make the gap bigger. And with “you’ve got the most important part” you stop, when all you needed was a moment to look.',
        },
      ],
      situation: {
        scene: 'Steering group of the furniture maker, five people. You just said: “On Thursdays the lorry waits for the last cupboard.” Now your mind is blank. You do know what you came to ask for: from March, stop sawing an hour earlier on Thursdays. There are five minutes left, and no one has noticed anything.',
        ask: 'What do you say, in three sentences?',
        model: '“So every Thursday a driver stands waiting until we’re done. That’s why I’m asking you to stop sawing an hour earlier on Thursdays. We could do that from March.”',
        rubric: [
          'Your first sentence repeats your last point in other words',
          'You get to what you’re asking for, with the date',
          'You don’t say sorry: no one had noticed',
        ],
      },
      sayIt: 'Make up your own emergency sentence, one that suits you. Say it out loud three times, as casually as you can.',
      terms: [
        { term: 'picking up your last point', def: 'Saying your last point again in other words, until the next one comes back.' },
        { term: 'emergency sentence', def: 'A sentence you think of beforehand, for when your mind goes blank.' },
      ],
    },
    {
      id: 'speak.pressure.longday',
      gist: 'Give your preparation to the moment you can’t do over, and close each moment before the next one starts.',
      title: 'A day with three big moments',
      pre: [
        {
          q: 'Your update to the management team went badly. In a quarter of an hour you’re with a new client. In your head you keep replaying the update. You want your mind to be on the client then. What do you do with that quarter of an hour?',
          hint: 'What can you finish in a quarter of an hour, and what can’t you?',
          options: [
            'You work out where it went wrong, so you learn from it',
            'You ring your project leader to ask how it came across',
            'You note what is left to do, and read your first sentence',
            'You put it out of your mind, as the client knows nothing',
          ],
          answer: 'You note what is left to do, and read your first sentence',
          why: 'That fits in a quarter of an hour: the meeting is on paper, and you’re already a little bit with the client. Learning from what went wrong is worth doing, tonight. And putting it out of your mind is easier once it is written down somewhere.',
        },
      ],
      parts: [
        {
          id: 'weigh',
          title: 'Which moment weighs most?',
          teach: [
            'Tomorrow: the management team at nine, a first meeting at a chocolate factory at twelve, your hockey team at half past seven. Tonight you have one hour to prepare.\n\nThe management team feels biggest, because the most senior people are there. Ask something else: what can’t I do over? You’ll see the management team again in two weeks. The factory decides tomorrow whether to go on with you. That is your heaviest moment, and it gets most of your hour.',
            'If there are two heavy moments in one day, see if one can go. A colleague can sometimes do an update. A meeting can sometimes move a day.\n\nAsk the day before, and give a reason: “I want to be sharp for both.” At eleven o’clock on the day itself, it’s a cancellation.',
          ],
          why: [
            'A room full of directors feels heavy, even when little is at stake. Without that question, your hour goes to the people who make you most nervous.',
            'From practice: if you try to do it all yourself on a full day, it’s usually the last thing that gets half of you. And the last thing isn’t always the least important.',
          ],
          ask: ['r0'],
        },
        {
          id: 'fixed',
          title: 'What is fixed, what stays loose?',
          model: { id: 'speak.pressure.longday.fixed', after: 0 },
          teach: [
            'You can’t learn three stories word for word in an hour. You don’t need to.\n\nWrite out two sentences for each moment: your first one, and the one in which you ask for something. In between, a few words are enough.\n\nLeave loose what depends on the other person. Answers to questions no one has asked yet sound like a tape. And a talk to your team is allowed to creak a bit.',
          ],
          why: [
            'You say the first sentence when the tension is high. The request is the sentence it’s all about. In between you’ll find the words, because you know the content.',
          ],
          ask: ['r1'],
        },
        {
          id: 'close',
          title: 'Put a full stop after it',
          model: { id: 'speak.pressure.longday.close', after: 0 },
          teach: [
            'The meeting is over, but in your head it’s still running. Should I have said that differently? In a moment you’ll be with the client with half a mind.\n\nTake a minute and write a closing note, three lines:\n1. What do I still have to do here?\n2. When will I do it?\n3. Where will I start then?\n\nFold it, put it away, and read the first sentence of the next moment.',
          ],
          why: [
            'In two experiments, students who were interrupted briefly wrote down how they would pick things up again. Their next task then went better (Leroy and Glomb, 2018). That was desk work, not speaking.',
          ],
          ask: ['r2'],
        },
        {
          id: 'repair',
          title: 'Now, or tonight?',
          model: { id: 'speak.pressure.longday.repair', after: 0 },
          teach: [
            'A bad moment asks for two things, and they’re easy to mix up.\n\nPutting something right for someone else can be urgent. If somebody is working with your wrong figure today, you ring now: one sentence, the right figure, done.\n\nPutting something right for yourself can wait: how you came across, what you wish you had said. Do that tonight or tomorrow. How is in Projects, in “Leading yourself”.',
          ],
          why: [
            'Right after a bad moment everything feels urgent. The question “who will be in trouble over this today?” pulls the two apart.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Esther works for a firm that rents out care beds. At nine she told the management team that 14 beds are coming back. A director laughed: “You said that last month too.” She went red and rushed through the rest.\n\nAt a quarter past ten she sees in her folder that it is 40. Theo, the planner, arranges the lorries at twelve. At eleven she has a client.',
            ask: 'What does she do before eleven, and what does she save for later?',
            reveal: 'Now: she rings Theo. “It’s 40, not 14. Can you arrange the lorries for that?” She sends the management team the same sentence.\n\nFor tonight: the director’s remark, the red face, and how that 14 got into her story. That is on her closing note.\n\nWhat she doesn’t do: use that message to the management team to explain why she was talking so fast. No lorry will drive differently because of it.',
          },
          ask: ['r3', 'c1'],
        },
        {
          id: 'switch',
          title: 'From one to the other',
          teach: [
            'Now out loud, two conversations in a row. First your colleague in the corridor: he brings up your bad meeting. Keep it short and honest, and round it off.\n\nThen tap on. You’re straight in with the client. Take a breath, and start with them, not with your morning.',
          ],
          why: [
            'Otherwise the client gets the speaker you wish you had been an hour ago: too fierce, or too careful. He knows nothing about it, which is nice for both of you.',
          ],
          voice: {
            kind: 'reply',
            text: 'The meeting: you gave a wrong figure. The planner already has the right one. The client: a chocolate factory. One shift gets more done than the other, and no one knows why. You want to watch for two days first.',
            lines: [
              'Well, that wasn’t a great meeting, was it? What happened with that figure?',
              'Welcome! We haven’t met yet. Tell us, what would you do here first?',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['thenQuiet', 'coreFirst', 'calmPace'],
            compare: 'none',
          },
          ask: ['r4'],
        },
        {
          id: 'three',
          title: 'Three beginnings',
          teach: [
            'Record three openings in a row, one or two sentences each. Leave a few seconds of silence in between, and do something small: shift your feet, or turn round.\n\nListen back. Does each opening sound as if it is for those people? Or do you hear the management team three times?',
          ],
          why: [
            'On a long day your sentences slide into each other: by the evening you’re telling your team about ‘three points’. In a recording you hear that straight away.',
          ],
          voice: {
            kind: 'free',
            text: 'Nine o’clock, management team: 40 beds are coming back, and you want an extra lorry. Twelve o’clock, the factory: you want to watch for two days first. Half past seven, your team: tonight you practise the penalty corner.',
            seconds: 60,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'clearEnd', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What an experienced colleague might tell you: “Your next client wasn’t in your last meeting.”',
      recall: [
        {
          q: 'You have one hour tonight. Tomorrow you give the management team your fortnightly update, meet a client who then chooses a firm, and introduce a colleague. The management team makes you most nervous. Where does most of your time go?',
          hint: 'Suppose it goes badly. Which moment do you get again later?',
          options: [
            'To the figures for the managers and the questions they will ask',
            'To your first sentence with the client and what to ask him',
            'To three blocks of twenty minutes, one per moment',
            'To introducing your colleague, as you do that without notes',
          ],
          answer: 'To your first sentence with the client and what to ask him',
          why: 'You see the managers again in two weeks; by then the client has chosen. Nerves tell you how tense something feels, not what is at stake. Equal shares fit when the three moments weigh the same, and here they do not.',
        },
        {
          q: 'In twenty minutes you meet a new client. You want to ask if you may come and watch for a morning. You write out word for word just the sentences you are sure to say that way. Which are those? Select all that apply.',
          kind: 'all',
          hint: 'For which sentences do you not want to have to search?',
          options: [
            'Your explanation of what you do on such a morning',
            'The sentence you start with',
            'The joke about the lorries on the way over',
            'Your answer in case he happens to ask about the price',
            'The sentence in which you ask to come and watch',
          ],
          answers: [
            'The sentence you start with',
            'The sentence in which you ask to come and watch',
          ],
          why: 'Your first sentence and your request will certainly come, and there you don’t want to search. You don’t know if or how he will ask about the price, so just remember the figure. Your explanation depends on what he wants to know. And a joke read out isn’t funny.',
        },
        {
          q: 'In eight minutes you have a client. Before five you must send the director a figure that takes half an hour to work out. It stays on your mind, but soon the client needs your attention. What do you do?',
          hint: 'What fits in eight minutes, and what gets it out of your head?',
          options: [
            'You start working it out, so there is less to do later on',
            'You ask the client to start half an hour later than agreed',
            'You keep it in mind and read through your first sentence',
            'You write down that you will work it out at three',
          ],
          answer: 'You write down that you will work it out at three',
          why: 'With a time and a starting point on paper you no longer have to hold on to it, and you’ll easily make five o’clock. Starting now feels useful, but you’d walk in to the client halfway through a sum. And keeping it in mind is what your head has been doing all along.',
        },
        {
          q: 'Ten o’clock. In the management meeting you said 6 pallets where it’s 60. The buyer places the order at eleven. You’re embarrassed too, because you talked much too fast. You have five minutes now. What do you do?',
          hint: 'Who will be in trouble over this at eleven?',
          options: [
            'You ring the buyer: “It’s 60, not 6.”',
            'You email the buyer that a figure was wrong',
            'You first find out how that 6 got in',
            'You ring your project leader for advice',
          ],
          answer: 'You ring the buyer: “It’s 60, not 6.”',
          why: 'Otherwise a wrong order goes out at eleven. Finding out how it happened is necessary, but that can be done after eleven. With “a figure was wrong” the buyer still doesn’t know what to order. You ring your project leader after this.',
        },
        {
          q: 'You’ve just come from a bad management meeting. At the door the new client asks: “Busy morning?” You don’t want to lie, and you want to talk about them. What do you say?',
          hint: 'What will the conversation be about after your sentence?',
          options: [
            '“Tough one. I gave the management team a few wrong figures.”',
            '“Not really, very quiet. I was done early this morning.”',
            '“Quite full, yes. Mostly I’m curious about your two shifts.”',
            '“Yes, so forgive me if I’m still tired after that meeting.”',
          ],
          answer: '“Quite full, yes. Mostly I’m curious about your two shifts.”',
          why: 'It’s true, and you’re with them straight away. “Tough one” is true too, but then he asks on, and your first conversation starts with your figures. And if you say you’re tired, they’ll spend an hour checking whether it shows.',
        },
        {
          q: 'You listen back to your three openings. The ones for the management team and the client sound right. To your hockey team you say: “I’ll take you through three points.” What do you change?',
          hint: 'What will they be doing five minutes from now?',
          options: [
            'You write this opening out word for word as well',
            'You start with what they’re about to do on the pitch',
            'You make it two points, because it’s late already',
            'You say you’ve had a long day and will keep it short',
          ],
          answer: 'You start with what they’re about to do on the pitch',
          why: '“We’re practising the penalty corner” is theirs. “Three points” belongs to the management team, and so do two. Everyone understands that you’ve had a long day, but then the evening opens with your day and not with their training.',
        },
      ],
      practice: [
        {
          q: 'A waiter drops a bowl of soup at table four. It has been cleared up. Then he walks to table five, where they saw it all. He does not want their meal to be about the soup. What does he start with?',
          hint: 'What did the people at table five come for?',
          options: [
            '“Sorry about that a moment ago. It gave me a fright as well.”',
            '“One moment, please, I just need to get over that first.”',
            '“I suppose you won’t be having the soup? I’d understand.”',
            '“Good evening. Have you seen anything you like yet?”',
          ],
          answer: '“Good evening. Have you seen anything you like yet?”',
          why: 'Table five is hungry. For them the evening starts now. The joke about the soup is fun if they bring it up; if he opens with it, he takes table four along to table five.',
        },
        {
          q: 'It’s eleven o’clock, and your morning was a mess. Your next appointment starts at a quarter past. Three things are still on your mind. What do you do with each of them?',
          kind: 'match',
          hint: 'Ask of each thing: who will be in trouble over this, and when?',
          pairs: [
            ['At twelve a mechanic drives to the address you got wrong', 'Ring now'],
            ['You promised the director a list before five', 'Write it down, with a time'],
            ['Someone sighed when you started talking', 'Leave it until tonight, if you still remember it then'],
          ],
          why: 'The mechanic will soon be at the wrong door, so you ring him now. The list can wait a little, as long as you write down when you will make it. And that sigh? Maybe his train was late. You don’t need to do anything with that now.',
        },
      ],
      situation: {
        scene: 'Half past eleven. In the management meeting of the bed rental firm the director cut in on you three times, and you skipped your request for an extra lorry. That lorry is only for next month. At twelve you’re at the chocolate factory. In the lift your colleague asks: “Are you going to ring him now about that lorry?”',
        ask: 'What do you say to your colleague? And what is your first sentence at the factory?',
        model: '“No, that can wait until tomorrow. I’ve written down that I’ll ring him at nine.” And at the factory: “Thank you for having me. First I’d like to hear what you’ve noticed yourselves about the two shifts.”',
        rubric: [
          'You see that the lorry doesn’t have to be today',
          'There is a time next to what you still have to do',
          'Your first sentence at the factory is about them',
        ],
      },
      sayIt: 'Look at your diary for this week. Which moment can’t you do over? Say out loud the first sentence you want to say there.',
      terms: [
        { term: 'heaviest moment', def: 'The moment of the day you can’t do over. Most of your preparation goes there.' },
        { term: 'closing note', def: 'Three lines to close a moment: what is left, when, and where do I start then.' },
      ],
    },
  ],
};
