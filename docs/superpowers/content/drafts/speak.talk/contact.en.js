// speak.talk (EN), topic contact: Making contact. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.talk.opener',
      gist: 'Small talk is a hello: start from what you can both see, give one thing about yourself and ask one question back.',
      title: 'A first sentence',
      pre: [
        {
          q: 'Someone you have seen once before is standing at the coffee machine. You want to say something, but nothing clever comes to mind. What do you do?',
          hint: 'What does that first sentence actually have to achieve?',
          options: [
            'You wait until you think of something that is really worth saying',
            'You say something ordinary about what you can both see, like the queue',
            'You ask what she does and how her department is organised',
            'You nod and take out your phone, so she need not do anything',
          ],
          answer: 'You say something ordinary about what you can both see, like the queue',
          why: 'It does not have to be clever. An ordinary sentence about the queue shows that you have noticed her, and it is easy to say something back. Asking how her whole department is organised is a lot at the coffee machine.',
        },
      ],
      parts: [
        {
          id: 'greeting',
          title: 'Small talk is a hello',
          teach: [
            'You have been at a town hall for a few weeks. Nel from the permits desk is in the coffee corner. “Oh, you again.”\n\nShe does not want to know how long your contract runs. She is saying hello, with a few extra words. You say hello back.\n\nThat first sentence is your opener. It does not have to deliver anything: no information, no impression, no plan. “Is it still raining?” wins no prizes, and it does not need to.',
          ],
          why: [
            'In a study of 151 employees over fifteen working days, small talk lifted people’s mood and also distracted them (Methot and others, 2021). So do it. Keeping it short is our own advice.',
          ],
          ask: ['r0'],
        },
        {
          id: 'see',
          title: 'Start with what you see',
          teach: [
            'Where does that sentence come from? Look around. The queue, the rain, the printer, a box of pastries. You can both see it, so she has nothing to explain.\n\n“That machine is really thinking it over today.”\n\nBetter about things than about her. “You look tired” is also something you see, but now she has to account for herself to someone she does not know.',
          ],
          why: [
            'From practice: something happening in front of you both needs no background. The other person can join in with three words.',
          ],
          ask: ['r1'],
        },
        {
          id: 'detail',
          model: { id: 'speak.talk.opener.detail', after: 0 },
          title: 'One thing about you, then back',
          teach: [
            'After the opener you give something small of yourself, a detail of your own: “I came by bike, which was a mistake.” Then one question back: “Did you get caught too?”\n\nThe detail gives her something to react to. The question shows that this is not only about you.\n\nKeep it small. One detail is enough; save your life story for a long train ride. And one question, not a list.',
          ],
          why: [
            'Only asking soon feels like an intake. Only telling feels like broadcasting. With one of each, she can choose how far to join in.',
          ],
          ask: ['r2'],
        },
        {
          id: 'short',
          title: 'Short is not a no',
          teach: [
            '“Mm,” says Nel, and she looks at her screen again. You think: that was silly of me.\n\nProbably not. Maybe she has an angry applicant on her mind, or it is her first cup. A short answer is no rejection.\n\nLeave it there: a nod, “have a good one”, and walk on. Tomorrow you say good morning again. No repairing it with three more questions, and no asking whether you did something wrong.',
          ],
          why: [
            'After a first conversation, people often think the other person liked them less than they really did (Boothby and others, 2018). Your own verdict afterwards is a harsh one.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is invented. The coffee corner, Monday. The beans have run out.\n\nYour first idea: say nothing, you only know Nel by sight.\n\nWhat you say: “No beans. I was really counting on those. Is tea the safe option?”\n\n“Mm. They come Tuesday,” says Nel, and walks off.\n\nYou do not follow her. On Wednesday she is there again. “So, beans?” she says. “Come on, I know a better machine.”',
          },
          ask: ['r3', 'r4'],
        },
        {
          id: 'round',
          title: 'Now out loud',
          teach: [
            'One round of Small talk. Someone you hardly know is at the coffee machine, and they start.\n\nAnswer, add one thing about yourself and end with one question. Say it the way you would say it there: holding a cup, not standing behind a lectern.',
          ],
          why: [
            'In your head an answer like this is finished at once. Out loud you notice it has grown three times as long as you planned.',
          ],
          drill: { id: 'smalltalk', promptId: 'scenario:s01' },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What you may hear when it clicks: “Oh, you too?”',
      recall: [
        {
          q: 'In the kitchen corner Nel says: “Oh, you’re here again.” You just want to be friendly. Which answer fits?',
          hint: 'Is this a question that needs an answer?',
          options: [
            '“Yes, according to my contract I am here until the end of March.”',
            '“Morning! Yes, me again. The coffee here is starting to grow on me.”',
            '“Yes! So how many applications are sitting with you people now?”',
            '“Yes, meeting at nine, then interviews, then the steering group.”',
          ],
          answer: '“Morning! Yes, me again. The coffee here is starting to grow on me.”',
          lintOk: 'the word list misses the link; every option is something a colleague would really say',
          why: 'She says hello, you say hello back. Your end date answers a question nobody asked. The applications can wait for your interview. And your diary is mainly exciting to you.',
        },
        {
          q: 'It is pouring outside. A member of staff you do not know has wet hair, and there is a cake on the table. Which sentence starts from what you both see and is not about her?',
          hint: 'What are you both looking at?',
          options: [
            '“You got properly soaked, didn’t you? Did you come far on your bike?”',
            '“I heard there is a new system coming. Are you already working with it, then?”',
            '“That cake is not there for nothing. Do you know whose birthday it is?”',
            '“Good, I’ve caught you by the cake. I’m here about the service desks.”',
          ],
          answer: '“That cake is not there for nothing. Do you know whose birthday it is?”',
          why: 'The cake is on the table for both of you. You can see her wet hair too, but that is about her. The new system and your desks are about work that is not in sight: she has to switch her mind to it first. Cake is safe. Also tasty.',
        },
        {
          q: 'Nel asks: “So, finding your way around here?” You are both waiting for hot water. Which answer turns it into a chat?',
          hint: 'What does Nel get to carry on with?',
          options: [
            '“Yes, it’s fine. Everyone here is very kind to me.”',
            '“First I was at a bank, then two years in health care, and here since May.”',
            '“Not bad. How long have you worked here, in what role and for whom?”',
            '“Nearly. Yesterday I hunted ten minutes for the loo. Did you, at first?”',
          ],
          answer: '“Nearly. Yesterday I hunted ten minutes for the loo. Did you, at first?”',
          why: 'A small story of your own and one question. “Fine” is polite and that ends it. Your career is a long story for a cup of tea. Three questions at once sound like a form.',
        },
        {
          q: 'You tell Nel the soup looks good. She says “Mm” and looks at her phone again. You want to keep things pleasant between you. What do you do?',
          hint: 'What do you really know now about what she thinks of you?',
          options: [
            'You leave it, and greet her just as cheerfully tomorrow',
            'You ask one more thing, about her weekend, to make up for it',
            'You ask if you are bothering her, so that is cleared up at once',
            'You stop speaking to her from now on, as she clearly prefers',
          ],
          answer: 'You leave it, and greet her just as cheerfully tomorrow',
          lintOk: 'the word list misses the link; every option is something a colleague would really say',
          why: 'One “mm” says little: she may be reading something annoying. Another question now costs her effort, and “am I bothering you?” forces her to reassure you. Silence for ever is a big result of one bowl of soup.',
        },
        {
          q: 'By the lift you ask Nel how things are. “Busy,” she says, without looking up. You want to stay friendly and not hold her up. What do you do? Select all that apply.',
          kind: 'all',
          hint: 'Which reactions leave her nothing more to do?',
          options: [
            'You say “Good luck with it” and walk on',
            'You explain that you were just showing some interest',
            'Tomorrow you simply say good morning again',
            'You keep asking what is so busy, until she opens up',
            'You ask the person next to her what she has against you',
          ],
          answers: ['You say “Good luck with it” and walk on', 'Tomorrow you simply say good morning again'],
          why: 'The door stays open and it costs her nothing. Explaining, pressing and asking around turn one busy moment into something she has to deal with.',
        },
        {
          q: 'At the lunch table a man from the client, whom you hardly know, asks: “Good weekend?” You want to turn it into a chat. What is the best answer?',
          kind: 'best',
          hint: 'For each answer, check what he can do with it.',
          options: [
            '“Yes, fine, nothing special. And you, where did you go and who with?”',
            '“I put a cupboard together on Saturday and ended up with four screws left.”',
            '“I built a cupboard and had four screws left over. Been doing any DIY?”',
            '“Yes, sure. Have you seen Friday’s minutes yet? There was something in there for us.”',
          ],
          answer: '“I built a cupboard and had four screws left over. Been doing any DIY?”',
          close: '“I put a cupboard together on Saturday and ended up with four screws left.”',
          lintOk: 'the word list misses the link; every option is something a colleague would really say',
          why: 'The screws are something to laugh about, and the question hands him the turn. Without a question it works too if you know each other already. Someone from the client then has to work out whether he may join in.',
        },
      ],
      practice: [
        {
          q: 'Four places, four first sentences. Which sentence starts from what you can both see there? Match them.',
          kind: 'match',
          hint: 'In each sentence, find the thing being looked at.',
          pairs: [
            ['The coffee machine beeps and does nothing', '“I think it wants attention first.”'],
            ['The meeting room is still locked', '“Which of us has not got the key?”'],
            ['There is a box of filled cakes', '“Somebody is celebrating, or making up for something.”'],
            ['The printer is flashing red', '“I hardly dare look which tray it is.”'],
          ],
          why: 'None of the four is funny enough for television, and it need not be. Each points at something the other person already sees, and anyone can answer that.',
        },
      ],
      situation: {
        scene: 'The coffee corner, quarter past eight. A note on the machine says: “Out of order.” A woman you have never spoken to is filling a glass with tea.',
        ask: 'What do you say to her?',
        model: '“I already know that note, and I have only been here a week. Is tea the standard emergency plan?”',
        rubric: [
          'You start from something you can both see',
          'There is one small thing about yourself in it',
          'You end with one question she can answer briefly',
        ],
      },
      sayIt: 'Pick someone you will see tomorrow and hardly know. Picture what is around you both and say your first sentence out loud.',
      terms: [
        { term: 'opener', def: 'Your first sentence to someone. It is a hello and does not have to deliver anything.' },
        { term: 'detail of your own', def: 'A small, concrete thing about yourself that the other person can react to.' },
      ],
    },
    {
      id: 'speak.talk.exit',
      gist: 'Give the other person something to carry on with, take up what he offers, and stop with one friendly line and a true reason.',
      title: 'Keep talking, stop nicely',
      pre: [
        {
          q: 'At a drinks do you have been talking to someone for ten minutes. Your train leaves in a quarter of an hour. How do you best round off the conversation?',
          hint: 'After you have done it, what does he know about why you left?',
          options: [
            'You wait for a silence and then calmly move on',
            'You say you still need a quick word with a colleague',
            'You say your train is leaving, and that you enjoyed it',
            'You say: “Well, I’d better be going then”',
          ],
          answer: 'You say your train is leaving, and that you enjoyed it',
          why: 'With one honest sentence he knows why you are leaving, and that it isn’t about him. “I’d better be going” is polite, but he may think you found him boring. And the colleague is an excuse: a moment later he sees you walk out with your coat on.',
        },
      ],
      parts: [
        {
          id: 'offer',
          title: 'Throw out a hook',
          teach: [
            'Pieter works in the test lab of a cable factory. At lunch he asks: “Good weekend?” If you say “fine”, he has to think up something new himself.\n\nTry: “Fine, the kitchen is gone. I have never been so pleased to see a canteen.”\n\nNow he can choose: the kitchen, the DIY, the canteen. That is how you throw out a hook: you put something in your answer that the other person can carry on with. One is enough. A building report with photos is a lecture.',
          ],
          why: [
            'An answer with nothing in it leaves all the work to the other person. He has to pull the next question out of thin air, and cannot do that for long.',
          ],
          ask: ['r0'],
        },
        {
          id: 'take',
          title: 'Take up what he offers',
          teach: [
            'Pieter does it too: “DIY, yes. I have a caravan that thinks up something new every spring.”\n\nThat is where you go: “What has it come up with this year?”\n\nNot back to your own kitchen, and not suddenly the test plan. What he brings up himself, he usually likes to talk about. So you need nothing clever: the subject is already on the table, next to his sandwich.',
          ],
          why: [
            'He picked that caravan himself. He did not pick a subject out of your head, and he may have nothing to say about it.',
          ],
          ask: ['r1'],
        },
        {
          id: 'stop',
          model: { id: 'speak.talk.exit.stop', after: 0 },
          title: 'One closing line, true reason',
          teach: [
            'A chat is allowed to run out. End it yourself with a closing line: something kind about what he told you, plus why you are going. “I have to be at the test bench at one. Good luck with that caravan.”\n\nUse the real reason. Someone who says “just getting coffee” and sits down at his desk gets seen. Nothing special to do? “I’d better get back to it” is true enough.\n\nThen actually go.',
          ],
          why: [
            'In a study of 932 conversations, almost none stopped at the moment both people wanted (Mastroianni and others, 2021). They did not know it of each other either. So somebody has to say it.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is invented. Friday, the canteen. Pieter: “So, getting the hang of all these cables?”\n\nYour first idea: “Yes, fine.”\n\nWhat you say: “I can spot a drum now. On Monday I could not.”\n\nPieter grins. “Wait till you have had to wind one back by hand. I did that for a whole summer.”\n\nYou take it up: “A whole summer? Where was the motor?”\n\n“That was me.”\n\nTen minutes later: “My train goes at half past four. I will never look at those drums the same way.”',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'At the table',
          teach: [
            'One round of Small talk, at a client dinner. The plant manager sits next to you and starts.\n\nAnswer with one hook in it. Keep it short enough for a man holding a fork, and then give him the turn.',
          ],
          why: [
            'At a table he cannot walk away. After a short answer he chooses whether to ask more; after three minutes he has no choice left.',
          ],
          drill: { id: 'smalltalk', promptId: 'scenario:s02' },
          ask: ['r4'],
        },
        {
          id: 'say',
          title: 'Just the closing line',
          teach: [
            'Now you practise the ending. Pieter has been talking about his allotment and its slugs for a quarter of an hour, and you have a train to catch.\n\nRecord your closing line: something of his in it, the real reason, and then nothing more. No “well then”, no sorry, no second goodbye.',
          ],
          why: [
            'If you keep talking after your closing line, you open the conversation again. Then you have to say goodbye twice, which is harder.',
          ],
          voice: {
            kind: 'free',
            text: 'Pieter has been talking about his allotment and the slugs for fifteen minutes. Your train leaves at a quarter to five.',
            seconds: 15,
            measure: ['pace', 'endings'],
            check: ['hisWord', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What you may hear after a good closing line: “Off you go. The rest next week.”',
      recall: [
        {
          q: 'A buyer at the cable plant asks: “So, how was your holiday?” Which answer gives them something to ask more about?',
          hint: 'After which answer does he know at once what to ask?',
          options: [
            '“Very good, I properly recovered. Nice and quiet, thanks.”',
            '“Good. We went camping and the first night my mattress floated off.”',
            '“Good. Monday Lyon, Tuesday Avignon, Wednesday the coast, then Nice.”',
            '“Good, thank you very much. But now back to work, because there is plenty waiting.”',
          ],
          answer: '“Good. We went camping and the first night my mattress floated off.”',
          why: 'One floating mattress makes you want to know more. “Nice and quiet” is kind and dead. The whole route is a travel report with no gap to jump into. “Back to work” closes it.',
        },
        {
          q: 'Pieter says: “Quiet weekend. Just Saturday on a steam train with the kids.” You want to turn it into a nice chat. What do you say?',
          hint: 'Which of his words is the liveliest?',
          options: [
            '“How nice. We went to the DIY store on Saturday.”',
            '“Good. Did you get a chance to look at Friday’s readings?”',
            '“A real steam train? Who liked it most, you or them?”',
            '“Lovely. And did you do anything else this weekend?”',
          ],
          answer: '“A real steam train? Who liked it most, you or them?”',
          why: 'You stay with what he put on the table himself. The DIY store moves it to you, the readings move it to work. And “anything else” says the train was not enough.',
        },
        {
          q: 'At a drinks do you have been talking to a man about his sailing boat for twenty minutes. Nobody is waiting for you, but you want to see the rest of the room. You want to be honest and not offend him. What do you say?',
          hint: 'Which sentence will still stand up tomorrow?',
          options: [
            '“Lovely boat. I am going to do a round of the room. Fair winds!”',
            '“I’ll just get myself a drink. Stay there, I’ll be right back.”',
            '“I see my colleague waving, she needs me rather urgently.”',
            '“Well, there you are. It is nearly six o’clock already, eh.”',
          ],
          answer: '“Lovely boat. I am going to do a round of the room. Fair winds!”',
          lintOk: 'the word list misses the link; every option is something a colleague would really say',
          why: 'Doing a round of the room is allowed, that is what drinks are for. The drink and the waving colleague are made up, and he can see that. With “nearly six” he has to guess what you mean.',
        },
        {
          q: 'In the corridor your client is telling you with enthusiasm about her new kitchen. Your meeting starts in three minutes. What is the best thing to do?',
          kind: 'best',
          hint: 'What does she know after your sentence, and what doesn’t she?',
          options: [
            'You listen until she has finished, then hurry to your meeting',
            'You say: “I have to run, sorry!” and walk on',
            'You say: “Lovely! We must talk about this another time.”',
            'You say: “My meeting is about to start. Enjoy the kitchen!”',
          ],
          answer: 'You say: “My meeting is about to start. Enjoy the kitchen!”',
          close: 'You say: “I have to run, sorry!” and walk on',
          why: 'She hears why you are going and that you listened. “Sorry, got to run” is honest, and enough if you are already late, but then she doesn’t know whether you heard her story. “Another time” sounds warm, but it is a promise, and she doesn’t know you have to go.',
        },
        {
          q: 'Someone asks: “Done anything fun?” Which answers give him something to carry on with? Select all that apply.',
          kind: 'all',
          hint: 'Can you think of a follow-up question other than “such as?”',
          options: [
            '“Played hockey. We were ready at half past eight and the umpire was not.”',
            '“No, nothing much really, it was fairly quiet.”',
            '“Made my gran’s soup. She must never hear about it.”',
            '“Yes, sure, it was a perfectly good weekend. And you?”',
            '“Oh, just a weekend, you know how it is, over before you know it.”',
          ],
          answers: [
            '“Played hockey. We were ready at half past eight and the umpire was not.”',
            '“Made my gran’s soup. She must never hear about it.”',
          ],
          why: 'The umpire and the soup raise a question by themselves. “And you?” hands back the turn with nothing attached, so the other person starts from scratch.',
        },
        {
          q: 'After work Pieter is telling you about the catfish in his aquarium. Your bike is at the repair shop, which closes at five. You want to be honest, and warm as well. What do you say?',
          hint: 'Hold each sentence against the two things you know.',
          options: [
            '“I have to go, I have still got loads to do. See you soon!”',
            '“The bike shop shuts at five. Give the catfish my regards.”',
            '“Nice, that aquarium! I need to make a call, back in a minute.”',
            '“I have to go to the bike shop. Sorry for interrupting you.”',
          ],
          answer: '“The bike shop shuts at five. Give the catfish my regards.”',
          why: 'You give the real reason, and something of his: that way he knows you listened. “Sorry for interrupting you” is honest too, but turns an ordinary goodbye into something awkward. “Loads to do” sounds like an excuse, and “back in a minute” is one.',
        },
      ],
      practice: [
        {
          q: 'The plant manager comes to stand next to you at the gate and asks how you are getting on. A short chat follows, and you end it. Put it in the right order.',
          kind: 'order',
          hint: 'Which line cannot exist without someone else’s line before it?',
          items: [
            '“Not bad. I did just get lost among the cable drums.”',
            '“Lost? Last year a courier wandered round here for half an hour.”',
            '“Half an hour! Did the parcel make it?”',
            '“I have to get on to the test lab. If I can find it.”',
          ],
          why: 'You throw out getting lost, he comes back with the courier, you take him up, and you close with something from the chat itself. As far as is known, the courier got out.',
        },
      ],
      situation: {
        scene: 'After your presentation you are at the coat rack with a production manager. He says: “I’m off tomorrow. The shed at last.” Your lift leaves in two minutes.',
        ask: 'What do you say about his shed, and how do you close?',
        model: '“A day off with a shed. Is that tidying up or knocking down?” And after his answer: “My lift is waiting. I hope you find the floor again.”',
        rubric: [
          'Your first sentence picks up the shed',
          'You give the real reason you are going',
          'Your goodbye is short and then you leave',
        ],
      },
      sayIt: 'Someone asks tomorrow how your weekend was. Say out loud now a two-sentence answer with one hook in it.',
      terms: [
        { term: 'throw out a hook', def: 'To put something in your answer that the other person can ask about or carry on with.' },
        { term: 'closing line', def: 'The sentence that ends a chat: something friendly and the real reason you are going.' },
      ],
    },
    {
      id: 'speak.talk.floor',
      gist: 'First read the place and the hands, ask about the work you can see, and stay the same on the shop floor and upstairs.',
      title: 'On the floor and in the boardroom',
      pre: [
        {
          q: 'First day at a glass factory. An operator is taking bottles off a moving belt and checking them. He does not know you. When do you start a chat?',
          hint: 'Look from his side: what does your sentence cost him now?',
          options: [
            'At once, or he will think you are standing there checking on him',
            'When he looks up or the belt stops, and then briefly',
            'At the end of his shift, then you are sure not to disturb him',
            'As soon as you are beside him, loud enough to carry over the belt',
          ],
          answer: 'When he looks up or the belt stops, and then briefly',
          lintOk: 'the word list misses the link; every option is something a colleague would really say',
          why: 'He needs his eyes and hands for the bottles, so a conversation disturbs him now. When the belt stops or he looks up, he has a moment. At the end of his shift he probably wants to go home.',
        },
      ],
      parts: [
        {
          id: 'place',
          title: 'Read the place first',
          teach: [
            'On the shop floor a chat works differently from one at the coffee machine. Look first. How loud is it? What is he doing? How much time is there?\n\nAnd who is coming to whom? You walk into his workplace, so you are the guest. Say who you are and what you are there to do. At the coffee machine he chose to stand there and can walk off. At his own machine he cannot.',
          ],
          why: [
            'Someone working at a moving belt cannot leave when you start. All he can do is put up with you standing there.',
          ],
          ask: ['r0'],
        },
        {
          id: 'hands',
          title: 'Watch his hands',
          teach: [
            'Aziz checks bottles at the end of the cooling tunnel. Every few seconds he picks one up. No question now.\n\nA good moment: the belt has stopped, he looks up himself, or his hands are empty. In doubt: “Is this a good time?” A no is fine: “I’ll come back later.”\n\nDanger is a separate matter. If someone could get hurt, you warn him at once and fetch the supervisor on the floor.',
          ],
          why: [
            'A bottle he misses while answering you can end up with the customer. Your question can wait ten minutes.',
          ],
          ask: ['r1'],
        },
        {
          id: 'curious',
          model: { id: 'speak.talk.floor.curious', after: 0 },
          title: 'Curious without prying',
          teach: [
            'Ask about what is happening in front of you: “What are you looking for in a bottle like that?” He knows all about it and you know nothing, and you may let that show.\n\nLeave out for now: who does sloppy work, what he earns, how things are at home, and what he thinks of his boss. If you write something down, say what it is for and whether his name goes with it. If you do not know, say so, and find out.',
          ],
          why: [
            'Questions about people make him wonder what you will do with the answer. With a question about the bottle in his hand he can see that at once.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is invented. You stand at the inspection point with a folder under your arm. Aziz holds a bottle to the lamp and throws it in the glass bin. He is wearing earplugs. You want to know why that bottle had to go, and whether it happens often.',
            ask: 'What do you do now, and what do you say later?',
            reveal: 'Now: a nod, nothing more. His hands are busy and he cannot hear you well.\n\nWhen the belt stops: “I am here this week from the consultancy. Is this a good time? How could you tell that bottle was no good?”\n\nAziz picks up the next reject and holds it to the lamp. “Bubble in the neck. No, there. You look as if you are about to taste wine.”\n\nHow often it happens, you ask later. With your pen ready, it sounds like a count of his mistakes.',
          },
          ask: ['r2'],
        },
        {
          id: 'same',
          title: 'The same upstairs and down',
          teach: [
            'With the director you often have an appointment, a room and twenty minutes. Your sentences are about other things and get to the core sooner.\n\nYou do not change: the same you. No copied accent on the floor, no pretend love for their football club, and no sudden grand words upstairs. Say nothing on the floor about management that you would not say upstairs, and the other way round.',
          ],
          why: [
            'The floor and the board talk to each other too. Someone with two stories gets found out one day, and then loses his credit in both rooms.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'round',
          title: 'The first operator',
          teach: [
            'Now a round from the real world: your first day at a new client, and you speak to an operator.\n\nFirst think where she is standing and what her hands are doing. Then say your first sentences out loud: who you are, why you are there, and your question.\n\nThe task asks what annoys her. About the work is fine, about people is not. Start from something you can see, and keep your question small. If she says nothing, that is fine too.',
          ],
          why: [
            'On paper a first question like this looks ordinary. Out loud you hear whether it is a question or an inspection.',
          ],
          drill: { id: 'real', promptId: 'work:w22' },
          ask: ['r5'],
        },
        {
          id: 'say',
          title: 'Now for the director',
          teach: [
            'Same morning, different place. The director is next to you at the lift and has two minutes.\n\nRecord what you say: something you saw this morning, and one question that can get more than a yes or no. Name nobody. And talk the way you talked downstairs, only about something else.',
          ],
          why: [
            'With a director it is tempting to report everything you saw. What you heard from an operator is not yet news for upstairs.',
          ],
          voice: {
            kind: 'free',
            text: 'The director of the glass factory, by the lift, two minutes. This morning you spent an hour at the bottle inspection.',
            seconds: 20,
            measure: ['pauses', 'pace'],
            check: ['oneOpen', 'calmPace'],
            compare: 'none',
          },
          ask: ['r6', 'c0'],
        },
      ],
      said: 'What you may hear on the floor when it went well: “Come on, I’ll show you.”',
      recall: [
        {
          q: 'In the forming hall you both wear earplugs, it is that loud. An operator walks back and forth between two machines. Your question can be answered today or tomorrow. What do you do?',
          hint: 'What does your question do to his path?',
          options: [
            'You ask it loud and short, so it is over quickly',
            'You wave him over to you, so he does not have to look for you',
            'You ask the shift leader instead, so he is not bothered',
            'You nod, move out of the way and wait for a calm moment',
          ],
          answer: 'You nod, move out of the way and wait for a calm moment',
          lintOk: 'the word list misses the link; every option is something a colleague would really say',
          why: 'Your question is in no hurry and his machines are. Waving takes him off his work. The shift leader surely knows something, but that is how he thinks it goes, not how the operator does it.',
        },
        {
          q: 'The belt is running. Aziz glances up and says: “Go ahead, but I won’t be looking at you.” You have ten questions about the inspection. What do you do?',
          hint: 'What exactly did he make room for?',
          options: [
            'You ask them in quick succession, now that he has said yes',
            'You ask one now, and when the rest would suit him better',
            'You say it does not matter and walk on without asking',
            'You wait until he does look at you, even if that takes the afternoon',
          ],
          answer: 'You ask one now, and when the rest would suit him better',
          lintOk: 'the word list misses the link; every option is something a colleague would really say',
          why: 'He offers a little attention, with his eyes on the bottles. Ten questions are far more than that. Walking off turns down what he offered, and standing there waiting looks over his shoulder.',
        },
        {
          q: 'First day at the belt, you know nobody. Which questions are curious without prying? Select all that apply.',
          kind: 'all',
          hint: 'With which question could the answer cause someone trouble later?',
          options: [
            '“What do you look out for when you hold a bottle up?”',
            '“Who on the other shift makes the most mistakes?”',
            '“What do you do when the belt suddenly stops?”',
            '“Is your shift leader any good to work with?”',
            '“How long did it take before you could see that so fast?”',
          ],
          answers: [
            '“What do you look out for when you hold a bottle up?”',
            '“What do you do when the belt suddenly stops?”',
            '“How long did it take before you could see that so fast?”',
          ],
          why: 'These three are about his work and his skill. The other two ask for a verdict on people who are not there, from someone who does not know where it will end up.',
        },
        {
          q: 'An operator asked how you like it here, and you said: nice people, gloomy canteen. In the afternoon the director asks the same. She and the operators talk to each other regularly. What is the best answer?',
          kind: 'best',
          hint: 'What if she and the operator talk to each other later?',
          options: [
            'That you are impressed by her company and its direction',
            'Something about the people; the canteen is not your brief',
            'Nice people, and to be honest a rather gloomy canteen',
            'That the operators find the canteen gloomy and want it changed',
          ],
          answer: 'Nice people, and to be honest a rather gloomy canteen',
          close: 'Something about the people; the canteen is not your brief',
          lintOk: 'the word list misses the link; every option is something a colleague would really say',
          why: 'It is your own impression, so you can give it in both places. Leaving out the canteen is polite, and fine if you had not mentioned it to anyone yet. Here it gives two different answers. And with “the operators find” you put your words in their mouths.',
        },
        {
          q: 'A colleague swears along on the floor and acts like a fan of the team’s football club. He does not like football. “That gets them talking,” he says. What is the strongest objection?',
          hint: 'What happens at the first question about Sunday’s match?',
          options: [
            'That swearing at work does not suit a consultancy',
            'That he will spend more time on football than on the work',
            'That they notice when it is put on, and then believe him less',
            'That the director may hear it and think he is taking sides',
          ],
          answer: 'That they notice when it is put on, and then believe him less',
          why: 'One question about the line-up and he is stuck. Swearing and time can be discussed, but the real risk is that after that they also stop believing his interest in the work.',
        },
        {
          q: 'An operator has just stopped her machine and is pulling off her gloves. She does not know you and looks at you. You want to ask her something about her work. Which opening fits?',
          hint: 'What does she want to know first about someone with a folder?',
          options: [
            '“Hi, I’m here this week with the consultancy. Is now all right?”',
            '“Hi! That’s a great machine you’ve got there. How old is that thing actually, then?”',
            '“Hi, I’m looking for waste here. Where do you lose the most time?”',
            '“Hi, don’t panic, I really have not come to check on anybody.”',
          ],
          answer: '“Hi, I’m here this week with the consultancy. Is now all right?”',
          why: 'She knows who you are and may say no. The machine is a nice subject, but she does not yet know who is asking. “Looking for waste” sounds like an audit, and so does “don’t panic”, in its own way.',
        },
        {
          q: 'The director asks by the lift: “So, what are they saying downstairs?” You have only spoken to one operator. He is fed up with the new roster and doesn’t know that you might tell the director. What is the best thing to say?',
          hint: 'Whose story is that, and does he know you are standing here?',
          options: [
            '“One of them is fed up with the new roster, I won’t say who.”',
            '“They seem quite happy downstairs, I heard nothing special.”',
            '“I have only spoken to one. What would you like to know from them?”',
            '“The new roster really bothers them, you ought to know that.”',
          ],
          answer: '“I have only spoken to one. What would you like to know from them?”',
          why: 'You are honest about how little you know, and what the operator told you stays between the two of you. Without a name the director can still guess who it was. “Quite happy” is not true, and “bothers them” turns one man into a whole shift.',
        },
      ],
      practice: [
        {
          q: 'You spend a morning in a factory and want to ask an operator something about his work. You see him at four moments. What do you do at each moment?',
          kind: 'match',
          hint: 'For each moment, check whether he can and whether he wants to.',
          pairs: [
            ['The belt is running and his hands are busy', 'Nod and wait'],
            ['The belt has stopped and he looks at you', 'Say who you are and ask if now suits'],
            ['He is in the break room with his sandwich', 'An ordinary chat, your questions can wait'],
            ['He says: “Not now”', '“Fine, I’ll try this afternoon”'],
          ],
          why: 'When his hands are full, you are in his way. When the belt has stopped he has time, but he doesn’t know yet who you are. His break is his own, so leave your questions out of it. And if he says no, you come back later.',
        },
      ],
      situation: {
        scene: 'The mixing hall of the glass factory. An operator is carrying a bucket of broken glass to the hopper. You want to know how he decides how much broken glass goes in. He does not know you.',
        ask: 'What do you do now, and what do you say afterwards?',
        model: 'I step aside and wait until the bucket is empty. Then: “I’m here this week with the consultancy. Have you got a minute? How can you tell how much old glass can go in?”',
        rubric: [
          'You wait until his hands are free',
          'You say who you are and leave him room to say no',
          'You ask about the work you can see in front of you',
        ],
      },
      sayIt: 'Say out loud how you introduce yourself in two sentences to someone who is busy working. Then say them again as if it were the director.',
      terms: [
        { term: 'good moment', def: 'A moment when the other person can talk: hands free, quiet enough, and he may say no.' },
        { term: 'the same you', def: 'Other subjects on the floor and in the boardroom, but no other person and no other story.' },
      ],
    },
    {
      id: 'speak.talk.business',
      gist: 'Move from chat to work openly or not today; if you would not say aloud why you are asking, do not ask.',
      title: 'From small talk to business',
      pre: [
        {
          q: 'At a reception someone from another company tells you about a problem you know a lot about. You may want to help her, but it should not feel like selling. What do you do first?',
          hint: 'She is there with a glass in her hand. What do you not know yet?',
          options: [
            'Say that you do that, before the moment has passed',
            'Find out whether she wants to go on about it here and now',
            'Show that you know a great deal about such problems',
            'Name a rough price, so she knows where she stands',
          ],
          answer: 'Find out whether she wants to go on about it here and now',
          why: 'Someone who mentions a problem is not asking for help yet. Maybe she just wants to complain for a moment. If you start at once on what you do or what it costs, it feels to her as if you want to sell something.',
        },
      ],
      parts: [
        {
          id: 'signal',
          title: 'Is this a question yet?',
          teach: [
            'At a trade association’s reception stands Jolanda, head of operations at a packaging company. “Those changeovers. They are driving me mad.”\n\nThat is not yet a question. Signs that she wants to go further: she asks how you would go about it, she comes back to it herself, she looks for a quieter spot.\n\nAlso check who is listening, and whether you have something to offer. If not: just sympathise, and let her enjoy her herring.',
          ],
          why: [
            'Answer every sigh with an offer, and at the next reception all you will hear about is the weather.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'open',
          title: 'Say that you are switching',
          teach: [
            'If you want to start on work, say so. That is stepping over openly: “May I talk shop for a moment? We help companies with changeovers. Shall I ring you next week?”\n\nShe sees what you are doing and can say no. As a junior you promise no price and no result. Say who is coming along: “I’ll bring my project lead.”\n\nHow to raise a problem with an existing client is in “Growing an account”, under Projects.',
          ],
          why: [
            'An offer that sounds like an offer can be weighed. Wrapped in friendly interest, she only finds out later what she walked into.',
          ],
          ask: ['r2'],
        },
        {
          id: 'nottoday',
          title: 'Not today',
          teach: [
            'Not stepping over is a choice too. Leave it if a competitor is listening, if she says it in confidence, if she is done with work, or if you cannot deliver.\n\nYou may still throw out a hook, something she can take up if she wants: “I could talk about that for hours, but not with a meatball in my hand.”\n\nIf she does not take it up, that is her answer. What she told you in confidence, you do not pass on without asking.',
          ],
          why: [
            'She told it to someone at a standing table, not to a consultancy. How you handle it decides whether she tells you anything again.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is invented. Jolanda, quietly: “Between us: our new planning software is a disaster. The board does not know yet.” Someone from another firm is nodding along beside you. Your firm does a lot with planning software, and you have nothing to do yet in January.',
            ask: 'Do you step over? What do you say now, and what do you do tomorrow?',
            reveal: 'Not here: she says “between us” and someone else is listening.\n\nNow: “That sounds like a lot of hassle for you.” And later, when you are alone together: “Would you like to talk it over some quiet time? Just say.”\n\nTomorrow: pass nothing on. Not even to your project lead, with her name, without her yes.\n\nThat you have time in January has nothing to do with it.',
          },
          ask: ['r3'],
        },
        {
          id: 'tactic',
          model: { id: 'speak.talk.business.tactic', after: 0 },
          title: 'When friendliness becomes a trick',
          teach: [
            'Interest turns into a trick when there is a hidden aim behind it that you would not say out loud.\n\nTest yourself. Would you have asked about her son’s exam if there could never be an assignment in it? Could you say why you are asking?\n\nWarning signs: you note private things in order to use them, you suddenly agree with everything, or every pleasant chat ends at your services.\n\nCaught yourself? Leave the offer for today.',
          ],
          why: [
            'You need not pretend that you are never looking for work. She knows, you are standing there with a name badge. It is about what you keep quiet.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'reply',
          title: 'Jolanda at the standing table',
          teach: [
            'Your turn. Tap “Hear it”, look away and answer Jolanda. Then she says something more, and you answer again.\n\nFirst give back what you heard. Decide yourself whether you start on work. If you do, do it audibly. Promise nothing that is not in your hands.',
          ],
          why: [
            'What she says after your first answer can change what fits. So listen afresh before you carry on with your plan.',
          ],
          voice: {
            kind: 'reply',
            text: 'A trade association reception. Jolanda runs operations at a packaging company. You are junior: you do not know prices or your colleagues’ diaries.',
            lines: [
              'Oh, don’t. Every Tuesday we stand still because the wrong rolls of film are waiting. I dream about it by now.',
              'Yes, that. Say, you lot do something with this kind of thing, don’t you? Not that I’m signing anything tonight, mind.',
            ],
            earFirst: true,
            after: 'First an annoyance of every Tuesday: standing still because of the wrong rolls of film. Then a question about your work, with a limit to it: she signs nothing tonight.',
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'noShrink'],
            compare: 'none',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What you may hear after stepping over openly: “Yes, give me a ring.” Or: “Not tonight.” You can go on with either.',
      recall: [
        {
          q: 'After an industry day a manager says: “Our planning jams every single week.” Meanwhile he is looking round the room and spearing a cube of cheese. What do you read in this?',
          hint: 'What is he doing while he says it?',
          options: [
            'An opening: he raises the problem himself, so you offer help',
            'A remark over a drink: you sympathise and see if more comes',
            'A test: he wants to see whether you dare say what you can do',
            'A limit: he does not want to talk work, so you change the subject',
          ],
          answer: 'A remark over a drink: you sympathise and see if more comes',
          why: 'He asks nothing and is already looking elsewhere. Offering help at once turns a sigh into a sales talk. Changing the subject quickly is odd too: he is welcome to go on.',
        },
        {
          q: 'At a reception a client complains about her machine for the third time. She takes you aside: “How do you tackle something like that?” You did such a project yourself. The speech starts in five minutes. What do you do?',
          hint: 'Count the signs she is giving.',
          options: [
            'You sympathise with her and leave work alone for tonight',
            'You explain the approach in full, now that she asks for it',
            'You say briefly how you start and suggest a time to talk',
            'You ask your project lead to ring her about it tomorrow',
          ],
          answer: 'You say briefly how you start and suggest a time to talk',
          why: 'She asks for it herself, in a quiet place. So you may answer, and briefly, because the speech is about to start. Just sympathising fits when she is simply grumbling, or someone else is listening. Passing it on fits when you do not know the answer, but you did such a project.',
        },
        {
          q: 'Over coffee a client mentions a stock problem of the kind your firm often works on. You are junior and want a follow-up. Which sentence is best?',
          kind: 'best',
          hint: 'After which sentence does she know what you want, and what she can turn down?',
          options: [
            '“Funny you should say that. Shall we have lunch, just for fun?”',
            '“We’ll solve that for you, count on a third less stock.”',
            '“If you ever need anything, you know where to find us, eh.”',
            '“May I talk shop? We help with that. Shall we give you a ring?”',
          ],
          answer: '“May I talk shop? We help with that. Shall we give you a ring?”',
          close: '“If you ever need anything, you know where to find us, eh.”',
          why: 'She sees the step and can say no. “You know where to find us” is polite and may be enough with a passing contact, but nothing happens. The lunch hides the aim, and a third less is not yours to promise.',
        },
        {
          q: 'At a reception Jolanda tells you about a problem in her company. Your firm could help her. In which situations do you still not bring that up tonight? Select all that apply.',
          kind: 'all',
          hint: 'Look at who can hear it, and at what she herself shows.',
          options: [
            'She says it quietly, and her board does not know yet',
            'Her biggest competitor is at the same standing table',
            'She asks how you tackle it, and you are standing apart',
            'She says she does not want to hear another word about work tonight',
            'Her company is not yet a client of your firm',
          ],
          answers: [
            'She says it quietly, and her board does not know yet',
            'Her biggest competitor is at the same standing table',
            'She says she does not want to hear another word about work tonight',
          ],
          why: 'You would spread something that is still secret, let a competitor listen in, or act as if you hadn’t heard her “no work tonight”. If she asks herself, it is fine. And it doesn’t matter that she isn’t a client yet, if you say honestly that this is about work.',
        },
        {
          q: 'After every drinks do, a colleague notes down his contacts’ children and hobbies. Next time he brings them up, just before his offer. What is wrong here?',
          hint: 'Could he say out loud why he writes it down?',
          options: [
            'For him their stories are a run-up to what he does not say',
            'Private matters simply do not belong in a work conversation',
            'He writes it down; from memory it would have been sincere',
            'He gets to his offer too fast; after more talking it would be fine',
          ],
          answer: 'For him their stories are a run-up to what he does not say',
          why: 'Remembering is fine, with a note too. It goes wrong because the question about the children serves to make his offer land more softly. Talking longer only makes the run-up longer.',
        },
        {
          q: 'At the reception a client asks: “What does something like that cost with you? I want to put it in my budget tomorrow.” You are junior and do not know the rates. What do you say?',
          hint: 'What do you know for sure, and who knows the rest?',
          options: [
            '“Usually a few thousand euros. That’s an estimate, mind you.”',
            '“That depends on the machines. How many have you got?”',
            '“I don’t know. I’ll ask my project lead to ring you.”',
            '“We’ll work that out properly. You’ll get a quote next week.”',
          ],
          answer: '“I don’t know. I’ll ask my project lead to ring you.”',
          lintOk: 'the word list misses the link; every option is something a colleague would really say',
          why: 'You are honest, and she hears it from someone who knows the rates. An estimate is in her budget tomorrow, even if you call it an estimate. Asking how many machines she has makes sense if you can then name a price, and you cannot.',
        },
      ],
      practice: [
        {
          q: 'At a birthday your aunt asks at length about your job, your house and your hockey. Then she pulls a leaflet about her insurance out of her bag. Why does that leaflet grate so much?',
          hint: 'What do you think of those three questions afterwards?',
          options: [
            'Three questions in a row at a party is simply an interrogation',
            'The questions turn out to be a run-up, so they no longer feel meant',
            'She had better have posted that leaflet first, with a card',
            'You never start about insurance at a birthday, simple as that',
          ],
          answer: 'The questions turn out to be a run-up, so they no longer feel meant',
          lintOk: 'a light case outside work; the other options are things people at the table really say',
          why: 'Had she said “May I ask you about your insurance?”, you could have said yes or no, and the rest would still be interest. Now you even doubt the question about your hockey.',
        },
        {
          q: 'At a drinks do Jolanda tells you about a problem your firm knows well, and she wants to hear more. You want to be open that you are now talking about work. Put your sentences in the right order.',
          kind: 'order',
          hint: 'What must she know before she can answer about a time to talk?',
          items: [
            '“Standing still every Tuesday, that is rotten.”',
            '“May I take that up seriously for a moment?”',
            '“We work out with companies why the wrong material is waiting.”',
            '“Shall I ring you next week? No is fine too.”',
          ],
          why: 'First her story, then the notice that you are switching, then what you do, and last a suggestion she can turn down. Ask for a time first and she does not know what for.',
        },
      ],
      situation: {
        scene: 'A trade association’s New Year reception. Jolanda: “My best team leader is leaving. I can’t think about anything else.” Your firm does a lot with teams, and you are looking for work for January.',
        ask: 'What do you say, and do you start on your services?',
        model: '“That is a blow, if it is your best one. Is it settled already?” I do not start on our work. If she asks later how we tackle such things, I say so openly and suggest a call.',
        rubric: [
          'You respond first to what it is for her',
          'You do not slide into your services unannounced',
          'You say when you would start on work openly',
        ],
      },
      sayIt: 'Say out loud your own sentence for stepping over openly, with what you do in it and a no that is allowed.',
      terms: [
        { term: 'stepping over openly', def: 'Saying that you are now starting on work, so the other person can say yes or no.' },
        { term: 'hidden aim', def: 'What you want to achieve with a question or a kindness and do not say out loud.' },
      ],
    },
  ],
};
