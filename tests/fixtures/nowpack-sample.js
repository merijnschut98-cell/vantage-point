// MADE UP. A test fixture for "Wereld nu": nothing in here happened. The country, the numbers and the pages
// do not exist. It is never published: tests/ is not part of the site, and the validator refuses a pack with
// `fixture: true` in the live index.
const both = (nl, en) => ({ nl, en });
const source = (url, date) => ({ name: url.includes('cbs') ? 'CBS' : 'NOS', url, date, tier: url.includes('cbs') ? 'A' : 'B' });

const TEXT = both(
  'VERZONNEN VOORBEELD. In Voorbeeldland heeft de centrale bank op 24 december de rente met een kwart procentpunt verlaagd, van 3 naar 2,75 procent. De bank zegt dat de prijzen minder snel stijgen dan vorig jaar. Lenen wordt daardoor voor bedrijven en huishoudens iets goedkoper, en sparen levert iets minder op.',
  'MADE-UP EXAMPLE. In Exampleland the central bank cut its interest rate on 24 December by a quarter of a percentage point, from 3 to 2.75 percent. The bank says prices are rising less quickly than last year. Borrowing therefore becomes a little cheaper for firms and households, and saving pays a little less.',
);
const WHY = both(
  'De rente is de knop waarmee een centrale bank de prijzen afremt of juist ruimte geeft. Dat merk je aan leningen, hypotheken en spaargeld.',
  'The interest rate is the lever a central bank uses to slow prices down or give room. You notice it in loans, mortgages and savings.',
);
const CARE = both('Verzonnen: dit raakt wat je voor een lening betaalt en aan tafel over sparen hoort.', 'Made up: this touches what you pay for a loan and hear about saving.');
const BACKGROUND = both(
  'Een centrale bank bewaakt de prijzen van een land. Haar belangrijkste middel is de rente die banken betalen en krijgen, en die werkt door in wat jij betaalt.',
  'A central bank watches over prices in a country. Its main tool is the rate that banks pay and receive, and that reaches what you pay yourself.',
);
const UNKNOWN = both('Of er later nog een verlaging volgt.', 'Whether another cut follows later.');
const ask = (first = false) => ({
  ...(first ? { first: true } : {}),
  q: both('Wat verwacht je bij de spaarrente?', 'What do you expect for savings rates?'),
  options: [both('Die gaat eerder omlaag', 'They tend to go down'), both('Die gaat eerder omhoog', 'They tend to go up')],
  answer: 0,
  why: both('Banken geven minder op spaargeld als lenen goedkoper wordt.', 'Banks pay less on savings when borrowing gets cheaper.'),
});

const TITLES = [
  ['Rente in Voorbeeldland omlaag', 'Exampleland cuts its rate', 'world.money', 'inflation'],
  ['Nieuwe dijk in Voorbeeldland', 'A new dike in Exampleland', 'world.earth', 'climate'],
  ['Verkiezingsdatum staat vast', 'Election date is set', 'world.power', 'netherlands'],
  ['Fabriek voor chips opent', 'A chip factory opens', 'world.how', 'chips'],
  ['Twee winkelketens gaan samen', 'Two retail chains merge', 'world.business', 'markets'],
  ['Honderd jaar oud verdrag', 'A treaty turns hundred', 'world.history', 'wars'],
  ['Handel met buurland groeit', 'Trade with neighbour grows', 'world.money', 'trade'],
  ['Droogte in het zuiden', 'Drought in the south', 'world.earth', 'resources'],
];
const PLACES = ['nl', 'eu', 'us', 'cn', 'in', 'br', 'jp', 'world'];

export const sampleItems = () => TITLES.map(([nl, en, module, topic], i) => ({
  id: `i${i + 1}`,
  module,
  topic,
  place: PLACES[i],
  title: both(nl, en),
  text: { ...TEXT },
  why: { ...WHY },
  care: { ...CARE },
  background: { ...BACKGROUND },
  unknown: i === 1 ? both('', '') : { ...UNKNOWN },
  contested: i === 2,
  ...(i === 2 ? { views: [
    { who: both('De regering van Voorbeeldland', 'The government of Exampleland'), view: both('Een vroege datum geeft snel duidelijkheid.', 'An early date gives clarity soon.') },
    { who: both('De oppositie van Voorbeeldland', 'The opposition of Exampleland'), view: both('Nieuwe partijen krijgen zo te weinig tijd.', 'New parties get too little time this way.') },
  ] } : {}),
  hedge: i === 3 ? 'reported' : 'confirmed',
  asOf: '2026-12-24',
  expires: i === 7 ? '2027-01-10' : '2027-02-04',
  sources: [source(`https://www.cbs.nl/verzonnen-voorbeeld-${i + 1}`, '2026-12-24'), source(`https://nos.nl/verzonnen-voorbeeld-${i + 1}`, '2026-12-23')],
  ask: i === 0 ? [ask(true), ask()] : [ask(i === 1)],
}));

export const samplePack = () => ({ id: 'world.now.d20261228', published: '2026-12-28', expires: '2027-02-04', fixture: true, items: sampleItems() });
export const sampleIndex = () => [{ id: 'world.now.d20261228', published: '2026-12-28', expires: '2027-02-04' }];
