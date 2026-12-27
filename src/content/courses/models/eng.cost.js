// Model cards of eng.cost (cost engineering): the picture that belongs to a model a lesson explains (src/ui/modelcard.js).
// Loaded with the lesson. source: the page for the form and the maker, opened on 27 December 2026, not shown in the app.
// The numbers in the drawings are ours; every sum is worked out by the drawing (src/ui/modelcost.js).
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.cost.costprice.practice': {
    shape: 'costpile',
    name: L('Kostprijs bij een grote en een kleine serie', 'Cost price for a large and a small batch'),
    own: true,
    alt: L('Twee balken: bij een serie van 500 kost het stuk € 7,20, bij 50 kost het € 9,47. Vooral omstellen groeit.', 'Two bars: in a batch of 500 the part costs €7.20, in a batch of 50 it costs €9.47. Mostly setup grows.'),
    draw: {
      batch: L('serie van', 'batch of'), batches: [500, 50], material: 3, machine: 2.5, setup: 100, scrap: 5, overhead: 20,
      names: [L('materiaal', 'material'), L('machinetijd', 'machine time'), L('omstellen', 'setup'), L('uitval', 'scrap'), L('overhead', 'overhead')],
    },
    parts: [
      P('Materiaal en machinetijd', 'Material and machine time', 'Die heb je bij elk stuk opnieuw nodig. Ze zijn bij beide series gelijk.', 'Every single part needs them again. They are the same for both batches.'),
      P('Omstellen', 'Setup', 'Eén omstelling van € 100, verdeeld over de serie. Tien keer minder stuks is tien keer meer per stuk.', 'One setup of €100, shared over the batch. Ten times fewer parts means ten times more per part.'),
      P('Uitval en overhead', 'Scrap and overhead', 'Deze reken je als percentage. Ze groeien dus mee met de regels erboven.', 'These are worked out as a percentage. So they grow along with the lines above them.'),
    ],
    work: L('In je rekenblad staat een serie van 500, maar de klant bestelt er steeds 50. Dan reken je per stuk € 2,27 te weinig.', 'Your sheet assumes a batch of 500, but the customer keeps ordering 50. Then you charge €2.27 too little per part.'),
  },

  'eng.cost.abc.practice': {
    shape: 'drivers',
    name: L('Activity-based costing: waar overhead heen gaat', 'Activity-based costing: where overhead goes'),
    // HBR store, "Measure Costs Right: Make the Right Decisions", Robin Cooper and Robert S. Kaplan, September 1988.
    source: 'https://store.hbr.org/product/measure-costs-right-make-the-right-decisions/88503',
    by: L('Naar Robin Cooper en Robert Kaplan, 1988', 'After Robin Cooper and Robert Kaplan, 1988'),
    alt: L('Overhead gaat naar inkoop en inspectie. Een order kost € 40, een inspectie € 30. Per stuk: € 7,00 in een kleine serie, € 0,07 in een grote.', 'Overhead goes to purchasing and inspection. An order costs €40, an inspection €30. Per part: €7.00 in a small batch, €0.07 in a large one.'),
    draw: {
      overhead: L('overhead', 'overhead'),
      pools: [
        { name: L('inkoop', 'purchasing'), cost: 60000, count: 1500, per: L('per order', 'per order') },
        { name: L('inspectie', 'inspection'), cost: 90000, count: 3000, per: L('per inspectie', 'per inspection') },
      ],
      each: L('per serie', 'per batch'), batch: L('serie van', 'batch of'),
      products: [{ name: L('speciaal stuk', 'special part'), batch: 10 }, { name: L('standaardstuk', 'standard part'), batch: 1000 }],
      part: L('per stuk', 'per part'),
    },
    parts: [
      P('Kostenpool', 'Cost pool', 'Alle overhead van één soort werk bij elkaar, zoals al het geld voor inkoop.', 'All the overhead of one kind of work put together, such as all the money for purchasing.'),
      P('Kostendrijver', 'Cost driver', 'Wat het werk veroorzaakt. De pool gedeeld door het aantal geeft de prijs per order of per inspectie.', 'What causes the work. The pool divided by the count gives the price per order or per inspection.'),
      P('Product', 'Product', 'Het speciaal stuk (serie van 10) en het standaardstuk krijgen per serie elk één order en één inspectie.', 'The special part (batch of 10) and standard part get one order and one inspection per batch.'),
    ],
    work: L('Bestelt de klant van het speciale stuk voortaan series van 100 in plaats van 10, dan draagt elk stuk nog € 0,70 in plaats van € 7,00.', 'If the customer orders the special part in batches of 100 instead of 10, each part carries €0.70 instead of €7.00.'),
  },

  'eng.cost.shouldcost.learning': {
    shape: 'doubling',
    name: L('De leercurve', 'The learning curve'),
    // Wikipedia, "Experience curve effects": "Wright found that every time total aircraft production doubled, the required
    // labor time for a new aircraft fell by 20%" (Wright, 1936).
    source: 'https://en.wikipedia.org/wiki/Experience_curve_effects',
    by: L('Theodore Wright zag dit in de vliegtuigbouw, 1936', 'Theodore Wright saw this in aircraft building, 1936'),
    alt: L('Vier balken bij stuk 100, 200, 400 en 800: de tijd per stuk zakt van 125 naar 100, 80 en 64 minuten.', 'Four bars at unit 100, 200, 400 and 800: the time per unit falls from 125 to 100, 80 and 64 minutes.'),
    draw: { first: 125, start: 100, rate: 80, steps: 3, y: L('tijd per stuk', 'time per unit'), x: L('stuk nummer', 'unit number'), min: L('min', 'min') },
    parts: [
      P('Stuk nummer', 'Unit number', 'Het hoeveelste stuk dat gemaakt wordt, vanaf het allereerste geteld. Elke balk staat bij het dubbele.', 'How many units have been made, counting from the very first. Each bar stands at double the number.'),
      P('80 procent', '80 percent', 'Bij elke verdubbeling blijft 80% van de tijd per stuk over. Dat percentage verschilt per soort werk.', 'At each doubling, 80% of the time per unit is left. That percentage differs per kind of work.'),
      P('Winst in minuten', 'Gain in minutes', 'Eerst win je 25 minuten, daarna 20 en dan 16, en voor elke stap moet je verder.', 'First you gain 25 minutes, then 20, then 16, and each step takes longer to reach.'),
    ],
    work: L('Een nieuw frame kost bij stuk 100 nog 125 minuten. Houdt de leverancier die tijd aan tot stuk 400, dan betaal je 45 minuten te veel.', 'A new frame takes 125 minutes at unit 100. If the supplier still charges that time at unit 400, you pay 45 minutes too much.'),
  },

  'eng.cost.contribution.breakeven': {
    shape: 'breakeven',
    name: L('De break-evengrafiek', 'The break-even chart'),
    // Wikipedia, "Walter Rautenstrauch": "developing the break-even chart together with Charles Edward Knoeppel". Other
    // pages give other dates and names, so the card only says whom it is often linked to.
    source: 'https://en.wikipedia.org/wiki/Walter_Rautenstrauch',
    by: L('Oude grafiek, vaak verbonden aan Rautenstrauch en Knoeppel', 'An old chart, often linked to Rautenstrauch and Knoeppel'),
    alt: L('Lijnen voor vaste kosten, totale kosten en omzet. Omzet en totale kosten kruisen bij 7.500 stuks: links verlies, rechts winst.', 'Lines for fixed cost, total cost and revenue. Revenue and total cost cross at 7,500 units: loss to the left, profit to the right.'),
    draw: {
      fixed: 60000, price: 20, variable: 12, max: 12000,
      revenue: L('omzet', 'revenue'), total: L('totale kosten', 'total cost'), fixedName: L('vaste kosten', 'fixed cost'), point: L('break-even', 'break-even'),
      money: L('euro', 'euros'), units: L('stuks per jaar', 'units a year'), loss: L('verlies', 'loss'), profit: L('winst', 'profit'),
    },
    parts: [
      P('Vaste kosten', 'Fixed cost', 'Die blijven gelijk, hoeveel je ook maakt. Daarom loopt deze lijn vlak.', 'It stays the same however much you make. That is why this line runs flat.'),
      P('Totale kosten', 'Total cost', 'De vaste kosten plus de variabele kosten van elk stuk, hier € 12 per stuk.', 'The fixed cost plus the variable cost of each unit, here €12 a unit.'),
      P('Omzet', 'Revenue', 'Het aantal stuks maal de prijs van € 20. Deze lijn klimt steiler dan de kosten.', 'The number of units times the price of €20. This line climbs more steeply than the cost.'),
      P('Break-even', 'Break-even', 'Hier kruisen de twee. De ruimte ertussen is het verlies of de winst in euro’s.', 'Here the two cross. The gap between them is the loss or the profit in euros.'),
    ],
    work: L('Boven 7.500 stuks per jaar houdt elk extra stuk € 8 over. Verkoop je er 8.500, dan is de winst € 8.000.', 'Above 7,500 units a year each extra unit leaves €8. If you sell 8,500, the profit is €8,000.'),
  },

  'eng.cost.pricing.gap': {
    shape: 'twoways',
    name: L('Kostprijs-plus naast target costing', 'Cost-plus beside target costing'),
    own: true,
    alt: L('Links: kosten € 44 plus marge € 11 geeft een prijs van € 55. Rechts: marktprijs € 50 min marge € 10 laat € 40 toe.', 'Left: cost €44 plus margin €11 gives a price of €55. Right: market price €50 minus margin €10 allows €40.'),
    draw: {
      market: 50, margin: 20, estimate: 44,
      plus: L('kostprijs-plus', 'cost-plus'), target: L('target costing', 'target costing'), up: L('optellen', 'add up'), down: L('aftrekken', 'take off'),
      cost: L('kosten', 'cost'), marginName: L('marge', 'margin'), price: L('prijs', 'price'), allow: L('toegestane kostprijs', 'allowable cost'), gap: L('gat', 'gap'), marketName: L('marktprijs', 'market price'),
    },
    parts: [
      P('Kostprijs-plus', 'Cost-plus', 'Optellen, van onder naar boven: jouw kosten, de marge erop, en dat vraag je als prijs.', 'Add up from the bottom: your cost, the margin on top, and that is the price you ask.'),
      P('Target costing', 'Target costing', 'Aftrekken, van boven naar onder: de marktprijs, de marge eraf, en dat mag het stuk kosten.', 'Take off from the top: market price, less the margin, is what the part may cost.'),
      P('Marge', 'Margin', 'Beide keren 20%, als deel van de prijs en niet als opslag op de kosten.', '20% both times, as a share of the price and not as a mark-up on the cost.'),
      P('Gat', 'Gap', 'Jouw schatting ligt € 4 boven wat mag. In de linker balk zie je dat niet.', 'Your estimate is €4 above what is allowed. The left bar does not show that.'),
    ],
    work: L('Kostprijs-plus zegt: vraag € 55. De klant betaalt maar € 50. Target costing laat dat al zien terwijl de tekening nog kan veranderen.', 'Cost-plus says: ask €55. The customer only pays €50. Target costing shows that while the drawing can still change.'),
  },

  'eng.cost.profitability.cts': {
    shape: 'whale',
    name: L('De walviscurve', 'The whale curve'),
    // HBS Working Knowledge, Robert S. Kaplan, 8 August 2005: "The shape of the curve in Figure 1 occurs in virtually every
    // customer profitability study ever done."
    source: 'https://www.library.hbs.edu/working-knowledge/a-balanced-scorecard-approach-to-measure-customer-profitability',
    by: L('Robert Kaplan zag deze vorm in veel onderzoeken', 'Robert Kaplan found this shape in many studies'),
    alt: L('Opgetelde winst van acht klanten: de lijn klimt tot 193% van de eindwinst en zakt door de laatste drie klanten naar 100%.', 'Profit of eight customers added up: the line climbs to 193% of the final profit and the last three bring it down to 100%.'),
    draw: {
      profits: [120, 80, 50, 30, 10, -20, -40, -80],
      y: L('winst opgeteld', 'profit added up'), total: L('eindwinst', 'final profit'), x: L('klanten, van meest naar minst winstgevend', 'customers, most to least profitable'),
    },
    parts: [
      P('Klanten A tot en met E', 'Customers A to E', 'Op de as staan de klanten, van meest naar minst winstgevend. Tot en met E klimt de lijn.', 'The axis shows the customers, most to least profitable. The line climbs up to E.'),
      P('Klanten F, G en H', 'Customers F, G and H', 'Zij kosten meer dan ze opbrengen, vaak door veel extra werk. De winst opgeteld zakt weer.', 'They cost more than they bring in, often through extra work. The profit added up falls again.'),
      P('Eindwinst', 'Final profit', 'Wat de fabriek echt overhoudt: € 150k. Dat is 100% in de grafiek.', 'What the plant really keeps: €150k. That is 100% on the chart.'),
    ],
    work: L('Eerst wordt € 290k verdiend, dan gaat € 140k weer verloren. Kijk bij F, G en H waaraan al dat extra werk opgaat.', 'First €290k is earned, then €140k is lost again. Look at F, G and H to see where all the extra work goes.'),
  },

  'eng.cost.makebuy.practice': {
    shape: 'deathspiral',
    name: L('De doodsspiraal bij uitbesteden', 'The outsourcing death spiral'),
    own: true,
    alt: L('Een machine kost € 60.000 per jaar. Bij 6.000, 4.000 en 2.000 onderdelen is dat € 10, € 15 en € 30 per stuk.', 'A machine costs €60,000 a year. With 6,000, 4,000 and 2,000 parts that is €10, €15 and €30 a part.'),
    draw: {
      fixed: 60000, parts: [6000, 4000, 2000],
      machine: L('vaste kosten machine', 'fixed machine cost'), year: L('per jaar', 'a year'), units: L('onderdelen', 'parts'), each: L('per stuk', 'per part'),
      leave: L('lijkt duur, dus een deel gaat de deur uit', 'looks dear, so some are bought outside'),
    },
    parts: [
      P('Vaste kosten machine', 'Fixed machine cost', 'Die betaal je per jaar, ook als er minder op de machine gemaakt wordt.', 'You pay it a year, even when less is made on the machine.'),
      P('Per stuk', 'Per part', 'Het vaste bedrag gedeeld door de onderdelen die nog op de machine liggen.', 'The fixed amount divided by the parts that are still made on the machine.'),
      P('Spiraal', 'Spiral', 'Wat overblijft lijkt duur, dus een deel gaat de deur uit. Daarna gebeurt het opnieuw.', 'What is left looks dear, so some are bought outside. Then it happens again.'),
    ],
    work: L('Na twee rondes lijkt een onderdeel drie keer zo duur als eerst, terwijl er aan de machine zelf niets is veranderd.', 'After two rounds a part looks three times as dear as before, although nothing about the machine itself has changed.'),
  },

  'eng.cost.capex.payback': {
    shape: 'cashline',
    name: L('De lijn van de terugverdientijd', 'The payback line'),
    own: true,
    alt: L('Na de aankoop van € 40.000 komt elk jaar € 16.000 terug. De lijn gaat na 2,5 jaar door nul en eindigt op € 56.000.', 'After the purchase of €40,000, €16,000 comes back each year. The line crosses zero after 2.5 years and ends at €56,000.'),
    draw: {
      invest: 40000, saving: 16000, years: 6,
      back: L('terug na', 'paid back after'), yearsName: L('jaar', 'years'), y: L('stand van het geld', 'cash so far'), x: L('jaar', 'year'),
    },
    parts: [
      P('Onder nul', 'Below zero', 'De stand van het geld: de besparing heeft de aankoop nog niet terugbetaald.', 'The cash so far: the saving has not yet paid back the purchase.'),
      P('Door nul', 'Crossing zero', 'Hier is al het geld terug na 2,5 jaar. Dat is de terugverdientijd.', 'Here the money is all paid back after 2.5 years. That is the payback time.'),
      P('Boven nul', 'Above zero', 'Dit verdient het project echt. De terugverdientijd zegt daar niets over.', 'This is what the project really earns. The payback time says nothing about it.'),
    ],
    work: L('Een sensor kost € 40.000 en bespaart € 16.000 per jaar. Gaat hij 3 jaar mee, dan houd je € 8.000 over; na 6 jaar € 56.000.', 'A sensor costs €40,000 and saves €16,000 a year. If it lasts 3 years you keep €8,000; after 6 years €56,000.'),
  },

  'eng.cost.capex.npv': {
    shape: 'discount',
    name: L('Netto contante waarde', 'Net present value'),
    own: true,
    alt: L('Drie keer € 10.000 is bij 8% vandaag € 9.259, € 8.573 en € 7.938. Samen min € 22.000 investering blijft € 3.770 over.', 'Three times €10,000 at 8% is worth €9,259, €8,573 and €7,938 today. Together, minus the €22,000 investment, €3,770 is left.'),
    draw: {
      rate: 8, amount: 10000, years: 3, invest: 22000,
      got: L('wat je later krijgt', 'what you get later'), worth: L('wat het vandaag waard is', 'what it is worth today'), year: L('jaar', 'year'),
      sumName: L('samen vandaag waard', 'together worth today'), paid: L('investering', 'investment'), npv: L('NCW', 'NPV'),
    },
    parts: [
      P('Later geld', 'Later money', 'Het stippelvak is wat je later krijgt: € 10.000, na een, twee of drie jaar.', 'The dotted box is what you get later: €10,000, after one, two or three years.'),
      P('Vandaag waard', 'Worth today', 'Het gevulde deel is wat het vandaag waard is, bij 8% per jaar. Later is kleiner.', 'The filled part is what it is worth today, at 8% a year. Later means smaller.'),
      P('NCW', 'NPV', 'Netto contante waarde: wat alles samen vandaag waard is, min de investering.', 'Net present value: what it is all together worth today, minus the investment.'),
    ],
    work: L('Tel je de drie bedragen gewoon op, dan lijkt het project € 8.000 te verdienen. In geld van vandaag is het nog niet de helft.', 'Just add the three amounts and the project seems to earn €8,000. In today’s money it is less than half of that.'),
  },

  'eng.cost.waste.practice': {
    shape: 'qualitycost',
    name: L('Kwaliteitskosten', 'Cost of quality'),
    // Wikipedia, "Quality costs": "first described by Armand V. Feigenbaum in a 1956 Harvard Business Review article".
    source: 'https://en.wikipedia.org/wiki/Quality_costs',
    by: L('Feigenbaum, 1956; ook verbonden aan Joseph Juran', 'Feigenbaum, 1956; also associated with Joseph Juran'),
    alt: L('Twee stapels: goede kwaliteit kost € 70.000 aan preventie en keuring, slechte € 140.000 aan interne en externe faalkosten.', 'Two piles: good quality costs €70,000 in prevention and appraisal, poor quality €140,000 in internal and external failure.'),
    draw: {
      piles: [
        { head: L('goede kwaliteit', 'good quality'), parts: [{ name: L('preventie', 'prevention'), cost: 30000 }, { name: L('keuring', 'appraisal'), cost: 40000 }] },
        { head: L('faalkosten', 'poor quality'), parts: [{ name: L('interne faalkosten', 'internal failure'), cost: 90000 }, { name: L('externe faalkosten', 'external failure'), cost: 50000 }] },
      ],
    },
    parts: [
      P('Preventie', 'Prevention', 'Geld om fouten te voorkomen, zoals training en een proces dat fouten onmogelijk maakt.', 'Money to prevent errors, such as training and a process that makes mistakes impossible.'),
      P('Keuring', 'Appraisal', 'Geld om fouten te vinden met inspectie en testen.', 'Money to find errors through inspection and testing.'),
      P('Interne faalkosten', 'Internal failure', 'Fouten die je zelf vindt: uitval, herwerk en sorteren voor verzending.', 'Errors you find yourself: scrap, rework and sorting before shipping.'),
      P('Externe faalkosten', 'External failure', 'Fouten die de klant vindt: retouren, claims, garantie en extra vracht.', 'Errors the customer finds: returns, claims, warranty and extra freight.'),
    ],
    work: L('Een rapport met alleen uitval maal kostprijs ziet de garantie van € 50.000 niet. Zet alle vier de soorten naast elkaar.', 'A report with only scrap times cost price misses the €50,000 of warranty. Put all four kinds side by side.'),
  },

  'eng.cost.vsc.box': {
    shape: 'boxscore',
    name: L('De box score', 'The box score'),
    // maskell.com, the page of Brian Maskell's firm: the box score holds "value stream operating performance, capacity usage
    // and financial performance".
    source: 'https://maskell.com/leanthink-software-how-it-works/',
    by: L('Uit Lean accounting, van Brian Maskell en collega’s', 'From Lean accounting, by Brian Maskell and colleagues'),
    alt: L('Een pagina met drie blokken, week 1 naast week 12: leveren gaat beter, meer capaciteit is beschikbaar, de winst is nog gelijk.', 'One page with three blocks, week 1 beside week 12: delivery improves, more capacity is available, profit is still the same.'),
    draw: {
      week: L('week', 'week'), weeks: [1, 12],
      blocks: [
        { head: L('operationeel', 'operational'), rows: [{ name: L('leverbetrouwbaarheid', 'on-time delivery'), values: [82, 91] }, { name: L('doorlooptijd in dagen', 'lead time in days'), values: [12, 8], plain: true }] },
        { head: L('capaciteit', 'capacity'), rows: [{ name: L('productief', 'productive'), values: [60, 55] }, { name: L('niet-productief', 'non-productive'), values: [30, 24] }, { name: L('beschikbaar', 'available'), values: [10, 21] }] },
        { head: L('financieel', 'financial'), rows: [{ name: L('winst van de waardestroom', 'value stream profit'), values: [46, 46], money: true }] },
      ],
    },
    parts: [
      P('Operationeel', 'Operational', 'Leverbetrouwbaarheid en doorlooptijd in dagen: hoe goed het werk loopt.', 'On-time delivery and lead time in days: how well the work flows.'),
      P('Capaciteit', 'Capacity', 'De tijd van mensen en machines is productief, niet-productief of beschikbaar. Samen 100%.', 'The time of people and machines is productive, non-productive or available. Together 100%.'),
      P('Financieel', 'Financial', 'Wat de waardestroom die week verdient, in duizenden euro’s.', 'What the value stream earns that week, in thousands of euros.'),
    ],
    work: L('De beschikbare tijd steeg van 10 naar 21%, maar de winst niet. Spreek dus af wat je met die tijd gaat doen.', 'Available time rose from 10 to 21%, but profit did not. So agree what you will do with that time.'),
  },

  'eng.cost.savings.proof': {
    shape: 'costbridge',
    name: L('Prijs, volume en jouw effect', 'Price, volume and your effect'),
    own: true,
    alt: L('Verfkosten van € 20.000: volume plus € 5.000, prijs plus € 5.000, jouw effect min € 6.000, dit jaar € 24.000.', 'Paint cost of €20,000: volume adds €5,000, price adds €5,000, your effect takes €6,000 off, this year €24,000.'),
    draw: {
      old: { parts: 4000, use: 0.5, price: 10 }, now: { parts: 5000, use: 0.4, price: 12 }, unit: 'l', parts: L('stuks', 'parts'),
      names: [L('vorig jaar', 'last year'), L('volume', 'volume'), L('prijs', 'price'), L('jouw effect', 'your effect'), L('dit jaar', 'this year')],
    },
    parts: [
      P('Volume', 'Volume', 'Meer stuks, gerekend met het oude verbruik en de oude prijs. Dit hoort bij verkoop.', 'More parts, counted with the old use and the old price. This belongs to sales.'),
      P('Prijs', 'Price', 'De verf werd duurder, gerekend met het oude verbruik. Dit hoort bij inkoop.', 'The paint got dearer, counted with the old use. This belongs to purchasing.'),
      P('Jouw effect', 'Your effect', 'Minder liter (l) per stuk, maal de stuks en de prijs van dit jaar.', 'Fewer litres (l) a part, times the parts and the price of this year.'),
    ],
    work: L('De verfrekening steeg van € 20.000 naar € 24.000. Toch bespaarde jij € 6.000: zonder jouw project was het € 30.000 geweest.', 'The paint bill rose from €20,000 to €24,000. Yet you saved €6,000: without your project it would have been €30,000.'),
  },
};
