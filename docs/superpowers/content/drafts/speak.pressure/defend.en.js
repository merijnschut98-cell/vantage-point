// speak.pressure (EN), topic defend: Defending your view. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.pressure.claim',
      gist: 'A view needs a claim, a reason and evidence that this particular listener can check.',
      title: 'Claim, reason, evidence',
      pre: [
        {
          q: 'At the morning stand-up you say: “We should split the breakdown calls differently.” Arjan, the foreman, asks: “Why?” You say: “Because it’s better.” What has he heard from you now?',
          hint: 'Cross out the word “because” in your head. What does he know after your second sentence that he did not know before?',
          options: [
            'An opinion with a reason, so now it is his turn',
            'Roughly the same thing twice: that you want it',
            'A reason, but no proposal he could follow yet',
            'Evidence, since you see those calls yourself',
          ],
          answer: 'Roughly the same thing twice: that you want it',
          why: '“Better” just says once more that you like it. There is a “because” in front, but Arjan still doesn’t know what will be better. A real reason is, for example: “Then someone gets to the customer sooner.”',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three different things',
          model: { id: 'speak.pressure.claim.three', after: 0 },
          teach: [
            'Morning stand-up at a firm that maintains lifts. You say: “The vans should be loaded the evening before.” Arjan shrugs: “Says you.”\n\nHe is right. You only gave a claim: what you think. Two things go with it.\n\nThe reason: why. “Then the engineers don’t drive back to the stores.”\n\nThe evidence: how he can see it. “On Tuesday one of them went back twice for a door roller.”',
            'A no about your own time, such as “I can’t take on another client”, needs no proof. A view on how others should work does.\n\nFor the shape to say this in thirty seconds, see “Thirty seconds with PREP”. Here it is about what goes inside: which reason and which evidence can carry your point.',
          ],
          why: [
            'In 1958 the philosopher Stephen Toulmin described how an argument is built: claim, grounds, the step between them and three more parts. What you learn here is a simple version.',
            'From practice: a view on other people’s work without evidence goes to whoever says theirs loudest.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'proof',
          title: 'What counts as evidence?',
          teach: [
            'Evidence is something the other person could check: a count, a day and what happened on it, a thing you can point at.\n\nNobody can check “everyone knows that”. The same goes for “I have a feeling”. And how another company does it does not show what happens here.\n\nSeen only a little? Then say how little: “I watched two mornings.” It is small evidence, but it is real.',
          ],
          why: [
            'Blow two mornings up into “it always goes wrong here” and one good morning is enough to knock your whole story over.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'listener',
          title: 'Evidence for whom?',
          teach: [
            'Same claim, different listener. Arjan wants his engineers home on time. Mirjam in planning wants appointments with customers to hold. The director looks at the costs.\n\nPick the evidence that touches what this person worries about. Add nothing you made up: if you have not counted anything for him, you know what is left to do.',
          ],
          why: [
            'From practice: evidence about something the other person is not in charge of gets you a polite nod. After that nothing happens.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Esther thinks breakdown reports should come in more complete.\n\nTo Mirjam in planning she says: “Ask for the lift number on every call. Then we send the right engineer. (reason) On Monday two of them stood at the wrong building. (evidence)”\n\nTo Arjan she makes the same proposal, with: “Because of that, one of your people got home at seven on Monday.”',
          },
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Tell Arjan',
          teach: [
            'Now out loud, half a minute. The facts stay on the screen. You are talking to Arjan, the foreman.\n\nFirst say what you think. Then why. Then one thing he can check for himself. Stop there.\n\nListen back and ask of every sentence: is this my claim, my reason or my evidence? A sentence that is none of the three can go.',
          ],
          why: [
            'On a recording you quickly hear whether you are saying for the third time that you really think it is a good idea.',
          ],
          voice: {
            kind: 'free',
            text: 'Counted over two weeks: on 9 of 60 calls an engineer drove back for a part. You want the vans loaded the evening before. Arjan wants his people home on time.',
            seconds: 30,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'clearEnd', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you might hear after a stand-up: “Look, if you count it like that, I’m willing to talk about it.”',
      recall: [
        {
          q: 'You think engineers should only close a breakdown after a test run. You say three things about it. What is each sentence?',
          kind: 'match',
          hint: 'Ask of each sentence: is this what you want, why you want it, or something that happened?',
          pairs: [
            ['“Every repair should get a test run before it is closed.”', 'Claim: what you think'],
            ['“That way the engineer notices it still sticks, not the customer.”', 'Reason: why you think so'],
            ['“Last week three customers rang back within the hour.”', 'Evidence: something that really happened'],
          ],
          why: 'The first sentence is what you want. The second says why that helps. The third happened and is in the call log, so anyone can look it up.',
        },
        {
          q: 'Mirjam in planning says: “Friday is our worst day for breakdowns.” Which sentence is evidence for that?',
          hint: 'With which sentence could you open the call log and see whether it holds?',
          options: [
            '“Because on Fridays people’s heads are already at the weekend.”',
            '“So really we ought to put an extra engineer on Fridays.”',
            '“In October: 31 calls on Fridays, 19 at most on the other days.”',
            '“Just ask the engineers, they have known that for ages now.”',
          ],
          answer: '“In October: 31 calls on Fridays, 19 at most on the other days.”',
          why: 'You can check those figures, and they are about exactly this: whether Friday is the worst day. “Head already at the weekend” is a possible reason. “An extra engineer” is yet another claim.',
        },
        {
          q: 'You think fuses need a fixed place in every van. Which sentences are evidence Arjan can check for himself? Select all that apply.',
          kind: 'all',
          hint: 'Suppose he says: “Show me.” With which sentences can you then show or point at something?',
          options: [
            '“On Monday an engineer spent over ten minutes looking for a fuse.”',
            '“Surely everyone knows those vans are one great big mess.”',
            '“In three of the five vans they lay loose among the tools.”',
            '“I really have the feeling a lot of time goes into that searching.”',
            '“At a good company everything in the van simply has its own place.”',
          ],
          answers: [
            '“On Monday an engineer spent over ten minutes looking for a fuse.”',
            '“In three of the five vans they lay loose among the tools.”',
          ],
          why: 'Arjan can ask about Monday and look in the five vans. “Everyone knows” and “I have the feeling” say how sure you are, not what happens. “At a good company” is not about these vans.',
        },
        {
          q: 'You want breakdown reports to come with a photo from now on. You put it to Arjan, who wants his engineers home on time. What is the best evidence for him?',
          kind: 'best',
          hint: 'Where does he feel it himself?',
          options: [
            '“According to accounts, a photo saves us about 9,000 euros in engineer hours.”',
            '“Customers like it that they are allowed to show the engineer their problem.”',
            '“At lots of other firms a report has come with a photo for years.”',
            '“On Wednesday an engineer missed dinner at home: he had brought the wrong part.”',
          ],
          answer: '“On Wednesday an engineer missed dinner at home: he had brought the wrong part.”',
          close: '“According to accounts, a photo saves us about 9,000 euros in engineer hours.”',
          why: 'It is about his man and his evening, and it really happened. The amount may well be right, and it is good evidence for whoever looks after costs. Arjan looks after his crew.',
        },
        {
          q: 'You want the stand-up at seven, so that the engineers leave before the traffic. You have not counted yet how long they sit in it now. Arjan asks: “How much time does that save, then?” What do you say?',
          hint: 'What do you have, and what don’t you have? Say no more than that.',
          options: [
            '“I don’t know yet. I’ll count it next week and come back.”',
            '“A lot. Anyone who has ever left here at eight knows that.”',
            '“Count on half an hour per engineer, day after day.”',
            '“It’s about the traffic: whoever leaves later sits in it longer.”',
          ],
          answer: '“I don’t know yet. I’ll count it next week and come back.”',
          why: 'You have a reason and no evidence yet, and you say so. That half hour sounds strong, but you made it up: if someone checks it, Arjan stops believing your reason as well. “Whoever leaves later sits in it longer” is your reason once more.',
        },
      ],
      practice: [
        {
          q: 'Your flatmate says: “I really do the washing-up most often here.” Which sentence gives you evidence?',
          hint: 'With which one can you walk into the kitchen and check?',
          options: [
            '“Because I simply can’t stand a counter full of plates.”',
            '“Just ask my mum, I was already like that at home.”',
            '“And you think washing up is the worst chore there is.”',
            '“On the rota on the fridge I’m down five times out of seven.”',
          ],
          answer: '“On the rota on the fridge I’m down five times out of seven.”',
          why: 'The rota is there and you can count. That he can’t stand a full counter may explain why. What you think of washing up is a new subject. Save it for tomorrow.',
        },
      ],
      situation: {
        scene: 'Stand-up, six engineers and Arjan, the foreman. You think the logbook in the lift machine room should be filled in at every visit. Yesterday an engineer spent twenty minutes working out what his colleague had replaced last week: it was written down nowhere.',
        ask: 'What do you say, in three sentences?',
        model: '“Fill in the logbook in the machine room at every visit. Then the next engineer can see what has already been replaced. Yesterday someone was searching for twenty minutes, because last week’s work was written nowhere.”',
        rubric: [
          'Your first sentence says what you think',
          'Your reason says what it gets the engineers',
          'Your evidence really happened and can be checked',
        ],
      },
      sayIt: 'Pick something you thought at work this week. Say it out loud in three sentences: what you think, why, and how the other person can see it.',
      terms: [
        { term: 'claim', def: 'What you think or want: the sentence someone can disagree with.' },
        { term: 'evidence', def: 'Something the other person can check: a count, an event, a thing.' },
      ],
    },
    {
      id: 'speak.pressure.both',
      gist: 'Put the other side so well that its supporter nods, then look for the weak spot in your own case.',
      title: 'Give the other side the floor',
      pre: [
        {
          q: 'Ruben, a shift lead in the packing hall of a web shop, is against your plan to lay out every packing table the same way. Before you respond, you sum up his objection. When have you done that well?',
          hint: 'Who is the only one who can judge whether it is his side?',
          options: [
            'When you go back over his points one by one',
            'When he says: “Good of you to think it through.”',
            'When he says: “Yes, that’s what I mean.”',
            'When you put it shorter and sharper than he did',
          ],
          answer: 'When he says: “Yes, that’s what I mean.”',
          why: 'It is his objection, so he is the only one who knows whether you have understood it. You can repeat all his points and still miss what matters to him. “Good of you to think it through” is friendly, but doesn’t say whether you got it right.',
        },
      ],
      parts: [
        {
          id: 'nod',
          title: 'Until he nods',
          model: { id: 'speak.pressure.both.nod', after: 0 },
          teach: [
            'The packing hall of a web shop. You want every table laid out the same way. Ruben shakes his head: “My people pack different things in the evening than in the morning.”\n\nDon’t respond yet. Say his side first: “One layout suits the morning and gets in the way in the evening. Have I got that right?”\n\nIf he says no, you don’t know yet what it is about. Adjust until he nods. Leave out motives: “You don’t like change” is not his side.',
          ],
          why: [
            'In Intuition Pumps (2013) the philosopher Daniel Dennett passes on rules from the psychologist Anatol Rapoport: first put the other person’s position so clearly and fairly that they thank you for it. Criticism comes only after that.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'strong',
          title: 'Take their best argument',
          teach: [
            'Every proposal draws weak objections and strong ones. Knocking down a weak one feels nice and proves little.\n\nLook for the strongest counterargument: the objection that hits your plan hardest if it is true. Ask yourself: suppose I were Ruben, and sharp, and I wanted to stop this. What would I say?\n\nYou can also simply ask: “What do you see as the biggest problem with this?”',
          ],
          why: [
            'Pick the weak version and the strong one still turns up later, usually in the meeting itself. Then you hear it for the first time with ten people listening.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Esther wants packers to photograph every full box, to settle complaints about missing items.\n\nWeak objection: “Nobody will feel like doing that.”\n\nStrongest objection: “Ten seconds a box, times 600 boxes, and the lorry won’t wait.”\n\nShe says to Ruben: “Your worry is that with photos we miss the last lorry. Is that it?” Ruben: “Exactly that.”',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'weak',
          title: 'And where are you shaky?',
          model: { id: 'speak.pressure.both.weak', after: 0 },
          teach: [
            'Now look at your own case through their eyes. Which piece stands least firmly: your claim, your reason or your evidence? That is your weak spot.\n\nOften it is the evidence: you saw one shift, or counted one quiet day.\n\nFind it before the meeting. Measure more, ask around, or work out what you will honestly say if it comes up. Hiding it does not help: they will find it too.',
          ],
          why: [
            'From practice: if you already know your own weak spot, it does not throw you when someone else points at it.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'round',
          title: 'First for, then against',
          teach: [
            'Now a round of Debate. First you speak for a statement. Halfway a signal sounds and you speak against it, without stopping.\n\nThe second half is the point. Make the other side so good that someone who really thinks that way would nod. No mockery, and no “some people say that, but…”',
          ],
          why: [
            'Defending a side that is not yours feels odd. That is the exercise: you find out what holds up for the other person.',
          ],
          drill: { id: 'debate', promptId: 'opinion:o28' },
          ask: ['r5'],
        },
      ],
      said: 'What a colleague who disagrees with you might say: “I couldn’t have put that better myself.”',
      recall: [
        {
          q: 'You want every packing table laid out the same way. Team leader Ruben says: “Not all my packers are the same height, and one is left-handed. One layout will go wrong there.” First you sum up his objection. Which sentence gets a yes from him soonest?',
          hint: 'Which sentence holds his worry, no more and no less?',
          options: [
            '“You’re not looking forward to your people adjusting again.”',
            '“You want packers to decide for themselves how to work?”',
            '“With one layout, some of your people have to stretch or twist?”',
            '“You have a point, though people get used to nearly any table.”',
          ],
          answer: '“With one layout, some of your people have to stretch or twist?”',
          why: 'This is his objection: whoever is short or left-handed won’t be able to reach everything well. He said nothing about adjusting or deciding for themselves, you add that. And “people get used to” is already your answer, while you were only going to sum up.',
        },
        {
          q: 'Ruben disagrees with you. Put what you do in the right order.',
          kind: 'order',
          hint: 'What must he have approved before your opinion comes?',
          items: [
            'You let him finish',
            'You put his objection in your own words',
            'You ask if that is right and adjust until he says yes',
            'Only then you say what you think of it',
          ],
          why: 'You can only sum up once he has finished. His yes comes before your opinion, or he hears your answer while still thinking: that is not what I said.',
        },
        {
          q: 'You want returns to be handled in the mornings from now on. The biggest lorry leaves at eleven. You think in advance about what can be said against your plan. Which objection is it best to prepare for?',
          kind: 'best',
          hint: 'Which objection stops your plan if it is true?',
          options: [
            '“People don’t like it when their day is put together differently.”',
            '“Until eleven I need every single person at the packing tables.”',
            '“In the morning the returns table sits in the draught by the door.”',
            '“We’ve done returns in the afternoon for years and it went fine.”',
          ],
          answer: '“Until eleven I need every single person at the packing tables.”',
          close: '“In the morning the returns table sits in the draught by the door.”',
          why: 'If it is true, nobody is free for your returns in the morning and the plan cannot work like this. The draught is a real nuisance, but you solve it by moving the table. If there are people to spare in the morning, the draught is the first thing to fix.',
        },
        {
          q: 'You want the packers to have a fixed place for tape and boxes, because searching costs time. On Tuesday between ten and eleven you watched Ruben, and he searched fourteen times. Where is your story weakest?',
          hint: 'Suppose a packer says: “Come and have a look at four o’clock.”',
          options: [
            'In your proposal: a fixed place doesn’t help against searching',
            'In your reason: it isn’t certain that searching costs time',
            'In your number: you can’t count searching without a stopwatch',
            'In your evidence: you saw just one packer, and just one hour',
          ],
          answer: 'In your evidence: you saw just one packer, and just one hour',
          why: 'Perhaps others search less, or it is very different at four o’clock. Someone is going to say that, so before the meeting also watch someone else, and at a busy moment. Everyone believes that searching costs time. And you can count fourteen times perfectly well with tally marks.',
        },
        {
          q: 'You counted how often packers search for tape, but only in a quiet hour. Tomorrow you use that to propose a fixed place for the tape. What can you do today to make a stronger case? Select all that apply.',
          kind: 'all',
          hint: 'What makes your count better or more honest, and what only hides that something is missing?',
          options: [
            'Count for an hour in the afternoon rush as well',
            'Drop the number and say the packers search a lot',
            'Ask shift lead Ruben what goes differently when it is busy',
            'Stop mentioning that it was a quiet hour',
            'Work out what you say if someone asks about busy times',
          ],
          answers: [
            'Count for an hour in the afternoon rush as well',
            'Ask shift lead Ruben what goes differently when it is busy',
            'Work out what you say if someone asks about busy times',
          ],
          why: 'Counting in the rush, asking around and having an honest answer ready make your case stronger. If you leave out the number or the quiet hour, someone who keeps asking will find out anyway. And then they believe the rest less too.',
        },
        {
          q: 'You practise out loud for a meeting. First you say what speaks for your proposal, then what speaks against it. For the second you got no further than: “Some people don’t want that.” What do you do next time?',
          hint: 'What did you need in the second half and not have to hand?',
          options: [
            'Work out beforehand what a sharp opponent would say first',
            'Say the objections louder and with more conviction in your voice',
            'Quickly give three short objections instead of this one vague one',
            'Make your proposal sound less good, so the difference shows less',
          ],
          answer: 'Work out beforehand what a sharp opponent would say first',
          why: 'It wasn’t your voice: you just didn’t know a good objection. One that someone in the meeting may really raise is enough, because you can think of an answer to it. Three you make up quickly are often all weak.',
        },
      ],
      practice: [
        {
          q: 'Your girlfriend loves pineapple on pizza. You don’t, and still you give her side the floor. Which sentence gets a nod from her?',
          hint: 'Which sentence would someone who likes it say themselves?',
          options: [
            '“You like anything, as long as there’s cheese on it.”',
            '“You enjoy ordering something that shocks the whole table.”',
            '“You think: there’s fruit on it, so it’s basically healthy.”',
            '“That sweetness against the salty ham is what makes it fresh.”',
          ],
          answer: '“That sweetness against the salty ham is what makes it fresh.”',
          why: 'This is her reason, in words she would pick herself. The other three say something about her, not about the pizza. You still don’t have to order any after saying it.',
        },
      ],
      situation: {
        scene: 'Web shop, the packing hall. You want the crew to start ten minutes earlier every day to restock the tables. A packer says: “Then I can’t get my child to day care in time any more.”',
        ask: 'Put her side so that she nods. Then what is your own weak spot?',
        model: '“Starting ten minutes earlier clashes with dropping off your child, and that is not something you can move. Is that right?” My weak spot: I haven’t asked who can really be there at that time.',
        rubric: [
          'You put her objection without adding a motive or a joke',
          'You ask whether it is right',
          'You name a piece of your own case you have not checked',
        ],
      },
      sayIt: 'Think of someone who disagreed with you this week. Say their side out loud, so well that they would nod.',
      terms: [
        { term: 'strongest counterargument', def: 'The objection that hits your plan hardest if it is true.' },
        { term: 'weak spot', def: 'The piece of your own case that stands least firmly.' },
      ],
    },
    {
      id: 'speak.pressure.concede',
      gist: 'Concede what is true, rebut what is not, raise no objection you cannot answer, and end on your own point.',
      title: 'Give a point away',
      pre: [
        {
          q: 'You propose that patients choose their lunch only that morning. Yvonne, head of the hospital kitchen: “Then I get the numbers later.” That is true, and you have a way to handle it. You want her to keep thinking along with you. What do you do?',
          hint: 'She says something true. What happens to her trust if you talk around it?',
          options: [
            'You say “true” and tell her what you want to arrange for it',
            'You say it will probably turn out fine in practice',
            'You shelve your proposal until you have a better one',
            'You point out again how much food gets thrown away now',
          ],
          answer: 'You say “true” and tell her what you want to arrange for it',
          why: 'She is right. If you say so, she will listen to your solution too. If you say it will turn out fine, she thinks you don’t see her problem. And how much food is thrown away changes nothing about her morning.',
        },
      ],
      parts: [
        {
          id: 'which',
          title: 'Concede or rebut?',
          model: { id: 'speak.pressure.concede.which', after: 0 },
          teach: [
            'A hospital kitchen. You want patients to choose lunch on the day itself. The objections come fast.\n\nFor each one, check whether it is true.\n\nTrue, and your plan can cope: concede.\nNot true, and you can show it: rebut.\nTrue, and it breaks your plan: the proposal no longer works, so change it.\nYou don’t know: say what you will check.\n\nConceding just to be nice does not count.',
          ],
          why: [
            'Fight everything and you seem not to listen. Grant everything and you seem to have no proposal. What decides it is whether the point is true.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'grant',
          title: 'Concede it fully',
          teach: [
            'When you concede a point, do it without a discount. “True, there is more work between eight and ten.”\n\nNot: “A tiny bit, maybe.” Not: “I can see it feels that way.” And stick no “but” on it, because that takes it straight back. Full stop, a short wait, then your own sentence.\n\nMore on that order is in “Acknowledge first, then your view”.',
          ],
          why: [
            'A half-granted point comes back. The other person did not notice you heard it, and says it again, louder.',
          ],
          ask: ['r2'],
        },
        {
          id: 'answer',
          title: 'Raise nothing you can’t answer',
          teach: [
            'To rebut is to show with a fact or reason why an objection does not change your conclusion. “That takes too long.” “Last week the ward did it in four minutes.”\n\nYou may also raise an objection yourself, before they do. Only do that if you have something to set against it. “Of course there are downsides too”, and talking on, puts the downside on the table and leaves it there.',
          ],
          why: [
            'Daniel O’Keefe compared many studies (1999). Outside advertising, naming the counterargument and answering it persuaded better than leaving it out. There, naming it without an answer did worse, on average across many kinds of message.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'keep',
          title: 'End on your own point',
          teach: [
            'After you have conceded and rebutted, the other person tends to talk on about their point, and so do you. So close with what you want: “So: two weeks on one ward.”\n\nWhat you conceded may change your proposal. Smaller, another day, something extra arranged. That is no loss: your plan got better, and it is still your plan.',
          ],
          why: [
            'The last sentence is what stays when the meeting moves on. If that is the objection, people go home with the objection.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Esther suggests to the kitchen crew that soup be ladled out on the ward, not in the kitchen.\n\nA cook says: “They spill more on the ward. And the soup will be cold.”\n\nEsther knows: the spilling is true, she saw it herself. Cold is not: in the heated trolley she measured 68 degrees after half an hour.',
            ask: 'What does Esther say? Concede, rebut, and end on her proposal.',
            reveal: '“True, more gets spilled. I want to put a drip tray under it. After half an hour in the trolley I still measured 68 degrees. So I’d like to try it for a week on one ward.”\n\nThe true point gets a solution, the other a measurement. The last sentence is her proposal.',
          },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Yvonne has two objections',
          teach: [
            'Now out loud. Yvonne, head of the kitchen, is short on patience today. The facts stay on the screen.\n\nDecide for each objection: is it true? Then concede or rebut. And end each answer on what you propose, even if it takes a slightly different shape.',
          ],
          why: [
            'On paper you choose calmly. With someone in front of you, your first urge is to deny. That is the moment you practise here.',
          ],
          voice: {
            kind: 'reply',
            text: 'Patients now choose a day ahead; 1 in 5 lunches comes back full, counted over one week. Bread prep starts at eleven. Your trial: choosing in the morning, two weeks, one ward.',
            lines: [
              'So they only choose in the morning? Then I hear far too late what I have to make. How do you see that working?',
              'And that count of yours was a single week. I’m not turning my whole morning upside down for that.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['heldLine', 'noShrink', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'What an experienced colleague might tell you: “Go on, give her that point. It was hers already.”',
      recall: [
        {
          q: 'You suggest that patients choose their lunch on the day itself, not a day earlier. You get four objections. What do you do with each objection?',
          kind: 'match',
          hint: 'Ask two things of each: is it true, and can your plan cope with it?',
          pairs: [
            ['“The trolley comes later.” True, and ten minutes later is fine', 'Admit it, and leave your plan as it is'],
            ['“They eat it all as it is.” You saw full trays come back yesterday', 'Say what you saw and that it isn’t so'],
            ['“It clashes with the medicine round.” True, and that round is fixed', 'Admit it, and change your plan'],
            ['“Older patients won’t understand the choice.” You have no idea', 'Say that you are going to check it'],
          ],
          why: 'Ten minutes later is true but no problem, so you simply admit it. That everything gets eaten isn’t so: you saw the full trays. The medicine round can’t move, but your plan can. And about older patients you know nothing yet, so you find out.',
        },
        {
          q: 'On one hospital ward you counted how many lunches come back. You want to try something new there for two weeks. Sander, the team lead, says: “You counted on just one of the four wards.” What do you say?',
          hint: 'Does his point change anything about what you are asking for now?',
          options: [
            '“True, but on the other three it surely goes the same way.”',
            '“True. Then I’ll count on the other three for a month first.”',
            '“True, but I did count there for a full week.”',
            '“True. That’s why I’m trying it on that one first.”',
          ],
          answer: '“True. That’s why I’m trying it on that one first.”',
          why: 'He is right, and your trial can take it: you ask nothing of the other three. So don’t claim how things are there either. Counting for a month first sounds careful, but it puts your trial on hold. It is needed once you want to bring it in everywhere.',
        },
        {
          q: 'Your proposal means the hospital kitchen has to work differently. Yvonne, who runs it, says: “Then I have to rearrange the whole cold store.” That is true. Which sentences really say she is right? Select all that apply.',
          kind: 'all',
          hint: 'With which sentence can she think: he heard it, the way I said it?',
          options: [
            '“True, the way it’s laid out now won’t work then.”',
            '“I’m sure the cold store won’t be as bad as that.”',
            '“True, but after that you’ll find your things faster.”',
            '“That’s right. It will cost you an afternoon, and I’ll help.”',
            '“I do see that changing the cold store worries you.”',
          ],
          answers: [
            '“True, the way it’s laid out now won’t work then.”',
            '“That’s right. It will cost you an afternoon, and I’ll help.”',
          ],
          why: 'Only these two say that the cold store really has to change. “Won’t be as bad as that” makes it smaller than it is, and with “true, but” you talk straight past it. “Worries you” is about her feeling and not about whether she is right.',
        },
        {
          q: 'You suggest that patients choose their lunch on the day itself. Next week the hospital board decides. You heard they are afraid it will cost more. You don’t know that yet. What is best?',
          hint: 'You have a week. What do you need before you bring it up yourself?',
          options: [
            'Say yourself that it may cost a bit more, and carry on',
            'Wait to see if the board brings it up, and look into it then',
            'Look into the cost and raise the objection with your answer',
            'Say that in a hospital, money should not come first',
          ],
          answer: 'Look into the cost and raise the objection with your answer',
          why: 'You have a week, so you can bring the answer with you. If you wait and someone raises it, they may decide before you know anything. If you only say that it may cost more, you make their doubt bigger without an answer.',
        },
        {
          q: 'You propose that patients choose their lunch in the morning. Yvonne from the kitchen says she will then know the numbers later. You have already said: “That’s right.” You want to give her something she can say yes to today. Which sentence do you best end with?',
          hint: 'What should she still have in mind afterwards: her point, or something else?',
          options: [
            '“So that’s certainly something we need to look at carefully.”',
            '“How would you go about it yourself, if you could choose?”',
            '“That’s why it has to happen: far too many lunches come back full.”',
            '“So I’d like to try two weeks, with your numbers in by ten.”',
          ],
          answer: '“So I’d like to try two weeks, with your numbers in by ten.”',
          why: 'Your proposal is back, with her point built in: she hears when she gets her numbers. “Look at carefully” ends on the objection, and “far too many lunches” doesn’t solve her morning. Asking how she would do it fits when you have no proposal yet. It is nothing she can say yes to today.',
        },
        {
          q: 'You want a trial in which patients choose their lunch on the day itself, not from a list a day earlier. Sander, the team lead, says: “That can’t be done for patients on a diet.” Put your answer in the right order.',
          kind: 'order',
          hint: 'What does he hear first, and where do you end?',
          items: [
            '“True, with a strict diet someone has to check it first.”',
            '“On this ward that is 4 of the 28 beds.”',
            '“So those 4 stay on the list from the day before.”',
            '“That’s why I want to run the trial with the other 24.”',
          ],
          why: 'First he hears that he is right, then how many people it is about. Only after that can you say what you arrange for “those 4”. And you end with what you want from him: a trial with the other 24.',
        },
      ],
      practice: [
        {
          q: 'Patients will soon choose their lunch on a tablet. Last year they chose on paper, and the slips got lost. Yvonne from the kitchen says: “Letting them choose already failed last year.” What do you say?',
          hint: 'Which sentence says why it can go differently now?',
          options: [
            '“Back then the slips got lost. On a tablet they can’t.”',
            '“True, but now we have tablets, so it will go better.”',
            '“I understand that after last year you’re not keen on it.”',
            '“Other hospitals do it this way too, and it works there.”',
          ],
          answer: '“Back then the slips got lost. On a tablet they can’t.”',
          why: 'You name what went wrong back then, and why it can’t happen now. “We have tablets” comes close, but doesn’t say what a tablet solves. Showing understanding is kind, but the objection still stands. And other hospitals are not her kitchen.',
        },
      ],
      situation: {
        scene: 'A meeting in the kitchen. You want the bread trolley set up per ward, not per kind of bread. A staff member says: “Then I walk to the cold store three times as often.” You walked along yesterday: that is true for the cheese, not for the rest, because that is on the table.',
        ask: 'What do you say? Concede what is true, rebut the rest and end on your proposal.',
        model: '“True, you’ll walk more for the cheese. We can put that in a cool box next to the table. The rest is on the table already, I saw that yesterday. So I’d like to try it per ward for a week.”',
        rubric: [
          'You concede the true part without a “but”',
          'You rebut the rest with something you saw',
          'Your last sentence is your proposal',
        ],
      },
      sayIt: 'Pick an opinion of yours and the best objection to it. Say out loud: what is true in it, and what you still stand by.',
      terms: [
        { term: 'concede', def: 'To say out loud that an objection is true, with no discount and no taking it back.' },
        { term: 'rebut', def: 'To show with a fact or reason why an objection does not change your conclusion.' },
      ],
    },
    {
      id: 'speak.pressure.yield',
      gist: 'Decide beforehand what would change your mind, let the other person save face, and remove nothing that is true.',
      title: 'Bend or stand',
      pre: [
        {
          q: 'You are going to advise Ingrid, regional manager of four recycling yards, to put someone by the cardboard container on Saturdays. She will not like it. What do you settle beforehand, besides your arguments?',
          hint: 'There will be pressure in the meeting. How will you know whether to move?',
          options: [
            'Which new fact would make you change your advice',
            'How many times you will repeat it before letting go',
            'Who in the meeting is going to be on your side',
            'Which small point you can already give away to her',
          ],
          answer: 'Which new fact would make you change your advice',
          why: 'If you know that beforehand, you don’t have to wonder under pressure whether something is a reason to bend. Counting repeats only says how long you hold out. You can give a point away, but that doesn’t tell you whether your advice is right.',
        },
      ],
      parts: [
        {
          id: 'before',
          title: 'Set your tipping point first',
          teach: [
            'Tomorrow you tell Ingrid that someone should stand by the cardboard container on Saturdays. Work out tonight: what would change my mind? That is your tipping point.\n\nMake it something you can check: “If a new count puts rejections under 1 in 10, I withdraw my advice.”\n\nHer rank, her irritation and the third repeat are not on it. If she names a practical barrier, ask what would be possible.',
          ],
          why: [
            'In the meeting itself almost anything feels like a reason to give in: a sigh, a silence, the clock. What you wrote yesterday says what really is one.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'public',
          title: 'Don’t win before her people',
          teach: [
            'Ingrid says something that is not right, with her site leads at the table. “That’s not true” makes her the loser, and a loser rarely gives way.\n\nLet her save face: give her a route to change her mind without having been wrong. “On weekdays that’s right. Saturdays show something else.” Or: “Going by what was known then, that made sense.”\n\nIf it can wait, say it afterwards, just the two of you.',
          ],
          why: [
            'See also “Disagreeing with someone senior”, in Projects. Here it is about the sentence that leaves her room while the fact still gets on the table.',
          ],
          ask: ['r2'],
        },
        {
          id: 'bend',
          title: 'Bend without shrinking',
          model: { id: 'speak.pressure.yield.bend', after: 0 },
          teach: [
            'When your tipping point is reached, say so out loud and sitting up: “That changes my advice.” Then what changed it, and what you propose now.\n\nNo long sorry, no “I got that completely wrong”. You said in advance what would convince you, and it happened.\n\nAnd if it did not happen? Then don’t change your advice a little either, just to stop the nagging.',
          ],
          why: [
            'If you shrink when you change your mind, you make it hard on yourself next time. New advice with a reason sounds like someone who looks carefully.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Esther advised a second container for garden waste at the recycling yard. Her tipping point: if the one container does not fill up on Saturdays.\n\nThe site lead shows the collection slips: since September it is emptied on Friday evening, and it has not been full on a Saturday since. She did not know that.',
            ask: 'What does Esther say, in three sentences?',
            reveal: '“That changes my advice. With emptying on Friday evening, one container is enough. I suggest we keep it that way and look again in spring, because there will be more garden waste then.”\n\nShe names the fact, the new advice and what she does not know yet. No apology: going by what she knew, the first advice was reasonable.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'truth',
          title: 'What cannot come out',
          model: { id: 'speak.pressure.yield.truth', after: 0 },
          teach: [
            'A client asks: “Take that finding out.” A lot is open to discussion: the words, the place in the report, the tone, what they are already doing about it, what does go well.\n\nWhether it happened is not. If it is true, it stays in, number and all.\n\nIf the client insists, don’t decide that on your own. Say you will take it to your own project lead, and do.',
          ],
          why: [
            'A report that loses true things when someone pushes is worth nothing to the next reader. Nor to the client.',
          ],
          ask: ['r4', 'r5'],
        },
        {
          id: 'reply',
          title: 'That paragraph has to go',
          teach: [
            'Now out loud. Ingrid has read your report. The facts stay on the screen.\n\nSay what stays and why, and offer what you can do. After your answer there may be silence: don’t fill it with a discount. And let her save face, even when she turns sharp.',
          ],
          why: [
            'A short remark back, after your answer, tempts you to take something back after all. Here you practise not doing that.',
          ],
          voice: {
            kind: 'reply',
            text: 'Counted on four Saturdays: 7 of 20 cardboard containers rejected for other waste. Weekdays almost none. You only change if the count proves wrong. You can add her own plans next to it.',
            lines: [
              'That paragraph about the rejected containers has to come out. This report goes to the alderman too.',
              'So it says that, then.',
              'I asked you to help us, not to make us look like fools.',
            ],
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['heldLine', 'thenQuiet', 'calmPace'],
            compare: 'none',
          },
          ask: ['r6'],
        },
      ],
      said: 'What a client might say months later: “You disagreed with me, and I could just stay in my chair.”',
      recall: [
        {
          q: 'You advise putting someone at the cardboard bin on Saturdays, because visitors throw other waste in it. What would be a good reason for you to change that advice? Select all that apply.',
          kind: 'all',
          hint: 'Which ones can you check, and which really touch the reason for your advice?',
          options: [
            'The other waste turns out to go in at night, when the gate is shut',
            'Ingrid makes it very clear that she does not like the idea',
            'The rejections turn out to be the haulier’s doing, not the visitors’',
            'Someone in the meeting comes up with a good story against it',
            'There is a big sign now, and hardly anything is rejected any more',
          ],
          answers: [
            'The other waste turns out to go in at night, when the gate is shut',
            'The rejections turn out to be the haulier’s doing, not the visitors’',
            'There is a big sign now, and hardly anything is rejected any more',
          ],
          why: 'You can check those three, and they change the reason for your advice: nobody is needed there, or it wasn’t the visitors. That Ingrid dislikes it says nothing about the bin. And a “good story” is not a fact yet.',
        },
        {
          q: 'On Saturdays a lot of cardboard is rejected, and a sign did not help. You advise someone by the container. Regional manager Ingrid sees the problem, but says for the third time: “I have no staff.” What do you do?',
          hint: 'Has anything changed about the problem, or about what is possible?',
          options: [
            'Keep your advice and draw up a rota for her team',
            'Keep your advice and ask which hours would be possible',
            'Keep your advice and show what the rejected cardboard costs',
            'Change your advice to a bigger sign, which takes no staff',
          ],
          answer: 'Keep your advice and ask which hours would be possible',
          why: 'The cardboard is still being rejected, so your advice stands. Her shortage is real, so together you look for what is possible. Showing the cost helps when someone does not see the problem, but she already does. Drawing up a rota helps when she has the staff but no time to plan.',
        },
        {
          q: 'In front of her site leads Ingrid says: “The new signs have solved it.” That is right at two yards. At the other two you counted 7 of 20 cardboard containers rejected. They now decide on Saturday staffing. What is best?',
          kind: 'best',
          hint: 'The fact has to be on the table now. How, without making her the loser?',
          options: [
            '“That’s not right: at two yards it’s still 7 out of 20.”',
            '“I have figures. Shall we talk in private after this?”',
            '“I see that at two yards too. May I show the other two?”',
            '“Good that it helps. Shall I count again in a month?”',
          ],
          answer: '“I see that at two yards too. May I show the other two?”',
          close: '“I have figures. Shall we talk in private after this?”',
          why: 'She is partly right, and the missing piece is on the table before anything is decided. Waiting until you are alone is considerate if it can wait; here the decision comes first. “That’s not right” sets her against her own people.',
        },
        {
          q: 'You advised Ingrid to put someone by the cardboard container, to stop visitors’ other waste. Then you watched for three Saturdays yourself. Only clean cardboard went in, and still the haulier rejected every load. What do you say to her?',
          hint: 'Where did it go wrong, and what would someone by the container do about that?',
          options: [
            '“That changes my advice. Let’s go through the checks together.”',
            '“Three Saturdays isn’t much. I’ll count for another month first.”',
            '“My advice stands: with someone there you see what goes in.”',
            '“I should have seen that, sorry. I’ll start the count again.”',
          ],
          answer: '“That changes my advice. Let’s go through the checks together.”',
          why: 'You saw for yourself that clean cardboard went in, so someone by the container solves nothing. You say that your advice changes and what you now suggest. Counting longer fits when Saturdays differ; here it was the same three times. A sorry does not tell her what should happen now.',
        },
        {
          q: 'Ingrid wants your draft report changed. Which wishes can you grant without taking out anything true? Select all that apply.',
          kind: 'all',
          hint: 'After the change, does a reader still know what happened and how often?',
          options: [
            'Replace “chaos at the container” with exactly what you saw',
            'Add that she has already ordered new signs',
            'Move the Saturday count to an appendix that is not sent along',
            'Replace “7 of 20” with “containers are sometimes rejected”',
            'Also mention that it hardly happens on weekdays',
          ],
          answers: [
            'Replace “chaos at the container” with exactly what you saw',
            'Add that she has already ordered new signs',
            'Also mention that it hardly happens on weekdays',
          ],
          why: 'Plainer words, her measure and the good news make the picture more complete. An appendix that is not sent and “sometimes” take the finding out in practice.',
        },
        {
          q: 'Your report for Ingrid, the client, has a paragraph with a count that is correct. She says: “That paragraph comes out, I’m paying for this report.” What do you do?',
          hint: 'Who on your side should know about this before anything changes?',
          options: [
            'Take it out, since the client decides about their own report',
            'Leave it in and say you will discuss this with your project lead',
            'Take it out, and tell her manager about it verbally later on',
            'Soften it to “it happens sometimes” and tell your project lead',
          ],
          answer: 'Leave it in and say you will discuss this with your project lead',
          why: 'You don’t decide this alone and you change nothing in the meantime. The client pays for the work, not for another outcome. Going round her to her boss breaks trust. And softening it first and reporting it later is deciding it yourself.',
        },
        {
          q: 'You are going to defend a piece of advice to someone senior. Put these in the right order.',
          kind: 'order',
          hint: 'What do you do before the conversation, and what only after her objection?',
          items: [
            'Write down beforehand which fact would change your mind',
            'Hear her objection out in full',
            'Check whether she says something that touches that fact',
            'Say out loud whether your advice changes or stays',
          ],
          why: 'Write the fact down beforehand, and you don’t have to think of it while someone is pressing you. Whether she mentions such a fact you only know once she has finished. Then you say clearly whether your advice changes.',
        },
      ],
      practice: [
        {
          q: 'Your grandad says the dyke road is quicker than the motorway. You said: “Make it in under twenty minutes today and I’ll admit it.” He makes it in eighteen. What do you say?',
          hint: 'What did you agree to yourself?',
          options: [
            '“One trip doesn’t say much. Shall we do a new count on Thursday?”',
            '“Well done, Grandad. Now the motorway, so we can compare fairly.”',
            '“You were quicker today. At rush hour I’d still take the motorway.”',
            '“Eighteen minutes, so you’re right. From now on we take the dyke.”',
          ],
          answer: '“Eighteen minutes, so you’re right. From now on we take the dyke.”',
          why: 'You chose one trip and twenty minutes yourself, and he made it. So you admit it. Timing it more often is smart, if you agree on that beforehand. Bring it up now and you move the finish line afterwards. Grandad will remember that for years.',
        },
      ],
      situation: {
        scene: 'The regional manager’s office, just the two of you. Your report says that on three of the four recycling yards new staff are not given the induction. Ingrid: “That reads very harshly. Take it out.” You checked it with eleven new people.',
        ask: 'What do you say? What stays, and what do you offer?',
        model: '“I can see this is not nice to read. It stays in, because I asked eleven new people about it. I can add what the fourth yard does well, and what you are going to arrange from now on.”',
        rubric: [
          'The finding stays, with what it rests on',
          'You offer something that removes nothing true',
          'You leave her a way forward without beating her',
        ],
      },
      sayIt: 'Pick a view you are going to defend this week. Say out loud: “I will change my mind if…”',
      terms: [
        { term: 'tipping point', def: 'The fact about which you say beforehand: if that turns out so, I change my advice.' },
        { term: 'save face', def: 'What someone can do when they get a way to change their mind without having been wrong in front of others.' },
      ],
    },
  ],
};
