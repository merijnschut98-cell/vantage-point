// perf.behaviour (English, draft): topic H3 Getting red on the table, four levels.
// Basis (hidden): why red stays hidden. Werkkennis (askred): ask so that bad news comes, and the hour after.
// Gevorderd (confidence): what may happen with news you hear. Expert (blame): work where red is punished, and when to start measuring.
export default {
  lessons: [
    {
      id: 'perf.behaviour.hidden',
      gist: 'Red often stays hidden for ordinary reasons: fear, feeling it is pointless, loyalty to a colleague, or hoping to fix it first.',
      title: 'Why red stays hidden',
      pre: [
        {
          q: 'A planner has known for a week that an order will be late and says nothing. What could well be behind this?',
          options: ['He does not mind if the customer has to wait longer', 'He does not know this order is part of his planning', 'He hopes to catch up before anyone notices it', 'He wants the team leader to look foolish to the boss'],
          answer: 'He hopes to catch up before anyone notices it',
          why: 'Silence often has an ordinary reason. Bad will is usually not the first place to look.',
        },
      ],
      parts: [
        {
          id: 'reasons',
          title: 'Four ordinary reasons',
          teach: [
            'Red is a number or status that falls outside what was agreed. When someone does not tell you about it, you quickly think: he is hiding something. Often it is simpler.\n\nFour reasons come up a lot: fear of the reaction, the feeling that reporting changes nothing, loyalty to a colleague, and hoping to fix it first.',
            'These four are a working division, not a law. Someone can have two at once. In a small interview study (Milliken and colleagues, 2003, 40 employees), the reason named most often was fear of being seen in a bad light.',
          ],
          why: [
            'Each reason asks something different of you. Think of hiding first and you will ask in the wrong tone.',
            'The study says what is common, not what is holding this one person back. That you have to ask.',
          ],
          simpler: [
            'Think of a child with a broken vase. It may fear the angry voice, think it will not matter anyway, or want to glue it first. You always see the same thing: silence.',
            'Think of a weather forecast. It says what usually happens. Whether it rains on your street you only see when you look outside.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'scared',
          title: 'Afraid or given up?',
          teach: [
            'Two reasons look alike and ask for different things. Someone who is afraid watches faces, waits, and asks: “Will this stay between us?” Someone who has given up says: “I have said that so often, nothing happens anyway.”\n\nFear is helped by a quiet moment and knowing what happens with the news. Giving up is only helped by something happening, and by you reporting that back. Ask, for example: “What happened the last time you raised it?”',
          ],
          why: [
            'Reassurance does not help someone who has given up, and promising change does not help someone who is afraid.',
          ],
          simpler: [
            'Think of two people who will not go to the dentist. One is scared of the drill, the other thinks it will not help anyway. The same words get neither into the chair.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'fix',
          title: 'Fix it myself first',
          teach: [
            'Someone who wants to fix it first means well. The price is time: the later the news, the less can still be done. Above all he needs to be allowed to report while he works on it: “Report it and carry on.”\n\nLoyalty to a colleague is different: someone does not want to get another person into trouble. He wants to know what will happen to his colleague.',
            'What can you do yourself? Ask the person privately what makes it hard, and look together at what the team leader needs to know. Go along if he wants. Deciding is not yours. If in doubt, talk to your own project lead.',
          ],
          why: [
            'Reporting early leaves room to help. Just before the date, the customer can only hear that it is too late.',
            'You have no authority over the planning. The team leader can decide, and your project lead knows your assignment.',
          ],
          simpler: [
            'Think of a leak under the sink. Turning it off yourself is fine. But if you do that without calling the landlord, the cellar may already be full before he knows.',
            'Think of a new neighbour who asks for help. You help him carry things but you do not sign his contract. That is how you help someone report without taking over his decision.',
          ],
          ask: ['r2'],
        },
        {
          id: 'planner',
          title: 'An example: the planner',
          example: {
            kind: 'worked',
            text: 'This example is made up. Noor is a planner. For a week she has known that order 412 will be late because a part is not arriving on time. In the daily stand-up she says nothing.\n\nYou ask her privately: “What makes it hard to say this now?” She names two things. She hopes the supplier will deliver after all, and last time the team leader got angry in the meeting.\n\nYou agree that she tells him today, with a proposal. You offer to come along, but she is the one who tells him. How to bring bad news is in the lesson Honest status.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “I wanted to be sure it was really going wrong first.”',
      recall: [
        {
          q: 'An operator says about a fault: “I have reported it three times. Nothing changes anyway.” Which reason do you mainly hear?',
          options: ['He has given up: in his view reporting is pointless', 'He is afraid: he expects to be punished for the fault', 'He is loyal: he wants to keep a colleague out of trouble', 'He wants to fix it himself before he reports it'],
          answer: 'He has given up: in his view reporting is pointless',
          why: 'He says reporting gets him nothing. Reassurance will not help; showing that something happens will.',
        },
        {
          q: 'A technician tells you something in a low voice and keeps glancing at the team leader’s door. What does he need most?',
          options: ['A promise that something about the problem changes this week', 'A list of the faults he still has to record in the system', 'An instruction to try to sort it out himself once more', 'To talk where nobody listens in, and hear what you will do'],
          answer: 'To talk where nobody listens in, and hear what you will do',
          why: 'Watching the door points to fear of the reaction. A promise about the outcome is one you cannot keep.',
        },
        {
          q: 'A planner says: “If I report it now, it looks as if I cannot cope. I will fix it first.” What is best to agree with him?',
          options: ['He carries on and reports when it really does not work out', 'He reports it today and meanwhile works on the solution', 'He stops and hands the whole problem to the team leader', 'He reports it at the next monthly meeting, with a plan'],
          answer: 'He reports it today and meanwhile works on the solution',
          why: 'That way he keeps his own role and the team leader gets the chance to help in time.',
        },
        {
          kind: 'best',
          q: 'A warehouse worker says: “I saw Sem miscounting, but he is my mate.” What is the best first reaction?',
          options: ['Ask what he thinks will happen to Sem if this gets known', 'Promise that you will tell nobody that Sem miscounted', 'Say that loyalty is nice but that he has to report Sem', 'Go to Sem yourself and tell him to count more carefully'],
          answer: 'Ask what he thinks will happen to Sem if this gets known',
          close: 'Promise that you will tell nobody that Sem miscounted',
          why: 'He wants to know what will happen to his colleague. You cannot always keep a promise of silence made in advance.',
        },
      ],
      practice: [
        {
          q: 'Match what someone says to what he probably needs from you.',
          kind: 'match',
          pairs: [
            ['“I will end up with the blame.”', 'Knowing what happens with the news'],
            ['“I have said that so often.”', 'Seeing that something is done with it'],
            ['“I will get it right myself.”', 'Room to report and keep working'],
            ['“I do not want to grass on Sanne.”', 'Knowing what this means for Sanne'],
          ],
          why: 'Each sentence fits a different reason: fear, giving up, fixing it alone or loyalty.',
        },
        {
          q: 'Which things can point to giving up rather than to fear? Choose all that apply.',
          kind: 'all',
          options: ['He says it has often been reported and nothing came of it', 'He keeps looking around him while he is talking', 'He shrugs and starts talking about something else', 'He asks whether you can leave his name out'],
          answers: ['He says it has often been reported and nothing came of it', 'He shrugs and starts talking about something else'],
          why: 'Looking around and asking to stay unnamed point more to fear of the reaction.',
        },
        {
          q: 'You suspect a planner is keeping something to herself. Put the steps in a logical order.',
          kind: 'order',
          items: ['Ask her privately what makes it hard', 'Listen for the reason and ask further', 'Agree who hears it and when'],
          why: 'Ask first, then understand, and only then agree. Without knowing what holds her back, you agree the wrong thing.',
        },
      ],
      situation: {
        scene: 'You notice that planner Iris says nothing in the daily stand-up about an order that is waiting for material and may be late. After the meeting you are both by the coffee.',
        ask: 'What do you say to her?',
        model: 'I saw order 412 is still waiting for that part. I don’t want to put you on the spot: is something making it hard to raise that in the meeting? We could look together at what you might propose to the team leader.',
        rubric: [
          'Names what you saw, without blame',
          'Asks what makes it hard instead of guessing',
          'Offers help with reporting without taking it over',
        ],
        pushback: {
          lines: [
            'There is nothing going on, it will work out fine.',
            'If I say that, the whole room comes down on me.',
          ],
          model: 'Maybe it will. How long do you give it before the customer needs to know? And if the meeting is hard: tell the team leader one to one. I’ll come with you if you like.',
          rubric: [
            'Takes her worry seriously without pretending all is well',
            'Asks for a cut-off moment',
            'Offers a safer way to report',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why red often stays hidden, and what someone who is afraid needs that someone who has given up does not.',
      terms: [
        { term: 'Red', def: 'A number or status that falls outside what was agreed and needs attention.' },
        { term: 'Daily stand-up', def: 'A short team meeting at the start of the day, often by the board.' },
        { term: 'Working division', def: 'A handy way to sort things that you should not treat as a proven rule.' },
      ],
    },
    {
      id: 'perf.behaviour.askred',
      gist: 'Ask about worries instead of whether all is well, agree when to phone, and use the hour after.',
      title: 'Asking so that the bad news comes',
      pre: [
        {
          q: 'You want to know whether a delivery is at risk. Which question will probably get you the most?',
          options: ['“Is everything going well with next week’s delivery?”', '“You have not been holding anything back about it, have you?”', '“What worries you most about next week’s delivery?”', '“Next week’s delivery is on time, that is right, isn’t it?”'],
          answer: '“What worries you most about next week’s delivery?”',
          why: 'This question assumes there may be something to report. The other three invite a simple yes or no.',
        },
      ],
      parts: [
        {
          id: 'yes',
          title: 'A question that gets a yes',
          teach: [
            '“Everything all right?” nearly always gets a yes. Yes is the easiest answer, it is friendly, and the talk is over.\n\nThe same goes for questions that offer the answer: “That will work out, won’t it?” You are asking for confirmation. Someone who doubts has to disagree with you first, and not everyone does.',
          ],
          why: [
            'You usually get the answer your question asks for. If you want to hear doubt, the question has to leave room for it.',
          ],
          simpler: [
            'Think of the waiter who asks: “Was everything to your liking?” You say yes even if the soup was cold. You want no fuss and he is busy.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'worry',
          title: 'A question that gets something',
          teach: [
            'Ask openly and concretely, and assume there is something: “What worries you most?” or “What could stop this?” Then wait. Silence is part of it.',
            'In experiments (Minson and colleagues, 2018), a question that assumed a problem drew more admissions than one that did not. These were negotiations and job interviews, not shop floors. When someone asked about something rare, the asker was liked less.',
          ],
          why: [
            'A question about worries makes worries normal. Nobody has to prove first that it is really going wrong.',
            'It is a pointer, not a guarantee. So ask about ordinary worries, never about something that sounds like an accusation.',
          ],
          simpler: [
            'Think of a doctor who asks where it hurts, instead of whether you feel fine. Then you are allowed to point at something.',
            'Think of a new recipe. It worked in a test kitchen, but you only know in your own kitchen whether it works for you.',
          ],
          ask: ['r1', 'c1', 'c2'],
        },
        {
          id: 'call',
          title: 'Phone when in doubt',
          teach: [
            'Agree beforehand when someone phones: as soon as he starts to doubt, not only when he is certain. Make it concrete: “If you think: I may not make this, phone me.”\n\nSay too that one call for nothing is fine. Otherwise people still wait until they are sure it is going wrong.',
          ],
          why: [
            'Being sure usually comes too late. While there is doubt, there is still time to arrange something.',
          ],
          simpler: [
            'Think of a lookout at a level crossing. You want him to call when he sees something move, not once the train has arrived.',
          ],
          ask: ['r2'],
        },
        {
          id: 'hour',
          title: 'The hour after',
          teach: [
            'After the bad news comes one sentence as a first reaction; that is in the lesson Building psychological safety. Then you say three things: what happens now, who will hear it from you and when he hears back. And then you do it.\n\nAs a consultant you do not decide. Say who does, for instance the team leader, and talk to your own project lead if in doubt.',
          ],
          why: [
            'Someone who reports something and hears nothing back will not report next time. So the hour after is the proof.',
          ],
          simpler: [
            'Think of a parcel you cannot find. A message saying “we are looking and will call you tomorrow” already helps. If someone then really calls, you will phone again next time.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Operator Yara phones at ten: the filling machine is leaking and the evening order is in danger. After your first reaction you say: “I am getting the team leader now. You will hear from him or from me before eleven, even if nothing has been decided.”\n\nYou go straight to the team leader with what Yara saw. He decides about the machine and the order. At five to eleven you are back with her: the technician arrives at one.',
          },
          ask: ['r3', 'c3'],
        },
      ],
      said: 'What you hear in projects: “I did ask whether it was going well, and he said yes.”',
      recall: [
        {
          q: 'A team leader asks the operators every morning whether all is well and never hears anything. What explains that best?',
          options: ['The operators have no problems in this period', 'Put like that, agreeing takes less effort than objecting', 'The team leader asks the question too early in the day', 'The operators want to get to know him better first'],
          answer: 'Put like that, agreeing takes less effort than objecting',
          why: 'A question that invites yes gets yes. It says little about whether there are problems.',
        },
        {
          q: 'A new consultant wants to find where the plan could break. Which sentence should he say to the planner?',
          options: ['“I take it the plan holds this week, just say if that is so.”', '“Have you checked this week’s plan thoroughly enough?”', '“Are there problems with the plan you have not reported yet?”', '“Which order could go wrong first this week, and why?”'],
          answer: '“Which order could go wrong first this week, and why?”',
          why: 'The planner starts thinking and names an order. After the first sentence he says yes; after the last two he defends himself and keeps the rest to himself.',
        },
        {
          q: 'A team leader says: “Phone me once you are sure the order will not make it.” What do you suggest to him?',
          options: ['“Ask them to phone once the order officially shows as late in the system.”', '“Ask them to phone when it concerns a big customer.”', '“Ask them to phone as soon as they doubt, even if it turns out fine.”', '“Ask them to report it in writing at the end of the shift.”'],
          answer: '“Ask them to phone as soon as they doubt, even if it turns out fine.”',
          why: 'Then they phone while there is still time. Waiting for the system or the end of the shift is too late, and with big customers only, the small ones stay silent.',
        },
        {
          q: 'An operator phoned about a leak. What is best to say to her after your first reaction?',
          options: ['“I am fetching the team leader; you will hear from us before eleven.”', '“I will look after it, you just carry on with your work.”', '“You had better have told the team leader about this straight away.”', '“Put it in the logbook and we will look at it on Thursday.”'],
          answer: '“I am fetching the team leader; you will hear from us before eleven.”',
          why: 'She waits calmly and phones again next time. After the first she keeps guessing, after the third she stops phoning, and after the fourth she hears nothing until Thursday.',
        },
      ],
      practice: [
        {
          q: 'Match each question to the answer you are likely to get.',
          kind: 'match',
          pairs: [
            ['“All well here?”', 'A short yes and nothing more'],
            ['“That will work on Friday, won’t it?”', 'A yes, even if he doubts'],
            ['“What worries you about Friday?”', 'A concrete point, after some thought'],
          ],
          why: 'The shape of the question helps decide which answer is easy.',
        },
        {
          q: 'You ask operator Bram: “Where is the risk for you this week?” He says: “Oh, it’s all right. Only that one pump is acting up.” What do you say?',
          options: ['“Fine, if it holds up, we will just look again next week.”', '“Surely you should have reported that pump a long time ago.”', '“Leave that pump to me, I will phone maintenance for you.”', '“Acting up how? What do you hear or see, and since when?”'],
          answer: '“Acting up how? What do you hear or see, and since when?”',
          why: 'After the first he drops the pump. After the second he says nothing next time. With the last you lose his knowledge and take over his report.',
        },
        {
          q: 'Bram then says: “Since Monday. I didn’t want to make a fuss, it may be nothing.” What do you answer?',
          options: ['“Since Monday? You really should have said so much earlier.”', '“Better once for nothing. Who needs to hear this from you today?”', '“No matter, we will wait a while until you are sure of it.”', '“That is no fuss, I will raise it in the meeting for you.”'],
          answer: '“Better once for nothing. Who needs to hear this from you today?”',
          why: 'He learns that phoning in doubt is right, and it stays his report. After blame he goes quiet, after waiting it may be too late.',
        },
        {
          q: 'Someone reports a problem on the line. Put the steps in the right order.',
          kind: 'order',
          items: ['Let him finish and thank him briefly', 'Say what happens now and who will hear it', 'Do what you have just said', 'Come back at the agreed time, also without news'],
          why: 'First listen, then say what you will do, then do it, and then report back what came of it.',
        },
      ],
      situation: {
        scene: 'You walk along for a morning. The team leader asks every day “Everything all right?” and everyone says yes. Afterwards he asks you how he could hear sooner what is going wrong.',
        ask: 'What do you advise him?',
        model: 'Ask it differently: “What are you worried about for today?” And wait a moment. Agree that they phone you when in doubt, not when certain. And when someone says something, tell them what you’ll do with it and come back to it.',
        rubric: [
          'Replaces the yes question with a question about worries',
          'Agrees to phone when in doubt',
          'Says he reports back what happens',
        ],
        pushback: {
          lines: [
            'I haven’t got time for long talks in the morning.',
            'If they start reporting all sorts of things, I have to do something with them.',
          ],
          model: 'I get that. It’s one question each, two minutes. And yes, you have to do something, but not solve everything yourself. Say honestly what you’ll do, who handles it and when they’ll hear. Would you try it with one crew this week?',
          rubric: [
            'Acknowledges the time pressure without dropping the plan',
            'Explains that reporting back is not the same as solving everything',
            'Proposes a small trial',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you ask so that bad news arrives in time.',
      terms: [
        { term: 'Worry question', def: 'An open question that assumes there may be something to report.' },
        { term: 'Report back', def: 'To let someone know what happened with what he reported.' },
        { term: 'Line', def: 'The row of machines or stations a product passes along one after another.' },
      ],
    },
    {
      id: 'perf.behaviour.confidence',
      gist: 'Decide for what you hear who gets to hear it, with or without the name, and promise only what you can keep.',
      title: 'What do you do with what you hear?',
      pre: [
        {
          q: 'By the coffee a technician says: “I’ll tell you something, but you must not pass it on.” What do you answer?',
          options: ['“I’m glad to listen, but with danger or fraud I cannot keep quiet.”', '“Fine, whatever you say stays between us, I promise you that.”', '“Then I’d rather not hear it, take it to your team leader.”', '“Go ahead, I’ll decide afterwards myself who needs to know.”'],
          answer: '“I’m glad to listen, but with danger or fraud I cannot keep quiet.”',
          why: 'He now chooses knowing the limit. After the first promise he later feels deceived, after the third answer he walks away, and after the last he tells nothing.',
        },
      ],
      parts: [
        {
          id: 'promise',
          title: 'Do not promise too much',
          teach: [
            'Someone who tells you something sometimes asks: “Will this stay between us?” Promise only what you can keep. State the limit before he tells you: “I can keep a lot to myself. If it’s about danger, fraud or harassment, not all of it.”\n\nThen he chooses for himself. As a consultant you work for a client and have your own project lead; you may say that too.',
          ],
          why: [
            'A promise you later break costs more trust than an honest limit set beforehand.',
          ],
          simpler: [
            'Think of a friend who says: “I’ll keep your secret, unless you are in danger.” You know where you stand and can choose what you tell.',
          ],
          ask: ['r0'],
        },
        {
          id: 'name',
          title: 'With or without the name?',
          teach: [
            'Ask: “May I pass this on, and may your name go with it?” Pass on what is needed and no more. Often the topic is enough, without a name.\n\nIf he says no and it is not danger, fraud or harassment, do not give his name. You can help him say it himself, or choose together what may be passed on.',
          ],
          why: [
            'The name belongs to him. Give it away and nobody will tell you anything next time.',
          ],
          simpler: [
            'Think of a neighbour who says the bin is always put out too late. You can pass the complaint on without saying who made it, if she wishes.',
          ],
          ask: ['r1', 'c0', 'c1'],
        },
        {
          id: 'five',
          title: 'A team of five',
          teach: [
            'In a small team everyone knows who said something, even without a name. So if the complaint is in a team of five, “without a name” is not the same as anonymous.\n\nSay that honestly to the teller. Then he can choose: say it himself, with your help, or not yet.',
          ],
          why: [
            'Someone is counting on protection that is not there, and finds out only when the other person looks at him.',
          ],
          simpler: [
            'Think of a cake in a family of five. Say that someone has taken a piece and everyone looks at once at who was just in the kitchen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'routes',
          title: 'Three routes',
          teach: [
            'Three kinds of news do not stay with you.\n\nDanger: report it at once under the company’s rules, with what is needed to fix it, and say that you are doing so.\n\nSigns of fraud: tell your own lead, follow the company’s rules and do not investigate yourself.',
            'Harassment: listen, do not promise silence, and point to the confidential adviser. The person chooses the next step, unless there is immediate danger or a rule obliges you to report. In doubt, ask that adviser or your own lead for advice, without the name. Ask at the start who that is at the client and at your firm.\n\nThis is not legal advice: check the client’s rules.',
          ],
          why: [
            'With danger, waiting is itself the risk. With fraud, your own digging can spoil evidence and put people under suspicion wrongly.',
            'Someone who is harassed may keep control. Take it away and often nothing more comes.',
          ],
          simpler: [
            'Think of smoke, a missing cash box and a nasty remark. For smoke you phone at once, the cash box you leave to whoever handles it, and for the remark you ask what the other wants.',
            'Think of a bunch of keys that is not yours. You take it to whoever handles it, you don’t go looking for the owner yourself, and you ask for advice when unsure.',
          ],
          pictures: [{ id: 'perf.behaviour.confidence.routes', alt: 'Table with four kinds of news: danger, signs of fraud, harassment and other news, with who hears it and whether the name goes along.' }],
          ask: ['r3', 'c2'],
        },
        {
          id: 'day',
          title: 'Five things in one day',
          teach: [
            'You pass other news to whoever can act on it, with as little of a name as you can. A name goes along only if the teller agrees. The table shows it as what you heard, who hears it and whether the name goes along.',
          ],
          why: [
            'Most news is just work. It can help someone else fix things without anyone being suspected.',
          ],
          simpler: [
            'Think of a complaint about the canteen. You tell the manager the soup is often cold, not who said so at the table.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. In one day you hear this: a technician says a guard has been taken off a machine and the machine is running. An operator suspects that hours are being booked that were not worked. A planner says a colleague makes remarks about her body. A welder finds the new board awkward. A team leader says an order will be late and that he will phone the customer himself on Friday.',
            ask: 'For each of the five, decide who hears it, whether the name goes along and when you act.',
            reveal: 'The guard: report it at once under the company’s rules, and tell the technician you are doing so. The hours: your own lead, under the rules, no digging of your own. The remarks: listen, name the confidential adviser, she chooses the next step. The board: if he agrees, take the topic to whoever runs the board, without his name. The order: the team leader has it in hand; you do nothing but remember it.',
          },
          ask: ['r4', 'c3'],
        },
      ],
      said: 'What you hear in projects: “I’m not telling you this officially, mind.”',
      recall: [
        {
          q: 'An operator wants to tell you something and first asks whether it will stay secret. Which reaction fits best?',
          options: ['“Go ahead, whatever you say stays between us here, I promise.”', '“Then keep it to yourself, as I can’t do anything with it.”', '“I can’t promise that about danger, fraud or harassment.”', '“Tell me first, then I’ll decide later whether it stays secret.”'],
          answer: '“I can’t promise that about danger, fraud or harassment.”',
          why: 'The operator knows the limit and chooses. A promise you break later; sent away he goes quiet, and deciding afterwards feels to him like a trap.',
        },
        {
          q: 'A technician says the planning is never right and does not want his name mentioned. What do you do with the topic?',
          options: ['Give his name, or the complaint about planning goes nowhere', 'With his agreement, pass it to whoever plans, without the name', 'Leave it, since without a name a consultant can do little', 'Say it in the team meeting and ask who recognises it'],
          answer: 'With his agreement, pass it to whoever plans, without the name',
          why: 'No danger, fraud or harassment, so he decides about his name. In the team meeting everyone guesses who it was.',
        },
        {
          q: 'A team of three people complains to you about shift handover. One of them does not want to be recognised. What do you tell him?',
          options: ['“Without a name nobody will know it comes from you, don’t worry.”', '“Then I’ll just name another colleague as the source of the complaint.”', '“If you didn’t want to be recognised, you shouldn’t have told me.”', '“Even without a name they can guess it was you, in so small a team.”'],
          answer: '“Even without a name they can guess it was you, in so small a team.”',
          why: 'He hears honestly what the protection is worth and can then choose. Naming someone else is lying.',
        },
        {
          q: 'A worker says someone makes unwanted remarks and wants to do nothing yet. There is no immediate danger and no duty to report. What do you do?',
          options: ['Tell the team leader at once, with the worker’s name', 'Take it up with the colleague yourself, without saying who told', 'Say who the confidential adviser is and let her choose the step', 'Promise to keep it secret for ever and ask nothing more'],
          answer: 'Say who the confidential adviser is and let her choose the step',
          why: 'She keeps control and knows where to find help. The other three take away her choice or promise too much.',
        },
        {
          q: 'An operator says an emergency stop does not work and asks you not to report it. What is your answer?',
          options: ['“I’m reporting this now, by the company’s rules, and telling you.”', '“I understand, I’ll keep it to myself until tomorrow.”', '“You report it, then it is not my responsibility any more.”', '“I’ll first check for myself whether that stop really fails.”'],
          answer: '“I’m reporting this now, by the company’s rules, and telling you.”',
          why: 'He knows what you do and why. Waiting or testing yourself leaves people at a machine without an emergency stop, and passing it on often ends in nothing.',
        },
      ],
      practice: [
        {
          q: 'A technician says: “It’s about a colleague who keeps making remarks about how I look.” What do you answer?',
          options: ['“That’s unpleasant. I’ll keep your name out and have a word with them.”', '“I’m sure your colleague means no harm, don’t make a fuss.”', '“Then I’m reporting this to your team leader right now, I must.”', '“Glad you told me. A confidential adviser can help; you choose.”'],
          answer: '“Glad you told me. A confidential adviser can help; you choose.”',
          why: 'He hears you take it seriously and keeps control. After the first you lose it, after the third he goes quiet, after the last he stops trusting you.',
        },
        {
          q: 'He then says: “Just say nothing, I don’t want any fuss.” Nobody is at risk at this moment. What do you say now?',
          options: ['“Fine, then we forget this talk and you’ll never hear of it again.”', '“Your choice. I only speak up for danger or a duty, and you’ll know.”', '“I can’t do that. I’m taking this to your team leader now.”', '“Then I’ll talk to that colleague myself and leave your name out.”'],
          answer: '“Your choice. I only speak up for danger or a duty, and you’ll know.”',
          why: 'He knows where the limit lies and will come back more easily. Promising silence is impossible, and reporting or confronting takes away his choice.',
        },
        {
          q: 'Match each piece of news to the right route.',
          kind: 'match',
          pairs: [
            ['A guard is gone from a running machine', 'Report at once and say so'],
            ['Hours booked but not worked', 'Your own lead, no digging'],
            ['Hurtful remarks about someone', 'Confidential adviser, the person chooses'],
            ['An awkward new form', 'Pass on with consent, as little name as possible'],
          ],
          why: 'The kind of news decides who hears it and who decides about the name.',
        },
        {
          q: 'Someone wants to tell you something. Put the steps in a logical order.',
          kind: 'order',
          items: ['Say beforehand what you cannot keep to yourself', 'Listen to what he tells you', 'Check whether it is danger, fraud or harassment', 'Agree who may hear it and with which name'],
          why: 'The limit comes before the story, and only once you know what kind of news it is do you know what you can agree.',
        },
      ],
      situation: {
        scene: 'A technician says by the machine that the weekly plan is never right and he is always chasing it. His team has five people. He asks you not to mention his name.',
        ask: 'What do you say to him?',
        model: 'Thanks for telling me. May I take the topic to the planner, without your name? To be honest, there are five of you, so he may guess. If you’d rather say it yourself, I’ll come with you. Just say what you’re comfortable with.',
        rubric: [
          'Asks permission before anything goes further',
          'Is honest that a small team can guess the teller',
          'Offers an alternative in which he chooses',
        ],
        pushback: {
          lines: [
            'If you take it to the planner, he’ll know at once it was me.',
            'Then just keep it all to yourself.',
          ],
          model: 'That’s fine, it’s your choice; this isn’t about danger. So I’ll take nothing with me. If you want, we can look at how you could say it yourself, or I can go through the plan with the planner without repeating anything of yours, if you’re happy with that.',
          rubric: [
            'Respects his choice',
            'Offers help without passing it on',
            'Does nothing without his agreement',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what you promise before someone tells you something, and which three kinds of news do not stay with you.',
      terms: [
        { term: 'Confidential adviser', def: 'Someone who helps people with harassment and talks to them in confidence.' },
        { term: 'Harassment', def: 'Behaviour such as bullying, intimidation or sexual remarks that troubles someone.' },
        { term: 'Duty to report', def: 'A rule that obliges you to pass something on even if the teller does not want you to.' },
        { term: 'Anonymous', def: 'Nobody can trace who said something.' },
      ],
    },
    {
      id: 'perf.behaviour.blame',
      gist: 'Where a company punishes red, put up no names yet, start with one team and put advice to your own lead.',
      title: 'Working in a blame culture',
      pre: [
        {
          q: 'On your first day with a client every figure on the board is green. What do you do with that observation?',
          options: ['You first watch how people react when something turns red', 'You report that the plant has its processes well under control', 'You ask the director whether the figures are filled in honestly', 'You put up a board at once with the red figures per team'],
          answer: 'You first watch how people react when something turns red',
          why: 'All green may mean things go well, but also fear. What happens at red says more than the board.',
        },
      ],
      parts: [
        {
          id: 'signs',
          title: 'Spot it in your first week',
          teach: [
            'In a blame culture whoever reports red gets punishment or scorn. In your first week watch for: lots of green while something stumbles on the floor, talk after the meeting instead of in it, reasons that avoid names, and a boss who asks first who did it.',
            'One sign proves nothing; two together are worth noting. Edmondson (1996) found in eight hospital units that those with better leaders and relationships reported more medication errors. One explanation is that people there dared to say more. Spotting this is craft, not a measuring tool.',
          ],
          why: [
            'These signs are about what people dare, not about how good the work is. So you see them before the figures.',
            'Few red reports may therefore be silence. You may not assume they are good news.',
          ],
          simpler: [
            'Think of a class where nobody asks a question. That may mean everyone understands, or that nobody dares. You see which when someone gets it wrong.',
            'Think of a doctor who hears few complaints. Is it because everyone is healthy, or because patients no longer dare to come? The count alone does not say.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'wait',
          title: 'What not to put up yet',
          teach: [
            'Do not put up a public board with names or teams in red yet. In a company that punishes red, that mainly teaches people how to avoid red on paper. A scoreboard can become a pillory.\n\nStart without names and first look with the team itself at which kinds of problem keep coming back.',
          ],
          why: [
            'A public name turns a problem into a verdict. Then hiding it is the safest choice.',
          ],
          simpler: [
            'Think of a family that writes each child’s mistakes on the fridge. Nobody owns up any more; they just make sure their name does not go there.',
          ],
          ask: ['r1'],
        },
        {
          id: 'team',
          title: 'One team, one leader',
          teach: [
            'Start with one team and a leader who says beforehand what happens at red. On the daily board you write the reason next to the missed day and say who helps. One missed day starts no search. If a reason comes back, it becomes an action with a name.',
            'For a weekly or monthly figure with an agreed action line, do what was agreed when it is crossed; otherwise first check for a signal. The lesson on the daily board explains this. One serious case, such as a safety incident, you always look into, red or not. Agree an end date too, and what the leader will not do: tackle someone in the group on a red day.',
          ],
          why: [
            'Someone who knows beforehand what happens at red dares to report sooner than someone who has to wait and see.',
            'Without those rules every deviation becomes an interrogation, and the silence starts again there.',
          ],
          simpler: [
            'Think of a new sport. You agree the rules with a small group first, before you let the whole club join in.',
            'Think of a set of scales. One heavier day is no cause for alarm; three heavier weeks is. A fall down the stairs you look into at once.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'middle',
          title: 'The leader in the middle',
          teach: [
            'A team leader can only give the safety he gets himself. If he is told off from above at red, he can promise his team nothing. Ask him: “What happens to you if your team reports red?”\n\nCover from above is not yours to arrange. Ask your own project lead to raise it with the client.',
          ],
          why: [
            'A promise that the team leader’s boss breaks reaches the team as a deception.',
          ],
          simpler: [
            'Think of a parent who says a broken window is no disaster while grandpa flies into a rage. The child no longer believes the parent.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'advice',
          title: 'Go, go smaller or not yet',
          teach: [
            'Finish with advice to your own project lead: go, go smaller or not yet. Add two things you saw, as observations and not as judgements of people. You do not decide alone.\n\nThe advice has three steps:\nWhat you saw, two things.\nYour choice: go, go smaller or not yet.\nPut it to your own project lead.',
          ],
          why: [
            'With observations your project lead can hold the talk with the client. A judgement about the boss makes that hard.',
          ],
          simpler: [
            'Think of checking ice on a ditch. You say what you saw, a crack and water on it, and suggest waiting. The owner decides.',
          ],
          pictures: [{ id: 'perf.behaviour.blame.advice', alt: 'Flow in three steps: what you saw, your choice of go, go smaller or not yet, and put it to your own project lead.' }],
          example: {
            kind: 'faded',
            text: 'This example is made up. At a client the plant manager says to a shift leader in the weekly meeting: “Red again, Joris? What is it this time?” After that the shift leaders keep quiet until the meeting is over. On the line you hear that stoppages are not written down “because it only causes trouble”. Your project lead asks whether the performance board can go up on Monday, with figures per shift.',
            ask: 'Write your advice: go, go smaller or not yet, with two observations.',
            reveal: 'Go smaller. Observation one: the plant manager tackled a shift leader in the group over a red figure, after which the shift leaders went quiet. Observation two: on the line stoppages are not recorded because it causes trouble.\n\nPropose: one shift, with a leader who says beforehand what happens at red, no names on the board, an end date after six weeks. And ask your project lead to discuss with the plant manager how he reacts to red.',
          },
          ask: ['r4', 'c3'],
        },
      ],
      said: 'What you hear in projects: “Everything here is green, and it has to stay that way.”',
      recall: [
        {
          q: 'Which observation from your first week points most strongly to a culture where red is punished?',
          options: ['A team has three red days on the board this week', 'The planner fills in the board in the mornings', 'At red the talk turns straight to the person who did it', 'Operators find some figures on the board awkward'],
          answer: 'At red the talk turns straight to the person who did it',
          why: 'Looking for a culprit before the cause teaches people to keep quiet. Red days as such are a sign that things get reported.',
        },
        {
          q: 'The client wants a board in the canteen on Monday with the red figures per team. You saw that red is punished there. What do you propose?',
          options: ['Put up the board, with the red figures of last week', 'No team names yet; first look at the problems with the team', 'Put up the board and ask the team leaders to be gentler', 'Stop measuring altogether until the culture is better'],
          answer: 'No team names yet; first look at the problems with the team',
          why: 'That way you can measure without anyone being put on show. You do not need to stop measuring.',
        },
        {
          q: 'A team leader wants to start. Which agreement belongs to the daily board when a day is red?',
          options: ['Investigate a red day thoroughly for its cause at once', 'Have the shift explain the red day to the whole department', 'Discuss the red days that the plant manager notices himself', 'Jot down what went wrong and who helps; if it repeats, act'],
          answer: 'Jot down what went wrong and who helps; if it repeats, act',
          why: 'That makes a red day ordinary news. One missed day starts no search; repetition does lead to an action.',
        },
        {
          q: 'A team leader says: “I would like to be open about red, but my boss tears me apart.” What do you do?',
          options: ['Say he should simply promise his team that nothing will happen', 'Walk to his boss yourself and explain that he behaves wrongly', 'Ask your project lead to raise this with the client', 'Advise the team leader to soften the red figures for his boss'],
          answer: 'Ask your project lead to raise this with the client',
          why: 'Cover from above is not yours to arrange, nor his alone. An empty promise breaks later.',
        },
        {
          q: 'After a week you see that people keep quiet about red figures. What do you write in your advice to your project lead?',
          options: ['Go smaller or not yet, with two things you saw yourself', 'Go ahead, as measuring will move the culture by itself', 'Not yet, because the plant manager is clearly no good', 'Go ahead, provided the team leaders promise not to shout'],
          answer: 'Go smaller or not yet, with two things you saw yourself',
          why: 'Your project lead can discuss an observation. A judgement about a person shuts the talk.',
        },
      ],
      practice: [
        {
          q: 'Which observations belong to a blame culture? Choose all that apply.',
          kind: 'all',
          options: ['People talk about problems after the meeting, not in it', 'A shift reports a missed day with its reason on the daily board', 'Reasons are worded so that nobody can be named', 'The team leader asks at red who can help', 'At red the boss asks first who did it'],
          answers: ['People talk about problems after the meeting, not in it', 'Reasons are worded so that nobody can be named', 'At red the boss asks first who did it'],
          why: 'Reporting a reason and asking for help are signs that reporting feels safe.',
        },
        {
          q: 'Match each case on the daily board or for a weekly figure to what you do.',
          kind: 'match',
          pairs: [
            ['One missed day', 'Write the reason and help'],
            ['A reason keeps coming back', 'Action with a name'],
            ['A serious safety incident', 'Always look into it'],
            ['A red weekly figure, no action line crossed, no signal', 'Note: within normal variation'],
          ],
          why: 'An action, a note or a look into it: each red gets one, never blame.',
        },
        {
          kind: 'best',
          q: 'After two weeks the team leader says: “They write down reasons now, but my boss still asks who it was.” What is the best next step?',
          options: ['Stop the trial, as it clearly cannot be done here', 'Stop showing the reasons to the boss from now on', 'Ask the team leader to take it up with his boss himself', 'Ask your project lead to raise this with the client'],
          answer: 'Ask your project lead to raise this with the client',
          close: 'Ask the team leader to take it up with his boss himself',
          why: 'The team leader runs the most risk there. Your project lead can raise it with the client. Hiding it makes things worse later.',
        },
        {
          q: 'Put the steps of your advice in the right order.',
          kind: 'order',
          items: ['Watch in the first week what happens at red', 'Choose go, go smaller or not yet', 'Put the advice to your project lead'],
          why: 'Observe first, then choose, then put it to whoever decides with you.',
        },
      ],
      situation: {
        scene: 'On Monday the plant manager sharply tackled a shift leader in the group over a red figure. Your project lead asks whether you should still put up the performance board.',
        ask: 'What do you say to your project lead?',
        model: 'I’d go smaller. I saw two things: the plant manager called a shift leader to account in front of everyone, and on the line stoppages aren’t written down. My proposal: one shift, no names, with a leader who says beforehand what happens at red. Could you discuss the reaction to red with the plant manager?',
        rubric: [
          'Names two observations, no judgement of people',
          'Proposes a smaller start without names',
          'Puts it forward instead of deciding alone',
        ],
        pushback: {
          lines: [
            'The client has already ordered the board and is paying us for it.',
            'You’re too careful. Red is just red.',
          ],
          model: 'I get that, and the board can go up. I propose we fill it without names and for one shift first. If after six weeks we see people report honestly, we widen it. Otherwise we’ll have a board full of green that helps nobody. Would you discuss that with the plant manager?',
          rubric: [
            'Takes the client into account without denying the risk',
            'Explains why apparent green helps nobody',
            'Leaves the decision with the project lead',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you see that red is punished and what you then propose to your project lead.',
      terms: [
        { term: 'Blame culture', def: 'A workplace where whoever reports bad news expects punishment or scorn.' },
        { term: 'Client', def: 'The person at the company who gave the assignment and decides about it.' },
        { term: 'Daily board', def: 'A board with the day’s figures that the team discusses together.' },
        { term: 'Signal', def: 'A change in a number that is more than normal variation.' },
      ],
    },
  ],
};
