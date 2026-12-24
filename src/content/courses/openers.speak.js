// Level openers for the speak subject (v19 pilot): a short card shown the first time a learner
// opens a lesson at Werkkennis (2), Gevorderd (3) or Expert (4) in a topic. Basis has the module
// intro, so there is no level 1. Topic key: '<moduleId>/<topicId>', as in the other subjects.
// Two to four sentences, no colons, no numbers from the lesson, at most 320 characters per language
// (tests/openers.test.js, validate.js checkOpeners). Only written topics have openers.
export default {
  'speak.words/short': {
    2: {
      nl: 'Van één zin ga je bij Werkkennis naar een hele update. Je kiest wat eruit kan en hoort in je eigen opname of het korter werd. Praat niet sneller, haal iets weg.',
      en: 'From one sentence you move to a whole update at Working knowledge. You choose what can go and hear in your own recording whether it got shorter. Do not talk faster, take something out.',
    },
    3: {
      nl: 'Op Gevorderd kies je per luisteraar. Een manager moet met dezelfde waarneming iets anders dan de ploeg. Je leert ook wat je nooit weglaat.',
      en: 'At Advanced you choose for each listener. A manager needs something else from the same observation than the shift does. You also learn what you never leave out.',
    },
    4: {
      nl: 'Kort zijn wordt lastig als het nieuws maar half goed is. Daarover gaat Expert. Je weegt wat je nu zegt en wat later, zonder een verkeerd beeld te geven.',
      en: 'Being brief gets hard when the news is only half good. That is what Expert is about. You weigh what to say now and what later, without giving a wrong picture.',
    },
  },
  'speak.words/assert': {
    2: {
      nl: 'Op Werkkennis vraag en weiger je hardop. Je oefent een zin die de ander niet kan missen, en de stilte erna. In je opname hoor je of je die stilte volhield.',
      en: 'At Working knowledge you ask and refuse out loud. You practise a sentence the other person cannot miss, and the silence after it. In your recording you hear whether you held that silence.',
    },
    3: {
      nl: 'Op Gevorderd komt er druk bij. De ander vraagt door, en jij kiest of je blijft staan, ruilt of je antwoord aanpast. Je oefent met wat de ander dan zegt.',
      en: 'At Advanced the pressure goes up. The other person pushes, and you choose whether to hold, trade or change your answer. You practise with what they say next.',
    },
    4: {
      nl: 'Op Expert sta je als captain tegenover je eigen vrienden. Het besluit ligt vast, hoe je het brengt kies je zelf. Je oefent ook wat je zegt als je te hard was.',
      en: 'At Expert you are the captain facing your own friends. The decision is fixed, how you bring it is up to you. You also practise what to say when you were too hard.',
    },
  },
  'speak.words/hedges': {
    2: {
      nl: 'Op Werkkennis gaat het om je eigen gewoonte. Je neemt jezelf op, zoekt het woord dat steeds terugkomt en probeert het zonder. Eén keer minder is al winst.',
      en: 'At Working knowledge it is about your own habit. You record yourself, find the word that keeps coming back and try without it. Once less is already a gain.',
    },
    3: {
      nl: 'Niet elk voorbehoud hoeft weg. Op Gevorderd leer je welke kloppen en nodig zijn, en kies je wanneer je stevig praat en wanneer je ruimte laat.',
      en: 'Not every hedge has to go. At Advanced you learn which ones are true and needed, and you choose when to speak firmly and when to leave room.',
    },
    4: {
      nl: 'Iemand die hoger staat wil zekerheid die jij niet hebt. Op Expert zeg je eerlijk wat je weet en wat niet, en houd je dat vol als de ander aandringt.',
      en: 'Someone senior wants certainty you do not have. At Expert you say honestly what you know and what you don’t, and you keep to that when they push.',
    },
  },
  'speak.words/disagree': {
    2: {
      nl: 'Na oneens zijn volgt op Werkkennis feedback geven. Je zegt wat er gebeurde, wat het effect was en wat je vraagt, in een paar zinnen en hardop.',
      en: 'After disagreeing comes giving feedback, at Working knowledge. You say what happened, what the effect was and what you ask, in a few sentences and out loud.',
    },
    3: {
      nl: 'Vraag je het, of zeg je het? Op Gevorderd hangt dat af van wie wat weet en hoeveel tijd er is. Past je keuze niet, dan leer je openlijk wisselen.',
      en: 'Do you ask, or do you tell? At Advanced that depends on who knows what and how much time there is. If your choice does not fit, you learn to switch openly.',
    },
    4: {
      nl: 'Nieuws dat niemand wil horen, breng je op Expert. De zin zelf is kort. Het lastigste komt na de reactie, en dat oefen je hier.',
      en: 'At Expert you bring news nobody wants to hear. The sentence itself is short. The hard part comes after the reaction, and that is what you practise here.',
    },
  },
  // speak.structure: scripts/speakwire.mjs
  'speak.structure/answer': {
    2: { nl: 'Eén zin is soms te weinig. Op Werkkennis bouw je er een hele mening omheen die je zonder papier kunt brengen. Je oefent hem hardop, op de klok.', en: 'One sentence is sometimes not enough. At Working knowledge you build a whole opinion around it that you can give without notes. You practise it out loud, on the clock.' },
    3: { nl: 'Niet elke vraag wil dezelfde volgorde. Op Gevorderd luister je naar wat de ander wil weten en kies je daarna pas hoe je begint. Soms is een gewoon antwoord genoeg.', en: 'Not every question wants the same order. At Advanced you listen for what the other person wants to know, and only then choose how to begin. Sometimes a plain answer is enough.' },
    4: { nl: 'Een MT heeft weinig tijd en moet iets kunnen beslissen. Op Expert bouw je een update die op een besluit uitkomt. Je oefent ook wat je doet als iemand je halverwege onderbreekt.', en: 'A management team has little time and has to be able to decide something. At Expert you build an update that leads to a decision. You also practise what to do when someone cuts in halfway.' },
  },
  'speak.structure/explain': {
    2: { nl: 'Een goed beeld helpt pas echt als de ander het in zijn eigen werk ziet. Op Werkkennis neem je je uitleg mee naar de vloer. Aan het eind weet hij wat er vandaag voor hem verandert.', en: 'A good picture only really helps once the other person sees it in their own work. At Working knowledge you take your explanation to the shop floor. By the end they know what changes for them today.' },
    3: { nl: 'De één geef je te veel uitleg, de ander te weinig. Op Gevorderd vraag je eerst wat iemand al weet. Daarna laat je hem je uitleg gebruiken, want knikken zegt weinig.', en: 'You give one person too much explanation and another too little. At Advanced you first ask what someone already knows. Then you let them use your explanation, because a nod says little.' },
    4: { nl: 'Wie een keuze uitlegt, heeft vaak al een voorkeur. Op Expert leg je de opties eerlijk naast elkaar, ook die je niet wilt. Daarna zeg je wat je adviseert en wat dat kost.', en: 'Whoever explains a choice often has a favourite already. At Expert you put the options side by side fairly, including the one you do not want. Then you say what you advise and what it costs.' },
  },
  'speak.structure/story': {
    2: { nl: 'Een verhaal over je werk moet laten horen wat jij deed. Op Werkkennis vertel je er een dat echt gebeurd is. Je zegt eerlijk wat van jou was en wat van het team.', en: 'A story about your work has to let people hear what you did. At Working knowledge you tell one that really happened. You say honestly what was yours and what was the team’s.' },
    3: { nl: 'Een verhaal wordt zelden beter van meer details. Op Gevorderd kies je wat je punt draagt en laat je de rest weg. Soms werkt een cijfer beter, en ook dat leer je zien.', en: 'A story rarely gets better with more details. At Advanced you choose what carries your point and leave out the rest. Sometimes a figure works better, and you learn to see that too.' },
    4: { nl: 'Met een goed verhaal kun je een groep in beweging krijgen. Op Expert vertel je er zo een en vraag je daarna om een stap. Je leert ook van wie een verhaal is, en wat je zegt als het niet blijkt te kloppen.', en: 'A good story can get a group moving. At Expert you tell one like that and then ask for a step. You also learn whose story it is, and what to say when it turns out to be wrong.' },
  },
  'speak.structure/present': {
    2: { nl: 'Je punten staan er, maar de stap ertussen hapert vaak. Op Werkkennis maak je van die stap een zin die het vorige punt afrondt en het volgende aankondigt. Dan mag er best even een stilte vallen.', en: 'Your points are there, but the step between them often falters. At Working knowledge you turn that step into a sentence that closes one point and announces the next. After that a short silence does no harm.' },
    3: { nl: 'Wie ja moet zeggen, wil eerst weten wat het hem oplevert. Op Gevorderd bouw je een voorstel rond zijn probleem, niet rond jouw idee. Je eindigt met een stap die hij meteen kan zetten.', en: 'Whoever has to say yes first wants to know what it brings him. At Advanced you build a proposal around his problem, not around your idea. You end with a step he can take right away.' },
    4: { nl: 'Het overleg loopt uit en je krijgt nog maar de helft van je tijd. Op Expert beslis je ter plekke wat blijft en wat je nastuurt. Sneller praten helpt dan niet.', en: 'The meeting runs over and you get only half your time. At Expert you decide on the spot what stays and what you send afterwards. Talking faster does not help then.' },
  },
  // end of speak.structure
  // speak.pressure: scripts/speakwire.mjs
  'speak.pressure/nerves': {
    2: { nl: 'Beginnen is vaak het spannendst. Op Werkkennis leg je twee zinnen klaar en een paar kleine handelingen ervoor. Je oefent ook wat je doet als iemand je meteen onderbreekt.', en: 'Starting is often the most nerve-racking part. At Working knowledge you get two sentences ready, and a few small actions before them. You also practise what to do when someone interrupts you right away.' },
    3: { nl: 'Iedereen is weleens midden in een zin de draad kwijt. Op Gevorderd leer je drie wegen terug, en welke bij de zaal past. Daarna haalt iemand je hardop uit je verhaal en vind je de weg terug.', en: 'Everyone loses the thread in the middle of a sentence sometimes. At Advanced you learn three ways back, and which one suits the room. Then someone pulls you out of your story, out loud, and you find your way back.' },
    4: { nl: 'Soms zitten er drie grote momenten in één dag. Op Expert kies je waar je voorbereiding naartoe gaat en sluit je het ene moment af voor het volgende begint. Ook als het eerste slecht ging.', en: 'Sometimes one day holds three big moments. At Expert you choose where your preparation goes, and you close one moment before the next begins. Also when the first one went badly.' },
  },
  'speak.pressure/quick': {
    2: { nl: 'Soms heb je een paar tellen nodig voor je antwoord. Op Werkkennis vraag je die tijd eerlijk, met een korte stilte of met de kern van de vraag. Een compliment voor de vraag heb je dan niet nodig.', en: 'Sometimes you need a few seconds before you answer. At Working knowledge you take that time honestly, with a short silence or with the core of the question. You don’t need a compliment about the question for that.' },
    3: { nl: 'Een antwoord met een vorm is makkelijker te volgen, ook als je het ter plekke bedenkt. Op Gevorderd kies je die vorm bij één woord uit de vraag. Past hij halverwege niet meer, dan laat je hem los.', en: 'An answer with a shape is easier to follow, also when you make it up on the spot. At Advanced you choose that shape by one word in the question. If it stops fitting halfway, you let it go.' },
    4: { nl: 'Op een borrel kijkt ineens iedereen naar jou. Op Expert leer je een kort praatje te houden dat je niet had voorbereid. Je vraagt je eerst af of dit wel jouw moment is.', en: 'At a farewell drink everyone suddenly looks at you. At Expert you learn to give a short talk that you had not prepared. First you ask yourself whether this is your moment at all.' },
  },
  'speak.pressure/hard': {
    2: { nl: 'Niet elke onderbreking vraagt om een antwoord. Op Werkkennis leer je rustig je zin af te maken, of het woord met opzet weg te geven en het daarna terug te nemen. In de laatste oefening komt er echt iemand tussen.', en: 'Not every interruption needs an answer. At Working knowledge you learn to finish your sentence calmly, or to give the floor away on purpose and take it back afterwards. In the last exercise someone really does cut in.' },
    3: { nl: 'In sommige vragen zit al een oordeel. Op Gevorderd hoor je wat een vraag voor waar aanneemt, en zeg je dat zonder te ontwijken. Wat klopt, geef je gewoon toe.', en: 'Some questions already hold a verdict. At Advanced you hear what a question takes for granted, and you say so without dodging. What is true, you simply grant.' },
    4: { nl: 'Je staat voor een volle zaal en weet het antwoord niet. Op Expert zeg je wat je weet, wat je denkt en wat je nog niet weet. Je leert ook horen wanneer een vraag eigenlijk over vertrouwen gaat.', en: 'You stand in front of a full room and don’t know the answer. At Expert you say what you know, what you think and what you don’t know yet. You also learn to hear when a question is really about trust.' },
  },
  'speak.pressure/defend': {
    2: { nl: 'Wie alleen zijn eigen kant kent, schrikt van een goed tegenargument. Op Werkkennis vertel je de andere kant zo goed dat een tegenstander zou knikken. Daarna zoek je de zwakke plek in je eigen verhaal.', en: 'If you only know your own side, a good counterargument catches you out. At Working knowledge you tell the other side so well that an opponent would nod. Then you look for the weak spot in your own case.' },
    3: { nl: 'Sommige bezwaren kloppen gewoon. Op Gevorderd kies je welk punt je toegeeft en welk je weerlegt. Daarna kom je terug bij wat jij vindt.', en: 'Some objections are simply right. At Advanced you choose which point you grant and which you answer. After that you come back to what you think.' },
    4: { nl: 'Je bent het oneens met iemand die hoger zit dan jij. Op Expert bepaal je vooraf waardoor je van gedachten zou veranderen, en je laat de ander zijn gezicht houden. Een bevinding die waar is, geef je niet weg.', en: 'You disagree with someone who ranks above you. At Expert you decide beforehand what would change your mind, and you let the other person save face. A finding that is true, you don’t give away.' },
  },
  // end of speak.pressure
  // speak.talk: scripts/speakwire.mjs
  'speak.talk/listen': {
    2: { nl: 'Wie iets vertelt, zegt meestal ook wat het met hem doet. Op Werkkennis hoor je dat tweede stuk en geef je het in een paar woorden terug. Een oplossing hoeft er nog niet bij.', en: 'People who tell you something usually also say what it does to them. At Working knowledge you hear that second part and give it back in a few words. No solution is needed yet.' },
    3: { nl: 'Achter een bezwaar zit soms iets wat de ander niet meteen zegt. Op Gevorderd leer je kiezen waarop je antwoordt, en vraag je naar de zorg in plaats van hem te raden. Je leert ook wanneer je het beter laat liggen.', en: 'Behind an objection there is sometimes something the other person doesn’t say right away. At Advanced you learn to choose what you answer, and you ask about the worry instead of guessing it. You also learn when to leave it alone.' },
    4: { nl: 'In een groep hoor je vooral wie er praat. Op Expert let je op wie er zwijgt en op wat niemand noemt. Je nodigt iemand uit op een manier waarop hij ook nee kan zeggen.', en: 'In a group you mostly hear the people who talk. At Expert you notice who stays silent and what nobody mentions. You invite someone in a way that lets him say no.' },
  },
  'speak.talk/ask': {
    2: { nl: 'Een goede vraag staat zelden op je lijst. Op Werkkennis maak je je volgende vraag van een woord dat de ander net zei. Daarvoor moet je wel hebben geluisterd.', en: 'A good question is rarely on your list. At Working knowledge you make your next question from a word the other person just said. For that you do need to have listened.' },
    3: { nl: 'Met dezelfde vragen in een andere volgorde krijg je een ander gesprek. Op Gevorderd ga je van breed naar precies en controleer je aan het eind. Bij gevaar of haast begin je juist precies.', en: 'The same questions in another order give you another conversation. At Advanced you go from wide to narrow and check at the end. With danger or in a hurry you start narrow instead.' },
    4: { nl: 'Sommige vragen wil niemand aan de baas stellen. Op Expert zeg je eerst waarom je het vraagt, stel je één vraag en ben je dan stil. Je oefent ook wat je doet met een half antwoord.', en: 'Some questions nobody wants to ask the boss. At Expert you first say why you ask, put one question and then stay quiet. You also practise what to do with half an answer.' },
  },
  'speak.talk/contact': {
    2: { nl: 'Een gesprek beginnen is één ding, het gaande houden en stoppen een ander. Op Werkkennis geef je de ander iets om op door te gaan. En je leert weggaan met één vriendelijke zin en een reden die klopt.', en: 'Starting a conversation is one thing, keeping it going and stopping it another. At Working knowledge you give the other person something to pick up. And you learn to leave with one friendly sentence and a reason that is true.' },
    3: { nl: 'Bij een machine praat je anders dan bij de lift. Op Gevorderd lees je eerst de plek en wat iemands handen doen. Zelf blijf je op beide plekken dezelfde.', en: 'You talk differently next to a machine than by the lift. At Advanced you first read the place and what someone’s hands are doing. You yourself stay the same person in both places.' },
    4: { nl: 'Een praatje met een klant kan over werk gaan, maar dat hoeft niet. Op Expert maak je die stap hoorbaar, of je maakt hem vandaag niet. Je leert ook wanneer gezelligheid een truc wordt.', en: 'A chat with a client can turn to work, but it doesn’t have to. At Expert you make that step out loud, or you don’t make it today. You also learn when friendliness turns into a trick.' },
  },
  'speak.talk/tension': {
    2: { nl: 'Een idee van de vloer heeft bijna altijd een bruikbaar deel. Op Werkkennis zoek je dat eerst en zet je er iets bij. Pas daarna noem je het probleem, als vraag voor jullie samen.', en: 'An idea from the floor nearly always has a useful part. At Working knowledge you look for that first and add something to it. Only then do you name the problem, as a question for the two of you.' },
    3: { nl: 'Twee mensen worden fel en iedereen kijkt naar jou. Op Gevorderd kies je wat deze minuut nodig heeft, zoals trager praten, teruggeven wat je hoort of even stoppen. Je leert ook waar kalmeren ophoudt.', en: 'Two people get heated and everyone looks at you. At Advanced you choose what this minute needs, such as slowing down, giving back what you hear or taking a break. You also learn where calming down stops.' },
    4: { nl: 'Een overleg dwaalt af, en soms is dat juist het echte onderwerp. Op Expert weeg je dat eerst. Daarna breng je de groep terug zonder dat iemand zich afgekapt voelt.', en: 'A meeting wanders off, and sometimes that turns out to be the real subject. At Expert you weigh that first. Then you bring the group back without anyone feeling cut off.' },
  },
  // end of speak.talk
  'speak.voice/pace': {
    2: {
      nl: 'Op Werkkennis ga je van weten naar doen. Je oefent stilte in plaats van het eh, en je zet haar op de plek waar het ertoe doet. Daarna hoor je het zelf terug.',
      en: 'At Working knowledge you move from knowing to doing. You practise silence in place of the um, and you put it where it matters. Afterwards you hear it back yourself.',
    },
    3: {
      nl: 'Op Gevorderd kies je zelf wanneer je vlot gaat en wanneer je afremt. Dat maakt je update beter te volgen. Je ontdekt ook wat wachten na een vraag met een kamer doet.',
      en: 'At Advanced you choose for yourself when to go brisk and when to slow down. That makes your update easier to follow. You also find out what waiting after a question does to a room.',
    },
    4: {
      nl: 'Op Expert weeg je wanneer stilte werkt en wanneer niet. Je houdt rekening met wie luistert en hoe, en met wat je op een zware dag volhoudt. Het antwoord is een keuze, geen regel.',
      en: 'At Expert you weigh when silence works and when it does not. You take account of who is listening and how, and of what you can sustain on a heavy day. The answer is a choice, not a rule.',
    },
  },
  'speak.voice/pitch': {
    2: {
      nl: 'Werkkennis draait om het woord dat telt. Je laat je stem erop bewegen en hoort hoe dezelfde zin met een andere klemtoon iets anders zegt. Oefen het daarna met je eigen opname erbij.',
      en: 'Working knowledge is about the word that matters. You let your voice move on it and hear how the same sentence says something else with a different stress. Then practise it with your own recording beside you.',
    },
    3: {
      nl: 'Gevorderd gaat over hoe je zinnen eindigen. Een dalend einde klinkt als een besluit en een stijgend einde als een vraag. Oefen zinnen die af klinken, zonder harder te worden.',
      en: 'Advanced is about how your sentences end. A falling end sounds like a decision and a rising end like a question. Practise sentences that sound finished, without getting louder.',
    },
    4: {
      nl: 'Expert draait om bewust kiezen, ook als je zenuwachtig bent. Je past je melodie aan de boodschap en aan de taal aan. Er is geen vaste regel, alleen een keuze per situatie.',
      en: 'Expert means choosing your melody on purpose, even when you are nervous. You fit it to the message and to the language. There is no fixed rule, only a choice per situation.',
    },
  },
  'speak.voice/breath': {
    2: {
      nl: 'Bij Werkkennis kies je vooraf waar je ademt en oefen je dat met een tekst. Zo wordt je warming-up een vaste gewoonte.',
      en: 'Once you reach Working knowledge, you choose beforehand where you breathe and practise it with a text. That turns your warm-up into a daily habit.',
    },
    3: {
      nl: 'Bij Gevorderd gaat het om je adem als het spannend wordt. Je leert een rustige uitademing en een herstart midden in een zin. Zo houd je je stem onder controle, ook als je hart klopt.',
      en: 'Your breath under tension is the subject at Advanced. You learn a calm exhale and a restart in the middle of a sentence. That keeps your voice under control, even when your heart is pounding.',
    },
    4: {
      nl: 'Bij Expert gaat het om je stem over een hele dag. Je plant rust, water en stille momenten in en je herkent signalen dat je stem overbelast is. Je weet ook wanneer je naar de huisarts gaat.',
      en: 'Your voice over a whole day is the subject at Expert. You plan rest, water and quiet moments, and you recognise signs that your voice is overloaded. You also know when to see your GP.',
    },
  },
  'speak.voice/clarity': {
    2: {
      nl: 'Werkkennis betekent hier dat het einde van je zin even helder blijft als het begin. Je oefent met overdrijven en met tongbrekers. Je kijkt ook hoe sterk je einden zijn.',
      en: 'Finishing clearly is the aim at Working knowledge, with the end of your sentence as clear as the start. You practise with exaggeration and with tongue twisters. You also check how strong your endings are.',
    },
    3: {
      nl: 'Gevorderd vraagt dat je je stem afstemt op de plek. Op de werkvloer, in een zaal en aan de telefoon is dat telkens iets anders. Je oefent dezelfde boodschap voor twee ruimtes.',
      en: 'Advanced asks you to fit your voice to the place. On the shop floor, in a hall and on the phone it is something different each time. You practise the same message for two rooms.',
    },
    4: {
      nl: 'Expert brengt alles samen tot één stem. Tempo, toonhoogte en volume werken samen, en je stemprofiel over weken laat zien wat je kunt bijsturen. Je kiest zelf twee punten om aan te werken.',
      en: 'Expert brings everything together into one voice. Pace, pitch and volume work together, and your voice profile over weeks shows what you can adjust. You choose two points to work on yourself.',
    },
  },
};
