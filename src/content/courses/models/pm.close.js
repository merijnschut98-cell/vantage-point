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
      before: [8.5, 6, 9, 7, 11, 7.5, 9.5, 7.8], after: [6.5, 7, 5.5, 6, 5, 6.2, 4.8, 5.4],
      baseline: L('nulmeting', 'baseline'), changed: L('na de verandering', 'after the change'), median: L('mediaan', 'median'),
      row: L('op rij', 'in a row'), shift: L('verschuiving', 'shift'), time: L('weken', 'weeks'),
    },
    parts: [
      [L('Stippen', 'Dots'), L('Elke stip is de waarde van één week. Ze staan op volgorde van de tijd.', 'Each dot is the value of one week. They stand in order of time.')],
      [L('Mediaan', 'Median'), L('Deze lijn is de middelste waarde van de nulmeting. Je trekt hem door naar de weken daarna.', 'This line is the middle value of the baseline. You draw it on into the weeks after.')],
      [L('Verschuiving', 'Shift'), L('Zes of meer stippen op rij aan dezelfde kant is zelden toeval. Hier zijn het er acht.', 'Six or more dots in a row on the same side is rarely chance. Here there are eight.')],
    ],
    work: L('Na een nieuwe paklijst heb je één topweek met weinig foute leveringen. Eén stip is nog geen verschuiving: houd de grafiek bij en wacht.', 'After a new packing list you have one great week with few wrong deliveries. One dot is not yet a shift: keep the chart going and wait.'),
  },

  // Single and double loop: https://en.wikipedia.org/wiki/Double-loop_learning
  'pm.close.lessonbank.loops': {
    shape: 'doubleloop',
    name: L('Enkele en dubbele lus', 'Single and double loop'),
    by: L('Chris Argyris en Donald Schön, 1978', 'Chris Argyris and Donald Schön, 1978'),
    source: 'https://en.wikipedia.org/wiki/Double-loop_learning',
    alt: L('Aanname, uitvoering, resultaat onder elkaar. Een kleine lus gaat terug naar de uitvoering, een grote naar de aanname.', 'Assumption, execution and result below each other. A small loop goes back to the execution, a large one to the assumption.'),
    draw: { rule: L('aanname', 'assumption'), action: L('uitvoering', 'execution'), result: L('resultaat', 'result'), single: L('enkele lus', 'single loop'), double: L('dubbele lus', 'double loop') },
    parts: [
      [L('Enkele lus', 'Single loop'), L('Het resultaat valt tegen en je verbetert de uitvoering. De aanname blijft staan.', 'The result disappoints and you improve the execution. The assumption stays.')],
      [L('Dubbele lus', 'Double loop'), L('Je gaat een stap verder terug en vraagt of de aanname erachter wel klopt.', 'You go one step further back and ask whether the assumption behind it is right.')],
      [L('Waarom lastig', 'Why it is hard'), L('De dubbele lus raakt aan hoe mensen het altijd al doen. Dat voelt al snel als kritiek.', 'The double loop touches how people have always worked. That soon feels like criticism.')],
    ],
    work: L('Niemand leest het weekrapport op tijd. Eerder versturen is de enkele lus. Bij de dubbele lus vraag je of iemand dat rapport eigenlijk nodig heeft.', 'Nobody reads the weekly report in time. Sending it earlier is the single loop. In the double loop you ask whether anyone needs that report at all.'),
  },

  // Difference in differences: https://en.wikipedia.org/wiki/Difference_in_differences
  'pm.close.attribution.did': {
    shape: 'did',
    name: L('Verschil-in-verschillen', 'Difference-in-differences'),
    by: L('Economie; bekend voorbeeld: Card en Krueger, 1994', 'Economics; well-known example: Card and Krueger, 1994'),
    source: 'https://en.wikipedia.org/wiki/Difference_in_differences',
    alt: L('Jouw lijn daalt van 24 naar 14, een vergelijkbare lijn van 12 naar 10. Zonder project was jouw lijn op 22 uitgekomen: het effect is 8.', 'Your line falls from 24 to 14, a comparable line from 12 to 10. Without the project yours would have ended at 22: the effect is 8.'),
    draw: {
      yours: [24, 14], other: [12, 10],
      mine: L('jouw lijn', 'your line'), theirs: L('vergelijkbare lijn', 'comparable line'), without: L('jouw lijn zonder project', 'your line without the project'),
      before: L('ervoor', 'before'), after: L('erna', 'after'), effect: L('effect', 'effect'),
    },
    parts: [
      [L('De twee lijnen', 'The two lines'), L('De getallen zijn procenten stilstand, ervoor en erna. Op de vergelijkbare lijn liep geen project.', 'The numbers are percentages of downtime, before and after. There was no project on the comparable line.')],
      [L('Zonder project', 'Without the project'), L('De andere lijn daalde vanzelf 2. Dan was jouw lijn zonder project ook 2 gedaald, naar 22.', 'The other line fell 2 on its own. Your line without the project would then end at 22.')],
      [L('Effect', 'Effect'), L('Jouw lijn daalde 10. Daarvan komt 2 niet door jou, dus het effect is 8 procentpunt.', 'Your line fell 10. Of that, 2 is not your doing, so the effect is 8 percentage points.')],
      [L('De aanname', 'The assumption'), L('Dit klopt alleen als de twee lijnen zonder project gelijk op waren gegaan.', 'This only holds if the two lines would have moved alike without the project.')],
    ],
    work: L('Eén vestiging krijgt een nieuwe balie-indeling. Vergelijk de wachttijd daar met die van een vestiging waar niets veranderde, in dezelfde maanden. Wat daar vanzelf veranderde, trek je eraf.', 'One branch gets a new counter layout. Compare the waiting time there with that of a branch where nothing changed, over the same months. What changed there on its own, you subtract.'),
  },

  // Sunk cost: https://en.wikipedia.org/wiki/Sunk_cost
  'pm.close.stop.money': {
    shape: 'sunk',
    name: L('Verzonken kosten', 'Sunk costs'),
    own: true,
    alt: L('Onder water ligt het geld dat al is uitgegeven. Vanaf vandaag kies je: afmaken of laten liggen.', 'Under water lies the money already spent. From today you choose: finish it or leave it.'),
    draw: { spent: L('al uitgegeven', 'already spent'), gone: L('komt niet terug, wat je ook kiest', 'does not come back, whatever you choose'), today: L('vandaag', 'today'), choose: L('kijk alleen vooruit', 'only look ahead'), ways: [L('afmaken', 'finish it'), L('laten liggen', 'leave it')] },
    parts: [
      [L('Al uitgegeven', 'Already spent'), L('Dit geld komt niet terug, wat je ook kiest. Het helpt je dus niet bij je keuze.', 'This money does not come back, whatever you choose. So it does not help you decide.')],
      [L('Vandaag', 'Today'), L('Afmaken of laten liggen? Kijk alleen vooruit: wat kost afmaken nog, en wat levert het dan op?', 'Finish it or leave it? Only look ahead: what does finishing still cost, and what does it bring?')],
      [L('De valkuil', 'The trap'), L('Mensen gaan vaak door omdat er al zoveel geld in zit. Stoppen voelt dan als verlies.', 'People often carry on because so much money is in it already. Stopping then feels like a loss.')],
    ],
    work: L('Een nieuwe website is half af en er is 30.000 euro betaald. Afbouwen kost nog 10.000, maar een kant-en-klare site die net zo goed is kost 4.000. Kies dan de tweede.', 'A new website is half done and 30,000 euros has been paid. Completing it costs another 10,000, but a ready-made site that is just as good costs 4,000. Then choose the second.'),
  },

  // The 4Ls: Parabol names Gorman and Gottesdiener as the makers; others name Derby and Larsen, so the card says "attributed to" (as the lesson does) and gives no year.
  'pm.close.formats.tension': {
    shape: 'fourl',
    name: L('De 4L', 'The 4Ls'),
    by: L('Toegeschreven aan Mary Gorman en Ellen Gottesdiener', 'Attributed to Mary Gorman and Ellen Gottesdiener'),
    source: 'https://www.parabol.co/templates/sprint-retrospectives/4ls-liked-learned-lacked-longed',
    alt: L('Vier vakken: liked, learned, lacked en longed for, elk met wat erin komt.', 'Four boxes: liked, learned, lacked and longed for, each with what goes in it.'),
    draw: {
      boxes: [
        { word: L('liked', 'liked'), ask: L('wat vond je goed', 'what you liked') },
        { word: L('learned', 'learned'), ask: L('wat leerde je', 'what you learned') },
        { word: L('lacked', 'lacked'), ask: L('wat miste je', 'what you lacked') },
        { word: L('longed for', 'longed for'), ask: L('waar verlangde je naar', 'what you longed for') },
      ],
    },
    parts: [
      [L('Liked', 'Liked'), L('Hier komt wat fijn werkte en wat je de volgende keer weer zo wilt.', 'Here you put what worked nicely and what you want again next time.')],
      [L('Learned', 'Learned'), L('Hier komt wat je eerst niet wist. Ook een fout kan je iets geleerd hebben.', 'Here you put what you did not know before. A mistake can teach you something too.')],
      [L('Lacked', 'Lacked'), L('Hier komt wat nodig was voor het werk en er niet was, zoals informatie.', 'Here you put what the work needed and was not there, such as information.')],
      [L('Longed for', 'Longed for'), L('Hier komt een wens: het ging ook zonder, maar ermee was het mooier geweest.', 'Here you put a wish: it worked without, but would have been nicer with it.')],
    ],
    work: L('Na de organisatie van een open dag: “Ik miste een plattegrond” hoort bij lacked, “ik had graag een dag extra gehad” bij longed for.', 'After organising an open day: “I missed a floor plan” goes under lacked, “I wish we had had one more day” under longed for.'),
  },

  // Five phases: the page below names the phases and the makers; the year 2006 is on the publisher's page, https://pragprog.com/titles/dlret/agile-retrospectives/
  'pm.close.formats.close': {
    shape: 'steps',
    name: L('Vijf fases van een terugblik', 'Five retrospective phases'),
    by: L('Esther Derby en Diana Larsen, 2006', 'Esther Derby and Diana Larsen, 2006'),
    source: 'https://retrium.com/ultimate-guide-to-agile-retrospectives/five-phases-of-a-successful-retrospective',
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
      [L('De volgorde', 'The order'), L('Je zoekt eerst uit wat er gebeurde en waarom. Pas daarna kies je wat je gaat doen.', 'First you find out what happened and why. Only then do you choose what to do.')],
      [L('De minuten', 'The minutes'), L('Dit is een voorbeeld voor anderhalf uur. Het midden krijgt de meeste tijd, besluiten 20 minuten.', 'This is an example for ninety minutes. The middle gets the most time, deciding gets 20 minutes.')],
      [L('Vooraf verdelen', 'Divide up front'), L('Zonder afgesproken tijden gaat alle tijd op aan verhalen, en blijft er niets over voor besluiten.', 'Without agreed times the stories take up all the time, and nothing is left for deciding.')],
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
      [L('De vraag', 'The question'), L('Hoe waarschijnlijk is het dat je ons aanbeveelt, op een schaal van 0 tot 10?', 'How likely are you to recommend us, on a scale from 0 to 10?')],
      [L('Aftrekken', 'Subtract'), L('De som is % promotors − % critici. Wie passief is, telt alleen mee in het totaal.', 'The sum is % promoters − % detractors. Passives only count in the total.')],
      [L('De uitkomst', 'The result'), L('Je krijgt een getal van −100 tot +100. Het is niet het percentage tevreden mensen.', 'You get a number from −100 to +100. It is not the percentage of satisfied people.')],
      [L('Wees voorzichtig', 'Be careful'), L('Onderzoek liet niet zien dat de NPS groei beter voorspelt dan andere maten van tevredenheid.', 'Research did not show that the NPS predicts growth better than other measures of satisfaction.')],
    ],
    work: L('Een sportschool krijgt vooral zevens en achten. De leden klagen niet, maar de score komt uit rond nul: niemand telt als promotor.', 'A gym gets mostly sevens and eights. The members do not complain, yet the score ends up around zero: nobody counts as a promoter.'),
  },
};
