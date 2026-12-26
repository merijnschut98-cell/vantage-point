// pm.lead (EN): Leading people, 4 topics × 4 levels: influence without authority, feedback and difficult conversations, listening and coaching (MORE PIES, Toyota Kata), and leading teams and yourself.
export default {
  lessons: [
    {
      id: 'pm.lead.power',
      gist: 'Your influence comes mainly from expertise and reference power, because position power belongs to a role you do not have.',
      title: 'Where your influence comes from',
      pre: [
        {
          q: 'You are the youngest consultant on a client team and have no formal say over anyone. Which source of influence can you build fastest?',
          options: [
            'Position power, by asking the sponsor to give you a formal role',
            'Expert power, by knowing the data and the floor better than anyone',
            'Reward power, by promising people a mention in the final report',
            'Coercive power, by reporting people who miss actions to their boss',
          ],
          answer: 'Expert power, by knowing the data and the floor better than anyone',
          why: 'Expert power grows with your own work. Position, reward and coercive power depend on a role you don’t have.',
        },
      ],
      parts: [
        {
          id: 'sources',
          title: 'Five sources of power',
          model: { id: 'pm.lead.power.sources', after: 0 },
          teach: [
            'Power, in plain words, is the ability to get others to do something. The psychologists John French and Bertram Raven (1959) described five sources of power; Raven later added a sixth.\n\nPosition power comes with a role: legitimate power (the right to decide), reward power (bonuses, praise, good shifts) and coercive power (sanctions). Personal power comes from you: expert power (what you know) and referent power (people respect you and want to work with you). The sixth is information power: having facts others need.',
          ],
          why: [
            'People do what you ask when it gains or costs them something, or when they trust you. A role gives you the means to reward, punish and decide. Trust comes from what you know and do.',
          ],
          simpler: [
            'Think of a captain and a harbour pilot on a ship. The captain may give orders because of the rank. The pilot has no rank, but knows the channel so well that the captain listens.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'junior',
          title: 'Lacking position power',
          teach: [
            'As a junior consultant you have almost no position power. A stakeholder, anyone who can help or block your project or who feels its effects, doesn’t report to you. Even the sponsor, the senior manager who commissioned the project and backs it, only lends you a little of their position power, and it wears thin each time you use it.\n\nSo your influence comes from expert, referent and information power. The good news: those three build up with your own work, week by week.',
          ],
          why: [
            'Position power is borrowed from the organisation: it belongs to the role, not to you. When you use your sponsor’s power you draw on their credit, and each request leaves less.',
          ],
          simpler: [
            'Think of a lodger who keeps borrowing the landlord’s car. Each time the tank is a bit emptier and the landlord a bit less happy. This never builds you a car of your own.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'personal',
          title: 'Skill and reference',
          teach: [
            'Expert power is visible competence: your numbers are right, you know the line, you can explain a method simply. Referent power is being someone people want to work with: you keep your word, share credit and are on the floor, not only in the meeting room.\n\nGary Yukl’s overview of the research (Leadership in Organizations) finds that personal power tends to go with more commitment, and position power, used hard, with grudging compliance or resistance. A tendency, not a law.',
          ],
          why: [
            'People listen to someone whose work has proven right, and like to work with someone who keeps their word. That trust comes from behaviour they have seen themselves, not from a title.',
          ],
          simpler: [
            'Think of the local baker. The bread is good and the ovens are running when the sign says so. That is why people come back and ask the baker for advice, though the baker is nobody’s boss.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'commit',
          title: 'Compliance or commitment',
          teach: [
            'Compliance is doing what was asked, with minimum effort, because you have to. Commitment is doing it because you agree, so people also fix the problems you didn’t foresee. Position power can buy compliance; improvement work needs commitment, because the operators keep the change alive after you leave.\n\nThe same holds when you are team captain. The title gives you a little legitimate power, but your team follows you for what you know and how you treat them.',
          ],
          why: [
            'Someone who must do something does the minimum, because the plan is not theirs. Someone who agrees treats it as their own work and solves what nobody asked. That is why an improvement only lasts with commitment.',
          ],
          simpler: [
            'Think of a student who cleans the shared kitchen because the rota says so, and a student who does it because they want a tidy kitchen. The reluctant student stops where the rota stops; the keen student also wipes the shelves nobody mentioned.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Pitfalls and an example',
          teach: [
            'Typical failures: borrowing power too often (“the director wants this”), which turns you into a messenger; and bluffing expertise, which costs you expert power the day it’s found out.\n\nWhat you hear when your power is growing: people come to you with questions you didn’t ask for. Fixed hours from people who report to someone else come from a small request and something in return. A sharp question for each week: which source of power did I build, and which did I spend?',
          ],
          why: [
            'Calling on the sponsor uses up authority that is not yours, and people learn to wait for the sponsor. If you bluff, you lose the expertise your influence rests on once it is found out.',
          ],
          simpler: [
            'Think of a teenager who answers every question with: ‘my dad says…’. Soon people listen to the dad and not the teenager. And anyone who bluffs an answer is not believed afterwards.',
          ],
          example: {
            kind: 'worked',
            text: 'At a metal parts maker, your project needs the planning team to log changeover times, how long a machine stands still while it switches to another product, by hand for four weeks. The planning lead, Erik, says: “We don’t have time for that.” You have no say over him.\n\nWhich power can you use? Position power is out: you could ask the sponsor to order it, but you’d get compliance and sloppy data. Information power: you have last month’s downtime figures, which Erik has been asking for. Expert power: you can show that three changeovers cause half the downtime.\n\nWhat you do with Erik, the planning lead: bring him the downtime figures, show him the three changeovers that cause half the downtime, and ask: “If we log only these three for four weeks, is that doable?” A smaller request, his own problem, and data he values.',
            split: 'What you do with Erik',
          },
          ask: [
            'r2',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “You can’t make them, so give them a reason to want it.”',
      recall: [
        {
          q: 'As a team leader you get people to do things in four ways. Soon you will work with the same people as an adviser, but you will no longer be their boss. Which way do you keep?',
          options: [
            'People who work well get the good shifts from you',
            'You decide who works on which job',
            'People who break agreements get a warning from you',
            'People like to help you, because you always helped them',
          ],
          answer: 'People like to help you, because you always helped them',
          why: 'Sharing out shifts, assigning jobs and giving warnings belong to the position: your successor will do that. What people do for you because they value you, you earned yourself. That is called referent power, and you can build it without being the boss.',
        },
        {
          q: 'You ask a shift lead to fill in a new list. They fill it in, and no more. They notice that a column is missing every day, but do not say so. What does that tell you about their support?',
          options: [
            'They are really behind it, because they do what you agreed',
            'They do what they must, but the project has not become theirs',
            'They are against the project and try to stop it this way',
            'They do it for you, because they think highly of you as a person',
          ],
          answer: 'They do what they must, but the project has not become theirs',
          why: 'Someone who is behind it wants it to work and would have told you about that column. They are not working against you, because the list is filled in. This is called compliance. Ask what they would want to get out of the list themselves.',
        },
        {
          q: 'With each request you tell the shift leads: “The director wants this.” At first that works well. Why is it still better not to do it too often?',
          options: [
            'Soon they listen to the director and no longer to you',
            'The director gets too many questions and drops out',
            'They do it too fast, and make mistakes because of that',
            'The director does not want to be named in small matters',
          ],
          answer: 'Soon they listen to the director and no longer to you',
          why: 'They do it for the director, and you become a messenger. If the director is away, nothing happens. The director may not like it either, but the biggest loss is your own influence. Better explain what it brings them, and save that name for when it is really needed.',
        },
        {
          q: 'You are team captain. What gives you the most lasting influence over your team?',
          options: [
            'The title, because it gives you legitimate power over the others',
            'Being able to report people who miss actions to the manager',
            'What you know and how you treat people: personal power',
            'Deciding who gets the interesting tasks, as a reward',
          ],
          answer: 'What you know and how you treat people: personal power',
          why: 'A captain is not a real boss, so the title does not carry much weight. Handing out tasks or reporting people works as long as you are allowed to. If you know a lot and treat people well, they still listen when you are no longer captain.',
        },
        {
          kind: 'all',
          q: 'You are a young consultant in a client’s team. Your sponsor is the director. Which statements about your influence are correct? Select all that apply.',
          options: [
            'Because of your position you may give the people in the team orders',
            'The people in the team do not have to do what you say',
            'Knowing what is going on gives you the right to decide',
            'If you keep mentioning the director, it helps less every time',
            'If the director emails the team, everyone does it gladly',
          ],
          answers: [
            'The people in the team do not have to do what you say',
            'If you keep mentioning the director, it helps less every time',
          ],
          why: 'You are not their boss, so you have to win people over. Threatening with the director may work once; after that people avoid you. After an email from the director they do what they must, but not because they want to.',
        },
        {
          kind: 'match',
          q: 'Even without a senior position you can build influence: with what you can do, with who you are and with what you know. Match each behaviour to the kind of power that grows from it.',
          pairs: [
            [
              'You explain a method so that everyone gets it',
              'Expert power: people see that you know your trade',
            ],
            [
              'You keep your word, even on small promises',
              'Referent power: people trust you as a person',
            ],
            [
              'You are the first to know what the customer wants to order next month',
              'Information power: you have news that others need',
            ],
          ],
          why: 'If you can explain something well, people come to you with questions about the work. If you do what you promise, they want to work with you. And if you know sooner than the planner what the customer wants, the planner needs you.',
        },
      ],
      practice: [
        {
          q: 'A shift lead who does not report to you thinks your measurement is pointless. What is the best way to win their commitment?',
          options: [
            'Show them their own breakdowns in your measurement and ask them to check it with you',
            'Ask the sponsor to explain to them why the measurement is needed',
            'Send them the schedule of the measurement, so they know what is coming',
            'Promise that the measurement is short and costs their crew no time',
          ],
          answer: 'Show them their own breakdowns in your measurement and ask them to check it with you',
          why: 'If they see their own breakdowns in your figures, the measurement helps them too. Someone who checks the figures wants to know what comes out. If the sponsor asks, they do what they must and stop once nobody is looking. And they still find a short measurement pointless.',
        },
      ],
      situation: {
        scene: 'You are at a dairy plant. The quality manager won’t share the complaint data your project needs: “That’s confidential, and frankly, what will you do with it?” You can’t order them to.',
        ask: 'What do you do?',
        model: 'I’d use what I have, not what I don’t. First I’d ask what worries them: misuse, blame for their department? Then offer something they value: “I can link the complaints to the line stops, which shows which complaints come from the process and not from your checks. You see the analysis first, before anyone else.” And I’d ask for a smaller piece: only last quarter, anonymised.',
        rubric: [
          'Asks what worries them before asking again',
          'Offers information or expertise they value in return',
          'Makes a smaller, safer request instead of escalating',
        ],
        pushback: {
          lines: [
            '“I’ve had consultants before. The data ends up on a slide that blames my department.”',
            '“If the director wants you to have it, let them ask me themselves.”',
          ],
          model: '“I get that, and it’s a fair worry. That’s why you see every slide with your data before anyone else, and you can stop anything that misrepresents it. I could ask the director, but I’d rather earn it. Shall we start with last quarter, anonymised?”',
          rubric: [
            'Acknowledges their bad experience',
            'Offers a concrete safeguard that they control',
            'Keeps escalation in reserve and makes a smaller request',
          ],
        },
      },
      sayIt: 'Explain to a new junior consultant in 60 seconds where your influence comes from when you have no formal authority.',
      terms: [
        {
          term: 'Position power',
          def: 'Power that comes with a role: the right to decide, to reward and to sanction (French and Raven).',
        },
        {
          term: 'Expert power',
          def: 'Influence from visible knowledge and skill that others need.',
        },
        {
          term: 'Referent power',
          def: 'Influence because people respect you and want to work with you.',
        },
        {
          term: 'Compliance',
          def: 'Doing what was asked with minimum effort, because you have to; the opposite of commitment.',
        },
        {
          term: 'Stakeholder',
          def: 'Anyone who can help or block your project, or who feels its effects.',
        },
        {
          term: 'Sponsor',
          def: 'The senior manager who commissioned the project and backs it; your last resort when you’re stuck.',
        },
      ],
    },
    {
      id: 'pm.lead.persuade',
      gist: 'Cialdini\'s principles are tendencies, not buttons; use them only when what you say is true and the other person would still agree knowing everything.',
      title: 'Persuasion principles, used honestly',
      pre: [
        {
          q: 'You want shift leads to use a new board. People are more likely to do something if others like them do it too: that is called social proof. Which line makes use of that?',
          options: [
            '“The plant manager has made this board mandatory for the whole plant from Monday.”',
            '“Shifts B and C have used it for a month and now hand over in half the time.”',
            '“We have just three boards for the whole plant, so sign up before they’re gone.”',
            '“Last month I covered your night-shift handover, so now do me a favour and use this board.”',
          ],
          answer: '“Shifts B and C have used it for a month and now hand over in half the time.”',
          why: 'Shifts B and C do the same work, so what works for them can work here too. The other lines work differently. Making it mandatory is force, “just three boards” makes the board scarce, and the line about the night shift asks something back for a favour.',
        },
      ],
      parts: [
        {
          id: 'seven',
          title: 'Seven principles',
          model: { id: 'pm.lead.persuade.seven', after: 0 },
          teach: [
            'Robert Cialdini’s Influence (1984) described six principles that make people say yes: reciprocity, commitment and consistency, social proof, authority, liking and scarcity. In Pre-Suasion (2016) he added a seventh, unity: the sense of “we”, of belonging to the same group.\n\nReciprocity is the strong habit of repaying what we receive. Commitment and consistency: once people have said something in public, they tend to act in line with it. So ask for a commitment in the team meeting, where others are listening.',
          ],
          why: [
            'People decide faster than they think and use fixed rules of thumb, such as “if someone helped me, I help them back”. Cialdini described those rules, and knowing them shows why a request lands or does not.',
          ],
          simpler: [
            'Think of a neighbour who took in your parcel when you were out. Later the neighbour asks you to look after the dog, and you say yes without hesitating. You want to give something back, though nowhere is it written that you must.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'others',
          title: 'Proof, authority, liking, scarcity',
          teach: [
            'Social proof: people look at what similar others do, especially when they are unsure. “Shift B already works this way” beats “the method says so”. Authority: people follow credible experts, so show where your knowledge comes from. Liking: we say yes more easily to people we like and who are like us. Scarcity: what is rare, or about to go, seems more valuable.\n\nUnity goes further than liking: “we, the people of this plant” rather than “you and me”.',
          ],
          why: [
            'When you are unsure, the cheapest thing is to lean on someone else: what peers do, what an expert says, what a likeable person asks. Scarcity works because losing often feels heavier than never having had.',
          ],
          simpler: [
            'Think of a street full of cafés where you cannot decide. You see that a café is packed while another is empty, and you walk into the busy place. When you are unsure, you look at what others do.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'firm',
          title: 'How solid is it?',
          teach: [
            'How solid is it? The principles are well known, but some famous studies hold up less well than the book suggests. A replication is a repeat of a study by other researchers. A hotel study (Goldstein, Cialdini and Griskevicius, 2008) found more towel reuse when a card said most guests in that room reused theirs; a replication in Germany (Bohner and Schlüter, 2014) did not find it, and a later meta-analysis found a small effect.\n\nSo treat the principles as tendencies that differ by setting, not as levers.',
          ],
          why: [
            'A result from one study depends on the people, the place and the moment. That is why a repeat can give a different result. The more often an effect holds, the more you can count on it.',
          ],
          simpler: [
            'Think of a weather forecast. It often says what is coming, but not always and not everywhere. You take an umbrella as a bet, not as a certainty. The principles of Cialdini are like that: often useful, not always true.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'honest',
          title: 'Persuading or manipulating',
          teach: [
            'The line between persuasion and manipulation: is it true, and would they still agree if they knew what you were doing? Real social proof, real scarcity (“the line is only down on Saturday”), real expertise: fine. Fake deadlines, an invented “everyone already agreed”, flattery: that is manipulation, and it costs your credibility when it comes out.\n\nCialdini himself warns against dishonest use. The same test applies to tricks from negotiation, such as a high first offer that serves as an anchor.',
          ],
          why: [
            'A trick works only while the other person does not see through it. So the test is: is it true, and would they still agree if they knew everything? If it comes out, it also costs you credibility.',
          ],
          simpler: [
            'Think of a web shop that shows “almost sold out!” while the warehouse is full. You order, spot the trick and do not believe that web shop afterwards. Persuading honestly means saying what is true and doing nothing the customer would reject if they knew everything.',
          ],
          ask: [
            'r2',
            'r3',
          ],
        },
        {
          id: 'phrases',
          title: 'Phrases that work',
          teach: [
            'Lines that work on a project. Social proof: “Line 2 tried it for two weeks; their team leader can tell you how it went.” Authority: “This is how many Lean plants run handovers, and here is our own data.” Unity: “We all want fewer weekend call-outs.” Liking: find real common ground, not forced small talk.\n\nTypical failure: stacking five principles in one e-mail, which reads like a sales pitch. Pick the one that fits the person. A sharp question: which principle would move this person, honestly?',
          ],
          why: [
            'A single principle that fits the person feels like a good argument. Stack five and the reader notices a technique behind it, and it reads as selling.',
          ],
          simpler: [
            'Think of a hairdresser who suggests a style that suits you. A fitting suggestion convinces; a pile of suggestions sounds like selling. If you see the hairdresser looked at you, you trust the advice.',
          ],
          example: {
            kind: 'worked',
            text: 'At a food plant, you want the night shift to try a new handover checklist. The night shift lead, Mo, is unconvinced: “Another form.”\n\nWhich principle fits? Not authority: the night shift is used to rules from day people and pushes back on them. Social proof from peers: the late shift used the checklist for three weeks and cut start-up problems from five to two a week. Unity: “we all want fewer calls at 3 a.m.”\n\nWhat you do to win Mo over: ask the late shift lead to walk Mo through the new checklist at the 22:00 handover, show the late shift’s start-up problems before and after, and ask Mo to try it for two weeks and change what doesn’t fit. True, peer to peer, and his choice.',
            split: 'What you do to win',
          },
          ask: [
            'r5',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “If it works on line 2, show me line 2.”',
      recall: [
        {
          q: 'Cialdini first described six principles with which you persuade people. In 2016 a seventh was added: people are more likely to help someone who belongs to their own group. Which sentence makes use of that?',
          options: [
            '“There is room for just two more people in the trial.”',
            '“I helped you out last week too.”',
            '“You know I think you are one of the nicest people here.”',
            '“We on the night shift solve this together.”',
          ],
          answer: '“We on the night shift solve this together.”',
          why: '“We on the night shift” says: we belong together. Cialdini calls that unity. It is more than liking someone. Use it if you really belong to the group, because otherwise people see through it.',
        },
        {
          q: 'Cialdini described what helps to persuade people, such as saying that others do it too. A colleague thinks this works on everyone. What is the best answer?',
          options: [
            'It works mainly in sales and advertising, and in a factory you hardly notice any of it',
            'It works sometimes: in new research the effect was often smaller, and it differs by situation',
            'It no longer works, because Cialdini withdrew his first six principles in 2016',
            'It no longer works, because most managers know it by now and do not fall for it any more',
          ],
          answer: 'It works sometimes: in new research the effect was often smaller, and it differs by situation',
          why: 'A well-known example is a card in a hotel: “most guests use their towel more than once”. That helped in the first study, but not when it was repeated elsewhere. So use such a principle as a good chance and not as a button.',
        },
        {
          q: 'You want a manager to agree. You say: “The rest of the management team has already agreed.” But two of them you have not asked yet. What do you call this?',
          options: [
            'Honest persuasion, because most of them really agreed',
            'Using team spirit, because you mention the whole team',
            'Manipulation, because they decide on something untrue',
            'Using authority, because you refer to other managers',
          ],
          answer: 'Manipulation, because they decide on something untrue',
          why: 'You may say that others agree if it is true. Here it is not, and if the manager knew that, they might choose differently. If they talk to one of those two later, they will not believe you next time either.',
        },
        {
          q: 'You want to persuade someone without manipulating them. Which question do you ask yourself to check that?',
          hint: 'Try each check on a message that works but tricks people. Which one would catch it?',
          options: [
            'Is it true, and would they agree if they knew what you were doing?',
            'Does it get a yes faster than an argument based on data would?',
            'Has it worked before with other shifts in this plant?',
            'Are you using one of Cialdini’s seven principles rather than a trick of your own?',
          ],
          answer: 'Is it true, and would they agree if they knew what you were doing?',
          why: 'If they would be angry if they knew what you did, something is wrong. A trick can get a quick yes or have worked before, and still not be honest. You can use one of Cialdini’s principles with a lie too.',
        },
        {
          kind: 'match',
          q: 'Cialdini described principles that make people open to persuasion. Match each principle to what it says.',
          pairs: [
            [
              'Social proof',
              'People who are unsure look at what similar others do',
            ],
            [
              'Authority',
              'People follow a credible expert',
            ],
            [
              'Liking',
              'Saying yes to someone you like comes more easily',
            ],
            [
              'Scarcity',
              'What is rare or almost gone seems worth more',
            ],
          ],
          why: 'Each principle is a rule of thumb: look at peers, listen to experts, go along with people you like and hurry for what is scarce.',
        },
        {
          kind: 'all',
          q: 'You want a planning team to try a new weekly form. You may persuade them, but with true things only. What may you say? Select all that apply.',
          options: [
            '“The other teams have already joined”, while you have not asked them yet',
            '“The planner of region North already uses it, feel free to call”, and that is true',
            '“Join today, tomorrow the trial is full”, while there is plenty of room',
            '“Here are the figures from our own trial”, and you show them',
            '“You wanted less form-filling, this saves an hour”, and that was measured',
          ],
          answers: [
            '“The planner of region North already uses it, feel free to call”, and that is true',
            '“Here are the figures from our own trial”, and you show them',
            '“You wanted less form-filling, this saves an hour”, and that was measured',
          ],
          why: 'Call the planner, look at the figures and check the hour: the team can do all of that themselves. An invented deadline and invented yeses come out sooner or later. After that they no longer believe you even when you are right.',
        },
      ],
      practice: [
        {
          q: 'A maintenance technician is unsure about using the new breakdown card. What is the best way to persuade them honestly?',
          options: [
            'Let them talk to a technician on another line who already uses the card',
            'Tell them that the director would like to see them use the breakdown card',
            'Say that the other technicians are convinced, though it is just two so far',
            'Remind them that you arranged a shift for them last week',
          ],
          answer: 'Let them talk to a technician on another line who already uses the card',
          why: 'A fellow technician knows what the work is like, and they can ask that person anything. With the director behind it they may do it, but it does not convince them. Calling in a favour says nothing about the card. And calling two people “the others” is not honest.',
        },
      ],
      situation: {
        scene: 'You are at a packaging company. The maintenance team rejects a daily ten-minute check on the main line: “Head-office ideas.” The maintenance team at the sister plant in Belgium has used the same check for a year.',
        ask: 'How do you use that, honestly?',
        model: 'I wouldn’t say “Belgium does it, so you should.” I’d ask whether two of them want to call their Belgian counterparts, or better, visit for a day, and ask what works and what doesn’t. Peer to peer, their own questions. If they come back with changes, we adopt them.',
        rubric: [
          'Uses social proof from real peers, not from head office',
          'Lets them check it themselves instead of taking your word for it',
          'Leaves room for them to adapt the check',
        ],
        pushback: {
          lines: [
            '“Belgium has newer machines. Of course it works there.”',
            '“So now we’re being compared with another plant? Great.”',
          ],
          model: '“Fair, their machines are newer, so ask them which parts of the check depend on that. It’s not a comparison of people; I want you to hear it from technicians, not from me. If it doesn’t fit here, you’ll be the ones to say so.”',
          rubric: [
            'Takes the objection seriously',
            'Reframes it as learning from peers, not a ranking',
            'Leaves the judgement with the team',
          ],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds how Cialdini’s principles can help on a project without turning into manipulation.',
      terms: [
        {
          term: 'Reciprocity',
          def: 'The habit of repaying what you receive; giving first builds credit (Cialdini).',
        },
        {
          term: 'Social proof',
          def: 'People follow what similar others do, especially when they are unsure.',
        },
        {
          term: 'Scarcity',
          def: 'What is rare or about to disappear seems more valuable.',
        },
        {
          term: 'Unity',
          def: 'A shared sense of “we”, of belonging to the same group; Cialdini’s seventh principle (2016).',
        },
        {
          term: 'Replication',
          def: 'A repeat of a study by other researchers, to see whether the result holds.',
        },
        {
          term: 'Manipulation',
          def: 'Influencing with something untrue or hidden, which the other person would reject if they knew.',
        },
      ],
    },
    {
      id: 'pm.lead.influence',
      gist: 'Without power you trade: find what each stakeholder cares about, offer help or information, and talk one-on-one first.',
      title: 'Influence without authority',
      pre: [
        {
          q: 'You need a plant manager who outranks you to free two operators for your project. What is usually the most effective first move?',
          options: [
            'Ask your sponsor to instruct them',
            'Find out what they need this quarter and link your request to it',
            'Send a well-argued email with the business case (costs and benefits on paper)',
            'Raise it at the steering committee, the senior managers who oversee the project',
          ],
          answer: 'Find out what they need this quarter and link your request to it',
          why: 'People say yes to what helps them. Escalating first costs you the relationship you will need later.',
        },
      ],
      parts: [
        {
          id: 'trade',
          title: 'Trading with currency',
          teach: [
            'As a consultant you can’t order anyone around. You trade.\n\nA stakeholder is anyone who can help or block your project, or who feels its effects: the plant manager, a shift lead, a planner. Each has interests: what they are judged on, what keeps them up at night, what they want to avoid. Cohen and Bradford (Influence Without Authority, 1990) call what you can offer a “currency”: help, information, visibility, time saved, a problem off their plate.',
          ],
          why: [
            'Without authority you cannot demand anything, so getting something means giving something. What a person values depends on what they are judged on, so you first need to know what that is.',
          ],
          simpler: [
            'Think of a swap market where nobody spends money. You only get the bicycle if you bring something the other person wants. Whoever arrives empty-handed hears that it is not for sale.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'giving',
          title: 'Give first',
          teach: [
            'Reciprocity is the strong habit of repaying what we receive; Robert Cialdini made it famous in Influence (1984). So give first. Pull the data they have wanted for months, fix a report, show them a finding before it goes to the steering committee: the senior managers who meet, often monthly, to oversee your project and take its big decisions.\n\nSmall, real help builds credit. It isn’t manipulation as long as the help is genuine and you would have offered it anyway.',
          ],
          why: [
            'Someone who receives something feels an unspoken duty to give something back. It happens by itself, but only when the help is real and seems free of motives. That is why you build credit with small, sincere help.',
          ],
          simpler: [
            'Think of a colleague who lent you a charger when your laptop was dead. Later that colleague asks for help and you say yes without hesitating. A small favour works like a coin in a piggy bank.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'credible',
          title: 'Credible as the youngest',
          teach: [
            'Credibility when you’re the youngest comes from three things, not from a title: being precise (your numbers are right and you know where they come from), doing what you said by when you said it, and being on the floor. One accurate observation from the shop floor beats ten slides.\n\nWhat you hear when it’s missing: “Interesting, let’s see.” Then nothing. The typical failure: one wrong number in week 2, and every number after it gets checked twice.',
          ],
          why: [
            'Seniors judge someone by what they see: do the figures hold, are promises kept, do they know the floor. One wrong figure makes them doubt everything that follows, so precision weighs more than a title.',
          ],
          simpler: [
            'Think of a butcher who weighs too little, and you notice. After that you watch the scales at every pack. A small error costs trust that was built with many good weighings.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'map',
          title: 'Map first, then move',
          model: { id: 'pm.lead.influence.map', after: 0 },
          teach: [
            'Map before you move. A stakeholder map puts each person on two axes: influence on your project, low to high, and current stance, against to for. Ten to fifteen names is normal for one project.\n\nWin first the person with high influence who is still neutral and whom others listen to: often a respected shift lead, not the most senior. Keep your sponsor, the senior manager who commissioned the project and backs it, in reserve: every time you send them in, you spend goodwill.',
          ],
          why: [
            'Your time is limited, so you pick who makes the most difference. A neutral, influential person whom others listen to can still be moved and takes others along. You already have the supporters; fierce critics rarely turn first.',
          ],
          simpler: [
            'Think of a village with a loud innkeeper and a quiet notary whom everyone trusts. When the notary says what they think, the village follows. The loud innkeeper only convinces those who already agreed.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'onetoone',
          title: 'One-on-one first',
          teach: [
            'Talk one-on-one before any group meeting; nobody likes being surprised in front of peers. Lines that work: “What would make this worth it for you?” “If I take the weekly report off your plate, could you free Jan for two mornings?” “Who should I talk to first?”\n\nPractitioners disagree on whether to start with the critics or with the movable middle; most start in the middle. Before every request, ask yourself: what does this person get out of saying yes?',
          ],
          why: [
            'In a group a person defends their standing, because colleagues are watching. Alone, the same person can ask questions and think along. Whoever knows what saying yes gives them can tie the request to it.',
          ],
          simpler: [
            'Think of a friend you want to discuss something awkward with. At a busy party that friend sticks to their own view, so as not to lose face. Alone together on a quiet bench, that friend dares to doubt and change their mind.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 4 at a grid operator. Your project aims to cut jobs cancelled in the week itself. Next Tuesday you present a readiness check, a short list that confirms permits, material and access before a crew drives out, at the regional team meeting.\n\nThe head of planning supports it, but has little sway over the field. The head of execution is sceptical and the crews respect them.\n\nAns, a work preparer (she gets drawings, permits and material ready for each job) with 25 years in, is the one everyone asks when a job is unclear; she hasn’t said what she thinks. The regional manager is your sponsor.',
            ask: 'What would you do next?',
            reveal: 'Don’t walk into Tuesday cold. Start with Ans: show her the data on cancelled jobs, ask her to poke holes in the check, and adopt her best improvement, visibly.\n\nThen see the head of execution one-on-one. Their currency is crews not driving out for jobs that can’t be done, so frame it as “fewer wasted crew trips” and ask: “What would have to be in this for you to back it?”\n\nKeep the sponsor in reserve. On Tuesday, let Ans explain the parts she improved.',
          },
          ask: [
            'r2',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “If Ans says it works, the rest of the office will follow.”',
      recall: [
        {
          q: 'You need two hours from a planner who does not work for you. What is the best way to win them over?',
          hint: 'For each option, ask why a planner with a full week would say yes.',
          options: [
            'The formal right to ask them, through your role in the project',
            'Something they value that you can offer, such as help',
            'The project budget you can assign to their area',
            'Your sponsor’s backing, which you call in when you are stuck',
          ],
          answer: 'Something they value that you can offer, such as help',
          why: 'You trade: they give time and you give something back, such as help, information or less work later. That is called your currency. That way they gain something too. Your sponsor’s backing is better when the two of you cannot work it out, because it soon feels like force.',
        },
        {
          q: 'A hospital is going to schedule operations differently. You have to win people over, and today you have time for one conversation. Whom do you talk to?',
          options: [
            'The director, who has the most influence and made the plan',
            'The surgeon, who was fiercely against the plan in the meeting',
            'The nurse who has doubts, and whom colleagues listen to',
            'The new planner, who liked the plan straight away',
          ],
          answer: 'The nurse who has doubts, and whom colleagues listen to',
          why: 'She has not picked a side yet, so a good conversation can win her over. Then her colleagues come along more easily. The director and the planner you already have. The surgeon has influence too, but someone that fiercely against is usually not the first to turn.',
        },
        {
          q: 'Tomorrow you ask five managers together for a decision. You suspect that one of them has doubts, but he says nothing about it. Today you call him first. What do you gain most from that?',
          options: [
            'He hears that the others are in favour and goes along',
            'You can ask the sponsor to win him over tonight',
            'He hears your arguments twice, and that convinces',
            'He can name his doubts without colleagues listening in',
          ],
          answer: 'He can name his doubts without colleagues listening in',
          why: 'If he says in the group that he is against it, it is hard for him to go back on that. In private he names his doubts more easily, and you can still adjust your plan. So you call to listen. Repeating your arguments or putting him under pressure often brings silent resistance.',
        },
        {
          q: 'You’re the youngest in the room. What builds credibility fastest?',
          hint: 'Think of someone you came to trust quickly. What did you notice about them?',
          options: [
            'Precise numbers and doing what you said, when you said it',
            'Mentioning the big-name clients your firm has worked for',
            'Using the method terms that show you know the theory',
            'Agreeing with the most senior person so that they back you',
          ],
          answer: 'Precise numbers and doing what you said, when you said it',
          why: 'If your number is right and it is there on the day you named, they will trust you next time too. Difficult terms or well-known clients don’t yet show that they can count on you.',
        },
        {
          kind: 'all',
          q: 'You want a planner’s help. Which actions really build credit? Select all that apply.',
          options: [
            'Offer a favour with the aim of asking for something back afterwards',
            'Pull the data they have wanted for months',
            'Praise their work without naming anything specific',
            'Fix a report that has long annoyed them',
            'Show them a finding before it goes to the steering committee',
          ],
          answers: [
            'Pull the data they have wanted for months',
            'Fix a report that has long annoyed them',
            'Show them a finding before it goes to the steering committee',
          ],
          why: 'You build credit with help that really helps and is meant. A favour with a hidden motive and a vague compliment give the other person nothing to repay.',
        },
        {
          kind: 'match',
          q: 'You need a planner who does not work for you. They are more likely to help you if you do something for them too. That can be done in four ways. Match each way to an example.',
          pairs: [
            [
              'Help',
              'You help a planner who is stuck in their planning file',
            ],
            [
              'Information',
              'You tell a planner about a supplier delay before it reaches the schedule',
            ],
            [
              'Visibility',
              'You name a planner’s contribution in the meeting with the directors',
            ],
            [
              'Time saved',
              'You remove a double entry, so a planner has two hours left over every week',
            ],
          ],
          why: 'People value different things. One wants to get rid of tedious work, another wants the directors to see what they do. So first ask what is bothering them, and then choose what you offer.',
        },
      ],
      practice: [
        {
          q: 'You want a planner to back a proposal in the group meeting, but they are still unsure. What is the best preparation?',
          options: [
            'Ask them in private beforehand what saying yes gives them and fit your proposal to that',
            'Ask the planner in the group meeting itself what they think of the proposal',
            'Ask the sponsor to back the proposal in the meeting, so the planner sees the support',
            'Mail the proposal round beforehand with a request for any objections',
          ],
          answer: 'Ask them in private beforehand what saying yes gives them and fit your proposal to that',
          why: 'Alone, the planner can voice doubts and think along; in the group the planner will defend their position. The sponsor’s authority buys compliance at best and borrows credit.',
        },
      ],
      situation: {
        scene: 'You’re at a metal parts manufacturer. The maintenance manager, 20 years your senior, keeps postponing the two hours a week their technicians promised your project. They’re friendly about it: “Next week, it’s busy.”',
        ask: 'What do you say in your next one-on-one with them?',
        model: 'I’d ask what’s eating their technicians’ time right now, and listen. Then link it: “If the changeover data, how long the presses stand still when they switch to another product, shows where your breakdowns come from, that’s fewer breakdown calls for your people. Could we start with one hour on Thursday, on the press line you’re most worried about?” And I’d offer something concrete, like taking the downtime report off their plate.',
        rubric: [
          'Asks about their pressures before repeating the request',
          'Links the project to something they are judged on',
          'Makes a smaller, concrete ask and offers something in return',
        ],
        pushback: {
          lines: [
            '“Listen, I’ve run this department for fifteen years. Breakdowns come first. Your project can wait a week.”',
            '“You’re young, you’ll learn: on a real floor, no plan survives Monday morning.”',
          ],
          model: '“You’re right that breakdowns come first; I’d do the same. That’s exactly why I’m asking: the changeover data should mean fewer breakdowns for your people. One hour on Thursday, on the press line you worry about most. If it’s no use to you, tell me.”',
          rubric: [
            'Acknowledges their experience and priorities',
            'Restates the request, linked to their own goals',
            'Proposes a smaller, concrete commitment',
          ],
        },
      },
      sayIt: 'Explain to a new junior consultant in 60 seconds how to get things done at a client when nobody has to listen to you.',
      terms: [
        {
          term: 'Currency',
          def: 'Something a stakeholder values that you can offer in exchange for their help (Cohen and Bradford).',
        },
        {
          term: 'Steering committee',
          def: 'The senior managers who oversee a project and take its big decisions, often in a monthly meeting.',
        },
        {
          term: 'Credibility',
          def: 'Being believed: your numbers are right, you do what you said, and you know the floor.',
        },
        {
          term: 'Stakeholder map',
          def: 'Stakeholders plotted by influence and stance, to decide whom to win first.',
        },
      ],
    },
    {
      id: 'pm.lead.coalition',
      gist: 'The informal network decides whether people follow; build a coalition that outlasts the sponsor, and find out what a blocker cares about.',
      title: 'Coalitions and the informal network',
      pre: [
        {
          q: 'The plant manager and the department heads support a big change. That was so with the previous one too, but on the floor almost nobody joined in. What do you find out first this time?',
          options: [
            'Whom people on the floor ask for advice when in doubt',
            'Who sits in the steering group for the departments',
            'Which goals the departments have to reach this year',
            'How many other changes are already running on the floor',
          ],
          answer: 'Whom people on the floor ask for advice when in doubt',
          why: 'The bosses said yes last time too, so that was not it. Everyone first asks an experienced colleague what he thinks of it. If you know who that is, you talk to him as well. Too many changes at once may also play a part; you hear that soonest from those same people.',
        },
      ],
      parts: [
        {
          id: 'network',
          title: 'The informal network',
          teach: [
            'The org chart shows who reports to whom. The informal network shows how work really gets done: whom people ask for advice, and whom they trust with bad news. David Krackhardt and Jeffrey Hanson (Harvard Business Review, 1993) called these the advice network and the trust network, and showed they can look very different from the chart.\n\nA broker is someone who connects groups that otherwise don’t talk, such as a planner who used to work in maintenance. Brokers spread a change fastest.',
          ],
          why: [
            'The org chart shows who reports to whom, but people ask advice from those they trust, and that is often someone else. That is why a change travels along those lines and not the formal ones.',
          ],
          simpler: [
            'Think of a station with an official map and an announcer everyone knows. The map shows the routes, but travellers ask the announcer what is really going on. The real news runs through that person.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'rings',
          title: 'A coalition in rings',
          model: { id: 'pm.lead.coalition.rings', after: 0 },
          teach: [
            'A coalition is a group of people who back the change together, so it doesn’t hang on you or on one sponsor. Build it in rings: first two or three respected people who help shape the plan, then their networks.\n\nJohn Kotter calls the top-level version a guiding coalition; here the focus is the people work: who joins, in what order, and what each gets out of it.',
          ],
          why: [
            'People follow their own circle rather than a plan. If you start with respected people who think along, they take their circle with them, and the change does not hang on you alone.',
          ],
          simpler: [
            'Think of a stone dropped in a pond. The ripples next to the stone are small, then they travel further. You start with people you know and the circle grows by itself.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'blocker',
          title: 'The blocker',
          teach: [
            'Not everyone who resists is a blocker; some have a point, and then you listen. A blocker can stop the change and has decided against it.\n\nNetwork moves: find their interest (budget, status, an old conflict), then change the plan so they lose less, make the coalition visible so opposing it costs more, or route around their area for now. Going behind their back to their boss usually backfires.',
          ],
          why: [
            'People who oppose usually protect something: budget, status or an old conflict. If you remove that or shrink the loss, the reason disappears. Working behind their back confirms their suspicion.',
          ],
          simpler: [
            'Think of a resident who objects to a new bus stop. It seems to be about the stop, but turns out to be about the view from the living room. Move the stop a little, and the objection falls away.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'politics',
          title: 'Political skill',
          teach: [
            'Organisational politics is the use of informal power to protect interests. Pretending it doesn’t exist is naïve; playing it dirty ruins your name. Gerald Ferris and colleagues call the useful middle political skill: reading people well, building networks, influencing, and coming across as sincere.\n\nSigns you are in a political fight: decisions taken in meetings you weren’t in, your data questioned by only one department, a sponsor who suddenly has no time.',
          ],
          why: [
            'Interests clash in every organisation, so informal power exists. Those who deny it get caught out; those who play dirty lose their name. Political skill is handling it honestly: reading, connecting, influencing and meaning what you say.',
          ],
          simpler: [
            'Think of an experienced taxi driver in a busy city. The driver knows the shortcuts and where traffic jams up. Using that knowledge honestly, without misleading the passenger, is what political skill looks like.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'sponsor',
          title: 'When the sponsor fades',
          teach: [
            'When the sponsor fades. Sponsors change jobs and priorities move. Watch for cancelled one-on-ones and steering committees delegated to a deputy. Then ask: “Is this still one of your top three?” If not, agree anew what they can and want to do, or find a second senior backer before the first one leaves.\n\nTypical failure: a coalition of supporters only, so the first critic in the steering committee surprises everyone. A sharp question: if my sponsor left tomorrow, who would still defend this project?',
          ],
          why: [
            'A sponsor has attention for little at once. When something new comes in, a project slides down the list, and you see it in what they drop: meetings, steering committees, answers.',
          ],
          simpler: [
            'Think of a coffee cup on a crowded table. Every new thing put down pushes the cup a little closer to the edge. Whoever looks early enough can still move it back.',
          ],
          example: {
            kind: 'faded',
            text: 'Month 2 of a planning project at a grid operator, the company that runs the electricity network, across three regions. The head of region North backs it. The head of region South says it’s “fine” but sends nobody to the workshops. A senior planner in South, Gerda, is the one every region calls when a schedule breaks. The sponsor, the operations director, has moved two one-on-ones.',
            ask: 'What would you do next?',
            reveal: 'Map it first: South’s head may be a quiet blocker, so find out what they lose (control over their own schedule?). Bring Gerda in as a broker: ask her to test the new planning rules on two South cases and report back in the cross-region meeting. See South’s head one-on-one and offer a South-specific adjustment.\n\nThen ask the sponsor straight: “Is this still in your top three?” And ask North’s head to co-sponsor, so the project doesn’t hang on one person.',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “Officially the manager decides. In practice, nothing happens without Gerda.”',
      recall: [
        {
          q: 'You want to know whom people in a factory really listen to. You ask everyone: “Whom do you ask for advice when you are stuck in your work?” You turn the answers into a drawing. What do you see in it?',
          hint: 'Think about what you would have to ask people in order to draw this network.',
          options: [
            'Who is whose boss, according to the official agreements',
            'Which people have influence, even without a senior position',
            'Which managers sit on the steering committee of the project',
            'Which departments have the most money and the most people',
          ],
          answer: 'Which people have influence, even without a senior position',
          why: 'If ten people name the same planner, that planner’s opinion counts for those ten. If they are against your plan, you notice it everywhere. The org chart does not show that, because there they are just a planner. Such a drawing is called an advice network.',
        },
        {
          q: 'A manager with the power to stop your project has decided against it. Which move usually backfires?',
          options: [
            'Asking what they would lose if it goes ahead',
            'Adjusting the plan so that their area loses less',
            'Making the broad coalition behind the change visible to them',
            'Going behind their back to their boss without telling them',
          ],
          answer: 'Going behind their back to their boss without telling them',
          why: 'Their boss will call them anyway, and then they hear that you went around them. After that they work against you, even on points where you agreed. Going to their boss is possible, as long as you tell them first.',
        },
        {
          q: 'A director fully supports your change. Yet you also look for three other respected people who are openly in favour. Why?',
          hint: 'Imagine the project a year from now. What around it could be different?',
          options: [
            'Then the change goes on if the director leaves or loses interest',
            'A director is usually not allowed to support a change alone',
            'With more support you can spread the cost over more departments',
            'With more support you no longer have to talk to critics',
          ],
          answer: 'Then the change goes on if the director leaves or loses interest',
          why: 'A director can get another job or start to find other things more important. If they stand alone, your change stops on that day. With three others there is still someone who defends it.',
        },
        {
          q: 'Your sponsor is the director who supports your project. You are afraid that they are starting to find it less important. Which sign points to that most strongly?',
          options: [
            'They suddenly ask much harder questions about the numbers in the steering committee',
            'They now want to see the data before the meetings',
            'They cancel your talks and send someone else to the steering committee',
            'They ask you to present the project to the board',
          ],
          answer: 'They cancel your talks and send someone else to the steering committee',
          why: 'What people give their time to is what they find important. If they keep cancelling, something else comes first. Difficult questions, wanting to see figures beforehand and having you present to the board all cost them time: they are still involved.',
        },
        {
          kind: 'order',
          q: 'You want to carry through a big change and look for people who are openly in favour. You do not know the organisation well yet. Put the steps in order.',
          items: [
            'Find out whom colleagues listen to',
            'Have two or three of them help shape the plan',
            'Ask them to bring in their own colleagues too',
          ],
          why: 'The org chart does not show whom people listen to, so you find that out first. Those who helped shape the plan see it as their own too. That is why they can then tell their colleagues about it much better than you can.',
        },
        {
          kind: 'match',
          q: 'To get something done in an organisation, you need four skills according to researcher Gerald Ferris. Match each skill to an example.',
          pairs: [
            [
              'Reading people',
              'You notice the planner stays silent because they do not want to contradict their boss',
            ],
            [
              'Building networks',
              'You make contact with other departments before you need them',
            ],
            [
              'Exerting influence',
              'You tie your request to what this person finds important',
            ],
            [
              'Coming across as sincere',
              'What you say comes across as meant and not as a trick',
            ],
          ],
          why: 'First you see what is going on with someone. Because you already know people, you can reach them too. Your request fits what they want themselves, so they listen. And they have to believe you, or the rest feels like a trick.',
        },
      ],
      practice: [
        {
          kind: 'best',
          lintOk: 'Een overzicht sturen is wat velen zouden doen; het laat niet zien waarom de sponsor wegblijft.',
          q: 'Your sponsor cancels a meeting for the third time and sends a deputy to the steering group. Next month you need his decision on the budget. You do not know what is going on. What is the best next step?',
          options: [
            'Ask him whether the project is still in his top three',
            'Look for a second director who also backs the project',
            'Ask the deputy to take the decision next month',
            'Send him a short overview of what is waiting for him',
          ],
          answer: 'Ask him whether the project is still in his top three',
          close: 'Look for a second director who also backs the project',
          why: 'First you need to know whether he is too busy or has dropped out; after that you make new agreements. A second director is best when he is about to leave. If you do that now behind his back, you may lose him. An overview does not show why he stays away.',
        },
      ],
      situation: {
        scene: 'At a metal parts maker, the finance controller, who owns the numbers, questions your savings figures in every steering committee, and only yours. The plant manager seems to enjoy watching it.',
        ask: 'What do you do?',
        model: 'I’d take it out of the meeting: see the controller one-on-one, ask what in the method they don’t trust, and offer to set up the savings calculation with them, so it becomes their number too. I’d also ask the plant manager privately what they expect from the controller’s role. If there’s a turf conflict between them, I’d name its effect on the project to the sponsor, without taking sides.',
        rubric: [
          'Moves the issue out of the public meeting',
          'Turns the critic into a co-owner of the numbers',
          'Names the effect of a possible political conflict without taking sides',
        ],
        pushback: {
          lines: [
            '“My job is to question numbers. I don’t co-sign consultants’ savings.”',
            '“You’re new here. Every year someone promises savings that never show up in my books.”',
          ],
          model: '“Agreed, questioning numbers is your job, and I want you to. I’m not asking you to co-sign; I’m asking you to set the rules: which savings count and how we measure them. Then in six months your books are the test.”',
          rubric: [
            'Respects their role',
            'Offers them control over the method, not a signature',
            'Links it to a check in their own books',
          ],
        },
      },
      sayIt: 'Explain to a project lead in 60 seconds why the org chart is not enough to get a change through.',
      terms: [
        {
          term: 'Informal network',
          def: 'The real web of who asks whom for advice and whom people trust, next to the org chart.',
        },
        {
          term: 'Advice network',
          def: 'Whom people go to for help with their work (Krackhardt and Hanson).',
        },
        {
          term: 'Broker',
          def: 'Someone who connects groups that otherwise don’t talk to each other.',
        },
        {
          term: 'Coalition',
          def: 'A group of people who back a change together, so it doesn’t depend on one person.',
        },
        {
          term: 'Blocker',
          def: 'Someone with the power to stop a change who has decided against it.',
        },
        {
          term: 'Political skill',
          def: 'Reading people, building networks and influencing while coming across as sincere (Ferris).',
        },
      ],
    },
    {
      id: 'pm.lead.feedback',
      gist: 'Give feedback with SBI: situation, observable behaviour and impact, in private, quickly, and close with a question.',
      title: 'Feedback that lands',
      pre: [
        {
          q: 'A senior client manager kept checking their phone during your workshop, and the team noticed. When is the best moment to give feedback?',
          options: [
            'Right then, in front of the group, while it is fresh',
            'At the next steering committee, where the sponsor is present',
            'Don’t: they’re the client, and it isn’t your place',
            'Soon after, one-on-one, after asking if they’re open to it',
          ],
          answer: 'Soon after, one-on-one, after asking if they’re open to it',
          why: 'Private, soon, and with permission: the three things that make upward feedback hearable.',
        },
      ],
      parts: [
        {
          id: 'sbi',
          title: 'Situation, behaviour, impact',
          model: { id: 'pm.lead.feedback.sbi', after: 0 },
          teach: [
            'SBI is a feedback structure from the Center for Creative Leadership: Situation, Behaviour, Impact.\n\nSituation: when and where. Behaviour: observable behaviour, meaning what a camera would have recorded, without interpretation. Impact: the effect on you, the team or the result.\n\nThen a question. “In yesterday’s workshop (S), you were on your phone for most of the second hour (B). Two operators stopped talking because they thought it was already decided (I). What was going on?”',
          ],
          why: [
            'Both sides can check an observation, but not a judgement. Someone who hears a fact can hardly call it untrue, and someone who hears the effect sees why it matters. The question afterwards turns it into a conversation.',
          ],
          simpler: [
            'Think of a security camera that records who walks where. The footage shows what happened, without opinion. After that you only say what the effect was and ask what the other person saw.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'behaviour',
          title: 'Behaviour, not character',
          teach: [
            'Behaviour, not character. “You interrupted Ans twice” is feedback; “you’re dominant” is a label people defend against. Tie the impact to something they care about: their goal, their team, the project they sponsor.\n\nOne point per conversation; three at once turns feedback into a performance review. Many trainers now advise against the feedback sandwich, criticism tucked between two compliments: people learn to brace at every compliment and miss the message.',
          ],
          why: [
            'A label is about who someone is, and people defend themselves against that. Behaviour is about what someone did, and that can change. More points at once feel like a verdict on the whole person.',
          ],
          simpler: [
            'Think of a family doctor who says: “Your blood pressure is high”, and not: “You are a stressed person.” A measured fact can be dealt with. A label provokes resistance.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'timing',
          title: 'The right moment',
          teach: [
            'Timing. As soon as you can, in private, when you’re both calm: within a day or two. Not right before they present.\n\nPositive feedback works the same way and should come more often. Specific praise, like “opening with the outage numbers got the crews listening”, builds the credit you need for the harder message. Vague praise (“good job”) builds nothing, because nobody knows what to repeat.',
          ],
          why: [
            'What is fresh, the other still remembers, and two calm people can listen. Just before a presentation the head is full of something else. A specific compliment says what to repeat; a vague one leaves that open.',
          ],
          simpler: [
            'Think of a stain on a shirt. Dab it straight away and it comes out easily. When the stain has dried, the work is bigger and the chance smaller.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'up',
          title: 'Feedback upwards',
          teach: [
            'Upward feedback is feedback to someone above you in rank or power, such as a senior client. Ask permission: “Can I share an observation from this morning?” Make it about the shared goal, keep it small, use “I noticed”.\n\nThen ask and listen. If they push back, don’t argue the facts a second time; ask what they saw. When it lands you hear “Hm. Fair.” When it doesn’t, they change the subject: leave it for today.',
          ],
          why: [
            'Whoever is higher up wants to stay in control. If you ask permission, the other person chooses to listen and it does not feel like an attack. Answer pushback with a question: their view may hold information you missed.',
          ],
          simpler: [
            'Think of a museum guide who asks: “May I show you something special?” Visitors who are asked look openly. A guide who starts pointing without asking is waved away.',
          ],
          ask: [
            'r2',
            'r3',
          ],
        },
        {
          id: 'receive',
          title: 'Receiving feedback yourself',
          teach: [
            'Receiving it. Say thanks, ask for an example, don’t defend on the spot: “Can you give me an example, so I know what to change?” Come back later with what you did with it.\n\nFeedforward, Marshall Goldsmith’s term, looks ahead instead of back: ask for one or two suggestions for next time. A sharp question after any workshop: “What is one thing I should do differently next session?” It is easier to answer honestly than “How did I do?”',
          ],
          why: [
            'Whoever defends at once stops hearing what is said and teaches the giver that giving feedback is pointless. Asking for an example makes it concrete. Looking ahead is safer to answer than looking back.',
          ],
          simpler: [
            'Think of a writer who hears from a reader that a chapter reads slowly. Whoever explains straight away why it is good hears nothing new. Whoever asks where it dragged can rewrite.',
          ],
          example: {
            kind: 'worked',
            text: 'This morning’s working session at a food manufacturer. The operations director, 55 and your sponsor, answered every question you put to their team leads. After the fourth time, the leads went quiet. They need to own the actions; you have a short slot with the director after lunch.\n\nStep 1, permission and their goal: “Can I share something from this morning? It’s about getting the team leads to own this, which you asked me for.”\n\nStep 2, the director agrees. You give feedback with SBI (situation, behaviour, impact) on the questions they answered for their team leads. S: “When I asked the team leads about the changeover data,” B: “you answered the first four questions yourself.” I: “After that, team leads Peter and Sandra said nothing, and I need their commitment on the actions.”\n\nStep 3, ask and stop talking: “How did you see it?” They agree, so you offer: “Next time, could they answer first, and you add to it after?”',
            split: 'Step 2',
          },
          ask: [
            'r5',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “Can I share an observation from this morning? It’s small, but it matters for the rollout.”',
      recall: [
        {
          q: 'You give a colleague feedback after a session. You want to name something you really saw, and not a judgement about them. Which sentence does that?',
          options: [
            'You weren’t really interested in what the operators said',
            'You’re too dominant when you lead a session',
            'You checked your phone four times during the session',
            'You don’t respect the team or their time',
          ],
          answer: 'You checked your phone four times during the session',
          why: 'Anyone could have seen and counted four looks at a phone. They cannot argue with that. That they were not interested or have no respect is something you add yourself. They will defend themselves against that.',
        },
        {
          q: 'You give a colleague feedback with SBI. You name the situation, their behaviour and what it caused. What do you do right after?',
          options: [
            'Ask a question about how they saw it, and listen',
            'Give your solution, so they know what to change',
            'Repeat it once more, so it sinks in',
            'Add the two other points you noticed while you’re at it',
          ],
          answer: 'Ask a question about how they saw it, and listen',
          why: 'There may have been something you didn’t know, such as a phone call just before. You only hear that if you ask. If you give a solution at once, you may be solving the wrong thing.',
        },
        {
          q: 'This morning your client’s director kept talking over his own people. You want to tell him. He ranks far above you. How do you start?',
          options: [
            '“My manager is joining us, because I have feedback for you.”',
            '“May I share something I noticed this morning?”',
            '“You are clear, quick and involved. But this morning …”',
            '“I have put it in an email for you, with an example.”',
          ],
          answer: '“May I share something I noticed this morning?”',
          why: 'If he says yes, he chooses to listen. A row of compliments with a “but” behind it makes him suspicious. And with your manager there, or in writing, it feels like a complaint, while you want to help him.',
        },
        {
          q: 'A senior manager pushes back on your feedback: “That’s not how it went.” What do you do?',
          options: [
            'Name the facts again, with the time and the place',
            'Say what the effect on you was, whatever happened',
            'Ask a colleague who also saw it to back up your feedback',
            'Ask what they saw, and listen to their version',
          ],
          answer: 'Ask what they saw, and listen to their version',
          why: 'If you name the facts again, it becomes a contest, and you won’t win it. With a witness it becomes an interrogation. You can name the effect in a moment, but now they hear that their version does not count. If you ask what they saw, you can calmly put your own observation next to it afterwards.',
        },
        {
          kind: 'match',
          q: 'You want your feedback and praise to a colleague to achieve something. Match each moment or compliment to what fits it.',
          pairs: [
            [
              'Just before the other person must present',
              'Not now: wait until you are both calm',
            ],
            [
              'A day or two after the incident, in private',
              'A good moment to discuss it',
            ],
            [
              'A vague “well done”',
              'Builds nothing, because nobody knows what to repeat',
            ],
            [
              'A specific compliment about your opening',
              'Builds credit for a harder message',
            ],
          ],
          why: 'Just before a presentation the other person is tense and your message does not get through. A day later things are calm and you both still remember what happened. And people learn from a compliment once they know what they did well.',
        },
        {
          kind: 'order',
          q: 'After your presentation a colleague says: “Your story wasn’t that clear.” You want to learn from it and not scare them off. Put in order what you do.',
          items: [
            'Thank them for saying it',
            'Ask at which moment you lost them',
            'Tell them later what you changed',
          ],
          why: 'With a thank you, you do not get defensive and they dare to go on. Your question turns “not that clear” into something you can improve. If they hear later that you did something with it, they will say it again next time.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'After a workshop you want honest feedback from a colleague. Which question is the best?',
          options: [
            'What should I do differently next session?',
            'How did the workshop go for you?',
            'What went well in your view, and what less well?',
            'Did you think it was a good session?',
          ],
          answer: 'What should I do differently next session?',
          close: 'What went well in your view, and what less well?',
          why: 'Being honest about someone else is hard. A tip for next time does not have to be a judgement, so you get one more easily, and you can use it at once. Asking what went well and less well suits someone who knows you well and speaks freely; otherwise you often get a polite answer.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The planning lead, your main contact, sends the weekly data two days late every week, which leaves you one day for your analysis before the Thursday review. You haven’t said anything yet.',
        ask: 'How do you raise it with them?',
        model: 'I’d ask for ten minutes and say: “Can I raise something practical? The last three weeks (S), the data came in on Wednesday instead of Monday (B). That leaves me one day before the Thursday review, so the analysis gets thinner (I). What makes Monday hard?” Then I’d look for a fix with them, like an automatic export.',
        rubric: [
          'Uses situation, observable behaviour and impact',
          'Asks a question about their side instead of assuming',
          'Moves to a concrete, shared fix',
        ],
        pushback: {
          lines: [
            '“Two days, really? You get the data, don’t you? I have bigger fires to put out.”',
            '“Monday is impossible. The system only closes the week on Tuesday night.”',
          ],
          model: '“I understand, and I do get it, thank you. The two days matter because the analysis gets thin. If the system closes on Tuesday night, let’s move the review to Friday, or set up an automatic export that’s ready first thing Wednesday. Which works better for you?”',
          rubric: [
            'Acknowledges their workload and the system constraint',
            'Restates the impact plainly',
            'Proposes concrete options and lets them choose',
          ],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds how to give feedback to someone more senior than you.',
      terms: [
        {
          term: 'SBI',
          def: 'Situation, Behaviour, Impact: a structure for feedback based on what you observed.',
        },
        {
          term: 'Observable behaviour',
          def: 'What a camera would record, without interpretation.',
        },
        {
          term: 'Feedback sandwich',
          def: 'Criticism tucked between two compliments; many trainers advise against it because people stop trusting the praise.',
        },
        {
          term: 'Upward feedback',
          def: 'Feedback to someone with more seniority or power than you.',
        },
        {
          term: 'Feedforward',
          def: 'Asking for suggestions for next time instead of judging the past (Marshall Goldsmith).',
        },
      ],
    },
    {
      id: 'pm.lead.candor',
      gist: 'Radical Candor is caring personally and challenging directly at the same time; being only nice or only blunt misses one of the two.',
      title: 'Caring and challenging: Radical Candor',
      pre: [
        {
          q: 'There is a mistake in the analysis of a teammate you like. You say “looks good” and quietly fix the mistake yourself. What does Kim Scott call this?',
          options: [
            'Radical Candor: you care about them and say honestly what is wrong',
            'Obnoxious aggression: you say harshly what is wrong and do not care',
            'Ruinous empathy: you care about them, but do not say what is wrong',
            'Manipulative insincerity: you do not care and say nothing either',
          ],
          answer: 'Ruinous empathy: you care about them, but do not say what is wrong',
          why: 'You do not want to hurt them, and that is kindly meant. But now they do not know there was a mistake and will make it again next time, maybe in front of the client. Ruinous means just that: it does more harm than good.',
        },
      ],
      parts: [
        {
          id: 'axes',
          title: 'Two axes',
          teach: [
            'Radical Candor is a framework from Kim Scott, who led teams at Google and taught at Apple, in her book of the same name (2017). It has two axes: care personally (you show you care about the person) and challenge directly (you say what isn’t working).\n\nBoth high is Radical Candor: “I want you to do well on Thursday, and your summary slide hides the main result.” Her point: caring and challenging are not opposites; you need both at once.',
          ],
          why: [
            'Someone who only challenges is not heard, because the other feels attacked. Someone who only cares says nothing that stings. Only together can the other listen and change something.',
          ],
          simpler: [
            'Think of a physiotherapist who truly cares about your recovery and also says your exercise goes wrong. Only kind does not help you, only strict scares you off. Together it works.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'quadrants',
          title: 'The four boxes',
          model: { id: 'pm.lead.candor.quadrants', after: 0 },
          teach: [
            'The other three boxes. Obnoxious aggression: challenging without caring, the brutal “this is rubbish”. Ruinous empathy: caring without challenging, so the person never hears what holds them back. Manipulative insincerity: neither, such as praising someone to their face and criticising them behind their back.\n\nScott says most people fail through ruinous empathy, not aggression. Juniors who want to be liked, and new team captains, are especially prone to it.',
          ],
          why: [
            'Someone afraid for the relationship takes the polite route and keeps quiet about what does not work. That is why ruinous empathy is the commonest mistake: it feels kind, and the other never hears what holds them back.',
          ],
          simpler: [
            'Think of a shop assistant when you try on a new coat. If the assistant says “lovely!” while the sleeves are too short, that is kind but useless. If the assistant says “ugly” without explanation, it hurts. Kind and honest helps.',
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'order',
          title: 'Ask for criticism first',
          teach: [
            'Her order: first ask for criticism, then give praise, then give criticism. Asking first shows you can take it: “What’s one thing I could do that would make working with me easier?” Then wait out the silence. Reward the answer, even if it stings.\n\nPraise should be as specific as criticism, using the same structure as feedback: situation, behaviour, impact. Criticism goes in private, praise usually in public, though some people dislike public praise: ask them.',
          ],
          why: [
            'Someone who asks for criticism and listens shows it is not dangerous. That makes the other person dare to hear criticism later. Praise only works when the other knows what to repeat, so keep it as specific as criticism.',
          ],
          simpler: [
            'Think of a head chef who begins with: “What should I do differently to help you?” Whoever hears that trusts the chef at the next instruction. The chef shows that criticism may run in either direction.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'limits',
          title: 'Limits of the model',
          teach: [
            'Limits. Radical Candor is a practitioner framework: built on experience, with little peer-reviewed research behind it. Scott herself says it gets misused as a licence to be harsh: people remember “radical” and forget “care”.\n\nCulture matters too. In Dutch workplaces directness is common, so the risk is sliding into obnoxious aggression; with some international colleagues the same words land much harder. Disagreeing with someone senior takes extra tact: keep it about the shared goal.',
          ],
          why: [
            'A model from experience sums up what worked for an experienced coach, not what came from testing in many teams. Culture changes what direct means: the same sentence can land as openness or as an attack.',
          ],
          simpler: [
            'Think of a diet book that a nutritionist wrote from their own experience. It may work well for many people, but it has not been tested in large studies, and taking it too literally overshoots. Radical Candor is like that.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'sentences',
          title: 'Sentences side by side',
          teach: [
            'Lines side by side. Ruinous empathy: “It’s fine, don’t worry.” Radical Candor: “I’m telling you because I want this to land with the plant manager: the slide has three numbers and none of them is the result.”\n\nTypical failure: calling every harsh remark “candid”. The test is not how direct you were, but whether the other person could hear it and act on it. A sharp question before you speak: do they know I’m on their side?',
          ],
          why: [
            'Whether criticism works is decided by the receiver: can they hear it and act on it? Sounding hard and being right is therefore no yardstick. Showing that you are on the other’s side makes it audible.',
          ],
          simpler: [
            'Think of directions. “You are lost” helps nobody; “at the church you should have turned left” does. What counts is whether the other can use it, not how stern you sound.',
          ],
          example: {
            kind: 'worked',
            text: 'You are captain of your own consulting team. Sanne, a colleague, sends client reports full of typos. You like her, have said nothing for weeks, and quietly correct them. That is ruinous empathy.\n\nFirst ask for criticism in your weekly one-on-one: “What could I do better as captain?” You listen and thank her.\n\nThen the challenge, with the care said out loud: “I want your reports to get the credit your analysis deserves. In the last three reports (S) there were five to ten typos each (B); the plant manager mentioned it to me (I). What would help?”\n\nShe suggests having someone else read each report before it goes out. You agree to swap reports with her for a month.',
          },
          ask: [
            'r6',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “Why did nobody tell me this three months ago?”',
      recall: [
        {
          q: 'A manager wants to give good feedback. According to Kim Scott you have to do two things at the same time for that. Together she calls them Radical Candor. Which two are they?',
          hint: 'An axis is something you can have more or less of. Which two make or break feedback?',
          options: [
            'Giving feedback quickly and doing so as often as possible',
            'Caring about the other and saying honestly what can be better',
            'Praising in front of others and criticising in private',
            'Being open about yourself and curious about the other',
          ],
          answer: 'Caring about the other and saying honestly what can be better',
          why: 'Just being nice does not help, because then the other does not hear what goes wrong. Just being honest feels like an attack. If the other knows you mean well, they can also take something difficult from you.',
        },
        {
          q: 'A team leader says to an employee: “Good work!” Then they complain to others that the work was bad. What does Kim Scott call this behaviour?',
          options: [
            'Obnoxious aggression: they are honest, but do not care about the other',
            'Ruinous empathy: they care about the other, but are not honest',
            'Radical Candor: they care about the other and are also honest',
            'Manipulative insincerity: they are not honest and do not care either',
          ],
          answer: 'Manipulative insincerity: they are not honest and do not care either',
          why: 'They are not honest to the employee. And if you care about someone, you do not complain behind their back. So the compliment is mostly easy for the team leader. If the employee hears it later, they no longer believe any compliment.',
        },
        {
          q: 'You have just become a manager. You want people in your team to tell each other honestly what can be better, but nobody does that yet. What do you start with according to Kim Scott?',
          options: [
            'Asking what you could do better yourself',
            'Telling someone at once what can be better',
            'Praising someone for what went well',
            'Explaining to the team how feedback works',
          ],
          answer: 'Asking what you could do better yourself',
          why: 'You are the boss, so it is tense for them. If you ask for it yourself and do not get angry, they see that it is safe. If you give criticism first, they mostly learn that they have to be careful.',
        },
        {
          q: 'After a training on Radical Candor, giving honest feedback, a colleague says: “Great, from now on I will just say it as it is.” What is the best reaction?',
          options: [
            '“Well done, because being honest is what it is about.”',
            '“Do it in private, though, and not in the meeting.”',
            '“Will the other person notice that you care, too?”',
            '“Then do start your feedback with a compliment.”',
          ],
          answer: '“Will the other person notice that you care, too?”',
          why: 'Your colleague remembered half of it. If the other person does not notice that you are on their side, rudeness is what is left. Kim Scott, who came up with it, warns about that herself. In private is good advice too, but you can be just as rude there. The model comes from experience, not research.',
        },
        {
          kind: 'all',
          q: 'A team member made a strong report with two careless mistakes. You follow the approach of Kim Scott, who wrote about honest feedback. Which rules fit it? Select all that apply.',
          options: [
            'You give criticism in front of the whole group, so everyone learns',
            'You give criticism in private',
            'Praise must be as specific as criticism',
            'You keep praise general, so nobody feels left out',
          ],
          answers: [
            'You give criticism in private',
            'Praise must be as specific as criticism',
          ],
          why: 'Criticism belongs in a private conversation. Praise works when the other hears what exactly was good; general praise gives them nothing to repeat.',
        },
        {
          kind: 'match',
          q: 'A colleague’s presentation went on far too long. Four people react. Kim Scott looks at two things: do you care about the other person, and do you dare to be honest? Which reaction goes with each name?',
          pairs: [
            [
              'Obnoxious aggression',
              'Says in front of everyone that it was boring and walks off',
            ],
            [
              'Ruinous empathy',
              'Feels sorry for him and so only says that it went well',
            ],
            [
              'Manipulative insincerity',
              'Praises him to seem nice and laughs about it later with others',
            ],
            [
              'Radical Candor',
              'Tells him in private that it was too long and helps to shorten it',
            ],
          ],
          why: 'Whoever says it bluntly and walks off is honest but does not care about him. Whoever spares him cares but is not honest: next time he will go on too long again. Whoever praises and laughs later does neither. Only the person who tells him in private and helps does both.',
        },
        {
          q: 'You told a colleague honestly that his presentation was too full, and added that you want to help him. What is the best sign that your feedback worked?',
          options: [
            'He tells you which slides he will leave out next time',
            'He thanks you, and says that he appreciated it',
            'He listens to your feedback and stays calm',
            'You said what you wanted to, without beating about the bush',
          ],
          answer: 'He tells you which slides he will leave out next time',
          why: 'You do it to help him, so what counts is what he can do with it. Thanking you is polite, but perhaps he did not understand what you meant. And listening calmly may also mean that he is angry. So feel free to ask: “What do you take from this?”',
        },
      ],
      practice: [
        {
          q: 'A colleague hands in a report with a clear calculation error on the summary page. What is the best way to say so?',
          kind: 'best',
          options: [
            'Say you want to help, point to the error and ask what they need',
            'Correct the error yourself, and let them know afterwards',
            'First name three good things in the report, and then the error',
            'Point to the exact error, and ask them to correct it today',
          ],
          answer: 'Say you want to help, point to the error and ask what they need',
          close: 'Point to the exact error, and ask them to correct it today',
          why: 'If you add that you want to help, they can hear it and act on it: that is Radical Candor. Pointing to the error is enough when they already know you are on their side. If you correct it yourself, they learn nothing. And after three compliments they are waiting for the “but”.',
        },
      ],
      situation: {
        scene: 'At a plastics processor, the client project lead, Bas, asks you after a workshop: “Be honest, how did I do?” They talked for about 40 of the 60 minutes; the operators barely spoke.',
        ask: 'What do you say?',
        model: 'I’d start with something true and specific that went well, then the challenge, with the care said out loud: “You asked for honest, so here it is, because I want the operators to own this. You spoke for about 40 of the 60 minutes, and after the first round the operators said very little. Next time, shall we agree you ask the first question and then hold back for ten minutes?”',
        rubric: [
          'Shows care and says why they are telling them',
          'Challenges directly with observable facts',
          'Ends with a concrete proposal',
        ],
        pushback: {
          lines: [
            '“Forty minutes? That can’t be right. And someone has to steer.”',
            '“The operators never talk anyway. That’s just how they are.”',
          ],
          model: '“It was close to that; I timed it because I wanted to know too. You’re right that someone has to steer, and you do it well in the opening. After that, the operators are the ones who know the line. Can we try ten quiet minutes next time and see what comes out?”',
          rubric: [
            'Stays calmly with the facts',
            'Acknowledges what they do well',
            'Proposes a small trial',
          ],
        },
      },
      sayIt: 'Explain Radical Candor to a new team captain in 60 seconds, including why “radical” doesn’t mean harsh.',
      terms: [
        {
          term: 'Radical Candor',
          def: 'Caring personally and challenging directly at the same time (Kim Scott).',
        },
        {
          term: 'Ruinous empathy',
          def: 'Caring without challenging, so the person never hears what holds them back.',
        },
        {
          term: 'Obnoxious aggression',
          def: 'Challenging without caring: harsh criticism that people can’t hear.',
        },
        {
          term: 'Manipulative insincerity',
          def: 'Neither caring nor challenging, such as praise to your face and criticism behind your back.',
        },
        {
          term: 'Practitioner framework',
          def: 'A model built on someone’s experience rather than tested in research.',
        },
      ],
    },
    {
      id: 'pm.lead.difficult',
      gist: 'Every difficult conversation is three conversations: facts, feelings and identity; talk about your impact, ask about their intent and close with an agreement.',
      title: 'Difficult conversations',
      pre: [
        {
          q: 'You have ten minutes left to prepare a difficult conversation with a colleague. What strongly sets how the rest of the conversation goes, while people often make it up on the spot?',
          options: [
            'The facts',
            'The opening sentence',
            'The agenda',
            'The meeting room',
          ],
          answer: 'The opening sentence',
          why: 'If your start sounds like a reproach, the other person defends themselves and stops listening. So write down your first sentence beforehand. You need the facts too, but they only help once the other person is listening.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three conversations in one',
          model: { id: 'pm.lead.difficult.three', after: 0 },
          teach: [
            'Every difficult conversation is three conversations at once (Stone, Patton and Heen, Difficult Conversations, 1999).\n\nThe “what happened” conversation: the facts, who’s right. The feelings conversation: anger, embarrassment, hurt. The identity conversation: what this says about me. Am I competent? Am I taken seriously?\n\nUnder pressure the identity conversation runs loudest, especially when you’re the youngest in the room. You notice it in yourself as the urge to prove you’re right.',
          ],
          why: [
            'Beneath the conversation about the facts, two others run. The feeling is there even if you do not say it, and the question “am I good enough?” makes people defend instead of listen.',
          ],
          simpler: [
            'Think of an argument about the washing-up. It is about who did what, about hurt feelings and about whether you are taken seriously as a housemate. The dishes are the smallest part.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'prepare',
          title: 'Preparing on paper',
          teach: [
            'Prepare on paper; fifteen minutes is usually enough.\n\nWhat did you see? What is probably their story? What do you feel? What was your contribution: what did you do, or leave undone, that helped create this? The book swaps blame for contribution, because blame looks back and contribution helps you fix it.\n\nWhat do you want at the end: one concrete agreement? Then write the first two sentences and say them out loud; the opening is where most conversations go wrong.',
          ],
          why: [
            'Blame looks back and turns the other into an opponent. Contribution asks what you both did or left undone, and that you can solve together. Written sentences do not fall apart when tension rises.',
          ],
          simpler: [
            'Think of a wedding speech. Whoever writes the opening sentences and says them aloud starts calmly. Whoever makes it up on the spot often stumbles over the start.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'open',
          title: 'Open with the third story',
          teach: [
            'Open straight, with the “third story”: how a neutral observer would describe the difference between you. “I’d like to talk about the downtime data. We see it differently, and I want to understand how you look at it.”\n\nNo long warm-up; people feel it coming and tense up. Opinions differ on small talk: in a Dutch workplace one sentence is plenty, in some cultures skipping it feels rude. Never open by e-mail; tone gets lost and positions harden in writing.',
          ],
          why: [
            'The first words set the tone. An opening that blames puts the other on the defensive before they have heard anything. A neutral picture of the difference lets you look together instead of at each other.',
          ],
          simpler: [
            'Think of a land surveyor measuring a boundary. The surveyor does not say who is right, but shows what the map indicates. That way the owners on either side talk about the same ground.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'impact',
          title: 'Impact versus intention',
          teach: [
            'Stay with facts and feelings. Separate what happened from what you made of it. Name emotions when they show: “You sound frustrated.”\n\nThen intent versus impact: you know your impact, only they know their intent. So don’t accuse; ask. “I don’t think you meant it this way, but it made it harder for me to get people to talk. What did you mean by it?”',
          ],
          why: [
            'You only know your own experience. You cannot see the other’s intention, so if you assume it you accuse. Asking lets the other explain, and a named emotion can lose some of its edge.',
          ],
          simpler: [
            'Think of someone who steps on your foot. You know how much it hurts, but only the other person knows whether it was an accident. So say what it did to you and ask what the other meant.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'agree',
          title: 'Closing with an agreement',
          teach: [
            'End with an agreement: who does what by when, and how you check. Say it out loud.\n\n“So you send the downtime log by Thursday, and I take out the shift comparison. Shall we look at it together Monday?” Then confirm it in two lines the same day.\n\nThe typical failure: a good talk, warm feelings, no agreement, and next week the same problem. A sharp closing question: “What will each of us do differently from tomorrow?”',
          ],
          why: [
            'Without an agreement each person takes away their own version of what was decided. Saying who does what when aloud makes it checkable, and a message the same day fixes the version before it drifts.',
          ],
          simpler: [
            'Think of a house move where everyone shouts: “I’ll come and help”. Without an agreement on who carries what, the van stays full of things nobody picked up. An agreement says who, what and when.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 3 at a packaging plant. Henk, a team leader in his fifties, told his shift in front of you: “This consultant thinks he knows our line after two weeks.”\n\nYour analysis is due Friday and you still need his line data. You felt your face go red and said nothing.',
            ask: 'What would you do next?',
            reveal: 'Book twenty minutes alone with him, today or tomorrow. Prepare: the facts (what he said, data not received), his likely story (an outsider judging his line, his team getting the blame), your feelings (embarrassed, irritated) and your identity trap (wanting to prove you’re competent). Goal: data by Wednesday and Henk checking the analysis before Friday.\n\nOpen: “Henk, I want to talk about Monday’s remark and about the data, because I need your help to get this right.” Then: “When you said that in front of the shift, it made it harder for me to get people to talk. What’s behind it?”\n\nListen. End with the agreement.',
          },
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'What you hear in projects: “I’d like to talk about Monday. I don’t think we see it the same way, and I want to hear how you look at it.”',
      recall: [
        {
          q: 'Stone and Heen see three conversations running through every difficult one. You keep getting defensive. Which conversation is mainly at play?',
          options: [
            'The what-happened conversation: who is right about the facts',
            'The agenda conversation: what gets discussed first',
            'The planning conversation: when you meet again',
            'The identity conversation: what this says about you',
          ],
          answer: 'The identity conversation: what this says about you',
          why: 'When your competence feels at stake, you defend instead of listen.',
        },
        {
          q: 'You and a colleague disagree about the schedule. You want to start the conversation without them feeling attacked. Stone and Heen advise opening with the “third story”. What do you do then?',
          options: [
            'Tell what someone would see who takes no side',
            'Tell how an earlier client solved this problem',
            'Tell how you see it, so that this is clear at once',
            'Tell them that another colleague agrees with you',
          ],
          answer: 'Tell what someone would see who takes no side',
          why: 'You say for example: “We both plan this differently, and I want to understand why.” They can say yes to that, because nobody gets the blame. If you start with your side, they will defend theirs.',
        },
        {
          q: 'A colleague said in the steering group that your figures were wrong. Because of that your project is at a standstill. You are going to talk to them and do not want a quarrel. What is the best opening?',
          options: [
            '“My figures were right. Why did you say that in front of the group?”',
            '“Your remark stopped my project. What did you want to achieve?”',
            '“I think you wanted to stop my project. Did I get that right?”',
            '“Will you tell the steering group that my project can go on?”',
          ],
          answer: '“Your remark stopped my project. What did you want to achieve?”',
          why: 'What their remark did to you is something you know for sure, so you may say it. Why they said it you do not know, so you ask. If you fill in their intention yourself, they start to defend themselves. The same goes for starting with who is right. Maybe they just wanted to prevent a mistake.',
        },
        {
          q: 'The conversation with your client about their shift lead was hard but open. How do you close it well?',
          options: [
            'Ask how the client looks back on the conversation',
            'Agree to come back to it next week',
            'Repeat out loud who does what, and by when',
            'Thank them, and say that you value the conversation',
          ],
          answer: 'Repeat out loud who does what, and by when',
          why: 'If you say nothing out loud, he may think you will talk to the shift lead, and you think he will. “You talk to him on Thursday, I will call you on Friday” leaves no doubt about that. Thanking him is pleasant and setting a next date is handy, but then nobody knows yet what to do in the meantime.',
        },
        {
          kind: 'all',
          q: 'A job with a colleague went wrong. You discuss it and start with your own contribution: what you yourself did or left undone. Which sentences fit that? Select all that apply.',
          options: [
            'You carry the blame that the data came late',
            'I did not say when I needed the data',
            'You should have sent the data for this job earlier',
            'I reacted late, when it was already going wrong',
            'You are to blame for this going wrong',
          ],
          answers: [
            'I did not say when I needed the data',
            'I reacted late, when it was already going wrong',
          ],
          why: 'If you first say what you could have done yourself, the other also dares to say what went wrong on their side. Sentences about what the other did wrong blame them. Then they start defending themselves and you both learn little.',
        },
        {
          kind: 'order',
          q: 'You had a difficult conversation with a colleague and want to close it well. Put the steps in the right order.',
          items: [
            'Agree who does what by when',
            'Agree how you will check it',
            'Confirm it in two lines the same day',
          ],
          why: 'First the agreement, then the check and then the confirmation: that fixes what you both heard.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A planner answers your question with a sigh and curtly: “This again.” What is the best reaction?',
          options: [
            '“You sound frustrated. What is going on right now?”',
            '“I understand it is busy, but I really need the data.”',
            '“Shall I put this question to another planner then?”',
            '“I see this is a bad moment. I will come back tomorrow.”',
          ],
          answer: '“You sound frustrated. What is going on right now?”',
          close: '“I understand it is busy, but I really need the data.”',
          why: 'The sigh says something is going on, and you do not know yet what. If you name it, the planner feels heard and you hear the reason. Showing understanding and repeating your request is fine when you know it is only a busy day. If you walk away, there will be another sigh tomorrow.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. A senior planner has told your project lead that “the young consultant” is wasting the planners’ time with questions. You hear it secondhand. You need the planners for two more weeks.',
        ask: 'How do you handle it?',
        model: 'I’d go to the planner directly instead of letting it run through others. “I heard you feel the questions are taking too much of the planners’ time. I want to hear that from you, because I need their input for two more weeks. What would work better?” Then I’d agree something concrete, like one fixed half hour a week, and confirm it in writing.',
        rubric: [
          'Goes to the person directly rather than through others',
          'Opens neutrally and asks for their view',
          'Ends with a concrete agreement on how to work together',
        ],
        pushback: {
          lines: [
            '“Yes, I said it. Your questions take hours and we never see what comes of them.”',
            '“We have a job to do. Two more weeks of this is too much.”',
          ],
          model: '“Thanks for being direct; I’d rather hear it from you. You’re right that you haven’t seen anything back yet. On Friday I’ll show what your answers have produced so far. For the next two weeks: one fixed half hour a week, and I bring my questions as a list.”',
          rubric: [
            'Acknowledges the criticism without getting defensive',
            'Makes clear the planners’ input is still needed',
            'Proposes a concrete, lighter way of working and shows results',
          ],
        },
      },
      sayIt: 'Explain to a friend in 60 seconds how to prepare a conversation you’d rather avoid.',
      terms: [
        {
          term: 'Three conversations',
          def: 'What happened, feelings, and identity: all three run in every difficult talk (Stone, Patton and Heen).',
        },
        {
          term: 'Identity conversation',
          def: 'The inner question of what this says about you: am I competent, am I taken seriously?',
        },
        {
          term: 'Contribution',
          def: 'What each side did, or left undone, that helped create the problem; used instead of blame.',
        },
        {
          term: 'Third story',
          def: 'Describing the situation as a neutral observer would, as a way to open.',
        },
        {
          term: 'Intent versus impact',
          def: 'You can speak about the effect on you; their intention is theirs to tell, so you ask about it.',
        },
      ],
    },
    {
      id: 'pm.lead.triggers',
      gist: 'The receiver decides whether feedback works: spot the truth, relationship and identity triggers, and understand first before you choose what to do.',
      title: 'Feedback that hits you',
      pre: [
        {
          kind: 'best',
          q: 'A senior partner calls your workshop “chaotic”. “See it as a tip,” he says. You thought it went well and have no idea what he is referring to. What is the best first question?',
          options: [
            '“Do you think the other participants felt that too?”',
            '“What should I have done differently, in your view?”',
            '“At which moment did you see that, and what happened?”',
            '“Is this a tip, or does it count in my evaluation?”',
          ],
          answer: '“At which moment did you see that, and what happened?”',
          close: '“What should I have done differently, in your view?”',
          why: '“Chaotic” can be anything: too many topics, or a room where people talk over each other. First ask what he saw, and only then what should change. That last one is the best question when you already recognise the situation. This way, say Stone and Heen, you start with understanding instead of judging.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three triggers',
          model: { id: 'pm.lead.triggers.three', after: 0 },
          teach: [
            'Douglas Stone and Sheila Heen, two of the authors of Difficult Conversations, wrote Thanks for the Feedback (2014) about the receiving side. Their argument: the receiver, not the giver, decides whether feedback leads to change.\n\nThey name three triggers that block it. The truth trigger: “that’s wrong”. The relationship trigger: “who are you to tell me?” The identity trigger: “this means I’m bad at my job”. Each one makes you argue instead of learn.',
          ],
          why: [
            'People protect what they believe about themselves and the other. Feedback that clashes with it triggers a defence faster than thinking: “untrue”, “who are you” or “I am bad”. So you argue instead of learn.',
          ],
          simpler: [
            'Think of a barrier at a car park. At “that is not true”, “who are you” or “then I am bad” the barrier closes and the message cannot get in. Only when you open it can feedback enter.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'truth',
          title: 'The truth trigger',
          teach: [
            'Against the truth trigger: first understand, then judge. Feedback often comes as a vague label: “chaotic”, “not senior enough”. Ask where it comes from (what did you see?) and where it goes (what would you do instead?). Often the label is wrong and the data under it is right.\n\nLook for your blind spot: what others see in you that you can’t, such as your face when you disagree. Ask: “What do I do that gets in my own way?”',
          ],
          why: [
            'A label is a conclusion without the observation beneath it. Ask what the other saw and where it should go, and you bring up the observation and can test it. You cannot see your own blind spot.',
          ],
          simpler: [
            'Think of a smoke detector that goes off while you are only toasting bread. The alarm is wrong, but it points at something: too much heat by the counter. Ask what the detector saw before you switch it off.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'switch',
          title: 'Switchtracking and identity',
          teach: [
            'Against the relationship trigger: watch for switchtracking. They say “your report was late”; you answer “you never send me the data in time”. Both may be true, but now there are two topics and neither gets solved. Name it: “Let’s finish your point about the report, then I’d like to raise the data.”\n\nAgainst the identity trigger: see yourself as someone still learning, not a finished product. A verdict on one meeting is not a verdict on you.',
          ],
          why: [
            'Playing a complaint back moves attention from the point to the sender, and then neither gets solved. Finishing each point separately keeps the talk on the subject. A verdict on one meeting says nothing about who you are.',
          ],
          simpler: [
            'Think of table tennis. To “your report was late” the other hits back “so was your data”. After that the ball goes back and forth and the original point is never finished. Finish each point before you play the next.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'kinds',
          title: 'Appreciation, coaching, evaluation',
          teach: [
            'Three kinds of feedback: appreciation (“I see you, thanks”), coaching (“here’s how to improve”) and evaluation (“this is where you stand”). Stone and Heen note that people often ask for one and get another: you wanted coaching and got a score. That mismatch causes much of the hurt.\n\nAsk explicitly: “Is this coaching or an evaluation?” An evaluation tends to drown out coaching, so after a review, ask for the coaching part on another day.',
          ],
          why: [
            'Appreciation, coaching and evaluation each serve something different: being seen, learning, and knowing where you stand. If you get one when you asked for another, your question stays unanswered. An evaluation drowns out a tip.',
          ],
          simpler: [
            'Think of a runner who wants to improve their pace and hears only a finishing time. A time says where you stand, not how to do better. Ask beforehand what kind of answer you want.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'decide',
          title: 'Understand, then choose',
          teach: [
            'You don’t have to take all feedback. Once you’ve understood it, decide: try it, try part of it, or decline it with thanks. “I see why you suggest it; I’m going to keep opening with the data, because the operators respond to it.”\n\nTypical failure: asking for feedback and then defending, which teaches people not to bother. A sharp question: what in this feedback might be right?',
          ],
          why: [
            'Understanding comes before choosing: only when you know what the other saw can you judge whether it is right. Whoever defends after asking for feedback teaches the other that asking is pointless.',
          ],
          simpler: [
            'Think of an architect who gets comments on a sketch. The architect hears everything, takes over what is right and leaves the rest with thanks. Understanding comes before choosing.',
          ],
          example: {
            kind: 'faded',
            text: 'After the steering committee at a dairy plant, your engagement manager, the senior consultant who runs the client relationship, says: “You’re not senior enough yet in front of the board. You hedge too much.” You feel hot: you prepared hard, and they interrupted you twice, which made you look unsure.',
            ask: 'What would you do next?',
            reveal: 'Name the triggers in yourself: identity (“I’m not good enough”), relationship (“they interrupted me”) and truth (“I prepared hard”). Then understand before you judge: “What did you see that looked not senior? What would senior have looked like?” If they say “you said ‘maybe’ six times”, that is data.\n\nKeep your own point for later to avoid switchtracking: “I’d also like to talk about the interruptions, but yours first.” Ask whether this was coaching or evaluation. Then decide what to try: drop the hedges on the facts.',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “Thanks. Can you give me an example, so I know what to change?”',
      recall: [
        {
          q: 'A manager gives you feedback and you think: “Who are they to tell me that? They’re never on the floor.” Stone and Heen name three reasons why people reject feedback. Which one fits here?',
          options: [
            'It is about the content: you think it is not right',
            'It is about yourself: you feel brought down as a person',
            'It is about the giver: you will not take it from them',
            'It is about the moment: you were not ready for feedback',
          ],
          answer: 'It is about the giver: you will not take it from them',
          why: 'You are not thinking about what was said, just about who said it. Stone and Heen call that the relationship trigger. Ask yourself: would this have helped me if a good colleague had said it? Then you can look at the content separately.',
        },
        {
          q: 'A colleague says: “Your reports are always late.” You answer: “Yours are later still.” What goes wrong in this conversation?',
          options: [
            'There are now two complaints on the table, and neither gets discussed',
            'The colleague gives a judgement, while you had asked for a tip',
            'The colleague does not see how their own work comes across to others',
            'You repeat what the colleague says, so they do not feel taken seriously',
          ],
          answer: 'There are now two complaints on the table, and neither gets discussed',
          why: 'You may be right about their reports. But now they are talking about your reports and you about theirs. Stone and Heen call that switchtracking. Discuss yours first, and say that you want to talk about theirs afterwards.',
        },
        {
          q: 'You wanted to learn how to handle the next project better, but came back with a score. What is the problem, according to Stone and Heen?',
          options: [
            'A blind spot: you can’t see how your work comes across',
            'An identity trigger: the giver felt their own role was at stake',
            'Switchtracking: the giver changed the topic to their own complaint',
            'A mismatch: you wanted coaching and they gave an evaluation',
          ],
          answer: 'A mismatch: you wanted coaching and they gave an evaluation',
          why: 'A score says how you did, but not what you can do differently next time. The giver did not know that this is what you wanted. So say it beforehand: “I am not looking for a score, but for one tip for the next project.”',
        },
        {
          q: 'Your manager thinks you should say more in meetings. You asked some more questions and understand what they mean, but you only half agree. What can you best do then?',
          options: [
            'Do it fully for a month, and then see whether it works',
            'Try what you find useful, and say what you will not do',
            'Explain again why you are quiet, until they understand',
            'Thank them, and come back to it when they ask about it',
          ],
          answer: 'Try what you find useful, and say what you will not do',
          why: 'Listening well does not mean you have to do whatever someone says. You understand it now, so you can choose yourself. Do tell them what you choose and why. If you just say thank you, they will soon think you did not listen.',
        },
        {
          kind: 'all',
          q: 'A colleague calls your analysis “too theoretical” and you think at once: that is not true (the truth trigger). What helps then? Select all that apply.',
          options: [
            'Ask what the colleague saw that made it come across so',
            'Refute the label at once with your preparation',
            'Ask how the colleague would have seen it done differently',
            'Agree with the label and promise to make the analysis less theoretical',
            'Ask what the colleague sees about you that you do not',
          ],
          answers: [
            'Ask what the colleague saw that made it come across so',
            'Ask how the colleague would have seen it done differently',
            'Ask what the colleague sees about you that you do not',
          ],
          why: 'Ask where the label comes from and where it should go. Your colleague may see something you cannot see yourself (your blind spot). Refuting it at once or simply accepting it leaves the observation beneath it untouched.',
        },
        {
          kind: 'match',
          q: 'Feedback can do three things: thank you, make you better or judge you. If you know which one you are getting, you understand it better. Match each kind to a sentence that fits.',
          pairs: [
            [
              'Appreciation',
              '“Good that you stayed yesterday, thank you”',
            ],
            [
              'Coaching',
              '“Next time, start with your conclusion”',
            ],
            [
              'Evaluation',
              '“You get a 7 out of 10 this year”',
            ],
          ],
          why: 'A thank-you shows that someone sees your effort. A tip gives you something to do next time. A score says where you stand. If you want a tip and get a score, ask for that tip separately.',
        },
      ],
      practice: [
        {
          q: 'After an evaluation talk you want to know what you can concretely improve. What is the best next step?',
          options: [
            'Ask on another day what you could do differently next time',
            'Ask straight away why your rating is not one step higher',
            'Reread the report at home and choose yourself what to improve',
            'Ask a colleague whether they find the evaluation fair',
          ],
          answer: 'Ask on another day what you could do differently next time',
          why: 'As long as you are busy with the verdict, you do not take in tips well. On another day you do. If you ask about the rating at once, the talk is about that. And the evaluation says how you did, but usually not how to do better: the person who saw you work knows that.',
        },
      ],
      situation: {
        scene: 'At a grid operator, the head of planning says in your evaluation: “Your analysis was good, but you were hard to reach and your updates came irregularly.” You know you worked evenings for this project.',
        ask: 'How do you respond in the moment?',
        model: '“Thanks for being straight with me.” Then I’d try to understand: “Can you give me an example of when you couldn’t reach me? And what rhythm would have worked for you?” I wouldn’t bring up the evenings now. At the end: “So a fixed update every Friday and a reply within a day. I’ll do that in the next phase.”',
        rubric: [
          'Thanks them and holds back the defence',
          'Asks for examples and what they would want instead',
          'Ends with a concrete change',
        ],
        pushback: {
          lines: [
            '“I don’t have time to list examples. You know what I mean.”',
            '“To be honest, it felt like we weren’t your priority.”',
          ],
          model: '“Fair, one example is enough: was it the week before the review? That helps me see the pattern. And I hear that it felt like you weren’t a priority; that’s the opposite of what I want. Fixed Friday update, reply within a day. Shall we check in a month?”',
          rubric: [
            'Keeps asking without pushing',
            'Acknowledges the feeling behind the remark',
            'Commits to a concrete change they can check',
          ],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds how to take feedback you think is unfair.',
      terms: [
        {
          term: 'Truth trigger',
          def: 'Rejecting feedback because it seems wrong, before you understand what it is based on (Stone and Heen).',
        },
        {
          term: 'Relationship trigger',
          def: 'Reacting to who gives the feedback instead of what they say.',
        },
        {
          term: 'Identity trigger',
          def: 'Feedback that shakes your view of yourself, so you defend instead of learn.',
        },
        {
          term: 'Switchtracking',
          def: 'Answering feedback with your own complaint, so two topics run at once and neither is solved.',
        },
        {
          term: 'Blind spot',
          def: 'Something others see in you that you can’t see yourself.',
        },
      ],
    },
    {
      id: 'pm.lead.listen',
      gist: 'Listen under pressure: reflect first, paraphrase, ask open questions and let a silence run before you answer.',
      title: 'Listening under pressure',
      pre: [
        {
          q: 'A plant manager snaps: “This project is costing my people hours we don’t have.” What is the strongest first response?',
          options: [
            'Explain the benefits of the project before they get more upset',
            'Show that the hours are within the plan',
            '“Hours you don’t have. What’s eating them right now?”',
            'Say you understand their concern and propose a fix right away',
          ],
          answer: '“Hours you don’t have. What’s eating them right now?”',
          why: 'You repeat his own words, so he notices that you are listening. With your question you hear where it hurts. If you explain at once that the hours are right, or offer a solution, you answer something you don’t know yet.',
        },
      ],
      parts: [
        {
          id: 'more',
          title: 'MORE: the first four letters',
          teach: [
            'Active listening, a term from the psychologists Carl Rogers and Richard Farson (1957), means listening to understand, not to reply. MORE PIES comes from crisis negotiation. This course uses a version for client conversations.\n\nMood: read the energy in the room before the content. Open questions: what and how, not yes or no, so the other person tells the story. Reflecting: give back the feeling. Empathy: show you get why it matters to them.',
          ],
          why: [
            'Whoever reads the mood before the content knows how the other means it. An open question lets the other tell the story, while a yes-no question cuts it short. A feeling given back shows it has landed.',
          ],
          simpler: [
            'Think of someone tuning a radio. You find the station, and only then listen to the words. In the same way you read the mood in the room, ask open questions and give the feeling back.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'pies',
          title: 'PIES: paraphrasing and probing',
          model: { id: 'pm.lead.listen.pies', after: 0 },
          teach: [
            'Paraphrasing: restate the content in your own words. Inquiry: dig one level deeper. Experience: share your own only when it helps them. Silence: let it work.\n\nUnder pressure you skip straight to defending or solving. The rule: reflect or paraphrase first, then ask, then answer. Reflecting: “That sounds frustrating.” Paraphrasing: “So the forms took more time than the change saved.” When someone attacks the project, there’s usually a worry underneath: workload, blame, losing control.',
          ],
          why: [
            'Under pressure defending is the reflex, and that shuts the other person out. Giving back what you heard shows that someone is listening. That brings the worry beneath the reproach to the surface.',
          ],
          simpler: [
            'Think of an operator at an emergency call centre. The operator repeats what the caller says, then asks a question and only after that answers. The caller feels heard and says what it is really about.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'silence',
          title: 'Letting silence work',
          teach: [
            'Silence. After a question, wait at least three seconds; under pressure, count to five.\n\nIn classroom research in the 1970s, Mary Budd Rowe found teachers waited about one second for an answer; when they waited three seconds or more, answers got longer and better thought out. Adults in meetings are no different: the real answer often comes after the first one. Being comfortable with silence reads as confidence, which helps when you’re the youngest in the room.',
          ],
          why: [
            'After a question the other person is still looking for words, and whoever fills the gap takes that space away. What comes after the silence is more often the considered answer than the one that came up at the start.',
          ],
          simpler: [
            'Think of an angler who leaves the float in the water. Whoever pulls it out straight away catches nothing. After a question silence works the same way: leave it, and the real answer comes.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'questions',
          title: 'Questions that open',
          teach: [
            'Questions that open: “What worries you most about this?” “What would have to be true for this to work?” “What have you tried before?” “What am I missing?”\n\nAvoid “why” when emotions run high: it sounds like an accusation. Use “what made you…” instead.\n\nThe typical failure is the fake question: “Don’t you think we should…?” People hear the answer you want, give it to you, and you learn nothing.',
          ],
          why: [
            'An open question has no answer meant in advance, so the other person has to search. A why question sounds like a reproach and calls up defence. A fake question steers, so you only hear back what you already thought.',
          ],
          simpler: [
            'Think of a torch in a dark cellar. An open question sweeps the light through the room and shows what you did not know. A fake question shines only where you were already looking, so you see nothing new.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'experience',
          title: 'Your own experience as a bridge',
          teach: [
            'Experience, used well. The trap is “At a previous client we had exactly that…”, which takes the floor away from them.\n\nUse it as a bridge: one sentence, then hand it back. “I’ve seen that go wrong when the people doing the work weren’t asked. Is that what happened here?”\n\nCheck yourself after a tough meeting: what did I learn that I didn’t know before? If nothing, you talked more than you listened.\n\nNegotiators fill in the letters differently, for example M as minimal encouragers and S as summarising.',
          ],
          why: [
            'A story of your own pulls attention to you, and the other stops telling theirs. A short sentence with a question behind it hands the floor back and tests whether it fits here. Checking yourself afterwards keeps you listening.',
          ],
          simpler: [
            'Think of a relay race. You run briefly and hand over the baton. Whoever keeps the baton and runs on lets nobody else run. Use your experience the same way: name it briefly and hand the question back.',
          ],
          example: {
            kind: 'worked',
            text: 'Team meeting at a grid operator. You’ve just shown the plan. A senior work preparer, who gets drawings, permits and material ready for each job, says loudly: “We did a project like this three years ago. Nothing changed, we just got more forms.” The room goes quiet and everyone looks at you.\n\nYou answer the sceptical work preparer. Mood: tense, so you don’t meet it with defensiveness. Reflect: “So you’ve seen this before, and it gave you more work.” Silence: you wait five seconds.\n\nOpen question: “What happened then? What made it end in forms?” Paraphrase their answer: “So the problem was that the preparers weren’t asked, and the forms came from head office.”\n\nEmpathy: “I get why you’re sceptical.” Then you commit: “I’d like you to tell me when you see this one heading the same way. Could you look at the check with me on Thursday?”',
            split: 'You answer',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “We’ve tried this before.” And the answer that works: “What happened then?”',
      recall: [
        {
          q: 'A planner says: “Another new form! I can’t get to my work as it is.” You can give back what they feel (reflecting) or what they say (paraphrasing). Which sentence gives back what they feel?',
          hint: 'A colleague says, upset, that the plan has failed. What different things could you respond to?',
          options: [
            '“So you have too little time for your planning.”',
            '“So yet another form has been added.”',
            '“What would you like to do with that form?”',
            '“It sounds like you are pretty fed up.”',
          ],
          answer: '“It sounds like you are pretty fed up.”',
          why: 'They did not literally say that they are fed up; you hear it in how they talk. If you name it, they feel understood and calm down. After that you can give back what they said, to check whether you got it right.',
        },
        {
          lintOk: 'A believable other reason against \'why\' questions; the lesson\'s reason is that they sound like blame.',
          q: 'A colleague is angry and tells you what went wrong. You ask on, but you avoid questions that start with “why”. What is wrong with such questions?',
          options: [
            'They are too vague; people don’t know what you want to hear',
            'They sound like an accusation, even if you don’t mean it',
            'They are closed questions with a yes or no answer',
            'They distract from what the conversation is about',
          ],
          answer: 'They sound like an accusation, even if you don’t mean it',
          why: '“Why did you do that?” sounds as if he was wrong, and then he starts defending himself. Better to ask: “What made you do that?” It is the same question, but then he simply tells you what was going on.',
        },
        {
          q: 'You ask a difficult question in a meeting and it stays quiet. People are still thinking. How long do you wait before you say something yourself again?',
          options: [
            'At least three seconds, even though that feels long',
            'About a second, so that the pace stays up',
            'You do not wait: you give an example of an answer yourself',
            'Very briefly: you ask the question once more in other words',
          ],
          answer: 'At least three seconds, even though that feels long',
          why: 'Researcher Mary Budd Rowe saw in the classroom that people give longer and better answers after three seconds of silence. If you talk through it earlier, they stop thinking. Count calmly to five in your head, and you will manage.',
        },
        {
          q: 'A client tells you about a failed roll-out. You went through something just like it last year. You want them to notice that you know it, but they should keep talking. What do you do?',
          options: [
            'Tell your whole story, so that they notice you really know it',
            'Say nothing about it, because the conversation is about them',
            'Mention it in one sentence and then ask how it went for them',
            'Save it until the end of the conversation and tell it then',
          ],
          answer: 'Mention it in one sentence and then ask how it went for them',
          why: 'One sentence is enough to show that you know what it is like. After that it is about them again. If you tell it all, they listen to you and you do not hear what was different for them. And that is what you need.',
        },
        {
          kind: 'match',
          q: 'MORE is a memory aid for listening well in a conversation. Match each part to what you do.',
          pairs: [
            [
              'Mood',
              'Sense how people feel before you start on the content',
            ],
            [
              'Open questions',
              'Ask what and how, not yes or no',
            ],
            [
              'Reflecting',
              'Say which feeling you hear in the other person',
            ],
            [
              'Empathy',
              'Show you get why it matters',
            ],
          ],
          why: 'If you know how someone feels, you do not start at the wrong moment. An open question gets you their story. If you name their feeling and they notice you get why it matters, they tell you more.',
        },
        {
          kind: 'order',
          q: 'In a meeting a manager says angrily: “Your project just costs us time.” You want the conversation to stay open. Put in order what you do.',
          items: [
            'Give back in your own words what you heard',
            'Ask an open question about what they said',
            'Give your own answer',
          ],
          why: 'If they notice that you heard them, the anger drops and they want to tell you more. Your question shows what is really going on. Then you can say something that fits. If you start with your answer, they are not listening yet.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A project lead says angrily in a meeting: “You are wasting my people with those forms.” What is the best reaction?',
          options: [
            '“That sounds frustrating: your people are busy already.”',
            '“The forms are needed, it says so in the plan.”',
            '“I understand, but it is about the bigger picture.”',
            '“What would make it workable for your people?”',
          ],
          answer: '“That sounds frustrating: your people are busy already.”',
          close: '“What would make it workable for your people?”',
          why: 'He is angry, and someone who is angry soon hears a question as a rebuttal. So first reflect the feeling back. Asking what would make it workable is a very good question, and the best one once the anger has settled. Explaining or defending shuts him off.',
        },
      ],
      situation: {
        scene: 'You’re in a steering committee at a manufacturer. The finance director cuts in: “Honestly, I don’t see what we’re getting for this money.” The sponsor looks at you.',
        ask: 'What do you say first?',
        model: 'I’d not jump into the benefits. First: “You’re not seeing the return yet.” A short pause. Then: “What would you need to see to know it’s worth it?” Then I’d paraphrase their answer and only then link what we have, or say honestly what we don’t have yet and when we will.',
        rubric: [
          'Reflects or paraphrases before defending',
          'Asks an open question to find their real criterion',
          'Answers against their criterion, and is honest about gaps',
        ],
        pushback: {
          lines: [
            '“That’s a nice story, but I asked what we get for the money. I want a number, not a process.”',
            '“And if you can’t give me a number today, why should I believe one next month?”',
          ],
          model: '“Fair question, and you should get a number. Today we can show one hard figure: overtime on the pilot lines is down by a fifth. The rest is still a forecast, and I won’t dress it up. I’ll send you the calculation tomorrow, so you can check it yourself.”',
          rubric: [
            'Acknowledges the question as fair',
            'Answers straight and honestly, without overselling',
            'Proposes a concrete follow-up they can check',
          ],
        },
      },
      sayIt: 'Explain MORE PIES to a colleague in 60 seconds, with one example line for each letter you find hardest.',
      terms: [
        {
          term: 'Active listening',
          def: 'Listening to understand rather than to reply, and showing it (Rogers and Farson).',
        },
        {
          term: 'MORE PIES',
          def: 'A checklist for active listening: Mood, Open questions, Reflecting, Empathy, Paraphrasing, Inquiry, Experience, Silence.',
        },
        {
          term: 'Open question',
          def: 'A what or how question that can’t be answered with yes or no.',
        },
        {
          term: 'Reflecting',
          def: 'Giving back the feeling you hear: “That sounds frustrating.”',
        },
        {
          term: 'Paraphrasing',
          def: 'Restating the content in your own words to check you understood.',
        },
      ],
    },
    {
      id: 'pm.lead.kata',
      gist: 'A Toyota Kata coach lets the learner do the thinking: target condition, current condition, obstacle and a next step with a prediction.',
      title: 'Coaching with Toyota Kata',
      pre: [
        {
          q: 'In Toyota Kata someone learns to improve their own work with small experiments. A coach guides them and wants them to learn to think for themselves. Who then chooses the next experiment?',
          options: [
            'The learner, while the coach asks questions',
            'The coach, because they have the most experience',
            'The plant manager, because they set the plant’s goal',
            'The team, by voting on the list of obstacles',
          ],
          answer: 'The learner, while the coach asks questions',
          why: 'Choosing a step yourself, predicting what happens and then looking: that is how you learn it. If the coach chooses, the learner just carries it out. The coach helps with questions, such as what they expect and why.',
        },
      ],
      parts: [
        {
          id: 'shape',
          title: 'A kata and four steps',
          model: { id: 'pm.lead.kata.shape', after: 0 },
          teach: [
            'Toyota Kata is a way of making improvement a daily habit, described by Mike Rother in Toyota Kata (2009) from his research into how Toyota managers develop people. A kata is a small routine you practise until it becomes automatic, as in martial arts.\n\nThe improvement kata has four steps: understand the direction or challenge; grasp the current condition; set the next target condition; experiment towards it, step by step. The coaching kata is how a coach teaches someone to do that.',
          ],
          why: [
            'A routine you practise does not have to be thought up under pressure. The four steps set the order: know where you are heading and where you stand, and only then experiment. Without that order, experimenting becomes guessing.',
          ],
          simpler: [
            'Think of a pianist practising scales. The fingers know the movements, so the mind is free for the music. A kata is an exercise like that for improving: you follow the steps until they come naturally.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'conditions',
          title: 'Target, current state, obstacle',
          teach: [
            'A target condition describes how the process should work at a date not far off, between one week and three months away; beginners start with a week or two: “Changeover on press 4 in under 30 minutes, every time, by the 20th.” The actual condition is how it works now: measured, not assumed.\n\nAn obstacle is anything that stands between the two. The learner works on one obstacle at a time, with one experiment at a time. Each experiment is a small PDCA cycle: plan, do, check, act.',
          ],
          why: [
            'A target on a near date lets the learner see the next stretch. Measured instead of assumed, the current condition tells where things really stand. One obstacle and one experiment at a time show what caused what.',
          ],
          simpler: [
            'Think of a painter who divides a room into sections. The target is the section the painter is working on now, not the whole room. The painter sees what is finished, what is still open and which corner is in the way.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'five',
          title: 'The five coaching questions',
          teach: [
            'The five coaching questions, asked in every coaching cycle, often daily, in about 15 to 20 minutes at the learner’s board:\n\n1. What is the target condition?\n2. What is the actual condition now?\n3. What obstacles do you think are preventing you from reaching the target condition? Which one are you addressing now?\n4. What is your next step? What do you expect?\n5. When can we go and see what we have learned from taking that step?',
          ],
          why: [
            'Fixed questions in a fixed order make the learner walk through the steps themselves. That way the learner does the thinking and the coach only asks. Question four makes the expectation explicit, and that is something you can learn from.',
          ],
          simpler: [
            'Think of a nurse with a checklist at the handover of a patient. The questions are fixed and in order, so nothing is skipped and nobody has to guess what comes next. The learner works through the list personally.',
          ],
          ask: [
            'r1',
            'r6',
          ],
        },
        {
          id: 'roles',
          title: 'Looking back and roles',
          model: { id: 'pm.lead.kata.roles', after: 0 },
          teach: [
            'Between questions 2 and 3, the coach has the learner reflect on the last step: what did you plan, what did you expect, what actually happened, what did you learn?\n\nRoles. The learner owns the process and the thinking. The coach owns the learner’s progress, asks, and doesn’t hand out answers. If the learner is stuck, the coach asks a smaller question or suggests going to look. The wording of the questions varies slightly between sources; the structure is the same.',
          ],
          why: [
            'Whoever expected something beforehand learns from the gap with what happened. The learner stays owner of the thinking, otherwise the coach does the work and the learner learns nothing. A smaller question solves being stuck.',
          ],
          simpler: [
            'Think of a gymnastics coach at the side of the mat who lets the gymnast say what went wrong in the routine. The coach does not point anything out, but asks what the gymnast saw.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'fit',
          title: 'Why this fits',
          teach: [
            'Why it suits a Lean consultant: when you leave, the habit stays, because the team leader learned to run the experiments, not you. It also suits a junior: you don’t need to know the answer, only to ask well, which is where good listening helps: reflecting, paraphrasing and probing.\n\nTypical failure: the coach turns question 4 into advice. A sharp question for yourself after each cycle: did the learner say anything I didn’t expect?',
          ],
          why: [
            'Whoever ran the experiments themselves keeps running them after you leave. A junior does not need an answer because the questions do the work. A coach who turns question four into advice takes the thinking back.',
          ],
          simpler: [
            'Think of a bike mechanic teaching a child to fix a puncture. If the mechanic keeps doing it, the child cannot do it later. By asking questions the child learns it and can manage later without the mechanic.',
          ],
          example: {
            kind: 'worked',
            text: 'At a packaging plant, team leader Fatima is your learner. Challenge: changeover on the folding line under 20 minutes. Target condition for the 15th: under 35 minutes, with the dies ready before the line stops.\n\nTuesday’s changeover cycle with Fatima, at her board. Target? “Under 35 by the 15th.” Actual? “Yesterday 48, the day before 51.” Reflection: her last step was a trolley for the dies. She expected 10 minutes saved and got 6, because the trolley was still at the other line. Learned: the trolley needs a fixed place.\n\nObstacle now? “The trolley’s place.” Next step? “Mark a spot next to the line; I expect another 4 minutes.” When can we see? “Tomorrow’s 10:00 changeover.” You asked; she decided.',
            split: 'Tuesday’s changeover cycle',
          },
          ask: [
            'r2',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “What did you expect, and what actually happened?”',
      recall: [
        {
          q: 'In Toyota Kata you work towards a target condition with small experiments. What is a target condition?',
          hint: 'Compare it with a goal: what could you see with your own eyes once you are there?',
          options: [
            'The long-term challenge the board sets for the plant for the next three years',
            'How the process should work at a date not far off, described concretely',
            'A list of the obstacles the team can think of, in order of size',
            'The result of the last experiment, compared with what you expected',
          ],
          answer: 'How the process should work at a date not far off, described concretely',
          why: 'A goal three years away is too far off to try something for tomorrow. The target condition is a step towards it that you can reach with small trials. Because it is concrete, you can also see whether you are there.',
        },
        {
          q: 'A coach helps a learner improve a workplace with five fixed questions. They have already discussed the goal, the situation now and the obstacles. Which question comes next?',
          options: [
            'How do things go at the workplace right now?',
            'What is keeping you from reaching your goal?',
            'When can we go and see what you have learned?',
            'What is your next step, and what do you expect?',
          ],
          answer: 'What is your next step, and what do you expect?',
          why: 'The learner now knows what is in the way, so they can choose what to try. Once that step is known, you can agree when to go and see. Saying what they expect matters: that is what you compare the outcome with.',
        },
        {
          lintOk: 'The coach handing out his own answer is the pitfall the card names; only the words differ.',
          q: 'You coach an employee who is learning to improve. Her trial with a trolley saved 6 minutes on a changeover, not the 10 she expected. What do you ask?',
          options: [
            'What did you learn from the difference?',
            'How do we still get those other 4 minutes?',
            'Shall I tell you what I would do?',
            'Shall we drop the trolley and try something else?',
          ],
          answer: 'What did you learn from the difference?',
          why: 'The gap between expected and actual is where the learning is. The missing minutes get their turn in the next step.',
        },
        {
          q: 'In Toyota Kata a coach guides someone who is learning to improve their own process. What is the coach responsible for?',
          options: [
            'The process and its results, because that is what they are judged on',
            'The choice of the next experiment, so no time is wasted',
            'The learner’s progress, through asking rather than telling',
            'The obstacle list and the order in which it is tackled',
          ],
          answer: 'The learner’s progress, through asking rather than telling',
          why: 'The coach is there to teach someone to improve, not to improve the process. If the coach chooses the experiment or the obstacle, it may go faster today. But tomorrow the learner still cannot do it alone.',
        },
        {
          kind: 'all',
          q: 'For improvement Toyota uses a “kata”, a word from martial arts. What fits such a kata? Select all that apply.',
          options: [
            'A small routine you practise until it comes naturally',
            'A project with a start and an end',
            'A way of making improvement a daily habit',
            'A report the coach writes',
          ],
          answers: [
            'A small routine you practise until it comes naturally',
            'A way of making improvement a daily habit',
          ],
          why: 'A kata works through repetition: the routine becomes automatic, so improving becomes a habit. A project or report is not something you practise daily.',
        },
        {
          kind: 'match',
          q: 'A team leader wants to get faster at changeovers in small steps. Match each concept to an example.',
          pairs: [
            [
              'Current condition',
              'Changeover took 52 minutes on average yesterday, measured',
            ],
            [
              'Obstacle',
              'The tools are spread around the hall',
            ],
            [
              'Experiment',
              '“Tomorrow we hang the tools next to the machine. We expect 45 minutes.”',
            ],
          ],
          why: 'The measurement tells you where you are now. The obstacle is what holds you back. In the experiment you do something small about it, and you say beforehand what you expect. If that does not come true, you have learned something.',
        },
        {
          kind: 'all',
          q: 'In Toyota Kata a coach teaches an employee to improve with five fixed questions. Which ones belong to them? Select all that apply.',
          options: [
            'Who caused the current breakdown?',
            'What is the current condition?',
            'What obstacles do you think are stopping you?',
            'What would I do as the next step in your place?',
            'When can we see what we learned from that step?',
          ],
          answers: [
            'What is the current condition?',
            'What obstacles do you think are stopping you?',
            'When can we see what we learned from that step?',
          ],
          why: 'The questions let the learner describe, choose and learn. A question about blame or advice in question form does not belong.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A team leader says at the board that the last step achieved nothing and asks: “What should I do now?” What is the best reaction from the coach?',
          options: [
            'Ask back what the team leader expected, what happened and what it taught',
            'Suggest a better step yourself, since the team leader is clearly stuck',
            'Move straight on and ask which obstacle the team leader will work on now',
            'Say the experiment failed and ask the team leader to make a new plan',
          ],
          answer: 'Ask back what the team leader expected, what happened and what it taught',
          close: 'Move straight on and ask which obstacle the team leader will work on now',
          why: 'The team leader says the step achieved nothing. But the difference between what was expected and what happened is the lesson, and it has not been discussed yet. Asking for the next obstacle is the right question once that lesson is on the table. Proposing a step yourself takes over the thinking.',
        },
      ],
      situation: {
        scene: 'At a metal parts maker, the production manager wants to “try this kata thing” with a shift lead, Kees. In the first cycle, the manager opens with: “Kees, you should move the material rack, obviously.”',
        ask: 'What do you suggest to the manager afterwards?',
        model: 'I’d say it in private, with respect for what he knows: “You’re probably right about the rack. But if you give the answer, Kees learns to wait for yours. Try asking questions 3 and 4 and then hold back: which obstacle are you working on, what’s your next step? If he picks something else, let him try it; you’ll both learn.” And I’d offer to watch a few cycles and give him feedback afterwards.',
        rubric: [
          'Gives feedback privately and acknowledges his expertise',
          'Explains why the coach asks instead of tells',
          'Offers practical support for the next cycles',
        ],
        pushback: {
          lines: [
            '“That’s slow. I know the answer, so why waste a week?”',
            '“Kees likes being told what to do. He’s not a thinker.”',
          ],
          model: '“It is slower this week, and faster in three months, when Kees fixes things without you. If he picks the wrong obstacle, the experiment shows it within a day. And let’s test the ‘not a thinker’: two weeks of the questions, then you judge.”',
          rubric: [
            'Admits the short-term cost',
            'Links coaching to the manager’s own long-term goal',
            'Proposes a short trial he can judge',
          ],
        },
      },
      sayIt: 'Explain to a production manager in 60 seconds what the five coaching questions are for.',
      terms: [
        {
          term: 'Toyota Kata',
          def: 'Mike Rother’s description (2009) of how Toyota builds improvement and coaching into daily routines.',
        },
        {
          term: 'Improvement kata',
          def: 'The four-step routine: challenge, current condition, next target condition, experiments.',
        },
        {
          term: 'Coaching kata',
          def: 'The routine a coach uses to teach the improvement kata, built around five questions.',
        },
        {
          term: 'Target condition',
          def: 'How the process should work at a date not far off, described concretely and measurably.',
        },
        {
          term: 'Actual condition',
          def: 'How the process works now, measured rather than assumed.',
        },
        {
          term: 'Obstacle',
          def: 'Anything between the actual and the target condition; the learner tackles one at a time.',
        },
      ],
    },
    {
      id: 'pm.lead.cycle',
      gist: 'A good coaching cycle uses small steps with a prediction, because the gap between expected and actual is where the learning sits.',
      title: 'Running coaching cycles well',
      pre: [
        {
          q: 'A learner’s experiment “didn’t work”: the changeover took longer than before. What does a good coach do?',
          options: [
            'Count it as a failed step and set an easier target condition next time',
            'Take over the next experiment to make up for lost time',
            'Move on to another obstacle that looks more promising',
            'Ask what was learned, because an unexpected result is information',
          ],
          answer: 'Ask what was learned, because an unexpected result is information',
          why: 'He expected it to go faster, and that was wrong. That is where the lesson is: what exactly happened? If you take over or choose something easier, he never finds out.',
        },
      ],
      parts: [
        {
          id: 'tools',
          title: 'Storyboard and record',
          teach: [
            'The tools. A storyboard is one board per learner: the challenge, the target condition, the actual condition, the obstacle parking lot and the experiment record. The obstacle parking lot lists known obstacles; the learner picks one, not necessarily the biggest. The experiment record logs each step: date, what you do, what you expect, what happened, what you learned.\n\nThe coach reads the record before speaking. The column “what you expect” is the heart of it: without a prediction there is nothing to learn from.',
          ],
          why: [
            'One board with everything on it lets coach and learner see the same state. The record keeps the expectation next to the outcome. Without a prediction there is nothing to compare with, so nothing to learn from.',
          ],
          simpler: [
            'Think of a chess player who replays the game afterwards and notes what was predicted at every move. Whoever predicted nothing cannot see where the estimate went wrong. A note kept in a fixed place shows whether your estimates are improving.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'size',
          title: 'How big is a step',
          teach: [
            'Step size. Rother uses the idea of the threshold of knowledge: the line beyond which you can no longer see what will happen. Experiments go just past it. Big steps (“redesign the cell”) hide what caused what; small steps (“move the trolley, measure five changeovers”) teach fast.\n\nMany practitioners aim for several experiments a week. If a learner has run one experiment in two weeks, the steps are usually too big, not the learner too slow.',
          ],
          why: [
            'In a big step many things change at once, so you do not know what caused the effect. Small steps quickly give an outcome you can attribute. Few experiments usually mean the step was too big.',
          ],
          simpler: [
            'Think of a sculptor who chips a little off a block. A small tap shows straight away what it does. If the sculptor swings hard, nobody knows which blow caused the crack.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'mistakes',
          title: 'Common coaching mistakes',
          teach: [
            'Common coach mistakes. Giving answers disguised as questions: “Have you thought about moving the rack?” Skipping the reflection on the last step. Letting “improve communication” stand as an obstacle; ask “what exactly would we see?” Accepting “I think so” as an actual condition instead of measured data.\n\nAnd coaching from the office. The coach goes to see what the learner saw, at least some of the time.',
          ],
          why: [
            'An answer in question form looks open but steers the learner to your idea. A vague obstacle cannot be tested, so you ask what you would see. An assumption as the current condition cannot be compared with a measurement.',
          ],
          simpler: [
            'Think of a photographer who mentors a learner. A question like “Wouldn’t you like to zoom in here?” is an order in disguise. Whoever watches from the corridor does not see what the learner sees through the viewfinder.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'second',
          title: 'The second coach',
          teach: [
            'The second coach. In Rother’s later Toyota Kata Practice Guide (2017), a second coach watches the coaching cycle and afterwards coaches the coach, briefly and in private: which question did you skip, where did you give an answer? This is how a plant builds coaches, not just learners.\n\nAs a consultant you often start as coach, then become second coach to the team leader’s manager, then step out. That sequence is your exit plan.',
          ],
          why: [
            'A coach hardly notices their own habits. A second coach sees which question was skipped or where an answer was given, and says so briefly and in private. That way the organisation’s skill grows.',
          ],
          simpler: [
            'Think of an interpreter in training with an experienced interpreter listening in. The experienced interpreter hears which word came out wrong, says so quietly afterwards and lets the trainee put it right.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'starter',
          title: 'Starter kata and critique',
          teach: [
            'Starter kata are fixed practice routines for beginners, such as a set format for the experiment record or for timing a process. Rother advises following them strictly at first and adapting later, like scales on a piano.\n\nCritics note that kata can turn into ritual: boards filled in, cycles held, nothing learned. Watch the records: are the predictions getting better? The PDCA cycle (plan, do, check, act) behind each experiment is a small round of predicting, doing, measuring and adjusting.',
          ],
          why: [
            'A fixed format takes the choice away from the beginner and lets the core be practised. Whoever adapts later understands why it was that way. Without attention to what is learned, the kata becomes a form to fill in.',
          ],
          simpler: [
            'Think of a choir leader who sings the opening bars and has the choir copy them literally. When the melody has settled, the choir may vary. Whoever only copies without hearing what it brings stays in the same place.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 6 at a food plant. Team leader Rik has a storyboard for cutting start-up scrap. His experiment record: week 4, “new start-up checklist”; week 5, “retrain operators on the checklist”. Expected result, both times: “better”. Obstacle parking lot: “communication”, “motivation”. He has had six coaching cycles with his manager, whom you second-coach.',
            ask: 'What would you do next?',
            reveal: 'Three problems: the steps are too big (one a week), there are no predictions (“better” can’t be tested), and the obstacles are vague.\n\nIn your second-coach feedback to the manager, in private: have them ask Rik for a number under “what do you expect”, break the checklist into smaller steps (one item, five start-ups), and ask “what would we see?” to turn “communication” into something observable, such as “the night shift doesn’t know the temperature settings”. Then watch the next cycle for whether the manager asks for the prediction.',
          },
          ask: [
            'r6',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “What do you expect? Write the number down before you try it.”',
      recall: [
        {
          q: 'You are learning to improve a process with small experiments. For each experiment you fill in a line on a form. Which item teaches you the most once the experiment is done?',
          options: [
            'The date, so you see how many experiments you do per week',
            'What you expected beforehand, so you can compare the outcome',
            'Who did it, so you know whom you can ask about it',
            'What the experiment cost, so you know if it was worth the effort',
          ],
          answer: 'What you expected beforehand, so you can compare the outcome',
          why: 'If you expected to save 10 minutes and it was 6, there is something you did not know yet. You go and look into that difference. If you wrote nothing down, you soon think afterwards that you had expected it.',
        },
        {
          q: 'A team leader is learning from a coach to improve through small experiments. In two weeks they ran only one. What is the most likely problem?',
          options: [
            'The team leader is too slow and needs replacing',
            'The target condition is too easy',
            'The steps they take are too big',
            'The coach asks too many questions',
          ],
          answer: 'The steps they take are too big',
          why: 'A big step takes a lot of preparation, so little comes of it. With a small step they know tomorrow whether it works. Then they do a few a week and learn faster.',
        },
        {
          q: 'In a plant you want the coaches to improve too. What does a second coach do for that?',
          hint: 'Think of how a driving instructor gets better at teaching.',
          options: [
            'Watches the coaching cycle and coaches the coach afterwards, in private',
            'Takes over the coaching cycles when the first coach is on holiday',
            'Coaches a second learner on the same process, to compare progress',
            'Reports the learners’ results to the steering committee monthly',
          ],
          answer: 'Watches the coaching cycle and coaches the coach afterwards, in private',
          why: 'A coach often does not notice that they are giving away the solution. Someone who watches does. The two of them discuss that afterwards, because in front of the learner it feels like criticism. That way the coach really learns it too.',
        },
        {
          q: 'You coach a colleague who wants to learn to improve their own workplace. You ask: “Have you thought about moving the rack?” Why is that not a good coaching question?',
          options: [
            'The question is too long for a short conversation',
            'The question is about their feelings, not their work',
            'The question does not say which goal they want to reach',
            'The question really already tells them what to do',
          ],
          answer: 'The question really already tells them what to do',
          why: 'They hear: the rack has to go. Then they move the rack, and do not learn to look for a solution themselves. Better ask: “What is holding you back?” Then they have to look for themselves, and maybe the rack is not the problem.',
        },
        {
          kind: 'match',
          q: 'Someone learning to improve with Toyota Kata keeps track of a few fixed things. Match each part to what it holds.',
          pairs: [
            [
              'Storyboard',
              'One board per learner with the goal, where they are now and the separate sheets',
            ],
            [
              'Obstacle parking lot',
              'The known obstacles, from which the learner picks one',
            ],
            [
              'Experiment record',
              'Date, step, expectation, outcome and what you learned',
            ],
          ],
          why: 'The storyboard keeps everything in one place, the obstacle list offers a choice and the record keeps the prediction next to the outcome.',
        },
        {
          kind: 'order',
          q: 'As a consultant you coached a team leader in daily improvement and want it to continue after you leave. Put in order how you step out gradually.',
          items: [
            'Coach the team leader yourself',
            'Teach the team leader’s manager to coach and watch along',
            'Step out and let the factory run it',
          ],
          why: 'You start by teaching the team leader the habit, then you teach the manager to coach. After that the habit stays without you.',
        },
        {
          kind: 'mc',
          q: 'Someone who records improvement experiments for the first time gets a fixed form for it (a starter kata). What is the main reason to stick to it exactly at first?',
          hint: 'Think about what a beginner cannot yet judge.',
          options: [
            'They learn what the steps do before changing them',
            'Their coach can then compare it with other experiments',
            'Their experiments then fail less often',
            'They then do not forget a step on a busy day',
          ],
          answer: 'They learn what the steps do before changing them',
          why: 'If you skip a step without knowing what it is for, you may miss the most important part. After doing it exactly this way for a while, they know what they can adapt. Forgetting nothing or being able to compare is handy, but it does not teach them the steps. And failed experiments are what they learn from.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A team leader wants to improve their process. On the list of obstacles they write: “more motivation”. You cannot try anything out with that. You coach them. What is the best question?',
          options: [
            '“What would you see if that were better?”',
            '“Can you give people a reward?”',
            '“Which obstacle do you think is biggest?”',
            '“Shall we choose another obstacle?”',
          ],
          answer: '“What would you see if that were better?”',
          close: '“Which obstacle do you think is biggest?”',
          why: 'Now they have to name something you can see, such as “then everyone is ready at seven”. You can try something for that. Asking about the biggest obstacle is best if everything on the list is already that clear. With a reward you give the solution.',
        },
      ],
      situation: {
        scene: 'At a dairy plant, you are second coach to the maintenance manager, who coaches a technician. You notice they skip the reflection questions every time and go straight to “what’s your next step?”',
        ask: 'What do you say to them after the cycle?',
        model: 'In private, short: “Can I give you one observation? You went straight to the next step, three cycles in a row. The reflection, what did you expect and what happened, is where the learning is. Next cycle, try asking just those two and wait. I’ll watch for it.”',
        rubric: [
          'Asks permission and keeps it to one point',
          'Names the observed behaviour and why it matters',
          'Gives one concrete thing to try in the next cycle',
        ],
        pushback: {
          lines: [
            '“We only have fifteen minutes. The reflection takes too long.”',
            '“They know what happened. Why make them say it?”',
          ],
          model: '“True, time is short, so drop something else: the reflection takes two minutes and saves a wrong next step. Saying it aloud is the point: expected versus actual is the learning. Try it twice and we compare.”',
          rubric: [
            'Acknowledges the time pressure',
            'Explains what the reflection is for',
            'Proposes a short trial',
          ],
        },
      },
      sayIt: 'Explain to a team leader in 60 seconds how to fill in an experiment record so that it teaches something.',
      terms: [
        {
          term: 'Storyboard',
          def: 'One board per learner with the challenge, target and actual condition, obstacles and the experiment record.',
        },
        {
          term: 'Obstacle parking lot',
          def: 'The list of known obstacles, from which the learner picks one to work on.',
        },
        {
          term: 'Experiment record',
          def: 'A log of each step: what you do, what you expect, what happened, what you learned.',
        },
        {
          term: 'Threshold of knowledge',
          def: 'The line beyond which you can no longer see what will happen; experiments go just past it (Rother).',
        },
        {
          term: 'Second coach',
          def: 'Someone who watches a coaching cycle and then coaches the coach.',
        },
        {
          term: 'Starter kata',
          def: 'Fixed practice routines for beginners, followed strictly at first and adapted later.',
        },
      ],
    },
    {
      id: 'pm.lead.situational',
      gist: 'Choose your style by the person\'s level for this task: without experience instruct first, then coach with questions.',
      title: 'Coach, direct or delegate',
      pre: [
        {
          q: 'A new operator has never done a changeover. Is coaching with questions the best approach right now?',
          options: [
            'Yes: they remember more from questions than from being told',
            'Yes, as long as you keep the questions small and simple',
            'No: let them watch for a day, and they will pick it up',
            'No: first show it yourself, and say why at each step',
          ],
          answer: 'No: first show it yourself, and say why at each step',
          why: 'They have no answer to a small question yet either, because they have never done this. Just watching shows what you do, but not why, and at a machine that can be dangerous. Once they can do it themselves, questions become useful.',
        },
      ],
      parts: [
        {
          id: 'styles',
          title: 'Four styles',
          model: { id: 'pm.lead.situational.styles', after: 0 },
          teach: [
            'Coaching is not always the right style. Situational Leadership, from Paul Hersey and Ken Blanchard (late 1960s), says your style should fit the person’s development level for this task: how competent and how committed they are.\n\nFour styles: directing (clear instructions, close follow-up), coaching (still directing, but explaining and asking), supporting (helping them decide, less direction) and delegating (handing it over). Blanchard’s later version, SLII, uses levels from “enthusiastic beginner” to “self-reliant achiever”.',
          ],
          why: [
            'Whoever can do little or dares little needs clarity; whoever can do much but doubts needs support. The same style for everyone therefore helps some and hinders others. Skill and motivation change from task to task.',
          ],
          simpler: [
            'Think of a roofer breaking in an apprentice. On the steep roof, where the apprentice is still unsure, the roofer stays close and points out every step. On the flat roof the apprentice copes and the roofer lets go of the work. The style follows what the apprentice can handle on that stretch.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'critique',
          title: 'What holds up, what does not',
          teach: [
            'The point that holds up: one person needs different styles for different tasks. Your best analyst may need directing on their first board presentation.\n\nThe critique: the model is popular in training, but research support is thin. A test of three versions by Thompson and Vecchio (2009) found little support for its core predictions, apart from some benefit of more structure for newer employees. Use it as a prompt to ask “what does this person need for this task?”, not as a rule.',
          ],
          why: [
            'That one person needs something different per task is recognisable and useful. The model’s hard predictions were tested and little came out. That is why you use it as a question and not as a rule.',
          ],
          simpler: [
            'Think of an off-the-rack suit hanging at a standard size in the shop. It gives a direction, but does not always fit your shoulders. Whoever takes the suit as law walks around lopsided in it.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'grow',
          title: 'GROW for loose questions',
          model: { id: 'pm.lead.situational.grow', after: 0 },
          teach: [
            'GROW, popularised by John Whitmore in Coaching for Performance (1992), is a general coaching conversation: Goal (what do you want?), Reality (what is happening now?), Options (what could you do?), Will or way forward (what will you do, and by when?).\n\nGROW fits one-off questions, such as a colleague stuck on a client issue; Toyota Kata fits daily practice on one process. Both rest on the same habit: the other person does the thinking.',
          ],
          why: [
            'Four questions in a fixed order lead the other from wish via current state to choice and plan. The other does the thinking, so the plan is theirs. Options come before the decision, or you choose too early.',
          ],
          simpler: [
            'Think of a satnav. It asks where you want to go, shows where you are now, lays out several routes, and only then do you choose. The route is yours, because you chose it.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'upwards',
          title: 'Coaching up and sideways',
          teach: [
            'Coaching up and sideways. You can coach a senior client with questions, as long as you don’t sound like a teacher: “What would have to be true for the board to say yes?” Ask permission for anything that looks like coaching: “Can I ask a few questions to sharpen it?”\n\nAs team captain you coach peers. You have no authority over them, so it only works if they asked for it or agreed to it. Offer, don’t impose.',
          ],
          why: [
            'A senior or a colleague decides whether to be coached, because you have no authority over them. Asking permission hands that choice back. Offering works, imposing provokes resistance.',
          ],
          simpler: [
            'Think of someone assembling flat-pack furniture. If you ask, “May I think along?”, you get handed the screwdriver. If you take the tool out of their hands, the box closes.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'choose',
          title: 'Choosing in the moment',
          teach: [
            'Choosing in the moment. Safety or a customer at risk: direct, now, and coach later. A new task: direct, with the reasons. Skill there but confidence wobbly: support. Both there: delegate, and agree how they will tell you if something goes wrong.\n\nTypical failures: coaching someone who just needs the answer, which feels like a quiz; delegating too early to look modern. A sharp question: what does this person need from me for this task, today?',
          ],
          why: [
            'In danger time counts, so stop first and learn later. For a new task the knowledge is missing, so instruct first. Whoever has the skill but doubts needs support, and whoever can and wants to may be delegated to.',
          ],
          simpler: [
            'Think of a firefighter who calls out instructions at a fire and asks only afterwards what everyone saw. On a routine job the firefighter lets the team choose. The situation sets the style.',
          ],
          example: {
            kind: 'faded',
            text: 'You captain a team of four junior consultants. This week: Lisa, in her second week, has to prepare her first data request to a client. Tom, experienced, is stuck on a stubborn plant manager. Ayla does strong analyses but freezes when presenting. Joris runs the weekly reports without a single error.',
            ask: 'What would you do next?',
            reveal: 'Lisa: direct, with the reasons: a template and a 15-minute check before she sends it. Tom: coach with GROW: his goal for the next meeting, the reality with the plant manager, his options, his next step; no answers from you. Ayla: support: she has the skill, so rehearse with her and ask what would make her feel ready. Joris: delegate, and agree he flags problems by Thursday.\n\nFour people, four styles, in one week.',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “Do you want the answer, or shall I ask you a few questions?”',
      recall: [
        {
          q: 'According to Situational Leadership you give one person a lot of explanation and leave another more free. An experienced technician gets a task they have never done. What do you look at to choose?',
          options: [
            'How many years of service they have and which position',
            'How long you have known them and how you work together',
            'Whether they can do this task and whether they feel like it',
            'How close the deadline is and what is at stake',
          ],
          answer: 'Whether they can do this task and whether they feel like it',
          why: 'They are experienced, but not in this task. So here they may need as much explanation as a beginner, and none in their usual work. That is why you look again per task, and not at the person as a whole.',
        },
        {
          q: 'Situational Leadership says: adapt your style to how well someone can do a task and how much they want to. In a training someone asks whether that is proven. What is the honest answer?',
          options: [
            'Yes, a lot of good research shows that it is right',
            'Hardly: research found little support for it',
            'For tasks in small teams it is, but not in large companies',
            'For experienced people it is, but not for new people',
          ],
          answer: 'Hardly: research found little support for it',
          why: 'Researchers checked whether people work better when the style fits the way the model says. They hardly saw that. New people did clearly benefit from more explanation. So use the model to think with, not as a fixed rule.',
        },
        {
          q: 'You coach a colleague with the four steps of GROW. In a month he wants to lead his own meeting. Now his boss takes it over every week, always at the planning. Which question do you ask next?',
          options: [
            '“What are all the things you could do to change that?”',
            '“What do you want to have achieved in a month?”',
            '“At what moment does your boss take over from you?”',
            '“What are you going to do in your meeting, and when do you start?”',
          ],
          answer: '“What are all the things you could do to change that?”',
          why: 'You already know his goal (Goal) and how things stand (Reality). Then come the possibilities (Options): let him name three or four. If you ask at once what he is going to do (Will), he often picks the first thing that comes to mind.',
        },
        {
          q: 'An operator is about to restart a machine with the guard open. Which style do you use?',
          options: [
            'Coaching: ask what they think could go wrong',
            'Supporting: help them make the decision',
            'Delegating: they know their own machine',
            'Directing: stop them now, coach later',
          ],
          answer: 'Directing: stop them now, coach later',
          why: 'With the guard open he can get hurt, so now you simply say: stop. Asking questions takes time you don’t have. Once the machine is safe, you discuss together how it happened.',
        },
        {
          kind: 'match',
          q: 'Situational leadership has four ways of guiding someone with a task. Match each style to what you do.',
          pairs: [
            [
              'Directing',
              'Give clear orders and follow up closely',
            ],
            [
              'Coaching',
              'Keep steering, but explain and ask',
            ],
            [
              'Supporting',
              'Help decide and steer less',
            ],
            [
              'Delegating',
              'Hand over the task',
            ],
          ],
          why: 'The styles run from much to little steering by you, matching what the person needs for this task.',
        },
        {
          kind: 'all',
          q: 'You want to help a senior client or a colleague by asking coaching questions. You are not their boss. What fits that? Select all that apply.',
          options: [
            'Asking questions to which you already know the right answer',
            'First asking whether they would like you to help them think it through',
            'Assuming that they will join in, because you lead the project',
            'Offering it and letting it rest if they do not want it',
          ],
          answers: [
            'First asking whether they would like you to help them think it through',
            'Offering it and letting it rest if they do not want it',
          ],
          why: 'They did not ask for it, so it starts with their yes. Then they join in instead of defending themselves. If you already know the answer, your question feels like a test. In that case just say it.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'An experienced planner has done this kind of analysis many times and has all the skill, but feels unsure about the approach and asks you to check every step. Which style is the best?',
          options: [
            'Supporting: think along and leave the decision with the planner',
            'Coaching: explain why first, then ask questions',
            'Directing: explain step by step what to do',
            'Delegating: hand over the approach and hear afterwards how it went',
          ],
          answer: 'Supporting: think along and leave the decision with the planner',
          close: 'Coaching: explain why first, then ask questions',
          why: 'The planner can do the work; only the confidence wavers. Thinking along and leaving the decision with them gives that back. Coaching with explanation is the best style when someone still lacks the skill too; here you would tell them what they already know. Delegating leaves them alone with the doubt.',
        },
      ],
      situation: {
        scene: 'At a grid operator, the client’s project lead, Mirjam, more senior than you, asks you to “just write” the business case, the reasoning for why the project is worth its cost, for her board meeting. She could do it, but she is unsure about the financial part.',
        ask: 'What do you do?',
        model: 'I’d offer support rather than take it over: “I can, but it’ll be stronger in your words, since you’ll defend it. Shall I ask you a few questions on the finance part and draft that section with you? You write the rest, and I review it.” That way it’s her case at the board, and she’s ready for the questions.',
        rubric: [
          'Recognises she has the skill but lacks confidence in one part',
          'Offers support on that part instead of taking over',
          'Asks permission before coaching someone senior',
        ],
        pushback: {
          lines: [
            '“I don’t have time for questions. You’re the consultant, just write it.”',
            '“The board will believe it more if it comes from an outside expert.”',
          ],
          model: '“Fair, time is tight. I’ll draft the finance section tonight, then twenty minutes tomorrow to walk you through it, so you can answer the finance director’s questions yourself. The rest stays yours; the board wants to see your case, with our numbers behind it.”',
          rubric: [
            'Adjusts to her time pressure',
            'Keeps ownership with her',
            'Proposes a concrete, short next step',
          ],
        },
      },
      sayIt: 'Explain to a new team captain in 60 seconds when to coach and when to just give the answer.',
      terms: [
        {
          term: 'Situational Leadership',
          def: 'Hersey and Blanchard’s model: fit your style to the person’s development level for the task.',
        },
        {
          term: 'Development level',
          def: 'How competent and how committed someone is for one specific task.',
        },
        {
          term: 'Directing',
          def: 'Giving clear instructions and following up closely.',
        },
        {
          term: 'Delegating',
          def: 'Handing a task over, with an agreement on how problems get flagged.',
        },
        {
          term: 'GROW',
          def: 'A coaching conversation: Goal, Reality, Options, Will (Whitmore).',
        },
      ],
    },
    {
      id: 'pm.lead.self',
      gist: 'As the youngest you are judged on preparation and calm: know your figures, call nerves excitement, drop the apologies and breathe out longer.',
      title: 'Leading yourself',
      pre: [
        {
          q: 'Just before a big presentation your heart is pounding. In experiments from 2014 people did better with one of these approaches. Which one?',
          options: [
            'Telling yourself to calm down',
            'Skipping preparation so you don’t overthink',
            'Avoiding eye contact with seniors',
            'Telling yourself “I’m excited”',
          ],
          answer: 'Telling yourself “I’m excited”',
          why: 'Nerves and excitement feel the same in the body. In Brooks’s experiments (2014), people who called it excitement did better; a 2025 repeat of the speech study found the feeling, but not the better speeches.',
        },
      ],
      parts: [
        {
          id: 'youngest',
          title: 'The youngest in the room',
          teach: [
            'Being the youngest. First impressions form fast: in one well-known study (Willis and Todorov, 2006), people judged a face as trustworthy or competent after seeing it for a tenth of a second. In a meeting, people size you up early on preparation and calm, not only on age.\n\nWhat works: know your numbers cold, sit at the table rather than along the wall, say something in the first ten minutes, and drop the hedge. Not “Sorry, maybe a stupid question”, but “One question:”.',
          ],
          why: [
            'People form a picture in a flash and look at preparation and calm, not just age. Figures from memory and a seat at the table show you belong. A disclaimer gives away your doubt before anyone asks about it.',
          ],
          simpler: [
            'Think of a traffic warden at a busy junction. Whoever stands calm and clear is obeyed, even if the warden is new. Authority comes from calm and a clear stance, not from age.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'impostor',
          title: 'Feeling like a fraud',
          teach: [
            'Many capable people feel like frauds who will be found out. The psychologists Pauline Clance and Suzanne Imes described this in 1978 as the impostor phenomenon; today most people call it impostor syndrome, though it is not a medical diagnosis. It is common among high achievers and new starters.\n\nThe cure is not to feel confident first. It is to act on evidence: what did I prepare, and what do I know that they don’t?',
          ],
          why: [
            'The feeling says nothing about your ability, and waiting for it to go keeps you silent. Acting on evidence changes the outcome, and the feeling follows later. That way you use what you prepared instead of what you feel.',
          ],
          simpler: [
            'Think of an accountant who doubts their own work just before delivery. The doubt does not go by waiting for a good feeling, but by reading through the ticked-off items.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'nerves',
          title: 'Nerves as energy',
          teach: [
            'Nerves. Your body’s arousal before a big moment feels like excitement; calling it that is reframing. In experiments by Brooks (2014), people who said “I’m excited” did better than people who tried to calm down. When the speech study was repeated (Poynter and Pasqualini, 2025), speakers felt more excited, but raters found them no better.\n\nBreathe out longer than in for a minute or two; it can slow your heart rate. Prepare your first thirty seconds word for word, for when the adrenaline peaks.',
          ],
          why: [
            'Tension and excitement feel much alike in the body, so you can give the energy another name. Calming down fights it, reframing uses it. A long out-breath and a written-out opening give you something to hold on to.',
          ],
          simpler: [
            'Think of a skier at the top of the slope. The heart pounds. Whoever pushes the tension away fights it. Whoever turns it into “I’m excited” uses the energy for the descent.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'say',
          title: 'Just say it',
          teach: [
            'Say it plainly. An assertive statement has three parts: what you see, what you think, what you propose. “The data covers two weeks. I think this is premature. I propose we wait for the full month.”\n\nWhen you don’t know: “I don’t know yet. I’ll come back to you on Thursday.” When a senior pushes back, don’t fold and don’t escalate: “Fair point. What I see in the data is this. How do you see it?” Holding your position once, calmly, is often enough.',
          ],
          why: [
            'What you see, think and propose separates fact from opinion and gives the other something to answer. Saying you do not know and when you will be back protects your credibility. Holding on calmly is not looking for a fight.',
          ],
          simpler: [
            'Think of a judge. The judge states the facts, weighs them and then gives the ruling. That is short and yet not blunt, because each part can be followed. Build your own statement the same way.',
          ],
          ask: [
            'r1',
            'r6',
          ],
        },
        {
          id: 'recover',
          title: 'Recovering after a bad meeting',
          teach: [
            'Recovery after a bad meeting. Within 24 hours, write down the facts, your part, and what you would do differently. Then act: a short message to the person, like “I didn’t explain it well yesterday; here’s the one-pager.”\n\nIf you were wrong, say so quickly; that builds credibility too. Talk it through with someone you trust. One bad meeting rarely defines you; how you follow up often does. The sharp question: what one thing will I do differently next time?',
          ],
          why: [
            'What you write down within a day is still fresh and not warped by brooding. A short message repairs the relationship before the story sets. Admitting a mistake quickly builds credibility, because it shows you care about the facts.',
          ],
          simpler: [
            'Think of a carpenter who sees that a plank sits crooked. The carpenter says so straight away and sets the plank straight. That says more about the craftsmanship than the fact that the plank was crooked.',
          ],
          example: {
            kind: 'worked',
            text: 'You presented first results to the management team of a manufacturer. After two minutes the finance director cut in: “These numbers don’t match ours.” You lost your thread, rushed through the rest and finished early. Now you’re back at your desk, replaying it.\n\nStep 1, facts: the finance director’s number and yours differ, probably a different period or definition. You check: their figure covers the whole plant, yours one line.\n\nStep 2, your part: you didn’t state your source and definitions at the start, and you didn’t pause when they cut in.\n\nStep 3, act today. You e-mail them: “You raised a fair point about the numbers. Ours use the line’s downtime log for March; I’d like fifteen minutes to align them with yours before the next management team meeting.” You ask your manager how it came across, and write down the line for next time: “Good point. Which figure do you have?”',
            split: 'Step 1',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “I don’t know yet. I’ll come back to you on Thursday.”',
      recall: [
        {
          lintOk: 'A common self-shrinking opening of a junior consultant; exactly the kind of hedge the lesson warns about.',
          q: 'Which opening sounds most confident in a meeting with senior people?',
          options: [
            '“Could I maybe just ask something about the numbers?”',
            '“I’m just the consultant, but…”',
            '“I have one question about the numbers:”',
            '“I don’t want to hold you up, but one thing about the numbers:”',
          ],
          answer: '“I have one question about the numbers:”',
          why: 'Apologies and hedges shrink you before you’ve said anything. A polite “could I maybe” or “I don’t want to hold you up” does the same.',
        },
        {
          q: 'A senior manager asks something you don’t know. What is the best answer?',
          options: [
            '“I don’t know for sure, but I think that it is right.”',
            '“I don’t know yet. I’ll come back to you on Thursday.”',
            '“Good question. I will put it on the list for the next meeting.”',
            '“My manager knows that better. I will ask them to call you.”',
          ],
          answer: '“I don’t know yet. I’ll come back to you on Thursday.”',
          why: 'You admit that you don’t know, and they know when they will hear it. If you really come back on Thursday, they trust you more. A guess with a warning sounds honest, but they remember the guess. With a list or your manager they still do not know when something will come.',
        },
        {
          q: 'You have to present in a moment and feel your nerves rising. Which breathing pattern can help calm your heart rate?',
          options: [
            'Short, quick breaths, so you take in more oxygen',
            'Breathing in deeply and then holding your breath',
            'Breathing in longer than out',
            'Breathing out longer than in',
          ],
          answer: 'Breathing out longer than in',
          why: 'A long exhale can engage the body’s calming system, and within a minute or two your heart rate may drop.',
        },
        {
          q: 'A meeting went badly and you keep going over it in your head. You want to learn from it. What do you do first?',
          options: [
            'Write down the facts, your part, and what you’d do differently',
            'Call the other person right away to talk it out',
            'Let it rest and come back to it next week',
            'Send a long e-mail summarising the meeting and repeating your points',
          ],
          answer: 'Write down the facts, your part, and what you’d do differently',
          why: 'Facts calm the replaying in your head and give you a concrete next step, such as a short message. Call right away and the emotion does the talking; after a week the story has already set.',
        },
        {
          kind: 'all',
          q: 'You are the youngest in a meeting with the client’s managers. You want them to take you seriously. What helps? Select all that apply.',
          options: [
            'You learn the main figures by heart',
            'You wait to speak until someone asks you something',
            'You sit at the table, not along the wall',
            'You start with: “Sorry, this may be a stupid question.”',
            'You simply ask: “Who takes this decision?”',
            'You say something in the first ten minutes',
          ],
          answers: [
            'You learn the main figures by heart',
            'You sit at the table, not along the wall',
            'You simply ask: “Who takes this decision?”',
            'You say something in the first ten minutes',
          ],
          why: 'People size you up early, by your preparation and your calm. A seat at the table and a short, direct question show those. If you wait long, your first sentence gets harder and harder. And with “sorry” you say yourself that your question does not count.',
        },
        {
          kind: 'match',
          q: 'A young colleague asks you what impostor syndrome is. Match each part to the sentence that goes with it.',
          pairs: [
            [
              'Impostor syndrome',
              'You feel like a fraud, even though you perform well',
            ],
            [
              'What helps against it',
              'Acting on evidence instead of waiting for confidence',
            ],
            [
              'Who often has it',
              'In high performers and in people just starting out',
            ],
          ],
          why: 'The feeling says nothing about your ability. What helps is acting on evidence, and it is mostly found in people who demand much of themselves.',
        },
        {
          kind: 'order',
          q: 'A colleague hands in their figures late for the third time. You want to say something about it, calmly and clearly, in three sentences. Put them in the right order.',
          items: [
            '“This is the third time the figures have come in late.”',
            '“I think we will miss the steering group this way.”',
            '“Shall we move the hand-in day to Tuesday?”',
          ],
          why: 'They cannot disagree with a fact, so you start with that. Then they understand why you are worried. Your proposal comes last, because they can say yes or no to that. That way it does not end as a reproach.',
        },
      ],
      practice: [
        {
          q: 'A senior says in the meeting that your proposal comes too early. According to your data it can be done now, and you want to win them over. What is the best reaction?',
          options: [
            '“Fair point. This is what the data shows. How do you see that?”',
            '“Fair point. What do you think has to happen first?”',
            '“I see your concern. The data shows it can be done now.”',
            '“Let’s look together after the meeting at whether it is too early.”',
          ],
          answer: '“Fair point. This is what the data shows. How do you see that?”',
          why: 'You acknowledge their point, put your data next to it and ask them to look along. If you ask what has to happen first, you admit that it is too early, and your data says otherwise. If you say it can be done now, it becomes a contest. And if you wait, the group is left with their verdict.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, about to lead a workshop with eight experienced planners, most of them over 45. In the coffee line one says, half joking: “So you’re going to tell us how to plan?”',
        ask: 'What do you say, and how do you open the workshop?',
        model: 'I’d smile and say: “No, you know planning far better than I do. I’m here to help find where the time goes.” In the workshop I’d open with one sharp fact from their own data, then ask: “What do you see in this?” That puts their expertise first and shows I’ve done my homework.',
        rubric: [
          'Responds calmly without apologising or getting defensive',
          'Opens with a concrete fact from their own data',
          'Positions their expertise as central with an open question',
        ],
        pushback: {
          lines: [
            '“No offence, but I was planning grid work when you were in primary school.”',
            '“We’ve had workshops before. Lots of sticky notes, and then nothing changes.”',
          ],
          model: '“None taken; that experience is why you’re in the room. I’m not here to tell you how to plan. I bring the data on where jobs get stuck, you tell me what it means. And at the end we pick one thing, with a name and a date on it.”',
          rubric: [
            'Responds to their experience calmly, not defensively',
            'Makes their own role clear',
            'Proposes a concrete outcome for the workshop',
          ],
        },
      },
      sayIt: 'Explain to a new junior consultant in 60 seconds how you handle being the youngest in the room.',
      terms: [
        {
          term: 'Hedge',
          def: 'A softening phrase like “maybe a stupid question”, which shrinks you before you’ve said anything.',
        },
        {
          term: 'Impostor syndrome',
          def: 'Feeling like a fraud who will be found out despite evidence of competence (Clance and Imes, 1978).',
        },
        {
          term: 'Reframing',
          def: 'Calling nerves excitement, so you experience the same arousal differently.',
        },
        {
          term: 'Assertive statement',
          def: 'What you see, what you think, what you propose, said plainly.',
        },
        {
          term: 'Recovery',
          def: 'Facts, your part, and one action within 24 hours after a meeting that went badly.',
        },
      ],
    },
    {
      id: 'pm.lead.stages',
      gist: 'Teams move from forming through storming and norming to performing; disagreement after the polite start is normal, and a new member needs new agreements.',
      title: 'How teams develop',
      pre: [
        {
          q: 'A new project team was very polite for two weeks. Now people disagree about how to measure downtime. What is probably going on?',
          options: [
            'This is normal: people now dare to say what they really think',
            'The team started too early and has to get acquainted first',
            'The project lead no longer has the meetings under control',
            'The people do not match, and that is showing now',
          ],
          answer: 'This is normal: people now dare to say what they really think',
          why: 'At the start people wait and see. After a few weeks it gets more honest, and then it sometimes clashes. Here it is about the work, so it helps: soon you will all measure downtime in the same way.',
        },
      ],
      parts: [
        {
          id: 'five',
          title: 'Tuckman’s five stages',
          model: { id: 'pm.lead.stages.five', after: 0 },
          teach: [
            'Bruce Tuckman reviewed studies of small groups in 1965 and proposed four stages: forming, storming, norming, performing. In 1977, with Mary Ann Jensen, he added a fifth: adjourning.\n\nForming: polite, unsure, looking to the leader. Storming: disagreement about goals, roles and methods. Norming: the team agrees how it works. Performing: the team gets on with the work, largely on its own. Adjourning: the team ends, and people need a proper close.',
          ],
          why: [
            'A group starts polite and unsure, then clashes over goals and roles and then agrees how it works. Only after that does largely independent work appear. The end needs a closing of its own.',
          ],
          simpler: [
            'Think of a tadpole turning into a frog. It changes shape in stages: with a tail, with legs, on land. A team also changes character, and every form asks something different of the leader.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'doing',
          title: 'What you do per stage',
          teach: [
            'What you do per stage. Forming: make the goal and roles clear, and agree working rules early. Storming: don’t smother it; bring the disagreement into the meeting and keep it about the work. Norming: write down the agreements, such as how actions are tracked. Performing: step back and remove obstacles. Adjourning: mark the end and thank people by name.',
          ],
          why: [
            'Every stage has its own bottleneck: vagueness, disagreement, loose agreements or obstacles. Whoever smothers disagreement lets it carry on underground. That is why you bring it into the meeting and keep it about the work.',
          ],
          simpler: [
            'Think of a theatre director. At the read-through the director explains the play and the roles. If actors clash over the interpretation, the director brings that up instead of smothering it. Later the director steps back.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'critique',
          title: 'The critique of the model',
          teach: [
            'The critique. Tuckman based the model mostly on therapy, training and laboratory groups, not work teams, and said so himself. Teams don’t always pass the stages in order: they skip storming, fall back when a member changes, or storm and perform at once.\n\nConnie Gersick (1988) followed project teams with a deadline and found another pattern: a stable first half, then a burst of change around the midpoint of their time, when the team realised time was running out.',
          ],
          why: [
            'A model from groups in therapy and training says little about work teams with a deadline. Gersick saw a different pattern in project teams, with a shift around the middle. So the order is not a law.',
          ],
          simpler: [
            'Think of a scale model of a bridge in a wind tunnel. It shows a lot, but the real bridge stands in rain, traffic and unusual wind. The model is a good guide, not a map of what will happen.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'vocabulary',
          title: 'Vocabulary, not a plan',
          teach: [
            'So use Tuckman as a vocabulary, not a schedule. “I think we’re storming” is useful in a meeting; “we must be norming by week 4” is not.\n\nFrom Gersick, take the midpoint transition: plan a review at half-time. On a 12-week project, a deliberate check around week 6, “what do we change for the second half?”, uses the moment when the team is ready to change anyway.',
          ],
          why: [
            'Stages as words help name what is going on; a fixed schedule does not suit every team. Gersick found a shift around the midpoint: the team notices time pressing and is open to change. A review uses that.',
          ],
          simpler: [
            'Think of a hiker who passes the marker in the middle of a long trail. There the hiker checks the time and the water left, and adjusts the plan for the rest of the trip. A moment like that in the middle is a natural moment for a team to adjust.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'newcomer',
          title: 'When someone joins',
          teach: [
            'As team captain or project lead, notice when a new member joins: the team often slips back into some forming. Re-explain the goal and the working rules, even if it feels obvious.\n\nTypical failure: treating storming as a disaster and smoothing it over, which pushes it underground. That is called artificial harmony: apparent agreement without real discussion. A sharp question: what is this team arguing about, the work or each other?',
          ],
          why: [
            'A new colleague changes the relationships, so the team searches again for roles and rules. Explaining the goal again puts everyone on the same picture. Smoothing over storming makes the disagreement invisible but not smaller.',
          ],
          simpler: [
            'Think of a rowing crew that gets a new rower on board. The strokes no longer match, so the crew goes back briefly to the rhythm and the commands. That is not failing, but necessary.',
          ],
          example: {
            kind: 'worked',
            text: 'At a plastics processor, you start a six-person team to cut scrap on the moulding line, for 10 weeks.\n\nWeek 1, forming: you set the goal (scrap from 6% to 4%), the roles, and one rule: every action gets an owner and a date. Week 3, storming: quality and production argue whether scrap is a measuring or a process problem. You put both views on the board and agree a test: measure 50 parts both ways.\n\nWeek 5 of the moulding project, the midpoint: a half-time review, as Gersick suggests; the team drops one action and adds a mould check. Week 7, a new planner joins: you re-explain the goal and the rule. Week 10, adjourning: a short retrospective and thanks by name.',
            split: 'Week 5 of the moulding project',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “Week three, and suddenly everyone has an opinion. Good, now we’re getting somewhere.”',
      recall: [
        {
          q: 'A new team was polite at first. Now people openly disagree about the goal and the approach. Tuckman gave each stage of a team a name. Which one belongs to this?',
          options: [
            'Forming: getting to know the others',
            'Norming: making agreements',
            'Storming: saying what bothers you',
            'Adjourning: saying goodbye',
          ],
          answer: 'Storming: saying what bothers you',
          why: 'At the start people hold back. Once they know each other better, they dare to say what they disagree with. That is part of it. Talk it through, because that disagreement leads to the agreements the team can go on with.',
        },
        {
          q: 'Gersick saw that project teams often wake up halfway through their time: they see the end date and then want to do things differently. Your team runs from week 14 to week 38. In which week do you plan a moment to review the approach?',
          options: [
            'Week 19',
            'Week 24',
            'Week 26',
            'Week 33',
          ],
          answer: 'Week 26',
          why: 'From week 14 to week 38 is 24 weeks. Half of that is 12, so 14 + 12 = week 26. In week 19 the end still feels far away and little changes. In week 33 there is too little time left to do things differently.',
          hint: 'Count the team’s own time, from its first week to its deadline.',
        },
        {
          lintOk: 'A believable criticism of a well-known management model; the card says Tuckman built it on a review of research.',
          q: 'In 1965 Bruce Tuckman described how groups develop: first polite, then disagreement, then agreements and then working well together. You want to use this with a project team. What should you watch out for?',
          options: [
            'He looked mainly at therapy and training groups, and little at teams at work',
            'He was a consultant and based his idea on nothing, not even on research',
            'He describes how a team starts, and not how it then works well together',
            'He forgot that a team also stops, and did not add that later on',
          ],
          answer: 'He looked mainly at therapy and training groups, and little at teams at work',
          why: 'A therapy group has no end date and no product. A project team does and can therefore develop differently. Tuckman said himself that his sources do not represent every group. Use the stages as a help for looking, not as a schedule.',
        },
        {
          q: 'A team has worked well together for months. Then a new colleague joins. According to Tuckman a team changes when the group changes. What can you best expect and do?',
          options: [
            'Nothing changes: a good team simply takes in a new colleague',
            'The team falls apart, so you say goodbye and start again',
            'A long quarrel follows, so you first keep the colleague apart',
            'People need to adjust, so you go over the goal and agreements again',
          ],
          answer: 'People need to adjust, so you go over the goal and agreements again',
          why: 'The new colleague does not know the agreements the others take for granted. And the others do not yet know what the new colleague brings. If you go through the goal and agreements together, that soon passes.',
        },
        {
          kind: 'match',
          q: 'According to Tuckman a team goes through a few stages. Match each stage to what happens then.',
          pairs: [
            [
              'Forming',
              'Polite, unsure, looking to the leader',
            ],
            [
              'Norming',
              'The team agrees how it works',
            ],
            [
              'Adjourning',
              'The team ends and people need a proper close',
            ],
          ],
          why: 'Each stage has its own mark, and the end of a team needs a proper close. A hockey season ends with an evening at the clubhouse, a project often with one email. Adjourning asks for a bit more: thank people by name.',
        },
        {
          kind: 'all',
          q: 'In your new team people clash about how the work should be done. That is part of a new team, but you do want to come out better. What do you do as a leader? Select all that apply.',
          options: [
            'Say that you broadly agree with each other and move on',
            'Ask in the meeting what exactly they disagree about',
            'Stop discussing the work for a while until it is calm again',
            'Step in when it is about people instead of about the work',
          ],
          answers: [
            'Ask in the meeting what exactly they disagree about',
            'Step in when it is about people instead of about the work',
          ],
          why: 'If you do not talk about it, it goes on at the coffee machine and you no longer hear it. In the meeting you can choose how the work should be done. If it gets personal, people get hurt and nothing gets decided.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Two managers in a new team clash over who decides what. The project lead wants it to stop. What is the best approach?',
          options: [
            'Discuss the clash openly and keep it about the work',
            'Let them settle the clash in private, outside the meeting',
            'Drop the subject for now so the team stays calm',
            'Ask the sponsor to decide who decides what',
          ],
          answer: 'Discuss the clash openly and keep it about the work',
          close: 'Let them settle the clash in private, outside the meeting',
          why: 'The clash is about who decides what, and that affects the whole team. If you discuss it openly, everyone knows where they stand afterwards. In private is the best way when it is something personal between the two. Dropping the subject lets the clash go on underground.',
        },
      ],
      situation: {
        scene: 'At a metal parts maker, your project team argues loudly about whether the bottleneck is the paint line or the welding cell. The client project lead takes you aside: “This is going badly. Shall we cancel next week’s meeting until things calm down?”',
        ask: 'What do you advise?',
        model: '“I’d keep the meeting. This sounds like storming, and it’s about the work, which is healthy. Let’s use it: both camps bring data, we agree beforehand how we’ll decide, say a week of counting the queue at both stations, and then we decide on that.”',
        rubric: [
          'Recognises healthy storming about the work',
          'Keeps the conflict in the meeting',
          'Proposes an agreed way to settle it with data',
        ],
        pushback: {
          lines: [
            '“Healthy? Two people nearly walked out.”',
            '“My director will hear about this and think the project is a mess.”',
          ],
          model: '“Then let’s set two rules for the meeting: about the data, not the person, and everyone finishes their point. If it turns personal, I’ll talk to them separately. For your director: ‘The team disagrees on the bottleneck; we settle it with data on Friday.’ That sounds like control.”',
          rubric: [
            'Takes their worry seriously and sets ground rules',
            'Plans one-on-ones if it gets personal',
            'Gives them a clear message for their director',
          ],
        },
      },
      sayIt: 'Explain Tuckman’s stages to a client project lead in 60 seconds, including what the model doesn’t claim.',
      terms: [
        {
          term: 'Forming',
          def: 'The polite, unsure start of a team, looking to the leader (Tuckman).',
        },
        {
          term: 'Storming',
          def: 'The stage of disagreement about goals, roles and methods.',
        },
        {
          term: 'Norming',
          def: 'The stage where the team agrees how it works together.',
        },
        {
          term: 'Performing',
          def: 'The stage where the team gets on with the work, largely on its own.',
        },
        {
          term: 'Adjourning',
          def: 'The end of the team, when people need a proper close (Tuckman and Jensen, 1977).',
        },
        {
          term: 'Midpoint transition',
          def: 'The burst of change Gersick found around half-time in project teams with a deadline.',
        },
      ],
    },
    {
      id: 'pm.lead.teams',
      gist: 'Trust makes healthy conflict possible and conflict makes real commitment; people who keep their doubts to themselves will not back the decision.',
      title: 'Team dynamics',
      pre: [
        {
          q: 'In the meetings of a project team everyone always agrees. Yet decisions are not carried out afterwards. What is the most likely cause?',
          options: [
            'People keep their doubts to themselves and then do as they like',
            'People have argued so much that they are too tired for the work',
            'The minutes are bad, so nobody knows any more what was decided',
            'There are so many meetings that there is no time for the actions',
          ],
          answer: 'People keep their doubts to themselves and then do as they like',
          why: 'A group that always agrees hardly exists. People probably do not say their doubts out loud, but do not carry out the decision either. So ask in the meeting: “What could go wrong here?”',
        },
      ],
      parts: [
        {
          id: 'pyramid',
          title: 'Lencioni’s pyramid',
          model: { id: 'pm.lead.teams.pyramid', after: 0 },
          teach: [
            'A widely used model comes from Patrick Lencioni’s The Five Dysfunctions of a Team (2002). Trust makes healthy conflict possible; conflict makes real commitment possible; commitment makes accountability and results possible.\n\nTrust here means saying “I don’t know” or “I got that wrong” without paying for it. Commitment means backing a decision, even one you argued against. Accountability means team members hold each other to what was agreed, instead of leaving that to the boss.',
          ],
          why: [
            'Whoever does not admit a mistake also keeps their own opinion back. Without real discussion nobody stands behind a decision, and whoever does not stand behind it does not hold others to it. Each layer rests on the one below.',
          ],
          simpler: [
            'Think of a staircase. Each step carries the next: without the bottom step you cannot climb. Without trust there is no real discussion, and without discussion no decision everyone stands behind.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'research',
          title: 'Safety and evidence',
          teach: [
            'Amy Edmondson’s related term, from her research on work teams (1999), is psychological safety: the shared belief that it is safe to take that kind of risk in this team. Google’s Project Aristotle, an internal study of its own teams (2015, published as a guide, not peer-reviewed), named it the most important of five team dynamics it found.\n\nExperts point out that Lencioni’s pyramid is a business fable with little hard research behind it; Edmondson’s work has much more. Use Lencioni as a map for the conversation, not as science.',
          ],
          why: [
            'Lencioni’s pyramid is a business fable with little hard research behind it. Edmondson’s work has far more research, and Project Aristotle was internal and not peer-reviewed. That is why you use the model as a map for the conversation.',
          ],
          simpler: [
            'Think of an old-fashioned tourist map. It points you well to the main streets, but whether an alley really exists only shows to whoever walks there. Lencioni is a map for the conversation in that way, not a measurement.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'recognise',
          title: 'Recognise it in your team',
          teach: [
            'Spot it.\n\nLow trust: people check with their boss after the meeting, nobody admits a mistake. No conflict: what Lencioni calls artificial harmony, where meetings feel smooth and the real discussion happens at the coffee machine. No commitment: “we’ll look into it”, actions without owners, decisions reopened next week. Low accountability: only the consultant chases missed actions.',
          ],
          why: [
            'Each layer has visible signs you can see in behaviour. Smooth meetings with the real discussion at the coffee machine point to missing conflict. Actions without an owner show missing commitment.',
          ],
          simpler: [
            'Think of a damp patch on a wall. You cannot see the leak, but the patch shows something is wrong. In a team you see the consequences the same way: missed actions, silent people, decisions that reopen.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'outsider',
          title: 'Making disagreement safe',
          teach: [
            'As an outsider you’re not the boss, but you shape the meeting. Make disagreement safe: “What would go wrong with this?” “Who sees it differently?” Go round the table and let the quietest people speak first.\n\nA premortem helps: “It’s three months from now and this has failed. Why?” Gary Klein, who developed it, cites (2007) a study by Mitchell, Russo and Pennington (1989) in which people who imagined an event had already happened came up with about 30% more reasons. Then use the reasons to adjust the plan.',
          ],
          why: [
            'As an outsider you have no authority, but you shape how the meeting runs. Letting the quiet people start stops them from adapting to the louder voices. A premortem makes criticism safe because it is about an imagined failure.',
          ],
          simpler: [
            'Think of the chair of a club meeting who asks: “Who sees it differently?” and gives the floor to whoever has not spoken yet. That way the room hears the quiet voices too, not just the loud ones.',
          ],
          ask: [
            'r2',
            'r3',
            'r6',
          ],
        },
        {
          id: 'commit',
          title: 'Locking in commitment',
          teach: [
            'Lock in commitment. Close every decision with who, what and by when, and ask: “Can everyone live with this?” Silence isn’t yes, so ask the quiet ones by name. Send the decisions the same day.\n\nKnow your limits. If the real problem is two managers in a quiet war, you won’t fix it in the team meeting. Take what you saw, and its effect on the project, to the sponsor one-on-one. A sharp question for yourself: who talks after the meeting, and to whom?',
          ],
          why: [
            'Silence can be doubt or indifference, so you make the yes visible. Who, what and when said aloud makes it checkable. A message the same day fixes what everyone heard.',
          ],
          simpler: [
            'Think of an auctioneer who calls “sold” and brings the gavel down. Until that moment nothing is fixed. A decision needs a moment like that too: aloud, with a name and a date.',
          ],
          example: {
            kind: 'faded',
            text: 'A project team at a machine builder: maintenance lead, production lead, two operators, a planner and a quality engineer. Meetings are pleasant and actions get agreed, but 60% aren’t done by the next meeting.\n\nThe operators almost never speak. After meetings, the production lead complains to you about maintenance.',
            ask: 'What would you do next?',
            reveal: 'This is artificial harmony and no commitment, with low trust between production and maintenance underneath.\n\nNext meeting: go round the table starting with the operators, and run a premortem on the main action. Close each action with an owner and a date, and ask each person by name if they can live with it.\n\nThen talk to the production lead one-on-one: “You’ve told me this three times now. Are you willing to say it to them, with me in the room?” If it turns out to be a deeper conflict between the two managers, bring it to the sponsor.',
          },
          ask: [
            'r7',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “Everyone nodded on Tuesday. By Thursday, nobody remembered agreeing.”',
      recall: [
        {
          q: 'In a team everyone misses agreements, but nobody says anything about it. Ask how things are and you only hear “fine”. Lencioni draws what a team needs as a pyramid. Where do you start, according to him?',
          options: [
            'Have team members say who did not keep an agreement',
            'Have everyone tell what they need help with',
            'Have the team say yes to the plan out loud',
            'Put the team’s results up on the wall',
          ],
          answer: 'Have everyone tell what they need help with',
          why: 'At the bottom of the pyramid lies trust, and “all fine” shows that it is missing. Once you dare to say that something is not working out for you, you also dare to clash, to say yes or no, and to hold each other to account. Start higher up and everyone nods, but nothing changes.',
        },
        {
          lintOk: 'A believable warning sign that says nothing about commitment; the card names actions without owners and reopened decisions.',
          q: 'Your team seems to agree, but little happens. Which is a sign of missing commitment?',
          options: [
            'Heated discussions in the meeting about the method',
            'People asking critical questions before agreeing to the plan',
            'Actions without owners and decisions reopened next week',
            'A long agenda that often does not get finished',
          ],
          answer: 'Actions without owners and decisions reopened next week',
          why: 'People who really stand behind a decision take on an action and do not start over next week. Heated discussion and critical questions are useful: they put the objection on the table before you choose.',
        },
        {
          q: 'You lead a meeting as an outsider and two people say nothing. You want to hear their opinion in this very meeting. What do you do?',
          options: [
            'Wait until they volunteer, so that nobody feels pushed',
            'Ask their manager to tell them to speak up',
            'Send an anonymous survey after the meeting',
            'Go round the table and let the quietest speak first',
          ],
          answer: 'Go round the table and let the quietest speak first',
          why: 'Once the experienced people have spoken, the rest often just nod. If a quiet colleague goes first, you hear what he thinks himself. Everyone gets a turn, so nobody feels singled out.',
        },
        {
          q: 'Before a big improvement project starts you want to hear what is bothering the team. What does a premortem do?',
          options: [
            'Brings doubts into the open by imagining the plan has already failed',
            'Reviews a project after it has finished to find out what went wrong and why',
            'Checks the budget before the plan is approved',
            'Assigns blame in advance, so nobody can dodge it later',
          ],
          answer: 'Brings doubts into the open by imagining the plan has already failed',
          why: 'If someone says “this will go wrong”, he seems a moaner. If you ask everyone why the project failed, that is exactly the task. So you hear the worries while you can still do something about them.',
        },
        {
          kind: 'match',
          q: 'Patrick Lencioni described what a team needs to work well together. Match each part to what it means.',
          pairs: [
            [
              'Trust',
              'Being able to admit a mistake without anyone using it against you',
            ],
            [
              'Commitment',
              'Standing behind a decision, even if you were against it',
            ],
            [
              'Accountability',
              'Team members hold each other to agreements',
            ],
          ],
          why: 'People who dare to admit a mistake also dare to say they disagree. Once that has been said, they can stand behind the decision. And then it is normal to hold each other to what was agreed.',
        },
        {
          kind: 'all',
          q: 'A colleague is making a teamwork training. He names Patrick Lencioni (a pyramid of team problems), Amy Edmondson (daring to speak up) and Google’s study of its own teams. Which sentences in his training are right? Select all that apply.',
          options: [
            '“Other scientists have checked Google’s study of its own teams”',
            '“Lencioni wrote a story, with little hard research behind it”',
            '“Lencioni made his pyramid after research in real teams”',
            '“Edmondson did research in real teams”',
          ],
          answers: [
            '“Lencioni wrote a story, with little hard research behind it”',
            '“Edmondson did research in real teams”',
          ],
          why: 'Lencioni wrote a made-up story about a management team. That is handy to talk about, but it is no proof. Edmondson studied real work teams. In Project Aristotle Google looked at its own teams and wrote a guide about it, without a check by other scientists.',
        },
        {
          kind: 'order',
          q: 'Your team nods at the plan, but you suspect silent doubts. You do a premortem, an exercise before the project starts. Put the steps in order.',
          items: [
            'Imagine the project has failed months from now',
            'Ask everyone why it failed',
            'Use the reasons to adjust the plan',
          ],
          why: 'The imagined failure comes first, then the causes and then the plan is adjusted. That brings doubts up before it goes wrong.',
        },
        {
          kind: 'all',
          q: 'Your team takes a decision in a meeting. You want everyone to really stand behind it and carry it out. What do you do? Select all that apply.',
          options: [
            'Close a decision with who, what and when',
            'Move on if nobody says anything, because then everyone agrees',
            'Ask the people who were quiet by name whether they can work with this',
            'Send the decisions round the same day',
          ],
          answers: [
            'Close a decision with who, what and when',
            'Ask the people who were quiet by name whether they can work with this',
            'Send the decisions round the same day',
          ],
          why: 'Someone who is quiet may still have doubts, and you would rather hear them now than in three weeks. With a name and a date it is clear who starts. And if it is on paper the same day, nobody remembers a different decision.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A decision is made in a meeting, and the operators say nothing. What is the best way to close?',
          options: [
            'Summarise it with an owner and a date, then ask the operators by name if they can live with it',
            'Summarise the decision with an owner and a date, and ask whether anyone has objections',
            'Take their silence as agreement and move on to the next point on the agenda',
            'Confirm the decision by e-mail afterwards, without reopening it in the meeting',
          ],
          answer: 'Summarise it with an owner and a date, then ask the operators by name if they can live with it',
          close: 'Summarise the decision with an owner and a date, and ask whether anyone has objections',
          why: 'The operators have said nothing, and silence is not a yes. If you ask them by name, you get an answer. A general question about objections is enough in a group where everyone has already joined in; here it will probably stay silent again.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, in a team of planners and work preparers. In meetings, the senior planner speaks first and longest, and the others agree. In the corridor, two preparers tell you the plan won’t work.',
        ask: 'What do you change in the next meeting?',
        model: 'I’d change the order: “Before we decide, I’d like to hear everyone, starting with the preparers, because they’ll build this.” I’d ask: “What would go wrong with this in practice?” And I’d ask the senior planner beforehand to hold their view until the end, framing it as getting the preparers’ buy-in.',
        rubric: [
          'Changes who speaks first instead of just asking for input',
          'Uses a question that makes doubts safe to voice',
          'Prepares the dominant person beforehand rather than confronting them in the meeting',
        ],
        pushback: {
          lines: [
            '“Why do I suddenly have to wait my turn? I’ve planned this region for twenty years.”',
            '“If they had a problem with the plan, they could have said so. Nobody stopped them.”',
          ],
          model: '“Your twenty years are exactly why I want your view, and you’ll have it. I want to hear everyone first, because some people only speak when there’s room. You close the round; that’s where your experience weighs most. Can we try it for two meetings?”',
          rubric: [
            'Acknowledges their experience and position',
            'Holds to giving the others room first',
            'Proposes a short, concrete trial with a role for them',
          ],
        },
      },
      sayIt: 'Explain to a client project lead in 60 seconds why a team that never disagrees is a warning sign.',
      terms: [
        {
          term: 'Commitment',
          def: 'Really standing by a choice or promise and acting on it, even a decision you argued against.',
        },
        {
          term: 'Accountability',
          def: 'Team members holding each other to what was agreed, instead of leaving it to the boss.',
        },
        {
          term: 'Psychological safety',
          def: 'The shared belief that people can admit mistakes and disagree without being punished for it (Edmondson).',
        },
        {
          term: 'Artificial harmony',
          def: 'A team that avoids open disagreement, so conflict moves to the corridor (Lencioni).',
        },
        {
          term: 'Premortem',
          def: 'Imagining the plan has failed and asking why, before you start (Klein).',
        },
      ],
    },
    {
      id: 'pm.lead.safety',
      gist: 'Psychological safety is trust that you can voice a question, mistake or concern; learning needs high safety and high standards together.',
      title: 'Building psychological safety',
      pre: [
        {
          q: 'A team has to meet high targets each week. Nobody admits mistakes, and you hear about problems once they are big. Edmondson names four kinds of teams. Which kind is this?',
          options: [
            'The learning zone: a lot is asked and people dare to talk',
            'The comfort zone: little is asked and people dare to talk',
            'The anxiety zone: a lot is asked and people do not dare to talk',
            'The apathy zone: little is asked and people do not dare to talk',
          ],
          answer: 'The anxiety zone: a lot is asked and people do not dare to talk',
          why: 'The targets are high, so a lot is asked. Mistakes stay hidden, so people do not dare to talk. You do not have to lower the targets: make sure that someone who reports a mistake gets a thank you and no punishment.',
        },
      ],
      parts: [
        {
          id: 'zones',
          title: 'Safety and standards',
          model: { id: 'pm.lead.safety.zones', after: 0 },
          teach: [
            'Psychological safety, as Amy Edmondson uses it, is not being nice. It is the belief that you can speak up with a question, a mistake or a concern without being punished or humiliated. In The Fearless Organization (2018) she pairs it with standards: how demanding the goals are.\n\nLow safety, low standards: the apathy zone. High safety, low standards: the comfort zone. Low safety, high standards: the anxiety zone. Both high: the learning zone, where people stretch and say what they see.',
          ],
          why: [
            'Safety decides whether people speak, standards decide whether there is something to say. Safety alone gives comfort without growth, high standards alone give fear. Only both together let people seek their limits.',
          ],
          simpler: [
            'Think of a trapeze artist with a safety net. With the net the artist dares a bold jump and sometimes a fall. With a net but only a small jump the artist learns nothing. Without a net the artist stays on the platform.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'toolkit',
          title: 'The leaders’ toolkit',
          teach: [
            'Edmondson’s toolkit for leaders has three parts. Set the stage: frame the work as a learning problem with real uncertainty, so input is needed (“we haven’t done this on this line before”). Invite participation: admit your own fallibility (“I may be missing something”) and ask real questions. Respond productively: thank people for raising things, treat failure as information, and act on clear rule-breaking.',
          ],
          why: [
            'Whoever frames the work as a learning problem shows that input is needed, not bold. Admitting your own mistake shows that speaking is safe. Thanking and visibly fixing makes reporting worth the effort.',
          ],
          simpler: [
            'Think of a talk-show host. The host sets the topic, invites the guests and responds to what they say without cutting anyone off. That way guests also dare to say what they really think.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'response',
          title: 'The response counts',
          teach: [
            'The response is where it is won or lost. The first time an operator raises a problem and gets a sigh, the team learns to stay quiet. A useful phrase: “Thanks for raising it. What do you see?”\n\nIt isn’t “anything goes”. Edmondson separates a blameworthy act, such as knowingly skipping a safety step, from honest mistakes and failed experiments. Being clear about that line makes people safer, because they know where it is.',
          ],
          why: [
            'People learn from the first reaction whether reporting pays off. A sigh teaches the team to stay silent, a word of thanks the opposite. A clear line for blameworthy behaviour makes honest mistakes safer.',
          ],
          simpler: [
            'Think of a suggestion box on the department. If the answer to submitted ideas is a sigh, everyone stops submitting. If a thank-you and a visible change follow, the box stays full.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'measure',
          title: 'Measuring and reversing',
          teach: [
            'Measuring it. Edmondson’s 1999 survey used seven statements, such as “If you make a mistake on this team, it is often held against you”. Some are negatively worded, so you reverse them before averaging: on a 1–7 scale, a 6 becomes a 2. Low scores show where to look, not whom to blame.\n\nLater research, including a meta-analysis by Frazier and colleagues (2017), links it to learning behaviour and performance, though effect sizes vary.',
          ],
          why: [
            'For some statements a high score means something bad, so you reverse them before averaging. Otherwise good and bad cancel each other out. Low scores point to a place, not to someone to blame.',
          ],
          simpler: [
            'Think of a row of taps of which some turn the wrong way. Whoever adds up the positions without correcting reads the wrong average. Correct the reversed taps before you add up.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'start',
          title: 'Start with yourself',
          teach: [
            'As an outsider you can’t fix a culture, but you shape your own meetings: say “I got that wrong” first. As team captain you can do more: how you react to the first bad news sets the tone for months.\n\nTypical failure: announcing “this is a safe space”, which nobody believes until they see how you respond. Speaking up to seniors takes extra tact: keep it about the shared goal. A sharp question: when did someone last tell me something unwelcome, and what did I do?',
          ],
          why: [
            'The team watches how you react, not what you announce. Admitting a mistake yourself shows what is safe. The reaction to the first bad news sets the tone, because the team infers from it what speaking costs.',
          ],
          simpler: [
            'Think of a beekeeper calmly opening the hive. The bees follow the beekeeper’s calm. A startled reaction makes the whole colony restless, so the beekeeper’s tone sets the tone of the hive.',
          ],
          example: {
            kind: 'faded',
            text: 'At a food plant, you coach the team leader of the packing hall. Near-misses, incidents that almost caused harm, are rarely reported: three this year, while the safety officer estimates dozens. Last month an operator reported one, and the team leader said in front of the shift: “How could you not see that?”',
            ask: 'What would you do next?',
            reveal: 'This is the anxiety zone: high standards, low safety, and the response killed reporting. Coach the team leader privately. Set the stage: “we need the near-misses to prevent the real accident.” Invite: at each start-of-shift meeting they ask “what nearly went wrong yesterday?” and share one of their own. Respond: thank every report and fix one visibly.\n\nDraw the line clearly: skipping lockout, the procedure that locks a machine’s energy off before work, is blameworthy; reporting a near-miss never is. Track reports per week as the signal.',
          },
          ask: [
            'r6',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “Nobody reports anything here. Either we’re perfect, or people are scared.”',
      recall: [
        {
          q: 'Edmondson’s questionnaire measures whether people dare to speak up: a higher score means a safer team. From 1 (disagree) to 7 (agree), an operator gives three negative statements, such as “mistakes are held against you here”, a 3, 5 and 2. What is their average score?',
          options: [
            '3.33',
            '3.67',
            '4.67',
            '5.33',
          ],
          answer: '4.67',
          why: 'On a negative statement a high number means unsafe. So you turn it around: a 7 becomes a 1, which means 8 minus the number. That gives 5, 3 and 6. Together 14, divided by 3 is about 4.67. If you forget to turn them around, you get 3.33.',
          hint: 'Check what a high score on these statements means before you add them up.',
        },
        {
          lintOk: 'A reply people really give; it closes the subject instead of thanking and asking, which the card teaches.',
          q: 'Someone raises a problem in your meeting. Which response best builds psychological safety?',
          options: [
            '“Do you have a solution for this problem as well?”',
            '“Thanks for raising it. What do you see happening?”',
            '“Let’s take this offline after the meeting.”',
            '“Right, that is on the list for this month already.”',
          ],
          answer: '“Thanks for raising it. What do you see happening?”',
          why: 'He notices that it was good to speak up, and the others see that too. If you ask for a solution, someone without one keeps quiet next time. “That is on the list already” makes the report pointless.',
        },
        {
          q: 'A team has a pleasant atmosphere, but nobody is really stretched. What is most likely to happen?',
          options: [
            'Meetings are pleasant, but there is little learning or improvement',
            'People hide mistakes because they fear being punished',
            'People speak up, but the targets are too tough to reach',
            'People do the bare minimum and nobody speaks up',
          ],
          answer: 'Meetings are pleasant, but there is little learning or improvement',
          why: 'People feel safe, so they do dare to say something. But nobody asks for better, so there is no reason to. Edmondson calls that the comfort zone. Raise the bar and keep the atmosphere; then they start to learn.',
        },
        {
          q: 'A manager wants people to dare to report mistakes. He thinks he can then no longer hold anyone to account. According to researcher Amy Edmondson he sometimes can. Which of these four may he hold to account?',
          options: [
            'The mechanic who fitted a wrong part and reported it',
            'The planner who tried a new approach, which failed',
            'The new operator who missed a step nobody taught him',
            'The operator who skipped a safety step to be on time',
          ],
          answer: 'The operator who skipped a safety step to be on time',
          why: 'He knew the rule and skipped it on purpose, and that is how someone gets hurt. An honest mistake, a failed trial or a step you never learned is information: there you ask further. If that line is clear, people dare to name their mistakes.',
        },
        {
          kind: 'match',
          q: 'Edmondson looks at two things in a team: do people dare to say what they think, and is a lot asked of them? Which zone is each team in?',
          pairs: [
            [
              'A warehouse without targets: anyone with an idea keeps it to themselves',
              'Apathy zone',
            ],
            [
              'A sales team with a tough target: whoever is behind says so only when it is too late',
              'Anxiety zone',
            ],
            [
              'A kitchen with strict standards: the youngest cook says a dish is not right',
              'Learning zone',
            ],
          ],
          why: 'In the warehouse nobody dares to say anything and little is asked. In the sales team the bar is high, but people hide their problems out of fear. In the kitchen the bar is high too, and even the youngest dares to talk. There the team learns from what goes wrong.',
        },
        {
          kind: 'order',
          q: 'Your team talks little about what goes wrong. According to Edmondson a leader does three things to change that: before, during and after the moment someone speaks up. Put them in order.',
          items: [
            'Explain why you need to hear it when something goes wrong',
            'Ask people what they see and what they think',
            'Thank them and do something with what they tell you',
          ],
          why: 'People first have to know that you need bad news. Then a real question helps them to start. And how you respond decides whether they do it again: if you get angry, this was the last time.',
        },
        {
          kind: 'all',
          q: 'You want people in a team to dare to say what goes wrong, but you are not their boss. You are for example a consultant or captain. What can you do? Select all that apply.',
          options: [
            'Be the first to say you got something wrong',
            'Announce that this is a safe space',
            'Receive the first bad news calmly and gratefully',
            'Repair the culture of the whole organisation',
          ],
          answers: [
            'Be the first to say you got something wrong',
            'Receive the first bad news calmly and gratefully',
          ],
          why: 'Your own behaviour and your reaction to bad news are what you control. An announcement is only believed when the reaction matches.',
        },
      ],
      practice: [
        {
          q: 'A new employee reports one of their own mistakes in the meeting. What is the best reaction from the team leader?',
          options: [
            '“Good that you say so. How could it happen, do you think?”',
            '“No problem, it is not that bad. Let us move on.”',
            '“Good that you say so. Pay more attention next time.”',
            '“Thanks. We will discuss that together later, not here.”',
          ],
          answer: '“Good that you say so. How could it happen, do you think?”',
          why: 'Thanking and asking on yields information: perhaps the form was unclear. “It is not that bad” sounds kind, but nobody learns anything. “Pay more attention” puts it on the person, and taking them aside sounds like punishment to the rest.',
        },
      ],
      situation: {
        scene: 'You are captain of a team of four consultants. In the weekly team meeting, nobody mentions a problem with a client until it has become a crisis. Last week a junior hid for two weeks that a data delivery had slipped.',
        ask: 'What do you change?',
        model: 'I’d start with myself: open the next meeting with something I got wrong that week. Then a fixed round: “What’s at risk on your client, even if it’s small?” When the junior’s slip comes up, I respond with “Thanks, what do you need?”, not a lecture. Privately, I’d ask them what made it hard to say earlier.',
        rubric: [
          'Shows their own fallibility first',
          'Builds in a fixed moment to raise risks',
          'Responds productively and asks privately what got in the way',
        ],
        pushback: {
          lines: [
            '“If we start every meeting with mistakes, we’ll look like amateurs.”',
            '“They should just have told us. That’s professional behaviour.”',
          ],
          model: '“It stays inside the team; clients see the result: fewer surprises. And yes, they should have told us, and I’ll tell them that. But if speaking up felt risky, it will happen again with someone else. Let’s try the risk round for a month and see what comes up.”',
          rubric: [
            'Separates the internal meeting from how clients see the team',
            'Holds the junior accountable while addressing the climate',
            'Proposes a trial with an end date',
          ],
        },
      },
      sayIt: 'Explain to a team leader in 60 seconds how to make it safe to report problems without lowering standards.',
      terms: [
        {
          term: 'Apathy zone',
          def: 'Low safety and low standards: people neither speak up nor stretch (Edmondson).',
        },
        {
          term: 'Comfort zone',
          def: 'High safety and low standards: pleasant, but nobody is stretched.',
        },
        {
          term: 'Anxiety zone',
          def: 'High standards and low safety: people work hard but hide problems.',
        },
        {
          term: 'Learning zone',
          def: 'High safety and high standards: people stretch and say what they see.',
        },
        {
          term: 'Fallibility',
          def: 'Being able to be wrong; a leader who admits it invites others to speak up.',
        },
        {
          term: 'Blameworthy act',
          def: 'Knowingly breaking a clear rule, such as skipping a safety step; unlike an honest mistake.',
        },
      ],
    },
  ],
};
