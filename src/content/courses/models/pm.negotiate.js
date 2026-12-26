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
      above: { label: L('Standpunt', 'Position'), note: L('wat iemand zegt te willen', 'what someone says they want') },
      below: { label: L('Belang', 'Interest'), note: L('waarom hij dat wil', 'why they want it') },
    },
    parts: [
      [L('Standpunt', 'Position'), L('Wat iemand zegt te willen. Daarop kun je vooral ja of nee zeggen.', 'What someone says they want. You can mostly only answer it with yes or no.')],
      [L('Belang', 'Interest'), L('Waarom hij dat wil. Dat kan vaak op meer manieren, dus daar zit ruimte.', 'Why they want it. There are often several ways to give them that, so there is room.')],
      [L('Vraag door', 'Keep asking'), L('“Waarvoor heb je dat nodig?” Zo kom je van het standpunt bij het belang.', '“What do you need it for?” That takes you from the position to the interest.')],
    ],
    work: L('Een manager eist elke week een rapport. Hij blijkt alleen te willen weten of de levering op tijd komt. Eén bericht op vrijdag is dan misschien genoeg.', 'A manager demands a report every week. It turns out he only wants to know whether the delivery is on time. One message on Friday may then be enough.'),
  },

  'pm.negotiate.batna.theirs': {
    shape: 'zopa',
    name: L('BATNA en ZOPA', 'BATNA and ZOPA'),
    by: L('BATNA: Fisher en Ury, 1981', 'BATNA: Fisher and Ury, 1981'),
    source: 'https://en.wikipedia.org/wiki/Getting_to_Yes',
    alt: L('Jij verkoopt. Jouw BATNA bepaalt jouw ondergrens. Overlappen jouw prijzen en die van hen, dan is dat stuk de ZOPA; liggen ze uit elkaar, dan is er geen.', 'You sell. Your BATNA sets your limit. Where your prices and theirs overlap is the ZOPA; if they lie apart, there is none.'),
    draw: {
      batna: L('BATNA', 'BATNA'),
      you: L('jij', 'you'),
      them: L('zij', 'them'),
      floor: L('jouw ondergrens', 'your limit'),
      zone: L('ZOPA', 'ZOPA'),
      theirs: L('hun grens', 'their limit'),
      none: L('Geen ZOPA', 'No ZOPA'),
      price: L('prijs', 'price'),
    },
    parts: [
      [L('BATNA', 'BATNA'), L('Wat je doet als er geen deal komt. Daaruit volgt jouw ondergrens.', 'What you do if there is no deal. Your limit follows from it.')],
      [L('ZOPA', 'ZOPA'), L('De ruimte tussen jouw ondergrens en hun grens. Elke prijs daarin is voor beide beter dan geen deal.', 'The range between your limit and their limit. Any price in it suits both better than no deal.')],
      [L('Geen ZOPA', 'No ZOPA'), L('De grenzen overlappen niet. Verander dan wat er op tafel ligt, zoals de hoeveelheid werk.', 'The limits do not overlap. Then change what is on the table, such as the amount of work.')],
    ],
    work: L('Jij verkoopt een training en gaat niet onder €2.000. De klant gaat niet boven €2.600: elke prijs daartussen kan. Stopt hij al bij €1.800, dan is er geen ZOPA.', 'You sell a training course and will not go below €2,000. The client will not go above €2,600: any price in between works. If they stop at €1,800, there is no ZOPA.'),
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
      [L('Kleinere stappen', 'Smaller steps'), L('2 dagen, dan 1 dag, dan ½ dag: de ander merkt dat je dicht bij je grens zit.', '2 days, then 1 day, then ½ day: the other side sees you are close to your limit.')],
      [L('Gelijke of grotere stappen', 'Equal or bigger steps'), L('Die zeggen dat er nog genoeg ruimte is. De ander blijft dan vragen.', 'These say there is plenty of room left, so the other side keeps asking.')],
      [L('Geen wet', 'Not a law'), L('Het is gangbaar advies van trainers. Geef langzaam: een grote stap aan het begin maakt je opening ongeloofwaardig.', 'It is common advice from trainers. Give slowly: a big first step makes your opening hard to believe.')],
    ],
    work: L('Je zakt met je uurtarief eerst €8, dan €4 en dan €2. Bij elke stap vraag je iets terug, zoals een langer contract.', 'You lower your hourly rate by €8, then €4, then €2. At each step you ask for something in return, such as a longer contract.'),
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
      [L('Claimen', 'Claiming'), L('Je verdeelt wat er is. Wat jij wint, verliest de ander.', 'You divide what is there. What you win, the other side loses.')],
      [L('Creëren', 'Creating'), L('Je ruilt punten die jullie verschillend waarderen. Zo krijgen jullie allebei meer.', 'You trade issues that you value differently. That way you both get more.')],
      [L('Allebei', 'Both'), L('De meeste deals hebben beide. Behandel vijf punten dus niet als vijf losse gevechten.', 'Most deals have both. So do not treat five issues as five separate fights.')],
    ],
    work: L('Jij wilt vooral een langer contract, de klant wil vooral later betalen. Geef elkaar die twee punten, in plaats van over elk punt apart te vechten.', 'You mainly want a longer contract, the client mainly wants to pay later. Give each other those two points instead of fighting over each one.'),
  },

  'pm.negotiate.package.meso': {
    shape: 'blocks',
    name: L('MESO-pakketten', 'MESO packages'),
    by: L('Onderzoek: Leonardelli, Medvec, Galinsky en anderen, 2019', 'Research: Leonardelli, Medvec, Galinsky and others, 2019'),
    source: 'https://ideas.repec.org/a/eee/jobhdp/v152y2019icp64-83.html',
    alt: L('Drie pakketten die voor jou evenveel waard zijn, tegelijk aangeboden. De ander kiest en laat zo zien wat hij waardeert.', 'Three packages of equal worth to you, offered at once. The other side chooses and so shows what they value.'),
    draw: {
      note: L('tegelijk', 'at once'),
      top: L('voor jou evenveel waard', 'worth the same to you'),
      points: [L('Optie A', 'Option A'), L('Optie B', 'Option B'), L('Optie C', 'Option C')],
      under: [L('20 dagen, start in maart', '20 days, start in March'), L('18 dagen, start in mei', '18 days, start in May'), L('15 dagen, kleinere scope', '15 days, smaller scope')],
    },
    parts: [
      [L('Voor jou evenveel waard', 'Worth the same to you'), L('Welk pakket de ander ook kiest, jij bent er even blij mee.', 'Whichever package they choose, you are equally happy with it.')],
      [L('Tegelijk', 'At once'), L('Je legt ze samen op tafel. De ander vergelijkt en zegt niet alleen ja of nee.', 'You put them on the table together. The other side compares instead of only saying yes or no.')],
      [L('Hun keuze', 'Their choice'), L('Kiest de klant optie C (15 dagen, kleinere scope), dan telt de prijs waarschijnlijk zwaar.', 'If the client picks option C (15 days, smaller scope), the price probably matters a lot.')],
    ],
    work: L('Je biedt een onderhoudscontract aan: goedkoop maar trager, duur maar binnen een dag, of een vaste prijs per jaar. De keuze laat zien wat de klant belangrijk vindt.', 'You offer a maintenance contract: cheap but slower, expensive but within a day, or a fixed price per year. The choice shows what the client values.'),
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
      [L('Ja: de wortels', 'Yes: the roots'), L('Begin met wat je beschermt, zoals een belofte of de kwaliteit van je werk.', 'Start with what you are protecting, such as a promise or the quality of your work.')],
      [L('Nee: de stam', 'No: the trunk'), L('Zeg duidelijk nee, zonder eromheen te praten. Het eerste ja legt uit waarom.', 'Say a clear no, without talking around it. The first yes explains why.')],
      [L('Ja: de takken', 'Yes: the branches'), L('Zeg wat er wel kan: een andere optie, een ruil of een later moment.', 'Say what is possible: another option, a trade or a later time.')],
    ],
    work: L('“Ik wil jullie audit goed afmaken. Daarom maak ik deze week geen extra analyse. Vind je die belangrijker, dan laat ik de presentatie vallen.”', '“I want to finish your audit properly. So I won’t do an extra analysis this week. If that matters more to you, I can drop the presentation.”'),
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
      [L('Assertiviteit', 'Assertiveness'), L('Hoe sterk je opkomt voor wat jij wilt. Hoger in de tekening is sterker.', 'How strongly you stand up for what you want. Higher in the drawing is stronger.')],
      [L('Coöperativiteit', 'Cooperativeness'), L('Hoeveel je rekening houdt met wat de ander wil. Verder naar rechts is meer.', 'How much you take into account what the other wants. Further right is more.')],
      [L('Geen beste stijl', 'No best mode'), L('Geef toe op kleine dingen, werk samen op wat voor allebei telt, concurreer alleen op je rode lijnen.', 'Accommodate on small things, collaborate on what matters to both, compete only on your red lines.')],
    ],
    work: L('Over de vergaderruimte geef je toe. Aan de planning werk je samen, want die telt voor jullie allebei. Een meetresultaat aanpassen doe je niet, hoe hard de ander ook aandringt.', 'You accommodate on the meeting room. You collaborate on the planning, because it matters to both of you. You will not change a measured result, however hard the other side pushes.'),
  },

  'pm.negotiate.prepare.sheet': {
    shape: 'prep',
    name: L('Voorbereidingsblad', 'Preparation sheet'),
    by: L('Eigen blad, naar Malhotra en Bazerman, 2007', 'Our own sheet, after Malhotra and Bazerman, 2007'),
    source: 'https://www.pon.harvard.edu/daily/business-negotiations/negotiation-preparation-strategies',
    alt: L('Blad met vijf regels in twee kolommen: onderhandelpunten, prioriteiten, BATNA, ondergrens en streefpunt, voor jou en de ander als schatting.', 'Sheet with five lines in two columns: issues, priorities, BATNA, walk-away point and target point, for you and estimated for them.'),
    draw: {
      you: L('jij', 'you'),
      them: L('de ander', 'them'),
      rows: [L('onderhandelpunten', 'issues'), L('prioriteiten', 'priorities'), L('BATNA', 'BATNA'), L('ondergrens', 'walk-away point'), L('streefpunt', 'target point')],
      note: L('schatting', 'estimates'),
    },
    parts: [
      [L('Vijf regels', 'Five lines'), L('Vul ze eerst voor jezelf in en daarna voor de ander.', 'Fill them in for yourself first, and then for the other side.')],
      [L('Prioriteiten', 'Priorities'), L('Zet de punten op volgorde. Waar jullie volgorde verschilt, kun je later ruilen.', 'Put the issues in order. Where your orders differ, you can trade later.')],
      [L('Vraagteken', 'Question mark'), L('Wat je over de ander invult, is een schatting. Schrijf op wat je nog moet uitzoeken.', 'What you fill in for them is an estimate. Write down what you still need to find out.')],
    ],
    work: L('Je gaat onderhandelen over een training. Voor jou telt de prijs het meest, en je denkt dat de klant vooral de datum belangrijk vindt. Dat vraag je na.', 'You are going to negotiate a training course. The price matters most to you, and you think the client cares most about the date. You check that with them.'),
  },

  'pm.negotiate.anchor.anchor': {
    shape: 'anchor',
    name: L('Anker', 'Anchor'),
    by: L('Tversky en Kahneman, 1974', 'Tversky and Kahneman, 1974'),
    source: 'https://en.wikipedia.org/wiki/Anchoring_effect',
    alt: L('Een lijn met getallen. Bij het eerste getal hangt een anker. Drie latere schattingen zitten met touwen aan het anker vast en worden ernaartoe getrokken.', 'A line of numbers. An anchor hangs at the first number. Three later estimates are tied to the anchor with ropes and are pulled towards it.'),
    draw: {
      first: L('het eerste getal', 'the first number'),
      guesses: L('latere schattingen', 'later estimates'),
      axis: L('getal', 'number'),
      note: L('trekt ieders schatting naar zich toe', 'pulls everyone’s estimates towards it'),
    },
    parts: [
      [L('Het eerste getal', 'The first number'), L('Dat trekt aan ieders schatting, ook als het willekeurig is.', 'It pulls on everyone’s estimate, even when it is arbitrary.')],
      [L('Latere schattingen', 'Later estimates'), L('Mensen stellen bij vanaf het eerste getal, en meestal te weinig.', 'People adjust from the first number, and usually too little.')],
      [L('Zelf beginnen', 'Going first'), L('Ken je de markt goed, dan loont het meestal om zelf het eerste getal te noemen.', 'If you know the market well, it usually pays to name the first number yourself.')],
    ],
    work: L('Je vraagt een collega hoelang een klus duurt en zegt erbij: “Ik dacht aan drie dagen.” Zijn schatting komt dan vaak dicht bij drie uit. Vraag dus eerst zijn getal.', 'You ask a colleague how long a job takes and add: “I was thinking three days.” Their estimate will often end up close to three. So ask for their number first.'),
  },

  'pm.negotiate.senior.fvr': {
    shape: 'steps',
    name: L('Feit, visie, verzoek', 'Fact, view, request'),
    own: true,
    alt: L('Drie stappen omlaag: het feit dat je kunt controleren, dan je visie, jouw lezing, en dan je verzoek: wat je wilt dat er gebeurt.', 'Three steps down: the fact that can be checked, then your view, your reading, and then your request: what you want to happen.'),
    draw: {
      steps: [
        { label: L('Feit', 'Fact'), ask: L('wat je kunt controleren', 'what can be checked') },
        { label: L('Visie', 'View'), ask: L('jouw lezing', 'your reading') },
        { label: L('Verzoek', 'Request'), ask: L('wat je wilt dat er gebeurt', 'what you want to happen') },
      ],
    },
    parts: [
      [L('Feit', 'Fact'), L('Wat je kunt controleren, zoals een getal of een datum. Daar begin je mee.', 'What can be checked, such as a number or a date. You start with that.')],
      [L('Visie', 'View'), L('Jouw lezing van het feit. De ander mag die betwisten en het feit toch accepteren.', 'Your reading of the fact. The other side may dispute it and still accept the fact.')],
      [L('Verzoek', 'Request'), L('Wat je wilt dat er gebeurt. Zo wordt onenigheid een volgende stap.', 'What you want to happen. That turns disagreement into a next step.')],
    ],
    work: L('“Drie van de vijf leveringen kwamen te laat. Ik denk dat de planning te krap is. Zullen we die vrijdag samen nalopen?”', '“Three of the five deliveries were late. I think the planning is too tight. Shall we go through it together on Friday?”'),
  },

  'pm.negotiate.escalate.bridge': {
    shape: 'bridge',
    name: L('Gouden brug', 'Golden bridge'),
    by: L('Beeld van William Ury, 1991', 'Image from William Ury, 1991'),
    source: 'https://www.beyondintractability.org/bksum/ury-gettingpast',
    alt: L('Een gouden brug over het water, van hun nee naar een ja zonder gezichtsverlies. Eronder drie dingen die de oversteek makkelijk maken.', 'A golden bridge over the water, from their no to a yes without losing face. Below it, three things that make crossing easy.'),
    draw: {
      from: L('hun nee', 'their no'),
      to: L('ja zonder gezichtsverlies', 'yes without losing face'),
      planks: [L('Erken hun zorgen', 'Credit their concerns'), L('Geef nieuwe data als reden', 'Give new data as a reason'), L('Laat hen het besluit aankondigen', 'Let them announce the decision')],
    },
    parts: [
      [L('De brug', 'The bridge'), L('Die loopt van hun nee naar een ja zonder gezichtsverlies.', 'It runs from their no to a yes without losing face.')],
      [L('Zorgen', 'Concerns'), L('Zeg eerst wat er klopt aan hun bezwaar.', 'First say what is right about their objection.')],
      [L('Reden', 'Reason'), L('Geef nieuwe data als reden. Dan verandert iemand van mening zonder ongelijk te bekennen.', 'Give new data as a reason. Then someone can change their mind without admitting they were wrong.')],
      [L('Besluit', 'Decision'), L('Laat hen het vertellen: dan is het ook van hen. Bedank ze daarna.', 'Let them announce it, so it is theirs too. Then thank them.')],
    ],
    work: L('“Je zorg over stilstand was terecht. Met de nieuwe storingscijfers is het logisch om er opnieuw naar te kijken. Wil jij het besluit aan je team vertellen?”', '“You were right to worry about downtime. With the new fault figures it makes sense to look again. Would you like to tell your team about the decision?”'),
  },
};
