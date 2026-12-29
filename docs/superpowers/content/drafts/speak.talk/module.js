// speak.talk: what the module has next to its lessons and its practice test. scripts/speakwire.mjs reads it.
// topics: [id, title en, title nl, the four lessons Basis to Expert]; the lessons are in <id>.nl.js and <id>.en.js.
// openers and intro go into the app only when the module opens (--open).
export default {
  track: 'use',
  level: 2,
  topics: [
    ['listen', 'Active listening', 'Actief luisteren', ['summary', 'feeling', 'worry', 'room']],
    ['ask', 'Asking on', 'Doorvragen', ['open', 'hook', 'funnel', 'upward']],
    ['contact', 'Making contact', 'Contact maken', ['opener', 'exit', 'floor', 'business']],
    ['tension', 'Tension in a conversation', 'Spanning in een gesprek', ['yesand', 'build', 'cool', 'steer']],
  ],
  // The set piece for gold: one recording of it that he rates himself (ui/spokencheck.js). What she says stands in the task.
  setPiece: {
    task: {
      nl: 'Een tuincentrum. Yara van de kassa zegt: “Zaterdag stond de rij tot bij de vijver. En maandag hoor ik dat ik de mensen niet vriendelijk genoeg aankijk.” Geef hardop terug wat ze zei en wat het met haar doet, en stel één open vraag. Wacht twee tellen. Dan zegt ze: “Ik wil best lachen, hoor. Maar om drie uur had ik nog niet gegeten.” Geef ook dat terug, beloof niets waar je niet over gaat, en rond vriendelijk af. Samen duurt het ongeveer een minuut.',
      en: 'A garden centre. Yara from the till says: “On Saturday the queue went all the way back to the pond. And on Monday I hear that I don’t look at people kindly enough.” Give back out loud what she said and what it does to her, and ask one open question. Wait two counts. Then she says: “I don’t mind smiling, you know. But at three I still hadn’t eaten.” Give that back too, promise nothing that isn’t yours to give, and finish on a friendly note. Together it takes about a minute.',
    },
    voice: { kind: 'free', seconds: 75, measure: ['pauses', 'pace'], check: ['gaveBack', 'oneOpen', 'hisWord'], compare: 'none' },
  },
  openers: {
    listen: {
      2: {
        nl: 'Wie iets vertelt, zegt meestal ook wat het met hem doet. Op Werkkennis hoor je dat tweede stuk en geef je het in een paar woorden terug. Een oplossing hoeft er nog niet bij.',
        en: 'People who tell you something usually also say what it does to them. At Working knowledge you hear that second part and give it back in a few words. No solution is needed yet.',
      },
      3: {
        nl: 'Achter een bezwaar zit soms iets wat de ander niet meteen zegt. Op Gevorderd leer je kiezen waarop je antwoordt, en vraag je naar de zorg in plaats van hem te raden. Je leert ook wanneer je het beter laat liggen.',
        en: 'Behind an objection there is sometimes something the other person doesn’t say right away. At Advanced you learn to choose what you answer, and you ask about the worry instead of guessing it. You also learn when to leave it alone.',
      },
      4: {
        nl: 'In een groep hoor je vooral wie er praat. Op Expert let je op wie er zwijgt en op wat niemand noemt. Je nodigt iemand uit op een manier waarop hij ook nee kan zeggen.',
        en: 'In a group you mostly hear the people who talk. At Expert you notice who stays silent and what nobody mentions. You invite someone in a way that lets him say no.',
      },
    },
    ask: {
      2: {
        nl: 'Een goede vraag staat zelden op je lijst. Op Werkkennis maak je je volgende vraag van een woord dat de ander net zei. Daarvoor moet je wel hebben geluisterd.',
        en: 'A good question is rarely on your list. At Working knowledge you make your next question from a word the other person just said. For that you do need to have listened.',
      },
      3: {
        nl: 'Met dezelfde vragen in een andere volgorde krijg je een ander gesprek. Op Gevorderd ga je van breed naar precies en controleer je aan het eind. Bij gevaar of haast begin je juist precies.',
        en: 'The same questions in another order give you another conversation. At Advanced you go from wide to narrow and check at the end. With danger or in a hurry you start narrow instead.',
      },
      4: {
        nl: 'Sommige vragen wil niemand aan de baas stellen. Op Expert zeg je eerst waarom je het vraagt, stel je één vraag en ben je dan stil. Je oefent ook wat je doet met een half antwoord.',
        en: 'Some questions nobody wants to ask the boss. At Expert you first say why you ask, put one question and then stay quiet. You also practise what to do with half an answer.',
      },
    },
    contact: {
      2: {
        nl: 'Een gesprek beginnen is één ding, het gaande houden en stoppen een ander. Op Werkkennis geef je de ander iets om op door te gaan. En je leert weggaan met één vriendelijke zin en een reden die klopt.',
        en: 'Starting a conversation is one thing, keeping it going and stopping it another. At Working knowledge you give the other person something to pick up. And you learn to leave with one friendly sentence and a reason that is true.',
      },
      3: {
        nl: 'Bij een machine praat je anders dan bij de lift. Op Gevorderd lees je eerst de plek en wat iemands handen doen. Zelf blijf je op beide plekken dezelfde.',
        en: 'You talk differently next to a machine than by the lift. At Advanced you first read the place and what someone’s hands are doing. You yourself stay the same person in both places.',
      },
      4: {
        nl: 'Een praatje met een klant kan over werk gaan, maar dat hoeft niet. Op Expert maak je die stap hoorbaar, of je maakt hem vandaag niet. Je leert ook wanneer gezelligheid een truc wordt.',
        en: 'A chat with a client can turn to work, but it doesn’t have to. At Expert you make that step out loud, or you don’t make it today. You also learn when friendliness turns into a trick.',
      },
    },
    tension: {
      2: {
        nl: 'Een idee van de vloer heeft bijna altijd een bruikbaar deel. Op Werkkennis zoek je dat eerst en zet je er iets bij. Pas daarna noem je het probleem, als vraag voor jullie samen.',
        en: 'An idea from the floor nearly always has a useful part. At Working knowledge you look for that first and add something to it. Only then do you name the problem, as a question for the two of you.',
      },
      3: {
        nl: 'Twee mensen worden fel en iedereen kijkt naar jou. Op Gevorderd kies je wat deze minuut nodig heeft, zoals trager praten, teruggeven wat je hoort of even stoppen. Je leert ook waar kalmeren ophoudt.',
        en: 'Two people get heated and everyone looks at you. At Advanced you choose what this minute needs, such as slowing down, giving back what you hear or taking a break. You also learn where calming down stops.',
      },
      4: {
        nl: 'Een overleg dwaalt af, en soms is dat juist het echte onderwerp. Op Expert weeg je dat eerst. Daarna breng je de groep terug zonder dat iemand zich afgekapt voelt.',
        en: 'A meeting wanders off, and sometimes that turns out to be the real subject. At Expert you weigh that first. Then you bring the group back without anyone feeling cut off.',
      },
    },
  },
  intro: {
    nl: [
      'In de andere modules gaat het over wat jij zegt. Hier gaat het over wat de ander zegt, en over de ene zin waarmee je antwoordt. Elke les legt een klein stuk uit en laat het je daarna doen, meestal hardop. Vaak hoor je iemand eerst en zie je de tekst pas na je antwoord; met “Lees mee” zie je hem meteen. Wat je in een les opneemt, blijft op je telefoon. Bij een oefening met spraakherkenning staat wat er met je stem gebeurt.',
      'Je begint met Actief luisteren. Dan Doorvragen op wat je hoorde. Daarna Contact maken, van het koffieapparaat tot een klant. Tot slot Spanning in een gesprek, ook als twee anderen ruzie hebben.',
    ],
    en: [
      'The other modules are about what you say. This one is about what the other person says, and about the one sentence you answer with. Each lesson explains one small idea and then has you do it, usually aloud. Often you hear someone first and see the text only after your answer; with “Read along” you see it at once. What you record in a lesson stays on your phone. A drill with speech recognition says what happens to your voice.',
      'You begin with Active listening. Then Asking on about what you heard. Next Making contact, from the coffee machine to a client. Last Tension in a conversation, also when it is two others who are arguing.',
    ],
  },
};
