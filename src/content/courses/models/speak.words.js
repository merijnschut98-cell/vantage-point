// Model cards of speak.words: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 and 29 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });
const OWN = L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing');

export default {
  'speak.words.core.meaning': {
    shape: 'grow',
    own: true,
    name: L('Van onderwerp naar kernzin', 'From topic to core sentence'),
    by: OWN,
    alt: L('Een zin die groeit: eerst alleen het onderwerp, dan de boodschap, dan ook het gevolg.', 'A sentence that grows: first only the topic, then the message, then the consequence too.'),
    draw: {
      rows: [L('Onderwerp', 'Topic'), L('Boodschap', 'Message'), L('Kernzin', 'Core sentence')],
      pieces: [L('Het rooster', 'The rota'), L('staat vast', 'is final'), L('dus boek je verlof', 'so book your leave')],
    },
    parts: [
      [L('Onderwerp', 'Topic'), L('Alleen waar het over gaat, zoals “het rooster”. De ander moet raden.', 'Only what it is about, such as “the rota”. The other person has to guess.')],
      [L('Boodschap', 'Message'), L('Iets wat waar of niet waar kan zijn: “het rooster staat vast”.', 'Something that can be true or not: “the rota is final”.')],
      [L('Kernzin', 'Core sentence'), L('Met het gevolg voor deze luisteraar erbij: “dus boek je verlof”.', 'With the consequence for this listener: “so book your leave”.')],
    ],
    work: L('Een monteur vraagt naar de nieuwe scanners. Je zegt: “De scanners zijn binnen, dus jij kunt maandag beginnen met tellen.”', 'A fitter asks about the new scanners. You say: “The scanners are in, so you can start counting on Monday.”'),
  },

  'speak.words.trim.shape': {
    shape: 'threepoints',
    own: true,
    name: L('Kernzin, drie punten, stop', 'Core sentence, three points, stop'),
    by: OWN,
    alt: L('Bovenaan de kernzin, daaronder drie punten die eraan hangen, en dan een grote punt: stop.', 'The core sentence on top, three points hanging from it, then a big full stop.'),
    draw: { core: L('Kernzin', 'Core sentence'), point: L('punt', 'point'), stop: L('stop', 'stop') },
    parts: [
      [L('Kernzin', 'Core sentence'), L('Wat er aan de hand is en wat dat voor de ander betekent.', 'What is going on and what that means for the other person.')],
      [L('Drie punten', 'Three points'), L('Hooguit drie, die je kernzin dragen of iemand vandaag raken. Een vuistregel.', 'Three at most, backing your core sentence or touching someone today. A rule of thumb.')],
      [L('Stop', 'Stop'), L('Daarna zwijg je. Wie meer wil weten, vraagt het.', 'Then you stop talking. Anyone who wants more will ask.')],
    ],
    work: L('“De nieuwe kar rijdt. Hij haalt de lege dozen op, de ploeg is tevreden, en alleen de lader ontbreekt nog.” Daarna wacht je.', '“The new cart is running. It collects the empty boxes, the shift is happy, and only the charger is still missing.” Then you wait.'),
  },

  'speak.words.trim.cut': {
    shape: 'strike',
    own: true,
    name: L('Wat eraf kan', 'What can go'),
    by: OWN,
    alt: L('Drie stukken van een update zijn doorgestreept: aanloop, herhaling en voorgeschiedenis. Onderaan blijft wat de ander nodig heeft.', 'Three pieces of an update are crossed out: lead-in, repetition and back story. What the other person needs stays.'),
    draw: {
      out: [L('Aanloop', 'Lead-in'), L('Herhaling', 'Repetition'), L('Voorgeschiedenis', 'Back story')],
      keep: L('Wat de ander nodig heeft', 'What the other person needs'),
    },
    parts: [
      [L('Aanloop', 'Lead-in'), L('Het opwarmen voor je iets zegt.', 'The warming up before you say anything.')],
      [L('Herhaling', 'Repetition'), L('Hetzelfde nog een keer, in andere woorden.', 'The same thing again, in other words.')],
      [L('Voorgeschiedenis', 'Back story'), L('Alles wat je deed voor je iets vond.', 'Everything you did before you found something.')],
      [L('Wat blijft', 'What stays'), L('Wat de ander nodig heeft om te geloven of te beslissen.', 'What the other person needs in order to believe or decide.')],
    ],
    work: L('Niet: “Even over de printer, ik heb er veel mee zitten klooien.” Wel: “De printer werkt weer, je kunt je labels draaien.”', 'Not: “About the printer, I’ve been fiddling with it a lot.” But: “The printer works again, you can print your labels.”'),
  },

  'speak.words.leaveout.keep': {
    shape: 'sieve3',
    own: true,
    name: L('Drie dingen blijven staan', 'Three things stay in'),
    by: OWN,
    alt: L('Een zeef: klein gruis valt erdoor, drie blokken blijven liggen: gevaar, je besluitvraag en je voorbehoud bij cijfers.', 'A sieve: small grit falls through, three blocks stay on top: danger, your question for a decision and your caveat on figures.'),
    draw: {
      keep: [L('Gevaar', 'Danger'), L('Je besluitvraag', 'The decision you ask for'), L('Voorbehoud bij cijfers', 'Caveat on your figures')],
      gone: L('mag weg', 'can go'),
    },
    parts: [
      [L('Gevaar', 'Danger'), L('Kan iemand gewond raken, dan zeg je dat meteen, als losse zin.', 'If someone can get hurt, say so at once, in its own sentence.')],
      [L('Je besluitvraag', 'The decision you ask for'), L('Wat je van de ander nodig hebt.', 'What you need from the other person.')],
      [L('Voorbehoud bij cijfers', 'Caveat on your figures'), L('Hoe stevig je getal is, bijvoorbeeld op hoeveel metingen het berust.', 'How solid your number is, for example how many measurements it rests on.')],
      [L('De rest', 'The rest'), L('Wat de ander niet helpt kiezen of doen, mag weg.', 'Whatever does not help them choose or act can go.')],
    ],
    work: L('“Bij dock 2 ligt olie op de vloer, rij daar niet. Mag ik vandaag de lekbak laten vervangen? Hoe vaak hij lekt, heb ik maar twee keer gezien.”', '“There is oil on the floor at dock 2, don’t drive there. May I have the drip tray replaced today? I have only seen it leak twice.”'),
  },

  'speak.words.nuance.name': {
    shape: 'envelope',
    own: true,
    name: L('Open weglaten', 'Leaving out openly'),
    by: OWN,
    alt: L('Een dichte envelop voor later, met drie dingen erbij: wat je niet vertelt, waarom niet en wanneer wel.', 'A sealed envelope for later, with three things attached: what you are not telling, why not and when you will.'),
    draw: {
      later: L('open weglaten', 'leaving out openly'),
      say: [L('wat je nu niet vertelt', 'what you are not going into'), L('waarom niet', 'why not'), L('wanneer de ander het hoort', 'when they will hear it')],
    },
    parts: [
      [L('Wat', 'What'), L('Zeg dat er iets is, zonder het uit te spreken.', 'Say there is something, without spelling it out.')],
      [L('Waarom niet', 'Why not'), L('Eén korte reden.', 'One short reason.')],
      [L('Wanneer', 'When'), L('Een moment waarop de ander het hoort.', 'A moment when the other person will hear it.')],
      [L('In vertrouwen', 'In confidence'), L('Wat iemand je in vertrouwen zei, geef je niet door zonder te vragen.', 'What someone told you in confidence, you do not pass on without asking.')],
    ],
    work: L('“Over de kosten zeg ik nu nog niets, want de offerte van de leverancier is niet binnen. Maandag hoor je het bedrag.”', '“I won’t say anything about the costs yet, because the supplier’s quote isn’t in. On Monday you’ll hear the amount.”'),
  },

  'speak.words.ask.question': {
    shape: 'parcel',
    own: true,
    name: L('Wie, wat, wanneer', 'Who, what, when'),
    by: OWN,
    alt: L('Een pakje met drie labels: wie, wat en wanneer. Zonder alle drie komt het niet aan.', 'A parcel with three labels: who, what and when. Without all three it does not arrive.'),
    draw: { tags: [L('Wie', 'Who'), L('Wat', 'What'), L('Wanneer', 'When')], note: L('mist er een, dan blijft het liggen', 'miss one and it stays put') },
    parts: [
      [L('Wie', 'Who'), L('Een naam, zodat iemand weet dat het over hem gaat.', 'A name, so someone knows it is about them.')],
      [L('Wat', 'What'), L('Iets wat de ander kan doen.', 'Something the other person can do.')],
      [L('Wanneer', 'When'), L('Een dag en een tijd.', 'A day and a time.')],
      [L('Alle drie', 'All three'), L('Mist er een, dan blijft het liggen, ook als je verzoek vriendelijk klinkt.', 'Miss one and it stays put, even if your request sounds friendly.')],
    ],
    work: L('Niet: “We moeten de sleutelkast eens opruimen.” Wel: “Ali, ruim jij de sleutelkast op voor woensdag vijf uur?”', 'Not: “We should tidy up the key cabinet some time.” But: “Ali, will you tidy the key cabinet before Wednesday at five?”'),
  },

  'speak.words.ask.refuse': {
    shape: 'wave',
    own: true,
    name: L('Een nee dat je hoort', 'A no they can hear'),
    by: OWN,
    alt: L('Een geluidsgolf: zacht voor iets aardigs, hoog en duidelijk bij het woord niet, zacht voor de reden.', 'A sound wave: low for something kind, high and clear at the word no, low for the reason.'),
    draw: { warm: L('iets aardigs dat waar is', 'something kind and true'), no: L('niet', 'not'), reason: L('hooguit één reden', 'one reason at most') },
    parts: [
      [L('Iets aardigs', 'Something kind'), L('Iets aardigs dat waar is, en alleen dan.', 'Something kind and true, and only if it is.')],
      [L('Niet', 'Not'), L('Zeg duidelijk dat je het niet doet. “Dat wordt lastig” klinkt als misschien.', 'Say clearly that you will not do it. “That’ll be tricky” sounds like maybe.')],
      [L('Eén reden', 'One reason'), L('Hooguit één reden. Meer hoeft niet.', 'One reason at most. No more is needed.')],
    ],
    work: L('“Aardig dat je aan mij denkt. Ik draai geen kantinedienst, want dinsdagavond heb ik training.”', '“Kind of you to think of me. I’m not doing canteen duty, because I have training on Tuesday evening.”'),
  },

  'speak.words.hold.repeat': {
    shape: 'pushwall',
    own: true,
    name: L('Blijven staan', 'Holding your ground'),
    by: OWN,
    alt: L('Een muur: links wordt de druk steeds groter, rechts blijft je antwoord even groot.', 'A wall: on the left the push keeps growing, on the right your answer stays the same size.'),
    draw: {
      push: L('meer druk', 'more push'), same: L('zelfde antwoord', 'same answer'),
      steps: [L('erken', 'acknowledge'), L('herhaal', 'repeat'), L('stop', 'stop')],
    },
    parts: [
      [L('Erken', 'Acknowledge'), L('Noem één ding dat de ander zegt. Dat is niet hetzelfde als toegeven.', 'Name one thing the other person says. That is not the same as giving in.')],
      [L('Herhaal', 'Repeat'), L('Geef hetzelfde antwoord in andere woorden, zonder nieuwe reden.', 'Give the same answer in other words, without a new reason.')],
      [L('Stop', 'Stop'), L('Daarna ben je stil.', 'Then you are quiet.')],
      [L('Meer druk', 'More push'), L('Ook dan blijft je toon net zo vriendelijk als de eerste keer.', 'Even with more push, your tone stays as friendly as the first time.')],
    ],
    work: L('“Ik snap dat je krap zit. Zaterdag kom ik niet.” Stil. “Echt, ik begrijp het. Ik ben er zaterdag niet bij.”', '“I get that you’re stretched. I’m not coming on Saturday.” Quiet. “Really, I understand. I won’t be there on Saturday.”'),
  },

  'speak.words.hold.choose': {
    shape: 'branch',
    own: true,
    name: L('Blijven, ruilen of aanpassen', 'Hold, trade or change'),
    by: OWN,
    alt: L('Vraag wat je hoort: meer druk, dan blijf je staan; iets kan schuiven, dan ruil je; een nieuw feit, dan pas je aan.', 'Ask what you are hearing: more push, you hold; something can move, you trade; a new fact, you change.'),
    draw: {
      ask: L('Wat hoor ik?', 'What am I hearing?'),
      ways: [
        { when: L('hetzelfde, met meer druk', 'the same, with more push'), then: L('blijf staan', 'hold your ground') },
        { when: L('er kan iets anders schuiven', 'something else can move'), then: L('ruil', 'trade') },
        { when: L('een feit dat je reden onderuit haalt', 'a fact that undoes your reason'), then: L('pas aan', 'change your answer') },
      ],
    },
    parts: [
      [L('Wat hoor ik?', 'What am I hearing?'), L('Iets nieuws, of hetzelfde met meer druk?', 'Something new, or the same with more push?')],
      [L('Blijf staan', 'Hold your ground'), L('Hetzelfde, met meer druk: een compliment, “toe nou” of “iedereen doet het”.', 'The same, with more push: a compliment, “come on” or “everyone does it”.')],
      [L('Ruil', 'Trade'), L('Er kan iets anders schuiven of vervallen, zodat dit wel past.', 'Something else can move or go, so that this fits.')],
      [L('Pas aan', 'Change your answer'), L('Een feit dat je reden onderuit haalt, of je plan.', 'A fact that undoes your reason, or your plan.')],
    ],
    work: L('Je zei nee tegen een extra overleg, omdat je een rapport moest afmaken. Dan hoor je dat het rapport niet meer nodig is. Nieuw feit: je komt toch.', 'You said no to an extra meeting because you had a report to finish. Then you hear the report is no longer needed. New fact: you come after all.'),
  },

  'speak.words.rank.friend': {
    shape: 'sliders',
    own: true,
    name: L('Zelfde boodschap, andere knoppen', 'Same message, other settings'),
    by: OWN,
    alt: L('Bovenaan de vaste boodschap. Daaronder drie schuiven, plek, tijd en toon, die voor team en vriend anders staan.', 'The fixed message on top. Below it three sliders, place, time and tone, set differently for team and friend.'),
    draw: {
      core: L('dezelfde boodschap', 'the same message'),
      knobs: [L('Plek', 'Place'), L('Tijd', 'Time'), L('Toon', 'Tone')], team: L('team', 'team'), friend: L('vriend', 'friend'),
    },
    parts: [
      [L('Boodschap', 'Message'), L('Dezelfde boodschap voor team en vriend, even duidelijk.', 'The same message for team and friend, just as clear.')],
      [L('Plek', 'Place'), L('Onder vier ogen.', 'One to one.')],
      [L('Tijd', 'Time'), L('Op tijd, zodat hij het niet als laatste hoort.', 'In good time, so they are not the last to hear.')],
      [L('Toon', 'Tone'), L('Hoe je hem aanspreekt: als captain en als maat.', 'How you speak to him: as captain and as mate.')],
    ],
    work: L('Je leidt de werkgroep en het idee van je vriendin Noor valt af. Vóór het overleg loop je even bij haar langs en zegt dat in je eerste zin.', 'You lead the working group and your friend Noor’s idea is dropped. Before the meeting you drop by and say so in your first sentence.'),
  },

  'speak.words.spot.kinds': {
    shape: 'press',
    own: true,
    name: L('Vier manieren van kleiner maken', 'Four ways of shrinking'),
    by: OWN,
    alt: L('Je punt wordt van vier kanten kleiner gedrukt: voorbehoud, kleinmaker, aanhangvraag en onnodige sorry.', 'Your point is squeezed from four sides: hedge, minimiser, tag question and needless sorry.'),
    draw: {
      core: L('je punt', 'your point'),
      kinds: [L('Voorbehoud', 'Hedge'), L('Kleinmaker', 'Minimiser'), L('Aanhangvraag', 'Tag question'), L('Onnodige sorry', 'Needless sorry')],
    },
    parts: [
      [L('Voorbehoud', 'Hedge'), L('“misschien”, “volgens mij”, “eigenlijk”.', '“maybe”, “I think”, “actually”.')],
      [L('Kleinmaker', 'Minimiser'), L('“even”, “een beetje”, “een ideetje”.', '“just”, “a bit”, “a little idea”.')],
      [L('Aanhangvraag', 'Tag question'), L('“toch?” of “of niet?” achter je eigen punt.', '“right?” or “or not?” after your own point.')],
      [L('Onnodige sorry', 'Needless sorry'), L('Excuses terwijl je niets verkeerd deed.', 'Apologising when you did nothing wrong.')],
    ],
    work: L('Niet elke sorry is er een te veel. “Sorry dat ik je koffie omstootte” mag blijven. “Sorry, ik heb een ideetje” maakt je idee klein.', 'Not every sorry is one too many. “Sorry I knocked over your coffee” can stay. “Sorry, I have a little idea” shrinks your idea.'),
  },

  'speak.words.fair.once': {
    shape: 'hedge',
    own: true,
    name: L('Voorbehoud op één plek', 'One caveat, in one place'),
    by: OWN,
    alt: L('Bovenaan een zin vol vlaggetjes. Onderaan een zin met wat je weet, en één vlag bij wat je nog niet weet.', 'On top a sentence full of little flags. Below, what you know, and one flag on what you don’t know yet.'),
    draw: {
      stacked: L('Gestapeld', 'Stacked'), aimed: L('Gericht', 'Aimed'),
      know: L('wat je weet', 'what you know'), unsure: L('wat nog niet', 'what you don’t know yet'),
    },
    parts: [
      [L('Gestapeld', 'Stacked'), L('Overal twijfel. De ander weet niet wat vaststaat.', 'Doubt everywhere. They can’t tell what is certain.')],
      [L('Gericht', 'Aimed'), L('Eén plek voor de twijfel. Wat je weet, zeg je zonder voorbehoud.', 'One place for the doubt. What you know, you say without a hedge.')],
      [L('De twijfel', 'The doubt'), L('Wat nog niet vaststaat, noem je één keer, daar waar het zit.', 'What you don’t know yet, name once, where it sits.')],
    ],
    work: L('“Van de dozen kwamen er 40 gedeukt aan. Of het aan de vervoerder ligt, weet ik nog niet.”', '“Forty of the boxes arrived dented. Whether it is the haulier’s doing, I don’t know yet.”'),
  },

  'speak.words.range.build': {
    shape: 'bandruler',
    own: true,
    name: L('Bereik, voorwaarde, moment', 'Range, condition, moment'),
    by: OWN,
    alt: L('Een brede strook op een meetlat, daaronder waar het van afhangt, en onderaan een smallere strook na een meting.', 'A wide band on a ruler, under it what it depends on, and below a narrower band after measuring.'),
    draw: {
      range: L('Bereik', 'Range'), low: L('laag', 'low'), high: L('hoog', 'high'),
      on: L('waar het van afhangt', 'what it depends on'), later: L('wanneer je het smaller maakt', 'when you can narrow it'),
    },
    parts: [
      [L('Bereik', 'Range'), L('Het laagste en het hoogste dat je verwacht.', 'The lowest and highest you expect.')],
      [L('Voorwaarde', 'Condition'), L('Het ene ding waar het van afhangt.', 'The one thing it depends on.')],
      [L('Moment', 'Moment'), L('Zeg wanneer je het smaller maakt, en wat je daarvoor doet.', 'Say when you can narrow it, and what you will do for that.')],
    ],
    work: L('“De verbouwing duurt acht tot twaalf weken. Dat hangt af van de levering van de kozijnen. Op de 1e weet ik meer.”', '“The refit takes eight to twelve weeks. It depends on when the window frames arrive. On the 1st I’ll know more.”'),
  },

  'speak.words.differ.two': {
    shape: 'twosaid',
    own: true,
    name: L('Twee zinnen, geen “ja, maar”', 'Two sentences, no “yes, but”'),
    by: OWN,
    alt: L('Bovenaan streept “ja, maar” de eerste zin door. Onderaan staan twee losse zinnen met een stilte ertussen.', 'On top, “yes, but” crosses out the first sentence. Below are two separate sentences with a pause between them.'),
    draw: {
      erased: L('wat jullie delen', 'what you share'), but: L('“Ja, maar …”', '“Yes, but …”'),
      shared: L('wat je begrijpt of deelt', 'what you get or share'), pause: L('korte stilte', 'short pause'), view: L('jouw kijk, één reden', 'your view, one reason'),
    },
    parts: [
      [L('“Ja, maar …”', '“Yes, but …”'), L('Streept weg wat jullie delen. De ander hoort vooral wat erna komt.', 'Crosses out what you share. They mostly hear what comes after it.')],
      [L('Zin 1', 'Sentence 1'), L('Wat je begrijpt of deelt, en dat echt klopt.', 'What you get or share, and that is truly so.')],
      [L('Korte stilte', 'Short pause'), L('Zo blijft zin 1 staan.', 'That way sentence 1 stands.')],
      [L('Zin 2', 'Sentence 2'), L('Jouw kijk, één reden: wat jij anders zou doen.', 'Your view, one reason: what you would do differently.')],
    ],
    work: L('“Je wilt dat niemand meer op de koffie hoeft te wachten. Ik ook. Ik zou eerst een dag turven, want de drukte zit misschien alleen om tien uur.”', '“You want nobody to queue for coffee. So do I. I would tally for one day first, because the rush may only be at ten.”'),
  },

  'speak.words.feedback.rest': {
    shape: 'nowline',
    name: L('Feedback in vier zinnen', 'Feedback in four sentences'),
    by: L('Drie zinnen: SBI™ (situation, behaviour, impact) van het Center for Creative Leadership. Het verzoek is hier als vierde toegevoegd. Eigen tekening.', 'Three sentences: SBI™ (situation, behaviour, impact) by the Center for Creative Leadership. The request is added here as a fourth. Our own drawing.'),
    source: 'https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-vs-impact-sbii/',
    alt: L('Drie zinnen kijken terug: situatie, gedrag en effect. Na de streep van nu volgt één zin vooruit: het verzoek.', 'Three sentences look back: situation, behaviour and effect. After the line marked now, one looks ahead: the request.'),
    draw: {
      back: [
        { name: L('Situatie', 'Situation'), ask: L('welk moment', 'which moment') },
        { name: L('Gedrag', 'Behaviour'), ask: L('wat een camera zag', 'what a camera saw') },
        { name: L('Effect', 'Effect'), ask: L('wat jij zag of merkte', 'what you saw or noticed') },
      ],
      now: L('nu', 'now'), ahead: { name: L('Verzoek', 'Request'), ask: L('één ding, met een moment', 'one thing, with a time') },
    },
    parts: [
      [L('Situatie en gedrag', 'Situation and behaviour'), L('Welk moment, en wat een camera zag, zonder je oordeel.', 'Which moment, and what a camera saw, without your verdict.')],
      [L('Effect', 'Effect'), L('Wat jij zag of merkte als gevolg, niet wat “iedereen” vindt.', 'What you saw or noticed as a result, not what “everyone” thinks.')],
      [L('Verzoek', 'Request'), L('Eén ding, met een moment erbij, voor de volgende keer.', 'One thing, with a time, for next time.')],
    ],
    work: L('“Bij de overdracht van vrijdag liet je het logboek leeg. Ik moest drie mensen bellen over lijn 4. Vul je het vanmiddag voor vier uur in?”', '“At Friday’s handover you left the log empty. I had to ring three people about line 4. Will you fill it in this afternoon before four?”'),
  },

  'speak.words.askortell.choose': {
    shape: 'branch',
    own: true,
    name: L('Vragen of zeggen', 'Ask or tell'),
    by: OWN,
    alt: L('Vragen of zeggen: bij gevaar zeg je het meteen; mist de ander een feit of is er haast, dan zeg je het; weet de ander meer, dan vraag je.', 'Ask or tell: danger, say it at once; a missing fact or a rush, tell them; they know more, ask.'),
    draw: {
      ask: L('Vragen of zeggen?', 'Ask or tell?'),
      ways: [
        { when: L('kan iemand zich bezeren?', 'someone could get hurt'), then: L('zeg het meteen', 'say it at once') },
        { when: L('de ander mist een feit, de tijd is krap, of je mening wordt gevraagd', 'they lack a fact, time is tight, or they ask your view'), then: L('zeg het', 'tell them') },
        { when: L('de ander weet iets, wil het leren en er is tijd', 'they know something or need to learn, and there is time'), then: L('vraag', 'ask') },
      ],
    },
    parts: [
      [L('Gevaar', 'Danger'), L('Kan iemand zich bezeren? Geen vragen: zeg het meteen.', 'If someone could get hurt, ask nothing: say it at once.')],
      [L('Zeg het', 'Tell them'), L('De ander mist een feit, de tijd is krap, of je mening wordt gevraagd.', 'Say it when they lack a fact, time is tight, or they ask your view.')],
      [L('Vraag', 'Ask'), L('De ander weet iets, wil het leren en er is tijd.', 'Ask when they know something or need to learn, and there is time.')],
      [L('Vragen of zeggen?', 'Ask or tell?'), L('Kies per persoon en per moment.', 'Choose per person and per moment.')],
    ],
    work: L('Je stagiair zoekt een handleiding die jij kent. Geen haast: vraag “Waar heb je gezocht?” Wel haast: zeg waar hij ligt.', 'Your intern is looking for a manual you know. No rush: ask “Where have you looked?” In a rush: say where it is.'),
  },

  'speak.words.badnews.silence': {
    shape: 'quiet',
    own: true,
    name: L('Nieuws voorop, dan stil', 'News first, then quiet'),
    by: OWN,
    alt: L('Een klein blokje waarschuwing, dan een groot blok met het nieuws, dan een lang leeg stuk waarin je stil bent.', 'A small warning block, then a big block with the news, then a long empty stretch where you stay quiet.'),
    draw: {
      warn: L('hooguit één zin vooraf', 'one sentence ahead, at most'), news: L('het nieuws', 'the news'),
      still: L('stil', 'quiet'), wait: L('tel tot vijf', 'count to five'),
    },
    parts: [
      [L('Waarschuwing', 'Warning'), L('Hooguit één zin vooraf, als het de ander zelf raakt. Niet bij gevaar.', 'One sentence ahead, at most, if it touches them personally. Not with danger.')],
      [L('Het nieuws', 'The news'), L('Eerst wat er verandert, daarna pas waarom.', 'First what changes, only then why.')],
      [L('Stil', 'Quiet'), L('Tel tot vijf. Geen oorzaak en geen herstelplan: de ander verwerkt het nieuws.', 'Count to five. No cause and no recovery plan: they are taking it in.')],
    ],
    work: L('“Ik heb slecht nieuws over je vrije week. Die van 10 mei kan niet doorgaan.” Dan tel je tot vijf.', '“I have bad news about your week off. The week of 10 May can’t go ahead.” Then you count to five.'),
  },

  'speak.words.tone.build': {
    shape: 'stones',
    own: true,
    name: L('Zien, denken, willen', 'See, think, want'),
    by: L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing'),
    alt: L('Drie stenen door het water: zie, denk, wil. Je springt van je eigen oever naar die van de ander.', 'Three stones across the water: see, think, want. You hop from your own bank to the other person’s.'),
    draw: {
      from: L('jij', 'you'), to: L('de ander', 'the other person'),
      steps: [L('Zie', 'See'), L('Denk', 'Think'), L('Wil', 'Want')],
    },
    parts: [
      [L('Zie', 'See'), L('Iets wat de ander kan nagaan.', 'Something the other person can check.')],
      [L('Denk', 'Think'), L('Wat dat betekent voor het werk, niet wat je van de persoon vindt.', 'What that means for the work, not what you think of the person.')],
      [L('Wil', 'Want'), L('Eén ding dat de ander kan doen.', 'One thing they can do.')],
      [L('Steen overslaan?', 'Skip a stone?'), L('Zonder “zie” klinkt je vraag als een verwijt.', 'Without “see”, your request sounds like blame.')],
    ],
    work: L('“De cijfers kwamen twee keer op woensdag. Dan krijg ik het rapport donderdag niet af. Stuur je ze voortaan op dinsdag?”', '“The figures came on Wednesday twice. Then I can’t finish the report by Thursday. Will you send them on Tuesday from now on?”'),
  },
};
