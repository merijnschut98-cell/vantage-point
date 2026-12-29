// world.power (EN), topic order: World order and conflict. Four levels as micro lessons. Draft; sources in README-order.md.
export default {
  lessons: [
    {
      id: 'world.power.un',
      gist: 'The UN is the table where almost all states sit, NATO is a group that defends each other, and neither is a world government.',
      title: 'UN and NATO: what they are for',
      noModel: 'Two organisations side by side is a table; the model cards of this topic start with the veto (lesson 2).',
      pre: [
        {
          q: 'Take a guess: the United Nations (UN) has six main bodies. Five of them are in New York. Where is the sixth?',
          hint: 'It is the body that gives legal rulings.',
          options: ['In the Swiss city of Geneva', 'In the Austrian city of Vienna', 'In the Dutch city of The Hague', 'In the Belgian city of Brussels'],
          answer: 'In the Dutch city of The Hague',
          why: 'The International Court of Justice, the UN’s judicial body, sits in the Peace Palace in The Hague. It is the only main body outside New York.',
        },
      ],
      parts: [
        {
          id: 'un',
          title: 'Almost every country',
          teach: [
            'The United Nations (UN) was founded in 1945 by 51 states. It now has 193 members (as of December 2026): almost every country in the world.\n\nThe first purpose in its founding treaty, the Charter, is to keep international peace and security. It also names working together on economic and social problems and encouraging respect for human rights.',
          ],
          why: ['If you know what an organisation was set up for, you will not ask it for something it was never built to do.'],
          simpler: ['Picture the UN as a meeting room where almost every country has a chair, and the first item on the list is: try to prevent war.'],
          ask: ['r0'],
        },
        {
          id: 'organs',
          title: 'Three bodies and a court',
          teach: [
            'The UN has six main bodies. You often hear about three. In the General Assembly sit all members, each with one vote. The Security Council, with fifteen members, deals with peace and war. The next lesson is about it. The Secretariat does the daily work, under the Secretary-General.',
            'The fourth one to remember is the International Court of Justice, in the Peace Palace in The Hague. It decides legal disputes that states bring to it and gives advice to UN bodies.\n\nPeople suspected of war crimes are not tried there. That is the job of another court, the International Criminal Court, also in The Hague.',
          ],
          why: ['The bodies differ in what they may do. Someone who says “the UN must act” often means one of these, and they cannot all do the same.', 'Two courts in one city are easy to mix up. One deals with states, the other with people.'],
          simpler: ['Compare it with a club: a general meeting, a small board that decides fast, an office that does the work and a disputes committee.', 'Two countries quarrelling over a border go to the Court of Justice. A person suspected of war crimes ends up at the Criminal Court.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'nato',
          title: 'An alliance',
          teach: [
            'NATO is a defence alliance. Twelve countries set it up on 4 April 1949, the Netherlands among them. It now has 32 members (as of December 2026). Sweden was the latest to join, on 7 March 2024.\n\nThe core, according to NATO itself: an armed attack on one member is treated as an attack on all members.',
          ],
          why: ['An alliance works through what members promise each other. A country that is not a member does not fall under that promise.'],
          simpler: ['It is like a group of neighbours who agree: if one of us is burgled, the others come to help.'],
          ask: ['r3'],
        },
        {
          id: 'differ',
          title: 'Who sits where',
          teach: [
            'Keep three things apart. At the UN table sits almost every state: they talk there and make agreements. NATO is a smaller group that has promised to defend each other. The EU makes laws for its member states, as you saw in the lessons on the EU.\n\nThe members differ. Norway is in NATO, not in the EU. Ireland is in the EU, not in NATO. The Netherlands is in all three.',
          ],
          why: ['In conversation “Europe”, “the West”, “the UN” and “NATO” get mixed up. If you know the members, you know who can really decide something.'],
          simpler: ['Picture three group chats with partly the same people. A plan made in one chat does not bind the others.'],
          ask: ['r4', 'c0'],
        },
        {
          id: 'limits',
          title: 'What they are not',
          teach: [
            'The UN is not a world government. It is built on equal, sovereign states and in principle does not step into their domestic affairs.\n\nIt has no army of its own. Blue Helmets, the UN’s peacekeepers, come from the armies of member states. They only go once the Security Council has decided on it.',
          ],
          why: ['“Why does the UN do nothing?” often means: which member states want to act, and have they decided to?'],
          simpler: ['The UN is more like a club than a government: without money, people and cooperation from its members it can do very little.'],
          example: {
            kind: 'worked',
            text: 'At dinner your housemate says: “Let the UN send an army in.”\n\nStep 1: does the UN have its own army? No.\nStep 2: whose soldiers would they be? Those of member states willing to lend them.\nStep 3: who has to agree? The Security Council, with a decision.\n\nYou say: “Then the Council has to decide that, and countries have to provide soldiers.”',
          },
          ask: ['r5', 'c1', 'c2'],
        },
      ],
      said: 'What you hear: “Why does the UN do nothing?” Ask: what would member states have to do, and have they decided to?',
      recall: [
        {
          q: 'At a birthday party someone says the United Nations is mainly an aid organisation. What does the UN’s founding treaty name as its first purpose?',
          hint: 'Think of the year the UN was set up.',
          options: ['Helping poorer countries with money and food', 'Keeping international peace and security', 'Making trade between the member states freer', 'Bringing its own human rights law into member states'],
          answer: 'Keeping international peace and security',
          why: 'The Charter names peace and security first. Working together on social problems and encouraging human rights are in it too, but further down the list. A law that the UN itself brings into member states is not.',
        },
        {
          q: 'In the UN General Assembly, a country of more than a billion people and an island state of a hundred thousand people vote on the same proposal. How heavily does each vote count?',
          hint: 'The UN counts in states.',
          options: ['By population, so the large country’s vote weighs more', 'By payment, so the biggest payer’s vote weighs more', 'Equally, but the island may only give advice', 'Equally, because each member has one vote there'],
          answer: 'Equally, because each member has one vote there',
          why: 'In the General Assembly each member has one vote. Population and payments do not count there. That does not mean every country has the same influence outside the room.',
        },
        {
          q: 'A tourist at the Peace Palace in The Hague asks whose cases the International Court of Justice, which sits there, hears. What do you say?',
          hint: 'Who can bring a dispute before this court?',
          options: ['Cases of states that bring a dispute before it', 'Cases of citizens who want to sue their government', 'Cases against people suspected of war crimes', 'Cases of companies from different countries in a quarrel'],
          answer: 'Cases of states that bring a dispute before it',
          why: 'The International Court of Justice decides disputes between states and advises UN bodies. People suspected of war crimes belong to the International Criminal Court, another court in The Hague.',
        },
        {
          q: 'A housemate thinks NATO is part of the United Nations. What is NATO?',
          hint: 'What have its members promised each other?',
          options: ['The UN’s army, which keeps the peace in conflicts', 'The part of the European Union that deals with defence', 'A separate alliance of countries to defend each other', 'A standing working group of the Security Council on Europe'],
          answer: 'A separate alliance of countries to defend each other',
          why: 'NATO is its own organisation with 32 members (as of December 2026), apart from the UN and the EU. Its members promise to defend each other. Non-European countries such as Canada are members too.',
        },
        {
          q: 'A colleague says that a country in the European Union (EU) is automatically in NATO too. Which example shows that this is not so?',
          hint: 'Check for each country whether it is in the EU, and then whether it is in NATO.',
          options: ['The Netherlands, which is in the EU and also in NATO', 'Norway, which is in NATO and not in the EU', 'France, which is in the EU and also in NATO', 'Ireland, which is in the EU and not in NATO'],
          answer: 'Ireland, which is in the EU and not in NATO',
          why: 'Ireland is in the EU and not in NATO. Norway is the reverse case: it shows that a NATO member need not be in the EU, but it does not disprove what your colleague said.',
        },
        {
          q: 'At the table someone says: “Let the UN send an army in.” Suppose the Security Council decides to do that. Where do the soldiers come from?',
          hint: 'Does the UN employ its own fighting force?',
          options: ['From a UN army that stands ready near New York', 'From the armies of member states that lend soldiers', 'From NATO, which acts as the army of the UN', 'From the fifteen countries that sit on the Security Council'],
          answer: 'From the armies of member states that lend soldiers',
          why: 'The UN has no army of its own. Blue Helmets come from the armies of member states. Those states do not have to sit on the Security Council.',
        },
      ],
      practice: [
        {
          q: 'You explain to an intern which organisation is what. Match each name with the right description.',
          kind: 'match',
          hint: 'Start with the two that cover only part of the world.',
          pairs: [
            ['United Nations', 'Almost every state, with peace as first purpose'],
            ['NATO', 'Members who promise to defend each other'],
            ['European Union', 'Member states with shared laws'],
            ['International Court of Justice', 'Decides disputes between states'],
          ],
          why: 'The UN is broad, NATO is about defence, the EU makes laws for its members and the Court rules on disputes between states.',
        },
        {
          q: 'Your friend wants to know what the United Nations (UN) is and is not. Which sentences are right? Choose all the right answers.',
          kind: 'all',
          hint: 'Go through the members, the votes, the court and the army.',
          options: ['Almost every country in the world is a member', 'In the General Assembly each member has a vote', 'The International Court of Justice is in The Hague', 'The UN keeps its own army at the ready', 'The UN stands above its member states as a government'],
          answers: ['Almost every country in the world is a member', 'In the General Assembly each member has a vote', 'The International Court of Justice is in The Hague'],
          why: 'The UN is broad and the Court is in The Hague. It has no army of its own, and it is not a government above the states.',
        },
        {
          q: 'The invented country Southland is in the UN but not in NATO. It is attacked with weapons. A colleague says: “NATO has to help now.” What is right?',
          hint: 'To whom did the NATO countries make their promise?',
          options: ['The promise covers Southland too, as it is a UN member', 'The promise does not cover Southland, as it is not a member', 'The promise applies once the General Assembly asks for it', 'The promise covers Southland’s neighbours in the EU'],
          answer: 'The promise does not cover Southland, as it is not a member',
          why: 'NATO’s promise is between its members. Other countries may help if they choose, but that NATO promise does not oblige them towards Southland.',
        },
      ],
      situation: {
        scene: 'Over dinner your housemate says: “The UN is doing nothing again. Let them send an army in.”',
        ask: 'What do you answer, in three sentences?',
        model: 'The UN has no army of its own: soldiers come from member states. The Security Council has to decide first, and countries have to be willing to send them. So the real question is who wants to.',
        rubric: ['Says the UN has no army of its own', 'Says the Security Council has to decide', 'Puts the question to the member states, without taking sides'],
      },
      sayIt: 'Whose soldiers would those be, and who has to agree?',
      terms: [
        { term: 'United Nations', def: 'The organisation of almost all states, set up in 1945.' },
        { term: 'Charter', def: 'The founding treaty of the UN, with its purposes and rules.' },
        { term: 'General Assembly', def: 'The UN body in which each member has one vote.' },
        { term: 'Alliance', def: 'Countries that promise to back each other, for instance if one is attacked.' },
        { term: 'Member state', def: 'A country that belongs to an organisation.' },
      ],
    },
  ],
};
