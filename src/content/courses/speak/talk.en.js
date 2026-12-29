// speak.talk, written by scripts/speakwire.mjs from docs/superpowers/content/drafts/speak.talk/: change it there and run the script.
export default {
 "lessons": [
  {
   "id": "speak.talk.summary",
   "gist": "Let the other person finish, give back in one sentence what he said, and ask whether you got it right.",
   "title": "Silence first, then sum up",
   "pre": [
    {
     "q": "A colleague tells you in two sentences about an order that went wrong, and then goes quiet. You already have an idea, but you don’t know whether it fits. First you want to hear what matters to him in this. What do you do?",
     "hint": "How much of his story have you heard so far?",
     "options": [
      "You give him your idea, so he is rid of it at once",
      "You tell him the same thing happened to you last week",
      "You ask at what moment the order actually came in",
      "You wait a few counts, there may be something more to come"
     ],
     "answer": "You wait a few counts, there may be something more to come",
     "why": "Two sentences are often just the beginning. If you wait a moment, he will often go on by himself, and you hear what is bothering him. If you ask at once when the order came in, you choose what the talk is about. Your idea can still come after that."
    }
   ],
   "parts": [
    {
     "id": "wait",
     "title": "Wait for the second half",
     "teach": [
      "Freek, a joiner at a yacht yard, comes and stands next to you. “That hatch doesn’t fit again.” He stops. You think: measure it again.\n\nDon’t say it yet. Look at him and count to two. “It’s the third one. And I trim them myself, in my break.” That is a different story from a crooked hatch.\n\nSilence is the S in MORE PIES. All the letters are in “Listening under pressure”, under Projects."
     ],
     "why": [
      "In “Silence as an instrument” you went quiet after your own point. Here you make room for his. Answer the first sentence too soon, and you may fix a hatch when the story was about a break."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "back",
     "title": "His story in one sentence",
     "teach": [
      "Now it’s your turn. Say in your own words what you heard: “That’s three hatches that don’t fit, and you put them right in your break. Is that it?”\n\nThat is summing up: one sentence, with his point in it. The size of the hatch can go.\n\nMORE PIES calls it paraphrasing. Dutch trainers also say LSD: luisteren, samenvatten, doorvragen. Listen, sum up, ask on. You do the first two here."
     ],
     "why": [
      "In five studies, speakers were poor at telling whether the other person really listened, and they too often thought so (Collins and colleagues, 2023). So a nod tells Freek little. Your sentence tells him what arrived."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "wrong",
     "model": {
      "id": "speak.talk.summary.wrong",
      "after": 0
     },
     "title": "You may get it wrong",
     "teach": [
      "“No, I don’t mind the trimming. But nobody tells me why they don’t fit.”\n\nYou were off, and now you know. Give this back too: “Ah, you want to know what’s causing it.” No need to say sorry.\n\nThis is where it goes wrong more often:\n1. You say something he didn’t say. “So the drawing is no good.” That is your conclusion.\n2. You repeat everything word for word, like a parrot.\n3. You ask “is that it?” and go on talking yourself."
     ],
     "why": [
      "He can correct a summary that is wrong. After a nod that is wrong he walks off, and nobody knows you misunderstood him."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Wilma does the purchasing at the yard. “The sailcloth is coming three weeks late.”\n\nYour first idea: “Can’t you call another sailmaker?”\n\nWhat you do: you wait. Wilma fiddles with her phone. “And I have to tell the customer. Again.”\n\nNow you sum up: “The cloth is late, and you’re bringing bad news for the second time. Is that it?”\n\n“The third time,” says Wilma. “Can I practise that talk on you for a minute?”\n\nShe had already called another sailmaker that morning, it turns out."
     },
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Hear it once",
     "teach": [
      "Now a round of Listen and respond. You hear a few sentences and then a question. The text stays hidden, so feel free to look away from your screen.\n\nAnswer the question first. Then sum up in one sentence what you heard, as if the speaker were sitting opposite you. End with “Is that it?”"
     ],
     "why": [
      "You get the sentences once, just like at the coffee machine. If you missed a bit, simply say so: “I missed the last part. What did you say?” That beats a summary you made up on the spot."
     ],
     "drill": {
      "id": "listen",
      "promptId": "listen:l03"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Freek has something to tell you",
     "teach": [
      "Tap “Hear it” and look away, so that you have to listen instead of read. Wait two counts. Then give back in one sentence what Freek said, and ask whether you got it right. No solution, no story of your own.\n\nAfter that he says something else. Give that back too, in a new sentence."
     ],
     "why": [
      "The second time is the hardest. You just had a nice sentence, and now you have to listen all over again."
     ],
     "voice": {
      "kind": "reply",
      "lines": [
       "I stood outside the glue room for an hour. Door locked, and the key was at somebody’s house.",
       "Yes, something like that. Though I don’t care much about the hour. But the glue was already mixed, and it went straight in the bin."
      ],
      "earFirst": true,
      "after": "First an hour in front of a locked door, with the key at somebody’s house. Then his real point: not the hour, but the glue that was already mixed and had to go.",
      "seconds": 45,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "twoCounts"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "What you may hear after a good summary: “Yes. And do you know what else?”",
   "recall": [
    {
     "q": "Wilma from the boatyard comes in. “The varnish has been rejected.” She leafs through her papers, looking for something she wants to show you. You want to know her whole story first. What do you do now?",
     "hint": "Look at what she is doing with those papers.",
     "options": [
      "You tell her who deals with varnish, so she can call them",
      "You ask how many boats have been done with that varnish",
      "You look at her and wait until she has found what it is",
      "You sum up: “The varnish has been rejected. Is that right?”"
     ],
     "answer": "You look at her and wait until she has found what it is",
     "why": "She is still looking for something, so her story isn’t finished. If you talk now, you may never hear what she wanted to show you. Asking how many boats and summing up are good for later. With a name to call, you solve something you only half know."
    },
    {
     "q": "A sailmaker tells you: “I get the sizes by mail, by app and on a scrap of paper. Yesterday I cut a sail to the old size.” Which summary gives back what he said?",
     "hint": "Put each sentence next to his words. Is something missing, or is there something extra?",
     "options": [
      "“The sizes reach you in three ways, and now a sail went wrong. Is that it?”",
      "“You would like to find the sizes in one fixed place from now on. Is that it?”",
      "“Yesterday a sail was cut to a size that was no longer right. Is that it?”",
      "“They send you sizes without checking if they are the right ones. Is that it?”"
     ],
     "answer": "“The sizes reach you in three ways, and now a sail went wrong. Is that it?”",
     "why": "The three ways and the sail belong together: that is his point. “In one fixed place” is a good idea, but it is your idea. With just the wrong sail, you lose how it came to that."
    },
    {
     "q": "A painter says: “The new brushes are fine. But after a day they lose hairs, and then I pick those out of the varnish.” Which summaries say something he did not say? Select all that apply.",
     "kind": "all",
     "hint": "For each sentence, look for the painter’s words it rests on.",
     "options": [
      "“After a day you’re picking hairs out of the varnish.”",
      "“You want the old brushes back.”",
      "“The brushes work well, but no longer than a day.”",
      "“The buyer went for the price.”",
      "“You’re short of time for the varnishing.”"
     ],
     "answers": [
      "“You want the old brushes back.”",
      "“The buyer went for the price.”",
      "“You’re short of time for the varnishing.”"
     ],
     "why": "These three may well be true, but you added them yourself. Perhaps he does not want the old brushes at all, and finds the picking restful. If you want to know, ask him."
    },
    {
     "q": "You sum up: “You think the meeting is too long. Is that it?” Freek shakes his head. “The time is fine. I just never hear what happens with it.” He didn’t say how he would like it. What do you say?",
     "hint": "He has just told you something new. What do you do with a piece like that?",
     "options": [
      "“Sorry, I got that wrong. Tell me again right from the start.”",
      "“So enough gets discussed, and after that you hear nothing more.”",
      "“Good point. I could send round a short report after the meeting.”",
      "“Still, others tell me that it could do with being a bit shorter.”"
     ],
     "answer": "“So enough gets discussed, and after that you hear nothing more.”",
     "why": "He corrected you, and you show that it has now arrived. A report may be a fine solution, but you do not know yet whether he wants paper or an answer. No need to start again: you have just heard the main thing."
    },
    {
     "q": "A colleague tells you about a customer. Halfway through you were thinking about your own schedule, so you did not hear the last part. He looks at you. You want to be able to help him with that customer later. What do you say?",
     "hint": "Which sentence can you say without guessing or pretending?",
     "options": [
      "“I know the feeling. And how did it go on after that?”",
      "“You’ve got a tricky customer, it seems. Is that it?”",
      "“What a story. I’ll need to think that over for a bit.”",
      "“I lost you for the last part. What did the customer do?”"
     ],
     "answer": "“I lost you for the last part. What did the customer do?”",
     "why": "It costs you one honest sentence, and you get the part you missed. A lucky-guess summary looks like listening. But if he says “sure”, you still do not know what happened."
    },
    {
     "q": "Freek talks for five minutes about one customer: first he wanted oak, then teak, now oak again. “And it still has to be done by Friday.” You want to show that you have understood his whole problem. What is the best summary?",
     "kind": "best",
     "hint": "Which sentence would Freek put on a note himself?",
     "options": [
      "“The wood changed twice, but it still has to be done by Friday. Is that it?”",
      "“The customer chose oak, then teak and now oak again. Is that it?”",
      "“You have a customer who does not know what he wants. Is that it?”",
      "“You think that you are not going to make it by Friday. Is that it?”"
     ],
     "answer": "“The wood changed twice, but it still has to be done by Friday. Is that it?”",
     "close": "“The customer chose oak, then teak and now oak again. Is that it?”",
     "why": "His problem is that the wood changes and the date doesn’t, and this sentence names both. Listing the kinds of wood is handy if you want to check the order, but then the Friday is missing. He didn’t say he won’t make it, or that the customer has no idea."
    }
   ],
   "practice": [
    {
     "q": "The baker grumbles: “That till again.” Put the conversation that follows in the right order.",
     "kind": "order",
     "hint": "Where do you hear a correction, and what must come before it?",
     "items": [
      "You listen until he has finished grumbling",
      "“Your till is broken, and now you do all the sums in your head. Is that it?”",
      "“It still does the sums. It’s just the receipt that won’t come out.”",
      "“Ah, so anyone who wants a receipt gets it from you in pen.”"
     ],
     "why": "Listen first, then sum up. You were half wrong, the baker corrects you, and you give back the new piece. That is how you find out about the pen. And about a croissant, if you are lucky."
    }
   ],
   "situation": {
    "scene": "The yacht yard, five o’clock. Wilma leans against your table. “The mast is still in Harlingen. The lorry is too short.” She looks outside, where the boat is. Then she says: “And tomorrow the customer is coming to look.”",
    "ask": "What do you do after her first two sentences? And what do you say after the last one?",
    "model": "After her first two sentences I wait, because she is looking at the boat and has not finished. Then: “The mast can’t get here in time, and tomorrow the customer is looking at a boat without one. Is that it?”",
    "rubric": [
     "You waited instead of starting on the lorry",
     "The mast and the customer are both in your sentence",
     "Your solution and your judgement are not in it"
    ]
   },
   "sayIt": "Put on a podcast or an interview and listen for one minute. Pause it and say in one sentence what the speaker meant. Play the minute again: were you right?",
   "terms": [
    {
     "term": "summing up",
     "def": "Giving back in one sentence, in your own words, what the other person said, and asking whether you got it right."
    },
    {
     "term": "LSD",
     "def": "Luisteren, samenvatten, doorvragen: listen, sum up, ask on. A memory aid from Dutch training courses."
    }
   ]
  },
  {
   "id": "speak.talk.feeling",
   "gist": "Hear what it does to someone as well, and say so in a few words that he can correct.",
   "title": "Giving back the feeling",
   "pre": [
    {
     "q": "An operator says: “There. Finally that wretched thing works again.” You heard good news. What else did you hear?",
     "hint": "Take the news out of his sentence. Which words are left?",
     "options": [
      "That he wants a different thing",
      "That it cost him a lot of trouble",
      "That he can’t say what was broken",
      "That he blames you for that thing"
     ],
     "answer": "That it cost him a lot of trouble",
     "why": "You don’t say “finally” and “wretched” about something that went smoothly. Whether he wants another machine or blames you, you don’t know: he said nothing about that."
    }
   ],
   "parts": [
    {
     "id": "two",
     "model": {
      "id": "speak.talk.feeling.two",
      "after": 0
     },
     "title": "Two messages in one sentence",
     "teach": [
      "Gerrit, an operator in a crisps factory, says: “The slicer has been fixed.” Or he says: “Well, that miserable slicer has finally been fixed.”\n\nThe news is the same. Yet the second sentence tells you more. A message often has two halves, content and feeling: what happened, and what it does to him.\n\nIf all you say is “Good, then we can carry on”, you leave the half lying there that he just took trouble over."
     ],
     "why": [
      "The idea comes from Carl Rogers and Richard Farson, in their text “Active Listening” from 1957. Theirs was a lathe, and “Glad to have it over with, huh?” was what the boss could say."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "name",
     "title": "Say what you hear",
     "teach": [
      "When you sum up, you give back the content. Now you do the other half: “You sound completely done with it.” “That was a long night, by the sound of it.”\n\nGiving back the feeling takes a few words, and then you are quiet. MORE PIES calls it reflecting.\n\nSay it as something you hear. “You sound…” is something he can correct. “You are angry” is something he can just admit or deny, and denying is easier."
     ],
     "why": [
      "In an experiment with 115 students, people felt better understood after active listening than after advice (Weger and colleagues, 2014), though they were no more satisfied with the talk. So advice is fine, but preferably not first."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "size",
     "title": "Don’t make it smaller",
     "teach": [
      "“Three times I reported it. Three times!” Gerrit slams his hand on the belt. You say: “A bit annoying, isn’t it?”\n\nNow he hears that you don’t get it at all. Pick a word as big as what you hear: “You’re fed up with it.”\n\nYou can overdo it too. Someone who says “I’m a bit gutted” is not waiting for “how awful for you”. If you’re in doubt, at least don’t pick the cheeriest word."
     ],
     "why": [
      "In six studies, people who named a feeling won more trust than people who didn’t. When someone took a bad feeling for a good one, that advantage was gone (Yu and colleagues, 2021). Most of it was videos with actors."
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "sense",
     "title": "Makes sense, from where he stands",
     "teach": [
      "After that there is often room for one more sentence: why it gets to him. “Makes sense, you’re the one standing next to it every night.” That is empathy: you show that you can see it from where he stands.\n\nAgreeing is something else. You may think the machine is fine and still understand his irritation.\n\nLeave out for now: “I know exactly how you feel”, because you don’t. And your solution. That can come once he asks for it, or when he has finished."
     ],
     "why": [
      "From practice: a solution is kindly meant, but it also says the talk is over. Someone still in the middle of his story will then explain to you why it won’t work."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. You walk into the crisps factory with your folder. Gerrit looks at it. “Another project. In a year you’ll be gone, and everything here will be where it was.”\n\nYour first idea: “This time it really will be different.”\n\nWhat you say: “You’ve seen this come and go before, and you’re done with it.”\n\n“Four times. The last one had a folder like that too.”\n\n“Makes sense that you’re not cheering. You’re staying here, I’m not.”\n\nGerrit takes a bag of crisps off the belt and holds it out to you. “Go on then, ask.”"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "After the night shift",
     "teach": [
      "Seven in the morning. Gerrit is coming off the night shift and you run into him. Tap “Hear it”, look away and listen.\n\nSay in one or two sentences what it does to him. Perhaps why you understand that. Then be quiet. He goes on talking. Listen whether your word fitted, and give back what you hear now."
     ],
     "why": [
      "You will feel like helping, or like explaining why somebody asked something. Notice that, and let it be for a moment."
     ],
     "voice": {
      "kind": "reply",
      "lines": [
       "Two people off sick, the oven down, and me on my own. And what do they ask this morning? Why the numbers are so low.",
       "Yes, well. The work, I can manage that. But there was nobody who asked how it went. Just about that number."
      ],
      "earFirst": true,
      "after": "First: two people off sick, the oven down, everything done alone, and then a question about the numbers. Then what it did to him: the work was fine, but nobody asked how it went.",
      "seconds": 45,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "noFix"
      ],
      "compare": "none"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "What you may hear when your word fits: nothing. And then, after a count: “Yes. That’s just it.”",
   "recall": [
    {
     "q": "Four colleagues say something about their work. What do you hear with it? Match them.",
     "kind": "match",
     "hint": "Read them aloud, in the tone that goes with them.",
     "pairs": [
      [
       "“Phew. The oven is working again.”",
       "Relief"
      ],
      [
       "“Fine by me. You lot sort it out.”",
       "He is dropping out"
      ],
      [
       "“Who on earth came up with this?”",
       "Irritation"
      ],
      [
       "“Tomorrow I run the line alone for the first time.”",
       "Nerves"
      ]
     ],
     "why": "“Fine by me” is the sneaky one: the content is yes, and the rest of the sentence walks out of the door. You never know for certain. That is why you will say what you hear, and not what he feels."
    },
    {
     "q": "A packer says: “Four times I’ve set up that machine now. Four times. And still every bag tears.” You want to give back what it does to him. Which sentence does that?",
     "hint": "What is each sentence about: the bags, you, or him?",
     "options": [
      "“So you set it up four times, and the bags are still tearing.”",
      "“How annoying. Have you checked the temperature of the seal?”",
      "“You sound as if you’d love to throw that thing out of the window.”",
      "“I had that once, with a printer. A machine like that drives you mad.”"
     ],
     "answer": "“You sound as if you’d love to throw that thing out of the window.”",
     "why": "This one is about him, and about as big as what he said. “So you set it up four times” sums up neatly, but that is the content. With the printer it is suddenly about you, however well you mean it."
    },
    {
     "q": "A colleague says: “The board chose the other plan. These things happen.” She folds her drawing up very small. You think she is gutted, but you are not sure. What do you say?",
     "hint": "Suppose you are wrong. With which sentence can she easily say so?",
     "options": [
      "“Good that you’re so level-headed about it. Not everyone can do that.”",
      "“You’re disappointed. I can see it from how you fold that drawing.”",
      "“Next time they’ll surely pick your plan, because it was really good.”",
      "“That sounds as if you’d really hoped for it. Or is it not so bad?”"
     ],
     "answer": "“That sounds as if you’d really hoped for it. Or is it not so bad?”",
     "why": "She can now say yes, or “no, I saw it coming”. “You’re disappointed” may be spot on, but you tell her what she feels and how you caught her. With “level-headed” you believe her words and miss the drawing."
    },
    {
     "q": "A colleague spent three months on a poster and says in a shaking voice: “My name has been taken off.” Which answer matches how hard this hits him?",
     "hint": "Put the sentences in order from small to big.",
     "options": [
      "“That’s a bit of a shame for you, isn’t it?”",
      "“That hit you hard, by the sound of it.”",
      "“What a disaster. That poster broke your heart.”",
      "“But the poster itself looks great, doesn’t it?”"
     ],
     "answer": "“That hit you hard, by the sound of it.”",
     "why": "A shaking voice is more than “a bit of a shame”. After a disaster he has to calm you down. And the poster surely looks great, but then you act as if you did not hear that voice."
    },
    {
     "q": "A driver grumbles: “Eleven years I’ve driven here. And now a little screen tells me where to go.” You think that screen is a good idea. Which sentences show understanding and are honest too? Select all that apply.",
     "kind": "all",
     "hint": "Which sentences can you mean, while still liking that screen?",
     "options": [
      "“Makes sense that it stings. You can find everything here blindfolded.”",
      "“You’re right. There’s no need for a screen like that here.”",
      "“I know just how you feel right now.”",
      "“After eleven years that can feel as if someone doesn’t trust you.”",
      "“For new drivers it really is very handy, though.”"
     ],
     "answers": [
      "“Makes sense that it stings. You can find everything here blindfolded.”",
      "“After eleven years that can feel as if someone doesn’t trust you.”"
     ],
     "why": "Both sentences look from his seat, and you say nothing about the screen. “You’re right” you would not mean. That it is handy for new drivers is true, but then you defend the screen before he has finished."
    },
    {
     "q": "A colleague throws down her bag. “I asked for Friday off, for my daughter’s graduation. And there I am on the rota.” You don’t make the rota. Which first sentence best shows her that you understand?",
     "kind": "best",
     "hint": "One sentence says what happened. Which one also says why that bag landed so hard?",
     "options": [
      "“You asked for the day off, and you’re still on the rota. Is that it?”",
      "“Shall I ask around who might be able to swap with you on Friday?”",
      "“Of course you want to be there. You sound properly angry about it.”",
      "“That happens a lot here. You really have to ask for it twice.”"
     ],
     "answer": "“Of course you want to be there. You sound properly angry about it.”",
     "close": "“You asked for the day off, and you’re still on the rota. Is that it?”",
     "why": "The bag and the graduation are the story here, and both are in it. “You asked for the day off” is a tidy summary; had she told it calmly, it would have been fine. Asking around can wait two minutes, if she wants it."
    }
   ],
   "practice": [
    {
     "q": "Your nephew of six drops his ice cream, after one bite. His lip starts to tremble. Which sentence gives back what you see?",
     "hint": "How big is this ice cream, when you are six?",
     "options": [
      "“Oh no. And you’d only just started.”",
      "“Come on, we’ll go and get a new one.”",
      "“Luckily it was a small ice cream.”",
      "“Next time with two hands, all right?”"
     ],
     "answer": "“Oh no. And you’d only just started.”",
     "why": "That is the whole drama. A new ice cream is an excellent solution, once he has had his cry. With “a small ice cream” you make it smaller than it is to him. And he will not remember the two hands now anyway."
    }
   ],
   "situation": {
    "scene": "The canteen of the crisps factory. A mechanic throws his gloves on the table. “At eight o’clock they brought the new peeling machine. At nine o’clock the first one asked why it wasn’t running yet.”",
    "ask": "What do you say, in two sentences?",
    "model": "“One hour, and already asking where it is. You sound pretty cross about it, and I get that: you know how much there still is to do.”",
    "rubric": [
     "You say what it does to him, in a word that is big enough",
     "He can correct you: it sounds like something you hear",
     "You give no advice and you defend nobody"
    ]
   },
   "sayIt": "Think of someone who grumbled or beamed this week. What did you hear under the words? Say aloud the sentence you could have given back.",
   "terms": [
    {
     "term": "content and feeling",
     "def": "The two halves of a message: what happened, and what it does to the speaker."
    },
    {
     "term": "giving back the feeling",
     "def": "Saying in a few words what you hear in the other person, in a way that he can correct."
    }
   ]
  },
  {
   "id": "speak.talk.worry",
   "gist": "Choose whether you answer the content, the feeling or the worry underneath, and ask about that worry instead of guessing it.",
   "title": "The worry behind the objection",
   "pre": [
    {
     "q": "You want to start a trial. A team leader has an objection, and you solve it. At once there is a new objection. You solve that one too. Now comes the third. What is the smartest thing to do?",
     "hint": "What has solving them brought you so far?",
     "options": [
      "You solve the third one too, they must run out some time",
      "You ask what must not go wrong for him in this trial",
      "You say that you think he just doesn’t want to join in",
      "You calmly repeat what the trial will bring him"
     ],
     "answer": "You ask what must not go wrong for him in this trial",
     "why": "Two good answers did not help, so it is probably about something he has not mentioned yet. With an open question he can still say it. That he does not want to join in is a guess, and not a kind one."
    }
   ],
   "parts": [
    {
     "id": "mood",
     "title": "How does the talk stand?",
     "teach": [
      "Rianne runs a workshop for fire engines. Last week she talked nineteen to the dozen. Today you get “Fine.” “Could be.” “Up to you.”\n\nThat is the mood: open, careful or heated. The M of MORE PIES. Compare her with how she usually is, not with a list from a book. Arms crossed? Perhaps she is cold.\n\nIf you notice a difference, mention it lightly: “You’re shorter than last week. Is something up, or are you in a hurry?”"
     ],
     "why": [
      "You sometimes hear that 93 percent of a message is body language and tone, and that is not true. The researcher, Albert Mehrabian, writes that his numbers hold just for talk about feelings or attitudes. So her words simply count."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "choose",
     "title": "Three things to answer",
     "teach": [
      "Rianne says something about your proposal. What do you answer?\n\nShe wants to know something and asks calmly: give her the answer. Not every question hides a drama.\nIt is getting to her: she talks louder, or says it for the third time. Give back the feeling first.\nYou gave a good answer, and there is a new objection. And another. Then there is often a worry underneath: something she can lose, and has not mentioned yet."
     ],
     "why": [
      "From practice: whoever has an answer to every objection wins three times and still gets no yes. Whoever looks for a worry behind every question is tiring. So first see which of the three it is."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "under",
     "model": {
      "id": "speak.talk.worry.under",
      "after": 0
     },
     "title": "Ask about it, don’t guess",
     "teach": [
      "“You’re afraid your mechanics will be judged.” Perhaps it’s true. But you are telling Rianne what she thinks.\n\nBetter to ask one layer deeper. MORE PIES calls that inquiry: “Suppose the board is up. What must not happen then?” If you have a hunch, put it on the table as a question: “Does it play a part that everyone sees the delays?”\n\nAnd then silence. What comes, you give back. You talk about your board after that."
     ],
     "why": [
      "In 25 experiments, people did not get better at guessing by putting themselves in the other’s place. What did help, in the last one, with couples: asking the other person (Eyal and colleagues, 2018)."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "leave",
     "title": "When you leave it alone",
     "teach": [
      "Don’t ask on when:\n1. others are there who don’t need to hear it. “Shall the two of us come back to this later?”\n2. it is about home or health. Ask how she is, and she decides how much she tells.\n3. she says no. “I don’t want to talk about that” is an answer.\n4. you have to leave soon. Open something up, and you must be able to stay.\n\nSometimes no time just means no time. “When the client resists your advice”, under Projects, has more forms."
     ],
     "why": [
      "You tell a worry to someone who handles it well. Drag it out of her with her mechanics standing there, and next time you won’t hear one."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. The director wants to walk through the workshop every Thursday. Rianne: “Thursday? Everything is upside down here then.” You suggest Friday.\n\n“Friday is no good either. That’s when they collect the engines.” Monday then? “He always walks through so fast anyway.”\n\nTwo mechanics are rolling up a hose next to you. Very slowly.",
      "ask": "What do you make of this? What do you say now, and what later?",
      "reveal": "Three days, three objections: the day is not the point. And those mechanics are listening in.\n\nNow: “Let’s leave the day open for a bit. Coming along for coffee?”\n\nLater: “Suppose he’s walking around here. What must not happen then?” Rianne stirs for a long time. “That he asks a mechanic something I should have known.”\n\n“You don’t want to hear it from him.” She nods. That is something you can work with: he asks her his questions first.\n\nWhat you didn’t do: say that she is afraid of him."
     },
     "ask": [
      "r4",
      "c0"
     ]
    },
    {
     "id": "reply",
     "title": "Rianne, three times",
     "teach": [
      "You put a proposal to Rianne. The facts stay on screen.\n\nShe says three things, and they don’t all ask the same of you. Play each line, wait a moment and choose: give an answer, give back what you hear, or ask one layer deeper.\n\nIf you hear something that is not yours to decide, promise nothing. Giving it back is always possible."
     ],
     "why": [
      "The third line is the reason you did not want to win the first two."
     ],
     "voice": {
      "kind": "reply",
      "text": "Your proposal: mechanics write on one list what they did to an engine. Takes two minutes per engine. The list hangs in Rianne’s workshop.",
      "lines": [
       "Another list? How much time does that take, per engine?",
       "Yes, that’s how it always starts. Two minutes here, two minutes there. We already got three new forms last month. Three!",
       "Yes. And do you know what else it is? If something is wrong with an engine later, there’s a list hanging there. With my mechanic’s name on it."
      ],
      "earFirst": true,
      "after": "One: a plain question, with a plain answer. Two: the feeling that something is always being added. Three: the worry that her mechanic gets the blame later, because his name is on the list.",
      "seconds": 75,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "noFix",
       "twoCounts"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c1"
     ]
    }
   ],
   "said": "What you may hear when you asked well: “Well, if you put it like that…”",
   "recall": [
    {
     "q": "A mechanic always jokes about everything. Today all he says is “okay” and “good”. His arms are crossed, as they are every day. What do you do?",
     "hint": "What is different today from yesterday?",
     "options": [
      "You keep it short, because his arms are crossed",
      "You carry on with the plan, because he says “okay”",
      "You say sorry, because the mechanic is angry with you",
      "You ask if something is up, because the jokes are gone"
     ],
     "answer": "You ask if something is up, because the jokes are gone",
     "why": "His arms are always like that, so there is nothing to read there. The jokes are different. What it means, you do not know yet: angry with you is just one of the possibilities. That is why you ask."
    },
    {
     "q": "You tell a team leader about your plan for a shared schedule. He takes a pen and asks: “Who is going to keep it up to date?” The planner will do that, every Friday. What do you say?",
     "hint": "What do you hear here, apart from a question?",
     "options": [
      "“The planner. He goes through it every Friday.”",
      "“Are you afraid that it will end up with you?”",
      "“Good question. What worries you about a schedule?”",
      "“I’ll come to that. First more on the schedule itself.”"
     ],
     "answer": "“The planner. He goes through it every Friday.”",
     "why": "He wants to know something and takes a pen for it: give him the answer. Asking about his worry sounds interested, but it turns an ordinary question into an investigation. If a new objection follows each answer, there probably is something underneath, and you can still ask."
    },
    {
     "q": "A team leader thinks your trial is a good idea. Yet he puts off the start for the third time: first a holiday, then an audit, now moving a cupboard. It is just the two of you. Which sentence gets you furthest?",
     "hint": "Is the date his problem?",
     "options": [
      "“Which week does suit you, then? Let’s fix it here and now.”",
      "“I think you don’t quite dare to do it yet. That’s really no problem.”",
      "“Suppose we start on Monday. What could go wrong for you then?”",
      "“That cupboard takes an hour. We don’t have to wait for that.”"
     ],
     "answer": "“Suppose we start on Monday. What could go wrong for you then?”",
     "why": "Three reasons in three weeks: the date is probably not the point. Fixing a week sounds decisive, and in a week you hear reason four. “You don’t dare” may be true, but then he will explain that he certainly does."
    },
    {
     "q": "In a warehouse every part gets a fixed place. “My people can find everything blindfolded,” says the boss. You say that soon a stand-in can find it too. He goes quiet. “Well. Twenty years.” Which explanation fits that best?",
     "kind": "best",
     "hint": "At which word of yours did he go quiet?",
     "options": [
      "That the stand-in will put parts back in the wrong place",
      "That what they learned in twenty years will no longer count",
      "That the work will take longer, because everyone has to get used to it",
      "That you think his people take too long to find things now"
     ],
     "answer": "That what they learned in twenty years will no longer count",
     "close": "That the work will take longer, because everyone has to get used to it",
     "why": "First the stand-in, then the silence, then “twenty years”. If he fears a mess or getting used to it, he has no need to bring up those twenty years. And you said nothing about searching. It is still a hunch. So ask: “Does it play a part that soon everyone can do it?”"
    },
    {
     "q": "A meeting with six people. You ask a colleague about her part of the plan. “I’ve got other things on my mind at home right now.” She looks at her hands. Her part can wait until tomorrow. You don’t want to embarrass her. What do you say?",
     "hint": "Who is sitting at the table?",
     "options": [
      "“That sounds tough. Do you want to tell us what’s going on at home?”",
      "“How annoying. Do you perhaps have a first idea for us already?”",
      "“Everybody has something now and then. Do take a moment.”",
      "“Then we’ll leave yours for now. I’ll drop by your desk in a while.”"
     ],
     "answer": "“Then we’ll leave yours for now. I’ll drop by your desk in a while.”",
     "why": "She can carry on without explaining anything, and later she chooses what she tells. “Do you want to tell us what’s going on?” is kindly meant, but now five others are waiting for the answer. Then it is quite hard to say no."
    },
    {
     "q": "You want mechanics to write down their mistakes. One mechanic says: “Then everyone will know it was me.” Who may read them is not up to you. Which sentences take him seriously and stay honest? Select all that apply.",
     "kind": "all",
     "hint": "First cross out what you cannot live up to.",
     "options": [
      "“You don’t want it to be used against you later.”",
      "“Nothing will be done with it. I promise you that.”",
      "“Who do you think should not read it?”",
      "“What happened the last time someone wrote something down?”",
      "“Mistakes do get made now and then, don’t they?”"
     ],
     "answers": [
      "“You don’t want it to be used against you later.”",
      "“Who do you think should not read it?”",
      "“What happened the last time someone wrote something down?”"
     ],
     "why": "You show that you understand his worry, or you ask where it comes from. Promising that nothing will be done with it sounds nicest, but that is not up to you. “Mistakes do get made now and then” is true, but it doesn’t take his worry away."
    }
   ],
   "practice": [
    {
     "q": "Four things you can hear in one day. What do you do first? Match them.",
     "kind": "match",
     "hint": "Does he want to know something, is it getting to him, is there something underneath, or is this not the moment?",
     "pairs": [
      [
       "“Does this go for the spare engines too?”",
       "Give the answer to the question"
      ],
      [
       "“Yet another plan. Give it a rest!”",
       "Give back what it does to him"
      ],
      [
       "“Right, that’s solved. But then the lighting…” It is his fourth objection",
       "Ask what must not go wrong for him"
      ],
      [
       "“I’m not discussing that with everybody here”",
       "Name another moment"
      ]
     ],
     "why": "First see what it is, and then answer. Most misunderstandings here are the wrong way round: an explanation for someone who is angry, and a deep talk for someone who just wanted to know about spare engines."
    },
    {
     "q": "Your friend won’t come to the beach. It was too far, but you are driving. He had no towel, but you have two. “And where do we park?” You want to know what is behind it. What do you say?",
     "hint": "How many more towels do you have to buy?",
     "options": [
      "“I know a street there with plenty of space.”",
      "“Just admit that you don’t feel like going.”",
      "“Then we take the train, it stops close by.”",
      "“Suppose we’re lying there. What would spoil it?”"
     ],
     "answer": "“Suppose we’re lying there. What would spoil it?”",
     "lintOk": "a light case outside work; the train answers his next objection",
     "why": "He keeps coming up with a new objection, so you haven’t heard the real one yet. If you imagine the practical things away, he has to say what is left. Perhaps he burns within ten minutes. Perhaps his ex is lying there. With the train you solve objection three and get objection four."
    }
   ],
   "situation": {
    "scene": "The workshop, after closing time. You and Rianne are alone at the coffee machine. You wanted her best mechanic to spend a morning looking around at another branch. First he had been ill, then there was too much work. Now she says: “And he doesn’t like driving.” She laughs a little at it herself.",
    "ask": "What do you say to her?",
    "model": "“I can pick him up, but I don’t think it’s about the driving. Suppose he goes that morning. What must not happen then, for you?”",
    "rubric": [
     "You don’t get stuck on the driving",
     "You ask what she can lose, with one question",
     "You don’t tell her what she thinks or feels"
    ]
   },
   "sayIt": "Who kept coming up with objections lately? Say aloud the question you could have asked, and begin with “Suppose…”",
   "terms": [
    {
     "term": "mood",
     "def": "How a talk stands: open, careful or heated. You notice it from what is different from normal."
    },
    {
     "term": "worry underneath",
     "def": "What someone can lose and does not mention yet, while he does give objections."
    }
   ]
  },
  {
   "id": "speak.talk.room",
   "gist": "Notice who stays silent and what nobody mentions, and invite someone in a way that lets him say no as well.",
   "title": "Listening to a whole group",
   "pre": [
    {
     "q": "The team leader asks: “Everyone agreed?” Five people nod. The sixth, who has to work with the plan the most, looks at his papers and says nothing. What do you now know for certain about him?",
     "hint": "What did you see, and what are you filling in?",
     "options": [
      "He has objections, but would rather not raise them here",
      "He is fine with it, but is not one to nod along quickly",
      "He is the one person who has not answered the question",
      "He needs a little more time to think the plan through"
     ],
     "answer": "He is the one person who has not answered the question",
     "why": "All you saw is that he did not answer. Objections, agreement or doubt may be behind it, but that is you filling it in. And he is the one who has to work with it. So ask him, preferably calmly and just the two of you."
    }
   ],
   "parts": [
    {
     "id": "who",
     "title": "Who don’t you hear?",
     "teach": [
      "The daily start in a warehouse full of toys. Team leader Loes asks whether the new walking route is good. Four people nod. Omar looks at his shoes.\n\nOmar is a silent voice here. Perhaps he agrees. Perhaps he is tired, nobody ever asks him anything, or it ended badly the last time he said something.\n\nSo watch two things: who has said nothing yet, and who normally does talk?"
     ],
     "why": [
      "A group counts nods. But sometimes the one person who is silent is also the one who has already walked the new route, with a pallet in front of his nose."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "unsaid",
     "title": "What does nobody mention?",
     "teach": [
      "For twenty minutes it is about the route. That half the crew will be new temps tomorrow, nobody says.\n\nSay what you see, without judgement and without a name: “We talked about the route. I haven’t heard anything about the temps yet.” Then wait.\n\nOne time you don’t: when it is about someone who is there and is the boss here. If the route was Loes’s own idea, tell her alone first."
     ],
     "why": [
      "With “why does nobody say anything about…?” the whole group is at fault. With “I haven’t heard anything about…” someone can simply pick it up. And a leader who is surprised in her own meeting starts to defend herself."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "invite",
     "model": {
      "id": "speak.talk.room.invite",
      "after": 0
     },
     "title": "An invitation with a way out",
     "teach": [
      "“Omar, you’re not saying anything. What do you think?” Five heads turn. Omar thinks it’s fine, he says.\n\nDo it like this: say why you ask him, ask something small, and give him a way out. “Omar, you walked the route yesterday. Is there anything we should know? Later over coffee is fine too.”\n\nIf he says no, it is no. Drop by later. If he tells you something there, first ask: “May I pass that on, without your name?”"
     ],
     "why": [
      "The reason tells him that he knows something the others don’t. The way out means that he can choose. Without one it is a turn, and on your turn you say what is safe."
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "bridge",
     "title": "One sentence about yourself",
     "teach": [
      "Sometimes everyone is silent because nobody wants to go first. Then you can. That is the E of Experience: you give one sentence of your own experience, preferably one in which you don’t shine, and then a question.\n\n“In my first week I spent half a day filling the wrong aisle. Where does it go wrong here?”\n\nIn “Listening under pressure” you read why it stays at one sentence. In a group that counts double. And it must really have happened."
     ],
     "why": [
      "From practice: a small mistake of yours lowers the threshold. A whole story raises it again, because now everyone is listening to you, and that was not the idea."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. A week with new hand scanners. At the daily start everyone says: “Going fine.” This morning you saw three of them lying in a drawer, switched off.\n\nOmar takes a breath to say something. Loes claps her hands. “So everybody’s happy. Great!” Omar closes his mouth again.",
      "ask": "What do you say in the group? And what do you do afterwards, with Omar and with Loes?",
      "reveal": "In the group: “Can I add one thing? I heard that it’s fast. I haven’t heard yet when you’d rather put it down. Afterwards is fine too.” You say nothing about that drawer, because then it is about who.\n\nWith Omar: “You were about to say something.” “It doesn’t work with gloves on.” “May I tell Loes that, without your name?” He nods.\n\nWith Loes, alone: “When you said ‘great’, somebody was still taking a breath.” She may know that. She can use it tomorrow."
     },
     "ask": [
      "r4",
      "c1"
     ]
    },
    {
     "id": "reply",
     "title": "The dressing room",
     "teach": [
      "Now you are the captain. No pep talk today.\n\nSay one sentence: what is hanging in the room, or something of your own. Then ask everyone one question, one they cannot answer with yes or no.\n\nAfter that, somebody speaks who rarely does. Wait a moment. Give back what he says, and put it to the group. Make sure it becomes everybody’s and not his."
     ],
     "why": [
      "Someone who finally says something watches what happens to it. The rest of the room watches with him."
     ],
     "voice": {
      "kind": "reply",
      "text": "Lost 3-4. The winner came in the last minute. Everyone is taking off their shoes in silence.",
      "lines": [
       "Well. So that was that.",
       "I thought it was so quiet on the pitch, after the 3-3. Nobody was calling anything. But well, maybe that’s just me."
      ],
      "earFirst": true,
      "after": "First just a sigh. Then something nobody had mentioned yet: after the 3-3 nobody called anything any more. And with “maybe that’s just me” he kept it small, with himself.",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "oneOpen",
       "gaveBack",
       "twoCounts"
      ],
      "compare": "none"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "What you may hear afterwards, over coffee: “What I didn’t say just now…”",
   "recall": [
    {
     "q": "Loes asks whether people like the new trolleys. Five say yes. A picker who normally talks first says nothing and rolls his trolley back and forth. You want to know what he thinks of it. What do you do?",
     "hint": "What is different about him from other days?",
     "options": [
      "You ask him in the group why he is so quiet today",
      "You wait until he brings it up himself, as he likes to talk",
      "You drop by and ask him how that trolley runs when it is full",
      "You ask the whole group if there are complaints about the trolleys"
     ],
     "answer": "You drop by and ask him how that trolley runs when it is full",
     "why": "Precisely because he always talks, his silence stands out. What it is, you do not know yet. In the group he has to say it in front of everyone, as the one person who did not say yes. Waiting does not work: Loes just asked, and he said nothing. Away from the group, by his trolley, he talks more easily."
    },
    {
     "q": "A project group talks for half an hour about new racks in the warehouse. Nobody says they will be put up in the busiest week before Christmas. The director who chose the week is there. The date can still move until next month. What is best?",
     "hint": "Who has to hear this, and who does not need to be there?",
     "options": [
      "You say it now, so that everyone hears it at once",
      "You walk along with him afterwards and mention the week",
      "You put it in the minutes, so he sees the week himself",
      "You ask the group whether the date suits everyone"
     ],
     "answer": "You walk along with him afterwards and mention the week",
     "why": "There is time, so he can hear it calmly and put it right himself. Saying it now is right if the decision is taken today. Asking the group looks proper, but everyone knows who chose the week, so you mostly hear “sure”. In the minutes he reads past it."
    },
    {
     "q": "A crew discusses why parcels leave too late. It keeps being about the lift. You saw that the four o’clock count costs an hour every day, and nobody mentions it. You want them to look at it together, without blaming anyone. What do you say?",
     "hint": "With which sentence can someone simply pick it up?",
     "options": [
      "“Why is it that nobody here brings up that four o’clock count?”",
      "“The lift is not the problem. The problem is the four o’clock count.”",
      "“I get the feeling there’s something you don’t dare to say. Am I right?”",
      "“I heard a lot about the lift, and nothing yet about the four o’clock count.”"
     ],
     "answer": "“I heard a lot about the lift, and nothing yet about the four o’clock count.”",
     "why": "You say what you heard, and the count is on the table. “Why is it that nobody” turns it into a reproach. That the lift is not the problem, you do not know yet. Perhaps both cost time, and the crew knows that."
    },
    {
     "q": "The group is together and talks about a trial in aisle 7. One picker walked it. He rarely speaks and goes red when everyone looks. You want to know what he saw. What is the best question?",
     "kind": "best",
     "hint": "Does he know why you ask him, and can he still get out of it?",
     "options": [
      "“You walked aisle 7. Want to tell us something, now or later with me?”",
      "“Let’s go round the group. Everybody names one thing about the trial.”",
      "“You know the most about this, so you go ahead and tell us how it went.”",
      "“I’m still missing you in this talk. What do you actually think of it?”"
     ],
     "answer": "“You walked aisle 7. Want to tell us something, now or later with me?”",
     "close": "“Let’s go round the group. Everybody names one thing about the trial.”",
     "why": "He hears why you ask him, and he can choose when. Going round is a good idea when nobody talks, because then no one stands out. But the others did not walk the trial, and he sees his turn coming. “You go ahead” leaves him no choice."
    },
    {
     "q": "You ask a crew what went wrong at the packing table. Everyone looks at everyone. You want to break the ice with something of your own. What do you say?",
     "hint": "Who is it about when you have finished talking?",
     "options": [
      "“I’m not judging. Everybody makes mistakes, so just say it.”",
      "“I once spent an afternoon taping up the wrong boxes. And here?”",
      "“I’ve seen this at another warehouse too. There it was the tape.”",
      "“I know how hard it is to be the first to talk. Who dares to?”"
     ],
     "answer": "“I once spent an afternoon taping up the wrong boxes. And here?”",
     "why": "You have already put the first mistake on the table, and the question is back with them. “Everybody makes mistakes” is true, but nobody sees one of yours. With the tape you give the answer yourself. And “who dares to?” turns talking into a heroic deed."
    },
    {
     "q": "In a meeting with the whole crew a temp says: “I often don’t know where to start. But that’s probably just me.” You want the others to talk too, so that they don’t all look at him. What do you say?",
     "hint": "What do the others look at after your sentence: at him, or at the work?",
     "options": [
      "“It really isn’t you, you know. You’re doing a great job here.”",
      "“Good that you say so. What sort of thing do you get stuck on?”",
      "“You often don’t know where to start. Who else had that at first?”",
      "“Loes, could you show him how it’s done, after the daily start?”"
     ],
     "answer": "“You often don’t know where to start. Who else had that at first?”",
     "why": "Now he hears that it happened to others too, and the crew looks at the work instead of at him. Asking what he gets stuck on is good, but do that later, just the two of you. If Loes has to help him separately, it really does seem to be just him."
    }
   ],
   "practice": [
    {
     "q": "You want to invite someone to say something, and give him the room not to. Which sentences have a way out? Select all that apply.",
     "kind": "all",
     "hint": "Suppose he does not want to. What can he do then, without it being noticed?",
     "options": [
      "“You can put it on a note too, then I’ll take it with me.”",
      "“Go on, just say it, we’re among ourselves here.”",
      "“You were there, so you’re the one we’d like to hear.”",
      "“If anyone has something: I’m at the coffee machine till half past nine.”"
     ],
     "answers": [
      "“You can put it on a note too, then I’ll take it with me.”",
      "“If anyone has something: I’m at the coffee machine till half past nine.”"
     ],
     "why": "Someone can let a note or the coffee pass, and nobody notices. “Go on, just say it” sounds warm, but whoever stays silent now is really saying that he is not at ease. That is saying something too."
    },
    {
     "q": "Christmas Eve. Everyone praises Dad’s soup, made from Grandma’s recipe. Grandma alone says nothing, and you want to know why. Put what happens next in the right order.",
     "kind": "order",
     "hint": "What do you need from Grandma before Dad may hear anything?",
     "items": [
      "“Grandma, it’s your recipe. Is there anything we should know? Later is fine too.”",
      "“It’s nothing, love. You enjoy your soup.”",
      "Later, in the kitchen, she whispers: “There’s no mace in it.”",
      "“May I tell Dad that?”",
      "Dad gets a jar of mace, and doesn’t ask who it’s from"
     ],
     "why": "First an invitation with a way out, and Grandma takes the way out. In the kitchen it comes after all. Then you ask whether you may pass it on, and after that it goes to Dad. Next year the soup is everybody’s."
    }
   ],
   "situation": {
    "scene": "Daily start in the warehouse. From now on Loes wants to do the breaks in two groups. “Good plan, right?” Everyone mumbles yes. The two people from the returns table look at each other and say nothing. At that table they always work together. The plan comes from someone at the office, not from Loes.",
    "ask": "What do you say in the group?",
    "model": "“I haven’t heard anything yet about the returns table, where there are two of you. Is there anything we should know? Later is fine too, I’m heading that way in a minute.”",
    "rubric": [
     "You mention what is missing, without a reproach",
     "The two of them can choose whether to say something now",
     "You don’t fill in their objection for them"
    ]
   },
   "sayIt": "In your next meeting, watch one thing: who says nothing? Say aloud right now how you would invite him, with a reason and a way out.",
   "terms": [
    {
     "term": "silent voice",
     "def": "Someone in a group who says nothing, while you don’t know why."
    },
    {
     "term": "way out",
     "def": "The room to say no or to tell it later, without anyone noticing."
    }
   ]
  },
  {
   "id": "speak.talk.open",
   "gist": "Start your question with what or how, ask one at a time, and leave your own answer out of it.",
   "title": "Questions that open",
   "pre": [
    {
     "q": "A planner says: “The whole morning went on one delivery.” You want to know what happened. Which question gets you the most story?",
     "hint": "How long will his answer be to each question?",
     "options": [
      "“Did the driver leave late, by any chance?”",
      "“Was this the delivery for the big site?”",
      "“How did that whole morning go for you?”",
      "“Have you been able to ring the customer?”"
     ],
     "answer": "“How did that whole morning go for you?”",
     "why": "He can answer the other three with yes or no, and then you have to think of something again. With a question that starts with “how” he tells the story, also about things you had not thought of."
    }
   ],
   "parts": [
    {
     "id": "closed",
     "title": "Hear your own question",
     "teach": [
      "Bilal, a planner at a scaffold hire firm, says: “The truck was back late again.” You ask: “Was it busy on the road?” “Yes.” Silence.\n\nA closed question often starts with a verb (was, did, have, is) and ends with yes or no. An open question starts with what or how: “How did that run go?” Now he talks, and you hear things you hadn’t thought of.\n\nOpen questions is the O in MORE PIES. All the letters are in “Listening under pressure”, under Projects."
     ],
     "why": [
      "With a closed question you do the thinking: you pick the subject and he only has to nod. With an open one, he picks what matters."
     ],
     "simpler": [
      "Think of a door. “Did you eat well?” is a door left ajar: yes, and it shuts. “What did you eat?” is a wide open door: something comes through."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "make",
     "model": {
      "id": "speak.talk.open.make",
      "after": 0
     },
     "title": "Rebuild with what or how",
     "teach": [
      "You already have the closed question in your head. Turn it round: take the answer out and put what or how in front.\n\n“Was it the traffic?” becomes: “What held him up?”\n\nOften this works: “Are you happy with it?” becomes “What do you make of it?”\n\nNot every question has to be open. To check or to decide, closed is fine: “Have the couplers been counted?” or “Do we load at seven or at eight?”"
     ],
     "why": [
      "“Why” is open too, but in a heated talk it sounds like blame. “What made you…” asks the same and leaves the other person in peace."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "fake",
     "title": "The fake question",
     "teach": [
      "“Wouldn’t it be easier if you made the route a day earlier?” It sounds like a question, but your answer is already in it. That is a fake question.\n\nBilal hears what you want. He says “yeah, maybe” and doesn’t do it.\n\nTwo honest ways out. If you know something, say it: “I think planning a day earlier would help.” If you don’t, ask for real: “When do you make the route now?” You practise that choice more in “Ask or tell”."
     ],
     "why": [
      "A fake question steers. You get your own idea back and think he agrees with it."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "one",
     "title": "One question at a time",
     "teach": [
      "“What time did he leave, and did the customer know, and did you tell the workshop?”\n\nBilal takes the easiest one and leaves the rest. Often that is the last one.\n\nAsk one. Then you go quiet. If nothing comes within two counts, wait a little longer. A second question into the silence wipes out the first."
     ],
     "why": [
      "With three questions at once, the other person chooses which to answer, and can’t hold all three. With one, they know what you want to know."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Bilal is at the counter. “That builder always rings at the last minute.”\n\nYour first idea: “Can’t you agree a latest time?” That is your answer with a question mark.\n\nWhat you ask: “How does a call like that go?”\n\nHe thinks. “He rings at four. And then he wants the scaffold at seven, because otherwise his bricklayers can’t do anything.”\n\nYou wait. “And I always say yes.”\n\nHis scaffold and his yes: a closed question would not have got you that."
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "say",
     "title": "Rebuild them out loud",
     "teach": [
      "Your screen shows three closed questions. Say each one again, as an open question with what or how. Wait two counts after each one, as if the other person is thinking."
     ],
     "why": [
      "Out loud it sounds different from in your head. That is how you notice where you still start with a verb."
     ],
     "voice": {
      "kind": "free",
      "text": "Was the delivery late again? Are you happy with the new schedule? Has the customer complained yet?",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "oneOpen",
       "calmPace"
      ]
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "What you may hear after an open question: “Well, actually, it’s like this.”",
   "recall": [
    {
     "q": "A fitter says: “I only got the scaffold half up.” Which question is open?",
     "hint": "For each question, think of the shortest answer he could give.",
     "options": [
      "“What went differently from plan while building?”",
      "“Was that because some parts were missing?”",
      "“Did the scaffold go better this afternoon?”",
      "“Have you already told the planning desk?”"
     ],
     "answer": "“What went differently from plan while building?”",
     "why": "He can’t say yes to “What went differently”. “Missing parts” is your explanation, and he can only say yes or no to it. That way you may never hear it was the rain."
    },
    {
     "q": "A colleague says an inspection was strict. Which of these questions are closed? Select all that apply.",
     "kind": "all",
     "hint": "Look at the first word of each question.",
     "options": [
      "“Did you find the inspector strict?”",
      "“What did the inspection look at most?”",
      "“Were you able to show everything?”",
      "“How did the workshop react?”",
      "“Was it about the guard rails too?”"
     ],
     "answers": [
      "“Did you find the inspector strict?”",
      "“Were you able to show everything?”",
      "“Was it about the guard rails too?”"
     ],
     "why": "“Did”, “were” and “was” start with a verb: yes or no is enough. “What did they look at” and “How did the workshop react” ask for a story."
    },
    {
     "q": "The truck leaves in ten minutes. It may not go without chocks, and Bilal has loaded it. What do you ask him?",
     "hint": "Do you want a story or an answer?",
     "options": [
      "“What have you put on the truck, Bilal?”",
      "“How did it go with the chocks today, Bilal?”",
      "“How do we make sure we don’t forget the chocks, Bilal?”",
      "“Are the chocks on the truck, Bilal?”"
     ],
     "answer": "“Are the chocks on the truck, Bilal?”",
     "why": "You are checking something and there is a hurry, so a closed question is right. “What have you put on” gets you a list, and you have to hear for yourself whether the chocks are in it. “How do we make sure we don’t forget them” is a good question for after it leaves, when there is time."
    },
    {
     "q": "You think the foreman gets the job sheet too late. You want to be honest about what you think, and find out how it is. What do you say?",
     "hint": "What can the foreman answer to each sentence?",
     "options": [
      "“Wouldn’t it be nicer for you to get the job sheet earlier?”",
      "“I think the job sheet is late. When do you get it?”",
      "“Do you agree that the job sheet arrives too late?”",
      "“Doesn’t that job sheet often reach you at the last minute?”"
     ],
     "answer": "“I think the job sheet is late. When do you get it?”",
     "why": "You say what you think and then really ask. The other three have your answer built in: the foreman hears what you want and repeats it back."
    },
    {
     "q": "A colleague says: “The new planner doesn’t pick up the phone.” You know nothing more and want to hear what is going on. What do you ask?",
     "hint": "How many questions can he hold in his head?",
     "options": [
      "“When did you ring, how often, and did you tell him?”",
      "“What happens when you try to ring him yourself?”",
      "“Does he not ring back, or does he just not pick up?”",
      "“How often is it, and do you think he does it on purpose?”"
     ],
     "answer": "“What happens when you try to ring him yourself?”",
     "why": "One question, open, about what happens. With three at once he answers the easiest, and “does he not ring back, or does he just not pick up” only offers your two options."
    },
    {
     "q": "Turn “Have you rung the builder yet?” into an open question. Fill in one word.",
     "kind": "gap",
     "hint": "Which first word stops a yes or no?",
     "why": "With “What” he can’t say yes or no. With “Did” it stays a closed question.",
     "text": "___ did you discuss with the builder?",
     "accept": [
      "What"
     ],
     "choices": [
      "What",
      "Or",
      "Have",
      "So"
     ]
    }
   ],
   "practice": [
    {
     "q": "A colleague is back from a customer visit. You ask: “Did it go well?” “Yes.” “Did you talk about the schedule?” “Yes.” Which question gets the story going?",
     "hint": "What have you got back so far, and why?",
     "options": [
      "“Did the customer find it a pleasant visit too?”",
      "“Where did the conversation stick the longest?”",
      "“Was anything else agreed about the schedule?”",
      "“Did you have the schedule with you on paper too?”"
     ],
     "answer": "“Where did the conversation stick the longest?”",
     "why": "After two yeses a third check doesn’t help. “Where did the conversation stick” makes him tell you something, and you hear what was going on."
    }
   ],
   "situation": {
    "scene": "The scaffold hire firm, four o’clock. Bilal puts his cup down. “Today’s return doesn’t add up. We’re short of boards.”",
    "ask": "Which one question do you ask?",
    "model": "“What came back today?” Then I wait two counts. I don’t start on the customer or on who should have counted.",
    "rubric": [
     "Your question starts with what or how",
     "You asked only one",
     "Your explanation isn’t inside the question"
    ]
   },
   "sayIt": "Think of the last closed question you asked at work. Say it again out loud, with what or how.",
   "terms": [
    {
     "term": "open question",
     "def": "A question you can’t answer with yes or no; it often starts with what or how."
    },
    {
     "term": "fake question",
     "def": "A question with your own answer in it. The other person hears what you want."
    }
   ]
  },
  {
   "id": "speak.talk.hook",
   "gist": "Build your next question from a word the other person just said, and pick the word with the most in it.",
   "title": "Hook onto their words",
   "pre": [
    {
     "q": "Vera, from a sewing workshop, says: “That new fabric is a disaster under the needle.” You have a list of five questions. You want to know what is bothering her. What do you ask?",
     "hint": "Which of her words asks to be unpacked?",
     "options": [
      "“What makes that new fabric such a disaster for you?”",
      "“How many people work here in the workshop?”",
      "“What does a normal week with that fabric look like?”",
      "“A disaster? Would a different needle help with that?”"
     ],
     "answer": "“What makes that new fabric such a disaster for you?”",
     "why": "“Disaster” is a strong word, and you don’t know yet what she means by it. With the different needle you already offer a solution before you know the problem. The other two questions come from your list and are not about what bothers her."
    }
   ],
   "parts": [
    {
     "id": "list",
     "title": "Your list, or their sentence",
     "teach": [
      "Vera says: “The fire jackets are going well. Only the zips…” You look at your list and ask: “How many people work here?” Vera gives a number and stops. The zips are gone.\n\nYour own list of questions is for when the talk dries up. As long as the other person is talking, the next question comes from their last sentence: “What’s going on with the zips?”\n\nThat is the same step as the I in MORE PIES: one layer deeper."
     ],
     "why": [
      "A question from your list says: my order matters more than your story. After a couple of those, she is mainly waiting for your next question. That list, with five open questions, is in “Running an interview round”."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "word",
     "title": "Take over their word",
     "teach": [
      "Vera: “Those reflective strips are a fiddle.” You ask: “What’s the problem with the quality?”\n\nNow it is about quality, and she didn’t mention quality. Maybe she means it takes ages, or that it tires her eyes.\n\nAsk with her word: “What makes them a fiddle?” The word you carry on with is your hook word."
     ],
     "why": [
      "Any other word is your explanation. With her own word she can say what is in it."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "which",
     "model": {
      "id": "speak.talk.hook.which",
      "after": 0
     },
     "title": "Which word holds most",
     "teach": [
      "One sentence often has several hooks. Pick the word with something still behind it.\n\nWatch for: a judgement (disaster, hassle), a repeat (again, always), or something unfinished (actually, to be honest, as long as…).\n\nNumbers and names usually hold less. You can ask those later."
     ],
     "why": [
      "“Again” says there is a story before this story. “Actually” says something else follows than what you think. There is more in those than in a number."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Vera says: “We’ve got twenty jackets back from the hospital service again, the seams, actually.”\n\nHooks: twenty, again, hospital service, actually, seams.\n\nWhat you pick: “again”. There is a history in that.\n\nYou ask: “Again, you said. What happened last time?”\n\nShe puts the scissors down. “Last time we redid them for nothing. Nobody had told us they go in the dryer.”\n\nYou can ask about the twenty later, if you still need to."
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "round",
     "title": "One question after one line",
     "teach": [
      "Now a round of Follow-up question. You hear or read one line from someone and then ask one question back.\n\nPick your hook word first. Then ask an open question with that word in it. One question, then quiet."
     ],
     "why": [
      "In a round you have no list. Only what was said counts."
     ],
     "drill": {
      "id": "followUp",
      "promptId": "followUp:u02"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "reply",
     "title": "Two hooks in every line",
     "teach": [
      "Vera is talking to you. Tap “Hear it”, look away and listen. Her sentences hold two hooks. Pick one and ask further, with her word. Then comes another line."
     ],
     "why": [
      "You don’t have to guess the best hook. Any hook from her sentence beats a question from your own head."
     ],
     "voice": {
      "kind": "reply",
      "lines": [
       "Those trousers for the ambulance service are coming back, Friday already. And only the oldest seamstress still gets the old pattern.",
       "Yeah, that too. Though actually I’m more worried about August. She’s off for three weeks, and the boss reckons the new one can do it."
      ],
      "earFirst": true,
      "after": "Line one: the trousers that are coming back, and the pattern only the oldest seamstress gets. Line two: August, when she is off for three weeks, and the boss who reckons the new one can do it.",
      "seconds": 45,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "hisWord",
       "oneOpen"
      ],
      "compare": "none"
     },
     "ask": [
      "r4",
      "r5",
      "c0"
     ]
    }
   ],
   "said": "What you may hear after a good hook: “Yes, that’s exactly what I mean.”",
   "recall": [
    {
     "q": "A tailor says: “The new coats are fine. Just the buttons, I’ve had it with those.” Your list says: “What is going well?” Which question is best to keep him talking?",
     "hint": "Where is his voice, and where is your list’s?",
     "options": [
      "“What is going well about the new coats?”",
      "“How many buttons are there on a coat?”",
      "“What is the matter with those buttons?”",
      "“How long have you been working on these coats?”"
     ],
     "answer": "“What is the matter with those buttons?”",
     "why": "The buttons are on his mind, so that is what he has most to say about. How many there are takes just one number to answer. The question on your list and the one about his work can wait."
    },
    {
     "q": "A seamstress says: “The fabric delivery is always a drama.” Which question lets her say for herself what is in that word?",
     "hint": "In which sentences have you filled something in already?",
     "options": [
      "“So that drama is a risk for the schedule?”",
      "“How big is the backlog with the fabric?”",
      "“Is that drama worse than with the last supplier?”",
      "“What makes that delivery such a drama for you?”"
     ],
     "answer": "“What makes that delivery such a drama for you?”",
     "why": "Three of them fill it in already: a risk, a backlog, a comparison. So repeating her word is not enough. Only she knows what is in it: waiting, explaining to the customer, or overtime."
    },
    {
     "q": "Vera says: “Yesterday six pairs of trousers came back from the client. Still the hem. I’ve stopped saying anything about it.” Which words show there is more behind it, worth following up? Select all that apply.",
     "kind": "all",
     "hint": "Which words make you want to know what came before?",
     "options": [
      "still",
      "yesterday",
      "stopped saying anything",
      "six",
      "the customer"
     ],
     "answers": [
      "still",
      "stopped saying anything"
     ],
     "why": "“Still” points to a history, and if she has stopped, she did say something before. “Yesterday”, “six” and “the customer” are facts you can ask later."
    },
    {
     "q": "A colleague says: “I’ve done the whole course, and actually I don’t know yet whether I’ll use it.” You want to know what is behind that. Which question gets you furthest?",
     "hint": "Which word announces something that hasn’t been said yet?",
     "options": [
      "“The whole course, you said. How many days was that?”",
      "“Actually, you said. What is still holding you back?”",
      "“Use it, you said. Shall I help you with that?”",
      "“Not yet, you said. Was the course no good?”"
     ],
     "answer": "“Actually, you said. What is still holding you back?”",
     "why": "At “actually” you hear that he has doubts, and with an open question he can tell you why. “Was the course no good?” is about the doubt too, but it already fills in the answer. You can offer help later, once you know what it is."
    },
    {
     "q": "Vera is telling you about a problem in her sewing workshop. You want to follow up on one word that stands out. Put your steps in the right order.",
     "kind": "order",
     "hint": "What must you have heard before you can pick anything?",
     "items": [
      "Listen until she has finished",
      "Pick the word with something behind it",
      "Ask with that word what is behind it",
      "Be quiet and let her answer"
     ],
     "why": "Listen first, then pick, then ask, then go quiet. If you pick while she is still talking, you miss the end of her sentence, and that is often where the best hook is."
    },
    {
     "q": "Three colleagues say something with more behind it. Which question do you ask after which sentence?",
     "kind": "match",
     "hint": "In each line, look for what comes back, what doesn’t sit right, or what is hanging on.",
     "pairs": [
      [
       "“The packing went wrong again.”",
       "“What happened last time?”"
      ],
      [
       "“To be honest I don’t trust the sizes.”",
       "“What makes you not trust them?”"
      ],
      [
       "“As long as the customer doesn’t ring early.”",
       "“What if he does ring early?”"
      ]
     ],
     "why": "“Again” points to an earlier time, “don’t trust” to a worry, and “as long as the customer doesn’t” to something she is afraid of. The packing room and the sizes themselves can wait."
    }
   ],
   "practice": [
    {
     "q": "At a birthday an uncle says: “I bought a caravan. From 1978.” You have no idea what to do with a caravan. You want to let him enjoy telling you about it. What do you ask?",
     "hint": "Which bit of his sentence sounds the proudest?",
     "options": [
      "“Isn’t an old caravan like that expensive to keep up?”",
      "“Are you still taking the caravan to France this year?”",
      "“From 1978! What has it got that a new one hasn’t?”",
      "“I know someone with a new caravan, do you know those makes?”"
     ],
     "answer": "“From 1978! What has it got that a new one hasn’t?”",
     "lintOk": "a light case; the key repeats his year on purpose, that is the hook",
     "why": "His year is the hook, because that is what he is proud of. Within a minute you hear about an orange curtain and a heater that still works. Especially the heater."
    }
   ],
   "situation": {
    "scene": "The sewing workshop, before the break. Vera holds up a sleeve. “Another half hour gone on this seam. As long as the fire brigade don’t ring before Monday.”",
    "ask": "Which hook do you pick, and how do you ask?",
    "model": "“As long as they don’t ring, you said. What is happening on Monday?” Then I wait.",
    "rubric": [
     "Your question uses one of her words",
     "You picked a hook with something behind it",
     "You asked one question and then went quiet"
    ]
   },
   "sayIt": "Put on a podcast, stop after a sentence and say which word you would take and which question you would ask with it.",
   "terms": [
    {
     "term": "hook word",
     "def": "A word from the other person’s sentence that you tie your next question to."
    },
    {
     "term": "own list",
     "def": "The questions you thought up in advance; good for when the talk dries up, not for while the other person is talking."
    }
   ]
  },
  {
   "id": "speak.talk.funnel",
   "gist": "Ask wide first, then narrow, then check; in danger or a hurry you start narrow straight away.",
   "title": "From wide to narrow",
   "pre": [
    {
     "q": "Stefan works in the kitchen of a zoo. “Something’s off with this morning’s feed.” There is no rush and you know nothing else. What do you ask first?",
     "hint": "How much of the story do you know already?",
     "options": [
      "“What did you notice about the feed this morning?”",
      "“Was the weight in the flamingos’ feed tub right?”",
      "“Was it the cook who took the wrong feed?”",
      "“So it went wrong this morning at the scales, right?”"
     ],
     "answer": "“What did you notice about the feed this morning?”",
     "why": "You know nothing yet, so you let him tell you first what he saw. The other three questions are about one thing you are guessing at. Guess wrong, and he says no, and you still know next to nothing."
    }
   ],
   "parts": [
    {
     "id": "broad",
     "title": "Start wide",
     "teach": [
      "Stefan, a keeper in the zoo kitchen: “The bird feed doesn’t add up.” You think: the scales.\n\nAsk wide first: “What happened this morning?” Let him finish.\n\nHe says: “The bags were mixed up, and the new lad had no list.” It wasn’t the scales.\n\nYou ask wide to hear what he thinks matters, before you pick what to go into."
     ],
     "why": [
      "Start narrow and you get an answer to your guess, and the rest stays put. Interviewers call this wide-to-narrow a funnel."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "precise",
     "model": {
      "id": "speak.talk.funnel.precise",
      "after": 0
     },
     "title": "Narrow, then check",
     "teach": [
      "Now you pick one piece: “Which list was missing?” That is narrow.\n\n“The flamingos’. And the new colleague gave them some of the penguins’.”\n\nLast, you check: say in one sentence what you heard and ask if it is right. “So the flamingos got penguin feed this morning, because the list wasn’t there. Is that right?”\n\nWide, narrow, check: that is the funnel."
     ],
     "why": [
      "After the wide question you have a lot, but not for sure. The narrow question sharpens it, and the check catches what you misheard before you act on it."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. Stefan: “That fish delivery man is a problem.” You: “What happens with the fish?” He: “He’s late, and then the seals have to wait.”",
      "ask": "What do you ask narrow now, and what do you check after?",
      "reveal": "Narrow: “What time does he usually come?” or “Which feeding time shifts then?” One of the two, not both at once.\n\nCheck: “So he comes after ten, and then the seals’ feeding moves. Is that right?”\n\nWhat you did not do: suggest another supplier straight away."
     },
     "ask": [
      "r1"
     ]
    },
    {
     "id": "aim",
     "title": "Find out, or make him think",
     "teach": [
      "Sometimes you want to know something: “Who fills the cart?” Sometimes you want him to think for himself: “What would have to go differently tomorrow for you?” That is a thinking question.\n\nDecide before you speak. If you already know the answer and want him to say it, it is not a thinking question but a question with your answer in it.\n\nIn “Coach, direct or delegate” you learn GROW: goal, where things stand, options, what will you do."
     ],
     "why": [
      "People who think it through come up with something from their own work. People who have to guess look for your answer and learn nothing."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "start",
     "title": "Sometimes you start narrow",
     "teach": [
      "A keeper shouts: “The gate of the monkey house is open!”\n\nNo wide start. Ask narrow and short: “Which gate? Is anyone inside?” And report it at once to the supervisor who is there. Danger comes before any order of questions.\n\nWith little time you also start narrow: the truck leaves in five minutes."
     ],
     "why": [
      "A wide question takes time. If someone can get hurt, that time isn’t there, and you need the place and the people first."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "round",
     "title": "Your own funnel",
     "teach": [
      "Now a round of Real life, on the shop floor. Ask your questions in order: wide, one narrow, check. Say them out loud, with a short silence between them."
     ],
     "why": [
      "The order has to sit in your mouth before you need it in a real conversation."
     ],
     "drill": {
      "id": "real",
      "promptId": "work:w05"
     },
     "ask": [
      "r5"
     ]
    },
    {
     "id": "coach",
     "title": "Let him think",
     "teach": [
      "A new keeper says: “I never know if I’ve got the portion right.” Ask him three questions out loud that make him think, wide to narrow. Wait after each one. Give no solution."
     ],
     "why": [
      "You may know the answer. If he finds it himself, it is his."
     ],
     "voice": {
      "kind": "free",
      "text": "A new keeper says: “I never know if I’ve got the portion right.” Ask on, wide to narrow.",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "noFix",
       "oneOpen"
      ]
     },
     "ask": [
      "r2",
      "c0"
     ]
    }
   ],
   "said": "What you may hear after a good funnel: “Yes, that’s it exactly.”",
   "recall": [
    {
     "q": "Stefan says: “Since the rebuild the kitchen hasn’t been running right.” There is no rush. What is your first question?",
     "hint": "What do you know already, and what not yet?",
     "options": [
      "“What has been different since the rebuild?”",
      "“What is wrong with the new kitchen layout?”",
      "“So it’s because of the rebuild. Is that right?”",
      "“How far do you have to walk with a cart now?”"
     ],
     "answer": "“What has been different since the rebuild?”",
     "why": "Wide first, with no guess in it. “What is wrong with the layout” starts with what too, but he said nothing about the layout. The walking is your idea as well. And you can only check once you have heard something."
    },
    {
     "q": "Stefan, a zookeeper, comes to you with a problem about the feed. Put your four sentences in a good order.",
     "kind": "order",
     "hint": "What do you end with, and why not start there?",
     "items": [
      "“What happened this morning?”",
      "“Which tub was with the flamingos?”",
      "“So the wrong tub was on the cart. Is that right?”",
      "“Right, then I know what I’m going to look into.”"
     ],
     "why": "Wide, narrow, check, and only then what you are going to do. Check before the narrow question and you are checking your guess."
    },
    {
     "q": "Stefan wants to get better at planning the feeding rounds. Which question makes him think?",
     "hint": "Which question can only he himself answer?",
     "options": [
      "“What time does your first round start?”",
      "“How would you feel about starting the rounds earlier?”",
      "“How will you be able to tell that a round went well?”",
      "“Who fills the cart for the first round?”"
     ],
     "answer": "“How will you be able to tell that a round went well?”",
     "why": "The start time and who fills the cart are facts: useful for you, but he doesn’t have to think about them. “How would you feel about starting earlier” sounds open, and your answer is already in it."
    },
    {
     "q": "You are teaching Stefan to think for himself, so you often ask him open questions. Now your supervisor calls: how much fish went through today? He is holding the line, and Stefan knows. What do you ask Stefan?",
     "hint": "Do you want him to learn, or do you want a number?",
     "options": [
      "“Where can you look up how much fish went through?”",
      "“How many kilos of fish did you use today?”",
      "“Tell me, how did it go with the fish today?”",
      "“Did more fish go through today than normal?”"
     ],
     "answer": "“How many kilos of fish did you use today?”",
     "why": "You want a number, and he has it. A thinking question costs time here and sounds like a test. If you ask whether it was more than normal, you get yes or no and still have no number. Let him look it up himself another time, when nobody is holding the line."
    },
    {
     "q": "A colleague runs in: “There’s ammonia on the floor by the cold room!” What do you do first?",
     "hint": "Can someone get hurt?",
     "options": [
      "You ask wide what happened by the cold room this morning",
      "You sum up what you heard and ask if that is right",
      "You ask what he would like to happen now",
      "You ask where and who is there, and warn the supervisor"
     ],
     "answer": "You ask where and who is there, and warn the supervisor",
     "why": "Someone can get hurt: place, people and report. A wide question, a summary or a thinking question takes time that isn’t there."
    },
    {
     "q": "A zookeeper tells you: the cold room has moved, carts collide in the corridor and the birds are fed too late. You want to know exactly what goes wrong with the birds. Which questions help? Select all that apply.",
     "kind": "all",
     "hint": "What do you not know exactly yet about the birds?",
     "options": [
      "“What else is going on in the kitchen, besides the birds?”",
      "“What time did the birds get their feed yesterday?”",
      "“So the cold room has to go back where it was. Is that right?”",
      "“Which cart gets to the birds last?”",
      "“Shall we arrange a separate cart for the birds?”"
     ],
     "answers": [
      "“What time did the birds get their feed yesterday?”",
      "“Which cart gets to the birds last?”"
     ],
     "why": "You now know what is going on, so you ask further about one thing: what time, or which cart. He didn’t say the cold room has to go back, so you can’t sum that up either. A separate cart is your solution, and you don’t even know yet how late “too late” is."
    }
   ],
   "practice": [
    {
     "q": "Stefan, a zookeeper, complains: in the mornings one penguin eats herring from the left tub and nowhere else. You know nothing more and want to hear his whole story. Which question do you ask?",
     "hint": "Does that question start with his story or with the tub?",
     "options": [
      "“Does the right tub have a different kind of herring?”",
      "“Does he eat the right tub too once the left is empty?”",
      "“What happens when you feed him in the morning?”",
      "“So he only wants the left one, is that exactly right?”"
     ],
     "answer": "“What happens when you feed him in the morning?”",
     "lintOk": "a light case; the key is the only wide question",
     "why": "Wide first. Maybe someone stands next to the right tub in the mornings whom he can’t stand. Penguins have office politics too."
    }
   ],
   "situation": {
    "scene": "The zoo kitchen, half past eight. Stefan: “The feed for the reptiles is wrong again.” You have ten minutes and nobody is in danger.",
    "ask": "Which three questions do you ask, and in what order?",
    "model": "“What went wrong with the feed this morning?” Then: “Which tub was it?” Then: “So the tortoises got the lizards’ feed. Is that right?”",
    "rubric": [
     "You started wide, not at your own guess",
     "Your narrow question was about one thing",
     "You ended with a check"
    ]
   },
   "sayIt": "Pick a complaint you heard today. Say your wide question, your narrow question and your check out loud.",
   "terms": [
    {
     "term": "funnel",
     "def": "The order wide, narrow, check: everything open first, then one thing, then making sure you have it right."
    },
    {
     "term": "thinking question",
     "def": "A question that makes the other person think for themselves, without your answer already in it."
    }
   ]
  },
  {
   "id": "speak.talk.upward",
   "gist": "Say briefly why you are asking, ask one question and stay quiet; hand a half answer back.",
   "title": "A hard question upwards",
   "pre": [
    {
     "q": "The sponsor of your project has said nothing about the budget for three weeks. The team keeps asking you about it. You have just got her alone. You want a clear answer and no quarrel. How do you start?",
     "hint": "What does she not know about why you are asking?",
     "options": [
      "“Has the budget been scrapped or not?”",
      "“Some people are worried about money.”",
      "“Shall I just estimate the budget myself?”",
      "“The team asks me: what about the budget?”"
     ],
     "answer": "“The team asks me: what about the budget?”",
     "why": "She first hears why you are asking, and then the question itself. “Scrapped or not?” sounds like an attack. If you say that people are worried, you ask nothing, and you may get no answer either."
    }
   ],
   "parts": [
    {
     "id": "reason",
     "title": "The reason first",
     "teach": [
      "Margriet is sponsor at a housing association. You want to know if the money for phase two is coming. Ask it bare and she thinks: who has been talking?\n\nGive your reason first, one true sentence: “The builder has to order materials on Friday.” Then the question: “Is the money for phase two coming?”\n\n“Humble consulting: a Level 2 relationship” has more about really asking."
     ],
     "why": [
      "Without a reason she fills one in herself, often a worse one than the real one. With a true reason she knows what you will do with the answer."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "place",
     "title": "Alone or in the meeting",
     "teach": [
      "Pick the place by what you need.\n\nDoes everyone at the table need the answer, and can she give it there? Then in the meeting.\n\nIs it about something she still has to decide, or could it put her on the spot in front of others? Then in private.\n\nIf she has just told you something in confidence, you don’t bring it into the group yourself."
     ],
     "why": [
      "In front of an audience people have to save face. Then you are more likely to get the safe answer than the real one."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "quiet",
     "model": {
      "id": "speak.talk.upward.quiet",
      "after": 0
     },
     "title": "One question, then nothing",
     "teach": [
      "You have asked it. Now comes the hardest count.\n\nDon’t fill the silence with: “…or maybe it’s too early, I understand that too.” That hands her the way out she didn’t need.\n\nLook at her and wait. In “Silence as an instrument” you practise that silence with your voice."
     ],
     "why": [
      "If you make your own question smaller, you usually get the small answer. She is thinking, and her thinking time is not your discomfort."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. Margriet walks to the car park with you. You: “The residents hear the schedule on Friday. What do I say about the balconies?” She stops by her car and looks at the ground. Three counts. Four.",
      "ask": "What do you do now, and what don’t you do?",
      "reveal": "You wait. You don’t say “Never mind” and you offer no proposal of your own.\n\nAfter six counts she says: “The balconies aren’t in yet. I want to tell them that myself.”\n\nYou give it back: “So not in Friday’s schedule, and you tell them yourself. Is that right?”\n\n“Yes. And thanks for asking me first.”"
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "noanswer",
     "title": "When she doesn’t answer",
     "teach": [
      "She says: “I won’t get ahead of that.” Ask once, smaller: “When will you know?” Then it is done for now.\n\nOr she gives a half answer: “It runs on until the summer.” Say what you have and ask the rest: “Until the summer, then. Who decides what comes after?”\n\nDon’t push three times in a room. Agree a moment."
     ],
     "why": [
      "A half answer is not a no. If you don’t hand it back, you will carry the whole answer to your team with a hole in it."
     ],
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Margriet answers",
     "teach": [
      "You have just asked whether the money for phase two is there. Tap “Hear it” and look away. React to what she says: hand a half answer back and ask the rest. Then she says something else."
     ],
     "why": [
      "The first one sounds like an answer. The second is half one. You practise hearing both."
     ],
     "voice": {
      "kind": "reply",
      "text": "You have just asked the sponsor whether the money for phase two is there. This is what she says.",
      "lines": [
       "Good question. We’re in a busy spell, so I don’t want to get ahead of that now.",
       "Look, we can pay for the first two blocks of flats. The rest is up to the board."
      ],
      "earFirst": true,
      "after": "The first line sounded like an answer, but there was none in it. The second was half: there is money for two blocks. Still open: what happens to the rest, and when the board decides.",
      "seconds": 45,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "oneOpen",
       "thenQuiet"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "What you may hear after a good question upwards: “I hadn’t thought about that one myself.”",
   "recall": [
    {
     "q": "The director has chosen new opening hours without saying why. You have to explain it to residents, so you drop by her office. She should not think you are criticising. What do you say first?",
     "hint": "Which one tells her what you will do with the answer?",
     "options": [
      "“I have to explain it to residents. What is the reason?”",
      "“Why did those opening hours get changed like that?”",
      "“Lots of people find the new times really awkward.”",
      "“Wouldn’t it be better to turn the hours back?”"
     ],
     "answer": "“I have to explain it to residents. What is the reason?”",
     "why": "First what you need it for, then one question. “Why” with no reason sounds like criticism. Saying what people think, or what you want undone, isn’t asking."
    },
    {
     "q": "Your director is in the team meeting this afternoon. Which questions do you save for a private moment? Select all that apply.",
     "kind": "all",
     "hint": "Who may not hear it yet, and who could be put on the spot?",
     "options": [
      "Which day the builder starts this spring",
      "When the merger starts that she told you about in confidence yesterday",
      "Who answers the team phone in summer",
      "Why her own budget proposal was turned down",
      "Whether the team gets a day off after Ascension Day"
     ],
     "answers": [
      "When the merger starts that she told you about in confidence yesterday",
      "Why her own budget proposal was turned down"
     ],
     "why": "What was told in confidence you don’t bring into the group. She would rather not discuss a rejected proposal with everyone there. The builder, the phone and the day off are for the whole team, and she can simply answer them."
    },
    {
     "q": "You ask your director: “Do we get the extra person in January?” She looks out of the window and says nothing for five seconds. You really need that person in January. What do you do?",
     "hint": "What happens to her answer if you talk now?",
     "options": [
      "You add that the person could also start in February",
      "You wait and keep looking at her until she speaks",
      "You say you quite understand if it can’t be done now",
      "You explain once more why you need that person"
     ],
     "answer": "You wait and keep looking at her until she speaks",
     "why": "She is probably thinking about your question. If you wait, an answer will come. Mention February yourself, or say you understand, and you give January away before she has said anything. And with more explaining you interrupt her thinking."
    },
    {
     "q": "You ask the director about the budget. She says: “I don’t want to get ahead of that now.” Your team is waiting for it, so you don’t want to leave empty-handed. What is the best next sentence?",
     "kind": "best",
     "hint": "What can you still get from her?",
     "options": [
      "“I understand. I’ll ask again at the next meeting, then.”",
      "“Come on, you must know whether it’s going ahead or not?”",
      "“Just tell me whether it will probably be yes or no.”",
      "“When can I come back to you on it? The team keeps asking.”"
     ],
     "answer": "“When can I come back to you on it? The team keeps asking.”",
     "close": "“I understand. I’ll ask again at the next meeting, then.”",
     "why": "You ask smaller: a moment instead of the answer, and she picks it. “I’ll ask again” is polite, and enough if you know it will be settled by then. Here she may still not know. Pushing only makes her more careful."
    },
    {
     "q": "You asked the director whether the extra fitter will be there in March and in May. Answer: “March is sorted.” Which sentence takes this in and asks the rest?",
     "hint": "What did she say, and what didn’t she?",
     "options": [
      "“So March is settled. What is still needed for May?”",
      "“Great, then I’ll put him down for March and May.”",
      "“Shame, then we’ll do May without an extra fitter.”",
      "“Clear. Then I’ll tell the team it’s sorted.”"
     ],
     "answer": "“So March is settled. What is still needed for May?”",
     "why": "She said nothing about May: no yes and no no. Fill in either one and you promise the team something she didn’t say. And with “clear” you walk off with a half answer."
    },
    {
     "q": "You want to ask your director something awkward, for instance whether your department is going to disappear. Put the steps in the right order.",
     "kind": "order",
     "hint": "What must she know before the question arrives?",
     "items": [
      "Choose whether to ask alone or in the meeting",
      "Say in one sentence why you are asking",
      "Ask one question and then go quiet",
      "Repeat what you did hear and ask for the rest or a time"
     ],
     "why": "The place first, because the answer depends on it. Then the reason, then the question, and only after the silence what you do with the answer."
    }
   ],
   "practice": [
    {
     "q": "Your mother-in-law is coming for Christmas dinner. Last year she found the turkey dry. You are doing the shopping tomorrow. You want to know what she would most like on her plate. What do you ask her?",
     "hint": "What do you know after her answer, and what not yet?",
     "options": [
      "“I’m making salmon this year. You like that too, don’t you?”",
      "“Was the turkey too dry last year? You can be honest with me.”",
      "“I’m doing the shopping tomorrow. What do you like at Christmas?”",
      "“I’ll surprise you this year. Is there anything you really hate?”"
     ],
     "answer": "“I’m doing the shopping tomorrow. What do you like at Christmas?”",
     "why": "She knows why you ask, and she can answer anything. Asking what she hates is handy if you want to surprise her, but then you still don’t know what she likes best. With salmon you have already chosen. If she says “oh, anything”: that is a half answer."
    }
   ],
   "situation": {
    "scene": "A meeting with Margriet, the sponsor. The residents’ evening is on Thursday, and nobody knows if the new lifts are going ahead. The two of you stay behind afterwards.",
    "ask": "What do you say, and what do you do then?",
    "model": "“On Thursday the residents will ask about the lifts, so I don’t want to promise anything untrue. Are they going ahead?” Then I wait. If she says: “I don’t know yet”, I ask when she will.",
    "rubric": [
     "Your reason is one sentence before your question",
     "You ask one question and then go quiet",
     "You ask for a moment if she doesn’t answer"
    ]
   },
   "sayIt": "Which question are you a bit afraid to ask your manager? Say your reason out loud, then the question.",
   "terms": [
    {
     "term": "reason first",
     "def": "Saying in one sentence why you are asking, before you ask."
    },
    {
     "term": "half answer",
     "def": "An answer that covers part of your question; you hand it back and ask the rest."
    }
   ]
  },
  {
   "id": "speak.talk.opener",
   "gist": "Small talk is a hello: start from what you can both see, give one thing about yourself and ask one question back.",
   "title": "A first sentence",
   "pre": [
    {
     "q": "Someone you have seen once before is standing at the coffee machine. You want to say something, but nothing clever comes to mind. What do you do?",
     "hint": "What does that first sentence actually have to achieve?",
     "options": [
      "You wait until you think of something that is really worth saying",
      "You say something ordinary about what you can both see, like the queue",
      "You ask what she does and how her department is organised",
      "You nod and take out your phone, so she need not do anything"
     ],
     "answer": "You say something ordinary about what you can both see, like the queue",
     "why": "It does not have to be clever. An ordinary sentence about the queue shows that you have noticed her, and it is easy to say something back. Asking how her whole department is organised is a lot at the coffee machine."
    }
   ],
   "parts": [
    {
     "id": "greeting",
     "title": "Small talk is a hello",
     "teach": [
      "You have been at a town hall for a few weeks. Nel from the permits desk is in the coffee corner. “Oh, you again.”\n\nShe does not want to know how long your contract runs. She is saying hello, with a few extra words. You say hello back.\n\nThat first sentence is your opener. It does not have to deliver anything: no information, no impression, no plan. “Is it still raining?” wins no prizes, and it does not need to."
     ],
     "why": [
      "In a study of 151 employees over fifteen working days, small talk lifted people’s mood and also distracted them (Methot and others, 2021). So do it. Keeping it short is our own advice."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "see",
     "title": "Start with what you see",
     "teach": [
      "Where does that sentence come from? Look around. The queue, the rain, the printer, a box of pastries. You can both see it, so she has nothing to explain.\n\n“That machine is really thinking it over today.”\n\nBetter about things than about her. “You look tired” is also something you see, but now she has to account for herself to someone she does not know."
     ],
     "why": [
      "From practice: something happening in front of you both needs no background. The other person can join in with three words."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "detail",
     "model": {
      "id": "speak.talk.opener.detail",
      "after": 0
     },
     "title": "One thing about you, then back",
     "teach": [
      "After the opener you give something small of yourself, a detail of your own: “I came by bike, which was a mistake.” Then one question back: “Did you get caught too?”\n\nThe detail gives her something to react to. The question shows that this is not only about you.\n\nKeep it small. One detail is enough; save your life story for a long train ride. And one question, not a list."
     ],
     "why": [
      "Only asking soon feels like an intake. Only telling feels like broadcasting. With one of each, she can choose how far to join in."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "short",
     "title": "Short is not a no",
     "teach": [
      "“Mm,” says Nel, and she looks at her screen again. You think: that was silly of me.\n\nProbably not. Maybe she has an angry applicant on her mind, or it is her first cup. A short answer is no rejection.\n\nLeave it there: a nod, “have a good one”, and walk on. Tomorrow you say good morning again. No repairing it with three more questions, and no asking whether you did something wrong."
     ],
     "why": [
      "After a first conversation, people often think the other person liked them less than they really did (Boothby and others, 2018). Your own verdict afterwards is a harsh one."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is invented. The coffee corner, Monday. The beans have run out.\n\nYour first idea: say nothing, you only know Nel by sight.\n\nWhat you say: “No beans. I was really counting on those. Is tea the safe option?”\n\n“Mm. They come Tuesday,” says Nel, and walks off.\n\nYou do not follow her. On Wednesday she is there again. “So, beans?” she says. “Come on, I know a better machine.”"
     },
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "round",
     "title": "Now out loud",
     "teach": [
      "One round of Small talk. Someone you hardly know is at the coffee machine, and they start.\n\nAnswer, add one thing about yourself and end with one question. Say it the way you would say it there: holding a cup, not standing behind a lectern."
     ],
     "why": [
      "In your head an answer like this is finished at once. Out loud you notice it has grown three times as long as you planned."
     ],
     "drill": {
      "id": "smalltalk",
      "promptId": "scenario:s01"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "What you may hear when it clicks: “Oh, you too?”",
   "recall": [
    {
     "q": "In the kitchen corner Nel says: “Oh, you’re here again.” You just want to be friendly. Which answer fits?",
     "hint": "Is this a question that needs an answer?",
     "options": [
      "“Yes, according to my contract I am here until the end of March.”",
      "“Morning! Yes, me again. The coffee here is starting to grow on me.”",
      "“Yes! So how many applications are sitting with you people now?”",
      "“Yes, meeting at nine, then interviews, then the steering group.”"
     ],
     "answer": "“Morning! Yes, me again. The coffee here is starting to grow on me.”",
     "lintOk": "the word list misses the link; every option is something a colleague would really say",
     "why": "She says hello, you say hello back. Your end date answers a question nobody asked. The applications can wait for your interview. And your diary is mainly exciting to you."
    },
    {
     "q": "It is pouring outside. A member of staff you do not know has wet hair, and there is a cake on the table. Which sentence starts from what you both see and is not about her?",
     "hint": "What are you both looking at?",
     "options": [
      "“You got properly soaked, didn’t you? Did you come far on your bike?”",
      "“I heard there is a new system coming. Are you already working with it, then?”",
      "“That cake is not there for nothing. Do you know whose birthday it is?”",
      "“Good, I’ve caught you by the cake. I’m here about the service desks.”"
     ],
     "answer": "“That cake is not there for nothing. Do you know whose birthday it is?”",
     "why": "The cake is on the table for both of you. You can see her wet hair too, but that is about her. The new system and your desks are about work that is not in sight: she has to switch her mind to it first. Cake is safe. Also tasty."
    },
    {
     "q": "Nel asks: “So, finding your way around here?” You are both waiting for hot water. Which answer turns it into a chat?",
     "hint": "What does Nel get to carry on with?",
     "options": [
      "“Yes, it’s fine. Everyone here is very kind to me.”",
      "“First I was at a bank, then two years in health care, and here since May.”",
      "“Not bad. How long have you worked here, in what role and for whom?”",
      "“Nearly. Yesterday I hunted ten minutes for the loo. Did you, at first?”"
     ],
     "answer": "“Nearly. Yesterday I hunted ten minutes for the loo. Did you, at first?”",
     "why": "A small story of your own and one question. “Fine” is polite and that ends it. Your career is a long story for a cup of tea. Three questions at once sound like a form."
    },
    {
     "q": "You tell Nel the soup looks good. She says “Mm” and looks at her phone again. You want to keep things pleasant between you. What do you do?",
     "hint": "What do you really know now about what she thinks of you?",
     "options": [
      "You leave it, and greet her just as cheerfully tomorrow",
      "You ask one more thing, about her weekend, to make up for it",
      "You ask if you are bothering her, so that is cleared up at once",
      "You stop speaking to her from now on, as she clearly prefers"
     ],
     "answer": "You leave it, and greet her just as cheerfully tomorrow",
     "lintOk": "the word list misses the link; every option is something a colleague would really say",
     "why": "One “mm” says little: she may be reading something annoying. Another question now costs her effort, and “am I bothering you?” forces her to reassure you. Silence for ever is a big result of one bowl of soup."
    },
    {
     "q": "By the lift you ask Nel how things are. “Busy,” she says, without looking up. You want to stay friendly and not hold her up. What do you do? Select all that apply.",
     "kind": "all",
     "hint": "Which reactions leave her nothing more to do?",
     "options": [
      "You say “Good luck with it” and walk on",
      "You explain that you were just showing some interest",
      "Tomorrow you simply say good morning again",
      "You keep asking what is so busy, until she opens up",
      "You ask the person next to her what she has against you"
     ],
     "answers": [
      "You say “Good luck with it” and walk on",
      "Tomorrow you simply say good morning again"
     ],
     "why": "The door stays open and it costs her nothing. Explaining, pressing and asking around turn one busy moment into something she has to deal with."
    },
    {
     "q": "At the lunch table a man from the client, whom you hardly know, asks: “Good weekend?” You want to turn it into a chat. What is the best answer?",
     "kind": "best",
     "hint": "For each answer, check what he can do with it.",
     "options": [
      "“Yes, fine, nothing special. And you, where did you go and who with?”",
      "“I put a cupboard together on Saturday and ended up with four screws left.”",
      "“I built a cupboard and had four screws left over. Been doing any DIY?”",
      "“Yes, sure. Have you seen Friday’s minutes yet? There was something in there for us.”"
     ],
     "answer": "“I built a cupboard and had four screws left over. Been doing any DIY?”",
     "close": "“I put a cupboard together on Saturday and ended up with four screws left.”",
     "lintOk": "the word list misses the link; every option is something a colleague would really say",
     "why": "The screws are something to laugh about, and the question hands him the turn. Without a question it works too if you know each other already. Someone from the client then has to work out whether he may join in."
    }
   ],
   "practice": [
    {
     "q": "Four places, four first sentences. Which sentence starts from what you can both see there? Match them.",
     "kind": "match",
     "hint": "In each sentence, find the thing being looked at.",
     "pairs": [
      [
       "The coffee machine beeps and does nothing",
       "“I think it wants attention first.”"
      ],
      [
       "The meeting room is still locked",
       "“Which of us has not got the key?”"
      ],
      [
       "There is a box of filled cakes",
       "“Somebody is celebrating, or making up for something.”"
      ],
      [
       "The printer is flashing red",
       "“I hardly dare look which tray it is.”"
      ]
     ],
     "why": "None of the four is funny enough for television, and it need not be. Each points at something the other person already sees, and anyone can answer that."
    }
   ],
   "situation": {
    "scene": "The coffee corner, quarter past eight. A note on the machine says: “Out of order.” A woman you have never spoken to is filling a glass with tea.",
    "ask": "What do you say to her?",
    "model": "“I already know that note, and I have only been here a week. Is tea the standard emergency plan?”",
    "rubric": [
     "You start from something you can both see",
     "There is one small thing about yourself in it",
     "You end with one question she can answer briefly"
    ]
   },
   "sayIt": "Pick someone you will see tomorrow and hardly know. Picture what is around you both and say your first sentence out loud.",
   "terms": [
    {
     "term": "opener",
     "def": "Your first sentence to someone. It is a hello and does not have to deliver anything."
    },
    {
     "term": "detail of your own",
     "def": "A small, concrete thing about yourself that the other person can react to."
    }
   ]
  },
  {
   "id": "speak.talk.exit",
   "gist": "Give the other person something to carry on with, take up what he offers, and stop with one friendly line and a true reason.",
   "title": "Keep talking, stop nicely",
   "pre": [
    {
     "q": "At a drinks do you have been talking to someone for ten minutes. Your train leaves in a quarter of an hour. How do you best round off the conversation?",
     "hint": "After you have done it, what does he know about why you left?",
     "options": [
      "You wait for a silence and then calmly move on",
      "You say you still need a quick word with a colleague",
      "You say your train is leaving, and that you enjoyed it",
      "You say: “Well, I’d better be going then”"
     ],
     "answer": "You say your train is leaving, and that you enjoyed it",
     "why": "With one honest sentence he knows why you are leaving, and that it isn’t about him. “I’d better be going” is polite, but he may think you found him boring. And the colleague is an excuse: a moment later he sees you walk out with your coat on."
    }
   ],
   "parts": [
    {
     "id": "offer",
     "title": "Throw out a hook",
     "teach": [
      "Pieter works in the test lab of a cable factory. At lunch he asks: “Good weekend?” If you say “fine”, he has to think up something new himself.\n\nTry: “Fine, the kitchen is gone. I have never been so pleased to see a canteen.”\n\nNow he can choose: the kitchen, the DIY, the canteen. That is how you throw out a hook: you put something in your answer that the other person can carry on with. One is enough. A building report with photos is a lecture."
     ],
     "why": [
      "An answer with nothing in it leaves all the work to the other person. He has to pull the next question out of thin air, and cannot do that for long."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "take",
     "title": "Take up what he offers",
     "teach": [
      "Pieter does it too: “DIY, yes. I have a caravan that thinks up something new every spring.”\n\nThat is where you go: “What has it come up with this year?”\n\nNot back to your own kitchen, and not suddenly the test plan. What he brings up himself, he usually likes to talk about. So you need nothing clever: the subject is already on the table, next to his sandwich."
     ],
     "why": [
      "He picked that caravan himself. He did not pick a subject out of your head, and he may have nothing to say about it."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "stop",
     "model": {
      "id": "speak.talk.exit.stop",
      "after": 0
     },
     "title": "One closing line, true reason",
     "teach": [
      "A chat is allowed to run out. End it yourself with a closing line: something kind about what he told you, plus why you are going. “I have to be at the test bench at one. Good luck with that caravan.”\n\nUse the real reason. Someone who says “just getting coffee” and sits down at his desk gets seen. Nothing special to do? “I’d better get back to it” is true enough.\n\nThen actually go."
     ],
     "why": [
      "In a study of 932 conversations, almost none stopped at the moment both people wanted (Mastroianni and others, 2021). They did not know it of each other either. So somebody has to say it."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is invented. Friday, the canteen. Pieter: “So, getting the hang of all these cables?”\n\nYour first idea: “Yes, fine.”\n\nWhat you say: “I can spot a drum now. On Monday I could not.”\n\nPieter grins. “Wait till you have had to wind one back by hand. I did that for a whole summer.”\n\nYou take it up: “A whole summer? Where was the motor?”\n\n“That was me.”\n\nTen minutes later: “My train goes at half past four. I will never look at those drums the same way.”"
     },
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "At the table",
     "teach": [
      "One round of Small talk, at a client dinner. The plant manager sits next to you and starts.\n\nAnswer with one hook in it. Keep it short enough for a man holding a fork, and then give him the turn."
     ],
     "why": [
      "At a table he cannot walk away. After a short answer he chooses whether to ask more; after three minutes he has no choice left."
     ],
     "drill": {
      "id": "smalltalk",
      "promptId": "scenario:s02"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "say",
     "title": "Just the closing line",
     "teach": [
      "Now you practise the ending. Pieter has been talking about his allotment and its slugs for a quarter of an hour, and you have a train to catch.\n\nRecord your closing line: something of his in it, the real reason, and then nothing more. No “well then”, no sorry, no second goodbye."
     ],
     "why": [
      "If you keep talking after your closing line, you open the conversation again. Then you have to say goodbye twice, which is harder."
     ],
     "voice": {
      "kind": "free",
      "text": "Pieter has been talking about his allotment and the slugs for fifteen minutes. Your train leaves at a quarter to five.",
      "seconds": 15,
      "measure": [
       "pace",
       "endings"
      ],
      "check": [
       "hisWord",
       "thenQuiet"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "What you may hear after a good closing line: “Off you go. The rest next week.”",
   "recall": [
    {
     "q": "A buyer at the cable plant asks: “So, how was your holiday?” Which answer gives them something to ask more about?",
     "hint": "After which answer does he know at once what to ask?",
     "options": [
      "“Very good, I properly recovered. Nice and quiet, thanks.”",
      "“Good. We went camping and the first night my mattress floated off.”",
      "“Good. Monday Lyon, Tuesday Avignon, Wednesday the coast, then Nice.”",
      "“Good, thank you very much. But now back to work, because there is plenty waiting.”"
     ],
     "answer": "“Good. We went camping and the first night my mattress floated off.”",
     "why": "One floating mattress makes you want to know more. “Nice and quiet” is kind and dead. The whole route is a travel report with no gap to jump into. “Back to work” closes it."
    },
    {
     "q": "Pieter says: “Quiet weekend. Just Saturday on a steam train with the kids.” You want to turn it into a nice chat. What do you say?",
     "hint": "Which of his words is the liveliest?",
     "options": [
      "“How nice. We went to the DIY store on Saturday.”",
      "“Good. Did you get a chance to look at Friday’s readings?”",
      "“A real steam train? Who liked it most, you or them?”",
      "“Lovely. And did you do anything else this weekend?”"
     ],
     "answer": "“A real steam train? Who liked it most, you or them?”",
     "why": "You stay with what he put on the table himself. The DIY store moves it to you, the readings move it to work. And “anything else” says the train was not enough."
    },
    {
     "q": "At a drinks do you have been talking to a man about his sailing boat for twenty minutes. Nobody is waiting for you, but you want to see the rest of the room. You want to be honest and not offend him. What do you say?",
     "hint": "Which sentence will still stand up tomorrow?",
     "options": [
      "“Lovely boat. I am going to do a round of the room. Fair winds!”",
      "“I’ll just get myself a drink. Stay there, I’ll be right back.”",
      "“I see my colleague waving, she needs me rather urgently.”",
      "“Well, there you are. It is nearly six o’clock already, eh.”"
     ],
     "answer": "“Lovely boat. I am going to do a round of the room. Fair winds!”",
     "lintOk": "the word list misses the link; every option is something a colleague would really say",
     "why": "Doing a round of the room is allowed, that is what drinks are for. The drink and the waving colleague are made up, and he can see that. With “nearly six” he has to guess what you mean."
    },
    {
     "q": "In the corridor your client is telling you with enthusiasm about her new kitchen. Your meeting starts in three minutes. What is the best thing to do?",
     "kind": "best",
     "hint": "What does she know after your sentence, and what doesn’t she?",
     "options": [
      "You listen until she has finished, then hurry to your meeting",
      "You say: “I have to run, sorry!” and walk on",
      "You say: “Lovely! We must talk about this another time.”",
      "You say: “My meeting is about to start. Enjoy the kitchen!”"
     ],
     "answer": "You say: “My meeting is about to start. Enjoy the kitchen!”",
     "close": "You say: “I have to run, sorry!” and walk on",
     "why": "She hears why you are going and that you listened. “Sorry, got to run” is honest, and enough if you are already late, but then she doesn’t know whether you heard her story. “Another time” sounds warm, but it is a promise, and she doesn’t know you have to go."
    },
    {
     "q": "Someone asks: “Done anything fun?” Which answers give him something to carry on with? Select all that apply.",
     "kind": "all",
     "hint": "Can you think of a follow-up question other than “such as?”",
     "options": [
      "“Played hockey. We were ready at half past eight and the umpire was not.”",
      "“No, nothing much really, it was fairly quiet.”",
      "“Made my gran’s soup. She must never hear about it.”",
      "“Yes, sure, it was a perfectly good weekend. And you?”",
      "“Oh, just a weekend, you know how it is, over before you know it.”"
     ],
     "answers": [
      "“Played hockey. We were ready at half past eight and the umpire was not.”",
      "“Made my gran’s soup. She must never hear about it.”"
     ],
     "why": "The umpire and the soup raise a question by themselves. “And you?” hands back the turn with nothing attached, so the other person starts from scratch."
    },
    {
     "q": "After work Pieter is telling you about the catfish in his aquarium. Your bike is at the repair shop, which closes at five. You want to be honest, and warm as well. What do you say?",
     "hint": "Hold each sentence against the two things you know.",
     "options": [
      "“I have to go, I have still got loads to do. See you soon!”",
      "“The bike shop shuts at five. Give the catfish my regards.”",
      "“Nice, that aquarium! I need to make a call, back in a minute.”",
      "“I have to go to the bike shop. Sorry for interrupting you.”"
     ],
     "answer": "“The bike shop shuts at five. Give the catfish my regards.”",
     "why": "You give the real reason, and something of his: that way he knows you listened. “Sorry for interrupting you” is honest too, but turns an ordinary goodbye into something awkward. “Loads to do” sounds like an excuse, and “back in a minute” is one."
    }
   ],
   "practice": [
    {
     "q": "The plant manager comes to stand next to you at the gate and asks how you are getting on. A short chat follows, and you end it. Put it in the right order.",
     "kind": "order",
     "hint": "Which line cannot exist without someone else’s line before it?",
     "items": [
      "“Not bad. I did just get lost among the cable drums.”",
      "“Lost? Last year a courier wandered round here for half an hour.”",
      "“Half an hour! Did the parcel make it?”",
      "“I have to get on to the test lab. If I can find it.”"
     ],
     "why": "You throw out getting lost, he comes back with the courier, you take him up, and you close with something from the chat itself. As far as is known, the courier got out."
    }
   ],
   "situation": {
    "scene": "After your presentation you are at the coat rack with a production manager. He says: “I’m off tomorrow. The shed at last.” Your lift leaves in two minutes.",
    "ask": "What do you say about his shed, and how do you close?",
    "model": "“A day off with a shed. Is that tidying up or knocking down?” And after his answer: “My lift is waiting. I hope you find the floor again.”",
    "rubric": [
     "Your first sentence picks up the shed",
     "You give the real reason you are going",
     "Your goodbye is short and then you leave"
    ]
   },
   "sayIt": "Someone asks tomorrow how your weekend was. Say out loud now a two-sentence answer with one hook in it.",
   "terms": [
    {
     "term": "throw out a hook",
     "def": "To put something in your answer that the other person can ask about or carry on with."
    },
    {
     "term": "closing line",
     "def": "The sentence that ends a chat: something friendly and the real reason you are going."
    }
   ]
  },
  {
   "id": "speak.talk.floor",
   "gist": "First read the place and the hands, ask about the work you can see, and stay the same on the shop floor and upstairs.",
   "title": "On the floor and in the boardroom",
   "pre": [
    {
     "q": "First day at a glass factory. An operator is taking bottles off a moving belt and checking them. He does not know you. When do you start a chat?",
     "hint": "Look from his side: what does your sentence cost him now?",
     "options": [
      "At once, or he will think you are standing there checking on him",
      "When he looks up or the belt stops, and then briefly",
      "At the end of his shift, then you are sure not to disturb him",
      "As soon as you are beside him, loud enough to carry over the belt"
     ],
     "answer": "When he looks up or the belt stops, and then briefly",
     "lintOk": "the word list misses the link; every option is something a colleague would really say",
     "why": "He needs his eyes and hands for the bottles, so a conversation disturbs him now. When the belt stops or he looks up, he has a moment. At the end of his shift he probably wants to go home."
    }
   ],
   "parts": [
    {
     "id": "place",
     "title": "Read the place first",
     "teach": [
      "On the shop floor a chat works differently from one at the coffee machine. Look first. How loud is it? What is he doing? How much time is there?\n\nAnd who is coming to whom? You walk into his workplace, so you are the guest. Say who you are and what you are there to do. At the coffee machine he chose to stand there and can walk off. At his own machine he cannot."
     ],
     "why": [
      "Someone working at a moving belt cannot leave when you start. All he can do is put up with you standing there."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "hands",
     "title": "Watch his hands",
     "teach": [
      "Aziz checks bottles at the end of the cooling tunnel. Every few seconds he picks one up. No question now.\n\nA good moment: the belt has stopped, he looks up himself, or his hands are empty. In doubt: “Is this a good time?” A no is fine: “I’ll come back later.”\n\nDanger is a separate matter. If someone could get hurt, you warn him at once and fetch the supervisor on the floor."
     ],
     "why": [
      "A bottle he misses while answering you can end up with the customer. Your question can wait ten minutes."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "curious",
     "model": {
      "id": "speak.talk.floor.curious",
      "after": 0
     },
     "title": "Curious without prying",
     "teach": [
      "Ask about what is happening in front of you: “What are you looking for in a bottle like that?” He knows all about it and you know nothing, and you may let that show.\n\nLeave out for now: who does sloppy work, what he earns, how things are at home, and what he thinks of his boss. If you write something down, say what it is for and whether his name goes with it. If you do not know, say so, and find out."
     ],
     "why": [
      "Questions about people make him wonder what you will do with the answer. With a question about the bottle in his hand he can see that at once."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is invented. You stand at the inspection point with a folder under your arm. Aziz holds a bottle to the lamp and throws it in the glass bin. He is wearing earplugs. You want to know why that bottle had to go, and whether it happens often.",
      "ask": "What do you do now, and what do you say later?",
      "reveal": "Now: a nod, nothing more. His hands are busy and he cannot hear you well.\n\nWhen the belt stops: “I am here this week from the consultancy. Is this a good time? How could you tell that bottle was no good?”\n\nAziz picks up the next reject and holds it to the lamp. “Bubble in the neck. No, there. You look as if you are about to taste wine.”\n\nHow often it happens, you ask later. With your pen ready, it sounds like a count of his mistakes."
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "same",
     "title": "The same upstairs and down",
     "teach": [
      "With the director you often have an appointment, a room and twenty minutes. Your sentences are about other things and get to the core sooner.\n\nYou do not change: the same you. No copied accent on the floor, no pretend love for their football club, and no sudden grand words upstairs. Say nothing on the floor about management that you would not say upstairs, and the other way round."
     ],
     "why": [
      "The floor and the board talk to each other too. Someone with two stories gets found out one day, and then loses his credit in both rooms."
     ],
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "round",
     "title": "The first operator",
     "teach": [
      "Now a round from the real world: your first day at a new client, and you speak to an operator.\n\nFirst think where she is standing and what her hands are doing. Then say your first sentences out loud: who you are, why you are there, and your question.\n\nThe task asks what annoys her. About the work is fine, about people is not. Start from something you can see, and keep your question small. If she says nothing, that is fine too."
     ],
     "why": [
      "On paper a first question like this looks ordinary. Out loud you hear whether it is a question or an inspection."
     ],
     "drill": {
      "id": "real",
      "promptId": "work:w22"
     },
     "ask": [
      "r5"
     ]
    },
    {
     "id": "say",
     "title": "Now for the director",
     "teach": [
      "Same morning, different place. The director is next to you at the lift and has two minutes.\n\nRecord what you say: something you saw this morning, and one question that can get more than a yes or no. Name nobody. And talk the way you talked downstairs, only about something else."
     ],
     "why": [
      "With a director it is tempting to report everything you saw. What you heard from an operator is not yet news for upstairs."
     ],
     "voice": {
      "kind": "free",
      "text": "The director of the glass factory, by the lift, two minutes. This morning you spent an hour at the bottle inspection.",
      "seconds": 20,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "oneOpen",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r6",
      "c0"
     ]
    }
   ],
   "said": "What you may hear on the floor when it went well: “Come on, I’ll show you.”",
   "recall": [
    {
     "q": "In the forming hall you both wear earplugs, it is that loud. An operator walks back and forth between two machines. Your question can be answered today or tomorrow. What do you do?",
     "hint": "What does your question do to his path?",
     "options": [
      "You ask it loud and short, so it is over quickly",
      "You wave him over to you, so he does not have to look for you",
      "You ask the shift leader instead, so he is not bothered",
      "You nod, move out of the way and wait for a calm moment"
     ],
     "answer": "You nod, move out of the way and wait for a calm moment",
     "lintOk": "the word list misses the link; every option is something a colleague would really say",
     "why": "Your question is in no hurry and his machines are. Waving takes him off his work. The shift leader surely knows something, but that is how he thinks it goes, not how the operator does it."
    },
    {
     "q": "The belt is running. Aziz glances up and says: “Go ahead, but I won’t be looking at you.” You have ten questions about the inspection. What do you do?",
     "hint": "What exactly did he make room for?",
     "options": [
      "You ask them in quick succession, now that he has said yes",
      "You ask one now, and when the rest would suit him better",
      "You say it does not matter and walk on without asking",
      "You wait until he does look at you, even if that takes the afternoon"
     ],
     "answer": "You ask one now, and when the rest would suit him better",
     "lintOk": "the word list misses the link; every option is something a colleague would really say",
     "why": "He offers a little attention, with his eyes on the bottles. Ten questions are far more than that. Walking off turns down what he offered, and standing there waiting looks over his shoulder."
    },
    {
     "q": "First day at the belt, you know nobody. Which questions are curious without prying? Select all that apply.",
     "kind": "all",
     "hint": "With which question could the answer cause someone trouble later?",
     "options": [
      "“What do you look out for when you hold a bottle up?”",
      "“Who on the other shift makes the most mistakes?”",
      "“What do you do when the belt suddenly stops?”",
      "“Is your shift leader any good to work with?”",
      "“How long did it take before you could see that so fast?”"
     ],
     "answers": [
      "“What do you look out for when you hold a bottle up?”",
      "“What do you do when the belt suddenly stops?”",
      "“How long did it take before you could see that so fast?”"
     ],
     "why": "These three are about his work and his skill. The other two ask for a verdict on people who are not there, from someone who does not know where it will end up."
    },
    {
     "q": "An operator asked how you like it here, and you said: nice people, gloomy canteen. In the afternoon the director asks the same. She and the operators talk to each other regularly. What is the best answer?",
     "kind": "best",
     "hint": "What if she and the operator talk to each other later?",
     "options": [
      "That you are impressed by her company and its direction",
      "Something about the people; the canteen is not your brief",
      "Nice people, and to be honest a rather gloomy canteen",
      "That the operators find the canteen gloomy and want it changed"
     ],
     "answer": "Nice people, and to be honest a rather gloomy canteen",
     "close": "Something about the people; the canteen is not your brief",
     "lintOk": "the word list misses the link; every option is something a colleague would really say",
     "why": "It is your own impression, so you can give it in both places. Leaving out the canteen is polite, and fine if you had not mentioned it to anyone yet. Here it gives two different answers. And with “the operators find” you put your words in their mouths."
    },
    {
     "q": "A colleague swears along on the floor and acts like a fan of the team’s football club. He does not like football. “That gets them talking,” he says. What is the strongest objection?",
     "hint": "What happens at the first question about Sunday’s match?",
     "options": [
      "That swearing at work does not suit a consultancy",
      "That he will spend more time on football than on the work",
      "That they notice when it is put on, and then believe him less",
      "That the director may hear it and think he is taking sides"
     ],
     "answer": "That they notice when it is put on, and then believe him less",
     "why": "One question about the line-up and he is stuck. Swearing and time can be discussed, but the real risk is that after that they also stop believing his interest in the work."
    },
    {
     "q": "An operator has just stopped her machine and is pulling off her gloves. She does not know you and looks at you. You want to ask her something about her work. Which opening fits?",
     "hint": "What does she want to know first about someone with a folder?",
     "options": [
      "“Hi, I’m here this week with the consultancy. Is now all right?”",
      "“Hi! That’s a great machine you’ve got there. How old is that thing actually, then?”",
      "“Hi, I’m looking for waste here. Where do you lose the most time?”",
      "“Hi, don’t panic, I really have not come to check on anybody.”"
     ],
     "answer": "“Hi, I’m here this week with the consultancy. Is now all right?”",
     "why": "She knows who you are and may say no. The machine is a nice subject, but she does not yet know who is asking. “Looking for waste” sounds like an audit, and so does “don’t panic”, in its own way."
    },
    {
     "q": "The director asks by the lift: “So, what are they saying downstairs?” You have only spoken to one operator. He is fed up with the new roster and doesn’t know that you might tell the director. What is the best thing to say?",
     "hint": "Whose story is that, and does he know you are standing here?",
     "options": [
      "“One of them is fed up with the new roster, I won’t say who.”",
      "“They seem quite happy downstairs, I heard nothing special.”",
      "“I have only spoken to one. What would you like to know from them?”",
      "“The new roster really bothers them, you ought to know that.”"
     ],
     "answer": "“I have only spoken to one. What would you like to know from them?”",
     "why": "You are honest about how little you know, and what the operator told you stays between the two of you. Without a name the director can still guess who it was. “Quite happy” is not true, and “bothers them” turns one man into a whole shift."
    }
   ],
   "practice": [
    {
     "q": "You spend a morning in a factory and want to ask an operator something about his work. You see him at four moments. What do you do at each moment?",
     "kind": "match",
     "hint": "For each moment, check whether he can and whether he wants to.",
     "pairs": [
      [
       "The belt is running and his hands are busy",
       "Nod and wait"
      ],
      [
       "The belt has stopped and he looks at you",
       "Say who you are and ask if now suits"
      ],
      [
       "He is in the break room with his sandwich",
       "An ordinary chat, your questions can wait"
      ],
      [
       "He says: “Not now”",
       "“Fine, I’ll try this afternoon”"
      ]
     ],
     "why": "When his hands are full, you are in his way. When the belt has stopped he has time, but he doesn’t know yet who you are. His break is his own, so leave your questions out of it. And if he says no, you come back later."
    }
   ],
   "situation": {
    "scene": "The mixing hall of the glass factory. An operator is carrying a bucket of broken glass to the hopper. You want to know how he decides how much broken glass goes in. He does not know you.",
    "ask": "What do you do now, and what do you say afterwards?",
    "model": "I step aside and wait until the bucket is empty. Then: “I’m here this week with the consultancy. Have you got a minute? How can you tell how much old glass can go in?”",
    "rubric": [
     "You wait until his hands are free",
     "You say who you are and leave him room to say no",
     "You ask about the work you can see in front of you"
    ]
   },
   "sayIt": "Say out loud how you introduce yourself in two sentences to someone who is busy working. Then say them again as if it were the director.",
   "terms": [
    {
     "term": "good moment",
     "def": "A moment when the other person can talk: hands free, quiet enough, and he may say no."
    },
    {
     "term": "the same you",
     "def": "Other subjects on the floor and in the boardroom, but no other person and no other story."
    }
   ]
  },
  {
   "id": "speak.talk.business",
   "gist": "Move from chat to work openly or not today; if you would not say aloud why you are asking, do not ask.",
   "title": "From small talk to business",
   "pre": [
    {
     "q": "At a reception someone from another company tells you about a problem you know a lot about. You may want to help her, but it should not feel like selling. What do you do first?",
     "hint": "She is there with a glass in her hand. What do you not know yet?",
     "options": [
      "Say that you do that, before the moment has passed",
      "Find out whether she wants to go on about it here and now",
      "Show that you know a great deal about such problems",
      "Name a rough price, so she knows where she stands"
     ],
     "answer": "Find out whether she wants to go on about it here and now",
     "why": "Someone who mentions a problem is not asking for help yet. Maybe she just wants to complain for a moment. If you start at once on what you do or what it costs, it feels to her as if you want to sell something."
    }
   ],
   "parts": [
    {
     "id": "signal",
     "title": "Is this a question yet?",
     "teach": [
      "At a trade association’s reception stands Jolanda, head of operations at a packaging company. “Those changeovers. They are driving me mad.”\n\nThat is not yet a question. Signs that she wants to go further: she asks how you would go about it, she comes back to it herself, she looks for a quieter spot.\n\nAlso check who is listening, and whether you have something to offer. If not: just sympathise, and let her enjoy her herring."
     ],
     "why": [
      "Answer every sigh with an offer, and at the next reception all you will hear about is the weather."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "open",
     "title": "Say that you are switching",
     "teach": [
      "If you want to start on work, say so. That is stepping over openly: “May I talk shop for a moment? We help companies with changeovers. Shall I ring you next week?”\n\nShe sees what you are doing and can say no. As a junior you promise no price and no result. Say who is coming along: “I’ll bring my project lead.”\n\nHow to raise a problem with an existing client is in “Growing an account”, under Projects."
     ],
     "why": [
      "An offer that sounds like an offer can be weighed. Wrapped in friendly interest, she only finds out later what she walked into."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "nottoday",
     "title": "Not today",
     "teach": [
      "Not stepping over is a choice too. Leave it if a competitor is listening, if she says it in confidence, if she is done with work, or if you cannot deliver.\n\nYou may still throw out a hook, something she can take up if she wants: “I could talk about that for hours, but not with a meatball in my hand.”\n\nIf she does not take it up, that is her answer. What she told you in confidence, you do not pass on without asking."
     ],
     "why": [
      "She told it to someone at a standing table, not to a consultancy. How you handle it decides whether she tells you anything again."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is invented. Jolanda, quietly: “Between us: our new planning software is a disaster. The board does not know yet.” Someone from another firm is nodding along beside you. Your firm does a lot with planning software, and you have nothing to do yet in January.",
      "ask": "Do you step over? What do you say now, and what do you do tomorrow?",
      "reveal": "Not here: she says “between us” and someone else is listening.\n\nNow: “That sounds like a lot of hassle for you.” And later, when you are alone together: “Would you like to talk it over some quiet time? Just say.”\n\nTomorrow: pass nothing on. Not even to your project lead, with her name, without her yes.\n\nThat you have time in January has nothing to do with it."
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "tactic",
     "model": {
      "id": "speak.talk.business.tactic",
      "after": 0
     },
     "title": "When friendliness becomes a trick",
     "teach": [
      "Interest turns into a trick when there is a hidden aim behind it that you would not say out loud.\n\nTest yourself. Would you have asked about her son’s exam if there could never be an assignment in it? Could you say why you are asking?\n\nWarning signs: you note private things in order to use them, you suddenly agree with everything, or every pleasant chat ends at your services.\n\nCaught yourself? Leave the offer for today."
     ],
     "why": [
      "You need not pretend that you are never looking for work. She knows, you are standing there with a name badge. It is about what you keep quiet."
     ],
     "ask": [
      "r4",
      "c0"
     ]
    },
    {
     "id": "reply",
     "title": "Jolanda at the standing table",
     "teach": [
      "Your turn. Tap “Hear it”, look away and answer Jolanda. Then she says something more, and you answer again.\n\nFirst give back what you heard. Decide yourself whether you start on work. If you do, do it audibly. Promise nothing that is not in your hands."
     ],
     "why": [
      "What she says after your first answer can change what fits. So listen afresh before you carry on with your plan."
     ],
     "voice": {
      "kind": "reply",
      "text": "A trade association reception. Jolanda runs operations at a packaging company. You are junior: you do not know prices or your colleagues’ diaries.",
      "lines": [
       "Oh, don’t. Every Tuesday we stand still because the wrong rolls of film are waiting. I dream about it by now.",
       "Yes, that. Say, you lot do something with this kind of thing, don’t you? Not that I’m signing anything tonight, mind."
      ],
      "earFirst": true,
      "after": "First an annoyance of every Tuesday: standing still because of the wrong rolls of film. Then a question about your work, with a limit to it: she signs nothing tonight.",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "noShrink"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c1"
     ]
    }
   ],
   "said": "What you may hear after stepping over openly: “Yes, give me a ring.” Or: “Not tonight.” You can go on with either.",
   "recall": [
    {
     "q": "After an industry day a manager says: “Our planning jams every single week.” Meanwhile he is looking round the room and spearing a cube of cheese. What do you read in this?",
     "hint": "What is he doing while he says it?",
     "options": [
      "An opening: he raises the problem himself, so you offer help",
      "A remark over a drink: you sympathise and see if more comes",
      "A test: he wants to see whether you dare say what you can do",
      "A limit: he does not want to talk work, so you change the subject"
     ],
     "answer": "A remark over a drink: you sympathise and see if more comes",
     "why": "He asks nothing and is already looking elsewhere. Offering help at once turns a sigh into a sales talk. Changing the subject quickly is odd too: he is welcome to go on."
    },
    {
     "q": "At a reception a client complains about her machine for the third time. She takes you aside: “How do you tackle something like that?” You did such a project yourself. The speech starts in five minutes. What do you do?",
     "hint": "Count the signs she is giving.",
     "options": [
      "You sympathise with her and leave work alone for tonight",
      "You explain the approach in full, now that she asks for it",
      "You say briefly how you start and suggest a time to talk",
      "You ask your project lead to ring her about it tomorrow"
     ],
     "answer": "You say briefly how you start and suggest a time to talk",
     "why": "She asks for it herself, in a quiet place. So you may answer, and briefly, because the speech is about to start. Just sympathising fits when she is simply grumbling, or someone else is listening. Passing it on fits when you do not know the answer, but you did such a project."
    },
    {
     "q": "Over coffee a client mentions a stock problem of the kind your firm often works on. You are junior and want a follow-up. Which sentence is best?",
     "kind": "best",
     "hint": "After which sentence does she know what you want, and what she can turn down?",
     "options": [
      "“Funny you should say that. Shall we have lunch, just for fun?”",
      "“We’ll solve that for you, count on a third less stock.”",
      "“If you ever need anything, you know where to find us, eh.”",
      "“May I talk shop? We help with that. Shall we give you a ring?”"
     ],
     "answer": "“May I talk shop? We help with that. Shall we give you a ring?”",
     "close": "“If you ever need anything, you know where to find us, eh.”",
     "why": "She sees the step and can say no. “You know where to find us” is polite and may be enough with a passing contact, but nothing happens. The lunch hides the aim, and a third less is not yours to promise."
    },
    {
     "q": "At a reception Jolanda tells you about a problem in her company. Your firm could help her. In which situations do you still not bring that up tonight? Select all that apply.",
     "kind": "all",
     "hint": "Look at who can hear it, and at what she herself shows.",
     "options": [
      "She says it quietly, and her board does not know yet",
      "Her biggest competitor is at the same standing table",
      "She asks how you tackle it, and you are standing apart",
      "She says she does not want to hear another word about work tonight",
      "Her company is not yet a client of your firm"
     ],
     "answers": [
      "She says it quietly, and her board does not know yet",
      "Her biggest competitor is at the same standing table",
      "She says she does not want to hear another word about work tonight"
     ],
     "why": "You would spread something that is still secret, let a competitor listen in, or act as if you hadn’t heard her “no work tonight”. If she asks herself, it is fine. And it doesn’t matter that she isn’t a client yet, if you say honestly that this is about work."
    },
    {
     "q": "After every drinks do, a colleague notes down his contacts’ children and hobbies. Next time he brings them up, just before his offer. What is wrong here?",
     "hint": "Could he say out loud why he writes it down?",
     "options": [
      "For him their stories are a run-up to what he does not say",
      "Private matters simply do not belong in a work conversation",
      "He writes it down; from memory it would have been sincere",
      "He gets to his offer too fast; after more talking it would be fine"
     ],
     "answer": "For him their stories are a run-up to what he does not say",
     "why": "Remembering is fine, with a note too. It goes wrong because the question about the children serves to make his offer land more softly. Talking longer only makes the run-up longer."
    },
    {
     "q": "At the reception a client asks: “What does something like that cost with you? I want to put it in my budget tomorrow.” You are junior and do not know the rates. What do you say?",
     "hint": "What do you know for sure, and who knows the rest?",
     "options": [
      "“Usually a few thousand euros. That’s an estimate, mind you.”",
      "“That depends on the machines. How many have you got?”",
      "“I don’t know. I’ll ask my project lead to ring you.”",
      "“We’ll work that out properly. You’ll get a quote next week.”"
     ],
     "answer": "“I don’t know. I’ll ask my project lead to ring you.”",
     "lintOk": "the word list misses the link; every option is something a colleague would really say",
     "why": "You are honest, and she hears it from someone who knows the rates. An estimate is in her budget tomorrow, even if you call it an estimate. Asking how many machines she has makes sense if you can then name a price, and you cannot."
    }
   ],
   "practice": [
    {
     "q": "At a birthday your aunt asks at length about your job, your house and your hockey. Then she pulls a leaflet about her insurance out of her bag. Why does that leaflet grate so much?",
     "hint": "What do you think of those three questions afterwards?",
     "options": [
      "Three questions in a row at a party is simply an interrogation",
      "The questions turn out to be a run-up, so they no longer feel meant",
      "She had better have posted that leaflet first, with a card",
      "You never start about insurance at a birthday, simple as that"
     ],
     "answer": "The questions turn out to be a run-up, so they no longer feel meant",
     "lintOk": "a light case outside work; the other options are things people at the table really say",
     "why": "Had she said “May I ask you about your insurance?”, you could have said yes or no, and the rest would still be interest. Now you even doubt the question about your hockey."
    },
    {
     "q": "At a drinks do Jolanda tells you about a problem your firm knows well, and she wants to hear more. You want to be open that you are now talking about work. Put your sentences in the right order.",
     "kind": "order",
     "hint": "What must she know before she can answer about a time to talk?",
     "items": [
      "“Standing still every Tuesday, that is rotten.”",
      "“May I take that up seriously for a moment?”",
      "“We work out with companies why the wrong material is waiting.”",
      "“Shall I ring you next week? No is fine too.”"
     ],
     "why": "First her story, then the notice that you are switching, then what you do, and last a suggestion she can turn down. Ask for a time first and she does not know what for."
    }
   ],
   "situation": {
    "scene": "A trade association’s New Year reception. Jolanda: “My best team leader is leaving. I can’t think about anything else.” Your firm does a lot with teams, and you are looking for work for January.",
    "ask": "What do you say, and do you start on your services?",
    "model": "“That is a blow, if it is your best one. Is it settled already?” I do not start on our work. If she asks later how we tackle such things, I say so openly and suggest a call.",
    "rubric": [
     "You respond first to what it is for her",
     "You do not slide into your services unannounced",
     "You say when you would start on work openly"
    ]
   },
   "sayIt": "Say out loud your own sentence for stepping over openly, with what you do in it and a no that is allowed.",
   "terms": [
    {
     "term": "stepping over openly",
     "def": "Saying that you are now starting on work, so the other person can say yes or no."
    },
    {
     "term": "hidden aim",
     "def": "What you want to achieve with a question or a kindness and do not say out loud."
    }
   ]
  },
  {
   "id": "speak.talk.yesand",
   "gist": "Take the idea seriously with “yes”, add something of your own with “and”, and promise no more than you mean.",
   "title": "Yes, and",
   "pre": [
    {
     "q": "Over lunch a colleague says: “Let’s brighten up the hall with some plants.” You can already see that nobody will water them. Which sentence keeps his idea open for talking?",
     "hint": "After which sentence does he carry on about plants?",
     "options": [
      "“Nice, but who is going to water them?”",
      "“Yes, and we could start by the door, with a few.”",
      "“That’s been tried before, and the plants died.”",
      "“Good idea. Just put it on the list for now.”"
     ],
     "answer": "“Yes, and we could start by the door, with a few.”",
     "why": "With “yes, and” you think along, and he goes on about his plants. Who will water them is a good question, but ask it first and he has to defend his idea at once. “Put it on the list” closes the conversation."
    }
   ],
   "parts": [
    {
     "id": "but",
     "title": "What “yes, but” does",
     "teach": [
      "Corrie runs the filling line at an ice cream factory. “Could the shifts take turns inventing the flavour of the month?” You say: “Yes, but you’ll get liquorice ice.”\n\nShe hears no. The rest of the talk is about liquorice, or it is over.\n\nIn “First acknowledge, then your view” you disagreed with an opinion. Here you don’t disagree. You just spotted a problem straight away."
     ],
     "why": [
      "From practice: after three times “yes, but”, people take the fourth idea to the canteen instead of to you."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "and",
     "model": {
      "id": "speak.talk.yesand.and",
      "after": 0
     },
     "title": "Yes, and",
     "teach": [
      "“Yes, and” has two halves. With “yes” you take her idea seriously. With “and” you bring something of your own: a first step, a person, an example.\n\n“Yes, and the night shift can go first, they taste everything anyway.”\n\nThat is adding to it. “Yes, nice” alone is too little: she has to carry it by herself again. One thing is enough. Five things, and it has become your plan."
     ],
     "why": [
      "“Yes, and” comes from improvised theatre. Who said it first is unclear. Author Jeffrey Sweet calls it a summary of a principle of the theatre teacher Viola Spolin: never deny someone’s reality."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Corrie: “We could put an ice cream cart at the gate on the open day.”\n\nYour first thought: who is going to stand there all day?\n\nWhat you say: “Yes, and the filling line could show which flavours they run that week.”\n\nCorrie: “And the kids get to pick.”\n\nOnly later you ask: “Who could we put behind the cart?” Now it is a question about something you are making together. She names two people."
     },
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "mean",
     "title": "Serious is not a promise",
     "teach": [
      "“Yes, and” means: I take your idea seriously. It does not mean: I agree, or: we are going to do it.\n\nIf you see Corrie starting to place orders, say so: “I’m happy to think along. Whether it can happen, I don’t know yet.”\n\nIf you really object, don’t hide it behind an “and”. And if the idea can hurt someone, say so at once, without a “yes” in front."
     ],
     "why": [
      "A “yes” you don’t mean shows up later. Then your next “yes” is worth less too."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Three ideas in a row",
     "teach": [
      "Now a round of Yes, and. You hear three ideas, some of them odd. Start every answer with “Yes, and” and add one thing: a step, a person or an example.\n\nYou don’t have to like the idea. You are only practising that something gets added before you judge."
     ],
     "why": [
      "You get fifteen seconds. That is short enough not to collect every objection first."
     ],
     "drill": {
      "id": "yesAnd",
      "promptId": "yesAnd:y15"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "say",
     "title": "At work",
     "teach": [
      "Now an idea from work. Corrie suggests an afternoon where colleagues’ families come and taste new flavours.\n\nYou have twenty seconds. Say “yes”, name what you take seriously in it, and add one thing with “and”. Don’t promise it will happen."
     ],
     "why": [
      "At work it is tempting to say at once what it costs. You may, in a moment."
     ],
     "voice": {
      "kind": "free",
      "text": "Corrie’s idea: an afternoon where colleagues’ families come and taste new flavours.",
      "seconds": 20,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "noShrink",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What you may hear when your “and” lands well: “Oh, and then we could also…”",
   "recall": [
    {
     "q": "An operator says: “Let’s ring a bell when we change flavour.” You think nobody will hear a bell over that noise. What does “yes, but you can’t hear a bell in here” do to the talk?",
     "hint": "After that sentence, what is left to talk about?",
     "options": [
      "He now knows what is wrong with it and brings you a better plan",
      "He hears that you are thinking along, so he simply talks on",
      "The idea waits until the two of you have measured the noise",
      "The talk turns to the noise, and not to what he wanted to achieve"
     ],
     "answer": "The talk turns to the noise, and not to what he wanted to achieve",
     "why": "You haven’t heard why he wanted a bell. Maybe it was about a signal, and a lamp can do that too. Sometimes someone comes back with something better, but after a “but” he more often starts defending the bell."
    },
    {
     "q": "A colleague says: “Shall we give new people a buddy?” You like it. Which answer adds to his idea?",
     "hint": "Which sentence holds something that wasn’t there yet?",
     "options": [
      "“Yes, a buddy. That is a really good idea of yours.”",
      "“Yes, and a buddy like that costs quite some hours a week.”",
      "“Yes, and the buddy has lunch with them in week one.”",
      "“Yes, and we used to manage fine without any buddy.”"
     ],
     "answer": "“Yes, and the buddy has lunch with them in week one.”",
     "why": "This adds something he can build on. The hours are a fair point, but after “and” it is still a brake. Cheering alone adds nothing."
    },
    {
     "q": "Corrie says: “We could print the team’s name on the sample cups.” The five replies start with “yes, and”. Which ones really build on her idea? Select all that apply.",
     "kind": "all",
     "hint": "For each sentence, look at what happens to her idea after “and”.",
     "options": [
      "“Yes, and then the canteen votes for the best cup.”",
      "“Yes, and who is going to pay for that printing?”",
      "“Yes, and the night shift can try it first.”",
      "“Yes, and really I think stickers are far handier.”",
      "“Yes, and each shift picks its own colour.”"
     ],
     "answers": [
      "“Yes, and then the canteen votes for the best cup.”",
      "“Yes, and the night shift can try it first.”",
      "“Yes, and each shift picks its own colour.”"
     ],
     "why": "A vote, a trial and a colour build on the cup. Asking who pays is fair, but it brakes. Stickers are a different idea with “yes, and” in front. Rarely has a sample cup had such a future."
    },
    {
     "q": "After your “yes, and” Corrie says happily: “Great, I’ll tell my shift it’s on.” That isn’t yours to decide. You want to be honest, and she should not lose her pleasure in the idea. What do you say?",
     "hint": "What did you say, and what did you not say?",
     "options": [
      "“Yes, and do tell them that they get to choose.”",
      "“Whoa, my yes was for your keenness, not for the plan.”",
      "“Hold on. I’m happy to think along, but the boss decides.”",
      "“Go ahead and tell them, we’ll see later if it works.”"
     ],
     "answer": "“Hold on. I’m happy to think along, but the boss decides.”",
     "why": "You keep your interest and say honestly what you can’t give. “My yes was for your keenness” takes her idea back after all. Letting it run seems kind, until the shift counts on it."
    },
    {
     "q": "A colleague wants to hold the weekly meeting standing on the stairs from now on, because then it takes less long. You join in with “yes, and” and build on his idea. Which sentence does that well?",
     "hint": "Whose idea is it after each sentence?",
     "options": [
      "“Yes, and that really sounds like a great idea.”",
      "“Yes, and whoever is talking stands one step up.”",
      "“Yes, and we move the meeting to Tuesday, outside, with coffee.”",
      "“Yes, and who answers the phone in the meantime?”"
     ],
     "answer": "“Yes, and whoever is talking stands one step up.”",
     "why": "That step up is one thing added, and it is still his staircase. Tuesday, outside, coffee: now it has become your plan. “Great idea” adds nothing, and the phone is a brake with “yes, and” in front."
    },
    {
     "q": "A fitter suggests: “Let’s leave the guard off the filling machine, then we finish cleaning half an hour earlier each day.” What do you say?",
     "hint": "What can happen if this idea grows?",
     "options": [
      "“Yes, and then we hang a clear warning sign beside it.”",
      "“Yes, and then we try it on one line for a week first.”",
      "“Good point, that half hour. I’ll take it to the meeting.”",
      "“No, the guard stays. How else can we gain that half hour?”"
     ],
     "answer": "“No, the guard stays. How else can we gain that half hour?”",
     "why": "Without the guard someone can get a hand in the machine. That is dangerous, so you say no, at once. A sign or a trial week does not stop a hand. With “I’ll take it to the meeting” someone may have the guard off by tomorrow. His goal, faster cleaning, you do take along.",
     "lintOk": "a natural wrong answer from real life; it happens to share no word with the lesson"
    }
   ],
   "practice": [
    {
     "q": "Your five-year-old niece says: “We’re getting a dragon as a pet.” Which sentence takes her seriously without promising a dragon?",
     "hint": "Which sentence joins in and promises nothing yet?",
     "options": [
      "“Dragons don’t exist, sweetheart, you know that.”",
      "“Yes, and where does he sleep? I’ll draw his bed.”",
      "“Yes, and on Saturday we’ll go and fetch one.”",
      "“Yes, but your mum won’t even allow a rabbit.”"
     ],
     "answer": "“Yes, and where does he sleep? I’ll draw his bed.”",
     "why": "Drawing a bed costs one felt pen. Fetching a dragon is a promise she will remind you of on Saturday. And keep mum’s rabbit for later.",
     "lintOk": "a natural wrong answer from real life; it happens to share no word with the lesson"
    },
    {
     "q": "A colleague suggests ending the week with some music. Put your reaction in the right order.",
     "kind": "order",
     "hint": "What comes after “yes”, and what only later?",
     "items": [
      "“Yes, music on Friday, that would make the week better.”",
      "“And the day shift can pick the first song.”",
      "“How to make it heard by the machines, we still have to work out.”"
     ],
     "why": "First take it seriously, then add something, and the practical question comes later as something of you both."
    }
   ],
   "situation": {
    "scene": "The ice cream factory, coffee break. The forklift driver says: “Can we sort the freezer by colour? Then I don’t have to search.” You don’t know whether that fits the rules for the freezer.",
    "ask": "What do you say, in two sentences?",
    "model": "“Yes, and we could start with the flavours you fetch most often. Whether the freezer rules allow it, I don’t know yet, I’ll ask.”",
    "rubric": [
     "You took his idea seriously before you mentioned the rules",
     "You added one thing of your own",
     "You did not promise it will happen"
    ]
   },
   "sayIt": "Pick an idea you heard this week. Say out loud: “Yes, and…” with one thing added.",
   "terms": [
    {
     "term": "yes, and",
     "def": "A start that takes the other’s idea seriously and adds something to it. It is not a promise."
    },
    {
     "term": "adding to it",
     "def": "Putting a step, a person or an example next to their idea so it can go further."
    }
   ]
  },
  {
   "id": "speak.talk.build",
   "gist": "Find the useful part of an idea, say it, add to it, then raise the problem as a question for you both.",
   "title": "Building on an idea from the floor",
   "pre": [
    {
     "q": "A member of staff suggests something that can’t be done in this form. You want him to come to you next time too. Where do you start?",
     "hint": "What did he actually want to solve?",
     "options": [
      "With the reason why it won’t work in this form",
      "With a thank-you and a promise to look at it",
      "With a better plan that does the same, but smarter",
      "With the part of his idea that you can use"
     ],
     "answer": "With the part of his idea that you can use",
     "why": "In an idea that can’t be done there is often something that is right. Name that first, and he notices that it pays to think along. Start with why it can’t be done, and that is mostly what he remembers. You give the reason afterwards, honestly."
    }
   ],
   "parts": [
    {
     "id": "useful",
     "title": "Find the useful part",
     "teach": [
      "Hugo manages a campsite in a chain. “Let guests check themselves in with a code at the barrier.”\n\nYou think of guests without a phone. Set that thought down for a moment. Ask yourself: what is he after? No queue at the desk on Friday.\n\nThat is the useful part. Say it: “Getting rid of that Friday queue, I’m for that.” Now he knows you get it, even if the code falls through."
     ],
     "why": [
      "An idea is a solution to something. Once you know the something, you can reach it another way too."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "add",
     "title": "Put something beside it",
     "teach": [
      "Now “yes, and”: you take the idea seriously and put something of your own beside it, without promising yet that it will happen.\n\n“Yes, and the code could show them straight away where their pitch is.”\n\nPick something tied to his goal. An addition that touches nothing, like a little flag on the barrier, sounds like polite nodding along."
     ],
     "why": [
      "Only after your addition does Hugo notice you are really thinking about it. Then he can take the problem from you later."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "problem",
     "model": {
      "id": "speak.talk.build.problem",
      "after": 0
     },
     "title": "Then the problem, as a question",
     "teach": [
      "Now the problem may come. Say it as something you have to solve together: “Some guests don’t have a phone to hand. What do we do for them?”\n\nThat is solving it together. Ask it for real: he knows the campsite better than you do.\n\n“Have you even thought about that?” is not a question but a verdict with a question mark."
     ],
     "why": [
      "He stands at that desk every Friday. Chances are he knows the guests without phones already and has something for them."
     ],
     "example": {
      "kind": "worked",
      "text": "This example is made up. Hugo: “Put bins at every field, then nobody walks across the whole site any more.”\n\nYour first thought: who is going to empty all those?\n\nWhat you say: “Fewer people walking around with rubbish bags, I want that too. Yes, and we could start at the far field.”\n\n“That’s where they complain most.”\n\n“Then there is the emptying. How do we manage that with your two people?”\n\nHugo thinks. “Every other day, with the cart that passes the washrooms anyway.”"
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "honest",
     "title": "Be honest when it can’t",
     "teach": [
      "Sometimes it can’t be done. Head office has fixed the booking system until next year. Say so, with the reason: “Self check-in won’t happen this season, the system is fixed. That queue I do want to tackle. What can we do without the system?”\n\nDon’t say “I’ll take it along” if you know nothing will happen. And if the idea can hurt someone, that comes first, with no run-up."
     ],
     "why": [
      "A no with a reason helps him with his next idea. After “I’ll take it along” he keeps waiting."
     ],
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Hugo has thought of something",
     "teach": [
      "Now out loud. Hugo comes to you with his idea. Play the first sentence and answer: what do you take from it, and what do you put beside it?\n\nThen he carries on. Listen for what turns out to be pinching now, and build on that. Promise nothing you don’t decide."
     ],
     "why": [
      "The real reason often only comes out in the second sentence. That is where your best addition lies."
     ],
     "voice": {
      "kind": "reply",
      "lines": [
       "I’ve thought of something. Guests tick off on a list when they leave whether their cabin is fine. Then we needn’t check them all on Saturday.",
       "Yes, maybe. Though I don’t mind the round. I only hear at three what’s broken, and by then the next guests are already there."
      ],
      "earFirst": true,
      "after": "Useful in his idea: guests report themselves what is broken. Then what really bothers him: not the round, but that he only hears it at three.",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "hisWord",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What a site manager may say after a good talk: “If you sort out those phones, I’ve got another one.”",
   "recall": [
    {
     "q": "A receptionist says: “Give every guest a map on paper, then they’ll stop phoning to ask where the shop is.” You need not take over her plan, but her goal is useful. What is that goal?",
     "hint": "Take the paper out of her sentence. What does she still want?",
     "options": [
      "That guests find their way without phoning her",
      "That guests get something on paper in their hands",
      "That the shop should be easier to see from now on",
      "That she wants to have less to do with guests"
     ],
     "answer": "That guests find their way without phoning her",
     "why": "The paper is her solution, not her goal. A sign by the entrance might do the same. She never said she wants rid of guests."
    },
    {
     "q": "A cleaner wants to clean the showers at a different hour, so as not to be working among the guests. You join in with “yes, and”. Which addition helps her reach that goal?",
     "hint": "What changes for her after each sentence?",
     "options": [
      "“Yes, and we do the toilets in the same round while we’re at it.”",
      "“Yes, and for a week we write down when nobody is in there.”",
      "“Yes, and then we try out a different cleaning product too.”",
      "“Yes, and I’ll put up a sign that the showers are clean.”"
     ],
     "answer": "“Yes, and for a week we write down when nobody is in there.”",
     "lintOk": "a natural wrong answer from real life; it happens to share no word with the lesson",
     "why": "After that week she can pick her hour. The toilets, the product and the sign are useful enough, but she is still scrubbing among the guests. Then you politely talk past her."
    },
    {
     "q": "A colleague wants a barrier with a code. You said what you like about it and added to it. Now you see a problem: in a power cut the code does not work. Which sentence gets the two of you solving it together?",
     "hint": "After which sentence can he think of something himself?",
     "options": [
      "“Are you quite sure this still works when the power goes out?”",
      "“But in a power cut it won’t work, so that will be tricky.”",
      "“I’ll sort out something for power cuts myself, don’t worry.”",
      "“One thing: in a power cut nobody gets in. How do we cover that?”"
     ],
     "answer": "“One thing: in a power cut nobody gets in. How do we cover that?”",
     "why": "The problem is on the table and he gets to think along. “Are you quite sure” is a verdict with a question mark. Solving it yourself turns his idea into your job."
    },
    {
     "q": "You work at a campsite. A member of staff wants a fire pit at every field, for the atmosphere. The council has banned open fires this summer. What do you say?",
     "hint": "What can he do with each of these answers?",
     "options": [
      "“Nice idea. I’ll put it to head office, and we’ll hear.”",
      "“Can’t be done, the council has banned open fires. Shame.”",
      "“The council bans fires. How else can we get that atmosphere?”",
      "“Great! We’ll call it a barbecue spot, that’s surely allowed.”"
     ],
     "answer": "“The council bans fires. How else can we get that atmosphere?”",
     "lintOk": "a natural wrong answer from real life; it happens to share no word with the lesson",
     "why": "He knows why it can’t be done, and his wish stays on the table. “Can’t be done, shame” is honest, but the talk ends there. “I’ll put it to head office” leaves him waiting for something that won’t come. And a new name does not make the fire less dangerous."
    },
    {
     "q": "Someone wants to put a gas heater in the camp shop tent against the cold. It can give off carbon monoxide and make people ill. What do you do first?",
     "hint": "Can this wait until after the compliment?",
     "options": [
      "You first say that warmth in the shop is a good point",
      "You say at once that the heater can’t be used, and why",
      "You add to it with a second heater next to the till",
      "You ask how cold it gets there on an average evening"
     ],
     "answer": "You say at once that the heater can’t be used, and why",
     "why": "With danger the problem comes first, with no run-up. After that you can happily talk about warmth in the shop."
    },
    {
     "q": "A receptionist suggested opening later. After your “yes, and” she says: “That too. But really I want to eat once a day away from the desk.” Which answer builds on that?",
     "hint": "What is her goal now, and what was her first proposal about?",
     "options": [
      "“So a quiet break. Who could cover the desk for half an hour?”",
      "“If we open later, you’ll have time to eat in the morning.”",
      "“Eating at the desk is fine, nobody here makes a fuss about it.”",
      "“I thought it was about opening times. What do you want now?”"
     ],
     "answer": "“So a quiet break. Who could cover the desk for half an hour?”",
     "why": "You give her new goal back and build on it. Opening later holds on to her first proposal. Eating at the desk is just what she no longer wants."
    }
   ],
   "practice": [
    {
     "q": "Your dad wants to make fresh pasta for fourteen people at Christmas. Put your reaction in the right order.",
     "kind": "order",
     "hint": "What does he need to hear before you start about the clock?",
     "items": [
      "“Fresh pasta at the table, that sounds like a feast.”",
      "“Yes, and the kids can turn the handle of the machine.”",
      "“Only, it’s fourteen plates. How do we get them to the table hot?”"
     ],
     "why": "First what is good, then something beside it, then the fourteen plates as a question for you both. Otherwise it is a supermarket lasagne and an offended father."
    },
    {
     "q": "A colleague wants visitors to sign in with their phones from now on, so that they wait less at the desk. You are discussing it with him. What are you doing with each of these sentences?",
     "kind": "match",
     "hint": "Find the sentence that puts something beside the idea first.",
     "pairs": [
      [
       "“Less waiting at the desk, I’m for that.”",
       "You name what is good about his idea"
      ],
      [
       "“Yes, and we could start on the busy days.”",
       "You add something to his idea"
      ],
      [
       "“What do we do for people without a phone?”",
       "You name a problem, as a question"
      ],
      [
       "“It won’t happen this season, the system is fixed.”",
       "You say honestly that it can’t be done now"
      ]
     ],
     "why": "With “I’m for that” you support what he wants to achieve. “Yes, and” adds something. Put a problem as a question, and he can help think of a solution. And if it really can’t be done, you just say so, and give the reason."
    }
   ],
   "situation": {
    "scene": "The campsite canteen. A member of staff says: “Put the ice cream freezer outside by the pool, then we’ll sell loads more.” You know there is no socket out there.",
    "ask": "What do you say, in three sentences?",
    "model": "“Selling more by the pool, I can see that. Yes, and we could start on hot days. Only there’s no socket out there, how do we get power to the freezer?”",
    "rubric": [
     "You first named what is useful in his idea",
     "You added something that fits his goal",
     "The problem came after that, as a question for the two of you"
    ]
   },
   "sayIt": "Think of an idea you brushed off lately. Say out loud what was useful about it.",
   "terms": [
    {
     "term": "useful part",
     "def": "What someone wants to achieve with their idea, even if their way can’t be done."
    },
    {
     "term": "solving it together",
     "def": "Naming the problem as a question to the two of you, not as a verdict on their idea."
    }
   ]
  },
  {
   "id": "speak.talk.cool",
   "gist": "Choose what this minute needs: slow down, give back what you hear, the common interest or a break, and stop at threats or danger.",
   "title": "Letting the tension drop",
   "pre": [
    {
     "q": "In your meeting two colleagues start talking over each other, faster and louder. Nobody finishes a sentence. What do you do first?",
     "hint": "What has to come back before anyone can hear anything?",
     "options": [
      "You call out that they both need to calm down",
      "You decide which of them is right and say so",
      "You wait until one of the two falls silent on their own",
      "You talk more slowly yourself and ask for turns"
     ],
     "answer": "You talk more slowly yourself and ask for turns",
     "why": "If you talk more slowly, others often follow by themselves. And when they take turns they can hear each other again. Shouting “calm down” adds a third loud voice. If you pick a winner, the other one stops listening.",
     "lintOk": "a natural wrong answer from real life; it happens to share no word with the lesson"
    }
   ],
   "parts": [
    {
     "id": "slow",
     "title": "Pace first",
     "teach": [
      "Erik and Saskia each head a department. They both want the same meeting room, every Monday, for a whole year. You chair the meeting. They talk over each other.\n\nDon’t get louder. Speak slower and lower than they do, and hand out the turn: “Saskia, finish your sentence. Erik, you after that.”\n\nDon’t say “calm down now”. From practice: it sounds like a slap on the wrist."
     ],
     "why": [
      "As with “Let me just finish this”: a plain sentence in a plain voice. Whoever talks louder to get above them is joining in."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "name",
     "title": "Give back what you hear",
     "teach": [
      "Say in ordinary words what you hear from each of them, including what it does to them: that is giving the feeling back. “Erik, you feel caught off guard, by the sound of it. Saskia, you want to know where you stand. Is that right?”\n\nDon’t repeat the sharp words. If Erik says “sneaky”, leave that word lying. Otherwise it comes from your mouth too."
     ],
     "why": [
      "As with a question that carries an assumption: name the thing, not the loaded word. And giving back one side and forgetting the other is taking sides."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "aim",
     "title": "What they both want",
     "teach": [
      "Look under the quarrel for the common interest: something they both want. “I think neither of you wants to have this talk again every week. Is that so?”\n\nAsk it, don’t declare it. If Erik says no, you had it wrong and you ask what it is for him.\n\nIt only works if it is true. “We all want what’s best for the company” says nothing."
     ],
     "why": [
      "Under a position, that room for me, sits a worry or a wish. That is often something you can talk about."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "break",
     "title": "Sometimes: call a break",
     "teach": [
      "If it goes round for the third time, turns personal, or nothing new comes up, talking on is a waste. To call a break is to stop the meeting with an agreement: “We stop for ten minutes. At quarter to we carry on, and each of you brings what you truly need on Mondays.”\n\nName the time and the task. A pause without those feels like walking away."
     ],
     "why": [
      "From practice: ten minutes and a cup of coffee sometimes do more than an hour of good arguments."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "stop",
     "model": {
      "id": "speak.talk.cool.stop",
      "after": 0
     },
     "title": "Where calming stops",
     "teach": [
      "If someone makes a threat, or someone can get hurt, you don’t mediate. Stop the meeting, don’t step between them yourself, and get the manager on site at once. If there is immediate danger, call 112.\n\nIf someone has been bullied or harassed, that is no quarrel to smooth over: the confidential adviser, or HR."
     ],
     "why": [
      "Your sentences are meant for a heated talk. They are not there to protect anyone from a blow."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. Erik and Saskia have been at it for fifteen minutes. Saskia says for the third time that her team needs the room. Erik says: “You always fix everything behind my back.” Someone else at the table looks at his phone.",
      "ask": "What does this minute need, and what do you say?",
      "reveal": "It is going round and turning personal: call a break.\n\n“We stop here. Back at half past ten. Each of you bring the days you really need the room.”\n\nNobody is threatening, nobody is in danger, so you call no one. You catch Erik afterwards: “That ‘behind my back’, I’d like to talk with you about it.”\n\nWhat you did not do: say who is right."
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Two of them, in turn",
     "teach": [
      "Now out loud. You chair the meeting. You hear Erik, then Saskia, then Erik again. Answer after each sentence.\n\nEach time pick what this minute needs: slow down, give back, the common interest or a break. One of the four is enough."
     ],
     "why": [
      "The last sentence is an offer to give up. Don’t grab it too fast."
     ],
     "voice": {
      "kind": "reply",
      "text": "You chair. Erik and Saskia both want the same meeting room, every Monday morning, for a whole year.",
      "lines": [
       "Erik: Three Mondays we stood in the corridor. And you just lock that room down for a whole year.",
       "Saskia: Yes, just. Nobody on your side is in before ten. Is my team supposed to wait for that?",
       "Erik: So now it’s my people? You know what, you have the room. I’m not saying another word."
      ],
      "after": "Erik: three Mondays in the corridor, and now the room is taken for a year. Saskia: her team doesn’t want to wait for an empty room. Erik again: he feels his people are attacked, and gives up.",
      "seconds": 90,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "calmPace",
       "thenQuiet"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What someone may say after a break: “All right. Actually I only need the mornings.”",
   "recall": [
    {
     "q": "Two planners talk over each other about who gets the only van. You are chairing. Which sentence slows the talk down?",
     "hint": "Which sentence can you say lower than they do, without taking a side?",
     "options": [
      "“I hear two good points here, let’s hold on to both.”",
      "“Rutger first, then it is Lotte’s turn. Rutger, go ahead.”",
      "“Rutger had the van last week already, didn’t he?”",
      "“Let’s have a vote, then it is settled straight away.”"
     ],
     "answer": "“Rutger first, then it is Lotte’s turn. Rutger, go ahead.”",
     "why": "One speaks at a time and nobody gets told off. Praising two points is kind, but nobody knows who speaks now. A vote can come later, once you know what the van is for.",
     "lintOk": "a natural wrong answer from real life; it happens to share no word with the lesson"
    },
    {
     "q": "Saskia says sharply: “You take that room as if it’s yours!” Which sentences give back what you hear without taking over the sharp word? Select all that apply.",
     "kind": "all",
     "hint": "Which of her words do the sentences leave lying?",
     "options": [
      "“So you think Erik is grabbing that room, is that right?”",
      "“You want a fair chance at that room. Is that right?”",
      "“It isn’t that bad, the room doesn’t belong to him.”",
      "“It gets to you that you’re left out, it sounds like.”",
      "“Erik, what do you make of her saying that?”"
     ],
     "answers": [
      "“You want a fair chance at that room. Is that right?”",
      "“It gets to you that you’re left out, it sounds like.”"
     ],
     "why": "These two keep her point and her feeling and leave the accusation lying. “Grabbing” puts your voice behind her blame. Denying it takes a side."
    },
    {
     "q": "A buyer and a salesperson quarrel about a delivery date that the customer was promised. Which sentence seeks the common interest without making one up?",
     "hint": "Can they say no to the sentence, and does it say anything?",
     "options": [
      "“You both want the customer not to wait for nothing. Right?”",
      "“You both just want this to go well, don’t you?”",
      "“Deep down you want the very same thing, I know that.”",
      "“What matters is that the customer sees one team.”"
     ],
     "answer": "“You both want the customer not to wait for nothing. Right?”",
     "why": "A concrete wish, asked, and they can say no. Everybody wants it to go well, so it changes nothing. Being sure they want the same is a guess."
    },
    {
     "q": "Erik and Saskia are arguing about who gets which days off. They are saying the same thing for the third time and it is getting personal. Which sentence pauses the meeting best?",
     "hint": "What does someone need to know to carry on after the pause?",
     "options": [
      "“This isn’t working, we’ll stop here and talk some other time.”",
      "“Let’s get some coffee, and then we’ll see after that.”",
      "“We’ll go on for five more minutes and then I decide.”",
      "“Ten-minute break. Back at eleven, with your list of days.”"
     ],
     "answer": "“Ten-minute break. Back at eleven, with your list of days.”",
     "why": "The time and the task are in it. Coffee without an agreement often fizzles out. With “some other time” nobody has to bring anything."
    },
    {
     "q": "During the meeting one colleague says to the other: “If you push this through, I’ll be waiting for you in the car park tonight.” What do you do?",
     "hint": "Is this still a heated talk?",
     "options": [
      "You slow the pace and give back that he sounds angry",
      "You look for what they both want and check that",
      "You stop the meeting and tell the manager at once",
      "You stop the meeting for a break and then speak to him alone"
     ],
     "answer": "You stop the meeting and tell the manager at once",
     "why": "This is a threat, and then calming is no longer your job. After a ten-minute break the other one is still in the same car park."
    },
    {
     "q": "Two planners are quarrelling over the rota. Ruben says: “Fine, you make it, I’m staying out of it.” His colleague is about to say yes. Which sentence is best for getting to a rota that works for both?",
     "kind": "best",
     "hint": "Has Ruben solved something, or has he stopped?",
     "options": [
      "“Great, that settles it then. Iris makes the rota from now on.”",
      "“Ruben, that doesn’t sound like a yes. What has to be in it for you?”",
      "“We’ll stop here. Back at two, both with your wishes.”",
      "“Come on Ruben, five more minutes and we’ll be there.”"
     ],
     "answer": "“Ruben, that doesn’t sound like a yes. What has to be in it for you?”",
     "close": "“We’ll stop here. Back at two, both with your wishes.”",
     "why": "He is dropping out with his worry still open, so first ask what he needs. A break is right if it starts going round again. “Great” treats giving up as agreeing, and after “five more minutes” you still don’t know what is bothering him."
    }
   ],
   "practice": [
    {
     "q": "You lead a meeting in which two colleagues are getting more and more heated. What do you do at each of these four moments?",
     "kind": "match",
     "hint": "Are they talking over each other, is it repeating, or can someone get hurt?",
     "pairs": [
      [
       "They talk over each other and nobody finishes a sentence",
       "Slow down yourself and let them take turns"
      ],
      [
       "One of the two says: “Nobody listens to me”",
       "Repeat in your own words what that person says"
      ],
      [
       "They say the same for the third time, and it turns personal",
       "Call a break, with a time and a task"
      ],
      [
       "Someone lifts a chair and threatens with it",
       "Stop and get the manager at once"
      ]
     ],
     "why": "If they talk over each other, taking turns helps. If someone doesn’t feel heard, you show that you are listening. If it goes round in circles, only some distance helps. And if someone threatens violence, the talk is over and safety comes first."
    },
    {
     "q": "You are driving to your holiday. On the back seat two children are fighting over the window. After five minutes it is about who started last year, and they are shouting right through you. You want the quarrel to really stop. What do you say?",
     "hint": "Is anything new still coming out of this round?",
     "options": [
      "“Who did start it last year, actually? Tell me.”",
      "“At the next petrol station we are going to stop.”",
      "“If you carry on like this, we’re just going home.”",
      "“Surely you both want to have a nice holiday?”"
     ],
     "answer": "“At the next petrol station we are going to stop.”",
     "why": "The fight stopped being about the window long ago, so an answer solves nothing. A short stop separates them for a moment. “A nice holiday” is a good line once they can listen again; now they shout right over it. And they won’t believe that you are going home."
    }
   ],
   "situation": {
    "scene": "A meeting at a publishing house. Two heads of department both want the only large printer on Tuesdays. She says: “I’ve said this three times now!” He says: “And I’ve listened three times now.”",
    "ask": "What do you say, as chair?",
    "model": "“You’ve said it three times and want to see that it lands. And you’ve been listening three times over and are tired of waiting, by the sound of it. Is that right?”",
    "rubric": [
     "You did not talk louder than they did",
     "You gave something back from both, without sharp words",
     "You picked one thing for this minute"
    ]
   },
   "sayIt": "Say out loud, slow and low: the sentence you would use to call a break, with a time and a task.",
   "terms": [
    {
     "term": "common interest",
     "def": "Something concrete that both sides want, put as a question they can say no to."
    },
    {
     "term": "call a break",
     "def": "To stop the talk with a time to carry on and something each person brings."
    }
   ]
  },
  {
   "id": "speak.talk.steer",
   "gist": "First weigh whether the side track is the real subject, honour the point, park it with a name and a day, and name the question.",
   "title": "Bringing the group back",
   "pre": [
    {
     "q": "A meeting about moving crates has been on the new work clothes for ten minutes. Another department handles those. The removal van comes in an hour. How do you bring the talk back, without anyone feeling cut off?",
     "hint": "What do they need in order to let the clothes go?",
     "options": [
      "You let everyone say briefly what they think of the clothes",
      "You say who will ask about the clothes and put today’s question",
      "You promise to sort out the clothes yourself after this meeting",
      "You name the agenda and ask everyone to stick to the crates"
     ],
     "answer": "You say who will ask about the clothes and put today’s question",
     "why": "Once they know who picks up the point, they can let go of it. A quick round fits when the clothes are yours to decide and there is time. You cannot promise to sort it out, because another department does that. And just naming the agenda feels like cutting them off."
    }
   ],
   "parts": [
    {
     "id": "weigh",
     "title": "Weigh it first",
     "teach": [
      "Evelien runs a museum depot. You are discussing where the crates of the summer exhibition go. She starts about the damp corner at the back.\n\nWeigh it first: is this a side track, or the real subject? Does it touch the question at hand, does it keep coming back, or do the others suddenly go quiet? Then it may be the thing nobody mentions, and you don’t cut it off.\n\nIf someone can get hurt, the agenda stops."
     ],
     "why": [
      "If the crates go in that damp corner, the corner is the question. Park it and you may move paintings to the wrong rack."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "honour",
     "title": "Honour the point",
     "teach": [
      "If it is a side track, interrupt like this: say their name first, wait for a breath, and don’t get louder.\n\nThen honour the point itself, not in general: “Jeroen, that roller door that sticks, it costs you time every day.” Not “good point, but”.\n\nWhen someone interrupts you, you mostly want to finish your own sentence. Here you first give someone credit for what they said, and only then the limit."
     ],
     "why": [
      "Acknowledging in their own words costs you five seconds. A general “good point” is heard as: now I cut you off."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "park",
     "title": "Park it: name and day",
     "teach": [
      "Parking is putting the point aside with an agreement: who picks it up and when. “I’ll raise the roller door with facilities on Thursday and come back to it on Friday.”\n\n“We’ll park it” without a name and a day is throwing it out under a nicer name. Write it where everyone can see.\n\nPromise only what you can do: if you take it to someone, don’t say it will be fixed."
     ],
     "why": [
      "A point that is written nowhere comes back next week. Often harder."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "question",
     "model": {
      "id": "speak.talk.steer.question",
      "after": 0
     },
     "title": "Name the question at hand",
     "teach": [
      "Close with the question you were on, in one sentence: “The question now: which rack takes the biggest crate?” Put it to someone, so that a turn starts straight away.\n\nWithout that sentence there is silence, and the first to speak in it is back on the roller door."
     ],
     "why": [
      "“Let’s move on” doesn’t say where to. From the question itself everyone hears what the answer should be about."
     ],
     "example": {
      "kind": "faded",
      "text": "This example is made up. The question was which crates come off the lorry first. After three minutes everyone is on the new staff parking spaces. Evelien says nothing and keeps looking at the humidity gauge on the wall.",
      "ask": "What is a side track here, and what do you say? What do you do about Evelien?",
      "reveal": "The parking spaces are a side track. “Fleur, that parking is a hassle every morning. I’ll put it on the facilities list on Tuesday. Now: which crate comes off first?”\n\nThen you look at Evelien: “You were looking at the gauge. What do you see?” That may be the real subject. The parking was not."
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "A round: in the changing room",
     "teach": [
      "Now a round of Real situations, with your captain’s armband on. Someone has to bring the talk back.\n\nThe task asks for one sentence. Put all three in it, with a few words for each step: what counts about it, which day it comes back, and what you are on now. Who picks it up can follow in a short sentence. Choose that day and that question yourself. Say it standing and calmly."
     ],
     "why": [
      "One sentence forces you to choose. A paragraph on why it can’t be now is a side track of its own."
     ],
     "drill": {
      "id": "real",
      "promptId": "captain:c08"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Off track twice",
     "teach": [
      "Now out loud, at work again. You lead the meeting in the depot. The agenda and the arrangements stay on screen.\n\nAfter the first sentence: weigh, honour, park, question. After the second: listen for anything new and answer again, shorter."
     ],
     "why": [
      "The second time it is tempting to get snappy. Keep the same tone."
     ],
     "voice": {
      "kind": "reply",
      "text": "The meeting’s question: which rack takes the summer crates? Coffee is for facilities. You see facilities on Thursday.",
      "lines": [
       "Before we get to those racks: that coffee machine in the corridor is hopeless. Every single morning.",
       "Yes, fine. But that machine has been broken since March and nobody does anything about it."
      ],
      "after": "First a side track: the coffee machine. Then the same side track, with something new in it: it has been broken since March, and nobody does anything about it.",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "What you may hear after a good parking: “Fine, as long as it doesn’t vanish into a drawer again.”",
   "recall": [
    {
     "q": "In a meeting about new wall texts a colleague starts on a leak above the depot. There are paintings under that leak. What do you do?",
     "hint": "What happens if this waits until Friday?",
     "options": [
      "You acknowledge it, park it until Friday and go on",
      "You stop the wall texts and deal with the leak first",
      "You say it is another meeting and stick to the agenda",
      "You ask how long the leak has been there and go on"
     ],
     "answer": "You stop the wall texts and deal with the leak first",
     "why": "This is no side track: it can damage the collection and it can’t wait. Parking is fine for a door that sticks, not for water above a painting."
    },
    {
     "q": "You are planning the summer. A colleague keeps talking about the signs in the corridor, which keep coming loose. You want to get back to the plan, but first he has to notice that you understand his problem. Which sentences do that? Select all that apply.",
     "kind": "all",
     "hint": "In which sentences does he recognise his own story?",
     "options": [
      "“I hear you, but we really have to get on with summer.”",
      "“So you stick those signs back up every single week.”",
      "“Everyone here has a complaint like that now and then.”",
      "“Annoying, a sign that is on the floor again the next day.”",
      "“Well, that was quite a story about those signs again.”"
     ],
     "answers": [
      "“So you stick those signs back up every single week.”",
      "“Annoying, a sign that is on the floor again the next day.”"
     ],
     "why": "Here he hears back what goes wrong and what it costs him. After “I hear you, but” he mostly remembers that he has to stop. “Quite a story” and “everyone has a complaint” say nothing about the signs and make him look like a moaner."
    },
    {
     "q": "You are chairing a meeting and a colleague keeps coming back to the slow hand scanner. You do not repair it, but you see the system administrator on Tuesday. Which sentence sets the point aside properly?",
     "hint": "Who, when, and what can you really do?",
     "options": [
      "“Let’s park that scanner for now, I’ll come back to it one day.”",
      "“That scanner will be fast again on Tuesday, I’ll see to it.”",
      "“That is something for the manager, so it doesn’t belong here.”",
      "“Tuesday I’ll ask about it, and on Wednesday you’ll hear.”"
     ],
     "answer": "“Tuesday I’ll ask about it, and on Wednesday you’ll hear.”",
     "why": "It has a day, an action of yours and when he gets an answer. You don’t promise a fast scanner, that is not yours. “One day” is throwing it out. A parking list that nothing ever drives away from is a scrapyard."
    },
    {
     "q": "Your meeting is about which crates have to leave first. Someone brought up something else, and you said when it will get its turn. Now it is quiet. You want to get back to the crates. What do you say?",
     "hint": "Who speaks if you say nothing now?",
     "options": [
      "“Right, then let’s just carry on with it again.”",
      "“Are there any other points someone wants to raise?”",
      "“Evelien, which crate has to leave first, and why?”",
      "“And that other point, is everyone happy with how we left it?”"
     ],
     "answer": "“Evelien, which crate has to leave first, and why?”",
     "why": "The question is back and someone has the turn. “Carry on” doesn’t say where to. Ask about the other point, or for more points, and you are away from the crates again.",
     "lintOk": "a natural wrong answer from real life; it happens to share no word with the lesson"
    },
    {
     "q": "You are chairing a meeting about the stock count. A colleague has drifted off to the Christmas hamper. Which one sentence best brings you all back?",
     "hint": "What does he want to hear before he lets go of the hamper?",
     "options": [
      "“That hamper matters, I’ll ask on Friday. Now: who counts hall two?”",
      "“That hamper really matters. But for now: who counts hall two?”",
      "“I’ll ask management about it on Friday. Now: who counts hall two?”",
      "“That hamper matters, I’ll ask on Friday. Right, let’s go on.”"
     ],
     "answer": "“That hamper matters, I’ll ask on Friday. Now: who counts hall two?”",
     "why": "He hears that it counts, when you will ask and what you are on now. Without a day the point is lost, without credit he feels cut off, and “let’s go on” gives nobody the turn."
    },
    {
     "q": "Your meeting is about the keys. You just said you will discuss the broken printer on Thursday. Jeroen starts again: “But it hasn’t worked for two weeks.” He should feel heard. What is the best reaction?",
     "kind": "best",
     "hint": "What is new in his second sentence?",
     "options": [
      "“Jeroen, I had already parked that one, hadn’t I? Moving on.”",
      "“Two weeks? I’ll add that on Thursday. Now the keys.”",
      "“Two weeks is long. Let’s sort out the printer first.”",
      "“Tell us your full story then, we have the time.”"
     ],
     "answer": "“Two weeks? I’ll add that on Thursday. Now the keys.”",
     "close": "“Tell us your full story then, we have the time.”",
     "why": "You take the new fact to Thursday and keep your tone. Letting him talk it out fits if it really gets to him; here there is no need. Turning the meeting round is too much."
    }
   ],
   "practice": [
    {
     "q": "You lead a meeting and a colleague starts on something that is not on the agenda. Put what you do in the right order.",
     "kind": "order",
     "hint": "What do you need to know before you interrupt someone?",
     "items": [
      "You check whether this may matter more than the agenda",
      "It doesn’t: you say his name and that you see his point",
      "You say who will pick up his point and on which day",
      "You ask someone the question the meeting was about"
     ],
     "why": "Sometimes the other point is more urgent, so you look at that first. If not, he wants to know that you heard him and when his point gets its turn. Only then can he let go of it and listen to the next question."
    },
    {
     "q": "At your parents’ table the talk has been about pineapple on pizza for fifteen minutes. The pizzeria is about to close, and you don’t know yet what anyone wants. You want to keep it friendly. What do you say?",
     "hint": "Which sentence stays friendly and gets to the order?",
     "options": [
      "“Pineapple, big subject. More on Sunday. Now: what do I order?”",
      "“We won’t settle this. I’ll order four margheritas for us.”",
      "“Let’s vote on it. Who is for pineapple and who is against?”",
      "“Pineapple, big subject. I’ll look up what Italians think.”"
     ],
     "answer": "“Pineapple, big subject. More on Sunday. Now: what do I order?”",
     "lintOk": "a natural wrong answer from real life; it happens to share no word with the lesson",
     "why": "You give the subject a place, and everyone knows what you want to hear from them now. Voting or looking it up is fun when there is time, but then it is about pineapple again. Ordering yourself is quick if you know what they like. By Sunday everyone will have their arguments ready, and tonight you simply have pizza."
    }
   ],
   "situation": {
    "scene": "The museum depot. The question is who gets the key of the new cabinet. Your colleague Lieke starts on the holiday rota and keeps talking.",
    "ask": "What do you say?",
    "model": "“Lieke, those holiday weeks have to be settled, I get that. I’ll put it on Wednesday’s team meeting. Now: who gets the key?”",
    "rubric": [
     "You honoured her point in her own words",
     "You named a day and who picks it up",
     "You ended with the question at hand"
    ]
   },
   "sayIt": "Think of the side track that pops up most in your meetings. Say your sentence out loud: point, day, question.",
   "terms": [
    {
     "term": "side track",
     "def": "A subject that leads away from the question at hand, unless it turns out to be the real one."
    },
    {
     "term": "parking",
     "def": "Putting a point aside with the name of who picks it up and the day."
    }
   ]
  }
 ],
 "setPiece": {
  "task": "A garden centre. Yara from the till says: “On Saturday the queue went all the way back to the pond. And on Monday I hear that I don’t look at people kindly enough.” Give back out loud what she said and what it does to her, and ask one open question. Wait two counts. Then she says: “I don’t mind smiling, you know. But at three I still hadn’t eaten.” Give that back too, promise nothing that isn’t yours to give, and finish on a friendly note. Together it takes about a minute.",
  "voice": {
   "kind": "free",
   "seconds": 75,
   "measure": [
    "pauses",
    "pace"
   ],
   "check": [
    "gaveBack",
    "oneOpen",
    "hisWord"
   ],
   "compare": "none"
  }
 }
};
