// Model cards of world.money: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 29 December 2026, not shown in the app. Figures are the lesson's own.
const L = (nl, en) => ({ nl, en });

export default {
  'world.money.money.use': {
    shape: 'blocks',
    by: L('De drie functies uit de economieboeken', 'The three functions found in economics textbooks'),
    source: 'https://en.wikipedia.org/wiki/Money',
    name: L('Drie functies van geld', 'Three jobs of money'),
    alt: L('Geld splitst in drie: betaalmiddel om te betalen, rekeneenheid om te vergelijken, spaarmiddel om te bewaren.', 'Money splits into three: means of payment to pay, unit of account to compare, store of value to keep.'),
    draw: {
      note: L('drie dingen', 'three jobs'), top: L('Geld', 'Money'),
      points: [L('Betaalmiddel', 'Means of payment'), L('Rekeneenheid', 'Unit of account'), L('Spaarmiddel', 'Store of value')],
      under: [L('betalen', 'to pay'), L('prijzen vergelijken', 'compare prices'), L('bewaren', 'to keep')],
    },
    parts: [
      [L('Betaalmiddel', 'Means of payment'), L('Iedereen neemt het aan, dus je kunt ermee betalen.', 'Everyone accepts it, so you can use it to pay.')],
      [L('Rekeneenheid', 'Unit of account'), L('Alles staat in euro’s, dus je kunt prijzen vergelijken.', 'Everything is in euros, so you can compare prices.')],
      [L('Spaarmiddel', 'Store of value'), L('Iets om te bewaren. Dat gaat minder goed als prijzen stijgen.', 'Something to keep. That works less well when prices rise.')],
    ],
    work: L('Op een rommelmarkt reken je af, zie je aan de kaartjes welke stoel duurder is, en neemt de verkoper zijn opbrengst mee naar huis.', 'At a flea market you pay, the tags show which chair costs more, and the seller takes his takings home.'),
  },

  'world.money.money.bank': {
    shape: 'newmoney',
    by: L('Zo beschrijft ook de Bank of England het (McLeay, Radia en Thomas, 2014)', 'The Bank of England describes it this way too (McLeay, Radia and Thomas, 2014)'),
    source: 'https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy',
    name: L('Geld uit een lening', 'Money from a loan'),
    alt: L('Boven: de bank leent en schrijft het bedrag op de rekening, nieuw geld. Onder: bij aflossen gaat het terug en verdwijnt het.', 'Top: the bank lends and adds the sum to the account, new money. Bottom: on repayment it goes back and disappears.'),
    draw: { bank: L('Bank', 'Bank'), account: L('Rekening', 'Account'), lend: L('leent uit', 'lends'), born: L('nieuw geld', 'new money'), repay: L('aflossen', 'repaying'), gone: L('geld verdwijnt', 'money disappears') },
    parts: [
      [L('Lenen', 'Lending'), L('De bank leent uit en schrijft het bedrag bij: nieuw geld.', 'The bank lends and adds the sum: new money.')],
      [L('Aflossen', 'Repaying'), L('Wat je terugbetaalt: dat geld verdwijnt weer.', 'Pay it back, and that money disappears again.')],
      [L('Niet onbeperkt', 'Not without limit'), L('Banken moeten buffers aanhouden.', 'Banks must hold buffers.')],
    ],
    work: L('Een bakker leent voor een nieuwe oven. Zijn saldo stijgt, hij betaalt de leverancier, en elke maand aflossing laat weer wat verdwijnen.', 'A baker borrows for a new oven. His balance rises, he pays the supplier, and each monthly repayment removes a bit again.'),
  },

  'world.money.money.power': {
    shape: 'paybars',
    own: true,
    name: L('Koopkracht', 'Purchasing power'),
    alt: L('Twee staven: loon plus 3 procent, prijzen plus 5 procent. Het gat van 2 procent is wat je minder kunt kopen.', 'Two bars: pay up 3 percent, prices up 5 percent. The gap of 2 percent is what you can buy less of.'),
    draw: { wage: 3, price: 5, wageName: L('Loon', 'Pay'), priceName: L('Prijzen', 'Prices'), gapName: L('koopkracht', 'purchasing power') },
    parts: [
      [L('Loon', 'Pay'), L('Hoeveel euro’s erbij komen.', 'How many more euros you get.')],
      [L('Prijzen', 'Prices'), L('Hoeveel duurder alles wordt: de inflatie.', 'How much dearer everything gets: inflation.')],
      [L('Koopkracht', 'Purchasing power'), L('Loon min prijzen, ongeveer. Stijgt het loon harder, dan win je.', 'Roughly pay minus prices. If pay rises faster, you gain.')],
    ],
    work: L('Een huishouden krijgt 4 procent meer, terwijl alles 1 procent duurder wordt. Ze kunnen ongeveer 3 procent meer kopen.', 'A household gets 4 percent more while everything gets 1 percent dearer. They can buy roughly 3 percent more.'),
  },

  'world.money.measure.causes': {
    shape: 'shifts',
    by: L('Vraag en aanbod uit de economieboeken', 'Supply and demand from economics textbooks'),
    source: 'https://en.wikipedia.org/wiki/Demand-pull_inflation',
    name: L('Vraag of aanbod', 'Demand or supply'),
    alt: L('Twee grafieken. Boven schuift de vraaglijn naar rechts, onder de aanbodlijn naar links. In beide gaat de prijs omhoog.', 'Two graphs. Above, the demand line moves right; below, the supply line moves left. In both the price rises.'),
    draw: {
      price: L('prijs', 'price'), amount: L('hoeveel', 'quantity'),
      panels: [
        { head: L('Meer vraag', 'More demand'), note: L('meer willen kopen', 'more people want it') },
        { head: L('Schok in het aanbod', 'Supply shock'), note: L('maken wordt duurder', 'making it gets dearer') },
      ],
    },
    parts: [
      [L('Meer vraag', 'More demand'), L('Als mensen meer willen kopen dan er is, stijgen prijs en hoeveelheid.', 'If more people want it than there is, price and quantity rise.')],
      [L('Schok in het aanbod', 'Supply shock'), L('Het maken wordt duurder: de prijs stijgt en er wordt minder verkocht.', 'When making it gets dearer, the price rises and less is sold.')],
      [L('Allebei', 'Both'), L('Hoeveel elk speelde, kan verschillen. In 2022 speelden beide mee.', 'How much each played can differ. In 2022 both played a part.')],
    ],
    work: L('Na een brand in een bandenfabriek worden fietsbanden duurder: aanbod. Wil iedereen op een warme dag ineens een ventilator, dan is het vraag.', 'After a fire at a tyre factory bike tyres get dearer: supply. If everyone suddenly wants a fan on a hot day, that is demand.'),
  },

  'world.money.measure.index': {
    shape: 'storycard',
    own: true,
    name: L('Een indexatieafspraak', 'An indexing clause'),
    alt: L('Een kaart met drie lijnen om in te vullen: de maat, de maand en de datum waarop de nieuwe prijs ingaat.', 'A card with three lines to fill in: the measure, the month and the date the new price starts.'),
    draw: { blanks: [
      [L('Maat', 'Measure'), L('welk cijfer', 'which figure')],
      [L('Maand', 'Month'), L('van welke maand', 'of which month')],
      [L('Vanaf', 'From'), L('nieuwe prijs', 'new price')],
    ] },
    parts: [
      [L('Maat', 'Measure'), L('Welk cijfer telt. CPI en HICP kunnen verschillen.', 'Which figure counts. CPI and HICP can differ.')],
      [L('Maand', 'Month'), L('Het cijfer van welke maand je pakt.', 'The figure of which month you take.')],
      [L('Vanaf', 'From'), L('Wanneer de nieuwe prijs ingaat.', 'When the new price starts.')],
    ],
    work: L('Een schoonmaakcontract zegt: “met de HICP van september, per 1 april”. Daar staan alle drie in, dus er valt weinig te twisten.', 'A cleaning contract says: “with the HICP of September, from 1 April”. All three are there, so little is left to argue about.'),
  },

  'world.money.ecb.chain': {
    shape: 'channels',
    by: L('De ECB noemt dit het transmissiemechanisme', 'The ECB calls this the transmission mechanism'),
    source: 'https://www.ecb.europa.eu/mopo/intro/transmission/html/index.en.html',
    name: L('Van rente naar prijs', 'From rate to price'),
    alt: L('Van een hogere rente lopen drie wegen naar minder prijsstijging: via lenen en sparen, via verwachtingen en via de wisselkoers.', 'Three routes run from a higher rate to slower price rises: through borrowing and saving, through expectations and through the exchange rate.'),
    draw: {
      top: L('Rente omhoog', 'Rate up'),
      ways: [
        [L('lenen duurder', 'loans dearer'), L('minder gekocht', 'less bought')],
        [L('lage verwachting', 'low expectation'), L('kleinere verhogingen', 'smaller rises')],
        [L('euro vaak sterker', 'euro often stronger'), L('invoer goedkoper', 'imports cheaper')],
      ],
      bottom: L('Prijzen stijgen minder hard', 'Prices rise more slowly'),
    },
    parts: [
      [L('Lenen en sparen', 'Borrowing and saving'), L('Bij een hogere rente is lenen duurder en loont sparen meer. Er wordt minder gekocht.', 'Rate up: that makes loans dearer and saving pays more. The result: less bought.')],
      [L('Verwachtingen', 'Expectations'), L('Bij een lage verwachting van de inflatie zijn kleinere verhogingen van loon en prijs genoeg.', 'With a low expectation of inflation, smaller rises in pay and prices are enough.')],
      [L('Wisselkoers', 'Exchange rate'), L('De rente maakt de euro vaak sterker, en dat maakt invoer goedkoper.', 'A higher rate leaves the euro often stronger, and that makes imports cheaper.')],
      [L('Gevolg', 'Result'), L('Prijzen stijgen minder hard, al duurt dat lang en is het niet zeker.', 'Prices rise more slowly, though it takes long and is not certain.')],
    ],
    work: L('Een gezin stelt een verbouwing uit omdat lenen duurder is. De aannemer krijgt minder werk en durft zijn uurtarief niet te verhogen.', 'A family puts off a rebuild because borrowing is dearer. The builder gets less work and dares not raise his hourly rate.'),
  },

  'world.money.tradeoffs.cause': {
    shape: 'loop',
    by: L('In de economie bekend als de loon-prijsspiraal', 'Known in economics as the wage-price spiral'),
    source: 'https://en.wikipedia.org/wiki/Wage%E2%80%93price_spiral',
    name: L('Loon-prijsspiraal', 'Wage-price spiral'),
    alt: L('Ring van vier: hogere prijzen, hogere looneis, hogere lonen, hogere kosten, en weer hogere prijzen.', 'Ring of four: higher prices, higher wage demand, higher wages, higher costs, and again higher prices.'),
    draw: { steps: [L('Hogere prijzen', 'Higher prices'), L('Hogere looneis', 'Higher wage demand'), L('Hoger loon', 'Higher wages'), L('Hogere kosten', 'Higher costs')] },
    parts: [
      [L('Doorwerken', 'Knock-on'), L('Hogere prijzen leiden tot een hogere looneis, die weer tot hogere prijzen.', 'Higher prices lead to a higher wage demand, and that again to higher prices.')],
      [L('Onderweg', 'On the way'), L('Hoger loon betekent voor bedrijven hogere kosten.', 'Higher wages mean higher costs for firms.')],
      [L('Niet vanzelf', 'Not automatic'), L('Pas als het rond blijft gaan is het een spiraal, en niet in elke periode.', 'Only if it keeps going round is it a spiral, and not in every period.')],
    ],
    work: L('Een kapsalon betaalt meer huur en de kapper wil meer loon. De knipbeurt wordt duurder, en zijn klanten vragen op hun werk weer opslag.', 'A salon pays more rent and the barber wants more pay. The haircut gets dearer, and his customers ask for a raise at work.'),
  },

  'world.money.loan.compound': {
    shape: 'curve',
    by: L('Vuistregel 72 staat al bij Luca Pacioli, 1494', 'The rule of 72 is already in Luca Pacioli, 1494'),
    source: 'https://en.wikipedia.org/wiki/Rule_of_72',
    name: L('Rente op rente', 'Compound interest'),
    alt: L('Een lijn die steeds steiler wordt: bij 5 procent is het bedrag na ongeveer 14 jaar twee keer zo groot, na 28 jaar vier keer.', 'A line that gets ever steeper: at 5 percent the sum has doubled after about 14 years and quadrupled after 28.'),
    draw: {
      y: L('Bedrag', 'Amount'), x: L('Jaren', 'Years'),
      line: [[0, 22.7], [16.7, 29], [33.3, 37], [50, 47.3], [66.7, 60.3], [83.3, 77], [100, 98.2]],
      marks: [{ x: 47.3, y: 45.5, tick: '14', value: '2×' }, { x: 94.7, y: 90.9, tick: '28', value: '4×' }],
    },
    parts: [
      [L('Sneeuwbal', 'Snowball'), L('Je krijgt rente over je inleg en ook over de rente die al is bijgeschreven.', 'You get interest on your money and also on the interest already added.')],
      [L('Vuistregel 72', 'Rule of 72'), L('Deel 72 door het rentepercentage: ongeveer het aantal jaren tot het dubbele.', 'Divide 72 by the rate: roughly the years until it doubles.')],
      [L('Bij schuld', 'With debt'), L('Los je niets af, dan werkt dezelfde bal tegen je.', 'If you repay nothing, the same ball works against you.')],
    ],
    work: L('Een roodstand tegen 12 procent waarop niemand aflost, is na ongeveer zes jaar verdubbeld: 72 gedeeld door 12.', 'An overdraft at 12 percent that nobody repays has doubled after about six years: 72 divided by 12.'),
  },

  'world.money.loan.repay': {
    shape: 'repaybars',
    own: true,
    name: L('Annuïteit of lineair', 'Annuity or linear'),
    alt: L('Twee rijen staven. Annuïteit: elk jaar even hoog, eerst veel rente. Lineair: aflossing gelijk, de staven worden lager.', 'Two rows of bars. Annuity: equal height each year, mostly interest at first. Linear: equal repayment, bars get lower.'),
    draw: { amount: 100000, rate: 5, years: 20, annuity: L('Annuïteit', 'Annuity'), linear: L('Lineair', 'Linear'), interest: L('Rente', 'Interest'), repay: L('Aflossing', 'Repayment') },
    parts: [
      [L('Annuïteit', 'Annuity'), L('Elk jaar hetzelfde bedrag. De rente krimpt, de aflossing groeit.', 'The same sum each year. Interest shrinks, repayment grows.')],
      [L('Lineair', 'Linear'), L('Elk jaar evenveel aflossen. De rente daalt mee met de schuld.', 'The same repayment each year. Interest falls with the debt.')],
      [L('De tekening', 'The drawing'), L('€100.000, 5 procent, 20 jaar, per jaar gerekend.', '€100,000, 5 percent, 20 years, counted per year.')],
    ],
    work: L('Een gezin wil precies weten wat er elk jaar van de rekening gaat. Met een vaste rente past de annuïteit daarbij.', 'A family wants to know exactly what leaves the account each year. With a fixed rate the annuity suits that.'),
  },

  'world.money.budget.gap': {
    shape: 'tub',
    own: true,
    name: L('Tekort en schuld', 'Deficit and debt'),
    alt: L('Een bad: uit de kraan komt het tekort van dit jaar, het water in het bad is de schuld, een overschot laat water weglopen.', 'A bath: the tap pours this year’s deficit, the water in the bath is the debt, a surplus lets water drain.'),
    draw: { tap: L('Tekort: €18,9 miljard', 'Deficit: €18.9 billion'), level: L('Schuld: €524 miljard', 'Debt: €524 billion'), drain: L('overschot: water loopt weg', 'surplus: water drains') },
    parts: [
      [L('De kraan', 'The tap'), L('Tekort: €18,9 miljard. Zoveel ging er in 2025 meer uit dan er binnenkwam.', 'Deficit: €18.9 billion. That much more went out than came in during 2025.')],
      [L('Het water', 'The water'), L('Schuld: €524 miljard. Dat stond er eind 2025 in totaal nog open.', 'Debt: €524 billion. That was the total still owed at the end of 2025.')],
      [L('Overschot', 'Surplus'), L('Bij een overschot: water loopt weg en het bad zakt.', 'With a surplus: water drains and the bath drops.')],
    ],
    work: L('Een vereniging die elk jaar €500 tekortkomt en dat leent, heeft na vier jaar €2.000 schuld, ook al is elk tekort klein.', 'A club that is €500 short every year and borrows it owes €2,000 after four years, though each shortfall is small.'),
  },

  'world.money.bonds.bond': {
    shape: 'cashbond',
    by: L('Zo werkt een gewone obligatie', 'This is how a plain bond works'),
    source: 'https://en.wikipedia.org/wiki/Bond_(finance)',
    name: L('Een staatslening', 'A government bond'),
    alt: L('Een tijdlijn: eerst gaat de inleg weg, elk jaar komt de coupon terug, aan het eind de inleg.', 'A timeline: first the money goes out, every year the coupon comes back, at the end the face value.'),
    draw: { face: 100, coupon: 2, years: 5, paid: L('inleg', 'paid in'), back: L('terug', 'back'), year: L('jaren', 'years'), coupons: L('coupon: elk jaar', 'coupon: every year') },
    parts: [
      [L('Inleg', 'Money paid in'), L('Je leent de staat een bedrag.', 'You lend the state a sum.')],
      [L('Coupon', 'Coupon'), L('Dit krijg je als coupon: elk jaar een vaste rente.', 'This is what you get as coupon: every year a fixed rate of interest.')],
      [L('Looptijd', 'Term'), L('Na een afgesproken aantal jaren krijg je je inleg terug.', 'After an agreed number of years you get your money back.')],
    ],
    work: L('Een belegger leent voor drie jaar €1.000 tegen een coupon van 3 procent: drie keer €30, en daarna zijn €1.000.', 'An investor lends €1,000 for three years at a 3 percent coupon: €30 three times, and then his €1,000.'),
  },

  'world.money.bonds.price': {
    shape: 'beam',
    own: true,
    name: L('Koers en rendement', 'Price and return'),
    alt: L('Een wip, twee keer. Gaat de koers omlaag, dan gaat het rendement omhoog. Gaat de koers omhoog, dan het rendement omlaag.', 'A seesaw, twice. When the price goes down, the return goes up. When the price goes up, the return goes down.'),
    draw: { price: L('Koers', 'Price'), yield: L('Rendement', 'Return'), falls: L('omlaag', 'down'), rises: L('omhoog', 'up') },
    parts: [
      [L('Koers', 'Price'), L('Wat de obligatie nu kost op de markt.', 'What the bond costs on the market now.')],
      [L('Rendement', 'Return'), L('Wat de koper er per jaar aan verdient.', 'What the buyer earns on it per year.')],
      [L('Waarom tegengesteld', 'Why opposite'), L('De coupon en de aflossing staan vast. Alleen de prijs beweegt.', 'The coupon and repayment are fixed. Only the price moves.')],
    ],
    work: L('Iedereen wil ineens Nederlandse staatsleningen. De koers klimt naar €103, dus wie nu koopt, verdient er minder op.', 'Suddenly everyone wants Dutch government bonds. The price climbs to €103, so whoever buys now earns less on it.'),
  },

  'world.money.bonds.panic': {
    shape: 'loop',
    by: L('Zelfvervullende twijfel, beschreven door Paul De Grauwe, 2011', 'Self-fulfilling doubt, described by Paul De Grauwe, 2011'),
    source: 'https://cdn.ceps.eu/wp-content/uploads/2011/05/WD%20346%20De%20Grauwe%20on%20Eurozone%20Governance.pdf',
    name: L('Paniek die zichzelf voedt', 'Panic that feeds itself'),
    alt: L('Ring van vier: twijfel, verkopen, rente omhoog, schuld duurder, en weer meer twijfel.', 'Ring of four: doubt, selling, rate up, debt dearer, and more doubt again.'),
    draw: { steps: [L('Twijfel', 'Doubt'), L('Verkopen', 'Sell-off'), L('Rente omhoog', 'Rate up'), L('Schuld duurder', 'Debt dearer')] },
    parts: [
      [L('Zonder nieuwe feiten', 'Without new facts'), L('Twijfel alleen kan genoeg zijn om verkopen te starten, met de rente omhoog als gevolg.', 'Doubt alone can be enough to start a sell-off, with the rate up as a result.')],
      [L('Zelfvervullend', 'Self-fulfilling'), L('Door hogere rente is de schuld duurder en wordt de twijfel een beetje waar.', 'A higher rate makes the debt dearer, and the doubt partly comes true.')],
      [L('Niet het hele verhaal', 'Not the whole story'), L('Ook de cijfers van een land tellen mee.', 'A country’s own figures count too.')],
    ],
    work: L('Bij een gerucht over een winkelketen willen leveranciers ineens vooruit betaald worden. Daardoor raakt de kas echt leeg.', 'A rumour about a shop chain makes suppliers demand payment up front. Because of that the cash really does run out.'),
  },

  'world.money.bonds.rules': {
    shape: 'ceilings',
    by: L('Grenzen uit het Verdrag van Maastricht en het Stabiliteitspact', 'Limits from the Maastricht Treaty and the Stability Pact'),
    source: 'https://www.europarl.europa.eu/factsheets/en/sheet/89/the-eu-framework-for-fiscal-policies',
    name: L('De 3 en de 60 procent', 'The 3 and the 60 percent'),
    alt: L('Twee balken met een streep als grens: het tekort van Nederland 1,6 procent onder 3, de schuld 44,7 onder 60.', 'Two bars with a limit line: the Dutch deficit of 1.6 percent under 3, debt of 44.7 under 60.'),
    draw: {
      limit: L('grens', 'limit'),
      bars: [
        { name: L('Tekort', 'Deficit'), value: 1.6, limit: 3, scale: 4 },
        { name: L('Schuld', 'Debt'), value: 44.7, limit: 60, scale: 90 },
      ],
      note: L('Nederland, 2025', 'Netherlands, 2025'),
    },
    parts: [
      [L('Tekort', 'Deficit'), L('Niet boven 3 procent van het bbp.', 'Not above 3 percent of GDP.')],
      [L('Schuld', 'Debt'), L('Niet boven 60 procent van het bbp.', 'Not above 60 percent of GDP.')],
      [L('Cijfers', 'Figures'), L('Nederland, 2025: tekort 1,6 en schuld 44,7 procent.', 'Netherlands, 2025: deficit 1.6 and debt 44.7 percent.')],
      [L('Sinds 2024', 'Since 2024'), L('Een meerjarenplan begrenst de groei van de uitgaven, rente niet meegerekend.', 'A multi-year plan limits spending growth, interest excluded.')],
    ],
    work: L('Een land met een tekort van 5 procent zit boven de grens. De ministers kunnen dan een tekortprocedure beginnen, met een uitgavenplan.', 'A country with a 5 percent deficit is over the limit. The ministers can then open a deficit procedure, with a spending plan.'),
  },

  'world.money.burden.growth': {
    shape: 'ratepaths',
    by: L('Groei maakt een schuld lichter: een idee van Evsey Domar uit de jaren veertig', 'Growth makes a debt lighter: an idea Evsey Domar put forward in the 1940s'),
    source: 'https://en.wikipedia.org/wiki/Evsey_Domar',
    name: L('Rente tegen groei', 'Interest against growth'),
    alt: L('Twee schetsen van de schuldquote. Groei hoger dan rente: de lijn daalt. Rente hoger dan groei: de lijn stijgt.', 'Two sketches of the debt ratio. Growth above the rate: the line falls. Rate above growth: the line rises.'),
    draw: { y: L('schuldquote', 'debt ratio'), time: L('jaren', 'years'), panels: [{ head: L('Groei hoger dan rente', 'Growth above rate') }, { head: L('Rente hoger dan groei', 'Rate above growth') }] },
    parts: [
      [L('Schuldquote', 'Debt ratio'), L('De schuld gedeeld door de economie van een jaar.', 'The debt divided by one year of the economy.')],
      [L('Groei hoger dan rente', 'Growth above rate'), L('De noemer groeit sneller dan de rente de schuld opblaast.', 'The bottom number grows faster than interest swells the debt.')],
      [L('Rente hoger dan groei', 'Rate above growth'), L('De sneeuwbal rolt de andere kant op, tenzij de begroting overhoudt.', 'The snowball rolls the other way, unless the budget leaves a surplus.')],
    ],
    work: L('Je inkomen groeit 6 procent per jaar en je lening kost 2 procent: ook zonder extra aflossen weegt de schuld steeds lichter.', 'Your income grows 6 percent a year and your loan costs 2 percent: without extra repayments the debt weighs less and less.'),
  },

  'world.money.gdp.value': {
    shape: 'addvalue',
    own: true,
    name: L('Toegevoegde waarde', 'Added value'),
    alt: L('Drie staven: boer, molenaar en bakker. Elk telt alleen wat hij toevoegt. Samen zijn die stukken de prijs van het brood.', 'Three bars: farmer, miller and baker. Each counts only what it adds. Together those pieces are the price of the bread.'),
    draw: {
      firms: [
        { name: L('Boer', 'Farmer'), buys: 0, sells: 25 },
        { name: L('Molenaar', 'Miller'), buys: 25, sells: 40 },
        { name: L('Bakker', 'Baker'), buys: 40, sells: 100 },
      ],
      total: L('samen in het bbp', 'together in GDP'),
    },
    parts: [
      [L('Toegevoegde waarde', 'Added value'), L('Verkoop min wat je van een ander kocht, bij boer, molenaar en bakker.', 'Sales minus what you bought from someone else, at the farmer, miller and baker.')],
      [L('Niet dubbel tellen', 'No double counting'), L('Alle verkopen optellen telt graan en meel dubbel. Samen in het bbp komt elk stuk één keer.', 'Adding all sales counts grain and flour twice. Together in GDP each piece counts once.')],
      [L('Ieder zijn stuk', 'Each its own piece'), L('Wat de molenaar toevoegde, telt bij de molenaar en niet nog eens bij de bakker.', 'What the miller added counts for the miller and not again for the baker.')],
    ],
    work: L('Een fietsenmaker koopt voor €30 onderdelen en rekent €90 voor de reparatie. Zijn bijdrage aan het bbp is €60.', 'A bike repairer buys €30 of parts and charges €90 for the repair. His share of GDP is €60.'),
  },

  'world.money.gdp.outside': {
    shape: 'boundary',
    own: true,
    name: L('Wat in het bbp telt', 'What counts in GDP'),
    alt: L('Een kader met wat meetelt: verkoop op de markt, politie en onderwijs, wonen in je eigen huis. Erbuiten: werk dat je zelf doet.', 'A frame with what counts: market sales, police and schools, living in your own home. Outside it: work you do yourself.'),
    draw: {
      head: L('Telt mee', 'Counts'), not: L('Telt niet mee', 'Does not count'),
      inside: [L('Verkocht voor geld', 'Sold for money'), L('Politie en onderwijs tegen kosten', 'Police and schools at cost'), L('Wonen in je eigen huis', 'Living in your own home')],
      outside: [L('Zelf koken', 'Cooking yourself'), L('Vrijwilligerswerk', 'Volunteering')],
    },
    parts: [
      [L('Telt mee', 'Counts'), L('Verkocht voor geld, politie en onderwijs tegen kosten, en wonen in je eigen huis.', 'Sold for money, police and schools at cost, and living in your own home.')],
      [L('Telt niet mee', 'Does not count'), L('Zelf koken en vrijwilligerswerk: werk zonder prijs.', 'Cooking yourself and volunteering: work without a price.')],
      [L('Niet nutteloos', 'Not useless'), L('Wat niet meetelt, kan wel veel waard zijn.', 'What does not count can still be worth a lot.')],
    ],
    work: L('Een buurtfeest dat vrijwilligers draaien, voegt aan arbeid niets toe. De ingehuurde springkussens tellen wel.', 'A street party run by volunteers adds nothing for their work. The hired bouncy castles do count.'),
  },

  'world.money.cycle.recession': {
    shape: 'quarters',
    own: true,
    name: L('Wanneer is het recessie', 'When is it a recession'),
    alt: L('Een schets van het bbp per kwartaal met een golf. Twee dalingen achter elkaar zijn gekleurd.', 'A sketch of GDP per quarter going up and down. Two falls in a row are coloured.'),
    draw: { values: [100, 101, 103, 104, 102, 101, 102, 104], q: L('K', 'Q'), y: L('bbp', 'GDP'), mark: L('twee op rij', 'two in a row') },
    parts: [
      [L('De vuistregel', 'The rule'), L('Twee op rij: twee kwartalen lager dan het kwartaal ervoor.', 'Two in a row: two quarters lower than the quarter before.')],
      [L('Niet iedereen', 'Not everyone'), L('Economen zijn het over de regel niet eens.', 'Economists disagree about the rule.')],
      [L('CBS', 'CBS'), L('Ruimer: de groei loopt terug of zakt onder wat gewoon is.', 'Broader: growth falls off or drops below normal.')],
    ],
    work: L('Krimpt de economie in het derde en vierde kwartaal, dan noemt men het volgens deze regel recessie, ook na een sterk voorjaar.', 'If the economy shrinks in the third and fourth quarter, by this rule it is a recession, even after a strong spring.'),
  },

  'world.money.cycle.jobless': {
    shape: 'twoask',
    own: true,
    name: L('Wie telt als werkloos', 'Who counts as unemployed'),
    alt: L('Twee vragen. Betaald werk: werkend. Zo niet, gezocht en meteen beschikbaar: werkloos. Anders buiten de beroepsbevolking.', 'Two questions. Paid work: working. If not, looked and available: unemployed. Otherwise outside the labour force.'),
    draw: {
      first: L('1 uur betaald werk?', '1 hour of paid work?'), second: L('Gezocht, kan beginnen?', 'Looked, can start?'),
      yes: L('ja', 'yes'), no: L('nee', 'no'), work: L('Werkend', 'Working'), jobless: L('Werkloos', 'Unemployed'), out: L('Telt niet als werkloos', 'Not unemployed'),
      force: L('Beroeps­bevolking', 'Labour force'), note: L('samen', 'together'),
    },
    parts: [
      [L('Werkend', 'Working'), L('Eerste vraag: 1 uur betaald werk? Zo ja, dan werk je. Eén uur per week is genoeg.', 'First question: 1 hour of paid work? If yes, you are working. One hour a week is enough.')],
      [L('Werkloos', 'Unemployed'), L('Is het antwoord nee, dan volgt: gezocht, kan beginnen? Zo ja: werkloos.', 'If the answer is no, then: looked, can start? If yes: unemployed.')],
      [L('Beroeps­bevolking', 'Labour force'), L('Werkenden en werklozen samen. De rest telt niet als werkloos.', 'Working and unemployed together. The rest are not unemployed.')],
    ],
    work: L('Een student zoekt een baan, maar kan pas over een half jaar beginnen, na haar examens. Zij telt nog niet als werkloos.', 'A student is looking for a job but can only start in six months, after her exams. She does not count as unemployed yet.'),
  },

  'world.money.cycle.growth': {
    shape: 'areagrow',
    own: true,
    name: L('Twee knoppen voor groei', 'Two dials for growth'),
    alt: L('Een rechthoek: breedte de gewerkte uren, hoogte wat er per uur wordt gemaakt, oppervlak de productie. Beide kunnen groeien.', 'A rectangle: width the hours worked, height what is made per hour, area the output. Both can grow.'),
    draw: { output: L('Productie', 'Output'), per: L('per gewerkt uur', 'per hour worked'), hours: L('gewerkte uren', 'hours worked'), better: L('per uur meer', 'more per hour'), more: L('meer uren', 'more hours') },
    parts: [
      [L('Meer uren', 'More hours'), L('Meer gewerkte uren: meer mensen of langer werken. De rechthoek wordt breder.', 'More hours worked: more people or longer work. The rectangle gets wider.')],
      [L('Per uur meer', 'More per hour'), L('Productie per gewerkt uur heet arbeidsproductiviteit. De rechthoek wordt hoger.', 'Output per hour worked is called labour productivity. The rectangle gets taller.')],
      [L('In Nederland', 'In the Netherlands'), L('Tussen 2013 en 2023 groeide die zo’n 0,3 procent per jaar.', 'From 2013 to 2023 it grew about 0.3 percent a year.')],
    ],
    work: L('Een bakkerij wil meer broden: een extra ochtenddienst maakt de rechthoek breder, een snellere oven maakt hem hoger.', 'A bakery wants more loaves: an extra morning shift makes the rectangle wider, a faster oven makes it taller.'),
  },

  'world.money.wages.barber': {
    shape: 'diverge',
    by: L('Het Baumol-effect: William Baumol en William Bowen, jaren zestig', 'The Baumol effect: William Baumol and William Bowen, 1960s'),
    source: 'https://en.wikipedia.org/wiki/Baumol_effect',
    name: L('Het Baumol-effect', 'The Baumol effect'),
    alt: L('Twee grafieken. In de fabriek stijgen loon en productie per uur. Bij de kapper stijgt alleen het loon, dus de knipbeurt wordt duurder.', 'Two graphs. In the factory pay and output per hour both rise. For the barber only pay rises, so the haircut gets dearer.'),
    draw: {
      wage: L('loon', 'pay'), made: L('per uur gemaakt', 'output per hour'), note: L('dus wordt knippen duurder', 'so haircuts get dearer'),
      panels: [{ head: L('Fabriek', 'Factory') }, { head: L('Kapper', 'Barber') }],
    },
    parts: [
      [L('Fabriek', 'Factory'), L('Per uur gemaakt stijgt, dus het loon kan mee.', 'Output per hour rises, so pay can follow.')],
      [L('Kapper', 'Barber'), L('Er komt per uur niet meer af, toch moet het loon mee, anders vertrekt men.', 'Output per hour stays, yet pay must follow or people leave.')],
      [L('Gevolg', 'Result'), L('Dus wordt knippen duurder, net als een concert.', 'So haircuts get dearer, like concerts.')],
      [L('Betwist', 'Disputed'), L('Hoeveel dit verklaart in zorg en onderwijs, is niet zeker.', 'How much this explains in care and schools is not certain.')],
    ],
    work: L('Een pianoles duurt nog steeds een uur, maar kost veel meer dan vroeger: de docent kon ook elders gaan werken.', 'A piano lesson still takes an hour but costs much more than it used to: the teacher could have worked elsewhere.'),
  },

  'world.money.broad.broad': {
    shape: 'blocks',
    by: L('CBS, Monitor Brede Welvaart', 'Statistics Netherlands, Monitor of Well-being'),
    source: 'https://www.cbs.nl/nl-nl/visualisaties/monitor-brede-welvaart-en-de-sustainable-development-goals',
    name: L('Brede welvaart', 'Broad prosperity'),
    alt: L('Brede welvaart gezien van drie kanten: hier en nu, later en elders.', 'Broad prosperity seen from three sides: here and now, later and elsewhere.'),
    draw: {
      note: L('drie kanten', 'three ways'), top: L('Brede welvaart', 'Broad prosperity'),
      points: [L('Hier en nu', 'Here and now'), L('Later', 'Later'), L('Elders', 'Elsewhere')],
      under: [L('kwaliteit van leven', 'quality of life'), L('volgende generatie', 'next generation'), L('rest van de wereld', 'rest of the world')],
    },
    parts: [
      [L('Hier en nu', 'Here and now'), L('De kwaliteit van leven van mensen in Nederland nu.', 'The quality of life of people in the Netherlands now.')],
      [L('Later', 'Later'), L('Wat we achterlaten voor de volgende generatie.', 'What we leave for the next generation.')],
      [L('Elders', 'Elsewhere'), L('Wat onze manier van leven voor de rest van de wereld betekent.', 'What our way of life means for the rest of the world.')],
    ],
    work: L('Een nieuw vliegveld: nu meer banen en reisgemak, later meer lawaai om te dragen, en elders uitstoot.', 'A new airport: more jobs and easy travel now, noise to carry later, and emissions elsewhere.'),
  },

  'world.money.broad.one': {
    shape: 'blocks',
    by: L('Human Development Index, VN-ontwikkelingsprogramma', 'Human Development Index, UN Development Programme'),
    source: 'https://hdr.undp.org/data-center/human-development-index',
    name: L('Eén cijfer uit drie', 'One number from three'),
    alt: L('De Human Development Index is opgebouwd uit drie dingen: levensverwachting, onderwijs en inkomen.', 'The Human Development Index is built from three things: life expectancy, education and income.'),
    draw: {
      note: L('samengesteld', 'composite'), top: L('Eén cijfer', 'One number'),
      points: [L('Leven', 'Life'), L('Onderwijs', 'Education'), L('Inkomen', 'Income')],
      under: [L('hoe oud', 'how long you live'), L('schooljaren', 'school years'), L('wat je hebt', 'what you earn')],
    },
    parts: [
      [L('Drie delen', 'Three parts'), L('Levensverwachting (hoe oud), onderwijs (schooljaren) en inkomen (wat je hebt).', 'Life expectancy (how long you live), education (school years) and income (what you earn).')],
      [L('Eén cijfer', 'One number'), L('Trekt aandacht en vergelijkt snel, maar de weging is een keuze.', 'Draws attention and compares quickly, but the weighting is a choice.')],
      [L('Dashboard', 'Dashboard'), L('De onderdelen apart: je ziet wat beter en slechter gaat.', 'The parts apart: you see what gets better and worse.')],
    ],
    work: L('Een sportschool geeft één cijfer voor conditie, kracht en lenigheid. Gelijk gebleven kan betekenen: kracht op, conditie omlaag.', 'A gym gives one score for stamina, strength and flexibility. Unchanged can mean: strength up, stamina down.'),
  },

  'world.money.swap.compare': {
    shape: 'costhours',
    by: L('Comparatief voordeel: David Ricardo, 1817', 'Comparative advantage: David Ricardo, 1817'),
    source: 'https://en.wikipedia.org/wiki/Comparative_advantage',
    name: L('Comparatief voordeel', 'Comparative advantage'),
    alt: L('Anna is in taart en brood sneller dan Bram. Toch kost een taart Anna minder brood, dus zij bakt taart en hij brood.', 'Anna is faster than Bram at cakes and bread. Yet a cake costs Anna less bread, so she bakes cakes and he bread.'),
    draw: {
      people: [L('Anna', 'Anna'), L('Bram', 'Bram')], tasks: [L('taart', 'cake'), L('brood', 'bread')], hours: [[3, 1], [8, 2]], unit: L('uur', 'h'),
      gives: L('wat een taart laat liggen', 'what a cake gives up'), one: L('taart', 'cake'), other: L('brood', 'bread'),
    },
    parts: [
      [L('Wie is sneller', 'Who is faster'), L('Anna is in allebei sneller dan Bram. Dat beslist niets.', 'Anna is faster than Bram at both. That decides nothing.')],
      [L('Wat je laat liggen', 'What you give up'), L('Tel wat een taart laat liggen aan brood, per persoon.', 'Count what a cake gives up in bread, per person.')],
      [L('De verdeling', 'The split'), L('Zij doet taart, hij brood: samen komt er meer uit.', 'She does cakes, he does bread: together more comes out.')],
    ],
    work: L('Een huisarts typt sneller dan haar assistent. Toch typt de assistent, want elk uur dat de arts typt, ziet niemand patiënten.', 'A GP types faster than her assistant. Yet the assistant types, because every hour the doctor types, no one sees patients.'),
  },

  'world.money.swap.near': {
    shape: 'gravity',
    by: L('Zwaartekrachtmodel: Jan Tinbergen, 1962', 'Gravity model: Jan Tinbergen, 1962'),
    // This abstract credits Tinbergen, 1962; Isard's 1954 version is on en.wikipedia.org/wiki/Gravity_model_of_trade.
    source: 'https://www.aeaweb.org/articles?id=10.1257/jep.32.2.209',
    name: L('Zwaartekrachtmodel', 'Gravity model'),
    alt: L('Nederland met drie partners als cirkels. Groot en dichtbij heeft de dikste lijn, klein of ver een dunne.', 'The Netherlands with three partners as circles. Big and close has the thickest line, small or far a thin one.'),
    draw: { home: L('NL', 'NL'), big: L('Groot', 'Big'), small: L('Klein', 'Small'), near: L('dichtbij', 'close'), far: L('ver weg', 'far away'), note: L('dikker lijntje, meer handel', 'thicker line, more trade') },
    parts: [
      [L('Grootte', 'Size'), L('Groot met groot geeft veel handel. Op de tekening: dikker lijntje, meer handel.', 'Big with big gives much trade. In the drawing: thicker line, more trade.')],
      [L('Afstand', 'Distance'), L('Dichtbij meer, ver weg minder.', 'More when close, less when far away.')],
      [L('NL', 'NL'), L('NL is Nederland. Duitsland is daarvoor groot en dichtbij.', 'NL is the Netherlands. For it, Germany is big and close.')],
      [L('Eerder', 'Earlier'), L('Walter Isard beschreef in 1954 al een vergelijkbaar model.', 'Walter Isard described a similar model already in 1954.')],
    ],
    work: L('Tussen twee grote steden op een uur rijden gaan veel meer vrachtwagens dan tussen twee dorpen aan weerskanten van een groot land.', 'Far more lorries run between two big cities an hour apart than between two villages at opposite ends of a large country.'),
  },

  'world.money.tariffs.duty': {
    shape: 'blocks',
    own: true,
    name: L('Wie draagt het tarief', 'Who carries the tariff'),
    alt: L('Een heffing kan op drie plekken landen: bij de verkoper, de importeur of de koper.', 'A charge can land in three places: with the seller, the importer or the buyer.'),
    draw: {
      note: L('wie draagt het', 'who bears it'), top: L('Invoerrecht', 'Import duty'),
      points: [L('Verkoper', 'Seller'), L('Importeur', 'Importer'), L('Koper', 'Buyer')],
      under: [L('lagere prijs', 'lower price'), L('minder marge', 'less margin'), L('hogere prijs', 'higher price')],
    },
    parts: [
      [L('Wie draagt het', 'Who bears it'), L('De importeur maakt over aan de douane. Wie draagt het, is een andere vraag.', 'The importer pays customs. Who bears it is another question.')],
      [L('Drie plekken', 'Three places'), L('Verkoper met lagere prijs, importeur met minder marge, koper met hogere prijs.', 'Seller with a lower price, importer with less margin, buyer with a higher price.')],
      [L('Onderzoek', 'Research'), L('Amerikaanse tarieven van 2018: vooral Amerikaanse kopers en bedrijven betaalden.', 'US tariffs of 2018: mostly American buyers and firms paid.')],
    ],
    work: L('Een Japanse verkoper zakt na een heffing €5 in prijs om zijn klant te houden. Dan draagt hij zelf een deel.', 'A Japanese seller drops his price by €5 after a charge to keep his customer. Then he carries part of it himself.'),
  },

  'world.money.tariffs.block': {
    shape: 'walls',
    by: L('De douane-unie als theorie: Jacob Viner, 1950', 'The customs union as theory: Jacob Viner, 1950'),
    source: 'https://en.wikipedia.org/wiki/Jacob_Viner',
    name: L('Twee soorten muren', 'Two kinds of wall'),
    alt: L('Boven drie landen met elk een eigen muur naar buiten: vrijhandelszone. Onder één muur om alle drie: douane-unie.', 'Above, three countries each with their own outer wall: free trade area. Below, one wall around all three: customs union.'),
    draw: { panels: [
      { head: L('Vrijhandelszone', 'Free trade area'), note: L('elk een eigen muur', 'each its own wall') },
      { head: L('Douane-unie', 'Customs union'), note: L('één muur samen', 'one shared wall') },
    ] },
    parts: [
      [L('Vrijhandelszone', 'Free trade area'), L('Binnen de groep niets heffen, maar elk een eigen muur: een eigen buitentarief.', 'No charges inside the group, but each its own wall: its own outside tariff.')],
      [L('Douane-unie', 'Customs union'), L('Binnen de groep niets heffen, en naar buiten één muur samen.', 'No charges inside the group, and toward the outside one shared wall.')],
      [L('Controle', 'Checks'), L('Met eigen muren moet je nagaan waar iets echt vandaan komt.', 'With separate walls you must check where something really comes from.')],
    ],
    work: L('In een zone zou een Koreaanse fiets via het land met de laagste heffing kunnen binnenkomen. Daarom die herkomstcontrole.', 'In a zone a Korean bike could enter through the country with the lowest charge. Hence the origin checks.'),
  },

  'world.money.tariffs.hub': {
    shape: 'transit',
    own: true,
    name: L('Doorvoer of wederuitvoer', 'Transit or re-export'),
    alt: L('Twee rijen: goederen komen binnen in de haven en gaan verder. Bij doorvoer blijven ze van een buitenlander, bij wederuitvoer koopt een Nederlands bedrijf ze.', 'Two rows: goods come into the port and go on. In transit they stay foreign-owned; in re-export a Dutch company buys them.'),
    draw: {
      from: L('Buiten', 'Outside'), port: L('Haven', 'Port'), to: L('Klant', 'Buyer'),
      rows: [
        { head: L('Doorvoer', 'Transit'), owner: L('buitenlandse eigenaar', 'foreign owner') },
        { head: L('Wederuitvoer', 'Re-export'), owner: L('Nederlandse koper', 'Dutch owner') },
      ],
    },
    parts: [
      [L('Zelfde weg', 'Same road'), L('Beide keren komt het van buiten in de haven en gaat het verder.', 'Both times it comes from outside into the port and goes on.')],
      [L('Doorvoer', 'Transit'), L('Een buitenlandse eigenaar houdt het de hele tijd.', 'A foreign owner keeps it all the way.')],
      [L('Wederuitvoer', 'Re-export'), L('Een Nederlandse koper is even eigenaar en verkoopt het vrijwel onbewerkt door.', 'A Dutch owner buys it and sells it on almost unchanged.')],
    ],
    work: L('Een container met speelgoed uit Vietnam gaat in Rotterdam op de trein naar Zwitserland, nog steeds van de Zwitserse koper.', 'A container of toys from Vietnam moves onto a train to Switzerland in Rotterdam, still owned by the Swiss buyer.'),
  },

  'world.money.shocks.buffer': {
    shape: 'blocks',
    own: true,
    name: L('Drie verzekeringen', 'Three kinds of insurance'),
    alt: L('Een schok opvangen met voorraad, een tweede leverancier of dichterbij kopen.', 'Cushion a shock with stock, a second supplier or buying closer to home.'),
    draw: {
      note: L('drie verzekeringen', 'three kinds of insurance'), top: L('Schok opvangen', 'Cushion a shock'),
      points: [L('Voorraad', 'Stock'), L('Tweede leverancier', 'Second supplier'), L('Dichterbij', 'Closer')],
      under: [L('meer op de plank', 'more on the shelf'), L('nog een adres', 'another source'), L('kortere weg', 'shorter route')],
    },
    parts: [
      [L('Voorraad', 'Stock'), L('Meer op de plank: daarmee kun je een schok opvangen.', 'More on the shelf helps to cushion a shock.')],
      [L('Tweede leverancier', 'Second supplier'), L('Nog een adres naast het eerste.', 'Another source next to the first.')],
      [L('Dichterbij', 'Closer'), L('Kortere weg: kopen in eigen land, dichtbij of bij bondgenoten.', 'Shorter route: buy at home, nearby or from allies.')],
      [L('Premie', 'Premium'), L('Dit zijn drie verzekeringen: elk kost nu geld, voor minder schade later.', 'These are three kinds of insurance: each costs money now, for less damage later.')],
    ],
    work: L('Een apotheker legt extra verband op voorraad, zoekt een tweede groothandel en kijkt of een Europese maker het kan leveren.', 'A pharmacist keeps extra bandages, looks for a second wholesaler and checks whether a European maker can supply.'),
  },

  'world.money.shocks.kraljic': {
    shape: 'quad',
    by: L('Peter Kraljic, Harvard Business Review, 1983', 'Peter Kraljic, Harvard Business Review, 1983'),
    source: 'https://en.wikipedia.org/wiki/Kraljic_matrix',
    name: L('Kraljic-matrix', 'Kraljic matrix'),
    alt: L('Vier vakken: belang voor de winst omhoog, leveringsrisico naar rechts. Hefboom, strategisch, routine en knelpunt.', 'Four boxes: profit impact upwards, supply risk to the right. Leverage, strategic, routine and bottleneck.'),
    draw: {
      y: L('Belang voor de winst', 'Profit impact'), x: L('Leveringsrisico', 'Supply risk'), on: 1,
      cells: [L('Hefboom', 'Leverage'), L('Strategisch', 'Strategic'), L('Routine', 'Routine'), L('Knelpunt', 'Bottleneck')],
    },
    parts: [
      [L('Strategisch', 'Strategic'), L('Belang voor de winst en leveringsrisico hoog: samen met de leverancier plannen.', 'Profit impact and supply risk high: plan together with the supplier.')],
      [L('Knelpunt', 'Bottleneck'), L('Alleen het risico hoog: zorg voor zekerheid.', 'Only the risk high: make sure of supply.')],
      [L('Hefboom', 'Leverage'), L('Alleen de winst hoog: onderhandelen.', 'Only the profit high: negotiate.')],
      [L('Routine', 'Routine'), L('Allebei laag: eenvoudig houden.', 'Both low: keep it simple.')],
    ],
    work: L('Bij een verfmaker is pigment van veel aanbieders en weegt het zwaar in de prijs: hefboom. Kantoorspullen zijn routine.', 'For a paint maker, pigment has many sellers and weighs heavily in the price: leverage. Office supplies are routine.'),
  },

  'world.money.geo.chokepoint': {
    shape: 'hubnet',
    by: L('Gewapende onderlinge afhankelijkheid: Henry Farrell en Abraham Newman, 2019', 'Weaponised interdependence: Henry Farrell and Abraham Newman, 2019'),
    source: 'https://cyberlaw.stanford.edu/publications/weaponized-interdependence-how-global-economic-networks-shape-state-coercion/',
    name: L('De smalle doorgang', 'The chokepoint'),
    alt: L('Een netwerk met één groot knooppunt in het midden. Een lijn is doorgestreept: wie het knooppunt beheert, kan anderen afsluiten.', 'A network with one big hub in the middle. One line is crossed out: whoever controls the hub can cut others off.'),
    draw: { hub: L('Knooppunt', 'Hub'), cut: L('toegang dicht', 'access closed'), note: L('veel wegen lopen door het midden', 'many routes run through the middle') },
    parts: [
      [L('Knooppunt', 'Hub'), L('Veel wegen lopen door het midden: een schakel met veel meer verbindingen.', 'Many routes run through the middle: a link with far more connections.')],
      [L('Toegang dicht', 'Access closed'), L('Wie het knooppunt beheert, kan anderen afsluiten: voor hen is de toegang dicht.', 'Whoever controls the hub can cut others off: for them, access closed.')],
      [L('Meekijken', 'Watching'), L('Wie in het midden zit, kan ook zien wie wat doorstuurt.', 'Whoever sits in the middle can also see who sends what.')],
    ],
    work: L('Eén betaalnetwerk verbindt bijna alle banken. Wie een bank ervan afsluit, raakt haar klanten zonder een schot te lossen.', 'One payment network links nearly all banks. Cutting a bank off hits its customers without a shot fired.'),
  },

  'world.money.geo.depend': {
    shape: 'ties',
    own: true,
    name: L('De-risking of ontkoppeling', 'De-risking or decoupling'),
    alt: L('Boven blijft de band met China en komt er een tweede bron bij. Onder wordt de band doorgeknipt.', 'Above, the tie with China stays and a second source is added. Below, the tie is cut.'),
    draw: {
      you: L('EU', 'EU'), them: L('China', 'China'), other: L('ander', 'other'),
      panels: [{ head: L('De-risking', 'De-risking'), note: L('band blijft, risico omlaag', 'tie stays, risk down') }, { head: L('Ontkoppeling', 'Decoupling'), note: L('band doorgeknipt', 'tie cut') }],
    },
    parts: [
      [L('De-risking', 'De-risking'), L('Hier geldt: band blijft, risico omlaag. Je leunt minder op één land.', 'Here the tie stays, risk down: you lean less on one country.')],
      [L('Ontkoppeling', 'Decoupling'), L('Hier is de band doorgeknipt: er is geen handel meer met dat land.', 'With the tie cut, there is no more trade with that country.')],
      [L('EU-doel 2030', 'EU goal 2030'), L('Hooguit 65 procent van het EU-verbruik van een strategische grondstof uit één land buiten de EU.', 'At most 65 percent of EU use of a strategic raw material from one non-EU country.')],
    ],
    work: L('Een land verbiedt zijn bedrijven nog iets bij een leverancier te kopen, voordat er een ander is. Dat is doorknippen.', 'A country bans its firms from buying from a supplier before there is another one. That is cutting the tie.'),
  },
};
