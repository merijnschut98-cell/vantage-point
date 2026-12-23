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
          q: 'A colleague wants to move the daily start to four in the afternoon. You think the night shift will be left out. After which reply is he most likely to hear your point?',
          hint: 'Imagine it was your idea. After which sentence would you still want to hear more from the other person?',
          options: [
            '“Yes, but at four you are not going to get nights in.”',
            '“You want a calmer start, so do I. At four, nights miss it.”',
            '“Good idea, we can simply give that a try for a week and see.”',
            '“I think there is no thought for the night shift in your plan.”',
          ],
          answer: '“You want a calmer start, so do I. At four, nights miss it.”',
          why: 'He hears that his aim landed and where you see the problem. “Yes, but” and “no thought” ask him to defend. “Good idea” hides what you think.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Two sentences',
          teach: [
            'Disagreeing fits in two sentences. First what you understood from the other person or share with them. Then your view, with one reason.\n\n“Yes, but” does the first in one word and takes it straight back: people mostly hear what comes after “but”. This is craft.\n\nSo make it two separate sentences, with a short silence between them.',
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
            'The first sentence is not a polite run-up. Say something you really understand or share, such as their aim: “You want the waiting time down.” If there is nothing you agree with, sum up what they want.\n\nIn an online experiment, readers with a different opinion found replies more persuasive when the writer voiced understanding and agreement, among other things (Yeomans and others, 2020). These were written replies on social issues. The step to your work is ours.',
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
            'A colleague says: “Tomorrow we hang a board by the line with a target per hour.” You think the shift should have a say first.\n\nAnswer aloud in two sentences: what you understand or share, then your view with one reason. Then stop. If you hear a “but”, record it again.',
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
      said: 'What colleagues say: “We saw it differently, but I did feel you had heard me.”',
      recall: [
        {
          q: 'Wouter suggests dropping the weekly meeting. You say: “Yes, but then nobody hears what is going on.” What is the best change?',
          hint: 'After your sentence, what does Wouter know about how much of his own point arrived?',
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
          q: 'A colleague wants to count stock with an app from now on. You see nothing in the plan. Which sentence lets you start honestly anyway?',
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
          q: 'A colleague wants to show the client a solution tomorrow. You only have Monday’s figures. You already said: “You want to show something tomorrow.” What is the best second sentence?',
          kind: 'best',
          hint: 'See which sentence gives a reason and also does something with what he wants.',
          options: [
            '“I’d call it a first idea, not an answer, because we have measured for one day.”',
            '“I find your plan much too early, and I think you can see that yourself.”',
            '“I’d show nothing yet, because we have measured for just one day.”',
            '“There are plenty of reasons not to do this, I’ll email them tonight.”',
          ],
          answer: '“I’d call it a first idea, not an answer, because we have measured for one day.”',
          close: '“I’d show nothing yet, because we have measured for just one day.”',
          why: 'Both give your view with a reason. The best one keeps his aim whole: he can still show something. Showing nothing is better if the client would take an idea as a decision.',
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
          q: 'Match each sentence to what it does.',
          kind: 'match',
          hint: 'For each sentence, see who it is about: the other person, you, or both.',
          pairs: [
            ['“You are after more calm on the floor, and so am I.”', 'Names what you share'],
            ['“I’d try it on one line, because then a mistake is easy to undo.”', 'Gives your view with a reason'],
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
        scene: 'In a working session a colleague suggests sending the client a new schedule today. You know that the delivery date of an important part is not fixed until Thursday.',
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
          q: 'Femke sends the action list late for the third week. You are going to tell her. Which sentence is hardest for her to wave away?',
          hint: 'Imagine Femke says: “It’s not that bad.” With which sentence can you point at something?',
          options: [
            '“You haven’t been taking that action list seriously lately.”',
            '“Everyone can tell that your mind is somewhere else.”',
            '“Monday’s list did not arrive until Wednesday at eleven.”',
            '“We need to have a word about your behaviour in our team.”',
          ],
          answer: '“Monday’s list did not arrive until Wednesday at eleven.”',
          why: 'She can check a day and a time. “Not serious” and “mind somewhere else” are your judgement, and a judgement can be argued about for a long time.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Four sentences',
          teach: [
            'Situation, behaviour, effect, request: one sentence each, in ordinary words.\n\nSituation, behaviour and impact together are called SBI, explained in Projects, in the lesson “Feedback that lands”. Here you say it aloud, with a request as the fourth sentence.\n\nIt is close to “what I see, think and want” from the lesson “Soft, hard or clear”. The difference: you name the moment first, so they know what this is about.',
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
            'The sentence about behaviour holds what a camera would have seen or heard: “You came in at ten past seven.” Not “you’re sloppy” or “you don’t care”.\n\nKluger and DeNisi (1996) pooled many studies of feedback on performance, in the lab and at work. On average it helped, but in over a third of cases performance went down, more so when attention moved from the task to the person. That it holds for your conversation is our step.',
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
            text: 'This example is made up. Koen came in after the start of the handover three weeks running.\n\nFirst idea: “Koen, this can’t go on, you’re never there.” He names one day he was on time, and that’s that.\n\nSituation: “This is about Monday’s handover.”\nBehaviour: “You came in ten minutes after the start.”\nEffect: “The night shift had to explain the breakdown again for you.”\nRequest: “Will you be in at seven on Thursday?”',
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
          q: 'A colleague promised the client something without checking with you. Put your feedback in the order of this lesson.',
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
          q: 'You think a colleague reports sloppily. Which sentence belongs in the place of behaviour?',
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
          why: 'His reply is about himself, so he heard a judgement. A compliment first would not have changed that. Go back to the moment: “I mean Friday, the two totals.”',
        },
        {
          q: 'A colleague’s figures were late. Which effect is best to name?',
          hint: 'Which consequence did you go through yourself, and can he picture it?',
          options: [
            '“Everyone in the team finds that really very annoying.”',
            '“I had to tell the client it would be a day later.”',
            '“That is not good for the mood and the trust in here.”',
            '“If this goes on, the whole project is going to fail.”',
          ],
          answer: '“I had to tell the client it would be a day later.”',
          why: 'This happened and you were there. You can’t back up “everyone”, and the mood and the failure are predictions he can argue with.',
        },
        {
          q: 'You gave a colleague feedback in four sentences about a list that came late, with your request last. He looks at you and says nothing. What do you do?',
          hint: 'After a request, whose turn is it?',
          options: [
            'Add a second example from last month',
            'Explain that you don’t mean it in a bad way',
            'Repeat your request, so that it lands well',
            'Stay quiet and wait until he responds himself',
          ],
          answer: 'Stay quiet and wait until he responds himself',
          why: 'You asked something, so it is his move. An extra example turns one point into a file, and an explanation makes your message smaller.',
        },
        {
          q: 'You said about an A3: “You drew a new cart, but not why fitters walk now. Because of that I couldn’t follow the step.” Which request fits after it?',
          hint: 'After which request does he know what he will do this afternoon?',
          options: [
            '“Could you take a sharper look at the whole solution?”',
            '“Will you add today what you saw during that walking?”',
            '“Do you think the manager is going to believe this?”',
            '“Will you analyse things more thoroughly from now on?”',
          ],
          answer: '“Will you add today what you saw during that walking?”',
          why: 'This is one thing, with a day, that fills exactly the gap. “Sharper” and “more thoroughly” don’t say what he should do.',
        },
      ],
      practice: [
        {
          q: 'Match each sentence of the feedback to its name.',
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
      sayIt: 'Think of something a colleague did this week that could be better, or that you thought was good. Say your four sentences aloud. Can you do it within forty seconds?',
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
          q: 'Your colleague Hidde plans a measurement on Friday afternoon. You know the line is down then. What do you say to him?',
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
            'Whether to ask or tell is a choice you make per person and per moment.\n\nAsk when they know something you don’t, when they have to learn to do it themselves, and when there is time. Tell when you have a fact they lack, when time is short, or when they ask for your view. If someone can get hurt, say it at once.\n\nWhich style suits whom is in Projects, in the lesson “Coach, direct or delegate”. This is craft.',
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
            '“Don’t you think yourself that this is going a bit fast?” is not a question. It is your opinion with a question mark. They hear the verdict and also have to guess what you want. That is worse than simply asking or simply telling.\n\nThe test: can you do something with any answer? If you want to hear just one, say it yourself: “I think this is fast, because we haven’t seen the cause yet.”',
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
            'Now a round of Real situations: a learner proposes an experiment that will clearly fail. You are the coach and you ask.\n\nAsk a question where you can do something with any answer, such as what they expect to see. Then stop and let them think.',
          ],
          why: [
            'An experiment that fails on a small scale can teach them more than your explanation. That depends on what it costs when it goes wrong.',
          ],
          drill: { id: 'real', promptId: 'work:w32' },
          ask: ['r4'],
        },
        {
          id: 'tell',
          title: 'Now: tell',
          teach: [
            'You asked the learner what they expect, and they say: “It’ll be fine.” Now the experiment starts in an hour on a busy line, and a mistake costs a whole shift of output.\n\nSwitch openly: say that you are done asking. Then say what you want, give your reason and end with one real question, in case they know something you miss. Then stop.',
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
          ask: ['r5'],
        },
      ],
      said: 'What learners say: “I’d rather hear what you think than have to guess it from your questions.”',
      recall: [
        {
          q: 'A new colleague asks: “Shall I send this to the client like this?” You see that the sum at the end is wrong. What do you say?',
          hint: 'What do you already know, and what is he asking you for?',
          options: [
            '“What do you yourself think of the amounts that are in it?”',
            '“Could you read through it calmly once more before sending?”',
            '“Looks tidy for the client, I’ll fix any details myself.”',
            '“Not yet: the total at the bottom doesn’t match the lines.”',
          ],
          answer: '“Not yet: the total at the bottom doesn’t match the lines.”',
          why: 'He asks for your judgement and you see an error that is about to go out. Say it. Asking what he thinks turns it into a guessing game.',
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
          q: 'You walk along a line with its team leader. Which question hides a verdict?',
          hint: 'With which question is there just one answer the asker wants to hear?',
          options: [
            '“Where in this process did you see the waiting start?”',
            '“Didn’t it occur to you to go and look first?”',
            '“What do you expect to change if this works out?”',
            '“Which operator already has a view on this problem?”',
          ],
          answer: '“Didn’t it occur to you to go and look first?”',
          why: 'The asker thinks he should have looked. Then say so: “I’d go and look first.” With the other three, any answer is useful.',
        },
        {
          q: 'You told Wouter: “I think your schedule is too tight.” He has been explaining for two minutes why it all adds up. What do you say?',
          hint: 'Telling got you a defence. What haven’t you tried yet?',
          options: [
            '“Count the days yourself, then you will see it doesn’t fit.”',
            '“Let me turn it round: which day could slip, you think?”',
            '“Do you notice you are mostly defending yourself now?”',
            '“Fine, we will notice if the first date is missed.”',
          ],
          answer: '“Let me turn it round: which day could slip, you think?”',
          why: 'You switch openly from telling to asking, and you can follow up any answer. Telling again gets another defence, and walking away leaves the schedule tight.',
        },
        {
          q: 'A learner wants to try a different sequence at one workbench for an hour. You expect it to fail, and failing costs next to nothing. Why does a question fit here?',
          hint: 'What does the learner get if it goes wrong, and what does that cost?',
          options: [
            'He can learn from the outcome himself, and a miss costs little',
            'As a coach you should keep your own opinion to yourself, later too',
            'Then your opinion was on record and you can say you warned him',
            'A question sounds friendlier, even when a lot is at stake',
          ],
          answer: 'He can learn from the outcome himself, and a miss costs little',
          why: 'The low price makes room to learn. If a miss costs a lot, you tell. A question meant to be proved right later is a disguised opinion.',
        },
        {
          q: 'Match each situation to what you do.',
          kind: 'match',
          hint: 'For each one, see who knows something the other misses, and how much hurry there is.',
          pairs: [
            ['An operator knows the machine better than you, and there is time', 'Ask and listen'],
            ['You have a fact your colleague misses, and it has to happen today', 'Tell it, with your reason'],
            ['Your questions have been going round for ten minutes', 'Switch aloud to telling'],
          ],
          why: 'The choice follows from who knows what and how much time there is. And a choice that isn’t working may be changed.',
        },
      ],
      practice: [
        {
          q: 'You discuss a stop at station 3 with a colleague. Which sentences are real questions? Choose all that apply.',
          kind: 'all',
          hint: 'Can you do something with any answer, or are you hoping for one?',
          options: [
            '“What did you see happen just before the stop?”',
            '“Isn’t your answer jumping to conclusions a bit?”',
            '“Why didn’t you just take the figures?”',
            '“What would convince you it is something else?”',
            '“Don’t you think the shift is going to hate this?”',
          ],
          answers: ['“What did you see happen just before the stop?”', '“What would convince you it is something else?”'],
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
      title: 'Bad news in your first sentence',
      pre: [
        {
          q: 'You have to tell the sponsor that the go-live of 1 March moves three weeks. How do you open?',
          hint: 'After which sentence does he know what changes for him?',
          options: [
            '“We have worked very hard with the team over the past weeks.”',
            '“How do you yourself see the schedule at this point?”',
            '“There are some challenges I want to take you through.”',
            '“The go-live is moving, from 1 March to 22 March.”',
          ],
          answer: '“The go-live is moving, from 1 March to 22 March.”',
          why: 'He knows at once what changes. After any of the other openings he still has to guess whether it is good or bad.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'The news first',
          teach: [
            'With bad news you want to explain first. Turn it round: first what changes, then why. “We can’t use last week’s measurement.”\n\nTwo American researchers had 145 people choose between versions of made-up bad messages. Most preferred little or no run-up (Manning and Amare, 2017). That was on paper. The step to your conversation is ours.\n\nReporting early is in Projects, in the lesson “Honest status”.',
          ],
          why: [
            'During a run-up they sense something is coming and start guessing. They listen for where it is going, not to what you explain.',
          ],
          ask: ['r0'],
        },
        {
          id: 'warn',
          title: 'One warning sentence',
          teach: [
            'Sometimes one short sentence in front helps: “I have bad news about the schedule.” The news follows at once.\n\nDo that when it touches them personally: their job, their name or something they promised. When action is needed now, as with danger, skip it. The readers in the study wanted no run-up for facts about the physical world. The rest is craft.',
          ],
          why: [
            'A warning gives them two seconds to sit down. Once it grows into a paragraph, it is a run-up again.',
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
            'Now aloud. The go-live of 1 March becomes 22 March, because the link with the stock system doesn’t work yet. The sponsor speaks, you answer.\n\nGive the news, with one warning sentence in front at most, and be quiet. After his reaction: name what you hear, keep the news the same size and say when he will hear more.',
          ],
          why: [
            'Saying the news is easy on paper. The hard moment is the second after his reaction, and you practise that by hearing it.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'You wanted to talk. I have ten minutes, so tell me: where do we stand?',
              'I have already promised the board 1 March. Can’t we just go live anyway?',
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
          q: 'Tobias has rostered his people to learn to work with the new handheld devices. The trainer has dropped out. Which sentence puts the news first?',
          hint: 'After which sentence can Tobias already change his roster?',
          options: [
            '“You know we have been puzzling over the schedule for a while.”',
            '“The scanner session for your shift on Thursday is off.”',
            '“I want to take you through what happened over the past week.”',
            '“Before I say anything: we have put a lot of effort into it.”',
          ],
          answer: '“The scanner session for your shift on Thursday is off.”',
          why: 'This is the news itself. The other three are run-up: he hears that something is coming and starts guessing what.',
        },
        {
          q: 'With which bad news does one warning sentence in front fit? Choose all that apply.',
          kind: 'all',
          hint: 'For each case, ask: does it touch the person, and does something have to happen right now?',
          options: [
            'An operator is about to start work at a machine with a loose guard',
            'A team member hears that his temporary contract will not be renewed',
            'A colleague hears that the schedule meeting moves to room 3',
            'A sponsor hears that the date he announced will not be met',
            'A colleague hears that his proposal for the client was turned down',
          ],
          answers: ['A team member hears that his temporary contract will not be renewed', 'A sponsor hears that the date he announced will not be met', 'A colleague hears that his proposal for the client was turned down'],
          why: 'A contract, an announced date and a rejected proposal touch the person. With the loose guard someone can get hurt: say it directly. Another room is not bad news.',
        },
        {
          q: 'You have just told the sponsor that the delivery comes four weeks later. He picks up his phone and starts scrolling through his diary. What do you do?',
          hint: 'Where is his attention now, and what can he still take in?',
          options: [
            'Talk on about the cause, so that no time gets lost',
            'Say that with hindsight it may well turn out fine',
            'Offer to come back to it some other time and leave',
            'Say nothing until he looks up, even if it feels long',
          ],
          answer: 'Say nothing until he looks up, even if it feels long',
          why: 'He is working out what this means for him. He half hears an explanation now, and reassurance makes the news smaller than it is. When he looks up, his first question comes.',
        },
        {
          q: 'You told the sponsor that handover moves three weeks. He says: “Three weeks? Make it two.” What is the best answer?',
          kind: 'best',
          hint: 'Watch two things: does the news stay the same size, and does he know what happens now?',
          options: [
            '“I see two would help you. It stays three, and on Friday I’ll show you where the time goes.”',
            '“It stays three weeks. I can’t deliver two, because the link doesn’t work yet.”',
            '“Two weeks will be tight, but I will do my very best to get somewhere close to that.”',
            '“I understand. Let’s say two to three weeks and see how things go over the coming time.”',
          ],
          answer: '“I see two would help you. It stays three, and on Friday I’ll show you where the time goes.”',
          close: '“It stays three weeks. I can’t deliver two, because the link doesn’t work yet.”',
          why: 'Both keep three weeks. The best one shows you heard what he wants and gives a next moment. The short answer fits when he asks a third time and nothing is left to discuss.',
        },
        {
          q: 'You practised your message and hear: “The good news first: the tests are going fine. Just the handover will be a bit later.” What is the problem?',
          hint: 'What does the other person remember if he only takes in the first sentence?',
          options: [
            'The news comes after something good, and it sounds small and vague',
            'The cause is missing, and it belongs in your first sentence',
            'You mention the tests, which you should report a week later',
            'You don’t say that you are sorry about it for the other person',
          ],
          answer: 'The news comes after something good, and it sounds small and vague',
          why: '“Just” and “a bit later” make it small, and he doesn’t know how much later. You may mention the tests, after the news.',
        },
      ],
      practice: [
        {
          q: 'You bring bad news that touches the other person. Put the steps in the order of this lesson.',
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
        model: '“I have bad news about Monday. I can’t run the improvement week.” (quiet) “I see this hits hard, you have already told your shift. I can’t change anything about Monday. On Tuesday at twelve you will hear from me who can take it over, or when it can happen.”',
        rubric: [
          'The news comes first, after one warning sentence at most',
          'After the reaction the news stays the same size',
          'You say what is fixed and when he will hear more',
        ],
      },
      sayIt: 'Think of bad news you recently brought with a run-up. Say it again aloud: news first, then five seconds of silence.',
      terms: [
        { term: 'news first', def: 'Saying what changes before saying why.' },
        { term: 'warning sentence', def: 'One short sentence that says bad news is coming, followed at once by the news.' },
        { term: 'first reaction', def: 'What the other person says or does straight away, often disbelief, anger or bargaining.' },
      ],
    },
  ],
};
