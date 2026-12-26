// speak.talk (EN), topic listen: Active listening. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.talk.summary',
      gist: 'Let the other person finish, give back in one sentence what he said, and ask whether you got it right.',
      title: 'Silence first, then sum up',
      pre: [
        {
          q: 'A colleague tells you in two sentences about an order that went wrong, and then goes quiet. You already have an idea, but you don’t know whether it fits. First you want to hear what matters to him in this. What do you do?',
          hint: 'How much of his story have you heard so far?',
          options: [
            'You give him your idea, so he is rid of it at once',
            'You tell him the same thing happened to you last week',
            'You ask at what moment the order actually came in',
            'You wait a few counts, there may be something more to come',
          ],
          answer: 'You wait a few counts, there may be something more to come',
          why: 'Two sentences are often just the beginning. If you wait a moment, he will often go on by himself, and you hear what is bothering him. If you ask at once when the order came in, you choose what the talk is about. Your idea can still come after that.',
        },
      ],
      parts: [
        {
          id: 'wait',
          title: 'Wait for the second half',
          teach: [
            'Freek, a joiner at a yacht yard, comes and stands next to you. “That hatch doesn’t fit again.” He stops. You think: measure it again.\n\nDon’t say it yet. Look at him and count to two. “It’s the third one. And I trim them myself, in my break.” That is a different story from a crooked hatch.\n\nSilence is the S in MORE PIES. All the letters are in “Listening under pressure”, under Projects.',
          ],
          why: [
            'In “Silence as an instrument” you went quiet after your own point. Here you make room for his. Answer the first sentence too soon, and you may fix a hatch when the story was about a break.',
          ],
          ask: ['r0'],
        },
        {
          id: 'back',
          title: 'His story in one sentence',
          teach: [
            'Now it’s your turn. Say in your own words what you heard: “That’s three hatches that don’t fit, and you put them right in your break. Is that it?”\n\nThat is summing up: one sentence, with his point in it. The size of the hatch can go.\n\nMORE PIES calls it paraphrasing. Dutch trainers also say LSD: luisteren, samenvatten, doorvragen. Listen, sum up, ask on. You do the first two here.',
          ],
          why: [
            'In five studies, speakers were poor at telling whether the other person really listened, and they too often thought so (Collins and colleagues, 2023). So a nod tells Freek little. Your sentence tells him what arrived.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wrong',
          title: 'You may get it wrong',
          teach: [
            '“No, I don’t mind the trimming. But nobody tells me why they don’t fit.”\n\nYou were off, and now you know. Give this back too: “Ah, you want to know what’s causing it.” No need to say sorry.\n\nThis is where it goes wrong more often:\n1. You say something he didn’t say. “So the drawing is no good.” That is your conclusion.\n2. You repeat everything word for word, like a parrot.\n3. You ask “is that it?” and go on talking yourself.',
          ],
          why: [
            'He can correct a summary that is wrong. After a nod that is wrong he walks off, and nobody knows you misunderstood him.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Wilma does the purchasing at the yard. “The sailcloth is coming three weeks late.”\n\nYour first idea: “Can’t you call another sailmaker?”\n\nWhat you do: you wait. Wilma fiddles with her phone. “And I have to tell the customer. Again.”\n\nNow you sum up: “The cloth is late, and you’re bringing bad news for the second time. Is that it?”\n\n“The third time,” says Wilma. “Can I practise that talk on you for a minute?”\n\nShe had already called another sailmaker that morning, it turns out.',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'Hear it once',
          teach: [
            'Now a round of Listen and respond. You hear a few sentences and then a question. The text stays hidden, so feel free to look away from your screen.\n\nAnswer the question first. Then sum up in one sentence what you heard, as if the speaker were sitting opposite you. End with “Is that it?”',
          ],
          why: [
            'You get the sentences once, just like at the coffee machine. If you missed a bit, simply say so: “I missed the last part. What did you say?” That beats a summary you made up on the spot.',
          ],
          drill: { id: 'listen', promptId: 'listen:l03' },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Freek has something to tell you',
          teach: [
            'Tap “Hear it” and look away, so that you have to listen instead of read. Wait two counts. Then give back in one sentence what Freek said, and ask whether you got it right. No solution, no story of your own.\n\nAfter that he says something else. Give that back too, in a new sentence.',
          ],
          why: [
            'The second time is the hardest. You just had a nice sentence, and now you have to listen all over again.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'I stood outside the glue room for an hour. Door locked, and the key was at somebody’s house.',
              'Yes, something like that. Though I don’t care much about the hour. But the glue was already mixed, and it went straight in the bin.',
            ],
            earFirst: true,
            after: 'First an hour in front of a locked door, with the key at somebody’s house. Then his real point: not the hour, but the glue that was already mixed and had to go.',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'twoCounts'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What you may hear after a good summary: “Yes. And do you know what else?”',
      recall: [
        {
          q: 'Wilma from the boatyard comes in. “The varnish has been rejected.” She leafs through her papers, looking for something she wants to show you. You want to know her whole story first. What do you do now?',
          hint: 'Look at what she is doing with those papers.',
          options: [
            'You tell her who deals with varnish, so she can call them',
            'You ask how many boats have been done with that varnish',
            'You look at her and wait until she has found what it is',
            'You sum up: “The varnish has been rejected. Is that right?”',
          ],
          answer: 'You look at her and wait until she has found what it is',
          why: 'She is still looking for something, so her story isn’t finished. If you talk now, you may never hear what she wanted to show you. Asking how many boats and summing up are good for later. With a name to call, you solve something you only half know.',
        },
        {
          q: 'A sailmaker tells you: “I get the sizes by mail, by app and on a scrap of paper. Yesterday I cut a sail to the old size.” Which summary gives back what he said?',
          hint: 'Put each sentence next to his words. Is something missing, or is there something extra?',
          options: [
            '“The sizes reach you in three ways, and now a sail went wrong. Is that it?”',
            '“You would like to find the sizes in one fixed place from now on. Is that it?”',
            '“Yesterday a sail was cut to a size that was no longer right. Is that it?”',
            '“They send you sizes without checking if they are the right ones. Is that it?”',
          ],
          answer: '“The sizes reach you in three ways, and now a sail went wrong. Is that it?”',
          why: 'The three ways and the sail belong together: that is his point. “In one fixed place” is a good idea, but it is your idea. With just the wrong sail, you lose how it came to that.',
        },
        {
          q: 'A painter says: “The new brushes are fine. But after a day they lose hairs, and then I pick those out of the varnish.” Which summaries say something he did not say? Choose all correct answers.',
          kind: 'all',
          hint: 'For each sentence, look for the painter’s words it rests on.',
          options: [
            '“After a day you’re picking hairs out of the varnish.”',
            '“You want the old brushes back.”',
            '“The brushes work well, but no longer than a day.”',
            '“The buyer went for the price.”',
            '“You’re short of time for the varnishing.”',
          ],
          answers: [
            '“You want the old brushes back.”',
            '“The buyer went for the price.”',
            '“You’re short of time for the varnishing.”',
          ],
          why: 'These three may well be true, but you added them yourself. Perhaps he does not want the old brushes at all, and finds the picking restful. If you want to know, ask him.',
        },
        {
          q: 'You sum up: “You think the meeting is too long. Is that it?” Freek shakes his head. “The time is fine. I just never hear what happens with it.” He didn’t say how he would like it. What do you say?',
          hint: 'He has just told you something new. What do you do with a piece like that?',
          options: [
            '“Sorry, I got that wrong. Tell me again right from the start.”',
            '“So enough gets discussed, and after that you hear nothing more.”',
            '“Good point. I could send round a short report after the meeting.”',
            '“Still, others tell me that it could do with being a bit shorter.”',
          ],
          answer: '“So enough gets discussed, and after that you hear nothing more.”',
          why: 'He corrected you, and you show that it has now arrived. A report may be a fine solution, but you do not know yet whether he wants paper or an answer. No need to start again: you have just heard the main thing.',
        },
        {
          q: 'A colleague tells you about a customer. Halfway through you were thinking about your own schedule, so you did not hear the last part. He looks at you. You want to be able to help him with that customer later. What do you say?',
          hint: 'Which sentence can you say without guessing or pretending?',
          options: [
            '“I know the feeling. And how did it go on after that?”',
            '“You’ve got a tricky customer, it seems. Is that it?”',
            '“What a story. I’ll need to think that over for a bit.”',
            '“I lost you for the last part. What did the customer do?”',
          ],
          answer: '“I lost you for the last part. What did the customer do?”',
          why: 'It costs you one honest sentence, and you get the part you missed. A lucky-guess summary looks like listening. But if he says “sure”, you still do not know what happened.',
        },
        {
          q: 'Freek talks for five minutes about one customer: first he wanted oak, then teak, now oak again. “And it still has to be done by Friday.” You want to show that you have understood his whole problem. What is the best summary?',
          kind: 'best',
          hint: 'Which sentence would Freek put on a note himself?',
          options: [
            '“The wood changed twice, but it still has to be done by Friday. Is that it?”',
            '“The customer chose oak, then teak and now oak again. Is that it?”',
            '“You have a customer who does not know what he wants. Is that it?”',
            '“You think that you are not going to make it by Friday. Is that it?”',
          ],
          answer: '“The wood changed twice, but it still has to be done by Friday. Is that it?”',
          close: '“The customer chose oak, then teak and now oak again. Is that it?”',
          why: 'His problem is that the wood changes and the date doesn’t, and this sentence names both. Listing the kinds of wood is handy if you want to check the order, but then the Friday is missing. He didn’t say he won’t make it, or that the customer has no idea.',
        },
      ],
      practice: [
        {
          q: 'The baker grumbles: “That till again.” Put the conversation that follows in the right order.',
          kind: 'order',
          hint: 'Where do you hear a correction, and what must come before it?',
          items: [
            'You listen until he has finished grumbling',
            '“Your till is broken, and now you do all the sums in your head. Is that it?”',
            '“It still does the sums. It’s just the receipt that won’t come out.”',
            '“Ah, so anyone who wants a receipt gets it from you in pen.”',
          ],
          why: 'Listen first, then sum up. You were half wrong, the baker corrects you, and you give back the new piece. That is how you find out about the pen. And about a croissant, if you are lucky.',
        },
      ],
      situation: {
        scene: 'The yacht yard, five o’clock. Wilma leans against your table. “The mast is still in Harlingen. The lorry is too short.” She looks outside, where the boat is. Then she says: “And tomorrow the customer is coming to look.”',
        ask: 'What do you do after her first two sentences? And what do you say after the last one?',
        model: 'After her first two sentences I wait, because she is looking at the boat and has not finished. Then: “The mast can’t get here in time, and tomorrow the customer is looking at a boat without one. Is that it?”',
        rubric: [
          'You waited instead of starting on the lorry',
          'The mast and the customer are both in your sentence',
          'Your solution and your judgement are not in it',
        ],
      },
      sayIt: 'Put on a podcast or an interview and listen for one minute. Pause it and say in one sentence what the speaker meant. Play the minute again: were you right?',
      terms: [
        { term: 'summing up', def: 'Giving back in one sentence, in your own words, what the other person said, and asking whether you got it right.' },
        { term: 'LSD', def: 'Luisteren, samenvatten, doorvragen: listen, sum up, ask on. A memory aid from Dutch training courses.' },
      ],
    },
    {
      id: 'speak.talk.feeling',
      gist: 'Hear what it does to someone as well, and say so in a few words that he can correct.',
      title: 'Giving back the feeling',
      pre: [
        {
          q: 'An operator says: “There. Finally that wretched thing works again.” You heard good news. What else did you hear?',
          hint: 'Take the news out of his sentence. Which words are left?',
          options: [
            'That he wants a different thing',
            'That it cost him a lot of trouble',
            'That he can’t say what was broken',
            'That he blames you for that thing',
          ],
          answer: 'That it cost him a lot of trouble',
          why: 'You don’t say “finally” and “wretched” about something that went smoothly. Whether he wants another machine or blames you, you don’t know: he said nothing about that.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Two messages in one sentence',
          teach: [
            'Gerrit, an operator in a crisps factory, says: “The slicer has been fixed.” Or he says: “Well, that miserable slicer has finally been fixed.”\n\nThe news is the same. Yet the second sentence tells you more. A message often has two halves, content and feeling: what happened, and what it does to him.\n\nIf all you say is “Good, then we can carry on”, you leave the half lying there that he just took trouble over.',
          ],
          why: [
            'The idea comes from Carl Rogers and Richard Farson, in their text “Active Listening” from 1957. Theirs was a lathe, and “Glad to have it over with, huh?” was what the boss could say.',
          ],
          ask: ['r0'],
        },
        {
          id: 'name',
          title: 'Say what you hear',
          teach: [
            'When you sum up, you give back the content. Now you do the other half: “You sound completely done with it.” “That was a long night, by the sound of it.”\n\nGiving back the feeling takes a few words, and then you are quiet. MORE PIES calls it reflecting.\n\nSay it as something you hear. “You sound…” is something he can correct. “You are angry” is something he can just admit or deny, and denying is easier.',
          ],
          why: [
            'In an experiment with 115 students, people felt better understood after active listening than after advice (Weger and colleagues, 2014), though they were no more satisfied with the talk. So advice is fine, but preferably not first.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'size',
          title: 'Don’t make it smaller',
          teach: [
            '“Three times I reported it. Three times!” Gerrit slams his hand on the belt. You say: “A bit annoying, isn’t it?”\n\nNow he hears that you don’t get it at all. Pick a word as big as what you hear: “You’re fed up with it.”\n\nYou can overdo it too. Someone who says “I’m a bit gutted” is not waiting for “how awful for you”. If you’re in doubt, at least don’t pick the cheeriest word.',
          ],
          why: [
            'In six studies, people who named a feeling won more trust than people who didn’t. When someone took a bad feeling for a good one, that advantage was gone (Yu and colleagues, 2021). Most of it was videos with actors.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'sense',
          title: 'Makes sense, from where he stands',
          teach: [
            'After that there is often room for one more sentence: why it gets to him. “Makes sense, you’re the one standing next to it every night.” That is empathy: you show that you can see it from where he stands.\n\nAgreeing is something else. You may think the machine is fine and still understand his irritation.\n\nLeave out for now: “I know exactly how you feel”, because you don’t. And your solution. That can come once he asks for it, or when he has finished.',
          ],
          why: [
            'From practice: a solution is kindly meant, but it also says the talk is over. Someone still in the middle of his story will then explain to you why it won’t work.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. You walk into the crisps factory with your folder. Gerrit looks at it. “Another project. In a year you’ll be gone, and everything here will be where it was.”\n\nYour first idea: “This time it really will be different.”\n\nWhat you say: “You’ve seen this come and go before, and you’re done with it.”\n\n“Four times. The last one had a folder like that too.”\n\n“Makes sense that you’re not cheering. You’re staying here, I’m not.”\n\nGerrit takes a bag of crisps off the belt and holds it out to you. “Go on then, ask.”',
          },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'After the night shift',
          teach: [
            'Seven in the morning. Gerrit is coming off the night shift and you run into him. Tap “Hear it”, look away and listen.\n\nSay in one or two sentences what it does to him. Perhaps why you understand that. Then be quiet. He goes on talking. Listen whether your word fitted, and give back what you hear now.',
          ],
          why: [
            'You will feel like helping, or like explaining why somebody asked something. Notice that, and let it be for a moment.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Two people off sick, the oven down, and me on my own. And what do they ask this morning? Why the numbers are so low.',
              'Yes, well. The work, I can manage that. But there was nobody who asked how it went. Just about that number.',
            ],
            earFirst: true,
            after: 'First: two people off sick, the oven down, everything done alone, and then a question about the numbers. Then what it did to him: the work was fine, but nobody asked how it went.',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'noFix'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you may hear when your word fits: nothing. And then, after a count: “Yes. That’s just it.”',
      recall: [
        {
          q: 'Four colleagues say something about their work. What do you hear with it? Match them.',
          kind: 'match',
          hint: 'Read them aloud, in the tone that goes with them.',
          pairs: [
            ['“Phew. The oven is working again.”', 'Relief'],
            ['“Fine by me. You lot sort it out.”', 'He is dropping out'],
            ['“Who on earth came up with this?”', 'Irritation'],
            ['“Tomorrow I run the line alone for the first time.”', 'Nerves'],
          ],
          why: '“Fine by me” is the sneaky one: the content is yes, and the rest of the sentence walks out of the door. You never know for certain. That is why you will say what you hear, and not what he feels.',
        },
        {
          q: 'A packer says: “Four times I’ve set up that machine now. Four times. And still every bag tears.” You want to give back what it does to him. Which sentence does that?',
          hint: 'What is each sentence about: the bags, you, or him?',
          options: [
            '“So you set it up four times, and the bags are still tearing.”',
            '“How annoying. Have you checked the temperature of the seal?”',
            '“You sound as if you’d love to throw that thing out of the window.”',
            '“I had that once, with a printer. A machine like that drives you mad.”',
          ],
          answer: '“You sound as if you’d love to throw that thing out of the window.”',
          why: 'This one is about him, and about as big as what he said. “So you set it up four times” sums up neatly, but that is the content. With the printer it is suddenly about you, however well you mean it.',
        },
        {
          q: 'A colleague says: “The board chose the other plan. These things happen.” She folds her drawing up very small. You think she is gutted, but you are not sure. What do you say?',
          hint: 'Suppose you are wrong. With which sentence can she easily say so?',
          options: [
            '“Good that you’re so level-headed about it. Not everyone can do that.”',
            '“You’re disappointed. I can see it from how you fold that drawing.”',
            '“Next time they’ll surely pick your plan, because it was really good.”',
            '“That sounds as if you’d really hoped for it. Or is it not so bad?”',
          ],
          answer: '“That sounds as if you’d really hoped for it. Or is it not so bad?”',
          why: 'She can now say yes, or “no, I saw it coming”. “You’re disappointed” may be spot on, but you tell her what she feels and how you caught her. With “level-headed” you believe her words and miss the drawing.',
        },
        {
          q: 'A colleague spent three months on a poster and says in a shaking voice: “My name has been taken off.” Which answer matches how hard this hits him?',
          hint: 'Put the sentences in order from small to big.',
          options: [
            '“That’s a bit of a shame for you, isn’t it?”',
            '“That hit you hard, by the sound of it.”',
            '“What a disaster. That poster broke your heart.”',
            '“But the poster itself looks great, doesn’t it?”',
          ],
          answer: '“That hit you hard, by the sound of it.”',
          why: 'A shaking voice is more than “a bit of a shame”. After a disaster he has to calm you down. And the poster surely looks great, but then you act as if you did not hear that voice.',
        },
        {
          q: 'A forklift driver grumbles: “Eleven years I’ve driven here. And now a little screen tells me where to go.” You think the screen is a good idea. Which sentences show that you understand him, without pretending you agree? Choose all correct answers.',
          kind: 'all',
          hint: 'Which sentences can you mean, while still liking that screen?',
          options: [
            '“Makes sense that it stings. You can find everything here blindfolded.”',
            '“You’re right. There’s no need for a screen like that here.”',
            '“I know just how you feel right now.”',
            '“After eleven years that can feel as if someone doesn’t trust you.”',
            '“For new drivers it really is very handy, though.”',
          ],
          answers: [
            '“Makes sense that it stings. You can find everything here blindfolded.”',
            '“After eleven years that can feel as if someone doesn’t trust you.”',
          ],
          why: 'Both sentences look from his seat, and you say nothing about the screen. “You’re right” you would not mean. That it is handy for new drivers is true, but then you defend the screen before he has finished.',
        },
        {
          q: 'A colleague: “I asked for Friday off, for my daughter’s graduation. And there I am on the rota.” She throws her bag on the table. You have no say over the rota. You want her to notice that you take in what she says. What is the best first sentence?',
          kind: 'best',
          hint: 'One sentence says what happened. Which one also says why that bag landed so hard?',
          options: [
            '“You asked for the day off, and you’re still on the rota. Is that it?”',
            '“Shall I ask around who might be able to swap with you on Friday?”',
            '“Of course you want to be there. You sound properly angry about it.”',
            '“That happens a lot here. You really have to ask for it twice.”',
          ],
          answer: '“Of course you want to be there. You sound properly angry about it.”',
          close: '“You asked for the day off, and you’re still on the rota. Is that it?”',
          why: 'The bag and the graduation are the story here, and both are in it. “You asked for the day off” is a tidy summary; had she told it calmly, it would have been fine. Asking around can wait two minutes, if she wants it.',
        },
      ],
      practice: [
        {
          q: 'Your nephew of six drops his ice cream, after one bite. His lip starts to tremble. Which sentence gives back what you see?',
          hint: 'How big is this ice cream, when you are six?',
          options: [
            '“Oh no. And you’d only just started.”',
            '“Come on, we’ll go and get a new one.”',
            '“Luckily it was a small ice cream.”',
            '“Next time with two hands, all right?”',
          ],
          answer: '“Oh no. And you’d only just started.”',
          why: 'That is the whole drama. A new ice cream is an excellent solution, once he has had his cry. With “a small ice cream” you make it smaller than it is to him. And he will not remember the two hands now anyway.',
        },
      ],
      situation: {
        scene: 'The canteen of the crisps factory. A mechanic throws his gloves on the table. “At eight o’clock they brought the new peeling machine. At nine o’clock the first one asked why it wasn’t running yet.”',
        ask: 'What do you say, in two sentences?',
        model: '“One hour, and already asking where it is. You sound pretty cross about it, and I get that: you know how much there still is to do.”',
        rubric: [
          'You say what it does to him, in a word that is big enough',
          'He can correct you: it sounds like something you hear',
          'You give no advice and you defend nobody',
        ],
      },
      sayIt: 'Think of someone who grumbled or beamed this week. What did you hear under the words? Say aloud the sentence you could have given back.',
      terms: [
        { term: 'content and feeling', def: 'The two halves of a message: what happened, and what it does to the speaker.' },
        { term: 'giving back the feeling', def: 'Saying in a few words what you hear in the other person, in a way that he can correct.' },
      ],
    },
    {
      id: 'speak.talk.worry',
      gist: 'Choose whether you answer the content, the feeling or the worry underneath, and ask about that worry instead of guessing it.',
      title: 'The worry behind the objection',
      pre: [
        {
          q: 'You want to start a trial. A team leader has an objection, and you solve it. At once there is a new objection. You solve that one too. Now comes the third. What is the smartest thing to do?',
          hint: 'What has solving them brought you so far?',
          options: [
            'You solve the third one too, they must run out some time',
            'You ask what must not go wrong for him in this trial',
            'You say that you think he just doesn’t want to join in',
            'You calmly repeat what the trial will bring him',
          ],
          answer: 'You ask what must not go wrong for him in this trial',
          why: 'Two good answers did not help, so it is probably about something he has not mentioned yet. With an open question he can still say it. That he does not want to join in is a guess, and not a kind one.',
        },
      ],
      parts: [
        {
          id: 'mood',
          title: 'How does the talk stand?',
          teach: [
            'Rianne runs a workshop for fire engines. Last week she talked nineteen to the dozen. Today you get “Fine.” “Could be.” “Up to you.”\n\nThat is the mood: open, careful or heated. The M of MORE PIES. Compare her with how she usually is, not with a list from a book. Arms crossed? Perhaps she is cold.\n\nIf you notice a difference, mention it lightly: “You’re shorter than last week. Is something up, or are you in a hurry?”',
          ],
          why: [
            'You sometimes hear that 93 percent of a message is body language and tone, and that is not true. The researcher, Albert Mehrabian, writes that his numbers hold just for talk about feelings or attitudes. So her words simply count.',
          ],
          ask: ['r0'],
        },
        {
          id: 'choose',
          title: 'Three things to answer',
          teach: [
            'Rianne says something about your proposal. What do you answer?\n\nShe wants to know something and asks calmly: give her the answer. Not every question hides a drama.\nIt is getting to her: she talks louder, or says it for the third time. Give back the feeling first.\nYou gave a good answer, and there is a new objection. And another. Then there is often a worry underneath: something she can lose, and has not mentioned yet.',
          ],
          why: [
            'From practice: whoever has an answer to every objection wins three times and still gets no yes. Whoever looks for a worry behind every question is tiring. So first see which of the three it is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'under',
          title: 'Ask about it, don’t guess',
          teach: [
            '“You’re afraid your mechanics will be judged.” Perhaps it’s true. But you are telling Rianne what she thinks.\n\nBetter to ask one layer deeper. MORE PIES calls that inquiry: “Suppose the board is up. What must not happen then?” If you have a hunch, put it on the table as a question: “Does it play a part that everyone sees the delays?”\n\nAnd then silence. What comes, you give back. You talk about your board after that.',
          ],
          why: [
            'In 25 experiments, people did not get better at guessing by putting themselves in the other’s place. What did help, in the last one, with couples: asking the other person (Eyal and colleagues, 2018).',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'leave',
          title: 'When you leave it alone',
          teach: [
            'Don’t ask on when:\n1. others are there who don’t need to hear it. “Shall the two of us come back to this later?”\n2. it is about home or health. Ask how she is, and she decides how much she tells.\n3. she says no. “I don’t want to talk about that” is an answer.\n4. you have to leave soon. Open something up, and you must be able to stay.\n\nSometimes no time just means no time. “When the client resists your advice”, under Projects, has more forms.',
          ],
          why: [
            'You tell a worry to someone who handles it well. Drag it out of her with her mechanics standing there, and next time you won’t hear one.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. The director wants to walk through the workshop every Thursday. Rianne: “Thursday? Everything is upside down here then.” You suggest Friday.\n\n“Friday is no good either. That’s when they collect the engines.” Monday then? “He always walks through so fast anyway.”\n\nTwo mechanics are rolling up a hose next to you. Very slowly.',
            ask: 'What do you make of this? What do you say now, and what later?',
            reveal: 'Three days, three objections: the day is not the point. And those mechanics are listening in.\n\nNow: “Let’s leave the day open for a bit. Coming along for coffee?”\n\nLater: “Suppose he’s walking around here. What must not happen then?” Rianne stirs for a long time. “That he asks a mechanic something I should have known.”\n\n“You don’t want to hear it from him.” She nods. That is something you can work with: he asks her his questions first.\n\nWhat you didn’t do: say that she is afraid of him.',
          },
          ask: ['r4', 'c0'],
        },
        {
          id: 'reply',
          title: 'Rianne, three times',
          teach: [
            'You put a proposal to Rianne. The facts stay on screen.\n\nShe says three things, and they don’t all ask the same of you. Play each line, wait a moment and choose: give an answer, give back what you hear, or ask one layer deeper.\n\nIf you hear something that is not yours to decide, promise nothing. Giving it back is always possible.',
          ],
          why: [
            'The third line is the reason you did not want to win the first two.',
          ],
          voice: {
            kind: 'reply',
            text: 'Your proposal: mechanics write on one list what they did to an engine. Takes two minutes per engine. The list hangs in Rianne’s workshop.',
            lines: [
              'Another list? How much time does that take, per engine?',
              'Yes, that’s how it always starts. Two minutes here, two minutes there. We already got three new forms last month. Three!',
              'Yes. And do you know what else it is? If something is wrong with an engine later, there’s a list hanging there. With my mechanic’s name on it.',
            ],
            earFirst: true,
            after: 'One: a plain question, with a plain answer. Two: the feeling that something is always being added. Three: the worry that her mechanic gets the blame later, because his name is on the list.',
            seconds: 75,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'noFix', 'twoCounts'],
            compare: 'none',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What you may hear when you asked well: “Well, if you put it like that…”',
      recall: [
        {
          q: 'A mechanic always jokes about everything. Today all he says is “okay” and “good”. His arms are crossed, as they are every day. What do you notice, and what do you do with it?',
          hint: 'What is different today from yesterday?',
          options: [
            'His arms: he is shutting himself off from you, so you keep it short today',
            'His “okay”: he agrees with you, so you can carry on with the plan',
            'His short sentences: he is angry about your plan, so you say sorry',
            'That the jokes are gone: you say you notice it and ask if something is up',
          ],
          answer: 'That the jokes are gone: you say you notice it and ask if something is up',
          why: 'His arms are always like that, so there is nothing to read there. The jokes are different. What it means, you do not know yet: angry with you is just one of the possibilities. That is why you ask.',
        },
        {
          q: 'You tell a team leader about your plan for a shared schedule. He takes a pen and asks: “Who is going to keep it up to date?” The planner will do that, every Friday. What do you say?',
          hint: 'What do you hear here, apart from a question?',
          options: [
            '“The planner. He goes through it every Friday.”',
            '“Are you afraid that it will end up with you?”',
            '“Good question. What worries you about a schedule?”',
            '“I’ll come to that. First more on the schedule itself.”',
          ],
          answer: '“The planner. He goes through it every Friday.”',
          why: 'He wants to know something and takes a pen for it: give him the answer. Asking about his worry sounds interested, but it turns an ordinary question into an investigation. If a new objection follows each answer, there probably is something underneath, and you can still ask.',
        },
        {
          q: 'A team leader thinks your trial is a good idea. Yet he puts off the start for the third time: first a holiday, then an audit, now moving a cupboard. It is just the two of you. Which sentence gets you furthest?',
          hint: 'Is the date his problem?',
          options: [
            '“Which week does suit you, then? Let’s fix it here and now.”',
            '“I think you don’t quite dare to do it yet. That’s really no problem.”',
            '“Suppose we start on Monday. What could go wrong for you then?”',
            '“That cupboard takes an hour. We don’t have to wait for that.”',
          ],
          answer: '“Suppose we start on Monday. What could go wrong for you then?”',
          why: 'Three reasons in three weeks: the date is probably not the point. Fixing a week sounds decisive, and in a week you hear reason four. “You don’t dare” may be true, but then he will explain that he certainly does.',
        },
        {
          q: 'In a warehouse every part gets a fixed place with a label. The boss: “My people can find everything blindfolded.” You say that soon a stand-in can find it too. He goes quiet and then says: “Well. Twenty years.” Which explanation fits best with what you saw?',
          kind: 'best',
          hint: 'At which word of yours did he go quiet?',
          options: [
            'That the labels will come off and nobody keeps them up to date',
            'That what they learned in twenty years will no longer count',
            'That the work will take longer, because everyone has to get used to it',
            'That after twenty years he would rather work somewhere else',
          ],
          answer: 'That what they learned in twenty years will no longer count',
          close: 'That the work will take longer, because everyone has to get used to it',
          why: 'First the stand-in, then the silence, then “twenty years”. Getting used to it is a real worry with labels, but then he would not have gone quiet at that stand-in. It is still a hunch. So ask: “Does it play a part that soon everyone can do it?”',
        },
        {
          q: 'A meeting with six people. You ask a colleague about her part of the plan. “I’ve got other things on my mind at home right now.” She looks at her hands. Her part can wait until tomorrow. You don’t want to embarrass her. What do you say?',
          hint: 'Who is sitting at the table?',
          options: [
            '“That sounds tough. Do you want to tell us what’s going on at home?”',
            '“How annoying. Do you perhaps have a first idea for us already?”',
            '“Everybody has something now and then. Do take a moment.”',
            '“Then we’ll leave yours for now. I’ll drop by your desk in a while.”',
          ],
          answer: '“Then we’ll leave yours for now. I’ll drop by your desk in a while.”',
          why: 'She can carry on without explaining anything, and later she chooses what she tells. “Do you want to tell us what’s going on?” is kindly meant, but now five others are waiting for the answer. Then it is quite hard to say no.',
        },
        {
          q: 'You suggest that mechanics write their mistakes on a list, to learn from them. One mechanic says: “Then soon everyone will know it was me.” Who may read the list is not up to you. Which sentences take his worry seriously and stay honest? Select all that apply.',
          kind: 'all',
          hint: 'First cross out what you cannot live up to.',
          options: [
            '“You don’t want it to be used against you later.”',
            '“Nothing will be done with it. I promise you that.”',
            '“Who do you think should not read it?”',
            '“What happened the last time someone wrote something down?”',
            '“Mistakes do get made now and then, don’t they?”',
          ],
          answers: [
            '“You don’t want it to be used against you later.”',
            '“Who do you think should not read it?”',
            '“What happened the last time someone wrote something down?”',
          ],
          why: 'You show that you understand his worry, or you ask where it comes from. Promising that nothing will be done with it sounds nicest, but that is not up to you. “Mistakes do get made now and then” is true, but it doesn’t take his worry away.',
        },
      ],
      practice: [
        {
          q: 'Four things you can hear in one day. What do you do first? Match them.',
          kind: 'match',
          hint: 'Does he want to know something, is it getting to him, is there something underneath, or is this not the moment?',
          pairs: [
            ['“Does this go for the spare engines too?”', 'Give the answer to the question'],
            ['“Yet another plan. Give it a rest!”', 'Give back what it does to him'],
            ['“Right, that’s solved. But then the lighting…” It is his fourth objection', 'Ask what must not go wrong for him'],
            ['“I’m not discussing that with everybody here”', 'Name another moment'],
          ],
          why: 'First see what it is, and then answer. Most misunderstandings here are the wrong way round: an explanation for someone who is angry, and a deep talk for someone who just wanted to know about spare engines.',
        },
        {
          q: 'It is 28 degrees, and your friend won’t come to the beach. First it was too far, but you are driving. Then he had no towel, but you have two. “And where do we park?” You want to know what is really behind it. What do you say?',
          hint: 'How many more towels do you have to buy?',
          options: [
            '“I know a street there with plenty of space.”',
            '“Just admit that you don’t feel like going.”',
            '“Then we take the train, it stops close by.”',
            '“Suppose we’re lying there. What would spoil it?”',
          ],
          answer: '“Suppose we’re lying there. What would spoil it?”',
          lintOk: 'a light case outside work; the train answers his next objection',
          why: 'He keeps coming up with a new objection, so you haven’t heard the real one yet. If you imagine the practical things away, he has to say what is left. Perhaps he burns within ten minutes. Perhaps his ex is lying there. With the train you solve objection three and get objection four.',
        },
      ],
      situation: {
        scene: 'The workshop, after closing time. You and Rianne are alone at the coffee machine. You wanted her best mechanic to spend a morning looking around at another branch. First he had been ill, then there was too much work. Now she says: “And he doesn’t like driving.” She laughs a little at it herself.',
        ask: 'What do you say to her?',
        model: '“I can pick him up, but I don’t think it’s about the driving. Suppose he goes that morning. What must not happen then, for you?”',
        rubric: [
          'You don’t get stuck on the driving',
          'You ask what she can lose, with one question',
          'You don’t tell her what she thinks or feels',
        ],
      },
      sayIt: 'Who kept coming up with objections lately? Say aloud the question you could have asked, and begin with “Suppose…”',
      terms: [
        { term: 'mood', def: 'How a talk stands: open, careful or heated. You notice it from what is different from normal.' },
        { term: 'worry underneath', def: 'What someone can lose and does not mention yet, while he does give objections.' },
      ],
    },
    {
      id: 'speak.talk.room',
      gist: 'Notice who stays silent and what nobody mentions, and invite someone in a way that lets him say no as well.',
      title: 'Listening to a whole group',
      pre: [
        {
          q: 'At the end of a meeting the team leader asks: “Everyone agreed?” Five people nod. The sixth, who has to work with it the most, says nothing. What do you know now?',
          hint: 'What did you see, and what are you filling in?',
          options: [
            'That he agrees, because otherwise he would have said something',
            'That he is against it, but does not dare to say it aloud',
            'That he kept quiet, and that you don’t know why yet',
            'That five out of six agree, so that the plan can go ahead',
          ],
          answer: 'That he kept quiet, and that you don’t know why yet',
          why: 'Silence can be yes, no, or “I was miles away”. Five nods say nothing about the sixth person, and he is the one who has to work with it. So ask him, preferably calmly and just the two of you.',
        },
      ],
      parts: [
        {
          id: 'who',
          title: 'Who don’t you hear?',
          teach: [
            'The daily start in a warehouse full of toys. Team leader Loes asks whether the new walking route is good. Four people nod. Omar looks at his shoes.\n\nOmar is a silent voice here. Perhaps he agrees. Perhaps he is tired, nobody ever asks him anything, or it ended badly the last time he said something.\n\nSo watch two things: who has said nothing yet, and who normally does talk?',
          ],
          why: [
            'A group counts nods. But sometimes the one person who is silent is also the one who has already walked the new route, with a pallet in front of his nose.',
          ],
          ask: ['r0'],
        },
        {
          id: 'unsaid',
          title: 'What does nobody mention?',
          teach: [
            'For twenty minutes it is about the route. That half the crew will be new temps tomorrow, nobody says.\n\nSay what you see, without judgement and without a name: “We talked about the route. I haven’t heard anything about the temps yet.” Then wait.\n\nOne time you don’t: when it is about someone who is there and is the boss here. If the route was Loes’s own idea, tell her alone first.',
          ],
          why: [
            'With “why does nobody say anything about…?” the whole group is at fault. With “I haven’t heard anything about…” someone can simply pick it up. And a leader who is surprised in her own meeting starts to defend herself.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'invite',
          title: 'An invitation with a way out',
          teach: [
            '“Omar, you’re not saying anything. What do you think?” Five heads turn. Omar thinks it’s fine, he says.\n\nDo it like this: say why you ask him, ask something small, and give him a way out. “Omar, you walked the route yesterday. Is there anything we should know? Later over coffee is fine too.”\n\nIf he says no, it is no. Drop by later. If he tells you something there, first ask: “May I pass that on, without your name?”',
          ],
          why: [
            'The reason tells him that he knows something the others don’t. The way out means that he can choose. Without one it is a turn, and on your turn you say what is safe.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'bridge',
          title: 'One sentence about yourself',
          teach: [
            'Sometimes everyone is silent because nobody wants to go first. Then you can. That is the E of Experience: you give one sentence of your own experience, preferably one in which you don’t shine, and then a question.\n\n“In my first week I spent half a day filling the wrong aisle. Where does it go wrong here?”\n\nIn “Listening under pressure” you read why it stays at one sentence. In a group that counts double. And it must really have happened.',
          ],
          why: [
            'From practice: a small mistake of yours lowers the threshold. A whole story raises it again, because now everyone is listening to you, and that was not the idea.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. A week with new hand scanners. At the daily start everyone says: “Going fine.” This morning you saw three of them lying in a drawer, switched off.\n\nOmar takes a breath to say something. Loes claps her hands. “So everybody’s happy. Great!” Omar closes his mouth again.',
            ask: 'What do you say in the group? And what do you do afterwards, with Omar and with Loes?',
            reveal: 'In the group: “Can I add one thing? I heard that it’s fast. I haven’t heard yet when you’d rather put it down. Afterwards is fine too.” You say nothing about that drawer, because then it is about who.\n\nWith Omar: “You were about to say something.” “It doesn’t work with gloves on.” “May I tell Loes that, without your name?” He nods.\n\nWith Loes, alone: “When you said ‘great’, somebody was still taking a breath.” She may know that. She can use it tomorrow.',
          },
          ask: ['r4', 'c1'],
        },
        {
          id: 'reply',
          title: 'The dressing room',
          teach: [
            'Now you are the captain. No pep talk today.\n\nSay one sentence: what is hanging in the room, or something of your own. Then ask everyone one question, one they cannot answer with yes or no.\n\nAfter that, somebody speaks who rarely does. Wait a moment. Give back what he says, and put it to the group. Make sure it becomes everybody’s and not his.',
          ],
          why: [
            'Someone who finally says something watches what happens to it. The rest of the room watches with him.',
          ],
          voice: {
            kind: 'reply',
            text: 'Lost 3-4. The winner came in the last minute. Everyone is taking off their shoes in silence.',
            lines: [
              'Well. So that was that.',
              'I thought it was so quiet on the pitch, after the 3-3. Nobody was calling anything. But well, maybe that’s just me.',
            ],
            earFirst: true,
            after: 'First just a sigh. Then something nobody had mentioned yet: after the 3-3 nobody called anything any more. And with “maybe that’s just me” he kept it small, with himself.',
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['oneOpen', 'gaveBack', 'twoCounts'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you may hear afterwards, over coffee: “What I didn’t say just now…”',
      recall: [
        {
          q: 'Loes asks whether people like the new trolleys. Five say yes. A picker who normally talks first rolls his trolley back and forth a little and says nothing. You have ten minutes on the floor later. You want to know what he thinks of the trolley. What do you do?',
          hint: 'What is different about him from other days?',
          options: [
            'You tell Loes that he doesn’t think much of the new trolleys',
            'You leave it, because he talks enough and will say if there is something',
            'You drop by and ask him how that trolley runs when it is full',
            'You ask in the group who does have a complaint about it',
          ],
          answer: 'You drop by and ask him how that trolley runs when it is full',
          why: 'Precisely because he always talks, his silence stands out. What it is, you do not know yet, so there is nothing to tell Loes. And if you ask the group for a complaint, he has to be the one person who has one.',
        },
        {
          q: 'A project group talks for half an hour about new racks in the warehouse. Nobody says they will be put up in the busiest week before Christmas. The director who chose the week is there. The date can still move until next month. What is best?',
          hint: 'Who has to hear this, and who does not need to be there?',
          options: [
            'You say it now, so that everyone hears it at once',
            'You walk along with him afterwards and mention the week',
            'You put it in the minutes, so he sees the week himself',
            'You ask the group whether the date suits everyone',
          ],
          answer: 'You walk along with him afterwards and mention the week',
          why: 'There is time, so he can hear it calmly and put it right himself. Saying it now is right if the decision is taken today. Asking the group looks proper, but everyone knows who chose the week, so you mostly hear “sure”. In the minutes he reads past it.',
        },
        {
          q: 'A crew discusses why parcels leave too late. It keeps being about the lift. You saw that the four o’clock count costs an hour every day, and nobody mentions it. You want them to look at it together, without blaming anyone. What do you say?',
          hint: 'With which sentence can someone simply pick it up?',
          options: [
            '“Why is it that nobody here brings up that four o’clock count?”',
            '“The lift is not the problem. The problem is the four o’clock count.”',
            '“I get the feeling there’s something you don’t dare to say. Am I right?”',
            '“I heard a lot about the lift, and nothing yet about the four o’clock count.”',
          ],
          answer: '“I heard a lot about the lift, and nothing yet about the four o’clock count.”',
          why: 'You say what you heard, and the count is on the table. “Why is it that nobody” turns it into a reproach. That the lift is not the problem, you do not know yet. Perhaps both cost time, and the crew knows that.',
        },
        {
          q: 'The group is together and talks about a trial in aisle 7. One picker walked it. He rarely speaks and goes red when everyone looks. You want to know what he saw. What is the best question?',
          kind: 'best',
          hint: 'Does he know why you ask him, and can he still get out of it?',
          options: [
            '“You walked aisle 7. Want to tell us something, now or later with me?”',
            '“Let’s go round the group. Everybody names one thing about the trial.”',
            '“You know the most about this, so you go ahead and tell us how it went.”',
            '“I’m still missing you in this talk. What do you actually think of it?”',
          ],
          answer: '“You walked aisle 7. Want to tell us something, now or later with me?”',
          close: '“Let’s go round the group. Everybody names one thing about the trial.”',
          why: 'He hears why you ask him, and he can choose when. Going round is a good idea when nobody talks, because then no one stands out. But the others did not walk the trial, and he sees his turn coming. “You go ahead” leaves him no choice.',
        },
        {
          q: 'You ask a crew what went wrong at the packing table. Everyone looks at everyone. You want to break the ice with something of your own. What do you say?',
          hint: 'Who is it about when you have finished talking?',
          options: [
            '“I’m not judging. Everybody makes mistakes, so just say it.”',
            '“I once spent an afternoon taping up the wrong boxes. And here?”',
            '“I’ve seen this at another warehouse too. There it was the tape.”',
            '“I know how hard it is to be the first to talk. Who dares to?”',
          ],
          answer: '“I once spent an afternoon taping up the wrong boxes. And here?”',
          why: 'You have already put the first mistake on the table, and the question is back with them. “Everybody makes mistakes” is true, but nobody sees one of yours. With the tape you give the answer yourself. And “who dares to?” turns talking into a heroic deed.',
        },
        {
          q: 'In a meeting with the whole crew a temp says: “I often don’t know where to start. But that’s probably just me.” You want the others to talk too, so that they don’t all look at him. What do you say?',
          hint: 'What do the others look at after your sentence: at him, or at the work?',
          options: [
            '“It really isn’t you, you know. You’re doing a great job here.”',
            '“Good that you say so. What sort of thing do you get stuck on?”',
            '“You often don’t know where to start. Who else had that at first?”',
            '“Loes, could you show him how it’s done, after the daily start?”',
          ],
          answer: '“You often don’t know where to start. Who else had that at first?”',
          why: 'Now he hears that it happened to others too, and the crew looks at the work instead of at him. Asking what he gets stuck on is good, but do that later, just the two of you. If Loes has to help him separately, it really does seem to be just him.',
        },
      ],
      practice: [
        {
          q: 'You want to invite someone to say something, and give him the room not to. Which sentences have a way out? Choose all correct answers.',
          kind: 'all',
          hint: 'Suppose he does not want to. What can he do then, without it being noticed?',
          options: [
            '“You can put it on a note too, then I’ll take it with me.”',
            '“Go on, just say it, we’re among ourselves here.”',
            '“You were there, so you’re the one we’d like to hear.”',
            '“If anyone has something: I’m at the coffee machine till half past nine.”',
          ],
          answers: [
            '“You can put it on a note too, then I’ll take it with me.”',
            '“If anyone has something: I’m at the coffee machine till half past nine.”',
          ],
          why: 'Someone can let a note or the coffee pass, and nobody notices. “Go on, just say it” sounds warm, but whoever stays silent now is really saying that he is not at ease. That is saying something too.',
        },
        {
          q: 'Christmas Eve. Everyone praises Dad’s soup, made from Grandma’s recipe. Grandma alone says nothing, and you want to know why. Put what happens next in the right order.',
          kind: 'order',
          hint: 'What do you need from Grandma before Dad may hear anything?',
          items: [
            '“Grandma, it’s your recipe. Is there anything we should know? Later is fine too.”',
            '“It’s nothing, love. You enjoy your soup.”',
            'Later, in the kitchen, she whispers: “There’s no mace in it.”',
            '“May I tell Dad that?”',
            'Dad gets a jar of mace, and doesn’t ask who it’s from',
          ],
          why: 'First an invitation with a way out, and Grandma takes the way out. In the kitchen it comes after all. Then you ask whether you may pass it on, and after that it goes to Dad. Next year the soup is everybody’s.',
        },
      ],
      situation: {
        scene: 'Daily start in the warehouse. From now on Loes wants to do the breaks in two groups. “Good plan, right?” Everyone mumbles yes. The two people from the returns table look at each other and say nothing. At that table they always work together. The plan comes from someone at the office, not from Loes.',
        ask: 'What do you say in the group?',
        model: '“I haven’t heard anything yet about the returns table, where there are two of you. Is there anything we should know? Later is fine too, I’m heading that way in a minute.”',
        rubric: [
          'You mention what is missing, without a reproach',
          'The two of them can choose whether to say something now',
          'You don’t fill in their objection for them',
        ],
      },
      sayIt: 'In your next meeting, watch one thing: who says nothing? Say aloud right now how you would invite him, with a reason and a way out.',
      terms: [
        { term: 'silent voice', def: 'Someone in a group who says nothing, while you don’t know why.' },
        { term: 'way out', def: 'The room to say no or to tell it later, without anyone noticing.' },
      ],
    },
  ],
};
