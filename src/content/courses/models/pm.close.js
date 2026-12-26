// Model cards of pm.close: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // The registered mark and the owner's own summary: https://www.barbaraminto.com/. Named once, with the mark; own drawing, own words.
  'pm.close.report.pyramid': {
    shape: 'blocks',
    name: L('Piramideprincipe', 'Pyramid principle'),
    by: L('Naar Barbara Minto, 1985 (Minto Pyramid Principle®)', 'After Barbara Minto, 1985 (Minto Pyramid Principle®)'),
    source: 'https://en.wikipedia.org/wiki/Barbara_Minto',
    alt: L('Piramide van blokken: bovenaan de hoofdboodschap, daaronder drie onderbouwende punten, onderaan het bewijs.', 'Pyramid of blocks: the main message on top, three supporting points under it, the evidence at the bottom.'),
    draw: {
      note: L('antwoord eerst', 'answer first'),
      top: L('hoofdboodschap', 'main message'),
      points: [L('punt 1', 'point 1'), L('punt 2', 'point 2'), L('punt 3', 'point 3')],
      facts: L('bewijs', 'evidence'),
    },
    parts: [
      [L('Hoofdboodschap', 'Main message'), L('Je conclusie in een of twee zinnen. Daar begin je mee.', 'Your conclusion in one or two sentences. That is where you start.')],
      [L('Punt 1, punt 2, punt 3', 'Point 1, point 2, point 3'), L('Een stuk of drie onderbouwende punten: waarom klopt je conclusie?', 'About three supporting points: why is your conclusion right?')],
      [L('Bewijs', 'Evidence'), L('Cijfers en feiten, elk onder het punt waar ze bij horen.', 'Figures and facts, each under the point they belong to.')],
    ],
    work: L('“De afzeggingen gingen van 18 naar 7%, en de planningsteams draaien de nieuwe check zelf.” Dat is je eerste zin. De grafiek met voor en na staat eronder, als bewijs.', '“Cancellations went from 18 to 7%, and the planning teams now run the new check themselves.” That is your first sentence. The chart with before and after comes below it, as evidence.'),
  },

  // Run chart: https://en.wikipedia.org/wiki/Run_chart (median line and runs); six or more is the lesson's rule.
  'pm.close.runchart.limits': {
    shape: 'runchart',
    name: L('Run chart', 'Run chart'),
    by: L('Kwaliteitspraktijk, geen bekende bedenker. Eigen tekening.', 'Quality practice, no known author. Our own drawing.'),
    source: 'https://en.wikipedia.org/wiki/Run_chart',
    alt: L('Weekwaarden als stippen met de mediaan van de nulmeting als lijn. Na de verandering liggen er acht op rij onder.', 'Weekly values as dots with the median of the baseline as a line. After the change eight in a row lie below it.'),
    draw: {
      before: [8, 6, 9, 7, 11, 7.5, 9.5, 8], after: [6.5, 7, 5.5, 6, 5, 6.2, 4.8, 5.4],
      baseline: L('nulmeting', 'baseline'), changed: L('na de verandering', 'after the change'), median: L('mediaan', 'median'),
      row: L('op rij', 'in a row'), shift: L('verschuiving', 'shift'), time: L('weken', 'weeks'),
    },
    parts: [
      [L('Stippen', 'Dots'), L('Eén waarde per week, in de volgorde van de tijd.', 'One value a week, in order of time.')],
      [L('Mediaan', 'Median'), L('De middelste waarde van de nulmeting, doorgetrokken naar de weken daarna.', 'The middle value of the baseline, drawn on into the weeks after.')],
      [L('Verschuiving', 'Shift'), L('Zes of meer punten op rij aan dezelfde kant. Toeval doet dat zelden.', 'Six or more points in a row on the same side. Chance rarely does that.')],
    ],
    work: L('Je telt per week de fouten in leveringen. Teken eerst de oude weken met hun mediaan; zet daarna elke nieuwe week erbij, ook de tegenvallers.', 'You count delivery errors each week. First draw the old weeks with their median; then add every new week, the disappointing ones too.'),
  },

  // Single and double loop: https://en.wikipedia.org/wiki/Double-loop_learning
  'pm.close.lessonbank.loops': {
    shape: 'doubleloop',
    name: L('Enkele en dubbele lus', 'Single and double loop'),
    by: L('Chris Argyris en Donald Schön, 1978', 'Chris Argyris and Donald Schön, 1978'),
    source: 'https://en.wikipedia.org/wiki/Double-loop_learning',
    alt: L('Aanname, aanpak, resultaat onder elkaar. Een kleine lus gaat terug naar de aanpak, een grote naar de aanname.', 'Assumption, approach and result below each other. A small loop goes back to the approach, a large one to the assumption.'),
    draw: { rule: L('aanname', 'assumption'), action: L('uitvoering', 'execution'), result: L('resultaat', 'result'), single: L('enkele lus', 'single loop'), double: L('dubbele lus', 'double loop') },
    parts: [
      [L('Enkele lus', 'Single loop'), L('Het resultaat valt tegen: je doet hetzelfde beter. De aanname blijft staan.', 'The result disappoints: you do the same thing better. The assumption stays.')],
      [L('Dubbele lus', 'Double loop'), L('Je gaat verder terug en vraagt of de aanname onder je aanpak wel klopt.', 'You go further back and ask whether the assumption under your approach is right.')],
      [L('Waarom lastig', 'Why it is hard'), L('Het raakt aan hoe men het altijd deed, en dat schuurt.', 'It touches how people have always done it, and that rubs.')],
    ],
    work: L('Niemand leest het weekrapport op tijd. Eerder versturen is enkele lus. Vragen wie welk besluit neemt met dat rapport is dubbele lus.', 'Nobody reads the weekly report in time. Sending it earlier is single loop. Asking who takes which decision with that report is double loop.'),
  },

  // Difference in differences: https://en.wikipedia.org/wiki/Difference_in_differences
  'pm.close.attribution.did': {
    shape: 'did',
    name: L('Verschil-in-verschillen', 'Difference-in-differences'),
    by: L('Economie; bekend voorbeeld: Card en Krueger, 1994', 'Economics; well-known example: Card and Krueger, 1994'),
    source: 'https://en.wikipedia.org/wiki/Difference_in_differences',
    alt: L('Twee lijnen dalen. Het gat tussen jouw lijn en de vergelijkbare lijn gaat van 12 naar 4.', 'Two lines fall. The gap between your line and the comparable line goes from 12 to 4.'),
    draw: {
      yours: [24, 14], other: [12, 10],
      mine: L('jouw lijn', 'your line'), theirs: L('vergelijkbare lijn', 'comparable line'),
      before: L('ervoor', 'before'), after: L('erna', 'after'), gap: L('gat', 'gap'), effect: L('effect', 'effect'),
    },
    parts: [
      [L('Jouw lijn en de andere', 'Your line and the other'), L('De getallen zijn procenten stilstand. De vergelijkbare lijn had geen project.', 'The numbers are percentages of downtime. The comparable line had no project.')],
      [L('Gat ervoor en erna', 'Gap before and after'), L('Hoeveel jouw lijn boven de andere lag, vóór en na je project.', 'How far your line was above the other, before and after your project.')],
      [L('Effect', 'Effect'), L('Het gat kromp met 8 procentpunt. Jouw lijn daalde 10, de andere 2: hetzelfde antwoord.', 'The gap shrank by 8 percentage points. Your line fell 10, the other 2: the same answer.')],
      [L('De aanname', 'The assumption'), L('Zonder project waren beide lijnen gelijk op gegaan.', 'Without the project both lines would have moved alike.')],
    ],
    work: L('Eén vestiging krijgt een nieuwe balie-indeling. Vergelijk de wachttijd daar met een vestiging die niets veranderde, in dezelfde maanden.', 'One branch gets a new counter layout. Compare the waiting time there with a branch that changed nothing, over the same months.'),
  },

  // Sunk cost: https://en.wikipedia.org/wiki/Sunk_cost
  'pm.close.stop.money': {
    shape: 'sunk',
    name: L('Verzonken kosten', 'Sunk costs'),
    own: true,
    alt: L('Onder water ligt het geld dat al is uitgegeven. Vanaf vandaag kies je: afmaken of laten liggen.', 'Under water lies the money already spent. From today you choose: finish it or leave it.'),
    draw: { spent: L('al uitgegeven', 'already spent'), gone: L('komt niet terug, wat je ook kiest', 'does not come back, whatever you choose'), today: L('vandaag', 'today'), choose: L('kijk alleen vooruit', 'only look ahead'), ways: [L('afmaken', 'finish it'), L('laten liggen', 'leave it')] },
    parts: [
      [L('Al uitgegeven', 'Already spent'), L('Dit geld komt niet terug, wat je ook kiest. Daarom telt het niet mee.', 'This money does not come back, whatever you choose. So it does not count.')],
      [L('Vooruit', 'Ahead'), L('Kijk alleen vooruit: afmaken of laten liggen, op wat het vanaf vandaag nog kost en oplevert.', 'Only look ahead: finish it or leave it, on what it costs and brings from today.')],
      [L('De valkuil', 'The trap'), L('Mensen gaan door omdat er al zoveel in zit. Stoppen voelt als verlies.', 'People carry on because so much is in it already. Stopping feels like a loss.')],
    ],
    work: L('Een half gebouwde website bij een leverancier die je niet meer vertrouwt: reken wat afbouwen nog kost, niet wat er al betaald is.', 'A half-built website at a supplier you no longer trust: work out what completing it still costs, not what has been paid.'),
  },

  // The 4Ls: https://www.ebgconsulting.com/blog/the-4ls-a-retrospective-technique/ (Gorman and Gottesdiener, 2010)
  'pm.close.formats.choose': {
    shape: 'fourl',
    name: L('De 4L', 'The 4Ls'),
    by: L('Mary Gorman en Ellen Gottesdiener, 2010', 'Mary Gorman and Ellen Gottesdiener, 2010'),
    source: 'https://www.ebgconsulting.com/blog/the-4ls-a-retrospective-technique/',
    alt: L('Vier vakken: liked, learned, lacked en longed for, elk met een korte vraag.', 'Four boxes: liked, learned, lacked and longed for, each with a short question.'),
    draw: {
      boxes: [
        { word: L('liked', 'liked'), ask: L('Wat vond je goed?', 'What went well for you?') },
        { word: L('learned', 'learned'), ask: L('Wat leerde je?', 'What did you learn?') },
        { word: L('lacked', 'lacked'), ask: L('Wat miste je?', 'What was missing?') },
        { word: L('longed for', 'longed for'), ask: L('Waar verlangde je naar?', 'What did you wish for?') },
      ],
    },
    parts: [
      [L('Liked', 'Liked'), L('Wat vond je goed? Dingen die je wilt houden.', 'What went well for you? Things you want to keep.')],
      [L('Learned', 'Learned'), L('Wat leerde je? Nieuwe kennis, ook uit fouten.', 'What did you learn? New knowledge, from mistakes too.')],
      [L('Lacked', 'Lacked'), L('Wat miste je? Iets wat nodig was, zoals informatie of tijd.', 'What was missing? Something needed, such as information or time.')],
      [L('Longed for', 'Longed for'), L('Waar verlangde je naar? Een wens, ook als niemand die nodig vond.', 'What did you wish for? A wish, even if nobody thought it necessary.')],
    ],
    work: L('Na de organisatie van een open dag: “Ik miste een plattegrond” hoort bij lacked, “ik had graag een dag extra gehad” bij longed for.', 'After organising an open day: “I missed a floor plan” goes under lacked, “I wish we had had one more day” under longed for.'),
  },

  // Five phases: https://www.mindtools.com/?p=59543 (Derby and Larsen, 2006)
  'pm.close.formats.close': {
    shape: 'steps',
    name: L('Vijf fases van een terugblik', 'Five retrospective phases'),
    by: L('Esther Derby en Diana Larsen, 2006', 'Esther Derby and Diana Larsen, 2006'),
    source: 'https://www.mindtools.com/?p=59543',
    alt: L('Vijf stappen omlaag: toon zetten, gegevens verzamelen, inzichten zoeken, besluiten en afsluiten, met minuten.', 'Five steps down: set the stage, gather data, generate insights, decide and close, with minutes.'),
    draw: {
      steps: [
        { label: L('de toon zetten', 'set the stage'), ask: L('10 minuten', '10 minutes') },
        { label: L('gegevens verzamelen', 'gather data'), ask: L('25 minuten', '25 minutes') },
        { label: L('inzichten zoeken', 'generate insights'), ask: L('25 minuten', '25 minutes') },
        { label: L('besluiten', 'decide'), ask: L('20 minuten', '20 minutes') },
        { label: L('afsluiten', 'close'), ask: L('10 minuten', '10 minutes') },
      ],
    },
    parts: [
      [L('De volgorde', 'The order'), L('Eerst op je gemak, dan wat er gebeurde, dan begrijpen, dan kiezen, dan afronden.', 'First at ease, then what happened, then understanding, then choosing, then wrapping up.')],
      [L('De minuten', 'The minutes'), L('10 minuten, 25 minuten, 25 minuten, 20 minuten en 10 minuten zijn een voorbeeld voor anderhalf uur.', '10 minutes, 25 minutes, 25 minutes, 20 minutes and 10 minutes are an example for ninety minutes.')],
      [L('Vooraf verdelen', 'Divide up front'), L('Zo eet het verhalen vertellen niet de tijd op die je voor acties nodig hebt.', 'Then storytelling does not eat the time you need for actions.')],
    ],
    work: L('Je hebt maar een uur na een beursdeelname. Verdeel dat vooraf over de vijf fases en zet de eindtijd van elke fase op de flip-over.', 'You only have an hour after a trade fair. Divide it over the five phases in advance and put each end time on the flip chart.'),
  },

  // NPS: https://en.wikipedia.org/wiki/Net_promoter_score
  'pm.close.evaluation.limits': {
    shape: 'nps',
    name: L('Net Promoter Score®', 'Net Promoter Score®'),
    by: L('Fred Reichheld (Bain), 2003', 'Fred Reichheld (Bain), 2003'),
    source: 'https://en.wikipedia.org/wiki/Net_promoter_score',
    alt: L('Schaal van 0 tot 10: 0 tot en met 6 critici, 7 en 8 passief, 9 en 10 promotors. NPS is promotors min critici.', 'Scale from 0 to 10: 0 to 6 detractors, 7 and 8 passive, 9 and 10 promoters. NPS is promoters minus detractors.'),
    draw: {
      scale: L('schaal van 0 tot 10', 'scale from 0 to 10'),
      groups: [{ from: 0, to: 6, name: L('critici', 'detractors') }, { from: 7, to: 8, name: L('passief', 'passive') }, { from: 9, to: 10, name: L('promotors', 'promoters') }],
      sum: L('% promotors − % critici', '% promoters − % detractors'),
    },
    parts: [
      [L('De vraag', 'The question'), L('Hoe waarschijnlijk beveel je ons aan, op een schaal van 0 tot 10?', 'How likely are you to recommend us, on a scale from 0 to 10?')],
      [L('Aftrekken', 'Subtract'), L('NPS = % promotors − % critici. Passieven tellen alleen mee in het totaal.', 'NPS = % promoters − % detractors. Passives only count in the total.')],
      [L('De uitkomst', 'The result'), L('Een getal van −100 tot +100, geen percentage van tevreden mensen.', 'A number from −100 to +100, not a share of satisfied people.')],
      [L('Wees voorzichtig', 'Be careful'), L('Onderzoek bevestigde niet dat dit groei beter voorspelt dan andere maten.', 'Research did not confirm that it predicts growth better than other measures.')],
    ],
    work: L('Een sportschool krijgt veel zevens. De score blijft laag, al klaagt niemand. Vraag die leden wat er mist om het aan vrienden aan te raden.', 'A gym gets lots of sevens. The score stays low, though nobody complains. Ask those members what is missing for them to recommend it.'),
  },
};
