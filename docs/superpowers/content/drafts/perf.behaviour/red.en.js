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
          q: 'A planner has known for a week that an order will be late, but does not report it. He does phone suppliers himself and reshuffles the sequence. What is probably behind his silence?',
          options: ['He does not mind if the customer has to wait longer', 'He does not want to get a colleague into trouble', 'He hopes to catch up before anyone notices it', 'He thinks the daily meeting is not meant for that'],
          answer: 'He hopes to catch up before anyone notices it',
          why: 'He is phoning and reshuffling, so he is still trying to solve it. Silence often has an ordinary reason like that; do not look for bad will first.',
        },
      ],
      parts: [
        {
          id: 'reasons',
          title: 'Four ordinary reasons',
          model: { id: 'perf.behaviour.hidden.reasons', after: 0 },
          teach: [
            'Red is a number or status that falls outside what was agreed. When someone does not tell you about it, you quickly think: he is hiding something. Often it is simpler.\n\nFour reasons come up a lot: fear of the reaction, the feeling that reporting changes nothing, loyalty to a colleague, and hoping to fix it first.',
            'These four are a handy way to sort what you meet in practice, not a law. Someone can have two at once. In a small interview study (Milliken and colleagues, 2003, 40 employees), the reason named most often was fear of being seen in a bad light.',
          ],
          why: [
            'Each reason asks something different of you. Think of hiding first and you will ask in the wrong tone.',
            'The study says what is common, not what is holding this one person back. That you have to ask.',
          ],
          simpler: [
            'Think of a child with a broken vase. It may fear the angry voice, think it will not matter anyway, or want to glue it first. You always see the same thing: silence.',
            'Think of a weather forecast. It says what usually happens. Whether it rains on your street you only see when you look outside.',
          ],
          ask: ['r0'],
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
          model: { id: 'perf.behaviour.hidden.fix', after: 0 },
          teach: [
            'Someone who wants to fix it first means well. The price is time: the later the news, the less can still be done. Above all he needs to be allowed to report while he works on it: “Report it and carry on.”\n\nLoyalty to a colleague is different: someone does not want to get another person into trouble. He wants to know what will happen to his colleague.',
            'What can you do yourself? Ask the person privately what makes it hard, and look together at what the team leader needs to know. Go along if he wants. Deciding is not yours. If in doubt, talk to your own project lead.',
          ],
          why: [
            'Reporting early leaves room to help. Just before the date, the customer can only hear that it is too late.',
            'You have no authority over the planning. The team leader can decide, and your project lead knows your assignment.',
          ],
          simpler: [
            'Think of a leak under the sink. By all means put a bucket under it. But phone the landlord too. If he only hears about it after a month, the floor has rotted and there is far less he can do.',
            'Think of a new neighbour who asks for help. You help him carry things but you do not sign his contract. That is how you help someone report without taking over his decision.',
          ],
          ask: ['r2', 'c0'],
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
          options: ['A promise that something about the problem changes this week', 'A list of the faults he still has to tell the team leader', 'An instruction to try to sort it out himself once more', 'To talk where nobody listens in, and hear what you will do'],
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
          q: 'Four people on the floor tell you why they have not reported something yet. What does each of them probably need from you?',
          kind: 'match',
          pairs: [
            ['“I will end up with the blame.”', 'Knowing beforehand who will hear it and what they do with it'],
            ['“They never do anything with it.”', 'Seeing that reporting really changes something'],
            ['“I will get it right myself.”', 'Being allowed to report and keep working on it'],
            ['“I do not want to grass on Sanne.”', 'Hearing what happens to that colleague'],
          ],
          why: 'Behind each sentence is a different reason: fear of the reaction, giving up, wanting to fix it alone or loyalty to a colleague.',
        },
        {
          q: 'You ask a fitter about a fault he has not reported. Which behaviour points to giving up rather than to fear of the reaction? Select all that apply.',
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
        scene: 'The schedule shows that order 530 is waiting for a part and may be late. Planner Iris says nothing about it in the daily stand-up. After the meeting you are both at the coffee machine.',
        ask: 'What do you say to her?',
        model: 'I saw order 530 is still waiting for a part. I don’t want to put you on the spot, but is it hard to raise that in the meeting? We could look together at what you might propose to the team leader.',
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
        { term: 'Given up', def: 'No longer believing that anything will change, and so no longer trying.' },
      ],
    },
    {
      id: 'perf.behaviour.askred',
      gist: 'Ask about worries instead of whether all is well, agree when to phone, and use the hour after.',
      title: 'Asking so that the bad news comes',
      pre: [
        {
          q: 'You want to know whether a delivery is at risk. Which question will probably get you the most?',
          options: ['“Is everything going well with next week’s delivery?”', '“You would have told me if anything was up, right?”', '“What worries you most about next week’s delivery?”', '“Next week’s delivery is on time, that is right, isn’t it?”'],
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
          model: { id: 'perf.behaviour.askred.worry', after: 1 },
          teach: [
            'Ask an open question, a concrete one, and assume there is something: “What worries you most?” or “What could stop this?” Then wait. Silence is part of it.',
            'In experiments (Minson and colleagues, 2018), people admitted a problem more often when the question assumed there was one. These were negotiations and job interviews, not shop floors. When someone asked about something rare, the asker was liked less.',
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
            'Help the team leader agree beforehand when his people phone him: as soon as they have doubts, not only once they are certain. He can say: “If you think you may not make it, phone me.”\n\nHe also says that a call for nothing now and then is no problem. Otherwise they still wait until it has certainly gone wrong.',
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
            'After the bad news comes one sentence as a first reaction; that is in the lesson Building psychological safety. Then you say three things: what happens now, who will hear it from you and when he hears back. And then you do it. Then you report back what happened.\n\nAs a consultant you do not decide. Say who does, for instance the team leader, and talk to your own project lead if in doubt. Does a manager react badly to red? See the lesson “Coaching the leader in the review”.',
          ],
          why: [
            'Someone who reports something and hears nothing back will not report next time. So the hour after is the proof.',
          ],
          simpler: [
            'Think of a parcel you cannot find. A message saying “we are looking and will call you tomorrow” already helps. If someone then really calls, you will phone again next time.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Operator Yara cannot reach her team leader and phones you at ten: the filling machine is leaking and the evening order is at risk. After your first reaction you say: “I’ll go and find him now. You will hear from him or from me before eleven, even if nothing has been decided.”\n\nYou go straight to the team leader with what Yara saw. He decides about the machine and the order. At five to eleven you are back with her: the technician arrives at one.',
          },
          ask: ['r3', 'c3'],
        },
      ],
      said: 'What you hear in projects: “I did ask whether it was going well, and he said yes.”',
      recall: [
        {
          q: 'A team leader asks the operators every morning whether all is well and never hears anything. What explains that best?',
          options: ['The operators have no problems in this period', 'Saying yes is easier for them than disagreeing', 'The team leader asks the question too early in the day', 'The operators want to get to know him better first'],
          answer: 'Saying yes is easier for them than disagreeing',
          why: 'A question that invites yes gets yes. It says little about whether there are problems.',
        },
        {
          q: 'A new consultant wants to find where the plan could break. Which sentence should he say to the planner?',
          options: ['“I take it the plan holds this week, just say if that is so.”', '“Have you checked this week’s plan thoroughly enough?”', '“Are there problems with the plan you have not reported yet?”', '“Which order could go wrong first this week, and why?”'],
          answer: '“Which order could go wrong first this week, and why?”',
          why: 'The planner starts thinking and names an order. Assume the plan holds and he says yes. Ask whether he checked well enough or left something out, and he defends himself.',
        },
        {
          q: 'A team leader says about his people: “They can phone me once they are sure an order will not make it.” What do you advise him?',
          options: ['“Ask them to phone once the order officially shows as late in the system.”', '“Ask them to phone when it concerns a big customer.”', '“Ask them to phone as soon as they doubt, even if it turns out fine.”', '“Ask them to report it in the logbook at the end of the shift.”'],
          answer: '“Ask them to phone as soon as they doubt, even if it turns out fine.”',
          why: 'Then they phone while there is still time. Waiting for the system or the end of the shift is too late, and with big customers only, the small ones stay silent.',
        },
        {
          q: 'A packer phones you because the labels are coming off. You have already thanked him. What is best to say next?',
          options: ['“I’m telling your team leader now. You’ll hear from me before two.”', '“It’ll be fine, I’ll see to it. You just carry on with the packing.”', '“Could you tell your team leader yourself? It’s up to him.”', '“I’ll put it on the list, and we’ll go over it with everyone on Thursday.”'],
          answer: '“I’m telling your team leader now. You’ll hear from me before two.”',
          why: 'He knows who will hear it and when he hears back. After “it’ll be fine” he keeps guessing. Send him elsewhere or make him wait until Thursday, and he may not phone next time.',
        },
      ],
      practice: [
        {
          q: 'You drop by a colleague and want to know whether his work for Friday is going well. Which answer are you likely to get to each question?',
          kind: 'match',
          pairs: [
            ['“All well here?”', 'A quick “yes, fine”, with nothing about Friday'],
            ['“That will work on Friday, won’t it?”', 'A yes about Friday, even if he doubts it'],
            ['“What worries you about Friday?”', 'A concrete point, after some thought'],
          ],
          why: 'The shape of the question helps decide which answer is easy. An open question that assumes a worry makes thinking it over normal.',
        },
        {
          q: 'You ask operator Bram: “Where is the risk for you this week?” He says: “Oh, it’s all right. Only that one pump is acting up.” What do you say?',
          options: ['“Fine, if it holds up, we will just look again next week.”', '“You really should have reported that pump long ago.”', '“Leave that pump to me, I will phone maintenance for you.”', '“Acting up how? What do you hear or see, and since when?”'],
          answer: '“Acting up how? What do you hear or see, and since when?”',
          why: 'You now hear what he knows. Put it off for a week and he drops the subject. Blame him and he says nothing next time. Take it over and you miss what he knows.',
        },
        {
          q: 'Operator Bram tells you a pump has sounded odd since Monday. He says: “I didn’t want to make a fuss, it may be nothing.” What do you answer?',
          options: ['“Since Monday? You really should have said so much earlier.”', '“Better once for nothing. Who needs to hear this from you today?”', '“No matter, we will wait a while until you are sure of it.”', '“That is no fuss, I will raise it in the meeting for you.”'],
          answer: '“Better once for nothing. Who needs to hear this from you today?”',
          why: 'He learns that phoning in doubt is right, and it stays his report. After blame he goes quiet, after waiting it may be too late.',
        },
        {
          q: 'An operator on the production line comes to report something going wrong. Put the steps in the right order.',
          kind: 'order',
          items: ['Let him finish and thank him briefly', 'Say who will hear it and when he will hear back', 'Take his report to the person you have just named', 'Come back to him at the time you named, even without news'],
          why: 'First listen, then say what you will do, then do it, and then come back. If he hears nothing, he may not report next time.',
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
        { term: 'Open question', def: 'A question you cannot answer with just yes or no.' },
        { term: 'Report back', def: 'To let someone know what happened with what he reported.' },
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
          why: 'He knows the limit and can now choose. Promise everything and he may feel deceived later. Send him away or leave the limit open and he will probably tell you nothing.',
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
            'Ask: “May I pass this on, and may your name go with it?” Pass on what is needed and no more. Often the topic is enough, without a name.\n\nIf he says no, do not give his name. You can help him say it himself, or choose together what may be passed on. Danger, fraud and harassment follow other agreements; they come next.',
          ],
          why: [
            'The name belongs to him. Give it away and nobody will tell you anything next time.',
          ],
          simpler: [
            'Think of a neighbour who says the bin is always put out too late. You can pass the complaint on without saying who made it, if she wishes.',
          ],
          ask: ['r1'],
        },
        {
          id: 'five',
          title: 'A team of five',
          teach: [
            'In a small team everyone knows who said something, even without a name. So if the complaint comes from a team of five, “without a name” is not the same as anonymous.\n\nSay that honestly to the person who told you. Then he can choose: say it himself, with your help, or not yet.',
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
            'Three kinds of news are not yours to solve alone.\n\nDanger: tell the supervisor on the floor at once. In an emergency, alert the company’s first-aiders. Keep people away; do not repair or test anything yourself. Give a name only if needed. Then tell your project lead, and do that at once if nothing happens.\n\nSigns of fraud: tell your own project lead what you saw or heard. The name goes only to him. He follows the client’s rules. Do not dig and do not confront anyone.',
            'Harassment: listen, and point to the confidential adviser at the company the person works for, or to HR if there is none. The person chooses the next step, unless there is immediate danger or a duty to report applies. Do not go to the team leader yourself; it may be him. In immediate danger, get help at once from someone who is not involved.\n\nDoes it happen to you? Go to your project lead or your own firm’s confidential adviser.\n\nThis is not legal advice: the client’s rules apply.',
          ],
          why: [
            'With danger, waiting is itself the risk. Do tell the person who told you that you are reporting it. With fraud, your own digging can spoil evidence and put people under suspicion wrongly.',
            'Someone who is harassed should keep control. Take it away and often nothing more comes. If you are in doubt yourself, ask the adviser for advice, without the name.',
          ],
          simpler: [
            'Think of smoke, an empty till and a nasty remark. With smoke you raise the alarm at once. The empty till you leave to whoever handles it. With the remark you ask what the other person wants.',
            'Think of a bunch of keys that is not yours. You take it to whoever handles it, you don’t go looking for the owner yourself, and you ask for advice when unsure.',
          ],
          pictures: [{ id: 'perf.behaviour.confidence.routes', alt: 'Table with four kinds of news: danger, signs of fraud, harassment and other news, with who hears it and whether the name goes along.' }],
          ask: ['r3', 'c0', 'c1'],
        },
        {
          id: 'day',
          title: 'Five things in one day',
          teach: [
            'You pass other news to whoever can act on it, with as little of a name as you can. A name goes along only if the person agrees. The table shows it as what you heard, who hears it and whether the name goes along.',
            'Find this out before you need it. At the start of an assignment, ask four things: whom you tell about danger, where a suspicion of fraud goes, who the confidential adviser is at the client, and who it is at your own firm. If there is none, ask where people can go instead. Your project lead helps you with this.',
          ],
          why: [
            'Most news is just work. It can help someone else fix things without anyone being suspected.',
            'When it happens you have to be quick. You do not want to start looking for the right person then.',
          ],
          simpler: [
            'Think of a complaint about the canteen. You tell the manager the soup is often cold, not who said so at the table.',
            'Think of a hotel. You check where the emergency exit is when you arrive, not once there is a fire. In the same way you ask for these names on your first day.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. In one day you hear this:\n• A technician says a guard has been taken off a machine and the machine is running.\n• An operator suspects that hours are being booked that were not worked.\n• A planner says a colleague makes remarks about her body.\n• A welder finds the new board awkward.\n• A team leader says an order will be late and that he will phone the customer himself on Friday.',
            ask: 'For each of the five, decide who hears it, whether the name goes along and when you act.',
            reveal: '• The guard: straight to the supervisor on the floor, so that the machine stops. You tell the technician you are doing so, and then tell your project lead.\n• The hours: only your own project lead, no digging of your own.\n• The remarks: listen, name the confidential adviser, or HR if there is none. The planner herself chooses the next step.\n• The board: if he agrees, take the topic to whoever runs the board, without his name.\n• The order: the team leader has it in hand; you do nothing but remember it.',
          },
          ask: ['r4', 'c2', 'c3'],
        },
      ],
      said: 'What you hear in projects: “I’m not telling you this officially, mind.”',
      recall: [
        {
          q: 'An operator asks: “Can I tell you something without it going any further?” You do not know what it is about. Which reaction fits best?',
          options: ['“Of course. Whatever you tell me now stays here at this table.”', '“Better not, because I discuss these things with my project lead.”', '“Mostly, yes. But if it’s dangerous, say, I can’t leave it there.”', '“Tell me first, and then I’ll say whether it can stay between us.”'],
          answer: '“Mostly, yes. But if it’s dangerous, say, I can’t leave it there.”',
          why: 'He knows the limit before he tells you and can choose. A promise made beforehand you may not be able to keep. Deciding afterwards feels like a trap. And if he hears that you will discuss it anyway, he keeps quiet.',
        },
        {
          q: 'A technician says the tools are never complete after the night shift. He does not want his name mentioned. What do you do?',
          options: ['Give his name anyway, or nothing happens with the complaint', 'Ask if you may tell the shift leader, leaving out his name', 'Leave it, as without a name there is little you can do anyway', 'Say it in the team meeting and ask who else has noticed'],
          answer: 'Ask if you may tell the shift leader, leaving out his name',
          why: 'This is ordinary news about the work, so he decides about his name. Often the topic can still go further. In the team meeting everyone guesses who it was.',
        },
        {
          q: 'A welder from a team of three complains to you about shift handover. He does not want to be recognised. What do you tell him?',
          options: ['“Without a name nobody will know it comes from you, don’t worry.”', '“Then I’ll say the whole team complains, that stands out less.”', '“I’ll leave out your name but do say which day it went wrong.”', '“I won’t give your name, but with three of you they may guess.”'],
          answer: '“I won’t give your name, but with three of you they may guess.”',
          why: 'He hears honestly how much leaving out his name helps, and can then choose. With the day added they guess even sooner, and it is not true that the whole team complains.',
        },
        {
          q: 'A packer says a colleague keeps leaving her out and laughing at her. She does not want to do anything about it yet. What do you do?',
          options: ['Tell the team leader, so that it can stop today', 'Take it up with the colleague yourself, without saying who told', 'Tell her where she can go and then leave the choice to her', 'Promise that you will tell nobody, whatever happens'],
          answer: 'Tell her where she can go and then leave the choice to her',
          why: 'She keeps control and knows where help is: the confidential adviser, or HR. Bringing in the team leader or the colleague takes that choice away. Silence whatever happens is something you cannot promise.',
        },
        {
          q: 'An operator says an emergency stop does not work and asks you not to report it. What is your answer?',
          options: ['“This can’t wait. I’m going to your team leader now. Coming with me?”', '“I understand. I’ll wait until you’ve raised it with your team tomorrow.”', '“You report it, then it is not my responsibility any more.”', '“I’ll first check for myself whether that stop really fails.”'],
          answer: '“This can’t wait. I’m going to your team leader now. Coming with me?”',
          why: 'This is immediate danger. He knows what you are doing and can come along. Waiting or testing it yourself leaves people at a machine without an emergency stop. Leave it to him and you do not know whether it happens.',
        },
      ],
      practice: [
        {
          q: 'A technician says: “It’s about a colleague who keeps making remarks about how I look.” What do you answer?',
          options: ['“That’s unpleasant. I’ll keep your name out and have a word with them.”', '“Could it be meant as a joke? Try saying that you don’t find it funny.”', '“Then I’m reporting this to your team leader right now, I must.”', '“I’m glad you told me. There’s a confidential adviser. Want the name?”'],
          answer: '“I’m glad you told me. There’s a confidential adviser. Want the name?”',
          why: 'He sees that you take him seriously, knows where to find help and chooses for himself. Confronting the colleague or reporting at once takes that choice away. Call it a joke and he tells you nothing more.',
        },
        {
          q: 'A fitter tells you a colleague keeps making remarks about how he looks. Then he says: “Just say nothing, I don’t want any fuss.” Nobody is at risk right now. What do you say?',
          options: ['“Fine, then we forget this talk. Nobody will hear about it from me.”', '“It’s up to you. If I ever have to report it, I’ll tell you first.”', '“I can’t do that. I’m taking this to your team leader now.”', '“Then I’ll talk to that colleague myself and leave your name out.”'],
          answer: '“It’s up to you. If I ever have to report it, I’ll tell you first.”',
          why: 'He keeps control and knows there is a limit: immediate danger, or a rule that obliges you to report. You cannot promise silence for ever. Reporting or confronting takes away his choice.',
        },
        {
          q: 'You work as a consultant at a client and hear four things. What do you do with each?',
          kind: 'match',
          pairs: [
            ['A forklift is driving around with bad brakes', 'Alert the supervisor on the floor at once'],
            ['A suspicion of invoices for goods that never arrived', 'Tell your own project lead, without digging yourself'],
            ['A colleague keeps getting hurtful remarks', 'Point him to the confidential adviser or HR; he chooses'],
            ['Complaints about an awkward new form', 'Pass it on if the teller agrees, preferably without a name'],
          ],
          why: 'Danger and fraud have their own route. With hurtful behaviour the person chooses, and with other news the teller decides about their name.',
        },
        {
          q: 'A colleague at the client wants to tell you something and asks whether it stays between you. Put the steps in a logical order.',
          kind: 'order',
          items: ['Say beforehand what you cannot keep to yourself', 'Listen to what he chooses to tell, now he knows that limit', 'Check whether what you heard is danger, fraud or harassment', 'Agree who hears it, in line with the kind of news it is'],
          why: 'The limit comes before the story, and only once you know what kind of news it is do you know what you can agree.',
        },
      ],
      situation: {
        scene: 'A technician says by the machine that the weekly plan is never right and he is always chasing it. His team has five people. He asks you not to mention his name.',
        ask: 'What do you say to him?',
        model: 'Thanks for telling me. May I take the topic to the planner, without your name? To be honest, there are five of you, so he may guess. If you’d rather say it yourself, I’ll come with you. What would you prefer?',
        rubric: [
          'Asks permission before anything goes further',
          'Is honest that in a small team people can guess who said it',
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
      sayIt: 'Explain in 60 seconds what you promise before someone tells you something, and which three kinds of news you do not solve alone.',
      terms: [
        { term: 'Confidential adviser', def: 'Someone who helps people with harassment and talks to them in confidence.' },
        { term: 'Harassment', def: 'Behaviour such as bullying, intimidation or sexual remarks that troubles someone.' },
        { term: 'Duty to report', def: 'A rule that obliges you to pass something on even if the person who told you does not want that.' },
        { term: 'Anonymous', def: 'Nobody can trace who said something.' },
      ],
    },
    {
      id: 'perf.behaviour.blame',
      gist: 'Where a company punishes red, put up no names yet, start with one team and advise your own project lead.',
      title: 'Working in a blame culture',
      pre: [
        {
          q: 'On your first day with a client every figure on the board is green. What do you do with that observation?',
          options: ['You first watch how people react when something turns red', 'You tell your project lead that the figures here are in order', 'You ask the director whether the figures are filled in honestly', 'You put up a board at once with the red figures per team'],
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
            'One sign proves nothing; two together are worth noting. Edmondson (1996) looked at eight hospital units. Where leadership and relationships were better, more medication errors came to light. One explanation is that people there dared to say more. Spotting this is craft, not a measuring tool.',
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
            'Do not put up a public board with names or teams in red yet. In a company that punishes red, that mainly teaches people how to avoid red on paper. A scoreboard can turn into public shaming.\n\nStart without names and first look with the team itself at which kinds of problem keep coming back. Who becomes visible on a screen is in the lesson Whose dashboard is it?',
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
            'Craft: start with one team and a leader who says beforehand what happens at red. On the daily board you write the reason next to the missed day and say who helps. One missed day starts no search. If a reason comes back, it becomes an action with an owner.',
            'If a weekly or monthly figure crosses an agreed action line, do what was agreed. Otherwise check for a signal; with no chart with limits, or fewer than about ten points in it, it is too early to tell. If the level is not good enough, it belongs in an improvement project. See the lesson A performance board that steers. One serious case you always look into.\n\nAgree an end date too. And the leader calls nobody out in the group on a red day.',
          ],
          why: [
            'Someone who knows beforehand what happens at red dares to report sooner than someone who has to wait and see.',
            'Without those rules every deviation becomes an interrogation, and the silence starts again there.',
          ],
          simpler: [
            'Think of a new sport. You agree the rules with a small group first, before you let the whole club join in.',
            'Think of a set of scales. One heavier day says little. If you have been too heavy for months, you make a plan. And after a fall down the stairs you go to the doctor at once.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'middle',
          title: 'The leader in the middle',
          model: { id: 'perf.behaviour.blame.middle', after: 0 },
          teach: [
            'A team leader can only give the safety he gets himself. If he is told off from above at red, he can promise his team nothing. Ask him: “What happens to you if your team reports red?”\n\nSupport from above is not yours to arrange. First ask him whether you may pass this on, and say honestly that his boss may guess who said it. If you may, ask your project lead to raise it with the client, without the name. If not, pass on only what you saw yourself.',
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
            'Finish with advice to your own project lead: go, go smaller or not yet. Add two things you saw, as observations and not as judgements of people. You do not decide alone. How to help a manager react well to red is in the lesson “Coaching the leader in the review”.\n\nThe advice has three steps:\nWhat you saw, two things.\nYour choice: go, go smaller or not yet.\nPut it to your own project lead.',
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
            reveal: 'Go smaller. Observation one: the plant manager called out a shift leader in front of everyone over a red figure, after which the shift leaders went quiet. Observation two: on the line stoppages are not recorded because it causes trouble.\n\nPropose: one shift, with a leader who says beforehand what happens at red, no names on the board, an end date after six weeks. And ask your project lead to discuss with the plant manager how he reacts to red.',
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
          q: 'A team leader puts up a board on which his crew marks every day whether the goal was met. A missed day is red. What had he best agree for such a day?',
          options: ['Find out thoroughly at once why the goal was missed', 'Have the shift explain the red day to the whole department', 'Discuss the red days that the plant manager notices himself', 'Note the reason, arrange help, and act if it comes back'],
          answer: 'Note the reason, arrange help, and act if it comes back',
          why: 'That makes a red day ordinary news. One missed day starts no search; if the same reason comes back, there is an action with an owner.',
        },
        {
          q: 'A team leader says: “I’m happy to be open about red, but then my boss tears into me.” What do you do?',
          options: ['Say he should simply promise his team that nothing will happen', 'Go to his boss yourself and explain what his reaction does', 'Ask him if you may tell your project lead, without his name', 'Advise the team leader to soften the red figures for his boss'],
          answer: 'Ask him if you may tell your project lead, without his name',
          why: 'He told you, so you ask him first. After that your project lead can talk to the client about it. A promise to the team that his boss breaks makes things worse.',
        },
        {
          q: 'Your client wants a performance board. After a week you see that people keep quiet about red figures. What advice do you give your own project lead?',
          options: ['Go smaller or not yet, with two things you saw yourself', 'Go ahead, as measuring will move the culture by itself', 'Not yet, because the plant manager is too hard on people', 'Go ahead, provided the team leaders promise not to shout'],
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
          q: 'A crew keeps track per day and per week of whether the goals were met. Match each case to what you do.',
          kind: 'match',
          pairs: [
            ['A weekly figure that has been too low for months', 'Propose an improvement project'],
            ['Missed days have the same reason again and again', 'Turn it into an action with an owner'],
            ['A serious safety incident', 'Look into this one case at once'],
            ['One week is red, with no agreed limit crossed and nothing unusual to see', 'Note it and seek no cause yet'],
          ],
          why: 'A low level asks for a project, repetition for an action, a serious case for investigation, and ordinary variation only for a note. Never blame.',
        },
        {
          kind: 'best',
          q: 'You sit in the weekly meeting at the client. A team leader tells you his boss tells him off for red figures. You ask whether your project lead may discuss that with the client. He says: “Rather not, then my boss will know it came from me.” What is the best next step?',
          options: ['Pass it on anyway, as it won’t work without support from above', 'Let it rest and simply carry on with your work', 'Ask him to go and discuss it with his boss himself then', 'Pass on only what you saw yourself in the weekly meeting'],
          answer: 'Pass on only what you saw yourself in the weekly meeting',
          close: 'Ask him to go and discuss it with his boss himself then',
          why: 'What you saw yourself your project lead may know; his story stays with you. Passing it on anyway breaks his trust. Talking to his boss himself is possible, but then he runs the risk.',
        },
        {
          q: 'A client wants a board with red and green figures. You have to advise whether that can happen now. Put the steps in the right order.',
          kind: 'order',
          items: ['Watch for a week what happens when something is missed', 'Based on that, choose: go, go smaller or not yet', 'Put that choice to your project lead'],
          why: 'Observe first, then choose, then put it to whoever decides with you.',
        },
      ],
      situation: {
        scene: 'On Monday the plant manager told off a shift leader over a red figure in front of everyone. Only after the meeting, in the corridor, did the shift leaders bring up the real problems. Your project lead asks whether you should still put up the performance board.',
        ask: 'What do you say to your project lead?',
        model: 'I’d go smaller. I saw two things: the plant manager called a shift leader to account in front of everyone, and the real problems only came up in the corridor. My proposal: one shift, no names, with a leader who says beforehand what happens at red. Could you discuss the reaction to red with the plant manager?',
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
        { term: 'Client', def: 'The company you do an assignment for, or the person there who gave it and decides about it.' },
        { term: 'Daily board', def: 'A board with the day’s figures that the team discusses together.' },
        { term: 'Signal', def: 'A change in a number that is more than normal variation.' },
      ],
    },
  ],
};
