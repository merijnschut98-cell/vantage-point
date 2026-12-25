// Model cards of pm.lead: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 25 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.lead.power.sources': {
    shape: 'stack',
    name: L('Machtsbronnen', 'Sources of power'),
    // position and personal: Bass, 1960, in https://www.hermanaguinis.com/pdf/JASP1993b.pdf
    by: L('John French en Bertram Raven, 1959 (informatiemacht 1965); twee groepen: Bernard Bass, 1960', 'John French and Bertram Raven, 1959 (information power 1965); two groups: Bernard Bass, 1960'),
    source: 'https://en.wikipedia.org/wiki/French_and_Raven%27s_bases_of_power',
    alt: L('Links een stoel met positiemacht en drie bronnen, rechts een persoon met persoonlijke macht en twee bronnen, onderaan informatiemacht.', 'On the left a chair with position power and three sources, on the right a person with personal power and two, information power below.'),
    draw: {
      split: true,
      groups: [
        { icon: 'chair', head: L('Positiemacht', 'Position power'), items: [L('Legitieme macht', 'Legitimate power'), L('Beloningsmacht', 'Reward power'), L('Dwangmacht', 'Coercive power')] },
        { icon: 'person', head: L('Persoonlijke macht', 'Personal power'), items: [L('Deskundigheidsmacht', 'Expert power'), L('Referentiemacht', 'Referent power')] },
        { items: [L('Informatiemacht', 'Information power')] },
      ],
    },
    parts: [
      [L('Positiemacht', 'Position power'), L('Hoort bij de stoel: besluiten, belonen, straffen.', 'Comes with the chair: deciding, rewarding, punishing.')],
      [L('Persoonlijke macht', 'Personal power'), L('Hoort bij jou: wat je kunt (deskundigheid) en het respect dat je krijgt (referentie).', 'Belongs to you: what you can do (expert) and the respect you get (referent).')],
      [L('Informatiemacht', 'Information power'), L('Jij hebt feiten die een ander mist.', 'You have facts the other person needs.')],
    ],
    work: L('Je telt een dag lang de stops van een spuitgietpers. De ploegleider had die cijfers niet en vraagt jou daarna om raad.', 'You spend a day counting the stops of a moulding press. The shift lead did not have those figures and now asks your advice.'),
  },

  'pm.lead.persuade.seven': {
    shape: 'stack',
    name: L('Zeven principes van Cialdini', 'Cialdini’s seven principles'),
    by: L('Robert Cialdini, Influence (1984), met eenheid uit Pre-Suasion (2016); drie groepen: Gregory Neidert', 'Robert Cialdini, Influence (1984), with unity from Pre-Suasion (2016); three groups: Gregory Neidert'),
    // the three groups: https://margin-notes-600.pages.dev/frameworks/core-motives-model-of-social-influence
    source: 'https://en.wikipedia.org/wiki/Robert_Cialdini',
    alt: L('Drie groepen: voor de band wederkerigheid, sympathie en eenheid; tegen twijfel sociaal bewijs en gezag; om te doen commitment en schaarste.', 'Three groups: for the bond reciprocity, liking and unity; against doubt social proof and authority; to act commitment and scarcity.'),
    draw: {
      groups: [
        { head: L('Een band opbouwen', 'Build a bond'), items: [L('Wederkerigheid', 'Reciprocity'), L('Sympathie', 'Liking'), L('Eenheid', 'Unity')] },
        { head: L('Twijfel wegnemen', 'Take away doubt'), items: [L('Sociaal bewijs', 'Social proof'), L('Gezag', 'Authority')] },
        { head: L('In beweging komen', 'Get moving'), items: [L('Commitment en consistentie', 'Commitment and consistency'), L('Schaarste', 'Scarcity')] },
      ],
    },
    parts: [
      [L('Een band opbouwen', 'Build a bond'), L('Help eerst echt, en zoek wat jullie echt delen.', 'Help for real first, and find what you really share.')],
      [L('Twijfel wegnemen', 'Take away doubt'), L('Laat zien wat collega’s doen en wie er verstand van heeft.', 'Show what colleagues do and who knows about it.')],
      [L('In beweging komen', 'Get moving'), L('Vraag een toezegging, hardop. Noem alleen een grens die echt bestaat.', 'Ask for a promise, out loud. Only name a limit that is real.')],
    ],
    work: L('Als aanvoerder wil je dat iedereen komt trainen. In de kleedkamer vraag je elke speler hardop welke avond lukt. Wie iets toezegt, komt eerder.', 'As captain you want everyone at training. In the changing room you ask each player out loud which evening works. Whoever promises is more likely to come.'),
  },

  'pm.lead.influence.map': {
    shape: 'quad',
    name: L('Invloed en houding', 'Influence and stance'),
    own: true,
    by: L('Eigen tekening van een stakeholderkaart', 'Our own drawing of a stakeholder map'),
    alt: L('Invloed omhoog, houding van tegen naar voor. Boven in het midden: neutraal met veel invloed, die win je eerst.', 'Influence upwards, stance from against to for. Top middle: neutral with high influence, the one to win first.'),
    draw: {
      y: L('Invloed', 'Influence'), x: L('Houding', 'Stance'), on: -1,
      mark: L('neutraal: win eerst', 'neutral: win first'),
      cells: [L('tegen: draait zelden als eerste', 'against: rarely turns first'), L('voor: die heb je al', 'for: already with you'), L('tegen: later', 'against: later'), L('voor: later', 'for: later')],
    },
    parts: [
      [L('Neutraal: win eerst', 'Neutral: win first'), L('Nog te bewegen, en anderen luisteren naar hen.', 'Can still be moved, and others listen to them.')],
      [L('Tegen: draait zelden als eerste', 'Against: rarely turns first'), L('Luister wel: soms heeft een criticus een punt.', 'Do listen: sometimes a critic has a point.')],
      [L('Voor: die heb je al', 'For: already with you'), L('Vraag hun mee te denken.', 'Ask them to think along.')],
      [L('Tegen: later, voor: later', 'Against: later, for: later'), L('Zij hebben weinig invloed.', 'They have little influence.')],
    ],
    work: L('Je wilt sneller omstellen in een fabriek. De productiemanager is voor, de oudste operator fel tegen. Een gerespecteerde ploegleider twijfelt nog: met haar praat je eerst.', 'You want faster changeovers in a factory. The production manager is for it, the oldest operator strongly against. A respected shift lead still doubts: you talk to her first.'),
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
      [L('Situatie', 'Situation'), L('Wanneer en waar? Noem één moment.', 'When and where? Name one moment.')],
      [L('Gedrag', 'Behaviour'), L('Wat had een camera opgenomen? Niet raden waarom.', 'What would a camera have recorded? Do not guess why.')],
      [L('Impact', 'Impact'), L('Wat was het effect? Op jou, het team of het resultaat.', 'What was the effect? On you, the team or the result.')],
    ],
    work: L('Als aanvoerder zeg je: “Dinsdag na de oefenwedstrijd (S) liep je meteen weg (G). Twee nieuwe spelers dachten dat ze iets fout hadden gedaan (I).”', 'As captain you say: “On Tuesday, after the practice match (S), you walked off at once (B). Two new players thought they had done something wrong (I).”'),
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
    // our own words in the boxes; Scott's names, which the lesson and its questions use, once each on the back (design, section 5)
    parts: [
      [L('Eerlijk en met zorg', 'Honest and caring'), L('Radical Candor: zorg voor de ander en zeggen wat niet werkt.', 'Radical Candor: care for the other and saying what is not working.')],
      [L('Zorg, maar je zwijgt', 'Care, but silent'), L('Scott noemt dit ruïneuze empathie: aardig, maar niemand leert ervan.', 'Scott calls this Ruinous Empathy®: kind, but nobody learns from it.')],
      [L('Hard, zonder zorg', 'Harsh, no care'), L('Botte agressie: voelt als een aanval.', 'Obnoxious Aggression®: feels like an attack.')],
      [L('Geen van beide', 'Neither'), L('Manipulatieve onoprechtheid: vleien, en klagen achter iemands rug.', 'Manipulative Insincerity®: flattering, and complaining behind someone’s back.')],
      [L('Let op', 'Note'), L('Weinig onderzoek. Geen vrijbrief om bot te zijn.', 'Little research. No licence to be rude.')],
    ],
    work: L('Een teamleider zegt tegen een nieuwe planner: “Ik wil dat je slaagt. In je plan mist twee keer de omsteltijd. Lopen we het samen na?”', 'A team leader tells a new planner: “I want you to succeed. Your plan leaves out the changeover time twice. Shall we check it together?”'),
  },

  'pm.lead.difficult.three': {
    shape: 'iceberg',
    name: L('Drie gesprekken in één', 'Three conversations in one'),
    by: L('Stone, Patton en Heen, Difficult Conversations (1999); de ijsberg is onze tekening', 'Stone, Patton and Heen, Difficult Conversations (1999); the iceberg is our drawing'),
    source: 'https://www.beyondintractability.org/bksum/stone-difficult',
    alt: L('IJsberg: boven water het gesprek over wat er gebeurde, onder water het gevoelsgesprek en het identiteitsgesprek.', 'Iceberg: above water the what-happened conversation, below water the feelings and the identity conversation.'),
    draw: {
      over: L('boven water', 'above water'), under: L('onder water', 'below water'),
      above: { label: L('Wat er gebeurde', 'What happened'), note: L('wie heeft gelijk?', 'who is right?') },
      below: [
        { label: L('Gevoel', 'Feelings'), note: L('boosheid, schaamte', 'anger, embarrassment') },
        { label: L('Identiteit', 'Identity'), note: L('ben ik competent?', 'am I competent?') },
      ],
    },
    parts: [
      [L('Wat er gebeurde', 'What happened'), L('Boven water: hierover praten jullie. Wie heeft gelijk?', 'Above water: this is what you talk about. Who is right?')],
      [L('Gevoel', 'Feelings'), L('Onder water: het speelt mee, ook als niemand het zegt.', 'Below water: it plays a part, even if nobody says so.')],
      [L('Identiteit', 'Identity'), L('Ook onder water: wat het gesprek over jou lijkt te zeggen.', 'Also below water: what the conversation seems to say about you.')],
    ],
    work: L('Een ervaren operator volgt je werkinstructie niet. Hij praat over de stappen en klinkt geërgerd. Jij denkt vooral: neemt hij mij wel serieus?', 'An experienced operator does not follow your work instruction. He talks about the steps and sounds annoyed. You mainly think: does he take me seriously?'),
  },

  'pm.lead.triggers.three': {
    shape: 'steps',
    name: L('Drie triggers', 'Three triggers'),
    by: L('Douglas Stone en Sheila Heen, Thanks for the Feedback (2014)', 'Douglas Stone and Sheila Heen, Thanks for the Feedback (2014)'),
    source: 'https://www.pon.harvard.edu/daily/conflict-resolution/learning-from-feedback-without-losing-your-mind/',
    alt: L('Drie blokken met pijlen: van de gever via de boodschap naar jou. Bij elk staat de trigger die daar afgaat.', 'Three blocks with arrows: from the giver through the message to you. Each has the trigger that goes off there.'),
    draw: {
      steps: [
        { label: L('De gever', 'The giver'), ask: L('Relatietrigger: “wie ben jij?”', 'Relationship trigger: “who are you?”') },
        { label: L('De boodschap', 'The message'), ask: L('Waarheidstrigger: “dat klopt niet”', 'Truth trigger: “that’s wrong”') },
        { label: L('Jij', 'You'), ask: L('Identiteitstrigger: “ik ben slecht in mijn werk”', 'Identity trigger: “I’m bad at my job”') },
      ],
    },
    parts: [
      [L('De gever', 'The giver'), L('Relatietrigger: “wie ben jij?” Je reageert op wie het zegt.', 'Relationship trigger: “who are you?” You react to who says it.')],
      [L('De boodschap', 'The message'), L('Waarheidstrigger: “dat klopt niet”. Je reageert op de inhoud.', 'Truth trigger: “that’s wrong”. You react to the content.')],
      [L('Jij', 'You'), L('Identiteitstrigger: “ik ben slecht in mijn werk”. Je voelt je zelf geraakt.', 'Identity trigger: “I’m bad at my job”. You feel hit yourself.')],
    ],
    work: L('Een monteur zegt dat jouw actielijst niet klopt. Jij denkt: die zit nooit in het overleg. Vraag eerst wat hij precies zag, en oordeel daarna.', 'A fitter says your action list is wrong. You think: he is never in the meeting. First ask what exactly he saw, and judge after that.'),
  },

  'pm.lead.listen.pies': {
    shape: 'stack',
    name: L('MORE PIES', 'MORE PIES'),
    by: L('Naar een ezelsbrug van de FBI voor crisisonderhandeling; hier deels met andere woorden, voor adviesgesprekken', 'After an FBI memory aid for crisis negotiation; here partly with other words, for client conversations'),
    source: 'https://www.blackswanltd.com/the-edge/just-talk-to-him',
    alt: L('Beginletters onder elkaar. MORE: mood, open vragen, reflecteren, empathie. PIES: parafraseren, inquiry, experience, silence.', 'First letters under each other. MORE: mood, open questions, reflecting, empathy. PIES: paraphrasing, inquiry, experience, silence.'),
    draw: {
      split: true, letters: true,
      groups: [
        { items: [L('Mood', 'Mood'), L('Open vragen', 'Open questions'), L('Reflecteren', 'Reflecting'), L('Empathie', 'Empathy')] },
        { items: [L('Parafraseren', 'Paraphrasing'), L('Inquiry', 'Inquiry'), L('Experience', 'Experience'), L('Silence', 'Silence')] },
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
    shape: 'stairs',
    name: L('Verbeterkata', 'Improvement kata'),
    by: L('Mike Rother, Toyota Kata (2009)', 'Mike Rother, Toyota Kata (2009)'),
    source: 'https://public.websites.umich.edu/~jmondisa/TK/KATA_Files/IK_Reference_Guide.pdf',
    alt: L('Trap van de huidige toestand naar de doeltoestand. De treden ertussen zijn onbekend; een pijl wijst verder, in de richting.', 'Stairs from the current condition to the target condition. The treads between are unknown; an arrow points on, in the direction.'),
    draw: { goal: L('Richting', 'Direction'), now: L('Huidige toestand', 'Current condition'), target: L('Doeltoestand', 'Target condition'), way: L('Experiment', 'Experiment') },
    parts: [
      [L('1. Richting', '1. Direction'), L('De uitdaging op lange termijn.', 'The long-term challenge.')],
      [L('2. Huidige toestand', '2. Current condition'), L('Hoe het nu echt werkt: gemeten, niet aangenomen.', 'How it really works now: measured, not assumed.')],
      [L('3. Doeltoestand', '3. Target condition'), L('Hoe het straks moet werken, op een datum dichtbij.', 'How it should work soon, by a date close by.')],
      [L('4. Experiment', '4. Experiment'), L('De treden met een vraagteken ken je nog niet. Je vindt ze één voor één.', 'You do not know the treads with a question mark yet. You find them one by one.')],
    ],
    work: L('Op een inpaklijn wil je minder stilstand. Je meet een week de stops, kiest een doel voor over drie weken en probeert elke dag één aanpassing.', 'On a packing line you want less downtime. You measure the stops for a week, pick a target three weeks ahead and try one change each day.'),
  },

  'pm.lead.kata.roles': {
    shape: 'steps',
    name: L('Vijf coachingsvragen', 'Five coaching questions'),
    by: L('Mike Rother, Toyota Kata (2009); de vragen zijn ingekort', 'Mike Rother, Toyota Kata (2009); the questions are shortened'),
    source: 'https://en.wikipedia.org/wiki/Toyota_Kata',
    alt: L('Vijf vragen onder elkaar in vaste volgorde: doeltoestand, nu, obstakel, volgende stap en leren.', 'Five questions under each other in a fixed order: target, now, obstacle, next step and learning.'),
    draw: {
      steps: [
        { label: L('Doel', 'Target'), ask: L('Wat is de doeltoestand?', 'What is the target condition?') },
        { label: L('Nu', 'Now'), ask: L('Wat is de huidige toestand?', 'What is the actual condition now?') },
        { label: L('Obstakel', 'Obstacle'), ask: L('Aan welke werk je nu?', 'Which one are you addressing now?') },
        { label: L('Volgende stap', 'Next step'), ask: L('Wat is je volgende stap? Wat verwacht je?', 'What is your next step? What do you expect?') },
        { label: L('Leren', 'Learning'), ask: L('Wanneer kunnen we gaan kijken?', 'When can we go and see?') },
      ],
    },
    parts: [
      [L('Tussen 2 en 3', 'Between 2 and 3'), L('Kijk terug op de vorige stap: wat verwachtte je, en wat gebeurde er?', 'Look back at the last step: what did you expect, and what happened?')],
      [L('Obstakel', 'Obstacle'), L('Kies er één tegelijk.', 'Pick one at a time.')],
      [L('Volgende stap en leren', 'Next step and learning'), L('Zeg vooraf wat je verwacht. Wanneer kunnen we gaan kijken? Van het verschil leer je.', 'Say beforehand what you expect. When can we go and see? You learn from the difference.')],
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
      [L('Instrueren', 'Directing'), L('Zeg wat en hoe, en kijk vaak mee.', 'Say what and how, and check often.')],
      [L('Coachen', 'Coaching'), L('Blijf sturen, maar leg uit en vraag.', 'Keep steering, but explain and ask.')],
      [L('Steunen', 'Supporting'), L('Help besluiten, stuur weinig.', 'Help decide, steer little.')],
      [L('Delegeren', 'Delegating'), L('De taak is van de ander.', 'The task is theirs.')],
      [L('Let op', 'Note'), L('Populair, maar met weinig steun uit onderzoek.', 'Popular, but with little support from research.')],
    ],
    work: L('Een ervaren monteur stelt voor het eerst een lasrobot in: je geeft hem duidelijke stappen. Bij gewone storingen laat je hem zijn gang gaan.', 'An experienced fitter sets up a welding robot for the first time: you give him clear steps. With usual breakdowns you leave him to it.'),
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
      [L('Let op', 'Note'), L('De volgorde klopt niet altijd. De lijn is onze schets, geen meting.', 'The order does not always hold. The line is our sketch, not a measurement.')],
    ],
    work: L('Je voegt twee ploegen samen op een nieuwe lijn. Na een rustige week ontstaat ruzie over wie omstelt. Je plant een uur om afspraken te maken.', 'You merge two crews on a new line. After a quiet week a row starts about who does the changeover. You book an hour to make agreements.'),
  },

  'pm.lead.teams.pyramid': {
    shape: 'funnel',
    name: L('Piramide van Lencioni', 'Lencioni’s pyramid'),
    by: L('Patrick Lencioni, The Five Dysfunctions of a Team (2002). Hij noemt per laag wat er misgaat', 'Patrick Lencioni, The Five Dysfunctions of a Team (2002). He names what goes wrong in each layer'),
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
      [L('Aanspreken en resultaat', 'Accountability and results'), L('Teamleden houden elkaar aan afspraken. Dat geeft resultaat.', 'Team members hold each other to agreements, and results follow.')],
      [L('Let op', 'Note'), L('Uit een bedrijfsverhaal, met weinig hard onderzoek.', 'From a business story, with little hard research.')],
    ],
    work: L('In je hockeyteam zegt niemand dat de warming-up te kort is. Jij geeft als aanvoerder eerst zelf een fout toe. Dan durven anderen ook.', 'In your hockey team nobody says the warm-up is too short. As captain you first admit a mistake yourself. Then others dare to.'),
  },

  'pm.lead.safety.zones': {
    shape: 'quad',
    name: L('Veiligheid en normen', 'Safety and standards'),
    by: L('Amy Edmondson, The Fearless Organization (2018)', 'Amy Edmondson, The Fearless Organization (2018)'),
    // the book itself, in an excerpt: https://www.strategy-business.com/article/How-Fearless-Organizations-Succeed
    source: 'https://whichframework.org/frameworks/psychological-safety.html',
    alt: L('Vier vakken: veiligheid omhoog, normen naar rechts. Boven comfortzone en leerzone, onder apathiezone en angstzone.', 'Four boxes: safety upwards, standards to the right. Comfort and learning zone on top, apathy and anxiety zone below.'),
    draw: {
      y: L('Veiligheid', 'Safety'), x: L('Normen', 'Standards'), on: 1,
      cells: [L('Comfortzone', 'Comfort zone'), L('Leerzone', 'Learning zone'), L('Apathiezone', 'Apathy zone'), L('Angstzone', 'Anxiety zone')],
    },
    parts: [
      [L('Veiligheid', 'Safety'), L('Durf je een fout of zorg te noemen?', 'Do you dare to name a mistake or worry?')],
      [L('Normen', 'Standards'), L('Hoe veeleisend de doelen zijn.', 'How demanding the goals are.')],
      [L('Angst en apathie', 'Anxiety and apathy'), L('Mensen houden hun mond, of er nu veel of weinig van hen wordt gevraagd.', 'People keep quiet, whether much or little is asked of them.')],
      [L('Comfort en leren', 'Comfort and learning'), L('Ze praten wel. Liggen de normen ook hoog, dan leren ze ervan.', 'They do speak up. If the standards are high too, they learn from it.')],
    ],
    work: L('Op een assemblagelijn zwijgen operators over fouten, terwijl het doel streng is. Je vraagt de teamleider om eerst een eigen fout te noemen.', 'On an assembly line operators keep quiet about mistakes while the target is strict. You ask the team leader to name a mistake of his own first.'),
  },
};
