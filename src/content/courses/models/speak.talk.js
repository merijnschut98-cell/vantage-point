// Model cards of speak.talk: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 29 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });
const OURS = L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing');

export default {
  'speak.talk.summary.wrong': {
    shape: 'loop',
    own: true,
    name: L('Terug in één zin', 'Back in one sentence'),
    by: OURS,
    alt: L('Een rondje van vier stappen: wachten, samenvatten, klopt dat vragen, luisteren wat hij verbetert, en weer wachten.', 'A circle of four steps: wait, summarise, ask if that is right, hear the correction, and wait again.'),
    draw: { steps: [L('Wacht', 'Wait'), L('Vat samen', 'Summarise'), L('Klopt dat?', 'Right?'), L('Luister', 'Listen')] },
    parts: [
      [L('Wacht', 'Wait'), L('Tel tot twee. Vaak komt er nog een tweede stuk.', 'Count to two. Often a second part follows.')],
      [L('Vat samen', 'Summarise'), L('Eén zin in je eigen woorden, met zijn punt erin. Niet jouw conclusie.', 'One sentence in your own words, with their point in it. Not your conclusion.')],
      [L('Klopt dat?', 'Right?'), L('Vraag het en wees stil. Praat niet zelf door.', 'Ask it and be quiet. Don’t talk on.')],
      [L('Luister', 'Listen'), L('Zat je ernaast? Geef de verbetering terug. LSD: luisteren, samenvatten, doorvragen.', 'Were you off? Give the correction back. LSD: listen, summarise, ask on.')],
    ],
    work: L('Een planner: “De order is weer veranderd.” Jij wacht. “En niemand belt mij.” Jij: “Je hoort het steeds te laat. Klopt dat?”', 'A planner: “The order changed again.” You wait. “And nobody calls me.” You: “You keep hearing it too late. Is that right?”'),
  },

  'speak.talk.feeling.two': {
    shape: 'halves',
    name: L('Inhoud en gevoel', 'Content and feeling'),
    // content and feeling: the passage "Listen for Total Meaning"
    by: L('Carl Rogers en Richard Farson, 1957; eigen tekening', 'Carl Rogers and Richard Farson, 1957; our own drawing'),
    source: 'https://www.gordontraining.com/wp-content/uploads/Active_Listening.pdf',
    alt: L('Een tekstballon in twee helften: boven de inhoud, wat er gebeurde, onder het gevoel, wat het met hem doet.', 'A speech bubble in two halves: on top the content, what happened; below the feeling, what it does to them.'),
    draw: {
      top: { name: L('Inhoud', 'Content'), ask: L('Wat er gebeurde', 'What happened') },
      bottom: { name: L('Gevoel', 'Feeling'), ask: L('Wat het met hem doet', 'What it does to them') },
    },
    parts: [
      [L('Inhoud', 'Content'), L('Het nieuws: de feiten die je kunt navertellen.', 'The news: the facts you could repeat.')],
      [L('Gevoel', 'Feeling'), L('Wat het met hem doet hoor je aan woorden en toon: moe, trots, boos, opgelucht.', 'What it does to them shows in words and tone: tired, proud, angry, relieved.')],
      [L('Samen', 'Together'), L('Antwoord je alleen op het nieuws, dan blijft de helft liggen.', 'Answer only the news, and half of it is left lying.')],
    ],
    work: L('Een collega zegt: “Nou, de audit zit er eindelijk op.” De audit is de inhoud. In “eindelijk” hoor je hoe zwaar het was.', 'A colleague says: “Well, the audit is finally over.” The audit is the content. In “finally” you hear how heavy it was.'),
  },

  'speak.talk.worry.under': {
    shape: 'rows',
    own: true,
    name: L('Waar antwoord je op?', 'What do you answer?'),
    by: OURS,
    alt: L('Drie regels: een rustige vraag beantwoord je, hoge emotie geef je terug, bij steeds een nieuw bezwaar vraag je naar de zorg.', 'Three rows: answer a calm question, give back strong emotion, and when objections keep coming, ask about the worry.'),
    draw: {
      ways: [
        { when: L('Rustige vraag', 'Calm question'), then: L('Geef antwoord', 'Answer') },
        { when: L('Het zit hoog', 'Feelings run high'), then: L('Eerst het gevoel terug', 'Give back the feeling') },
        { when: L('Bezwaar na bezwaar', 'One objection after another'), then: L('Vraag naar de zorg', 'Ask about the worry') },
      ],
    },
    parts: [
      [L('Vraag', 'Question'), L('Bij een rustige vraag hoef je geen drama te zoeken.', 'With a calm question there is no drama to look for.')],
      [L('Gevoel', 'Feeling'), L('Het zit hoog als ze harder praat of iets drie keer zegt: benoem dat eerst.', 'Feelings run high when they get louder or say it three times: name that first.')],
      [L('Zorg', 'Worry'), L('Bezwaar na bezwaar? Vraag naar de zorg eronder, raad niet, en wees stil.', 'One objection after another? Ask about the worry underneath, don’t guess, and be quiet.')],
    ],
    work: L('Een magazijnchef heeft op elk antwoord over de scanner een nieuw bezwaar. Jij vraagt: “Stel dat we hem invoeren. Wat mag er niet misgaan?”', 'A warehouse lead answers every reply about the scanner with a new objection. You ask: “Say we bring it in. What must not go wrong?”'),
  },

  'speak.talk.room.invite': {
    shape: 'steps',
    own: true,
    name: L('Uitnodiging met een uitweg', 'An invitation with a way out'),
    by: OURS,
    alt: L('Drie stappen: zeg waarom je juist hem vraagt, vraag iets kleins, geef hem een uitweg.', 'Three steps: say why you ask this person, ask something small, give them a way out.'),
    draw: {
      steps: [
        { label: L('Waarom hij', 'Why them'), ask: L('Jij draaide vannacht de dienst.', 'You worked the night shift.') },
        { label: L('Iets kleins', 'Something small'), ask: L('Viel je iets op aan de band?', 'Did you notice anything about the belt?') },
        { label: L('Een uitweg', 'A way out'), ask: L('Een mailtje morgen mag ook.', 'An email tomorrow is fine too.') },
      ],
    },
    parts: [
      [L('Waarom hij', 'Why them'), L('Zo hoort hij dat hij iets weet wat de rest niet weet.', 'It tells them they know something the rest don’t.')],
      [L('Iets kleins', 'Something small'), L('Een kleine vraag over iets wat hij zag, niet zijn mening over alles.', 'A small question about something they saw, not their view on everything.')],
      [L('Een uitweg', 'A way out'), L('Zonder uitweg is het een beurt, en dan zeg je wat veilig is.', 'Without one it is a turn, and then people say what is safe.')],
    ],
    work: L('Je vraagt Noor: “Jij draaide vannacht de dienst. Viel je iets op aan de band? Een mailtje morgen mag ook.”', 'You ask Noor: “You worked the night shift. Did you notice anything about the belt? An email tomorrow is fine too.”'),
  },

  'speak.talk.open.make': {
    shape: 'pair',
    own: true,
    name: L('Gesloten en open', 'Closed and open'),
    by: OURS,
    alt: L('Een gesloten vraag krijgt alleen ja. Dezelfde vraag met wat erin krijgt een heel verhaal terug.', 'A closed question only gets a yes. The same question with what in it gets a whole story back.'),
    draw: {
      panels: [
        { head: L('Gesloten', 'Closed'), say: L('“Ging de oplevering goed?”', '“Did the handover go well?”'), back: L('“Ja.”', '“Yes.”') },
        { head: L('Open', 'Open'), say: L('“Wat gebeurde er bij de oplevering?”', '“What happened at the handover?”'), back: L('“Nou, de klant kwam een uur te vroeg, en toen …”', '“Well, the client came an hour early, and then …”') },
      ],
    },
    parts: [
      [L('Gesloten', 'Closed'), L('De ander is klaar met ja of nee.', 'A yes or a no is all the other needs to say.')],
      [L('Ombouwen', 'Rebuild'), L('Haal je gok eruit: “Kwam het door de file?” wordt “Wat hield hem op?”', 'Drop your guess: “Was it traffic?” becomes “What held him up?”')],
      [L('Gesloten mag ook', 'Closed is fine too'), L('Goed als je iets wilt controleren of laten beslissen.', 'Fine when you want to check something or get a decision.')],
    ],
    work: L('“Ging de oplevering goed?” “Ja.” Maar: “Wat gebeurde er bij de oplevering?” “Nou, de klant kwam een uur te vroeg, en toen …”', '“Did the handover go well?” “Yes.” But: “What happened at the handover?” “Well, the client came an hour early, and then …”'),
  },

  'speak.talk.hook.which': {
    shape: 'hooks',
    own: true,
    name: L('Haken in een zin', 'Hooks in a sentence'),
    by: OURS,
    alt: L('Eén zin met daaronder drie woorden, elk aan een haak: dinsdag, rek en weer. Aan weer hangt het meeste.', 'One sentence with three of its words below, each on a hook: Tuesday, rack and again. Most hangs on again.'),
    draw: {
      said: L('“Dinsdag stond het rek weer leeg.”', '“On Tuesday the rack was empty again.”'),
      words: [{ word: L('dinsdag', 'Tuesday') }, { word: L('rek', 'rack') }, { word: L('weer', 'again'), big: true }],
      note: L('Kies de haak met het meeste eraan', 'Pick the hook with the most on it'),
    },
    parts: [
      [L('Veel erachter', 'A lot behind it'), L('Een oordeel (ramp), een herhaling (weer) of iets wat niet af is (eigenlijk).', 'A judgement (nightmare), a repeat (again) or something unfinished (actually).')],
      [L('Weinig erachter', 'Little behind it'), L('Getallen en namen. Die kun je later nog vragen.', 'Numbers and names. You can ask about those later.')],
      [L('Jouw vraag', 'Your question'), L('Kies de haak met het meeste eraan: “Weer, zei je. Wat gebeurde er eerder?”', 'Pick the hook with the most on it: “Again, you said. What happened before?”')],
    ],
    work: L('Een collega zegt: “Dinsdag stond het rek weer leeg.” Niet vragen welk rek. Wel: “Weer, zei je. Hoe ging het de vorige keer?”', 'A colleague says: “On Tuesday the rack was empty again.” Don’t ask which rack. Ask: “Again, you said. How did it go last time?”'),
  },

  'speak.talk.funnel.precise': {
    shape: 'funnel',
    own: true,
    name: L('De trechter', 'The funnel'),
    by: OURS,
    alt: L('Een trechter met drie lagen van breed naar smal: eerst breed, dan precies, dan controle.', 'A funnel with three layers from wide to narrow: first broad, then precise, then check.'),
    draw: { note: L('Van breed naar precies', 'From broad to precise'), layers: [L('Breed', 'Broad'), L('Precies', 'Precise'), L('Controle', 'Check')] },
    parts: [
      [L('Breed', 'Broad'), L('Van breed naar precies, zo hoor je eerst wat hij belangrijk vindt: “Wat gaat er mis?”', 'From broad to precise: first you hear what matters to them. “What goes wrong?”')],
      [L('Precies', 'Precise'), L('Kies één stuk uit zijn antwoord en vraag daarop door.', 'Pick one piece of their answer and ask about that.')],
      [L('Controle', 'Check'), L('Zeg in één zin wat je hoorde en vraag of het klopt.', 'Say in one sentence what you heard and ask if that is right.')],
    ],
    work: L('“Wat gaat er mis bij het laden?” “Welke pallet bleef staan?” “Dus de pallet voor Zwolle stond bij het verkeerde dok. Klopt dat?”', '“What goes wrong with the loading?” “Which pallet stayed behind?” “So the Zwolle pallet was at the wrong dock. Is that right?”'),
  },

  'speak.talk.upward.quiet': {
    shape: 'steps',
    own: true,
    name: L('Reden, vraag, stil', 'Reason, question, silence'),
    by: OURS,
    alt: L('Drie stappen: eerst de reden waarom je vraagt, dan één vraag, dan stil zijn.', 'Three steps: first why you are asking, then one question, then silence.'),
    draw: {
      steps: [
        { label: L('Reden', 'Reason'), ask: L('“Ik moet maandag het rooster rondsturen.”', '“I have to send the rota out on Monday.”') },
        { label: L('Eén vraag', 'One question'), ask: L('“Komt de extra ploeg er?”', '“Is the extra crew coming?”') },
        { label: L('Stil', 'Silence'), ask: L('Kijk haar aan en wacht.', 'Look at her and wait.') },
      ],
    },
    parts: [
      [L('Reden', 'Reason'), L('Kort en eerst, zodat ze niet hoeft te raden wat erachter zit.', 'Short and first, so she doesn’t have to guess what is behind it.')],
      [L('Eén vraag', 'One question'), L('Eén, niet drie achter elkaar.', 'One, not three in a row.')],
      [L('Stil', 'Silence'), L('Vul de stilte niet met “of het is nog te vroeg”. Daarmee geef je haar een uitweg.', 'Don’t fill the gap with “or maybe it’s too early”. That hands her a way out.')],
    ],
    work: L('“Ik moet maandag het rooster rondsturen.” “Komt de extra ploeg er?” Daarna zeg je niets meer en wacht je, ook als het lang duurt.', '“I have to send the rota out on Monday.” “Is the extra crew coming?” Then you say no more and wait, even if it takes long.'),
  },

  'speak.talk.opener.detail': {
    shape: 'stones',
    own: true,
    name: L('Zien, geven, vragen', 'See, give, ask'),
    by: OURS,
    alt: L('Drie stenen door het water van jou naar de ander: begin bij wat je ziet, geef iets van jezelf, stel een vraag terug.', 'Three stones across the water from you to them: start with what you see, give something of yourself, ask back.'),
    draw: {
      from: L('jij', 'you'), to: L('de ander', 'the other person'),
      steps: [L('Zien', 'See'), L('Geven', 'Give'), L('Vragen', 'Ask')],
    },
    parts: [
      [L('Zien', 'See'), L('Iets wat jullie allebei zien: de rij, de regen, de koeken.', 'Something you both see: the queue, the rain, the biscuits.')],
      [L('Geven', 'Give'), L('Eén klein ding van jezelf, je eigen detail.', 'One small thing of your own, your own detail.')],
      [L('Vragen', 'Ask'), L('Eén vraag terug. Zo kan de ander meedoen, maar hoeft niet.', 'One question back. The other can join in, but doesn’t have to.')],
    ],
    work: L('Bij de printer: “Hij doet het. Ik had al een uur uitgetrokken. Heb jij hem gemaakt?”', 'At the printer: “It works. I had set an hour aside. Did you fix it?”'),
  },

  'speak.talk.exit.stop': {
    shape: 'steps',
    own: true,
    name: L('Doorpraten en stoppen', 'Keeping it going and stopping'),
    by: OURS,
    alt: L('Drie stappen: gooi een haakje uit, pak op wat de ander aanbiedt, en sluit af met een slotzin.', 'Three steps: throw out a hook, pick up what the other offers, and close with a last line.'),
    draw: {
      steps: [
        { label: L('Haakje', 'Hook'), ask: L('Geef iets waar de ander op door kan.', 'Give something the other can run with.') },
        { label: L('Oppakken', 'Pick up'), ask: L('Vraag door op wat hij aanbiedt.', 'Ask about what they offer.') },
        { label: L('Slotzin', 'Last line'), ask: L('Iets aardigs en waarom je gaat.', 'Something kind, and why you are leaving.') },
      ],
    },
    parts: [
      [L('Haakje', 'Hook'), L('Geef iets waar de ander op door kan. Dat is meer dan “prima”.', 'Give something the other can run with. That is more than “fine”.')],
      [L('Oppakken', 'Pick up'), L('Vraag door op wat hij aanbiedt.', 'Ask about what they offer.')],
      [L('Slotzin', 'Last line'), L('Iets aardigs en waarom je gaat. Neem de echte reden, en ga dan ook echt.', 'Something kind, and why you are leaving. Give the real reason, and then really go.')],
    ],
    work: L('“Leuk, die moestuin. Ik moet nu naar het overleg. Ik ben benieuwd of de courgettes het halen.”', '“Great, that vegetable plot. I have to get to the meeting now. I wonder if the courgettes will make it.”'),
  },

  'speak.talk.floor.curious': {
    shape: 'rows',
    own: true,
    name: L('Praatje op de vloer', 'Small talk on the floor'),
    by: OURS,
    alt: L('Drie situaties op de vloer: lawaai of haast, handen bezig, en even stil, met wat je dan doet.', 'Three moments on the floor: noise or hurry, busy hands, and a pause, with what you do in each.'),
    draw: {
      ways: [
        { when: L('Lawaai of haast', 'Noise or hurry'), then: L('Knik en wacht', 'Nod and wait') },
        { when: L('Handen bezig', 'Hands busy'), then: L('Nu geen vraag', 'No question now') },
        { when: L('Even rust', 'A quiet moment'), then: L('Vraag naar wat je ziet', 'Ask about what you see') },
      ],
    },
    parts: [
      [L('De plek', 'The place'), L('Bij lawaai of haast: knik en wacht. Kijk eerst hoeveel tijd er is.', 'With noise or hurry: nod and wait. First see how much time there is.')],
      [L('De handen', 'The hands'), L('Handen bezig? Nu geen vraag, wacht op een stilstand.', 'Hands busy? No question now, wait for a stop.')],
      [L('Nieuwsgierig', 'Curious'), L('Even rust? Vraag naar wat je ziet, niet naar loon, thuis of de baas.', 'A quiet moment? Ask about what you see, not pay, home or the boss.')],
    ],
    work: L('Een monteur sleutelt aan een pomp. Je knikt en wacht. Als hij zijn doek pakt: “Hoe hoor je dat het lager op is?”', 'A fitter is working on a pump. You nod and wait. When he picks up his cloth: “How can you hear the bearing has gone?”'),
  },

  'speak.talk.business.tactic': {
    shape: 'rows',
    own: true,
    name: L('Van praatje naar werk', 'From small talk to work'),
    by: OURS,
    alt: L('Drie regels: wil je helpen, zeg dan openlijk dat je overstapt; past het niet, vandaag niet; geen reden die je hardop zegt, dan niet vragen.', 'Three rows: to help, say openly that you switch; if it does not fit, not today; no reason you would say aloud, then do not ask.'),
    draw: {
      ways: [
        { when: L('Je wilt helpen', 'You want to help'), then: L('Zeg dat je overstapt', 'Say you are switching') },
        { when: L('Het past nu niet', 'Not the moment'), then: L('Vandaag niet', 'Not today') },
        { when: L('Reden die je verzwijgt', 'Reason you would hide'), then: L('Vraag het niet', 'Don’t ask it') },
      ],
    },
    parts: [
      [L('Openlijk', 'Openly'), L('Je wilt helpen? Zeg dat je overstapt: “Mag ik even over werk?”', 'You want to help? Say you are switching: “May I talk shop for a moment?”')],
      [L('Vandaag niet', 'Not today'), L('Het past nu niet: een concurrent hoort mee, het is vertrouwelijk of jij kunt niet leveren.', 'Not the moment: a competitor is listening, it is confidential, or you can’t deliver.')],
      [L('De toets', 'The test'), L('Reden die je verzwijgt? Kun je niet hardop zeggen waarom je het vraagt, vraag het niet.', 'Reason you would hide? If you can’t say why you ask out loud, don’t ask it.')],
    ],
    work: L('Iemand klaagt over zijn voorraad, jullie kunnen helpen. “Mag ik over werk beginnen? Ik denk dat wij hier iets aan kunnen doen.”', 'Someone grumbles about their stock and you can help. “May I talk shop? I think we could do something about that.”'),
  },

  'speak.talk.yesand.and': {
    shape: 'pair',
    name: L('Ja, maar en ja, en', 'Yes, but and yes, and'),
    by: L('Vuistregel uit het improvisatietheater; eigen tekening', 'A rule of thumb from improv theatre; our own drawing'),
    source: 'https://en.wikipedia.org/wiki/Yes,_and...',
    alt: L('Op ja, maar volgt een discussie over het bezwaar. Op ja, en bouwt de ander verder aan het idee.', 'Yes, but leads to an argument about the objection. Yes, and lets the other build on the idea.'),
    draw: {
      panels: [
        { head: L('Ja, maar', 'Yes, but'), say: L('“Ja, maar wie ruimt dat op?”', '“Yes, but who will clear it up?”'), back: L('“Dat valt wel mee.” Nu gaat het over opruimen.', '“It won’t be that bad.” Now it is about clearing up.') },
        { head: L('Ja, en', 'Yes, and'), say: L('“Ja, en dan beginnen we met één tafel.”', '“Yes, and we start with one table.”'), back: L('“Bij het raam!” Het idee groeit.', '“By the window!” The idea grows.') },
      ],
    },
    parts: [
      [L('Ja', 'Yes'), L('Je neemt het idee serieus.', 'You take the idea seriously.')],
      [L('En', 'And'), L('Jij voegt iets toe: een eerste stap, een persoon of een voorbeeld.', 'You add something: a first step, a person or an example.')],
      [L('Niet hetzelfde als akkoord', 'Not the same as agreeing'), L('Je zegt niet dat het doorgaat.', 'You are not saying it will happen.')],
    ],
    work: L('“Ja, maar wie ruimt dat op?” “Dat valt wel mee.” Nu gaat het over opruimen. “Ja, en dan beginnen we met één tafel.” “Bij het raam!” Het idee groeit.', '“Yes, but who will clear it up?” “It won’t be that bad.” Now it is about clearing up. “Yes, and we start with one table.” “By the window!” The idea grows.'),
  },

  'speak.talk.build.problem': {
    shape: 'stairs',
    own: true,
    name: L('Voortbouwen', 'Building on an idea'),
    by: OURS,
    alt: L('Een trap van drie treden: zoek het bruikbare deel, zet er iets bij, noem dan het probleem als vraag.', 'Stairs with three steps: find the useful part, add something, then name the problem as a question.'),
    draw: {
      steps: [
        { mark: '1', label: L('Bruikbare deel', 'Useful part') },
        { mark: '2', label: L('Iets erbij', 'Add something') },
        { mark: '3', label: L('Probleem als vraag', 'Problem as a question'), on: true },
      ],
    },
    parts: [
      [L('Bruikbare deel', 'Useful part'), L('Wat wil hij bereiken? Zeg dat je dat ook wilt.', 'What do they want to achieve? Say you want that too.')],
      [L('Iets erbij', 'Add something'), L('“Ja, en”: doe er iets van jezelf bij, zonder te beloven.', '“Yes, and”: add something of your own, without promising.')],
      [L('Probleem als vraag', 'Problem as a question'), L('Los het samen op. Hij kent het werk vaak beter.', 'Solve it together. They often know the work better.')],
    ],
    work: L('Idee: een radio in de hal. “Sfeer wil ik ook. Ja, en in de pauze kan het al. Hoe horen we dan de heftruck?”', 'Idea: a radio in the hall. “I want atmosphere too. Yes, and breaks could work already. How do we still hear the forklift?”'),
  },

  'speak.talk.cool.stop': {
    shape: 'rows',
    own: true,
    name: L('De spanning laten zakken', 'Letting the tension drop'),
    by: OURS,
    alt: L('Vijf regels: bij door elkaar praten vertragen, bij fel teruggeven, dan het gezamenlijk belang, bij herhaling schorsen, bij dreiging stoppen.', 'Five rows: talking over each other, slow down; heated, give it back; then shared aim; repeating, pause; threats, stop.'),
    draw: {
      ways: [
        { when: L('Door elkaar', 'Talking at once'), then: L('Vertraag', 'Slow down') },
        { when: L('Het wordt fel', 'It gets heated'), then: L('Geef terug', 'Give it back') },
        { when: L('Ze willen iets samen', 'They share an aim'), then: L('Noem het belang', 'Name the aim') },
        { when: L('Derde keer rond', 'Third time round'), then: L('Schors', 'Take a break') },
        { when: L('Dreiging of gevaar', 'Threat or danger'), then: L('Stop het overleg', 'Stop the meeting') },
      ],
    },
    parts: [
      [L('Vertraag', 'Slow down'), L('Praten ze door elkaar? Praat zelf langzamer en geef om de beurt het woord.', 'Talking at once? Speak more slowly yourself and give each a turn.')],
      [L('Geef terug', 'Give it back'), L('Het wordt fel: zeg wat je van allebei hoort.', 'It gets heated: say what you hear from both.')],
      [L('Noem het belang', 'Name the aim'), L('Ze willen iets samen? Zeg wat, als het echt waar is.', 'They share an aim? Say which, if it is really true.')],
      [L('Schors', 'Take a break'), L('Gaat het voor de derde keer rond? Pauze, met een tijd en een opdracht.', 'Third time round? A break, with a time and a task.')],
      [L('Stop', 'Stop'), L('Dreiging of gevaar? Haal de leidinggevende. Direct gevaar: 112.', 'Threat or danger? Get the manager. Immediate danger: 112.')],
    ],
    work: L('Twee teamleiders praten door elkaar over de enige laadpaal. Jij: “Mila, maak je zin af. Daarna Bo.” Komt het voor de derde keer terug: “Koffie. Om half drie verder, met jullie ritten.”', 'Two team leads talk at once about the only charging point. You: “Mila, finish your sentence. Then Bo.” When it comes round a third time: “Coffee. Back at half past two, with your trips.”'),
  },

  'speak.talk.steer.question': {
    shape: 'steps',
    own: true,
    name: L('Terug naar de vraag', 'Back to the question'),
    by: OURS,
    alt: L('Vier stappen: weeg of het een zijspoor is, erken het punt, parkeer het met naam en dag, noem de vraag van nu.', 'Four steps: weigh whether it is a side track, acknowledge the point, park it with a name and a day, name the question now.'),
    draw: {
      steps: [
        { label: L('Weeg', 'Weigh'), ask: L('Zijspoor, of het echte onderwerp?', 'Side track, or the real subject?') },
        { label: L('Erken', 'Acknowledge'), ask: L('Zijn naam, en zijn punt.', 'Their name, and their point.') },
        { label: L('Parkeer', 'Park'), ask: L('Wie pakt het op, en wanneer?', 'Who picks it up, and when?') },
        { label: L('Vraag van nu', 'Question now'), ask: L('Stel hem aan iemand.', 'Put it to someone.') },
      ],
    },
    parts: [
      [L('Weeg', 'Weigh'), L('Zijspoor, of het echte onderwerp? Gevaar of het echte onderwerp pak je wél op.', 'Side track, or the real subject? Danger or the real subject you do take up.')],
      [L('Erken', 'Acknowledge'), L('Zijn naam, en zijn punt. Wacht op een ademhaling en praat niet harder.', 'Their name, and their point. Wait for a breath and don’t talk louder.')],
      [L('Parkeer', 'Park'), L('Wie pakt het op, en wanneer? Zonder dat is het wegwuiven.', 'Who picks it up, and when? Without that it is brushing off.')],
      [L('Vraag van nu', 'Question now'), L('Stel hem aan iemand. Zonder die zin begint het zijspoor opnieuw.', 'Put it to someone. Without that the side track starts again.')],
    ],
    work: L('“Ravi, die lange rij in de kantine snap ik. Donderdag bel ik de kok, vrijdag hoor je wat hij zei. De vraag nu: Ilse, wie neemt de nachtploeg over?”', '“Ravi, I get it, that canteen queue is long. I’ll call the cook on Thursday and tell you on Friday what he said. The question now: Ilse, who takes over the night shift?”'),
  },
};
