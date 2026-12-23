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
