// speak.structure: what the module has next to its lessons and its practice test. scripts/speakwire.mjs reads it.
// topics: [id, title en, title nl, the four lessons Basis to Expert]; the lessons are in <id>.nl.js and <id>.en.js.
// openers and intro go into the app only when the module opens (--open).
export default {
  track: 'use',
  level: 2,
  topics: [
    ['answer', 'Answer first', 'Antwoord eerst', ['first', 'prep', 'pick', 'mt']],
    ['explain', 'Explaining', 'Uitleggen', ['picture', 'floor', 'check', 'tradeoff']],
    ['story', 'Stories with a point', 'Verhalen met een punt', ['turn', 'star', 'detail', 'move']],
    ['present', 'A short talk', 'Een korte presentatie', ['shape', 'bridge', 'pitch', 'cut']],
  ],
  // The set piece for gold: one recording of it that he rates himself (ui/spokencheck.js).
  setPiece: {
    task: {
      nl: 'Praat het MT in ongeveer anderhalve minuut bij over iets waar je nu aan werkt en waarvoor je een besluit nodig hebt. Ze weten al dat er iets te kiezen valt, dus begin met dat besluit. Vertel daarna alleen wat ze moeten weten om ja of nee te zeggen, en eindig met wat je van ze vraagt.',
      en: 'Update the management team in about a minute and a half on something you are working on now and need a decision for. They already know there is something to decide, so start with that decision. Then tell them only what they need to know to say yes or no, and end with what you ask of them.',
    },
    voice: { kind: 'free', seconds: 105, measure: ['pauses', 'pace', 'phrases'], check: ['coreFirst', 'decisionSaid', 'clearEnd'], compare: 'none' },
  },
  openers: {
    answer: {
      2: {
        nl: 'Eén zin is soms te weinig. Op Werkkennis bouw je er een hele mening omheen die je zonder papier kunt brengen. Je oefent hem hardop, op de klok.',
        en: 'One sentence is sometimes not enough. At Working knowledge you build a whole opinion around it that you can give without notes. You practise it out loud, on the clock.',
      },
      3: {
        nl: 'Niet elke vraag wil dezelfde volgorde. Op Gevorderd luister je naar wat de ander wil weten en kies je daarna pas hoe je begint. Soms is een gewoon antwoord genoeg.',
        en: 'Not every question wants the same order. At Advanced you listen for what the other person wants to know, and only then choose how to begin. Sometimes a plain answer is enough.',
      },
      4: {
        nl: 'Een MT heeft weinig tijd en moet iets kunnen beslissen. Op Expert bouw je een update die op een besluit uitkomt. Je oefent ook wat je doet als iemand je halverwege onderbreekt.',
        en: 'A management team has little time and has to be able to decide something. At Expert you build an update that leads to a decision. You also practise what to do when someone cuts in halfway.',
      },
    },
    explain: {
      2: {
        nl: 'Een goed beeld helpt pas echt als de ander het in zijn eigen werk ziet. Op Werkkennis neem je je uitleg mee naar de vloer. Aan het eind weet hij wat er vandaag voor hem verandert.',
        en: 'A good picture only really helps once the other person sees it in their own work. At Working knowledge you take your explanation to the shop floor. By the end they know what changes for them today.',
      },
      3: {
        nl: 'De één geef je te veel uitleg, de ander te weinig. Op Gevorderd vraag je eerst wat iemand al weet. Daarna laat je hem je uitleg gebruiken, want knikken zegt weinig.',
        en: 'You give one person too much explanation and another too little. At Advanced you first ask what someone already knows. Then you let them use your explanation, because a nod says little.',
      },
      4: {
        nl: 'Wie een keuze uitlegt, heeft vaak al een voorkeur. Op Expert leg je de opties eerlijk naast elkaar, ook die je niet wilt. Daarna zeg je wat je adviseert en wat dat kost.',
        en: 'Whoever explains a choice often has a favourite already. At Expert you put the options side by side fairly, including the one you do not want. Then you say what you advise and what it costs.',
      },
    },
    story: {
      2: {
        nl: 'Een verhaal over je werk moet laten horen wat jij deed. Op Werkkennis vertel je er een dat echt gebeurd is. Je zegt eerlijk wat van jou was en wat van het team.',
        en: 'A story about your work has to let people hear what you did. At Working knowledge you tell one that really happened. You say honestly what was yours and what was the team’s.',
      },
      3: {
        nl: 'Een verhaal wordt zelden beter van meer details. Op Gevorderd kies je wat je punt draagt en laat je de rest weg. Soms werkt een cijfer beter, en ook dat leer je zien.',
        en: 'A story rarely gets better with more details. At Advanced you choose what carries your point and leave out the rest. Sometimes a figure works better, and you learn to see that too.',
      },
      4: {
        nl: 'Met een goed verhaal kun je een groep in beweging krijgen. Op Expert vertel je er zo een en vraag je daarna om een stap. Je leert ook van wie een verhaal is, en wat je zegt als het niet blijkt te kloppen.',
        en: 'A good story can get a group moving. At Expert you tell one like that and then ask for a step. You also learn whose story it is, and what to say when it turns out to be wrong.',
      },
    },
    present: {
      2: {
        nl: 'Je punten staan er, maar de stap ertussen hapert vaak. Op Werkkennis maak je van die stap een zin die het vorige punt afrondt en het volgende aankondigt. Dan mag er best even een stilte vallen.',
        en: 'Your points are there, but the step between them often falters. At Working knowledge you turn that step into a sentence that closes one point and announces the next. After that a short silence does no harm.',
      },
      3: {
        nl: 'Wie ja moet zeggen, wil eerst weten wat het hem oplevert. Op Gevorderd bouw je een voorstel rond zijn probleem, niet rond jouw idee. Je eindigt met een stap die hij meteen kan zetten.',
        en: 'Whoever has to say yes first wants to know what it brings him. At Advanced you build a proposal around his problem, not around your idea. You end with a step he can take right away.',
      },
      4: {
        nl: 'Het overleg loopt uit en je krijgt nog maar de helft van je tijd. Op Expert beslis je ter plekke wat blijft en wat je nastuurt. Sneller praten helpt dan niet.',
        en: 'The meeting runs over and you get only half your time. At Expert you decide on the spot what stays and what you send afterwards. Talking faster does not help then.',
      },
    },
  },
  intro: {
    nl: [
      'Vaak weet je best wat je wilt zeggen, maar niet waar je moet beginnen. In deze module leer je een paar vaste volgordes, en ook wanneer je ze weglaat. Elke les legt een klein stuk uit en laat het je daarna hardop doen. Wat je in een les opneemt, blijft op je telefoon. Een deel van de lessen start een oefening met spraakherkenning; daar staat bij wat er met je stem gebeurt.',
      'Je begint met Antwoord eerst. Dan Uitleggen, aan iemand die je vak niet kent. Daarna Verhalen met een punt. Tot slot Een korte presentatie, ook voor als je tijd ineens krimpt.',
    ],
    en: [
      'Often you know what you want to say, but not where to begin. In this module you learn a few fixed orders, and also when to leave them out. Each lesson explains one small idea and then has you do it aloud. What you record in a lesson stays on your phone. Some lessons start a drill with speech recognition; it says there what happens to your voice.',
      'You begin with Answer first. Then Explaining, to someone who does not know your field. Next Stories with a point. Last A short talk, also for when your time suddenly shrinks.',
    ],
  },
};
