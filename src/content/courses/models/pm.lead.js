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
      [L('Wederkerigheid', 'Reciprocity'), L('Help eerst echt. Wie geholpen is, helpt vaker terug.', 'Help for real first. People who were helped more often help back.')],
      [L('Commitment en consistentie', 'Commitment and consistency'), L('Vraag een haalbare toezegging, hardop. Daar houden mensen zich liever aan.', 'Ask for a doable promise, out loud. People prefer to stick to it.')],
      [L('Sociaal bewijs en gezag', 'Social proof and authority'), L('Laat zien wat collega’s al doen en wie er echt verstand van heeft.', 'Show what colleagues already do and who really knows the subject.')],
      [L('Sympathie en eenheid', 'Liking and unity'), L('Zoek wat jullie echt delen. Speel geen vriendschap.', 'Find what you really share. Do not fake friendship.')],
      [L('Schaarste', 'Scarcity'), L('Wat bijna op is, willen mensen eerder. Noem alleen een echte grens.', 'People want what is running out. Name a limit only if it is real.')],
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
      [L('Houding: tegen naar voor', 'Stance: against to for'), L('Waar iemand nu staat. Neutraal zit in het midden.', 'Where someone stands now. Neutral is in the middle.')],
      [L('Neutraal: win eerst', 'Neutral: win first'), L('Kies iemand met veel invloed, naar wie anderen luisteren.', 'Pick someone with high influence whom others listen to.')],
      [L('Sterk en voor', 'Strong, for'), L('Die heb je al. Houd ze op de hoogte.', 'You already have them. Keep them informed.')],
      [L('Sterk en tegen', 'Strong, against'), L('Draait zelden als eerste. Luister wel.', 'Rarely turns first. Do listen.')],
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
      [L('Eerlijk en met zorg', 'Honest and caring'), L('Zorg voor de ander en zeggen wat niet werkt, allebei tegelijk.', 'Care for the other and saying what is not working, both at once.')],
      [L('Zorg, maar je zwijgt', 'Care, but silent'), L('Voelt aardig, maar de ander hoort niet wat beter moet.', 'Feels kind, but the other never hears what must improve.')],
      [L('Hard, zonder zorg', 'Harsh, no care'), L('De boodschap komt aan als aanval.', 'The message lands as an attack.')],
      [L('Geen van beide', 'Neither'), L('Niet eerlijk en niet betrokken: vooral bezig met hoe je zelf overkomt.', 'Not honest and not caring: mostly busy with how you come across.')],
      [L('Let op', 'Note'), L('Praktijkmodel met weinig onderzoek erachter. Eerlijk zijn is geen vrijbrief om bot te doen.', 'A practitioner model with little research. Honesty is no licence to be rude.')],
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
};
