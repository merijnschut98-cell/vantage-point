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
      P('Materiaal en machinetijd', 'Material and machine time', 'Elk stuk heeft ze opnieuw nodig. Daarom zijn ze per stuk gelijk, hoe groot de serie ook is.', 'Every part needs them again. So per part they stay the same, however large the batch is.'),
      P('Omstellen', 'Setup', 'De machine klaarzetten kost € 100 per serie. Hoe kleiner de serie, hoe meer elk stuk daarvan betaalt.', 'Getting the machine ready costs €100 per batch. The smaller the batch, the more each part pays.'),
      P('Uitval en overhead', 'Scrap and overhead', 'Afgekeurde stuks, en huur en kantoor. Je rekent ze als percentage, dus ze groeien mee met de rest.', 'Rejected parts, and rent and office. They are a percentage, so they grow along with the rest.'),
    ],
    work: L('In je rekenblad staat een serie van 500, maar de klant bestelt er steeds 50. Dan is je prijs per stuk € 2,27 te laag. Vraag dus eerst hoeveel stuks hij per keer afneemt.', 'Your sheet assumes a batch of 500, but the customer keeps ordering 50. Then your price per part is €2.27 too low. So first ask how many he takes each time.'),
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
      P('Kostenpool', 'Cost pool', 'Overhead zijn kosten die niet van één product zijn. Een pool is het deel van één soort werk.', 'Overhead is cost that belongs to no single product. A pool holds one kind of work.'),
      P('Kostendrijver', 'Cost driver', 'Wat het werk veroorzaakt. Kosten gedeeld door aantal geeft € 40 per order en € 30 per inspectie.', 'What causes the work. Cost divided by count gives €40 per order and €30 per inspection.'),
      P('Per stuk', 'Per part', 'Per serie is er één order en één inspectie. Bij 1.000 stuks merk je dat amper.', 'There is one order and one inspection per batch. A batch of 1,000 hardly notices that.'),
    ],
    work: L('Een speciaal stuk draagt € 7,00 aan inkoop en inspectie, een standaardstuk bijna niets. Vraag de klant of hij er 100 tegelijk kan bestellen in plaats van 10. Dan wordt het € 0,70 per stuk.', 'A special part carries €7.00 of purchasing and inspection, a standard part almost nothing. Ask the customer to order 100 at a time instead of 10. Then it becomes €0.70 a part.'),
  },

  'eng.cost.shouldcost.learning': {
    shape: 'doubling',
    name: L('De leercurve', 'The learning curve'),
    // Forecasting 2020, 2(4), 23: "Wright's cumulative average learning curve theory developed in 1936"; Crawford assumes "that
    // the individual unit cost (as opposed the cumulative average unit cost) decreases by a constant percentage". Sources give
    // 1944 and 1947 for Crawford, so the card has no year for him.
    source: 'https://www.mdpi.com/2571-9394/2/4/23',
    by: L('Naar Theodore Wright, 1936, die met gemiddelde tijden rekende; per stuk, zoals hier: J.R. Crawford', 'After Theodore Wright, 1936, who used average times; per unit, as here: J.R. Crawford'),
    alt: L('Vier balken bij stuk 100, 200, 400 en 800: de tijd per stuk zakt van 125 naar 100, 80 en 64 minuten.', 'Four bars at unit 100, 200, 400 and 800: the time per unit falls from 125 to 100, 80 and 64 minutes.'),
    draw: { first: 125, start: 100, rate: 80, steps: 3, y: L('tijd per stuk', 'time per unit'), x: L('stuk nummer', 'unit number'), min: L('min', 'min') },
    parts: [
      P('Stuk nummer', 'Unit number', 'Het hoeveelste stuk dat de fabriek maakt, vanaf het allereerste. Elke balk staat bij twee keer zoveel stuks.', 'Which unit the factory is making, counted from the very first. Each bar has twice as many.'),
      P('Tijd per stuk', 'Time per unit', 'Bij elke verdubbeling blijft 80% van de vorige tijd over. Dat percentage verschilt per soort werk.', 'At each doubling, 80% of the previous time is left. That percentage differs per kind of work.'),
      P('Winst in minuten', 'Gain in minutes', 'Elke stap levert minder op: eerst 25 minuten, dan 20, dan 16. En elke stap vraagt meer stuks.', 'Each step gains less: first 25 minutes, then 20, then 16. And each step takes more units.'),
    ],
    work: L('De prijs van een frame is afgesproken bij stuk 100, met 125 minuten werk. Bij stuk 400 kost het nog 80 minuten. Vraag de leverancier dan met welke tijd hij nu rekent.', 'The price of a frame was agreed at unit 100, with 125 minutes of work. At unit 400 it takes 80 minutes. Then ask the supplier which time he uses now.'),
  },

  'eng.cost.contribution.breakeven': {
    shape: 'breakeven',
    name: L('De break-evengrafiek', 'The break-even chart'),
    // Robert J. Barry, Caltech: the chart "was first developed in 1910 by C. E. Knoeppel". Wikipedia, "Walter Rautenstrauch":
    // he developed "the break-even chart together with Charles Edward Knoeppel". So the card says "often credited to".
    source: 'https://calteches.library.caltech.edu/1077/1/barry.pdf',
    by: L('Vaak toegeschreven aan C.E. Knoeppel, 1910; ook aan Walter Rautenstrauch', 'Often credited to C.E. Knoeppel, 1910; also to Walter Rautenstrauch'),
    alt: L('Lijnen voor vaste kosten, totale kosten en omzet. Omzet en totale kosten kruisen bij 7.500 stuks: links verlies, rechts winst.', 'Lines for fixed cost, total cost and revenue. Revenue and total cost cross at 7,500 units: loss to the left, profit to the right.'),
    draw: {
      fixed: 60000, price: 20, variable: 12, max: 12000,
      revenue: L('omzet', 'revenue'), total: L('totale kosten', 'total cost'), fixedName: L('vaste kosten', 'fixed cost'), point: L('break-even', 'break-even'),
      money: L('euro', 'euros'), units: L('stuks per jaar', 'units a year'), loss: L('verlies', 'loss'), profit: L('winst', 'profit'),
    },
    parts: [
      P('Vaste kosten', 'Fixed cost', 'Huur en vaste mensen: € 60.000 per jaar, hoeveel je ook maakt.', 'Rent and permanent staff: €60,000 a year, however much you make.'),
      P('Totale kosten', 'Total cost', 'De vaste kosten plus wat elk stuk zelf kost, hier € 12 aan materiaal.', 'The fixed cost plus what each unit itself costs, here €12 of material.'),
      P('Omzet', 'Revenue', 'Het geld dat binnenkomt: 20 euro voor elk stuk dat je verkoopt.', 'The money that comes in: 20 euros for each unit you sell.'),
      P('Break-even', 'Break-even', 'Hier is de omzet even hoog als alle kosten. Links maak je verlies, rechts maak je winst.', 'Here revenue equals all the costs. To the left you make a loss, to the right a profit.'),
    ],
    work: L('Verkoop verwacht 8.500 stuks per jaar. Dat zijn er 1.000 voorbij het kruispunt, en elk daarvan levert € 8 winst op: samen € 8.000. Vraag hoe zeker die laatste 1.000 stuks zijn.', 'Sales expects 8,500 units a year. That is 1,000 past the crossing, and each of those earns €8 profit: €8,000 together. Ask how sure those last 1,000 units are.'),
  },

  'eng.cost.pricing.gap': {
    shape: 'twoways',
    name: L('Kostprijs-plus naast target costing', 'Cost-plus beside target costing'),
    own: true,
    alt: L('Links: kosten € 56 plus opslag € 14 is een prijs van € 70. Rechts: marktprijs € 60 min marge € 12 laat € 48 toe, een gat van € 8.', 'Left: cost €56 plus mark-up €14 is a price of €70. Right: market price €60 minus margin €12 allows €48, a gap of €8.'),
    draw: {
      market: 60, margin: 20, estimate: 56,
      plus: L('kostprijs-plus', 'cost-plus'), target: L('target costing', 'target costing'),
      cost: L('kosten', 'cost'), markup: L('opslag', 'mark-up'), marginName: L('marge', 'margin'), price: L('prijs', 'price'), allow: L('toegestane kostprijs', 'allowable cost'), gap: L('gat', 'gap'), marketName: L('marktprijs', 'market price'),
    },
    parts: [
      P('Kostprijs-plus', 'Cost-plus', 'Je begint onderaan bij je eigen kosten en telt je winst erbij op. Dat vraag je als prijs.', 'You start at the bottom with your cost and add your profit. That is your price.'),
      P('Target costing', 'Target costing', 'Van de marktprijs gaat je winst af. De rest mag het stuk kosten.', 'Your profit comes off the market price. The part may cost the rest.'),
      P('Opslag en marge', 'Mark-up and margin', 'Allebei zijn winst: 25% van de kosten, en dat is 20% van de prijs.', 'Both are profit: 25% of the cost, and that is 20% of the price.'),
      P('Gat', 'Gap', 'Je kosten zijn € 8 hoger dan mag. In de linker balk zie je dat niet.', 'Your cost is €8 higher than allowed. The left bar does not show that.'),
    ],
    work: L('Verkoop wil voor een nieuw deksel € 70 vragen, want dat is de gewone opslag. Vraag eerst wat klanten voor zo’n deksel betalen. Bij € 60 weet je nu al dat € 56 aan kosten te veel is.', 'Sales wants to ask €70 for a new cover, the usual mark-up. First ask what customers pay for such a cover. At €60 you already know that a cost of €56 is too high.'),
  },

  'eng.cost.profitability.cts': {
    shape: 'whale',
    name: L('De walviscurve', 'The whale curve'),
    // HBS Working Knowledge, Robert S. Kaplan, 8 August 2005: "The shape of the curve in Figure 1 occurs in virtually every
    // customer profitability study ever done." The paper of 2001 ("Measuring and Managing Customer Profitability", Journal of
    // Cost Management) is named on Wikipedia, "Customer Profitability Analysis"; who first said "whale" is not known to us.
    source: 'https://www.library.hbs.edu/working-knowledge/a-balanced-scorecard-approach-to-measure-customer-profitability',
    by: L('Naar Robert Kaplan en V.G. Narayanan, 2001', 'After Robert Kaplan and V.G. Narayanan, 2001'),
    alt: L('Opgetelde winst van acht klanten: de lijn klimt tot 193% van de eindwinst en zakt door de laatste drie klanten naar 100%.', 'Profit of eight customers added up: the line climbs to 193% of the final profit and the last three bring it down to 100%.'),
    draw: {
      profits: [120, 80, 50, 30, 10, -20, -40, -80],
      y: L('winst opgeteld', 'profit added up'), total: L('eindwinst', 'final profit'), x: L('klanten, van meest naar minst winstgevend', 'customers, most to least profitable'),
    },
    parts: [
      P('Klanten A tot en met E', 'Customers A to E', 'Hier staan de klanten, van meest naar minst winstgevend. De lijn is hun winst opgeteld en klimt eerst.', 'The customers, most to least profitable, stand in order. The line is their profit added up and climbs.'),
      P('Klanten F, G en H', 'Customers F, G and H', 'Zij kosten meer dan ze opbrengen, bijvoorbeeld door veel spoed. Met elk van hen zakt de lijn.', 'They cost more than they bring in, for example through rush orders. Each one lowers the line.'),
      P('Eindwinst', 'Final profit', 'Wat de fabriek na alle klanten overhoudt. € 150k betekent € 150.000, en dat is 100% in de grafiek.', 'What the plant keeps after all customers. €150k means €150,000, and that is 100% on the chart.'),
    ],
    work: L('De eerste vijf klanten leveren samen € 290.000 op. F, G en H kosten er weer € 140.000 van. Vraag bij die drie welk extra werk ze geven, zoals kleine orders of aparte verpakking.', 'The first five customers bring in €290,000 together. F, G and H cost €140,000 of it again. Ask what extra work those three cause, such as small orders or special packaging.'),
  },

  'eng.cost.makebuy.practice': {
    shape: 'deathspiral',
    name: L('De doodsspiraal bij uitbesteden', 'The outsourcing death spiral'),
    own: true,
    alt: L('Een machine kost € 60.000 per jaar. Bij 6.000, 4.000 en 2.000 onderdelen is dat € 10, € 15 en € 30 per stuk.', 'A machine costs €60,000 a year. With 6,000, 4,000 and 2,000 parts that is €10, €15 and €30 a part.'),
    draw: {
      fixed: 60000, parts: [6000, 4000, 2000],
      machine: L('vaste kosten machine', 'fixed machine cost'), year: L('per jaar', 'a year'), units: L('onderdelen', 'parts'), each: L('per stuk', 'per part'),
      leave: L('de rest lijkt duurder', 'the rest looks more expensive'),
    },
    parts: [
      P('Vaste kosten machine', 'Fixed machine cost', 'Die € 60.000 betaal je per jaar, ook als er minder op de machine gemaakt wordt.', 'You pay this €60,000 a year, even when less is made on the machine.'),
      P('Per stuk', 'Per part', 'Het vaste bedrag, gedeeld door de onderdelen die nog op de machine gemaakt worden.', 'The fixed amount, divided by the parts that are still made on the machine.'),
      P('Spiraal', 'Spiral', 'Een onderdeel gaat weg en de rest lijkt duurder. Daardoor gaat ook het volgende onderdeel de deur uit.', 'One part leaves and the rest looks more expensive. Because of that, the next one is outsourced too.'),
    ],
    work: L('Inkoop wil 2.000 van de 6.000 onderdelen uitbesteden. Vraag of de machine dan ook weggaat. Blijft hij staan, dan bespaar je die € 60.000 niet, en gaat de rest van € 10 naar € 15 per stuk.', 'Purchasing wants to outsource 2,000 of the 6,000 parts. Ask whether the machine leaves too. If it stays, you do not save the €60,000, and the rest goes from €10 to €15 a part.'),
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
      P('Onder nul', 'Below zero', 'De stand van het geld: −8k betekent dat er nog € 8.000 van de aankoop terug moet komen.', 'The cash so far: −8k means that €8,000 of the purchase still has to come back.'),
      P('Door nul', 'Crossing zero', 'Al het geld is terug na 2,5 jaar. Dat heet de terugverdientijd.', 'The purchase is paid back after 2.5 years. This is called the payback time.'),
      P('Boven nul', 'Above zero', 'Pas vanaf hier verdient het project iets. De terugverdientijd zegt niet hoeveel dat wordt.', 'Only from here on does the project earn something. The payback time does not say how much.'),
    ],
    work: L('Een camera kost € 40.000 en bespaart € 16.000 per jaar. In het voorstel staat alleen “2,5 jaar”. Vraag ook naar het eind van de lijn: na zes jaar heeft hij € 56.000 opgeleverd.', 'A camera costs €40,000 and saves €16,000 a year. The proposal only says “2.5 years”. Ask about the end of the line too: after six years it has earned €56,000.'),
  },

  'eng.cost.capex.npv': {
    shape: 'discount',
    name: L('Netto contante waarde', 'Net present value'),
    own: true,
    alt: L('Drie keer € 10.000 is bij 12% vandaag zo’n € 8.900, € 8.000 en € 7.100. Samen min € 20.000 investering blijft € 4.000 over.', 'Three times €10,000 at 12% is worth about €8,900, €8,000 and €7,100 today. Together, minus the €20,000 investment, €4,000 is left.'),
    draw: {
      rate: 12, amount: 10000, years: 3, invest: 20000,
      got: L('wat je later krijgt', 'what you get later'), worth: L('wat het vandaag waard is', 'what it is worth today'), year: L('jaar', 'year'),
      sumName: L('samen, afgerond', 'together, rounded'), paid: L('investering', 'investment'), npv: L('NCW', 'NPV'),
    },
    parts: [
      P('Later geld', 'Later money', 'Het hele stippelvak is wat je later krijgt: drie jaar lang elk jaar € 10.000.', 'The whole dotted box is what you get later: €10,000 a year for three years.'),
      P('Vandaag waard', 'Worth today', 'Wat het vandaag waard is: minder, want geld van nu kan 12% per jaar opbrengen.', 'What it is worth today: less, because money you have now can earn 12% a year.'),
      P('NCW', 'NPV', 'Netto contante waarde: de drie bedragen van vandaag samen, afgerond op honderden, min de investering.', 'Net present value: the three amounts of today together, rounded to hundreds, minus the investment.'),
    ],
    work: L('Een installatie kost € 20.000 en bespaart drie keer € 10.000. Dat lijkt € 10.000 winst, maar in geld van vandaag is het € 4.000. Vraag dus of een bedrag al naar vandaag is teruggerekend.', 'A machine costs €20,000 and saves €10,000 three times. That looks like €10,000 profit, but in today’s money it is €4,000. So ask whether an amount has been counted back to today.'),
  },

  'eng.cost.waste.practice': {
    shape: 'qualitycost',
    name: L('Kwaliteitskosten', 'Cost of quality'),
    // Wikipedia, "Quality costs": "first described by Armand V. Feigenbaum in a 1956 Harvard Business Review article".
    source: 'https://en.wikipedia.org/wiki/Quality_costs',
    by: L('Naar Armand Feigenbaum, 1956; ook verbonden aan Joseph Juran', 'After Armand Feigenbaum, 1956; also associated with Joseph Juran'),
    alt: L('Twee stapels: goede kwaliteit kost € 70.000 aan preventie en keuring, slechte € 140.000 aan interne en externe faalkosten.', 'Two piles: good quality costs €70,000 in prevention and appraisal, poor quality €140,000 in internal and external failure.'),
    draw: {
      piles: [
        { head: L('goede kwaliteit', 'good quality'), parts: [{ name: L('preventie', 'prevention'), cost: 30000 }, { name: L('keuring', 'appraisal'), cost: 40000 }] },
        { head: L('faalkosten', 'poor quality'), parts: [{ name: L('interne faalkosten', 'internal failure'), cost: 90000 }, { name: L('externe faalkosten', 'external failure'), cost: 50000 }] },
      ],
    },
    parts: [
      P('Preventie', 'Prevention', 'Geld om fouten te voorkomen, bijvoorbeeld met een training.', 'Money to prevent errors, for example with a training course.'),
      P('Keuring', 'Appraisal', 'Geld om fouten op te sporen, met inspectie en testen.', 'Money to find errors, through inspection and testing.'),
      P('Interne faalkosten', 'Internal failure', 'Fouten die je zelf vindt, zoals uitval, herbewerking en sorteren.', 'Errors you find yourself, such as scrap, rework and sorting.'),
      P('Externe faalkosten', 'External failure', 'Fouten die de klant vindt: retouren, claims, garantie en extra vracht.', 'Errors the customer finds: returns, claims, warranty and extra freight.'),
    ],
    work: L('Een rapport noemt alleen de uitval en het herwerk: € 90.000. De garantie van € 50.000 staat bij een andere afdeling. Vraag alle vier de bedragen op voordat je zegt wat fouten kosten.', 'A report only mentions scrap and rework: €90,000. The €50,000 of warranty sits with another department. Ask for all four amounts before you say what errors cost.'),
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
      P('Operationeel', 'Operational', 'Leverbetrouwbaarheid is hoe vaak je op tijd levert. De doorlooptijd in dagen is hoelang een order onderweg is.', 'On-time delivery is how often you deliver on time. Lead time in days: how long an order takes.'),
      P('Capaciteit', 'Capacity', 'Tijd is productief als je iets maakt, en niet-productief bij bijvoorbeeld omstellen. De rest is beschikbaar.', 'Time is productive when you make something, and non-productive during, say, setups. The rest is available.'),
      P('Financieel', 'Financial', 'Wat de waardestroom, alle stappen voor één productfamilie, die week verdient. € 46k betekent € 46.000.', 'What the value stream, all steps for one product family, earns that week. €46k means €46,000.'),
    ],
    work: L('Lees het blad van boven naar beneden. In week 12 levert het team vaker op tijd en vier dagen sneller. Vraag eerst wat er op de vloer is veranderd, en bespreek dan pas het geld.', 'Read the page from top to bottom. In week 12 the team delivers on time more often and four days faster. First ask what changed on the floor, and only then discuss the money.'),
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
      P('Volume', 'Volume', 'Er zijn meer stuks gemaakt, dus er was meer verf nodig. Dit verschil hoort bij verkoop.', 'More parts were made, so more paint was needed. This difference belongs to sales.'),
      P('Prijs', 'Price', 'Een liter verf werd duurder: van € 10 naar € 12. Dit verschil hoort bij inkoop.', 'A litre of paint got more expensive: from €10 to €12. This difference belongs to purchasing.'),
      P('Jouw effect', 'Your effect', 'Je gebruikt minder liter (l) per stuk. Reken dat met de stuks en de prijs van dit jaar.', 'You use fewer litres (l) per part. Count that with the parts and the price of this year.'),
    ],
    work: L('De verfrekening steeg van € 20.000 naar € 24.000, dus je project lijkt mislukt. Laat de controller deze brug zien: zonder jouw project was de rekening € 30.000 geweest. Je bespaarde € 6.000.', 'The paint bill rose from €20,000 to €24,000, so your project seems to have failed. Show the controller this bridge: without your project the bill would have been €30,000. You saved €6,000.'),
  },
};
