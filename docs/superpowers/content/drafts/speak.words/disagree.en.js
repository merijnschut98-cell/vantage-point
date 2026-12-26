// speak.words (EN), topic "Disagreeing and giving feedback" (disagree): four lessons, Basis to Expert.
// Sources, choices and doubts: disagree.README.md. Contract: docs/superpowers/content/briefs/speak-words-contract.md.
export default {
  lessons: [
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
            'The first sentence is not a polite warm-up. Say something you really understand or share, such as their aim: “You want the waiting time down.” If there is nothing you agree with, sum up what they want.\n\nIn an online experiment some of the writers were given four tips, such as: show understanding and find something you agree on. Readers with a different opinion rated their replies as more persuasive (Yeomans and others, 2020). The topics were social issues. The step to your work is ours.',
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
            'Now your sentence. Say what you would do differently and why: “I’d watch for an hour first, because I don’t know yet where the error starts.” Give one reason. Give three and they pick the weakest one to talk about.\n\nIf you are not sure about something, say so at that one spot.\n\nIs the other person senior to you? Then see the lesson “Disagreeing with someone more senior” in Projects.',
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
            'Situation, behaviour, effect, request: one sentence each, in ordinary words.\n\nSituation, behaviour and impact together are called SBI, explained in Projects, in the lesson “Feedback that lands”. Here you say it aloud, with a request as the fourth sentence. If you don’t get why he did it, ask that first.\n\nIt is close to “what I see, think and want” from the lesson “Soft, hard or clear”. The difference: you name the moment first, so they know what this is about.',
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
            'The sentence about behaviour holds what a camera would have seen or heard: “You came in at ten past seven.” Not “you’re sloppy” or “you don’t care”.\n\nKluger and DeNisi (1996) pooled many studies of feedback, in the lab and at work. On average it helped, but in over a third of cases performance got worse. It worked less well when attention moved from the task to the person. That this holds for your conversation too is our step.',
          ],
          why: [
            'He can do something about behaviour. With a judgement about who he is, his attention goes to defending himself and everything stays as it was.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'rest',
          title: 'Effect and request',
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
            'Now a round of Real situations: your colleague’s A3 jumps straight to a solution, and he has yet to present it.\n\nSay your four sentences. Situation: when you read his A3. Behaviour: what he did and didn’t put on it. Effect: what you could not follow because of that. Request: one thing, with a time.',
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
          q: 'You play yourself back: “You signed the delivery note without counting. This morning we were six boxes short. It has been like this with you for months. Will you count this afternoon’s load before you sign?” He should listen, not get defensive. Which sentence do you take out?',
          hint: 'Which sentence is he likely to argue with you about?',
          options: [
            '“You signed the delivery note without counting.”',
            '“This morning we were six boxes short.”',
            '“It has been like this with you for months.”',
            '“Will you count this afternoon’s load before you sign?”',
          ],
          answer: '“It has been like this with you for months.”',
          why: 'With this sentence it is suddenly about months, and he will start defending himself. The other sentences say what he did yesterday, what came of it this morning and what you ask of him. He can use those this afternoon.',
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
            '“Don’t you think yourself that this is going a bit fast?” is not a question. It is your opinion with a question mark. They hear the verdict and also have to guess what you want. That is worse than simply asking or simply telling.\n\nThe test: can you do something with any answer? If you want to hear just one, say it yourself: “I think this is too fast, because we haven’t seen the cause yet.”',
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
            'If your choice isn’t working, switch and say that you do.\n\nYou asked, and it stays quiet or goes round: “I’ll simply say what I see now.”\nYou told, and they start defending: “Maybe I’m missing something. What have you seen?”',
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
            'Now a round of Real situations: a learner proposes an experiment that will clearly fail. You are the coach. There is time and a miss costs little, so you ask.\n\nAsk a question where you can do something with any answer, such as what they expect to see. Then stop and let them think.',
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
            '“Go ahead and send it, I’ll call the client about the total.”',
            '“Not yet: the total is wrong. Add up the lines once more.”',
          ],
          answer: '“Not yet: the total is wrong. Add up the lines once more.”',
          why: 'He asks if it is right, there is a hurry, and you see the error. So say what is wrong; he can fix it himself. If you ask what he thinks of it, or whether he will go through it again, he has to guess what you already know. Such questions fit when there is time to learn.',
        },
        {
          q: 'In which situation does a question fit best, better than saying straight away what you think?',
          hint: 'Where does the other person know more than you, with room left to think?',
          options: [
            'A team leader knows the breakdowns on his line better than you and will have to carry the plan',
            'A trainee is about to spend a whole day measuring at the wrong location',
            'Your manager asks which of two set-ups you would choose for the project',
            'The presentation starts in ten minutes and there is a wrong figure on the second slide',
          ],
          answer: 'A team leader knows the breakdowns on his line better than you and will have to carry the plan',
          why: 'He has knowledge you lack and has to take it further himself. In the other three you know something that is needed now, or you are asked for your view.',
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
            'With bad news you want to explain first. Turn it round: first what changes, then why. “We can’t use last week’s measurement.”\n\nTwo American researchers showed 145 people made-up bad news, each time in two versions. Most of them valued clear and direct above all (Manning and Amare, 2017). They were only imagining the news. The step to your conversation is ours.\n\nReporting early is in Projects, in the lesson “Honest status”.',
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
            'Expect a reaction: anger, disbelief, “is there really no way?”. Name what you hear: “I see this lands badly, you have given people that date.” Keep the news the same size. Don’t say “maybe it will be two weeks” because they are shocked.\n\nThen say what is fixed, what is still open and when they will hear more. Promise what you can deliver. More on such talks is in Projects, “Difficult conversations”.',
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
          q: 'You have just told Ilse that her lifting table arrives six weeks late. You could still explain a lot, about the cause and about her planning. You pause, and she says nothing either. You want her to hear now what matters most to her. What do you say?',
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
};
