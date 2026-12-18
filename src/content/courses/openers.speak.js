// Level openers for the speak subject (v19 pilot): a short card shown the first time a learner
// opens a lesson at Werkkennis (2), Gevorderd (3) or Expert (4) in a topic. Basis has the module
// intro, so there is no level 1. Topic key: '<moduleId>/<topicId>', as in the other subjects.
// Two to four sentences, no colons, no numbers from the lesson, at most 320 characters per language
// (tests/openers.test.js, validate.js checkOpeners). Only written topics have openers.
export default {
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
      nl: 'Op Werkkennis laat je je stem bewegen op het woord dat telt. Je hoort hoe dezelfde zin met een andere klemtoon iets anders zegt. Daarna oefen je het met je eigen opname erbij.',
      en: 'At Working knowledge you let your voice move on the word that matters. You hear how the same sentence says something else with a different stress. Then you practise it with your own recording beside you.',
    },
    3: {
      nl: 'Op Gevorderd kijk je naar hoe je zinnen eindigen. Een dalend einde klinkt als een besluit en een stijgend einde als een vraag. Je oefent zinnen die af klinken, zonder harder te worden.',
      en: 'At Advanced you look at how your sentences end. A falling end sounds like a decision and a rising end like a question. You practise sentences that sound finished, without getting louder.',
    },
    4: {
      nl: 'Op Expert kies je je melodie bewust, ook als je zenuwachtig bent. Je past haar aan de boodschap en aan de taal aan. Het antwoord is een keuze, geen regel.',
      en: 'At Expert you choose your melody on purpose, even when you are nervous. You fit it to the message and to the language. The answer is a choice, not a rule.',
    },
  },
  'speak.voice/breath': {
    2: {
      nl: 'Op Werkkennis ga je van weten naar doen. Je kiest vooraf waar je ademt en oefent dat met een tekst. Daarna maak je van je warming-up een vaste gewoonte.',
      en: 'At Working knowledge you move from knowing to doing. You choose beforehand where you breathe and practise it with a text. Then you turn your warm-up into a daily habit.',
    },
    3: {
      nl: 'Op Gevorderd gaat het om je adem als het spannend wordt. Je leert een rustige uitademing en een herstart midden in een zin. Zo houd je je stem onder controle, ook als je hart klopt.',
      en: 'At Advanced it is about your breath when things get tense. You learn a calm exhale and a restart in the middle of a sentence. That keeps your voice under control, even when your heart is pounding.',
    },
    4: {
      nl: 'Op Expert gaat het om je stem over een hele dag. Je plant rust, water en stille momenten in en je herkent signalen dat je stem overbelast is. Je weet ook wanneer je naar de huisarts gaat.',
      en: 'At Expert it is about your voice across a whole day. You plan rest, water and quiet moments, and you recognise signs that your voice is overloaded. You also know when to see your GP.',
    },
  },
};
