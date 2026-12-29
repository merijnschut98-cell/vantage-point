// world.power (EN), topic conflict: War then and now. Four levels as micro lessons. Draft; sources in README-conflict.md.
export default {
  lessons: [
    {
      id: 'world.power.wartypes',
      gist: 'Conflict, war, ceasefire and peace are four different things, and it matters who picks the word.',
      title: 'What we call a war',
      pre: [
        {
          q: 'Take a guess: researchers in Uppsala count the armed conflicts involving a state every year. How many did they count for the whole of 2025?',
          hint: 'They also count smaller fighting, not only large wars.',
          options: ['About 15', 'About 35', 'About 65', 'About 150'],
          answer: 'About 65',
          why: 'They counted 65, the highest number since their count begins in 1946. That includes conflicts far smaller than what you would hear the news call a war.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Conflict or war',
          teach: [
            'Researchers at Uppsala University, in a programme called UCDP, count an armed conflict when at least 25 people die in fighting in one year. From 1,000 they call it a war. The fight has to be about government or territory.\n\nThe news uses the words more loosely. When you hear “the most wars in years”, everything depends on where that line sits.',
          ],
          why: ['Without a fixed line nobody can compare years. One counter would include every skirmish and another only the big wars.'],
          simpler: ['It is like stoppages on a line: a firm agrees how long a halt must last to count. Move that limit and the same plant gets a different yearly figure.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'kinds',
          title: 'Three kinds',
          teach: [
            'You will hear about three kinds most often.\n\nBetween states: one country’s army against another’s. Inside a state: the government against an armed group, often called a civil war. Inside a state with foreign troops: another government sends soldiers to help one side.\n\nSince the 1960s, inside a state has been the most common kind. A fourth kind, colonial war, belongs to history.',
          ],
          why: ['The kind decides who has to be at the table. In a civil war with foreign troops, the two local sides do not simply stop without the helpers.'],
          simpler: ['Think of a quarrel between neighbours, a quarrel inside one household, and a household where an uncle from outside joins the fight. Each needs a different talk.'],
          ask: ['r1'],
        },
        {
          id: 'count',
          title: 'What the count says',
          teach: [
            'For 2025 UCDP counted 65 armed conflicts with a state on at least one side, in 35 countries. That is the highest number since 1946, where the count begins. 13 of them were wars, the most since 1992. 8 were between states, also a record since 1946.\n\nSo there are more conflicts than countries: some countries have several at once.',
          ],
          why: ['One country can be fighting several groups at once over different things. The count treats those as separate conflicts.'],
          simpler: ['Say you count complaints per customer and some customers have three at once. The number of complaints does not tell you how many customers are unhappy.'],
          ask: ['r2'],
        },
        {
          id: 'stop',
          title: 'When the shooting stops',
          teach: [
            'Three words that are not the same. A ceasefire (truce) halts the fighting: the war is not over. An armistice, many lawyers say, ends the war but does not restore peace. A peace agreement also restores normal relations.\n\nIn practice the words get mixed. So read what was agreed. Korea has had an armistice since 1953 instead of a peace treaty (see the history lesson on the blocs).',
          ],
          why: ['After a ceasefire the fighting can start again with nothing changed about its cause. That is why the word says so little about the ending.'],
          simpler: ['Pausing, stopping and making up are three different things in a quarrel too. Going quiet does not mean it has been talked through.'],
          ask: ['r3', 'r4', 'c2'],
          example: {
            kind: 'worked',
            text: 'The news says: “After the military operation there is a ceasefire in the conflict.”\n\n“Military operation”: a name a party picks itself.\n“Conflict”: there is fighting; the word does not say how bad.\n“Ceasefire”: the shooting has stopped.\n\nWhether the war is over, it does not say. That you ask.',
          },
        },
        {
          id: 'rules',
          title: 'Two rules',
          teach: [
            'Two rules turn up in a lot of news.\n\nThe United Nations Charter forbids states to use force against each other. There are two exceptions: defending yourself against an armed attack, and a mandate from the Security Council.\n\nThe Geneva Conventions of 1949 protect those who do not fight, or can no longer fight: civilians, aid workers, the wounded and prisoners of war.',
          ],
          why: ['The first rule is about whether you may start, the second about how you fight. A state can break one and not the other.'],
          simpler: ['A sport has a rule on who may take part and a rule on how you play. Even someone who is rightly on the field may not do everything.'],
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What you hear: “There is a ceasefire now, so it is over.” Ask: what exactly was agreed, and what is still open?',
      recall: [
        {
          q: 'In Veldria, an invented country, the army and a rebel group are fighting. Researchers call it an armed conflict but not yet a war. Under their rules, where is the difference?',
          hint: 'Think of UCDP’s two limits.',
          options: ['In the number of deaths from fighting in a year', 'In whether a government has officially declared war', 'In whether foreign troops are taking part', 'In the number of years the fighting has lasted'],
          answer: 'In the number of deaths from fighting in a year',
          why: 'UCDP looks at battle deaths per year: from 25 an armed conflict, from 1,000 a war. A declaration of war, foreign help or how long it lasts do not decide that.',
        },
        {
          q: 'In Veldria, an invented country, the army is fighting an armed group of its own people. A neighbouring country sends soldiers to help the government. What kind of conflict is this?',
          hint: 'Who is fighting whom, and who comes from outside?',
          options: ['Between states, as two countries now have armies in it', 'Inside a state, with foreign troops on one of the sides', 'Inside a state without help, because the government asked for it', 'Not a conflict yet, because the neighbour has not declared war'],
          answer: 'Inside a state, with foreign troops on one of the sides',
          why: 'The struggle is between the government and a group from its own country, with a foreign army added. It is between states only when two governments face each other. Being asked to help does not change the kind.',
        },
        {
          q: 'A news item says researchers counted 65 armed conflicts in 35 countries. A colleague concludes that there was fighting in 65 countries. What does follow from the item?',
          hint: 'Compare the two numbers.',
          options: ['That half of those conflicts were in fact wars', 'That there was fighting in at least 65 countries of the world', 'That some countries had more than one of them at once', 'That 30 of those conflicts were fought between two states'],
          answer: 'That some countries had more than one of them at once',
          why: '65 conflicts in 35 countries is only possible if some countries had several. The sentence says nothing about how many were wars or were between states.',
        },
        {
          q: 'The news says an army and a rebel group have signed a ceasefire. Your housemate says: “Good, that war is over.” What is the best thing to answer?',
          kind: 'best',
          hint: 'Ask yourself what exactly has been halted.',
          options: ['Not necessarily: the fighting has stopped, the war has not', 'True: whoever signs is giving up the struggle', 'You can only know that after a court has officially confirmed it', 'True, as long as observers come to keep an eye on it'],
          answer: 'Not necessarily: the fighting has stopped, the war has not',
          close: 'True, as long as observers come to keep an eye on it',
          why: 'A ceasefire halts the fighting, not the war. Observers help it hold but do not turn it into peace. They would be your best point if the question were whether the ceasefire will last.',
        },
        {
          q: 'Two states have signed an armistice but no peace treaty. Many lawyers then say something particular about the war and the peace. What?',
          hint: 'Think of Korea after 1953.',
          options: ['The war goes on, only the shooting has been put off', 'The war is over and peace is restored as well', 'The war is only over once the Security Council says so', 'The war is over, but peace has not been restored'],
          answer: 'The war is over, but peace has not been restored',
          why: 'In modern usage, many lawyers say, an armistice ends the war. Normal relations need a peace treaty. Merely putting things off is closer to a ceasefire.',
        },
        {
          q: 'A state is attacked by another army and fires back. The Security Council has not decided anything yet. What does the UN Charter say about that?',
          hint: 'Think of the two exceptions to the ban.',
          options: ['That the Council must give permission first, or it is not allowed', 'That it is forbidden, because the Charter bans all force', 'That it is allowed, because defending yourself is an exception', 'That it is allowed only after a court has established the attack'],
          answer: 'That it is allowed, because defending yourself is an exception',
          why: 'Article 51 names the right of self-defence after an armed attack, until the Council takes measures. No permission is needed first, and no court has to rule before it.',
        },
      ],
      practice: [
        {
          q: 'On the eight o’clock news four words come up in one item. Match each word to what it says about the fighting.',
          kind: 'match',
          hint: 'Start with the word a government picks itself.',
          pairs: [
            ['Armed conflict', 'There is fighting, enough to be counted'],
            ['Military operation', 'The name a government or army picks itself'],
            ['Ceasefire', 'The shooting has stopped for now'],
            ['Peace agreement', 'A deal that restores normal relations'],
          ],
          why: 'The first is a counting word, the second a party’s own name, the third halts the fighting and the fourth arranges what comes next.',
        },
        {
          q: 'In a war a soldier meets all sorts of people. Whom do the Geneva Conventions protect? Choose every correct answer.',
          kind: 'all',
          hint: 'The question each time is whether someone is still fighting.',
          options: ['A wounded soldier who can no longer fight', 'A prisoner of war in a camp', 'A nurse who helps the wounded', 'A farmer who stays at home and does not fight', 'A soldier who is firing at that moment'],
          answers: ['A wounded soldier who can no longer fight', 'A prisoner of war in a camp', 'A nurse who helps the wounded', 'A farmer who stays at home and does not fight'],
          why: 'Those who do not fight, or no longer can, are protected: civilians, aid workers, the wounded and prisoners. A soldier who is fighting at that moment is not.',
        },
        {
          q: 'A colleague is looking for the word for a deal that halts the fighting but does not end the war. Which word do you give him?',
          kind: 'gap',
          hint: 'The word about the shooting, not about peace.',
          text: 'A ___ halts the fighting.',
          accept: ['ceasefire'],
          choices: ['ceasefire', 'treaty', 'charter', 'mandate'],
          why: 'A ceasefire, also called a truce, halts the fighting. A peace treaty goes further and restores normal relations.',
        },
      ],
      situation: {
        scene: 'The eight o’clock news uses “conflict”, “war”, “military operation” and “ceasefire” in one item. Your housemate asks: “Isn’t that all the same?”',
        ask: 'What do you say, in three sentences?',
        model: 'Conflict and war are counting words with a limit, and “military operation” is the name a party picks for itself. A ceasefire only stops the shooting. Whether the war is over depends on what is agreed after that.',
        rubric: ['Says that conflict and war have different counting limits', 'Notes that a party can choose its own name', 'Says that a ceasefire does not end the war'],
      },
      sayIt: 'What exactly was agreed: stop shooting, or end the war?',
      terms: [
        { term: 'Armed conflict', def: 'A fight over government or territory with at least 25 battle deaths in a year.' },
        { term: 'War', def: 'In UCDP’s count: a conflict from 1,000 battle deaths in a year.' },
        { term: 'Ceasefire', def: 'A truce: the fighting is halted, the war is not ended.' },
        { term: 'Armistice', def: 'For many lawyers the end of the war, without peace restored.' },
        { term: 'Peace agreement', def: 'A deal that restores normal relations.' },
        { term: 'Law of war', def: 'The rules on how one may fight, such as the Geneva Conventions.' },
      ],
    },
  ],
};
