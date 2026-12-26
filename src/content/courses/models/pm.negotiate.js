// Model cards of pm.negotiate: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.negotiate.interests.position': {
    shape: 'berg',
    name: L('Standpunt en belang', 'Position and interest'),
    by: L('Fisher en Ury, 1981', 'Fisher and Ury, 1981'),
    source: 'https://en.wikipedia.org/wiki/Getting_to_Yes',
    alt: L('IJsberg: boven water het standpunt, wat iemand zegt te willen. Eronder het belang: waarom hij dat wil.', 'Iceberg: above the water the position, what someone says they want. Below it the interest: why they want it.'),
    draw: {
      above: { label: L('Standpunt', 'Position'), note: L('zegt te willen', 'says they want') },
      below: { label: L('Belang', 'Interest'), note: L('waarom hij dat wil', 'why they want it') },
    },
    parts: [
      [L('Standpunt', 'Position'), L('De eis die je hoort.', 'The demand you hear.')],
      [L('Belang', 'Interest'), L('De reden erachter: daar is ruimte.', 'The reason behind it: there is room.')],
      [L('Vraag door', 'Ask on'), L('Waarvoor wil je dat?', 'What do you want it for?')],
    ],
    work: L('Eist iemand een weekrapport? Vraag waar hij het voor gebruikt.', 'A weekly report demanded? Ask what it is used for.'),
  },

  'pm.negotiate.batna.theirs': {
    shape: 'zopa',
    name: L('BATNA en ZOPA', 'BATNA and ZOPA'),
    by: L('BATNA: Fisher en Ury, 1981', 'BATNA: Fisher and Ury, 1981'),
    source: 'https://en.wikipedia.org/wiki/Getting_to_Yes',
    alt: L('Jouw BATNA bepaalt jouw ondergrens. Twee balken van prijzen: overlappen ze, dan is er een ZOPA; liggen ze uit elkaar, dan geen.', 'Your BATNA sets your walk-away point. Two price bars: if they overlap there is a ZOPA; if they lie apart, there is none.'),
    draw: {
      batna: L('BATNA', 'BATNA'),
      you: L('jij', 'you'),
      them: L('zij', 'them'),
      floor: L('jouw ondergrens', 'your limit'),
      zone: L('ZOPA', 'ZOPA'),
      theirs: L('die van hen', 'theirs'),
      none: L('Geen ZOPA', 'No ZOPA'),
      price: L('prijs', 'price'),
    },
    parts: [
      [L('BATNA', 'BATNA'), L('Zonder deal. Daaruit komt je grens.', 'No deal: your limit follows from it.')],
      [L('ZOPA', 'ZOPA'), L('Hier zeggen jij en zij allebei ja.', 'Where you and they both say yes.')],
      [L('Geen ZOPA', 'No ZOPA'), L('Verander wat op tafel ligt.', 'Change what is on the table.')],
    ],
    work: L('Wat doet de klant als jij nee zegt?', 'If you say no, what do they do?'),
  },

  'pm.negotiate.concede.pattern': {
    shape: 'concede',
    name: L('Concessiepatroon', 'Concession pattern'),
    own: true,
    alt: L('Trap omlaag vanaf je opening: stappen van 2 dagen, 1 dag en een halve dag, steeds kleiner, die boven de ondergrens eindigen.', 'Steps down from your opening: 2 days, 1 day and half a day, each smaller, ending above your walk-away point.'),
    draw: {
      open: L('je opening', 'your opening'),
      steps: [{ size: 2, label: L('2 dagen', '2 days') }, { size: 1, label: L('1 dag', '1 day') }, { size: 0.5, label: L('½ dag', '½ day') }],
      floor: L('je ondergrens', 'your walk-away point'),
      note: L('dicht bij je grens', 'close to your limit'),
    },
    parts: [
      [L('Krimpend', 'Shrinking'), L('2 dagen, 1 dag, ½ dag: bijna op.', '2 days, 1 day, ½ day: nearly out.')],
      [L('Gelijk of groeiend', 'Equal or growing'), L('Er is nog ruimte.', 'There is room left.')],
      [L('Geen wet', 'Not a law'), L('Gangbaar advies; geef langzaam.', 'Common advice; give slowly.')],
    ],
    work: L('Op een uurtarief: € 8, dan € 4, dan € 2 eraf, telkens tegen iets terug.', 'On an hourly rate: €8 off, then €4, then €2, each for something in return.'),
  },

  'pm.negotiate.package.value': {
    shape: 'cakes',
    name: L('Claimen en creëren', 'Claim and create'),
    own: true,
    alt: L('Een kleine taart die je doormidden snijdt, en daaronder een grotere taart die eerst door uitruilen is gegroeid.', 'A small cake cut in two, and below it a bigger cake that grew first through trading.'),
    draw: {
      claim: L('Waarde claimen', 'Claiming value'),
      you: L('jij', 'you'),
      them: L('zij', 'them'),
      cut: L('verdelen wat er is', 'dividing what is there'),
      trade: L('uitruilen', 'logrolling'),
      create: L('Waarde creëren', 'Creating value'),
      bigger: L('het geheel groter maken', 'making the total bigger'),
    },
    parts: [
      [L('Claimen', 'Claiming'), L('Wat jij wint, verliest de ander.', 'What you win, they lose.')],
      [L('Creëren', 'Creating'), L('Ruilen maakt het geheel groter.', 'Trading makes the total bigger.')],
      [L('In de praktijk', 'In practice'), L('De meeste deals hebben beide.', 'Most deals have both.')],
    ],
    work: L('Jij wilt een langer contract, zij later betalen. Ruil die twee in plaats van over elk te vechten.', 'You want a longer contract, they want to pay later. Swap the two instead of fighting over each.'),
  },

  'pm.negotiate.package.meso': {
    shape: 'blocks',
    name: L('MESO-pakketten', 'MESO packages'),
    by: L('Onder anderen Medvec en Galinsky', 'Medvec, Galinsky and others'),
    source: 'https://www.pon.harvard.edu/daily/dealmaking-daily/the-benefits-of-multiple-offers/',
    alt: L('Drie pakketten die voor jou evenveel waard zijn, tegelijk aangeboden. De ander kiest en laat zo zien wat hij waardeert.', 'Three packages of equal worth to you, offered at once. The other side chooses and so shows what they value.'),
    draw: {
      note: L('tegelijk', 'at once'),
      top: L('evenveel waard', 'worth the same to you'),
      points: [L('Optie A', 'Option A'), L('Optie B', 'Option B'), L('Optie C', 'Option C')],
      under: [L('start in maart', 'start in March'), L('start in mei', 'start in May'), L('andere mix', 'other mix')],
    },
    parts: [
      [L('Gelijk in waarde', 'Equal in value'), L('Elke keuze is voor jou prima.', 'Any choice is fine for you.')],
      [L('Tegelijk', 'At once'), L('Optie C: andere mix, tegelijk.', 'Option C: other mix, at once.')],
      [L('Hun keuze', 'Their choice'), L('Laat zien wat zij waarderen.', 'Shows what they value.')],
    ],
    work: L('Onderhoud: A goedkoop en trager, B snel en duurder, C per jaar.', 'Maintenance: A cheap and slower, B fast and dearer, C yearly.'),
  },

  'pm.negotiate.no.yesnoyes': {
    shape: 'tree',
    name: L('Ja, nee, ja', 'Yes, no, yes'),
    by: L('William Ury, 2007', 'William Ury, 2007'),
    source: 'https://cdlib.org/cdlinfo/2010/06/09/do-you-need-help-saying-no/',
    alt: L('Boom: in de wortels het eerste ja, als stam een duidelijk nee, als takken het tweede ja met een optie, ruil of later moment.', 'Tree: the first yes in the roots, a clear no as the trunk, the second yes as branches: an option, a trade, a later time.'),
    draw: {
      offers: [L('optie', 'option'), L('ruil', 'trade'), L('later moment', 'later time')],
      third: L('Ja tegen iets anders', 'Yes to something else'),
      no: L('Nee', 'No'),
      clear: L('duidelijk', 'clear'),
      first: L('Ja tegen wat je beschermt', 'Yes to what you are protecting'),
    },
    parts: [
      [L('Ja: wortels', 'Yes: roots'), L('Wat je beschermt.', 'What you protect.')],
      [L('Nee: stam', 'No: trunk'), L('Duidelijk, gedragen door het ja.', 'Clear, carried by the yes.')],
      [L('Ja: takken', 'Yes: branches'), L('Wat wel kan.', 'What you can do.')],
    ],
    work: L('“Kwaliteit telt, dus vandaag geen extra rapport. Dinsdag wel.”', '“Quality matters, so no extra report today. Tuesday works.”'),
  },

  'pm.negotiate.assert.modes': {
    shape: 'modes',
    name: L('Vijf conflictstijlen', 'Five conflict modes'),
    by: L('Thomas en Kilmann, 1974', 'Thomas and Kilmann, 1974'),
    source: 'https://en.wikipedia.org/wiki/Thomas%E2%80%93Kilmann_Conflict_Mode_Instrument',
    alt: L('Twee assen, assertiviteit en coöperativiteit, met vijf stijlen: concurreren, samenwerken, compromis sluiten in het midden, vermijden en toegeven.', 'Two axes, assertiveness and cooperativeness, with five modes: competing, collaborating, compromising in the middle, avoiding and accommodating.'),
    draw: {
      y: L('assertiviteit', 'assertiveness'),
      x: L('coöperativiteit', 'cooperativeness'),
      competing: L('concurreren', 'competing'),
      collaborating: L('samenwerken', 'collaborating'),
      compromising: L('compromis sluiten', 'compromising'),
      avoiding: L('vermijden', 'avoiding'),
      accommodating: L('toegeven', 'accommodating'),
    },
    parts: [
      [L('Assertiviteit', 'Assertiveness'), L('Opkomen voor jezelf.', 'Pushing your own concerns.')],
      [L('Coöperativiteit', 'Cooperativeness'), L('Opkomen voor de ander.', 'Looking after theirs.')],
      [L('Geen beste', 'No best'), L('Elke stijl heeft zijn moment.', 'Every mode has its moment.')],
    ],
    work: L('Over een kamer geef je toe, over veiligheid concurreer je.', 'Accommodate on a room, compete on safety.'),
  },

  'pm.negotiate.prepare.sheet': {
    shape: 'prep',
    name: L('Voorbereidingsblad', 'Preparation sheet'),
    by: L('Eigen blad, na Malhotra en Bazerman', 'Our sheet, after Malhotra and Bazerman'),
    source: 'https://www.pon.harvard.edu/daily/business-negotiations/negotiation-preparation-strategies',
    alt: L('Blad met vijf regels in twee kolommen: onderhandelpunten, prioriteiten, BATNA, ondergrens en streefpunt, voor jou en de ander als schatting.', 'Sheet with five lines in two columns: issues, priorities, BATNA, walk-away point and target point, for you and estimated for them.'),
    draw: {
      you: L('jij', 'you'),
      them: L('de ander', 'them'),
      rows: [L('punten', 'issues'), L('prioriteiten', 'priorities'), L('BATNA', 'BATNA'), L('ondergrens', 'walk-away'), L('streefpunt', 'target')],
      note: L('schatting', 'estimates'),
    },
    parts: [
      [L('Vijf regels', 'Five lines'), L('Voor jou en voor de ander.', 'For you and for them.')],
      [L('Rangorde', 'Ranking'), L('Verschil? Daar kun je ruilen.', 'Differs? There you can trade.')],
      [L('Vraagteken', 'Question mark'), L('Schatting: nog uitzoeken.', 'Estimates: still to find out.')],
    ],
    work: L('Training: zet prijs en data erop.', 'Training: add price and dates.'),
  },

  'pm.negotiate.anchor.anchor': {
    shape: 'anchor',
    name: L('Anker', 'Anchor'),
    by: L('Tversky en Kahneman, 1974', 'Tversky and Kahneman, 1974'),
    source: 'https://en.wikipedia.org/wiki/Anchoring_effect',
    alt: L('Een anker op het eerste getal. Drie latere schattingen hangen aan touwen en worden ernaartoe getrokken.', 'An anchor at the first number. Three later estimates hang on ropes and are pulled towards it.'),
    draw: {
      first: L('het eerste getal', 'the first number'),
      guesses: L('latere schattingen', 'later estimates'),
      axis: L('getal', 'number'),
      note: L('trekt ieders schatting naar zich toe', 'pulls everyone’s estimates towards it'),
    },
    parts: [
      [L('Eerste getal', 'First number'), L('Trekt, ook als het willekeurig is.', 'Pulls, even when arbitrary.')],
      [L('Latere schattingen', 'Later estimates'), L('Stellen te weinig bij.', 'Adjust too little.')],
      [L('Zelf beginnen', 'Go first'), L('Loont meestal als je de markt kent.', 'Usually pays if you know the market.')],
    ],
    work: L('Noemt een inkoper eerst een budget? Pak je vooraf opgeschreven getal en reden erbij.', 'Does a buyer name a budget first? Take out the number and reason you wrote down beforehand.'),
  },

  'pm.negotiate.senior.fvr': {
    shape: 'steps',
    name: L('Feit, visie, verzoek', 'Fact, view, request'),
    own: true,
    alt: L('Drie stappen omlaag: het feit, dan je visie, dan je verzoek, elk met de vraag die je jezelf stelt.', 'Three steps down: the fact, then your view, then your request, each with the question you ask yourself.'),
    draw: {
      steps: [
        { label: L('Feit', 'Fact'), ask: L('De data laat X zien', 'The data shows X') },
        { label: L('Visie', 'View'), ask: L('Ik denk dat dat Y betekent', 'I think that means Y') },
        { label: L('Verzoek', 'Request'), ask: L('Ik wil voorstellen Z te checken', 'I’d like us to check Z') },
      ],
    },
    parts: [
      [L('Feit', 'Fact'), L('“De data laat X zien.”', '“The data shows X.”')],
      [L('Visie', 'View'), L('Jouw lezing; te betwisten.', 'Your reading; open to dispute.')],
      [L('Verzoek', 'Request'), L('De volgende stap.', 'The next step.')],
    ],
    work: L('“Drie van vijf leveringen waren te laat. Ik denk dat het plan te krap is. Kijken we vrijdag samen?”', '“Three of five deliveries were late. I think the plan is too tight. Shall we check it on Friday?”'),
  },

  'pm.negotiate.escalate.bridge': {
    shape: 'bridge',
    name: L('Gouden brug', 'Golden bridge'),
    by: L('Beeld van William Ury, 1991', 'Image from William Ury, 1991'),
    source: 'https://www.beyondintractability.org/bksum/ury-gettingpast',
    alt: L('Gouden brug over het water, van hun standpunt naar ja, met drie dingen die oversteken makkelijk maken.', 'A golden bridge over the water, from their position to yes, with three things that make crossing easy.'),
    draw: {
      from: L('de ander', 'the other side'),
      to: L('zonder gezichtsverlies', 'without losing face'),
      planks: [L('Erken hun zorgen', 'Credit their concerns'), L('met de nieuwe data', 'with the new data'), L('het besluit aankondigen', 'announce the decision')],
    },
    parts: [
      [L('Zorgen', 'Concerns'), L('Erken ze eerst.', 'Credit them first.')],
      [L('Reden', 'Reason'), L('Nieuwe data: draaien mag.', 'New data: moving is fine.')],
      [L('Na het besluit', 'After it'), L('Bedank en voer volledig uit.', 'Thank them, carry it out fully.')],
    ],
    work: L('“Met de storingscijfers is opnieuw kijken logisch. Vertel jij het?”', '“With the fault figures, a new look makes sense. Will you tell them?”'),
  },
};
