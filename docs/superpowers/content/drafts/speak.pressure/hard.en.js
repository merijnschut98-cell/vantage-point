// speak.pressure (EN), topic hard: Interruptions and hard questions. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.pressure.abc',
      gist: 'When someone cuts in, show that you heard it, give the answer first and ask if that is enough.',
      title: 'Acknowledge, answer, check',
      pre: [
        {
          q: 'You are halfway through your story when the director asks: “And what does that cost?” You know: about 6,000 euros. You want him to listen again after that. What do you do?',
          hint: 'Where is his head at the moment he asks it?',
          options: [
            'You say you will come back to it at the end, and carry on',
            'You give him the 6,000 euros and ask if that is enough',
            'You calmly explain first what the amount is made up of',
            'You say it is a good question and finish your story',
          ],
          answer: 'You give him the 6,000 euros and ask if that is enough',
          why: 'He wants a figure now, so he gets one. Then you hear whether he wants to move on. “I’ll come back to it” saves your build-up, but he spends the rest of your story waiting for that amount.',
        },
      ],
      parts: [
        {
          id: 'hear',
          title: 'Show that it landed',
          teach: [
            'At a medicines wholesaler you are talking about returns: boxes that pharmacies send back. Carla cuts in: “Isn’t that down to Fridays?”\n\nStart defending straight away and it looks as if you didn’t hear her. First say a word or two: “I see.” Or name the thing itself: “Fridays, yes.” That is one-word acknowledging.\n\nSay “that’s right” only when it is right. Hearing someone is not the same as agreeing.',
          ],
          why: [
            'Someone who cuts in first wants to know that the point arrived. If they can’t tell, they often say it again, and louder.',
          ],
          ask: ['r0'],
        },
        {
          id: 'answer',
          title: 'Then the answer, straight away',
          teach: [
            'After your word comes the answer, in the very next sentence. Not the run-up, not how you measured it. You practised this in “Your answer in the first sentence”; in the middle of a story it counts even more.\n\nCarla: “Isn’t that down to Fridays?” You: “Fridays, yes. No, on Tuesdays they also sit for four days.”\n\nIf you don’t know, that is your answer: “I don’t know that, I’ll check.”',
          ],
          why: [
            'Open with explanation and the other person only learns at the end whether it is yes or no. Until then they half listen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'check',
          title: 'Ask if that is enough',
          model: { id: 'speak.pressure.abc.check', after: 0 },
          teach: [
            'After your answer you don’t know whether that was her question. So ask: “Is that enough for now?” or “Does that help?” Then stay quiet.\n\nIf she says yes, go back with one sentence: “Right, the second table.” If she says no, you hear what is still missing.\n\nThis is checking. “Do you follow?” doesn’t do it: it sounds as if you are testing her.',
          ],
          why: [
            'Without that question you are guessing. You may carry on while she is still on her point, and then the interruption comes back.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. You say: “Returns now sit for four days before they are checked.”\n\nGijs, the warehouse team lead, cuts in: “We haven’t got time for returns in the mornings, you know.”\n\nYou: “Mornings, yes. That’s why the second checking table runs in the afternoon. Does that help?”\n\nGijs: “And where is that table supposed to go?”\n\nYou: “Next to the loading door, there is room. Is that enough for now?”\n\nHe nods. “Right,” you say. “Now what it gets us.”',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'A round with an interruption',
          teach: [
            'Now an Under pressure round. The app asks you about a trial, you start answering, and somewhere on the way someone cuts in.\n\nRemember these facts, because the app gives none: a changeover took 40 minutes, and 28 in the trial. You want to go on with a second machine. When the interruption comes, don’t finish your story. Go to him first: your word, your answer, your question.',
          ],
          why: [
            'On paper three steps look easy. With someone talking through your sentence, you need to have done them a few times.',
          ],
          drill: { id: 'pressure', promptId: 'pressure:p01' },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What a director may say after a meeting: “Nice that I could just ask something.”',
      recall: [
        {
          q: 'You propose a second checking table for the returns. Gijs, the team lead, cuts in: “We haven’t got the people for that.” You think today’s team can manage it. Which opening shows you heard him, without saying he is right?',
          hint: 'Which opening names his worry and doesn’t yet say who is right?',
          options: [
            '“Staff, yes. I think it works with the people you have.”',
            '“True, Gijs. Though I think this team could manage it.”',
            '“According to the rota there are enough people after lunch.”',
            '“I have thought about that, so let me just carry on.”',
          ],
          answer: '“Staff, yes. I think it works with the people you have.”',
          why: '“Staff, yes” shows what you heard without saying he is right. With “True” you say yes first and the opposite next. The rota is an answer, but he can’t tell that his worry arrived.',
        },
        {
          q: 'Halfway through your story Carla asks: “Does this also go for the chilled boxes?” They were not in the trial, and you don’t know how they would do. You want to test them in March. Which replies give her an answer straight away? Select all that apply.',
          kind: 'all',
          hint: 'After the second sentence, does she know where she stands?',
          options: [
            '“I see. This trial doesn’t show that, it was about ordinary boxes.”',
            '“Chilled, yes. Those come with rules of their very own.”',
            '“Chilled, yes. Not yet, we test those separately in March.”',
            '“I see. First a bit about how we set up the trial.”',
            '“Chilled, yes. I don’t know, they weren’t in the trial.”',
          ],
          answers: [
            '“I see. This trial doesn’t show that, it was about ordinary boxes.”',
            '“Chilled, yes. Not yet, we test those separately in March.”',
            '“Chilled, yes. I don’t know, they weren’t in the trial.”',
          ],
          why: 'Not shown, not yet and I don’t know are all three an answer. “Rules of their very own” sounds expert, but she still doesn’t know whether this applies now. How the trial was set up can wait until she asks.',
        },
        {
          q: 'Gijs asked what the second table costs. You said: “Two hours of work each afternoon.” He still looks doubtful. You don’t know what he doubts. What do you say?',
          hint: 'Who gets to say whether the answer was enough?',
          options: [
            '“Clear, then? Good, I’ll carry on with the returns.”',
            '“Do you see what I mean by those two hours of work?”',
            '“Is that your answer, or is something still bothering you?”',
            '“Let me go through those two hours in more detail.”',
          ],
          answer: '“Is that your answer, or is something still bothering you?”',
          why: 'He can say what is still there. “Clear, then? Good” answers itself, and “Do you see what I mean” puts the problem with him. More explaining may miss: you don’t know what bothers him.',
        },
        {
          q: 'Carla cuts in: “Four days? Last month you said three.” The three was about one quiet week, the four about the whole month. She is frowning at you. What is the best answer?',
          kind: 'best',
          hint: 'After your answer, what do you still not know about her?',
          options: [
            '“No, I said roughly three back then. That is a different thing.”',
            '“I see. I’ll send you the figures for both weeks afterwards.”',
            '“Right, three was a quiet week. The month is four. Now the costs.”',
            '“Right, three was a quiet week. The month is four. Does that help?”',
          ],
          answer: '“Right, three was a quiet week. The month is four. Does that help?”',
          close: '“Right, three was a quiet week. The month is four. Now the costs.”',
          why: 'Both good answers explain the difference. But she is frowning: with “Does that help?” you hear whether her point is settled. If you go straight to the costs, she may still be stuck on those three days and cut in again. Moving on is fine if you can already see her nodding.',
        },
        {
          q: 'You propose a second checking table for returns. Carla cuts in: “Isn’t a second table like that rather expensive?” It costs two hours a day and saves two days of waiting. Put your response in the right order.',
          kind: 'order',
          hint: 'What does she have to notice first, before figures are any use?',
          items: [
            '“Cost, yes.”',
            '“Two hours a day, and returns sit two days less.”',
            '“Is that enough for now?”',
            '“Good. Now the planning.”',
          ],
          why: 'First she notices it arrived, then she gets an answer, then she may say whether something is left. Only after her yes do you go back to your story.',
        },
      ],
      practice: [
        {
          q: 'At the kitchen table you are telling about your holiday. Your mother cuts in: “Did you eat properly over there?” Match each step to the sentence.',
          kind: 'match',
          hint: 'Start with the sentence that does nothing but show you heard her.',
          pairs: [
            ['Showing it landed', '“The food, yes.”'],
            ['Answering', '“Fish every night, Mum.”'],
            ['Checking', '“Does that put your mind at rest?”'],
            ['Back to your story', '“So, that ferry.”'],
          ],
          why: 'That way your mother gets her answer and you get your ferry. Skip the check and halfway across the crossing comes the question whether you had vegetables too.',
        },
      ],
      situation: {
        scene: 'You are updating the management team of the wholesaler on the returns. At your second sentence the director says: “And what does a second table like that get us?” You know from the trial: returns then sit two days instead of four.',
        ask: 'What do you say, in three short sentences?',
        model: '“What it gets us, yes. Returns sit two days instead of four. Is that enough for now?”',
        rubric: [
          'You first show in a few words that it landed',
          'The answer is in the sentence that follows',
          'You end by asking if that is enough, and then you stop',
        ],
      },
      sayIt: 'Which interruption do you expect this week? Say your few words, your answer and your check out loud.',
      terms: [
        { term: 'one-word acknowledging', def: 'Showing in a word or two that the interruption arrived, without agreeing yet.' },
        { term: 'checking', def: 'Asking after your answer whether it is enough, and then waiting.' },
      ],
    },
    {
      id: 'speak.pressure.floor',
      gist: 'Keep the floor with one calm sentence, or give it away on purpose and take it back afterwards.',
      title: 'Finishing your sentence',
      pre: [
        {
          q: 'In a meeting at a print works the planner talks over your sentence with a small addition. You are nearly at the end of it. You want to make your point without offending him. What do you try?',
          hint: 'How much more do you need, and what does he get afterwards?',
          options: [
            'You talk a bit louder until he stops on his own',
            'You stop, listen, and then start your sentence again',
            'You calmly say you will finish your sentence, and do',
            'You wait until he is done and let your sentence drop',
          ],
          answer: 'You calmly say you will finish your sentence, and do',
          why: 'One ordinary sentence, and everyone knows he is next. Talking louder works for a moment, but then nobody can follow either of you. Stopping is right when he knows something important, but this is small and your sentence is nearly done.',
        },
      ],
      parts: [
        {
          id: 'finish',
          title: 'One calm sentence',
          teach: [
            'You are explaining to Petra, director of a print works, why Friday orders leave late. Niels, the planner, talks over you.\n\nSay, in the same tone and no louder: “Let me just finish this sentence, then I’ll hear you.” Then finish that one sentence, not your whole story. Look at Niels: now it is his turn.\n\nThat is holding the floor. It suits a point of his that can wait.',
          ],
          why: [
            'You ask for very little: a few seconds. Because it is so little, people grant it. Carry on talking afterwards and they won’t believe the sentence next time.',
          ],
          ask: ['r0'],
        },
        {
          id: 'give',
          title: 'Give the floor away on purpose',
          teach: [
            'Sometimes stopping is smarter. Give the floor when he knows something you don’t, when it can’t wait, when the director asks something, or when someone is visibly angry.\n\nSay “Go ahead” out loud, and put one word on your sheet: where you were.\n\nThen you have chosen. Falling silent because someone talks louder is something else.',
          ],
          why: [
            'Keep talking while the other person knows something that changes your story, and you neatly explain a thing that is no longer true.',
          ],
          ask: ['r1'],
        },
        {
          id: 'back',
          title: 'Then take it back',
          model: { id: 'speak.pressure.floor.back', after: 0 },
          teach: [
            'Niels has finished. Wait now and the talk drifts his way.\n\nRepeat his point in a few words, then where you were: “The ink, I’ve noted that. I was on the second cause.” That is taking the floor back.\n\nNo “as I was saying” and no “may I now”. The first sounds like a telling-off, the second like a schoolboy.',
          ],
          why: [
            'Repeating his point costs four words. He knows it won’t vanish, so he needn’t keep saying it.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. You say: “The first cause: the press plates are made at the end of the day, in…”\n\nGijs: “Yes, and that plate machine has been playing up since Monday too.”\n\nThat is news to you. “Go ahead,” you say, and you write: plates.\n\nGijs talks about the machine. When he draws breath you say: “That faulty machine, I’ve noted it. I was on the plates: they are all made in one go, at the end of the day.”',
          },
          ask: ['r2'],
        },
        {
          id: 'third',
          title: 'The third time',
          teach: [
            'Niels cuts in for the third time. The same sentence again, or talking louder, won’t do much now.\n\nSay out loud that you can tell this matters to him, without blame. Offer that he says all of it first and you finish your story after. With a chairperson, you can also ask her to give you two minutes.\n\nAnd find him afterwards.',
          ],
          why: [
            'The same point three times usually means he thinks nobody is taking it on. Defending your sentence better won’t fix that.',
          ],
          ask: ['r3'],
        },
        {
          id: 'round',
          title: 'A round: the third time',
          teach: [
            'Now a Real life round. Someone interrupts you for the third time and you take back the floor.\n\nRead the task, stand up and look at an empty chair: that is where he sits. Say your sentence to that chair, calmly and no louder than you talk. Keep it short: he must still get his turn after you.',
          ],
          why: [
            'Right after a third time the urge to snap is strong. If you have said the sentence out loud once, something calmer is ready.',
          ],
          drill: { id: 'real', promptId: 'work:w21' },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Two people, one story',
          teach: [
            'Now out loud. Petra asks why the Friday orders leave late. The facts stay on screen.\n\nJust keep talking: along the way Niels cuts in. Choose yourself: finish your sentence, or give the floor and take it back. End on your proposal.\n\nNot recording? Then tap “Next line” yourself, in the middle of a sentence.',
          ],
          why: [
            'You know he is coming, but not at which word. Meetings go the same way, and then you soon start to talk louder or faster.',
          ],
          voice: {
            kind: 'reply',
            text: 'Cause one: customers send files late. Two: press plates are made in one round, at the end of the day. Proposal: two rounds, at eleven and three, two weeks’ trial.',
            lines: [
              'Tell us. Why do our Friday orders keep leaving late?',
              'Hang on a second. My people aren’t dawdling with those plates. Sometimes we only get the files at four.',
            ],
            cutIn: 15,
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['cameBack', 'decisionSaid', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What a colleague may say in the corridor: “Neat. You let him have his say and still got your proposal through.”',
      recall: [
        {
          q: 'You are saying that the plates are ready too late when Niels shouts: “And the ink!” Your sentence is nearly done. You want to finish it and keep things calm. What do you say?',
          hint: 'What does your sentence tell him about what happens next?',
          options: [
            '“Five more words, Niels, and then the ink.”',
            '“Niels, you’re talking over me now. That’s hard.”',
            '“I’ll tell the whole story, then there are questions.”',
            '“Sorry, the ink. Go on, I can wait a moment.”',
          ],
          answer: '“Five more words, Niels, and then the ink.”',
          why: 'He knows you have a little more and the ink comes next. That he is talking over you is true, but then it is about him. “The whole story” asks far more than a sentence, and he won’t wait it out.',
        },
        {
          q: 'You are explaining to Petra, the director, why Friday orders leave late, and people keep cutting in. In which cases do you give the floor away on purpose? Select all that apply.',
          kind: 'all',
          hint: 'Ask of each case: can this wait until your sentence is done?',
          options: [
            'Niels says the new ink hasn’t been drying since yesterday, news to you',
            'Niels just wants to add that Tuesday was very busy too',
            'Petra asks whether this affects the customer of next Friday',
            'A colleague cracks a joke about the coffee from the machine',
            'A printer says sharply that his team is getting the blame',
          ],
          answers: [
            'Niels says the new ink hasn’t been drying since yesterday, news to you',
            'Petra asks whether this affects the customer of next Friday',
            'A printer says sharply that his team is getting the blame',
          ],
          why: 'A new fact and a question from the director come first. Someone who says sharply that his team is getting the blame only hears you once he has been heard. The busy Tuesday can follow your sentence, and a coffee joke asks for a smile at most.',
        },
        {
          q: 'Niels has finished about the press that leaves smudges. You were on the second cause: the files arrive late. Which sentence takes you back there, without making Niels feel dismissed?',
          hint: 'What does Niels hear about his point, and the room about where you are?',
          options: [
            '“As I was in the middle of saying: the files come in late.”',
            '“Noted, the smudging press. Back to cause two: the files.”',
            '“Are you done? Then I can finally get to the files.”',
            '“Strong point. Maybe we should talk about that first.”',
          ],
          answer: '“Noted, the smudging press. Back to cause two: the files.”',
          why: 'His point stays on the table and you are back on yours. “As I was in the middle of saying” sounds like a rap on the knuckles. And suggesting the press comes first gives your whole story away.',
        },
        {
          q: 'You are explaining something to the team and are in no hurry. Niels interrupts you for the third time, about the machine again. Twice you have said: “You’re next.” It only makes him more heated. What is best now?',
          kind: 'best',
          hint: 'What have you already tried the last two times?',
          options: [
            '“Let me just finish this, Niels. Then it’s your turn.”',
            '“Niels, that’s three times now. This isn’t working.”',
            '“Fine, you tell it then, you clearly know this better.”',
            '“Niels, this is bugging you. Say it all, then I’ll wrap up.”',
          ],
          answer: '“Niels, this is bugging you. Say it all, then I’ll wrap up.”',
          close: '“Let me just finish this, Niels. Then it’s your turn.”',
          why: 'Waiting didn’t help twice: the machine bothers him, and until he can get it out, he will come back. So let him tell it, and agree that you go on afterwards. The first time, “let me just finish this” was right. Counting how often he did it starts a row.',
        },
        {
          q: 'Niels cuts in with something you didn’t know, about the new glue. You say “Go ahead”. Put what follows in the right order.',
          kind: 'order',
          hint: 'What can you only repeat once you have heard all of it?',
          items: [
            'You put one word on your sheet: where you were',
            'You listen until he has finished',
            'You repeat his point in a few words',
            'You say where you were and carry on',
          ],
          why: 'Write the word at once, because after his story you will have lost it. Then listen, repeat his point and pick up your own thread.',
        },
        {
          q: 'You have just started your proposal when Niels cuts in: “Two plate rounds, my team can’t take that!” You don’t know his rota. Your plan cannot go ahead without his team. What do you do?',
          hint: 'Which of you two knows most about this?',
          options: [
            'You give him the floor, because he knows something you don’t',
            'You finish your whole proposal first, so he sees the link',
            'You say that two rounds in a trial should be perfectly doable',
            'You promise to check it later and carry on with your plan',
          ],
          answer: 'You give him the floor, because he knows something you don’t',
          why: 'Whether the team can take it decides your proposal. Talk on first and you explain something that may not be possible. “Perfectly doable” you say without knowing the rota.',
        },
      ],
      practice: [
        {
          q: 'Your six-year-old nephew barges into your story with a dinosaur for the third time. Twice you said “in a minute”. What works now?',
          hint: 'What does he really want, and what do you still want after it?',
          options: [
            '“Not now!” and carry on a bit louder than before',
            '“Tell me all about that T. rex, then it’s my go.”',
            '“In a minute, I said,” and talk on as if he’s gone',
            '“You win,” and just leave your own story where it is',
          ],
          answer: '“Tell me all about that T. rex, then it’s my go.”',
          why: 'He no longer believes a third “in a minute”. So let him tell it first, and agree that it is your turn afterwards. It works just the same with a colleague who keeps bringing up one thing.',
        },
        {
          q: 'You are telling something in a meeting and a colleague talks over you. What do you do at each of these four moments?',
          kind: 'match',
          hint: 'For each moment: who has something the room needs right now?',
          pairs: [
            ['He adds something small and your sentence is nearly done', 'Finish your sentence'],
            ['He knows something that changes your story', 'Stop and let him tell it'],
            ['He has finished and everyone is looking around', 'Repeat his point briefly and go on yourself'],
            ['He comes back a third time with the same thing', 'Say that you notice it is bothering him'],
          ],
          why: 'If it is small, it can wait until after your sentence. If it is new and important, everyone has to hear it. If he has finished, go on yourself, or someone else will start. And if he keeps coming back, only talking about what bothers him helps.',
        },
      ],
      situation: {
        scene: 'Work meeting at the print works. You say: “Last week six orders went out late, and four of them…” The sales manager cuts in: “But those customers delivered late themselves.” You know that is true for two orders. Your sentence isn’t finished, and his point can wait a moment.',
        ask: 'What do you say, and what do you do next?',
        model: '“Let me just finish. Four of them were waiting for plates.” Then I look at him: “You said customers deliver late. That’s true for two.”',
        rubric: [
          'You hold the floor with one calm sentence, without blame',
          'You finish only that sentence, not your whole story',
          'After that his point gets its turn',
        ],
      },
      sayIt: 'Say out loud, standing: your sentence for holding the floor and your sentence for taking it back. Three times, equally calmly.',
      terms: [
        { term: 'holding the floor', def: 'While someone cuts in: saying in one calm sentence that you will finish your sentence, and doing only that.' },
        { term: 'taking the floor back', def: 'Once the other person has finished: repeating his point briefly and then saying where you were.' },
      ],
    },
    {
      id: 'speak.pressure.loaded',
      gist: 'Hear what a question takes for granted, grant what is true, name the assumption and give an answer.',
      title: 'A question with a sting in it',
      pre: [
        {
          q: 'At a flower auction a team lead asks: “Why are you making everything more complicated?” You introduced one extra scan. What do you notice?',
          hint: 'What has to be true already before you can answer the “why”?',
          options: [
            'He already assumes it is more complicated',
            'He wants to know how long the scan takes',
            'He is against the scan and won’t listen',
            'He wants the whole complicated plan explained',
          ],
          answer: 'He already assumes it is more complicated',
          why: 'Explain why at once, and you are really saying that it is more complicated. That is not settled yet. You don’t know either whether he is against the scan: he may well have a point. So first ask what became harder for him.',
        },
      ],
      parts: [
        {
          id: 'spot',
          title: 'What does the question assume?',
          teach: [
            'At the auction Ronald, a shift lead, asks: “Why does that new scan of yours take so long?” Start explaining and you have admitted it takes long. Perhaps nobody has even measured it.\n\nWhat a question quietly treats as true is called here the assumption. If something in it will hurt you, there is a sting.\n\nNot every sharp question has one. “Where is the scanner?” is just a question.',
          ],
          why: [
            'An assumption is hard to hear because it doesn’t sound like a claim. Add “is that so?” in your head, and it surfaces.',
          ],
          ask: ['r0'],
        },
        {
          id: 'fair',
          title: 'Grant what is true',
          teach: [
            'Ronald again: “Why does that scan of yours take so long?” Three steps. First what is fair: “There was a queue at the gate this morning, true.” Then the assumption, calmly and without repeating his word: “Whether the scan caused it, I don’t know yet.” Then the answer: “Tomorrow I’ll time it with and without.”\n\nDon’t say “it doesn’t take long”. Then the word ‘long’ hangs in the room once more, now in your voice.',
          ],
          why: [
            'A presentation guide from Northern Illinois University advises not to attack back: separate the valid criticism from the attack and respond to it. That is advice, not a test.',
          ],
          ask: ['r1'],
        },
        {
          id: 'dodge',
          title: 'Don’t dodge',
          model: { id: 'speak.pressure.loaded.dodge', after: 0 },
          teach: [
            'After the assumption comes an answer. You can dodge in three ways: start on something else, throw a question back, or only say the assumption is wrong and stop there.\n\n“That’s not how it is” is no answer. “That’s not how it is: the old scanner stays beside it until April” is.\n\nIf the assumption is simply true, skip the correcting and answer.',
          ],
          why: [
            'Someone who asks and gets nothing back soon thinks there is something to hide. So do the people around them.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. In the auction canteen Ronald asks, with his team there: “So you’ve already decided my night shift is too expensive?”\n\nYou know: nothing has been decided. The night shift does run the most overtime, and you will be measuring that next week.',
            ask: 'What is fair, what is the assumption, and what do you answer?',
            reveal: '“I am looking at the night, true: that is where most overtime sits. Nothing has been decided. Next week I’ll measure what those hours go on, and I’d like you to watch with me.”\n\nThe words “too expensive” are nowhere. He hears what is true, what isn’t, and what happens now.',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'A round with a director',
          teach: [
            'Now a Structure frames round. A director asks you a question with a sting. The app shows the three steps, so there is nothing to choose.\n\nTake a few seconds. First find what the question treats as true, and then what is right about it. Only then start talking, and end on your answer.',
          ],
          why: [
            'With a question like that your body wants to defend at once. Two seconds spent looking for the assumption takes the edge off your first sentence.',
          ],
          drill: { id: 'frame', promptId: 'frame:f67', frameKnown: true },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: '“How old are you, exactly?”',
          teach: [
            'Now out loud. A man from the auction doubts you: your age, your experience. The facts stay on screen.\n\nGrant what is true without making yourself smaller. Say what you have come to do. And claim nothing you haven’t seen.\n\nHe may not wait until you have finished.',
          ],
          why: [
            'You won’t win an argument about your age, and you don’t need to. You can win one about what you saw and what you do next.',
          ],
          voice: {
            kind: 'reply',
            text: 'You are 28, three years a consultant, never worked at an auction. You walked along for two days: trolleys wait longest at the cold store exit.',
            lines: [
              'How old are you, exactly? We’ve done this for twenty years, and now someone with no experience tells us it’s going wrong?',
              'And what have you seen in two days that we didn’t already know?',
            ],
            cutIn: 20,
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['namedAssumption', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What a shift lead may say later: “I was winding you up with that question, and you just answered it.”',
      recall: [
        {
          q: 'You are with the morning shift at the auction. Some questions have a claim hidden in them that you should not just swallow. Which questions? Select all that apply.',
          kind: 'all',
          hint: 'Put “is that so?” after each question and see where it means something.',
          options: [
            '“How many trolleys go through the gate of a morning?”',
            '“Since when may consultants wreck our planning?”',
            '“Which of you will be there at six tomorrow?”',
            '“Why must my team fix your mistakes yet again?”',
            '“Are you going to drop this halfway again too?”',
          ],
          answers: [
            '“Since when may consultants wreck our planning?”',
            '“Why must my team fix your mistakes yet again?”',
            '“Are you going to drop this halfway again too?”',
          ],
          why: 'Wrecking, your mistakes and dropping it halfway again are already built into the question. How many trolleys pass and who is there at six simply ask for an answer.',
        },
        {
          q: 'Ronald says: “That route of yours held everything up on Tuesday.” Tuesday was slow, but a lift was also out of order. You want to be honest, without claiming more than you know. What is the best answer?',
          kind: 'best',
          hint: 'There are two things in his sentence. Which one is settled?',
          options: [
            '“Tuesday was slow. I’ll measure again on Wednesday, then we know more.”',
            '“Tuesday was slow. Whether it was the route, I can’t say: the lift was out.”',
            '“The route held nothing up. It was the lift, you saw that yourself.”',
            '“I get that you’re fed up. A new route just takes some getting used to.”',
          ],
          answer: '“Tuesday was slow. Whether it was the route, I can’t say: the lift was out.”',
          close: '“Tuesday was slow. I’ll measure again on Wednesday, then we know more.”',
          why: 'He is told he is right about Tuesday, and hears that the cause is still open. Only measuring again is tidy, and enough if you know of no other cause. But you know about the lift, and without that line “it was the route” stays standing. That it was the lift, you don’t know either.',
        },
        {
          q: 'You want trolleys in the warehouse to wait less long. The people stay. Marit, head of logistics, asks in front of everyone: “How many jobs will this little joke cost?” What do you answer?',
          hint: 'What does the group want to know after your sentence?',
          options: [
            '“None. We are tackling the waiting, and everyone stays.”',
            '“That’s not the point. We are tackling trolleys that wait.”',
            '“Don’t worry about jobs. It isn’t meant like that.”',
            '“Who told you that there would be any jobs going?”',
          ],
          answer: '“None. We are tackling the waiting, and everyone stays.”',
          why: 'She asks how many, so start with the number. “That’s not the point” is true, but the group hears you dodging the question. Reassuring without a number makes people uneasy, and with a question back Marit gets an interrogation.',
        },
        {
          q: 'Your trial became more expensive, because you had to hire extra trolleys. The finance director asks sharply: “Why did that trial cost more than planned?” What do you say?',
          hint: 'Is what the question assumes true or not?',
          options: [
            '“It cost more, but whether it cost too much, time will tell.”',
            '“True, but the trial will soon pay for itself.”',
            '“True, and I’m sorry. I’ll do better sums next time.”',
            '“Because we hired extra trolleys. I had not counted those.”',
          ],
          answer: '“Because we hired extra trolleys. I had not counted those.”',
          why: 'The tone is sharp, but the question is right and you know the answer. There is nothing to put straight, so you give the reason. After “I’m sorry” or “will pay for itself” the director still doesn’t know why it cost more, and will ask again.',
        },
        {
          q: 'Your new planning board has been up for a month. The day and evening shifts use it, nights don’t. The night team lead asks: “That board has flopped already, hasn’t it?” You want to be honest and still defend it. What do you say?',
          hint: 'Which part of “flopped” can you confirm?',
          options: [
            '“It hasn’t flopped. Two of the three shifts are using it.”',
            '“On nights it isn’t working yet, true. The other shifts do use it.”',
            '“It takes time. The night shift will start using it on its own.”',
            '“Well, the board isn’t working. We may be better off stopping.”',
          ],
          answer: '“On nights it isn’t working yet, true. The other shifts do use it.”',
          why: 'You grant what is right, and then put the picture straight with a fact. “Two of the three” is a fact too, but you leave out his own shift. Then he believes the rest less as well. Stopping grants more than is true.',
        },
        {
          q: 'Ronald asks for his team: “You’re 28, aren’t you? What do you know about flowers?” You have come to measure how long the trolleys wait. You want them to work with you later. What do you answer?',
          hint: 'What do you need him for, and what do you bring?',
          options: [
            '“My age doesn’t matter, I’ve done this more often than you think.”',
            '“28, yes. But flowers or not, my firm has done this before.”',
            '“Not much about flowers, true. I measure waiting time, and for that I need you.”',
            '“True, I know very little about it. I hope you’ll be a bit patient with me.”',
          ],
          answer: '“Not much about flowers, true. I measure waiting time, and for that I need you.”',
          why: 'You grant what is true and say what you have come to do. Defending your age or your firm is about you. Asking for patience makes you smaller and answers nothing.',
        },
      ],
      practice: [
        {
          q: 'Some questions have something hidden in them that the asker already takes to be true. What is that for each of these questions?',
          kind: 'match',
          hint: 'Which sentence has to be right before the question makes sense?',
          pairs: [
            ['“When are you taking that board down again?”', 'The board is going to go'],
            ['“Why won’t anyone work nights any more?”', 'The night shift is unwanted'],
            ['“How will you clear up your own mess?”', 'The mess is of your making'],
          ],
          why: 'Each question acts as if something is already settled. If you go straight into when, why or how, you are saying without noticing that it is true. So first check whether it is.',
        },
        {
          q: 'Ronald says: “Because of you my team is left waiting.” They really did wait on Tuesday, at the cold store. Put your answer in the right order.',
          kind: 'order',
          hint: 'What should he hear first: what you agree with, or what you don’t?',
          items: [
            '“They were left waiting on Tuesday, true.”',
            '“That we caused it has not been measured.”',
            '“Tomorrow I’ll measure at the cold store.”',
          ],
          why: 'First the part that is true, then the assumption, then what happens now. Start with what isn’t right and he stops hearing the rest.',
        },
      ],
      situation: {
        scene: 'Meeting at the flower auction. The cold store manager says out loud: “I suppose you’ve come to tell us we work too slowly?” You have measured that trolleys wait longest at the cold store exit. Why, you don’t know yet.',
        ask: 'What do you say, in three sentences?',
        model: '“I am looking at the cold store, true: that’s where trolleys wait longest. That it’s your pace, I haven’t seen. On Tuesday I’d like to find out with you what they wait for.”',
        rubric: [
          'You grant what is true',
          'You name the assumption without repeating ‘too slowly’',
          'You end with what you are going to do now',
        ],
      },
      sayIt: 'Which question with a sting might you get this week? Say out loud what is true, what the assumption is and what you answer.',
      terms: [
        { term: 'assumption', def: 'What a question treats as true without saying so.' },
        { term: 'sting', def: 'The part of a question that hurts you if you simply answer it.' },
      ],
    },
    {
      id: 'speak.pressure.dontknow',
      gist: 'With every question, say what you know, what you think and what you don’t, hear when it is about trust, and promise small.',
      title: '“I don’t know” in a full room',
      pre: [
        {
          q: 'A full room at a water company. The manager asks why night use in West district is rising. You suspect a leak. That has not been investigated yet. What do you say?',
          hint: 'What did you measure, and what did you add to it yourself?',
          options: [
            '“It’s a leak, you can see that from the use at night.”',
            '“That it’s rising, we can see. A leak is my suspicion.”',
            '“About the night use I can’t say anything yet, sorry.”',
            '“Could be the summer, could be a leak, I have no idea.”',
          ],
          answer: '“That it’s rising, we can see. A leak is my suspicion.”',
          why: 'You give what you have and say how sure it is. “It’s a leak” turns your suspicion into a fact. Saying nothing is safe, but then the room starts guessing for itself.',
        },
      ],
      parts: [
        {
          id: 'split',
          title: 'Know, think, don’t know',
          model: { id: 'speak.pressure.dontknow.split', after: 0 },
          teach: [
            'Jaap, the water company’s leak expert, asks what is going on in West. Put a label in front of each sentence: “We can see the meter reading higher three nights running. I think it’s a leak. Where, I don’t know.”\n\nKnowing and thinking get different words, so nobody has to guess which is which. In “Buying time professionally”, in Projects, you saw this for one question. Here a whole room is listening.',
          ],
          why: [
            'If everything sounds equally sure, the room remembers your suspicion as fact. You get it back next week.',
          ],
          ask: ['r0'],
        },
        {
          id: 'row',
          title: 'Three questions in a row',
          teach: [
            'Where is the leak? How much water? How old is the pipe? Three times you have to say you don’t know, and it feels as if your story is draining away.\n\nDon’t speed up, and don’t fill the third with a guess just to have one. Say briefly that you don’t know this either, then set down what does stand: “Three nights higher in West, the other districts unchanged.”',
          ],
          why: [
            'After three gaps the room remembers the gaps. One sentence with what is settled gives them something to hold on to again.',
          ],
          ask: ['r1'],
        },
        {
          id: 'trust',
          title: 'Is it still about the leak?',
          model: { id: 'speak.pressure.dontknow.trust', after: 0 },
          teach: [
            'Sometimes a question isn’t asking for a fact: “Did you even measure this properly?” Or the same doubt returns in other words. Then it is a trust question.\n\nOne more figure does little. Show how you know what you know: who measured, with what, what could be wrong. And ask their expert to look with you. If the question assumes something untrue, say so calmly.',
          ],
          why: [
            'Jaap has known those pipes for years. When an outsider says the measurement is good, he believes that less readily than his own eyes.',
          ],
          ask: ['r2'],
        },
        {
          id: 'promise',
          title: 'What you promise the room',
          teach: [
            'In a full room, promises come fast. Promise only what you can deliver yourself, with a day, and name who you need for it.\n\nNot: “The old pipes will be replaced before summer.” Instead: “On Wednesday you’ll have a list from me of the oldest pipes. For that I need someone from the archive.”\n\nDon’t promise what isn’t in your hands. Do say what the next step is.',
          ],
          why: [
            'A promise made to twenty people is remembered by all of them. Miss it, and they also doubt the measurement that was right.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. At the end Heleen, a director at the water company, asks: “So when will that leak be fixed?”\n\nYou have three nights of measurements. The meter hasn’t been tested; Jaap can do that on Thursday. Searching and digging are planned by another department, and you don’t know their schedule.',
            ask: 'What do you know, what do you promise, and whom do you name?',
            reveal: '“I don’t know that, because first we need to be sure there is a leak and where. Jaap tests the meter on Thursday. On Friday you’ll hear from me what came out and who goes looking.”\n\nNo date for the fix. But a day, a name and a next step you can meet yourself.',
          },
          ask: ['r3'],
        },
        {
          id: 'reply',
          title: 'Three questions, out loud',
          teach: [
            'Now out loud. The room is full and the questions come one after another. The facts stay on screen.\n\nWith each answer, say which box it is in: we can see, I think, I don’t know. Listen well at the third: is it still about the water?',
          ],
          why: [
            'Saying “I don’t know” once is manageable. The third time, in the same calm voice, takes practice.',
          ],
          voice: {
            kind: 'reply',
            text: 'Three nights: West district 12 percent higher, other districts unchanged. Suspicion: a leak. Place unknown. Meter not tested; their expert Jaap can do that Thursday.',
            lines: [
              'Right, so where exactly is this leak?',
              'And how much water are we losing there per day?',
              'Did you even measure this properly? When will we know for certain?',
            ],
            seconds: 120,
            measure: ['pauses', 'pace'],
            check: ['knowThink', 'calmPace'],
            compare: 'none',
          },
          ask: ['r4', 'c0', 'c1'],
        },
      ],
      said: 'What their own expert may say afterwards: “Three times you said you didn’t know something. That’s why I believe the rest.”',
      recall: [
        {
          q: 'For three nights you read the meters of every district. Only the one in West was 12 percent higher each time. West also has the oldest pipes. Which endings may follow “we can see”? Select all that apply.',
          kind: 'all',
          hint: 'What was really on the meters, and what has someone thought on top of it?',
          options: [
            '“…that a pipe was leaking in West on those nights.”',
            '“…that the West meter stood higher for three nights.”',
            '“…that the old pipes are causing the rise.”',
            '“…that the other districts stayed level on those nights.”',
            '“…that next week will be like this again.”',
          ],
          answers: [
            '“…that the West meter stood higher for three nights.”',
            '“…that the other districts stayed level on those nights.”',
          ],
          why: 'Only the readings were seen. A leak and the old pipes are explanations, and next week is an expectation. You can mention them, with “I think” in front.',
        },
        {
          q: 'You are finding out why the West district uses so much water. Jaap asks where the leak is, how much water it is and how old the pipe is. You don’t know any of the three. He should still believe you next week. What do you say to the third?',
          hint: 'What should the room be able to hold on to after this turn?',
          options: [
            '“That pipe is about forty years old, I should think.”',
            '“Sorry, I know very little today. Perhaps I came too early.”',
            '“Not that either. What is certain: West draws more water at night.”',
            '“Not that either. Shall we keep the questions until afterwards?”',
          ],
          answer: '“Not that either. What is certain: West draws more water at night.”',
          why: 'You are honest, and people also hear what you do know. “About forty years” is a guess that they will remember as a fact. There is no need for sorry: not knowing three things yet doesn’t make your visit a failure.',
        },
        {
          q: 'Leak expert Jaap asks for the third time: “How do you know that water meter is right?” You have already given him readings twice. He has known these meters for years, you only read them. What is the best answer?',
          hint: 'He already had figures. So why does he ask again?',
          options: [
            '“Three nights looked the same. I’ll send you the full series.”',
            '“Good question. I’ll look into it and tell you on Friday.”',
            '“I don’t know. But the other districts did stay the same.”',
            '“I don’t know for sure. Would you test it with me on Thursday?”',
          ],
          answer: '“I don’t know for sure. Would you test it with me on Thursday?”',
          why: 'When an expert asks for the third time, it is about trust. In a test he sees it for himself. Saying what is certain works well when you lack facts. But you already gave figures twice, and a meter that reads wrong reads wrong three nights too.',
        },
        {
          q: 'Heleen asks for everyone: “When will we know how much water we’re losing?” Jaap can compare two meters on Monday. Another department plans the calculation. What do you promise?',
          hint: 'What is in your own hands, and by when?',
          options: [
            '“On Tuesday we’ll know how much is leaking. I’ll see to it.”',
            '“Tuesday you’ll hear what the two meters say. Jaap, will you join?”',
            '“As soon as we can. We are going to work hard on it.”',
            '“Jaap looks on Monday. As soon as there is news, you’ll hear.”',
          ],
          answer: '“Tuesday you’ll hear what the two meters say. Jaap, will you join?”',
          why: 'A day, something you can deliver, and the name of the person you need. The number of litres you don’t control. “As soon as there is news” has no day, so nobody knows when they may ask.',
        },
        {
          q: 'You are looking into the water use in the West district. You have the meter readings, a suspicion of a leak and a test on Thursday. After three questions Heleen says: “So really you know nothing.” You want her to get a fair picture. What do you say?',
          hint: 'What does her sentence assume, and which part of it is true?',
          options: [
            '“West is using more, that much is certain. Where, I don’t know yet.”',
            '“That’s too strong. We know quite a lot about that district.”',
            '“True, little is certain just now. On Thursday we’ll know more.”',
            '“We know West is leaking. We just have to find the spot.”',
          ],
          answer: '“West is using more, that much is certain. Where, I don’t know yet.”',
          why: 'With one fact you show that “nothing” isn’t right, and you are honest about the rest. “Quite a lot” doesn’t say what you know. With “little is certain” you act as if your readings don’t count. And that West is leaking is still just a suspicion.',
        },
      ],
      practice: [
        {
          q: 'The radio weather forecaster does it well. Match each sentence to what he is telling you.',
          kind: 'match',
          hint: 'Which sentence is about something that has already happened?',
          pairs: [
            ['“Twelve millimetres fell overnight.”', 'He knows it'],
            ['“Tomorrow afternoon there will probably be a shower.”', 'He thinks so'],
            ['“Will your barbecue in three weeks stay dry? No idea.”', 'He doesn’t know'],
          ],
          why: 'Nobody switches off because the forecaster knows nothing about three weeks ahead. Because he says so, you take his shower for tomorrow seriously.',
        },
        {
          q: 'You are looking into a possible water leak in the West district. You have said “I don’t know” twice and here comes the third question, again something you don’t know. Put your answer in order.',
          kind: 'order',
          hint: 'What were you asked, and what do you want to end on?',
          items: [
            '“I don’t know that one either.”',
            '“What is certain: West uses more at night.”',
            '“Tuesday you’ll hear from me what the reading says.”',
          ],
          why: 'First an honest answer to the question, then what you do know, then when they will hear more. End on “I don’t know”, and that is what people remember.',
        },
      ],
      situation: {
        scene: 'A residents’ evening of the water company, a full hall. A town councillor asks: “Can you guarantee the pressure will be fine tomorrow?” You know the crew starts on the pipe at seven. How long it will take, nobody knows.',
        ask: 'What do you say, and what do you promise?',
        model: '“I can’t guarantee that: we don’t know how long the repair takes. The crew starts at seven. At twelve our website will say how it is going, and I will see to that myself.”',
        rubric: [
          'You say honestly what you don’t know',
          'You say what is settled',
          'You promise something with a time that you can deliver yourself',
        ],
      },
      sayIt: 'Take a topic from your work. Say out loud one sentence with “we can see”, one with “I think” and one with “I don’t know that”.',
      terms: [
        { term: 'knowing and thinking', def: 'Keeping apart out loud what was measured or seen and what you suspect on top of it.' },
        { term: 'trust question', def: 'A question that is not about a fact but about whether they believe you and your measurement.' },
      ],
    },
  ],
};
