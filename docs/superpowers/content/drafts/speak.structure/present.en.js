// speak.structure (EN), topic present: A short presentation. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.structure.shape',
      gist: 'Say first what they will get, make at most three points, and close with something they can do.',
      title: 'Open, three points, close',
      pre: [
        {
          q: 'At the end of a workshop in the invoicing department you get three minutes to close. People are tired, and you want them to know what to listen for. Which sentence do you open with?',
          hint: 'They want to go home. What should they know after your first sentence?',
          options: [
            '“Before I start: thank you for being here this whole afternoon.”',
            '“We found seven things, and I’ll go through them with you now.”',
            '“I’ll tell you what we found and what I need from you.”',
            '“First, a quick word on why we held this workshop again.”',
          ],
          answer: '“I’ll tell you what we found and what I need from you.”',
          why: 'Now they know what is coming and that something will be asked of them. Announcing seven things is clear too, but nobody knows what to listen for, and everyone counts along to seven. Thanks can come later.',
        },
      ],
      parts: [
        {
          id: 'open',
          title: 'Say what they will get',
          teach: [
            'It is a quarter to five. The workshop in the invoicing department is over, someone is looking at his phone, and you get three minutes.\n\nStart with what they will get: “I’ll tell you what we found, and then I’ll ask you one thing.” That is your opening. Now they know why they should stay with you a little longer.\n\nYou know conclusion first from Projects, from “Closing report and presentation”. Here you are the one saying it.',
          ],
          why: [
            'If you don’t know where a story is going, you have to hold on to every sentence until it becomes clear.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Yvonne closes the workshop.\n\n“Three things we found, then one request. One: invoices without an order number sit the longest. Two: nobody knows who chases them. Three: they pile up on Fridays. My request: this week, write down which invoice got you stuck. On Tuesday we lay the notes side by side.”\n\nTom, who heads the department, nods. He knows what is being asked of his people.',
          },
          ask: ['r0'],
        },
        {
          id: 'three',
          title: 'Three points at most',
          teach: [
            'There are seven findings on the flip chart. Name all seven and nobody knows which one counts.\n\nPick three at most: the points that belong with your question. You can simply call the others the rest: “I’ll email you the other four on Friday.”\n\nThree is a rule of thumb from practice, not a law. If you have two, then there are two.',
          ],
          why: [
            'Choosing is your job. If everything sounds equally heavy, the listener decides what to remember, and it may be your smallest point.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'close',
          title: 'A close that asks something',
          model: { id: 'speak.structure.shape.close', after: 0 },
          teach: [
            '“Well, that was about it. Any questions?” That is how a talk drains away. Your close says what happens now, who does something and by when.\n\n“This week, write down where you get stuck. On Tuesday we look at it together.”\n\nWant to collect questions? Do that before your close. Then the last sentence of the afternoon is yours.',
          ],
          why: [
            'People get up after your last sentence. End on an open round of questions and the smallest detail may be what they carry out into the corridor.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'read',
          title: 'Read a toolbox talk aloud',
          teach: [
            'Now out loud. You read a short toolbox talk for the fitters of a grid company. At every bar, stop for one beat.\n\nListen back and check three places. After the opening, do you know what is coming? Can you count the three points? At the end, do you hear what is being asked of you, and by when?',
          ],
          why: [
            'With a text you have nothing to invent. That way you hear how an opening, three points and a close sound when you say them calmly.',
          ],
          voice: {
            kind: 'read',
            text: 'Three minutes on reversing on our site. | Then I’ll ask you one thing. | One: last week a van nearly hit a cyclist. | Two: it happened at the gate, where cyclists are hard to see. | Three: from Monday we park with the nose facing out. | My request: start doing it today, | and tell me on Friday where it doesn’t work.',
            seconds: 45,
            measure: ['pauses', 'phrases', 'pace'],
            check: ['pauseAtMarks', 'calmPace', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear after a good close: “Clear. Tuesday it is.”',
      recall: [
        {
          q: 'You have five minutes to explain a new report form to fitters. Which first sentence says what they will get?',
          hint: 'A fitter in a hurry hears the first sentence. What can he expect after it?',
          options: [
            '“This form has four fields fewer than the old report form did.”',
            '“I’ll take you through the new report form in five minutes.”',
            '“The form came after complaints from fitters and planning.”',
            '“Two things: what changes, and what you do differently on Monday.”',
          ],
          answer: '“Two things: what changes, and what you do differently on Monday.”',
          why: 'They now know what is coming and what it asks of them. “I’ll take you through” names the subject, but not what is in it for them. Four fields fewer is good news: your first point, after the opening.',
        },
        {
          q: 'Visitors are about to go into the sorting hall and you have three minutes. What belongs in it, because they will need it inside? Select all that apply.',
          kind: 'all',
          hint: 'Imagine they are inside a minute from now. What must they already know?',
          options: [
            'Where they may walk and where not',
            'How many parcels the sorting hall handles a minute',
            'That earplugs go in inside the hall',
            'What time of day the sorting hall is busiest',
            'Where to gather if the alarm sounds',
            'Which system in the sorting hall gives parcels a route',
          ],
          answers: [
            'Where they may walk and where not',
            'That earplugs go in inside the hall',
            'Where to gather if the alarm sounds',
          ],
          why: 'Route, earplugs and meeting point are needed inside. Numbers, busy times and systems are nice to tell along the way, at the machine itself. The year the sorting machine was built can wait too. A long time.',
        },
        {
          q: 'You have told fitters your three points about the digital job sheet. Which close can they act on this week?',
          hint: 'Pick one and ask yourself: who does something differently tomorrow?',
          options: [
            '“So: with the digital job sheet you have less paper and searching.”',
            '“Get to work on it this week, and ring me if it won’t work.”',
            '“Those were my three points. Who has something to add?”',
            '“Tomorrow, log your first job by phone; I’ll ring on Friday.”',
          ],
          answer: '“Tomorrow, log your first job by phone; I’ll ring on Friday.”',
          why: 'Who does what, and by when: that can start tomorrow. “Get to work on it” sounds like a request too, but on what exactly, and when is it done? The benefits sum up your story and ask nothing.',
        },
        {
          q: 'You give colleagues a short presentation about the reception desk. Your request has to be the last thing they hear. Put the four sentences in a good order.',
          kind: 'order',
          hint: 'Which sentence announces, and after which one does everyone get up?',
          items: [
            '“I’ll tell you what I saw at the desk, and then I’ll ask something.”',
            '“Between twelve and one the queue reaches the door.”',
            '“Is anything about that unclear? Tell me now.”',
            '“My request: next week, try spreading out your breaks.”',
          ],
          why: 'First what they will get, then the point, then room for questions and last your request. That way the sentence that sticks is yours.',
        },
        {
          q: 'You practise a talk for fitters about a new checklist. In your recording you hear, after point three: “Yeah, er, so that’s that. Questions?” How do you best end the second time?',
          hint: 'What will the fitters walk out with?',
          options: [
            'On your request: use the list from Monday on',
            'On your three points, briefly summed up in one line',
            'On their questions, because then it is well discussed',
            'On a thank you to the fitters, for their attention',
          ],
          answer: 'On your request: use the list from Monday on',
          why: 'What they hear last is what they take with them. A summary helps them remember, but doesn’t say what they have to do on Monday. Take questions just before your close, or they remember that last question and not your request.',
        },
      ],
      practice: [
        {
          q: 'These are some of the sentences in your presentation about the reception desk. What does each sentence do in your talk?',
          kind: 'match',
          hint: 'Read each one and ask whether it looks ahead, tells something, keeps something back or asks something.',
          pairs: [
            ['“I’ll show where visitors get stuck, then ask you something.”', 'Opening'],
            ['“At the desk there is just one chair for people waiting.”', 'One of the points'],
            ['“What I saw in the car park, I’ll email on Friday.”', 'What you leave for later'],
            ['“On Monday, send visitors by the side door and report back.”', 'Close'],
          ],
          why: 'The opening announces, a point tells what you found, the rest goes in the email and the close asks for something with a moment attached.',
        },
      ],
      situation: {
        scene: 'Ten visitors stand at the door of a sorting hall. You open the tour. They will see the packing line, the sorter and the loading dock. In the hall they must wear earplugs and stay inside the yellow lines.',
        ask: 'Open the tour in about half a minute.',
        model: '“Welcome. I’ll show you three places: packing, sorting and loading. It’s loud in the hall, so earplugs in, and stay inside the yellow lines. Questions? Ask them at every stop. Put your earplugs in now, and we’ll go inside.”',
        rubric: [
          'Your first sentences say what they will see',
          'You name no more than three points or rules at once',
          'Your last sentence says what they do now',
        ],
      },
      sayIt: 'Think of the next time you have to tell people something. Say your opening sentence and your last sentence out loud.',
      terms: [
        { term: 'opening', def: 'Your first sentence or two, in which you say what the listener will get.' },
        { term: 'close', def: 'The end of your talk: what happens now, who does something and by when.' },
      ],
    },
    {
      id: 'speak.structure.bridge',
      gist: 'Put a bridge sentence between two points that says what you just had and what comes now.',
      title: 'From point to point',
      pre: [
        {
          q: 'You are showing visitors round and have finished at the sorter. Now you are walking to the loading dock. You want them to follow the tour as one story. What do you say on the way?',
          hint: 'Someone at the back stopped listening for a moment. What helps her most?',
          options: [
            '“Right, now we’ll walk on to the loading dock, just follow me.”',
            '“That was sorting. Now: how a parcel gets out the door.”',
            '“That was sorting. Any more questions about the sorter?”',
            '“One more thing about the sorter: it also runs at night.”',
          ],
          answer: '“That was sorting. Now: how a parcel gets out the door.”',
          why: 'You close the last part and say what comes next. “On to the loading dock” says where they walk, not what they will see there. And with a round of questions you do close, but you don’t open anything yet.',
        },
      ],
      parts: [
        {
          id: 'sentence',
          title: 'The bridge sentence',
          teach: [
            'You have told them about the sorter and you want to get to the loading dock. “Er, yes, and then another thing.” The visitors can’t tell whether the last bit is finished.\n\nA bridge sentence says two things: what was that, and what comes now. “That was sorting. Now: how a parcel gets out the door.”\n\nOne sentence is enough. Then simply start the new point.',
          ],
          why: [
            'A listener can’t turn back a page. The bridge sentence tells her that a new part begins, and where to put it.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Tom gives a tour.\n\nAt the packing tables he tells them how a box is filled. Then: “Now the box is closed. The question is which lorry it belongs on.” At the sorter he answers that. Then: “So every box knows its door. Come along and you’ll see those doors.”\n\nA visitor who glanced at her phone picks up the thread again at every bridge.',
          },
          ask: ['r0'],
        },
        {
          id: 'why',
          title: 'Let them hear the link',
          model: { id: 'speak.structure.bridge.why', after: 0 },
          teach: [
            '“And point two” is allowed, but a bridge with a link says more: “So the boxes are sorted. Only: what time do they have to leave?”\n\nThat keeps a thread: every point hangs on the one before or on your opening.\n\nIf you can’t find a link between two points, check whether one of them belongs in this talk at all.',
          ],
          why: [
            'The link is in your head. If you don’t say it, the other person has to make it herself, or she remembers two loose facts.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'round',
          title: 'A round of Word bridge',
          teach: [
            'Now a round of Word bridge. You get a topic and three words that have little to do with each other. Treat them as your three points. In between, say what you just had and how you get to the next: “That was the coffee. And if you fetch coffee, you pass the stairs.”\n\nThis isn’t a real presentation yet, that comes next. If you stall, be quiet for a moment. Then say what you just told, then what comes now, and carry on.',
          ],
          why: [
            'With words that odd you can’t lean on the content. What holds your talk together is the sentence in between, and that is what you practise here.',
          ],
          drill: { id: 'bridge', promptId: 'topic:t13' },
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Ninety seconds, three points',
          teach: [
            'Record yourself for a minute and a half. Pick three things a new colleague should know about your project. Name them in your opening and put a bridge sentence between them.\n\nA gap is fine: a few beats of silence, then the bridge. More about daring to be quiet is in “Silence as an instrument”.',
          ],
          why: [
            'A pause only sounds like being lost when nothing connecting follows it. The bridge sentence shows that you know where you are.',
          ],
          voice: {
            kind: 'free',
            seconds: 90,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['wholePhrases', 'fewFillers', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What visitors say after a good tour: “I always knew where we were.”',
      recall: [
        {
          q: 'You first explain to engineers how to fill in a new form and then when it starts. Which sentence best takes you from the first part to the second?',
          hint: 'Look for the sentence that faces both ways.',
          options: [
            '“That’s how you fill it in. Is that clear to your crew so far?”',
            '“That’s how you fill it in. Now: when your crew starts using it.”',
            '“Now for something else: when your crew starts using it.”',
            '“That was my first point. Now I’ll move on to the second.”',
          ],
          answer: '“That’s how you fill it in. Now: when your crew starts using it.”',
          why: 'This sentence closes the filling in and opens the start date. “First point, second point” faces both ways too, but it gives just numbers: anyone who drifted off still doesn’t know what it is about.',
        },
        {
          q: 'Which bridge sentences let you hear what one point has to do with the other? Select all that apply.',
          kind: 'all',
          hint: 'After the sentence, can you explain why the second point follows the first?',
          options: [
            '“So that’s how big the scrap is. Only: who takes it on?”',
            '“That was the scrap. My next point is the rosters.”',
            '“That waiting costs us a trip. So I’m looking at planning now.”',
            '“Those were the waiting times. Another good point: the breaks.”',
            '“That was point two, now comes point three on my list.”',
          ],
          answers: [
            '“So that’s how big the scrap is. Only: who takes it on?”',
            '“That waiting costs us a trip. So I’m looking at planning now.”',
          ],
          why: 'In these two the second follows from the first: “only” and “so” make the link. “That was the scrap, my next point is the rosters” is a tidy bridge, but you don’t hear what those two have to do with each other.',
        },
        {
          q: 'Your talk opens with the queue at the canteen till. Point two is the waiting time, point three the new chairs. You cannot find a good sentence to lead into the chairs. What is the best thing to do?',
          kind: 'best',
          hint: 'Lay your third point next to your first sentence.',
          options: [
            'Check that the chairs belong with your opening, else drop them',
            'Say: “One other thing”, and tell them briefly about the chairs',
            'Make a longer bridge sentence that ties the two together anyway',
            'Swap the order around, so the chairs come first in your talk',
          ],
          answer: 'Check that the chairs belong with your opening, else drop them',
          close: 'Say: “One other thing”, and tell them briefly about the chairs',
          why: 'If you can’t find that sentence, the point often doesn’t belong. “One other thing” is honest and works if they really must know today, but check that first.',
        },
        {
          q: 'Halfway through your talk you lose the thread for a moment. Put in order what you do.',
          kind: 'order',
          hint: 'First win some time, then look back, then ahead.',
          items: [
            'You pause and look at the group',
            'You say in one sentence what you just told them',
            'You say what comes now',
            'You start on that point',
          ],
          why: 'The silence gives you air, the look back puts you and them in the same place, and the look ahead brings the next point back. A satnav also goes quiet while it recalculates, and nobody gets out of the car over it.',
        },
        {
          q: 'In your recording you hear four seconds of silence after point one, then: “That was the check-in. Now the waiting room.” What do you make of it?',
          hint: 'What does a listener know after that second sentence?',
          options: [
            'Good, but next time fill a silence like that with “let me see”',
            'Good, but next time tell them that you had lost the thread',
            'Good, but keep a silence like that shorter, or the listener drifts off',
            'Good: after the silence the listener knows at once where you are',
          ],
          answer: 'Good: after the silence the listener knows at once where you are',
          why: 'The bridge sentence catches the silence. Four seconds feel long to you, but a listener drifts off when nothing connecting comes after it. Say that you had lost the thread, and that is what he will notice.',
        },
      ],
      practice: [
        {
          q: 'In a presentation you want your audience to hear what is coming. So you say a short line between two parts. Which line fits which step?',
          kind: 'match',
          hint: 'Which sentence looks back at something you see, and which at something you know?',
          pairs: [
            ['From the problem to the cause', '“That’s what it looks like. Where does it come from?”'],
            ['From the cause to your proposal', '“Now we know that. What do we do about it?”'],
            ['From your last point to your close', '“Those were the three. Now my request.”'],
          ],
          why: 'Each line closes the last part and opens the next. After the problem you ask what causes it, after the cause what to do about it, and after your last point you say what you want from your audience.',
        },
        {
          q: 'A friend is showing you round his new house. In the kitchen he says: “No cooking goes on here.” Then he wants to go upstairs. Which sentence connects the kitchen with upstairs?',
          hint: 'A good bridge carries something from one room into the next.',
          options: [
            '“Right, up the stairs we go then, mind the little step.”',
            '“Cooking, no. Sleeping, yes. Come on, I’ll show you where.”',
            '“There’s new flooring upstairs, by the way, that was a job.”',
            '“Coffee in the kitchen first, or shall I show you the rest?”',
          ],
          answer: '“Cooking, no. Sleeping, yes. Come on, I’ll show you where.”',
          why: 'From not cooking to sleeping: the room behind and the room ahead share one sentence. The step and the flooring are useful to know, but the thread is gone.',
        },
      ],
      situation: {
        scene: 'You are showing visitors through a distribution centre. At the packing tables you have told them how a box is made to size. Now you are walking to the loading dock, where the boxes go into lorries by region.',
        ask: 'What do you say on the way?',
        model: '“So every order gets its own box. Only, a full box isn’t a delivered box yet. Come to the dock and you’ll see how it gets into the right lorry.”',
        rubric: [
          'You say what you just had',
          'You say what comes now',
          'One can hear why the one follows the other',
        ],
      },
      sayIt: 'Tonight, tell someone two things about your day, with a bridge sentence between them that names the link.',
      terms: [
        { term: 'bridge sentence', def: 'A sentence between two points: what was that, and what comes now.' },
        { term: 'thread', def: 'What connects your points to each other and to your opening.' },
      ],
    },
    {
      id: 'speak.structure.pitch',
      gist: 'Say what this listener has to hear to say yes: his problem, your solution, what it gives him and one step.',
      title: 'Pitching a proposal',
      pre: [
        {
          q: 'Small orders go out in boxes that are too big. You want Tom, the packing lead, to say yes to a smaller size. Which sentence do you start with?',
          hint: 'What annoys Tom himself, leaving your idea aside?',
          options: [
            '“I’d like to try a smaller box for the small orders.”',
            '“With a smaller box we’d buy a good deal less cardboard.”',
            '“Your people spend half the day stuffing paper into big boxes.”',
            '“My measurements show that many boxes go out half empty.”',
          ],
          answer: '“Your people spend half the day stuffing paper into big boxes.”',
          why: 'This is his department and his burden. Half-empty boxes are the same problem, but the way you measured it; Tom sees people stuffing. Your idea comes right after this, and less cardboard is a benefit for the buyer.',
        },
      ],
      parts: [
        {
          id: 'problem',
          title: 'Start with his problem',
          teach: [
            'You bump into Tom and start on box sizes. He nods politely and looks over your shoulder.\n\nStart with what he finds awkward himself, in his words: “Your people spend half the day stuffing paper into boxes.” Now it is about his department.\n\nOnly then comes your idea, briefly: “For small orders I want one smaller size.”',
          ],
          why: [
            'People say yes more readily to a solution for something that bothers them. Your finest detail is rarely that thing.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Tom runs packing. Small orders go out in boxes that are too big: his people fill them with paper, and the roll keeps running out. You want to try one smaller size on table three for two weeks. Tom has two minutes.',
            ask: 'How do you start, and what do you ask him for?',
            reveal: '“Your people fill half the box with paper, and then the roll is empty again. With a smaller size there is much less of that for small orders. Then someone has to fetch a new roll less often. May I try it on table three for two weeks, from Monday?”',
          },
          ask: ['r0'],
        },
        {
          id: 'benefit',
          title: 'What will he notice?',
          teach: [
            '“A smaller box saves cardboard.” Nice for the buyer. But what does Tom notice?\n\nName the benefit for him: what he will see differently on his own floor. “Someone has to fetch a roll of paper less often.”\n\nIf you aren’t sure, say you will count it during the trial. Don’t promise a number you haven’t got.',
          ],
          why: [
            'The same idea gives each person something different. Hearing someone else’s benefit, the listener has to work out for himself why it matters to him.',
          ],
          ask: ['r1', 'c0', 'c1'],
        },
        {
          id: 'step',
          title: 'Ask for one next step',
          model: { id: 'speak.structure.pitch.step', after: 0 },
          teach: [
            'Tom says: “Interesting.” And nothing happens, because you asked for nothing.\n\nAsk for one next step, small enough to say yes to now, with what and when: “May I try it on table three for two weeks, from Monday?”\n\nYou know the written version from Projects, from “Writing the proposal”. Here you have two minutes and no paper.',
          ],
          why: [
            'A whole plan needs thinking over and asking around first. A trial at a single table he can often answer straight away.',
          ],
          ask: ['r2'],
        },
        {
          id: 'objection',
          title: 'When he objects',
          model: { id: 'speak.structure.pitch.objection', after: 0 },
          teach: [
            'Tom says: “Another size? Then my people have to choose again.” That isn’t a no yet. It is what he needs to hear about before he says yes.\n\nAgree where he is right, say what you’ll do about it and ask for your step again: “True. That’s why we try one extra size, on one table. All right?”',
          ],
          why: [
            'An objection shows what is on his mind. Talk past it and it stays there, and it comes back later as a no.',
          ],
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Your pitch, on the clock',
          teach: [
            'Now a round of Structure frames: you pitch an improvement on the shop floor. The steps are on the screen.\n\nDecide two things before the clock runs: who is in front of you, and what he should say yes to at the end. Build the rest between those.',
          ],
          why: [
            'If you know whom you are talking to and where you want to end up, you only have to make the middle while the clock runs.',
          ],
          drill: { id: 'frame', promptId: 'frame:f10', frameKnown: true },
          ask: ['r4'],
        },
      ],
      said: 'What you hear after a good pitch: “Okay, and what do you need from me?” If you already said it, you hear: “Go ahead.”',
      recall: [
        {
          q: 'You want to try a digital job sheet at a grid operator. The head of admin’s month-end often runs late, because the fitters’ hours come in late. Which first sentence is best for getting her to listen?',
          kind: 'best',
          hint: 'Who is in front of you, and what bothers her?',
          options: [
            '“You spend each month waiting for the last few hours.”',
            '“The fitters find that paper job sheet very awkward.”',
            '“With a digital job sheet your month-end will be on time.”',
            '“A digital job sheet saves the company a lot of paper.”',
          ],
          answer: '“You spend each month waiting for the last few hours.”',
          close: '“The fitters find that paper job sheet very awkward.”',
          why: 'She recognises her own month, so she listens. “Will be on time” sounds stronger, but then you are already selling a solution, and promising what the trial still has to show. The fitters’ trouble is a good first sentence for their team leader. Less paper doesn’t keep her awake at night.',
        },
        {
          q: 'Tom runs the packing department. You suggest sorting the boxes on his rack by size. Which sentence names a benefit for him?',
          hint: 'Tom walks round his own department tomorrow. What does he see?',
          options: [
            '“Your people don’t have to do a thing, I’ll put up the stickers.”',
            '“Your new people then grab the wrong box less often.”',
            '“The buyer then sees sooner which box he has to reorder.”',
            '“The boxes are then neatly in order, as we agreed under 5S.”',
          ],
          answer: '“Your new people then grab the wrong box less often.”',
          why: 'This touches Tom’s people and their work. That they don’t have to do a thing is nice to hear, but it takes away an objection; it gives him no reason yet to say yes. The buyer has his own benefit.',
        },
        {
          q: 'You want a fixed bay for empty pallets at the loading dock. The woman in charge there quite likes it. Which last sentence asks for something she can say yes to now?',
          hint: 'Suppose she says yes. Do you both know what happens on Tuesday?',
          options: [
            '“May I try out a fixed bay at a few doors sometime soon?”',
            '“If you like it too, I’ll first work out the plan for the whole dock.”',
            '“May I tape off one bay at door four for a week, from Tuesday?”',
            '“Can you approve bays along the whole loading dock today?”',
          ],
          answer: '“May I tape off one bay at door four for a week, from Tuesday?”',
          why: 'One bay, one week, a start date: that is manageable. “A few doors sometime soon” sounds just as small, but after her yes you still have to agree where and when. Bays along the whole dock are too big for a short talk.',
        },
        {
          q: 'You want to tape off a bay for empty pallets at loading door four for a week. The loading dock supervisor has doubts. She says: “A bay like that costs me space.” What is the best answer?',
          kind: 'best',
          hint: 'She gets something back on her worry first. Where do you end after that?',
          options: [
            '“True. So it’s one bay, at one door. May we try it at door four?”',
            '“True, I see that. Shall I measure up the space again first?”',
            '“True, but your people will spend less of their time searching.”',
            '“It isn’t that bad, it’s just one bay. May we try it at door four?”',
          ],
          answer: '“True. So it’s one bay, at one door. May we try it at door four?”',
          close: '“True, I see that. Shall I measure up the space again first?”',
          why: 'You take her worry seriously, make the trial small and ask for your step. “It isn’t that bad” ends with the same question, but starts by telling her she’s wrong. Measuring first is fair if you have no answer, but here you have one.',
        },
        {
          q: 'You have one minute to win someone over to your idea. After twenty seconds you are still telling him how you worked it all out, and he looks at his watch. What do you do?',
          hint: 'What does he need in order to say yes or no in a moment?',
          options: [
            'You go on to your solution and explain it step by step',
            'You first give the figure behind your idea that took longest',
            'You say what he will notice and then what you ask of him',
            'You ask whether he would rather carry on some other time',
          ],
          answer: 'You say what he will notice and then what you ask of him',
          why: 'What he will notice gets his attention back, and with your request he can choose. Your solution step by step is another long explanation. Suggesting another time is polite, but then he still doesn’t know what you want from him.',
        },
      ],
      practice: [
        {
          q: 'You propose reusable crates between two sites. Which sentences say what the warehouse manager will notice himself? Select all that apply.',
          kind: 'all',
          hint: 'What is the manager standing next to tomorrow, with his own people?',
          options: [
            '“Your people have fewer empty boxes to flatten.”',
            '“Our CO2 figures will look better next year.”',
            '“Your cardboard skip fills up less quickly.”',
            '“The buyer has fewer new boxes to order.”',
          ],
          answers: [
            '“Your people have fewer empty boxes to flatten.”',
            '“Your cardboard skip fills up less quickly.”',
          ],
          why: 'Less flattening and a slower-filling skip he sees himself. Ordering fewer boxes is a gain too, and CO2 figures count as well, but someone else notices those.',
        },
        {
          q: 'You want to bring in a smaller box for small orders and put it to three people. Who gets which first sentence?',
          kind: 'match',
          hint: 'For each person, think about what is on their desk this week.',
          pairs: [
            ['The head of packing', '“Your people fetch new paper rolls all day long.”'],
            ['The buyer', '“You order filling paper that ends up in the bin.”'],
            ['Customer service', '“Customers email you about half-empty giant boxes.”'],
          ],
          why: 'The idea is the same every time: a smaller box. The first sentence follows from what bothers this person.',
        },
      ],
      situation: {
        scene: 'In the returns department whole boxes go into the skip, while the packing tables take new ones. You want a one-week trial: stack good boxes separately. Fatma, who runs returns, has her skip emptied twice a day. She says at once: “That’s extra work for us.”',
        ask: 'Pitch in a few sentences and answer her objection.',
        model: '“Your skip fills up twice a day with boxes that are still good. I want to stack them separately for the packing tables, so the skip needs emptying less often. (objection) True, stacking is extra. That’s why it’s one week first, and we see whether it is less work or more. May we start on Monday?”',
        rubric: [
          'You start with what bothers her now',
          'You name what she will notice, without a number you haven’t got',
          'You agree where she is right and ask for one step with a date',
        ],
      },
      sayIt: 'Which idea do you have at work right now? Say out loud who has to say yes, what they will notice and which one step you ask for.',
      terms: [
        { term: 'benefit for him', def: 'What the listener himself will notice differently if he says yes.' },
        { term: 'next step', def: 'Something small, with what and when, that the other person can say yes to now.' },
      ],
    },
    {
      id: 'speak.structure.cut',
      gist: 'When you get less time, keep your request and your strongest reason, don’t speed up and hand over the rest.',
      title: 'When your time is halved',
      pre: [
        {
          q: 'The steering group knows the problem and has to say yes or no to your trial today. You were given ten minutes. The chair says: “We’re running late, you get three.” What do you start with?',
          hint: 'What has to happen in that room today, even if nothing else does?',
          options: [
            'With the problem, so they know why you are there',
            'With your three causes, as your proposal rests on them',
            'With a request for ten minutes on another day',
            'With your proposal, and the strongest reason you have',
          ],
          answer: 'With your proposal, and the strongest reason you have',
          why: 'The yes or no is what your time was for, so that comes first. Starting with the problem fits when they do not know it yet, but here they do. Asking for another day fits when the decision can wait, and here it cannot. With three causes your three minutes are gone.',
        },
      ],
      parts: [
        {
          id: 'stays',
          title: 'What stays in',
          model: { id: 'speak.structure.cut.stays', after: 0 },
          teach: [
            '“We’ve run over: you get three minutes instead of ten.” You had eight slides.\n\nWhat stays: your request, the strongest reason and the one number or example that carries that reason. That is your core version. Make it in advance, on half a card, even when nobody asks.\n\nThe background, the measuring and the second idea don’t come along.',
          ],
          why: [
            'Under pressure you easily keep whatever comes first or what you worked on hardest. A choice you made at home only needs carrying out.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Your story for the steering group: how you measured, three causes of waiting at the dock, a proposal for fixed loading times and the planning. Drivers now often wait 40 minutes. The chair says: “We’re running over. Three minutes.”',
            ask: 'What do you keep, and what do you say first?',
            reveal: '“I’m asking today for a trial with fixed loading times, four weeks long. Drivers now often wait 40 minutes at the dock. You’ll get the measurements and the causes on one page this afternoon. May the trial start on Monday?”',
          },
          ask: ['r0'],
        },
        {
          id: 'say',
          title: 'Don’t speed up',
          teach: [
            'Don’t talk faster. Squeezing ten minutes into three gives a story nobody follows and that still doesn’t finish.\n\nNor should you say three times that you’ll be brief. Say it once: “Then I’ll give you the request and the reason.” And begin.\n\nNo need to apologise for the agenda. You didn’t make it.',
          ],
          why: [
            'Every sentence about the time comes out of your time. And someone who hears you hurrying listens to the hurry and less to your point.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'slot',
          title: 'Hand over the rest',
          teach: [
            'If the decision won’t fit in three minutes, don’t cram it in. Give what you can and ask for a new moment: “This needs ten minutes with questions. May we do it Tuesday?”\n\nSend the rest today: one page, with a name they can phone.\n\nThere is more on this in Projects, in “In front of the board”.',
          ],
          why: [
            'A yes given in a hurry can be taken back later. A new moment costs a week; a decision that has to be redone usually costs more.',
          ],
          ask: ['r3'],
        },
        {
          id: 'long',
          title: 'First the long version',
          teach: [
            'Take a proposal from your own work. You have a minute and a half.\n\nSay in your first sentence what you are asking. Then two or three reasons, with bridge sentences between them. End with your request.\n\nRemember your first sentence and your strongest reason. You’ll need them again in a moment, on the clock.',
          ],
          why: [
            'With your request in the first sentence, someone can cut you off anywhere without the most important thing missing.',
          ],
          voice: {
            kind: 'free',
            seconds: 90,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'endPoint', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
        {
          id: 'short',
          title: 'Cut while you talk',
          teach: [
            'Same proposal, now thirty seconds. Simply start your long version.\n\nAs soon as you begin your third sentence, the chair in your head says: “Wrap up.” Don’t start again. Finish your sentence and breathe. Give your strongest reason, say what you’ll send and make your request once more. Then be quiet.\n\nDidn’t work? Record again.',
          ],
          why: [
            'At home you shorten with a pen. In a meeting it has to happen halfway through your story, and that goes better once you’ve done it aloud.',
          ],
          voice: {
            kind: 'free',
            seconds: 30,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['endPoint', 'calmPace', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What a chair may say after a good short version: “Clear. Send that page and we’ll decide.”',
      recall: [
        {
          q: 'You had ten minutes to ask for a trial with the lorries’ return trips, and now you get three. What do you keep in your talk? Select all that apply.',
          kind: 'all',
          hint: 'What must someone know to say yes? The rest can go on paper.',
          options: [
            'That you want to combine return trips for four weeks',
            'How you collected the data on the trips',
            'That the lorries now often come back half empty',
            'Who helped to prepare the trial',
            'How many trips that was last week',
            'Which other trial ideas you dropped',
          ],
          answers: ['That you want to combine return trips for four weeks', 'That the lorries now often come back half empty', 'How many trips that was last week'],
          why: 'Request, reason and the one number. How you got the data and who helped belongs on the page you send, or waits until someone asks.',
        },
        {
          q: 'You are on the second of three causes and haven’t made your request yet. The chair says: “Half a minute left.” What is the best way to go on?',
          kind: 'best',
          hint: 'What must be said in those thirty seconds, whatever happens?',
          options: [
            '“Then my request: a four-week trial. I’ll send the rest.”',
            '“Right, I’ll just finish this cause and then get to my question.”',
            '“Then I’ll skip to the third cause, that’s the biggest one.”',
            '“Then let me sum up: the waiting has three causes.”',
          ],
          answer: '“Then my request: a four-week trial. I’ll send the rest.”',
          close: '“Right, I’ll just finish this cause and then get to my question.”',
          why: 'Your request is on the table even if you are cut off now. Finishing the cause is fine for half a sentence, but you risk missing your request. The biggest cause is a good reason, only nobody knows yet what for.',
        },
        {
          q: 'Tom gets five minutes instead of ten. The directors have to decide today, and his request is on the last slide. He wants to keep everything by talking faster. What do you advise him?',
          hint: 'What must the directors have heard today?',
          options: [
            'Keep the problem, with the biggest cause and one number',
            'Keep the first half of the slides, and email the rest',
            'Keep his request, with the strongest reason and one number',
            'Keep his story, and ask if it can move to next week',
          ],
          answer: 'Keep his request, with the strongest reason and one number',
          why: 'With the request, the reason and the number the directors can decide today. The problem with a cause fits when they just need to understand what is going on. Sending the rest later is good, but not the half that holds his request. Asking for a new slot fits when the decision can wait.',
        },
        {
          q: 'You get three minutes for a choice between two warehouse layouts, with many questions still open. What do you do?',
          hint: 'Can anyone choose responsibly in three minutes? If not, what do you need?',
          options: [
            'Ask for the decision today and say that it can be adjusted later',
            'Give your advice and strongest reason and ask for a new moment',
            'Show both layouts briefly and ask which one they like best',
            'Take your item off the agenda until there is enough time for it',
          ],
          answer: 'Give your advice and strongest reason and ask for a new moment',
          why: 'They hear where you stand and get time to choose. “It can be adjusted later” takes the pressure off, but a quick yes with many open questions often comes back. Take it off the agenda, and you don’t use your three minutes.',
        },
        {
          q: 'Your ten-minute talk first gives all the reasons and asks for something in the last sentence. Halfway through, the chair says: “Wrap up, your time is up.” What has the steering group heard by then?',
          hint: 'Picture your story in two halves. What is in the second?',
          options: [
            'The reasons, and what you’re asking follows from those',
            'A run-up, but not yet what you need from them',
            'Enough to say yes, since your best reason came first',
            'The beginning, and they’ll get the rest from your papers',
          ],
          answer: 'A run-up, but not yet what you need from them',
          why: 'With the request at the back, it is the first thing to be lost. To you it follows from your reasons, because you know where you were going. The steering group hears reasons and has to guess: money, people, a trial?',
        },
        {
          q: 'Your request was already in your first sentence. In the middle of your story you hear: “Wrap up.” Put in order what you do then.',
          kind: 'order',
          hint: 'First the sentence you are on, last the silence.',
          items: [
            'You finish your sentence and take a breath',
            'You give your strongest reason',
            'You briefly say what you will send today',
            'You close with your request and then stay silent',
          ],
          why: 'Your reason goes before the rest, in case they cut you off again. They know your request already; now it is your close, and after it you say nothing more.',
        },
      ],
      practice: [
        {
          q: 'You are locked out at your own front door. The neighbours are away and the spare key is inside. Your phone is on 3 per cent. You ring your housemate, who is close by. What do you say?',
          hint: 'Suppose the phone dies after your sentence. What happens then?',
          options: [
            '“My phone is about to die. Can you ring me back at the neighbours’?”',
            '“I’m locked out without a key. Do the neighbours still have ours?”',
            '“Don’t worry, nothing’s wrong. Do you have a minute for me?”',
            '“I’m locked out without a key. Can you come and let me in now?”',
          ],
          answer: '“I’m locked out without a key. Can you come and let me in now?”',
          why: 'If the phone dies now, your housemate knows enough. “Don’t worry” is kind when you have all the time in the world, but here it costs your last per cent. A key at the neighbours’, or ringing back there, is clever, except that nobody is in today.',
        },
      ],
      situation: {
        scene: 'Toolbox talk at a grid company. You had ten minutes on three things: from Monday everyone drives in by the side gate, there is a new report button in the app, and the Christmas hampers are coming. A fault call comes in: the crew has to leave in two minutes.',
        ask: 'What do you say, and what do you do with the rest?',
        model: '“One thing for now: from Monday you drive in by the side gate, the main gate is closing. I’ll put the report button and the hampers in the app this afternoon. Questions about the gate now, the rest tomorrow. So Monday: side gate.”',
        rubric: [
          'Your first sentence is the one thing that cannot wait',
          'You say where the rest can be found',
          'Your last sentence repeats what they have to do',
        ],
      },
      sayIt: 'Take the next presentation in your diary and write its core version on half a card: request, strongest reason, one number.',
      terms: [
        { term: 'core version', def: 'The short form you have ready in advance: your request, your strongest reason and the one number.' },
        { term: 'run over', def: 'Of a meeting: take longer than planned, so your time shrinks.' },
      ],
    },
  ],
};
