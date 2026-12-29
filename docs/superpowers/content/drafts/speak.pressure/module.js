// speak.pressure: what the module has next to its lessons and its practice test. scripts/speakwire.mjs reads it.
// topics: [id, title en, title nl, the four lessons Basis to Expert]; the lessons are in <id>.nl.js and <id>.en.js.
// openers and intro go into the app only when the module opens (--open).
export default {
  track: 'pressure',
  level: 3,
  topics: [
    ['nerves', 'Nerves and calm', 'Zenuwen en kalmte', ['visible', 'start', 'blank', 'longday']],
    ['quick', 'Thinking fast', 'Snel denken', ['choice', 'holding', 'hanger', 'impromptu']],
    ['hard', 'Interruptions and hard questions', 'Onderbrekingen en lastige vragen', ['abc', 'floor', 'loaded', 'dontknow']],
    ['defend', 'Defending your point', 'Je standpunt verdedigen', ['claim', 'both', 'concede', 'yield']],
  ],
  // The set piece for gold: one recording of it that he rates himself (ui/spokencheck.js). The facts stand in the task.
  setPiece: {
    task: {
      nl: 'Een fabriek voor kozijnen. Jij stelt voor dat elke ploeg vijf minuten overdraagt aan de volgende. Je telde vier weken: elf keer ging er iets mis omdat de nieuwe ploeg iets niet wist. Of vijf minuten genoeg is, weet je niet. In de volle kantine roept de directeur: “Nog meer gepraat, terwijl mijn zagen stilstaan?” Antwoord hem in ongeveer een minuut. Geef toe wat klopt, zeg wat je weet en wat je denkt, en eindig bij je voorstel.',
      en: 'A factory for window frames. You propose that every shift spends five minutes handing over to the next. You counted for four weeks: eleven times something went wrong because the new shift didn’t know something. Whether five minutes is enough, you don’t know. In the full canteen the director calls out: “Even more talk, while my saws stand still?” Answer him in about a minute. Grant what is true, say what you know and what you think, and end on your proposal.',
    },
    voice: { kind: 'free', seconds: 75, measure: ['pauses', 'pace'], check: ['calmerThanFelt', 'knowThink', 'endPoint'], compare: 'none' },
  },
  openers: {
    nerves: {
      2: {
        nl: 'Beginnen is vaak het spannendst. Op Werkkennis leg je twee zinnen klaar en een paar kleine handelingen ervoor. Je oefent ook wat je doet als iemand je meteen onderbreekt.',
        en: 'Starting is often the most nerve-racking part. At Working knowledge you get two sentences ready, and a few small actions before them. You also practise what to do when someone interrupts you right away.',
      },
      3: {
        nl: 'Iedereen is weleens midden in een zin de draad kwijt. Op Gevorderd leer je drie wegen terug, en welke bij de zaal past. Daarna haalt iemand je hardop uit je verhaal en vind je de weg terug.',
        en: 'Everyone loses the thread in the middle of a sentence sometimes. At Advanced you learn three ways back, and which one suits the room. Then someone pulls you out of your story, out loud, and you find your way back.',
      },
      4: {
        nl: 'Soms zitten er drie grote momenten in één dag. Op Expert kies je waar je voorbereiding naartoe gaat en sluit je het ene moment af voor het volgende begint. Ook als het eerste slecht ging.',
        en: 'Sometimes one day holds three big moments. At Expert you choose where your preparation goes, and you close one moment before the next begins. Also when the first one went badly.',
      },
    },
    quick: {
      2: {
        nl: 'Soms heb je een paar tellen nodig voor je antwoord. Op Werkkennis vraag je die tijd eerlijk, met een korte stilte of met de kern van de vraag. Een compliment voor de vraag heb je dan niet nodig.',
        en: 'Sometimes you need a few seconds before you answer. At Working knowledge you take that time honestly, with a short silence or with the core of the question. You don’t need a compliment about the question for that.',
      },
      3: {
        nl: 'Een antwoord met een vorm is makkelijker te volgen, ook als je het ter plekke bedenkt. Op Gevorderd kies je die vorm bij één woord uit de vraag. Past hij halverwege niet meer, dan laat je hem los.',
        en: 'An answer with a shape is easier to follow, also when you make it up on the spot. At Advanced you choose that shape by one word in the question. If it stops fitting halfway, you let it go.',
      },
      4: {
        nl: 'Op een borrel kijkt ineens iedereen naar jou. Op Expert leer je een kort praatje te houden dat je niet had voorbereid. Je vraagt je eerst af of dit wel jouw moment is.',
        en: 'At a farewell drink everyone suddenly looks at you. At Expert you learn to give a short talk that you had not prepared. First you ask yourself whether this is your moment at all.',
      },
    },
    hard: {
      2: {
        nl: 'Niet elke onderbreking vraagt om een antwoord. Op Werkkennis leer je rustig je zin af te maken, of het woord met opzet weg te geven en het daarna terug te nemen. In de laatste oefening komt er echt iemand tussen.',
        en: 'Not every interruption needs an answer. At Working knowledge you learn to finish your sentence calmly, or to give the floor away on purpose and take it back afterwards. In the last exercise someone really does cut in.',
      },
      3: {
        nl: 'In sommige vragen zit al een oordeel. Op Gevorderd hoor je wat een vraag voor waar aanneemt, en zeg je dat zonder te ontwijken. Wat klopt, geef je gewoon toe.',
        en: 'Some questions already hold a verdict. At Advanced you hear what a question takes for granted, and you say so without dodging. What is true, you simply grant.',
      },
      4: {
        nl: 'Je staat voor een volle zaal en weet het antwoord niet. Op Expert zeg je wat je weet, wat je denkt en wat je nog niet weet. Je leert ook horen wanneer een vraag eigenlijk over vertrouwen gaat.',
        en: 'You stand in front of a full room and don’t know the answer. At Expert you say what you know, what you think and what you don’t know yet. You also learn to hear when a question is really about trust.',
      },
    },
    defend: {
      2: {
        nl: 'Wie alleen zijn eigen kant kent, schrikt van een goed tegenargument. Op Werkkennis vertel je de andere kant zo goed dat een tegenstander zou knikken. Daarna zoek je de zwakke plek in je eigen verhaal.',
        en: 'If you only know your own side, a good counterargument catches you out. At Working knowledge you tell the other side so well that an opponent would nod. Then you look for the weak spot in your own case.',
      },
      3: {
        nl: 'Sommige bezwaren kloppen gewoon. Op Gevorderd kies je welk punt je toegeeft en welk je weerlegt. Daarna kom je terug bij wat jij vindt.',
        en: 'Some objections are simply right. At Advanced you choose which point you grant and which you answer. After that you come back to what you think.',
      },
      4: {
        nl: 'Je bent het oneens met iemand die hoger zit dan jij. Op Expert bepaal je vooraf waardoor je van gedachten zou veranderen, en je laat de ander zijn gezicht houden. Een bevinding die waar is, geef je niet weg.',
        en: 'You disagree with someone who ranks above you. At Expert you decide beforehand what would change your mind, and you let the other person save face. A finding that is true, you don’t give away.',
      },
    },
  },
  intro: {
    nl: [
      'Je hart bonst, iemand praat door je zin heen, of je weet het antwoord niet. Deze module gaat over wat je op zo’n moment doet. Elke les legt een klein stuk uit en laat het je daarna hardop doen. Wat je in een les opneemt, blijft op je telefoon. Een deel van de lessen start een oefening met spraakherkenning; daar staat bij wat er met je stem gebeurt.',
      'Je begint met Zenuwen en kalmte. Dan Snel denken, voor als je nog geen antwoord hebt. Daarna Onderbrekingen en lastige vragen. Tot slot Je standpunt verdedigen, en weten wanneer je beter kunt buigen.',
    ],
    en: [
      'Your heart is pounding, someone talks through your sentence, or you don’t know the answer. This module is about what you do at such a moment. Each lesson explains one small idea and then has you do it aloud. What you record in a lesson stays on your phone. Some lessons start a drill with speech recognition; it says there what happens to your voice.',
      'You begin with Nerves and calm. Then Thinking fast, for when you have no answer yet. Next Interruptions and hard questions. Last Defending your point, and knowing when it is better to give way.',
    ],
  },
};
