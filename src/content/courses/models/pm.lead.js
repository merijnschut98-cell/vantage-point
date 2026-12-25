// Model cards of pm.lead: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 25 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.lead.power.sources': {
    shape: 'stack',
    name: L('Machtsbronnen', 'Sources of power'),
    by: L('John French en Bertram Raven, 1959; Raven voegde in 1965 informatiemacht toe', 'John French and Bertram Raven, 1959; Raven added information power in 1965'),
    source: 'https://en.wikipedia.org/wiki/French_and_Raven%27s_bases_of_power',
    alt: L('Drie groepen onder elkaar: positiemacht met drie bronnen, persoonlijke macht met twee, en informatiemacht als zesde.', 'Three groups under each other: position power with three sources, personal power with two, and information power as the sixth.'),
    draw: {
      groups: [
        { head: L('Positiemacht', 'Position power'), items: [{ label: L('Legitieme macht', 'Legitimate power') }, { label: L('Beloningsmacht', 'Reward power') }, { label: L('Dwangmacht', 'Coercive power') }] },
        { head: L('Persoonlijke macht', 'Personal power'), items: [{ label: L('Deskundigheidsmacht', 'Expert power') }, { label: L('Referentiemacht', 'Referent power') }] },
        { items: [{ label: L('Informatiemacht', 'Information power') }] },
      ],
    },
    parts: [
      [L('Positiemacht', 'Position power'), L('Komt met een rol: besluiten, belonen of straffen. De organisatie geeft die.', 'Comes with a role: deciding, rewarding or punishing. The organisation gives it.')],
      [L('Deskundigheidsmacht', 'Expert power'), L('Wat jij weet en kunt. Die bouw je zelf op.', 'What you know and can do. You build it yourself.')],
      [L('Referentiemacht', 'Referent power'), L('Komt van het respect dat je als persoon hebt verdiend.', 'Comes from the respect you have earned as a person.')],
      [L('Informatiemacht', 'Information power'), L('Jij hebt feiten die de ander nodig heeft.', 'You have facts the other person needs.')],
    ],
    work: L('Als junior consultant tel je een dag lang de stops bij een spuitgietpers. De ploegleider had die cijfers niet en vraagt je daarna om raad.', 'As a junior consultant you spend a day counting stops at a moulding press. The shift lead did not have those figures and then asks your advice.'),
  },

  'pm.lead.persuade.seven': {
    shape: 'stack',
    name: L('Zeven principes van Cialdini', 'Cialdini’s seven principles'),
    by: L('Robert Cialdini, Influence (1984); eenheid kwam erbij in Pre-Suasion (2016)', 'Robert Cialdini, Influence (1984); unity was added in Pre-Suasion (2016)'),
    source: 'https://en.wikipedia.org/wiki/Robert_Cialdini',
    alt: L('Zeven vakjes onder elkaar: wederkerigheid, commitment, sociaal bewijs, gezag, sympathie, schaarste en eenheid.', 'Seven boxes under each other: reciprocity, commitment, social proof, authority, liking, scarcity and unity.'),
    draw: {
      groups: [{ head: L('Principes die mensen ja laten zeggen', 'Principles that make people say yes'), items: [
        { label: L('Wederkerigheid', 'Reciprocity') }, { label: L('Commitment en consistentie', 'Commitment and consistency') }, { label: L('Sociaal bewijs', 'Social proof') },
        { label: L('Gezag', 'Authority') }, { label: L('Sympathie', 'Liking') }, { label: L('Schaarste', 'Scarcity') }, { label: L('Eenheid', 'Unity') },
      ] }],
    },
    parts: [
      [L('Wederkerigheid en commitment', 'Reciprocity and commitment'), L('Help eerst echt. Vraag een haalbare toezegging, hardop.', 'Help for real first. Ask for a doable promise, out loud.')],
      [L('Sociaal bewijs en gezag', 'Social proof and authority'), L('Laat zien wat collega’s doen en wie het weet.', 'Show what colleagues do and who knows.')],
      [L('Sympathie en eenheid', 'Liking and unity'), L('Zoek wat jullie echt delen.', 'Find what you really share.')],
      [L('Schaarste', 'Scarcity'), L('Noem alleen een grens die echt bestaat.', 'Only name a limit that is real.')],
    ],
    work: L('Als aanvoerder wil je dat iedereen komt trainen. In de kleedkamer vraag je elke speler hardop welke avond lukt. Wie iets toezegt, komt eerder.', 'As captain you want everyone at training. In the changing room you ask each player out loud which evening works. Whoever promises is more likely to come.'),
  },

  'pm.lead.influence.map': {
    shape: 'quad',
    name: L('Invloed en houding', 'Influence and stance'),
    own: true,
    by: L('Eigen tekening van een stakeholderkaart', 'Our own drawing of a stakeholder map'),
    alt: L('Vier vakken: invloed omhoog, houding van tegen naar voor. Boven in het midden: neutraal met veel invloed, die win je eerst.', 'Four boxes: influence upwards, stance from against to for. Top middle: neutral with high influence, the one to win first.'),
    draw: {
      y: L('Invloed', 'Influence'), x: L('Houding: tegen naar voor', 'Stance: against to for'), on: -1,
      mark: L('neutraal: win eerst', 'neutral: win first'),
      cells: [L('sterk en tegen', 'strong, against'), L('sterk en voor', 'strong, for'), L('weinig invloed, tegen', 'little influence, against'), L('weinig invloed, voor', 'little influence, for')],
    },
    parts: [
      [L('Invloed', 'Influence'), L('Hoeveel iemand uitmaakt. Weinig invloed, tegen of weinig invloed, voor: later.', 'How much someone matters. Little influence, against, or little influence, for: later.')],
      [L('Houding: tegen naar voor', 'Stance: against to for'), L('Waar iemand nu staat.', 'Where someone stands now.')],
      [L('Neutraal: win eerst', 'Neutral: win first'), L('Met veel invloed, en anderen luisteren.', 'With high influence, and others listen.')],
      [L('Sterk en voor, sterk en tegen', 'Strong, for and strong, against'), L('Voorstanders heb je al. Felle critici draaien zelden als eerste.', 'You already have supporters. Fierce critics rarely turn first.')],
    ],
    work: L('Je wilt een nieuwe omstelmethode in een fabriek. De productiemanager is voor, de oudste operator fel tegen. Een gerespecteerde ploegleider twijfelt nog: met haar praat je eerst.', 'You want a new changeover method in a factory. The production manager is for it, the oldest operator strongly against. A respected shift lead still doubts: you talk to her first.'),
  },

  'pm.lead.coalition.rings': {
    shape: 'rings',
    name: L('Coalitie in ringen', 'A coalition in rings'),
    own: true,
    by: L('Eigen tekening; John Kotter noemt de versie aan de top een leidende coalitie', 'Our own drawing; John Kotter calls the top-level version a guiding coalition'),
    alt: L('Drie ringen: in het midden twee of drie mensen, daaromheen hun netwerken, aan de buitenkant de rest.', 'Three rings: two or three people in the middle, their networks around them, everyone else on the outside.'),
    draw: { rings: [L('twee of drie mensen', 'two or three people'), L('hun netwerken', 'their networks'), L('de rest', 'the rest')] },
    parts: [
      [L('Twee of drie mensen', 'Two or three people'), L('Gerespecteerd door collega’s. Zij vormen het plan mee.', 'Respected by colleagues. They help shape the plan.')],
      [L('Hun netwerken', 'Their networks'), L('De collega’s die naar hen luisteren, komen daarna.', 'The colleagues who listen to them come next.')],
      [L('De rest', 'The rest'), L('Komt later, als er al mensen meedoen die ze vertrouwen.', 'Comes later, once people they trust have joined.')],
    ],
    work: L('Een lijn heeft ombouwproblemen. Je vraagt eerst een ervaren monteur en de teamleider van de nachtploeg om mee te denken. Daarna proberen hun ploegen het.', 'A line has changeover problems. You first ask an experienced fitter and the night shift team leader to think along. Then their crews try it.'),
  },

  'pm.lead.feedback.sbi': {
    shape: 'steps',
    name: L('SBI™', 'SBI™'),
    by: L('Center for Creative Leadership', 'Center for Creative Leadership'),
    source: 'https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-vs-impact-sbii/',
    alt: L('Drie blokken na elkaar: situatie, gedrag en impact, elk met de vraag die erbij hoort.', 'Three blocks in a row: situation, behaviour and impact, each with its question.'),
    draw: {
      steps: [
        { label: L('Situatie', 'Situation'), ask: L('Wanneer en waar?', 'When and where?') },
        { label: L('Gedrag', 'Behaviour'), ask: L('Wat had een camera opgenomen?', 'What would a camera have recorded?') },
        { label: L('Impact', 'Impact'), ask: L('Wat was het effect?', 'What was the effect?') },
      ],
    },
    parts: [
      [L('Situatie', 'Situation'), L('Wanneer en waar? Eén moment, zodat de ander weet wat je bedoelt.', 'When and where? One moment, so the other knows what you mean.')],
      [L('Gedrag', 'Behaviour'), L('Wat had een camera opgenomen? Niet raden waarom.', 'What would a camera have recorded? Do not guess why.')],
      [L('Impact', 'Impact'), L('Wat was het effect? Op jou, het team of het resultaat.', 'What was the effect? On you, the team or the result.')],
    ],
    work: L('Als aanvoerder zeg je: “Dinsdag na de oefenwedstrijd liep je meteen weg. Twee nieuwe spelers dachten dat ze iets fout hadden gedaan.”', 'As captain you say: “On Tuesday you walked off straight after the practice match. Two new players thought they had done something wrong.”'),
  },

  'pm.lead.candor.quadrants': {
    shape: 'quad',
    name: L('Radical Candor®', 'Radical Candor®'),
    by: L('Kim Scott, Radical Candor (2017)', 'Kim Scott, Radical Candor (2017)'),
    source: 'https://www.radicalcandor.com/our-approach',
    alt: L('Vier vakken: omhoog zorg voor de ander, naar rechts zeggen wat niet werkt. Rechtsboven: eerlijk en met zorg.', 'Four boxes: care for the other upwards, saying what is not working to the right. Top right: honest and caring.'),
    draw: {
      y: L('Zorg voor de ander', 'Care for the other'), x: L('Zeggen wat niet werkt', 'Saying what is not working'), on: 1,
      cells: [L('zorg, maar je zwijgt', 'care, but silent'), L('eerlijk en met zorg', 'honest and caring'), L('geen van beide', 'neither'), L('hard, zonder zorg', 'harsh, no care')],
    },
    parts: [
      [L('Eerlijk en met zorg', 'Honest and caring'), L('Zorg voor de ander en zeggen wat niet werkt.', 'Care for the other and saying what is not working.')],
      [L('Zorg, maar je zwijgt', 'Care, but silent'), L('Aardig, maar de ander hoort niets.', 'Kind, but the other hears nothing.')],
      [L('Hard, zonder zorg', 'Harsh, no care'), L('Dit komt aan als een aanval.', 'This lands as an attack.')],
      [L('Geen van beide', 'Neither'), L('Vooral bezig met hoe je overkomt.', 'Busy with how you come across.')],
      [L('Let op', 'Note'), L('Praktijkmodel met weinig onderzoek. Geen vrijbrief om bot te zijn.', 'A practice model with little research. No licence to be rude.')],
    ],
    work: L('Een teamleider zegt tegen een nieuwe planner: “Ik wil dat je hier slaagt. Je weekplan vergeet twee keer de omsteltijd. Zullen we het samen nalopen?”', 'A team leader tells a new planner: “I want you to succeed here. Your week plan leaves out the changeover time twice. Shall we go through it together?”'),
  },

  'pm.lead.difficult.three': {
    shape: 'stack',
    name: L('Drie gesprekken in één', 'Three conversations in one'),
    by: L('Stone, Patton en Heen, Difficult Conversations (1999); de ijsberg is onze tekening', 'Stone, Patton and Heen, Difficult Conversations (1999); the iceberg is our drawing'),
    source: 'https://www.beyondintractability.org/bksum/stone-difficult',
    alt: L('IJsberg: boven water het gesprek over wat er gebeurde, onder water het gevoelsgesprek en het identiteitsgesprek.', 'Iceberg: above water the what-happened conversation, below water the feelings and the identity conversation.'),
    draw: {
      water: true,
      groups: [
        { head: L('boven water', 'above water'), narrow: true, items: [{ label: L('Wat er gebeurde', 'What happened'), note: L('feiten, wie gelijk heeft', 'facts, who is right') }] },
        { head: L('onder water', 'below water'), items: [
          { label: L('Gevoel', 'Feelings'), note: L('boosheid, schaamte', 'anger, embarrassment') },
          { label: L('Identiteit', 'Identity'), note: L('ben ik competent?', 'am I competent?') },
        ] },
      ],
    },
    parts: [
      [L('Wat er gebeurde', 'What happened'), L('De feiten, wie gelijk heeft en wie wat deed.', 'The facts, who is right and who did what.')],
      [L('Gevoel', 'Feelings'), L('Speelt mee, ook als niemand het zegt.', 'Plays a part, even if nobody says so.')],
      [L('Identiteit', 'Identity'), L('Wat het gesprek over jou lijkt te zeggen.', 'What the conversation seems to say about you.')],
      [L('Boven water, onder water', 'Above water, below water'), L('Het bovenste hoor je. De andere twee spelen meestal zonder woorden.', 'You hear the top one. The other two mostly run without words.')],
    ],
    work: L('Een ervaren operator volgt je werkinstructie niet. Hij praat over de stappen en klinkt geërgerd. Jij denkt vooral: neemt hij mij wel serieus?', 'An experienced operator does not follow your work instruction. He talks about the steps and sounds annoyed. You mainly think: does he take me seriously?'),
  },

  'pm.lead.triggers.three': {
    shape: 'stack',
    name: L('Drie triggers', 'Three triggers'),
    by: L('Douglas Stone en Sheila Heen, Thanks for the Feedback (2014)', 'Douglas Stone and Sheila Heen, Thanks for the Feedback (2014)'),
    source: 'https://www.pon.harvard.edu/daily/conflict-resolution/learning-from-feedback-without-losing-your-mind/',
    alt: L('Drie vakken met wat je dan denkt: waarheid, relatie en identiteit.', 'Three boxes with what you then think: truth, relationship and identity.'),
    draw: {
      groups: [{ head: L('Wat feedback tegenhoudt', 'What blocks feedback'), items: [
        { label: L('Waarheid', 'Truth'), note: L('“dat klopt niet”', '“that’s wrong”') },
        { label: L('Relatie', 'Relationship'), note: L('“wie ben jij?”', '“who are you?”') },
        { label: L('Identiteit', 'Identity'), note: L('“ik ben slecht in mijn werk”', '“I’m bad at my job”') },
      ] }],
    },
    parts: [
      [L('Waarheid', 'Truth'), L('“Dat klopt niet”: je reageert op de inhoud.', '“That’s wrong”: you react to the content.')],
      [L('Relatie', 'Relationship'), L('“Wie ben jij?”: je reageert op de persoon die het zegt.', '“Who are you?”: you react to the person saying it.')],
      [L('Identiteit', 'Identity'), L('“Ik ben slecht in mijn werk”: je voelt je als persoon geraakt.', '“I’m bad at my job”: you feel hit as a person.')],
      [L('Wat feedback tegenhoudt', 'What blocks feedback'), L('Bij alle drie ga je discussiëren in plaats van leren.', 'With all three you argue instead of learn.')],
    ],
    work: L('Een monteur zegt dat jouw actielijst niet klopt. Jij denkt: die zit nooit in het overleg. Vraag eerst wat hij precies zag, en oordeel daarna.', 'A fitter says your action list is wrong. You think: he is never in the meeting. First ask what exactly he saw, and judge after that.'),
  },

  'pm.lead.listen.pies': {
    shape: 'stack',
    name: L('MORE PIES', 'MORE PIES'),
    by: L('Ezelsbrug van de FBI voor crisisonderhandeling; hier met andere woorden, voor adviesgesprekken', 'FBI memory aid for crisis negotiation; here with other words, for client talks'),
    source: 'https://www.blackswanltd.com/the-edge/just-talk-to-him',
    alt: L('Twee rijtjes van vier. MORE: mood, open vragen, reflecteren, empathie. PIES: parafraseren, inquiry, experience, silence.', 'Two rows of four. MORE: mood, open questions, reflecting, empathy. PIES: paraphrasing, inquiry, experience, silence.'),
    draw: {
      groups: [
        { head: L('MORE', 'MORE'), items: [{ label: L('Mood', 'Mood') }, { label: L('Open vragen', 'Open questions') }, { label: L('Reflecteren', 'Reflecting') }, { label: L('Empathie', 'Empathy') }] },
        { head: L('PIES', 'PIES'), items: [{ label: L('Parafraseren', 'Paraphrasing') }, { label: L('Inquiry', 'Inquiry') }, { label: L('Experience', 'Experience') }, { label: L('Silence', 'Silence') }] },
      ],
    },
    parts: [
      [L('Mood en open vragen', 'Mood and open questions'), L('Peil de sfeer. Vraag met wat en hoe.', 'Sense the mood. Ask what and how.')],
      [L('Reflecteren en empathie', 'Reflecting and empathy'), L('Noem het gevoel en waarom het telt.', 'Name the feeling and why it matters.')],
      [L('Parafraseren en inquiry', 'Paraphrasing and inquiry'), L('Herhaal in eigen woorden, vraag dieper.', 'Restate it in your words, dig deeper.')],
      [L('Experience en silence', 'Experience and silence'), L('Deel jouw ervaring alleen als het helpt. Zwijg even.', 'Share your experience only if it helps. Pause.')],
    ],
    work: L('Een planner zegt boos dat je dagstart te lang duurt. Jij zegt: “Je klinkt er klaar mee. Wat blijft er nu liggen?” Daarna wacht je.', 'A planner says angrily that your daily stand-up takes too long. You say: “You sound done with it. What is being left undone?” Then you wait.'),
  },

  'pm.lead.kata.shape': {
    shape: 'steps',
    name: L('Verbeterkata', 'Improvement kata'),
    by: L('Mike Rother, Toyota Kata (2009)', 'Mike Rother, Toyota Kata (2009)'),
    source: 'https://en.wikipedia.org/wiki/Toyota_Kata',
    alt: L('Vier stappen op een rij: de richting, de huidige toestand, de doeltoestand en dan experimenteren.', 'Four steps in a row: the direction, the current condition, the target condition and then experimenting.'),
    draw: {
      steps: [
        { label: L('Richting', 'Direction'), ask: L('Waar moet het heen?', 'Where should it go?') },
        { label: L('Nu', 'Now'), ask: L('Hoe werkt het echt?', 'How does it really work?') },
        { label: L('Doel', 'Target'), ask: L('Hoe moet het straks werken?', 'How should it work soon?') },
        { label: L('Experiment', 'Experiment'), ask: L('Stap voor stap ernaartoe.', 'Step by step towards it.') },
      ],
    },
    parts: [
      [L('Richting', 'Direction'), L('Waar moet het heen? De uitdaging van het bedrijf of de afdeling.', 'Where should it go? The challenge of the company or department.')],
      [L('Huidige toestand', 'Current condition'), L('Hoe werkt het echt? Gemeten, niet aangenomen.', 'How does it really work? Measured, not assumed.')],
      [L('Doeltoestand', 'Target condition'), L('Hoe moet het straks werken? Op een datum dichtbij.', 'How should it work soon? By a date close by.')],
      [L('Experiment', 'Experiment'), L('Stap voor stap ernaartoe. De weg ken je vooraf niet.', 'Step by step towards it. You do not know the way in advance.')],
    ],
    work: L('Op een inpaklijn wil je minder stilstand. Je meet een week lang de stops, kiest een doel voor over drie weken en probeert elke dag één aanpassing.', 'On a packing line you want less downtime. You measure the stops for a week, pick a target three weeks ahead and try one change each day.'),
  },

  'pm.lead.kata.five': {
    shape: 'steps',
    name: L('Vijf coachingsvragen', 'Five coaching questions'),
    by: L('Mike Rother, Toyota Kata (2009); hier in eigen woorden', 'Mike Rother, Toyota Kata (2009); here in our own words'),
    source: 'https://en.wikipedia.org/wiki/Toyota_Kata',
    alt: L('Vijf vragen onder elkaar in vaste volgorde: doeltoestand, nu, obstakel, volgende stap en leren.', 'Five questions under each other in a fixed order: target, now, obstacle, next step and learning.'),
    draw: {
      steps: [
        { label: L('Doel', 'Target'), ask: L('Waar wil je heen?', 'Where do you want to be?') },
        { label: L('Nu', 'Now'), ask: L('Waar sta je?', 'Where are you?') },
        { label: L('Obstakel', 'Obstacle'), ask: L('Wat zit in de weg? Welk pak je?', 'What is in the way? Which one now?') },
        { label: L('Volgende stap', 'Next step'), ask: L('Wat doe je, en wat verwacht je?', 'What will you do and expect?') },
        { label: L('Leren', 'Learning'), ask: L('Wanneer gaan we kijken?', 'When do we go and look?') },
      ],
    },
    parts: [
      [L('Doel', 'Target'), L('Waar wil je heen?', 'Where do you want to be?')],
      [L('Nu', 'Now'), L('Waar sta je? Feiten van nu.', 'Where are you? Today’s facts.')],
      [L('Obstakel', 'Obstacle'), L('Wat zit in de weg? Welk pak je?', 'What is in the way? Which one now?')],
      [L('Volgende stap', 'Next step'), L('Wat doe je, en wat verwacht je?', 'What will you do and expect?')],
      [L('Leren', 'Learning'), L('Wanneer gaan we kijken?', 'When do we go and look?')],
    ],
    work: L('Bij het bord op een laslijn stel je een teamleider de vijf vragen. Bij de vierde zegt hij: “Morgen leg ik de mallen klaar. Ik verwacht vijf minuten winst.”', 'At the board on a welding line you ask a team leader the five questions. At the fourth he says: “Tomorrow I will lay out the jigs. I expect five minutes gained.”'),
  },

  'pm.lead.situational.styles': {
    shape: 'quad',
    name: L('Situational Leadership®', 'Situational Leadership®'),
    by: L('Paul Hersey en Ken Blanchard, eind jaren zestig', 'Paul Hersey and Ken Blanchard, late 1960s'),
    source: 'https://en.wikipedia.org/wiki/Situational_leadership_theory',
    alt: L('Vier vakken: steun omhoog, sturing naar rechts. Linksboven steunen, rechtsboven coachen, linksonder delegeren, rechtsonder instrueren.', 'Four boxes: support upwards, direction to the right. Top left supporting, top right coaching, bottom left delegating, bottom right directing.'),
    draw: {
      y: L('Steun', 'Support'), x: L('Sturing', 'Direction'), on: -1,
      cells: [L('Steunen', 'Supporting'), L('Coachen', 'Coaching'), L('Delegeren', 'Delegating'), L('Instrueren', 'Directing')],
    },
    parts: [
      [L('Instrueren', 'Directing'), L('Veel sturing: zeg wat en hoe, en kijk vaak mee.', 'Much direction: say what and how, and check often.')],
      [L('Coachen', 'Coaching'), L('Nog steeds sturen, maar ook uitleggen en vragen.', 'Still steering, but also explaining and asking.')],
      [L('Steunen', 'Supporting'), L('Help besluiten, stuur weinig.', 'Help decide, steer little.')],
      [L('Delegeren', 'Delegating'), L('De taak is van de ander.', 'The task is theirs.')],
      [L('Let op', 'Note'), L('Populair in trainingen, maar onderzoek steunt het maar weinig.', 'Popular in training, but research support is thin.')],
    ],
    work: L('Een ervaren monteur stelt voor het eerst een lasrobot in. Daarvoor geef je duidelijke stappen. Bij de gewone storingen laat je hem zijn gang gaan.', 'An experienced fitter sets up a welding robot for the first time. For that you give clear steps. With the usual breakdowns you leave him to it.'),
  },

  'pm.lead.situational.grow': {
    shape: 'steps',
    name: L('GROW', 'GROW'),
    by: L('Bekend gemaakt door John Whitmore, Coaching for Performance (1992)', 'Popularised by John Whitmore, Coaching for Performance (1992)'),
    source: 'https://en.wikipedia.org/wiki/GROW_model',
    alt: L('Vier stappen onder elkaar: Goal, Reality, Options en Will, elk met de vraag die erbij hoort.', 'Four steps under each other: Goal, Reality, Options and Will, each with its question.'),
    draw: {
      steps: [
        { label: L('Goal', 'Goal'), ask: L('Wat wil je?', 'What do you want?') },
        { label: L('Reality', 'Reality'), ask: L('Wat gebeurt er nu?', 'What is happening now?') },
        { label: L('Options', 'Options'), ask: L('Wat zou je kunnen doen?', 'What could you do?') },
        { label: L('Will', 'Will'), ask: L('Wat ga je doen, en wanneer?', 'What will you do, and by when?') },
      ],
    },
    parts: [
      [L('Goal', 'Goal'), L('Waar wil de ander uitkomen?', 'Where does the other person want to end up?')],
      [L('Reality', 'Reality'), L('Wat er echt speelt, nog zonder oplossing.', 'What is really going on, no solution yet.')],
      [L('Options', 'Options'), L('Meerdere wegen, zonder al te kiezen.', 'Several routes, without choosing yet.')],
      [L('Will', 'Will'), L('Wat de ander gaat doen, met een moment erbij.', 'What the other person will do, with a moment attached.')],
    ],
    work: L('Een collega-consultant krijgt geen data van een klant. Jij vraagt wat ze wil bereiken, wat er nu speelt, wat ze kan proberen en wat ze maandag doet.', 'A fellow consultant gets no data from a client. You ask what she wants to reach, what is going on, what she could try and what she does on Monday.'),
  },

  'pm.lead.stages.five': {
    shape: 'curve',
    name: L('Vijf fasen van Tuckman', 'Tuckman’s five stages'),
    by: L('Bruce Tuckman, 1965; met Mary Ann Jensen, 1977', 'Bruce Tuckman, 1965; with Mary Ann Jensen, 1977'),
    source: 'https://en.wikipedia.org/wiki/Tuckman%27s_stages_of_group_development',
    alt: L('Lijn van de prestatie over de tijd: daalt bij storming, klimt bij norming en performing, zakt bij adjourning.', 'Line of performance over time: dips at storming, climbs at norming and performing, drops at adjourning.'),
    draw: {
      y: L('Prestatie', 'Performance'), x: L('Tijd', 'Time'), stagger: true,
      line: [[2, 40], [12, 40], [28, 22], [47, 45], [67, 72], [78, 74], [96, 52]],
      zones: [{ to: 18, label: L('Forming', 'Forming') }, { to: 38, label: L('Storming', 'Storming') }, { to: 57, label: L('Norming', 'Norming') }, { to: 77, label: L('Performing', 'Performing') }, { to: 100, label: L('Adjourning', 'Adjourning') }],
    },
    parts: [
      [L('Forming en storming', 'Forming and storming'), L('Eerst beleefd en onzeker, daarna onenigheid.', 'First polite and unsure, then disagreement.')],
      [L('Norming en performing', 'Norming and performing'), L('Afspraken over samenwerken, dan loopt de prestatie op.', 'Agreements on working together, then performance rises.')],
      [L('Adjourning', 'Adjourning'), L('Het team stopt. Sluit het goed af.', 'The team ends. Close it properly.')],
      [L('Let op', 'Note'), L('Teams volgen niet altijd deze volgorde. De lijn is een schets, geen meting.', 'Teams do not always follow this order. The line is a sketch, not a measurement.')],
    ],
    work: L('Je voegt twee ploegen samen op een nieuwe lijn. Na een rustige week ontstaat ruzie over wie omstelt. Je plant een uur om afspraken te maken.', 'You merge two crews on a new line. After a quiet week a row starts about who does the changeover. You book an hour to make agreements.'),
  },

  'pm.lead.teams.pyramid': {
    shape: 'funnel',
    name: L('Piramide van Lencioni', 'Lencioni’s pyramid'),
    by: L('Patrick Lencioni, The Five Dysfunctions of a Team (2002)', 'Patrick Lencioni, The Five Dysfunctions of a Team (2002)'),
    source: 'https://www.tablegroup.com/topics-and-resources/teamwork-5-dysfunctions/',
    alt: L('Piramide van vijf lagen, van onder: vertrouwen, conflict, commitment, aanspreken en resultaat.', 'Pyramid of five layers, from the bottom: trust, conflict, commitment, accountability and results.'),
    draw: {
      up: true,
      note: L('bouw van onder af', 'build from the bottom'),
      layers: [L('Resultaat', 'Results'), L('Aanspreken', 'Accountability'), L('Commitment', 'Commitment'), L('Conflict', 'Conflict'), L('Vertrouwen', 'Trust')],
    },
    parts: [
      [L('Vertrouwen en conflict', 'Trust and conflict'), L('Bouw van onder af: wie fouten toegeeft, durft ook tegen te spreken.', 'Build from the bottom: admit mistakes, then dare to disagree.')],
      [L('Commitment', 'Commitment'), L('Na de discussie doet iedereen mee met het besluit.', 'After the discussion everyone goes along with the decision.')],
      [L('Aanspreken en resultaat', 'Accountability and results'), L('Teamleden houden elkaar aan afspraken, en daaruit komt het resultaat.', 'Team members hold each other to agreements, and results follow.')],
      [L('Let op', 'Note'), L('Een adviseursmodel met weinig hard onderzoek.', 'A consultant’s model, little hard research.')],
    ],
    work: L('In je hockeyteam zegt niemand dat de warming-up te kort is. Jij geeft als aanvoerder eerst een eigen fout toe. Daarna durven anderen te spreken.', 'In your hockey team nobody says the warm-up is too short. As captain you first admit a mistake of your own. Then others dare to speak.'),
  },

  'pm.lead.safety.zones': {
    shape: 'quad',
    name: L('Veiligheid en normen', 'Safety and standards'),
    by: L('Amy Edmondson, The Fearless Organization (2018)', 'Amy Edmondson, The Fearless Organization (2018)'),
    source: 'https://whichframework.org/frameworks/psychological-safety.html',
    alt: L('Vier vakken: normen omhoog, veiligheid naar rechts. Angstzone, leerzone, apathiezone en comfortzone.', 'Four boxes: standards upwards, safety to the right. Anxiety, learning, apathy and comfort zone.'),
    draw: {
      y: L('Normen', 'Standards'), x: L('Veiligheid', 'Safety'), on: 1,
      cells: [L('Angstzone', 'Anxiety zone'), L('Leerzone', 'Learning zone'), L('Apathiezone', 'Apathy zone'), L('Comfortzone', 'Comfort zone')],
    },
    parts: [
      [L('Veiligheid', 'Safety'), L('Kun je een vraag, fout of zorg uitspreken zonder straf?', 'Can you raise a question, mistake or worry without punishment?')],
      [L('Normen', 'Standards'), L('Hoe veeleisend de doelen zijn.', 'How demanding the goals are.')],
      [L('Angst en apathie', 'Anxiety and apathy'), L('Zonder veiligheid houden mensen hun mond, met of zonder hoge eisen.', 'Without safety people stay silent, whether the demands are high or not.')],
      [L('Comfort en leren', 'Comfort and learning'), L('Met veiligheid praten ze wel. Met hoge eisen erbij zoeken ze ook hun grenzen op.', 'With safety they speak. With high demands too, they also stretch.')],
    ],
    work: L('Op een assemblagelijn zwijgen operators over fouten, terwijl het doel streng is. Je vraagt de teamleider om in de dagstart eerst een eigen fout te noemen.', 'On an assembly line operators keep quiet about mistakes while the target is strict. You ask the team leader to name a mistake of his own first at the stand-up.'),
  },
};
