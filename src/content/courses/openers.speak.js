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
      nl: 'Gevorderd draait om de luisteraar voor je. Dezelfde waarneming vraagt van een manager iets anders dan van een ploeg. Je leert ook wat je nooit weglaat.',
      en: 'Advanced is about the listener in front of you. The same observation asks something else of a manager than of a shift. You also learn what you never leave out.',
    },
    4: {
      nl: 'Kort zijn wordt lastig bij Expert, want het nieuws is maar half goed. Je weegt wat je nu zegt en wat later, zonder een verkeerd beeld te geven.',
      en: 'Being brief gets harder at Expert, because the news is only half good. You weigh what to say now and what later, without giving a wrong picture.',
    },
  },
  'speak.words/assert': {
    2: {
      nl: 'Vragen en weigeren doe je bij Werkkennis hardop. Je oefent een zin die de ander niet kan missen, en de stilte erna. Daarna hoor je of je hem heel liet.',
      en: 'Asking and refusing happen out loud at Working knowledge. You practise a sentence the other person cannot miss, and the silence after it. Then you hear whether you left it whole.',
    },
    3: {
      nl: 'Nu komt er druk bij, want dit is Gevorderd. De ander vraagt door en jij kiest of je blijft staan, ruilt of je antwoord aanpast. Je oefent dat op zijn zinnen.',
      en: 'Now pressure comes in, because this is Advanced. The other person pushes and you choose whether to hold, trade or change your answer. You practise that against their lines.',
    },
    4: {
      nl: 'Als captain sta je bij Expert tegenover mensen die je goed kent. Het besluit ligt vast, maar de vorm kies je. Ook herstellen hoort erbij.',
      en: 'As captain you face people you know well at Expert. The decision is fixed, but you choose the form. Putting things right is part of it too.',
    },
  },
  'speak.words/hedges': {
    2: {
      nl: 'Je eigen gewoonte is bij Werkkennis aan de beurt. Je neemt jezelf op, zoekt het woord dat terugkomt en probeert het nog eens. Kleine winst telt.',
      en: 'Your own habit gets its turn at Working knowledge. You record yourself, find the word that keeps coming back and try again. A small gain counts.',
    },
    3: {
      nl: 'Niet alles hoeft weg, en dat maakt dit Gevorderd. Sommige voorbehouden zijn waar en nodig. Je leert kiezen wanneer je stevig praat en wanneer je ruimte laat.',
      en: 'Not everything has to go, and that makes this Advanced. Some hedges are true and needed. You learn to choose when to speak firmly and when to leave room.',
    },
    4: {
      nl: 'Iemand die hoger staat wil zekerheid, en daarmee werk je bij Expert. Je houdt je antwoord eerlijk over wat je niet weet, ook als hij aandringt.',
      en: 'Someone senior wants certainty, and you work with that at Expert. You keep your answer honest about what you do not know, even when they push.',
    },
  },
  'speak.words/disagree': {
    2: {
      nl: 'Van oneens zijn stap je bij Werkkennis naar feedback geven. Je zegt wat er gebeurde en wat je vraagt, in een paar zinnen en hardop.',
      en: 'From disagreeing you step to giving feedback at Working knowledge. You say what happened and what you ask, in a few sentences and out loud.',
    },
    3: {
      nl: 'Vragen of zeggen is bij Gevorderd de keuze. Dat hangt af van wie wat weet en hoeveel tijd er is. Je leert ook openlijk te wisselen.',
      en: 'Asking or telling is the choice at Advanced. That depends on who knows what and how much time there is. You also learn to switch openly.',
    },
    4: {
      nl: 'Nieuws dat niemand wil horen, breng je bij Expert. De zin zelf is kort. Moeilijk wordt het na de reactie, en die oefen je hier.',
      en: 'News nobody wants to hear is yours to bring at Expert. The sentence itself is short. The hard part comes after the reaction, and you practise it here.',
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
