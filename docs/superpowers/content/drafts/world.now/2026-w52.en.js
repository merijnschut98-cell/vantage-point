// The world now, week 52 of 2026 (news of about 16 to 23 December). DRAFT: not published.
// Design: docs/superpowers/specs/2026-12-18-the-world-design.md 3.3. Extra fields: care, background, unknown.
// Sources and choices: README.md.
export default {
  id: 'world.now.d20261224',
  published: '2026-12-24',
  expires: '2027-02-03',
  items: [
    {
      id: 'i1',
      module: 'world.money',
      topic: 'debt',
      title: { en: 'The ECB raises interest rates' },
      text: {
        en: 'On 17 December the European Central Bank (ECB) raised its interest rates by 0.25 percentage points. The rate banks get on money they park at the ECB goes to 2.75 percent on 23 December. It is the third rise this year. The ECB points to expensive energy: euro area inflation was 3.7 percent in November, above its 2 percent target.',
      },
      why: {
        en: 'The ECB rate feeds into the cost of borrowing for home buyers and firms. Investments paid with credit get dearer, and savings rates often follow more slowly.',
      },
      care: { en: 'A client’s investment may now stall on the interest rate, and at the table people talk about savings and mortgages.' },
      background: {
        en: 'The ECB steers inflation mainly with interest rates. Dearer borrowing slows spending and investment, so prices rise less quickly. This spring energy prices jumped because of the war in the Middle East and the blockade of the Strait of Hormuz.',
      },
      unknown: { en: 'Whether another rise will follow. The ECB says it decides meeting by meeting and commits to nothing in advance.' },
      contested: false,
      hedge: 'confirmed',
      asOf: '2026-12-17',
      expires: '2027-01-28',
      sources: [
        {
          name: 'ECB, monetary policy decisions',
          url: 'https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html',
          date: '2026-12-17',
          tier: 'A',
        },
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2644353-ecb-verhoogt-opnieuw-de-rente-inflatie-nog-altijd-niet-onder-controle',
          date: '2026-12-17',
          tier: 'B',
        },
      ],
      ask: [
        {
          q: { en: 'Why does a central bank raise interest rates when prices are rising fast?' },
          options: [
            { en: 'Banks can then lend more money out to companies' },
            { en: 'The government then pays less interest on its debt' },
            { en: 'Borrowing gets dearer, so people spend less money' },
            { en: 'Energy then gets cheaper for households at once' },
          ],
          answer: 2,
          why: {
            en: 'Dearer borrowing slows demand and so the pressure on prices. It does not change the energy price directly; the ECB mainly wants to stop it spreading into all other prices.',
          },
        },
      ],
    },
    {
      id: 'i2',
      module: 'world.money',
      topic: 'growth',
      title: { en: 'More growth, also more unemployed' },
      text: {
        en: 'Since 18 December the Dutch central bank (DNB) expects the economy to grow 1.8 percent in 2026, a full point more than it forecast in June. Exports benefit most, partly thanks to worldwide investment in AI. A day earlier Statistics Netherlands reported that unemployment rose from 4.0 to 4.2 percent in November: 425,000 people.',
      },
      why: { en: 'Growth and unemployment do not move in step. For firms the combination decides how many orders there are and how hard it is to find staff.' },
      care: { en: 'It touches the order books and vacancies of the plants you visit.' },
      background: {
        en: 'GDP is the value of everything a country produces in a year. Unemployment counts people without work who are looking and can start. DNB also expects inflation to rise to 2.9 percent in 2027.',
      },
      unknown: { en: 'Whether the forecast comes true. DNB itself warns that the tailwind from AI investment can turn.' },
      contested: false,
      hedge: 'forecast',
      asOf: '2026-12-18',
      expires: '2027-01-14',
      sources: [
        {
          name: 'De Nederlandsche Bank, persbericht najaarsraming',
          url: 'https://www.dnb.nl/algemeen-nieuws/persbericht-2026/economie-groeit-harder-dan-verwacht-inflatie-hardnekkig/',
          date: '2026-12-18',
          tier: 'A',
        },
        { name: 'CBS', url: 'https://www.cbs.nl/nl-nl/nieuws/2026/51/werkloosheid-stijgt-in-november-naar-4-2-procent', date: '2026-12-17', tier: 'A' },
        {
          name: 'accountant.nl',
          url: 'https://www.accountant.nl/nieuws/2026/12/dnb-nederlandse-economie-groeit-sterker-dankzij-export-hoge-energieprijzen-blijven-knellen/',
          date: '2026-12-18',
          tier: 'B',
        },
        { name: 'Reformatorisch Dagblad', url: 'https://www.rd.nl/a/werkloosheid-in-nederland-stijgt-naar-4-2-procent', date: '2026-12-17', tier: 'B' },
      ],
      ask: [
        {
          q: { en: 'When does someone count as unemployed in the official figures?' },
          options: [
            { en: 'When they have no job, are looking and can start' },
            { en: 'When they receive a benefit from the state or the city' },
            { en: 'When they work fewer hours than they would like to' },
            { en: 'When they have no paid job, even if not looking' },
          ],
          answer: 0,
          why: {
            en: 'Looking and being able to start are part of it. The number of unemployment benefits is a different figure: just over 201,000 at the end of November, against 425,000 unemployed.',
          },
        },
      ],
    },
    {
      id: 'i3',
      module: 'world.money',
      topic: 'growth',
      title: { en: 'Pay talks season opens' },
      text: {
        en: 'Many Dutch collective labour agreements are up for renewal next year. On 22 December the employers’ organisations MKB-Nederland, VNO-NCW and AWVN said pay should be less central in those talks. The FNV union asks for 5.5 percent more pay on average, against 6 percent for this year. Dutch inflation was 3.4 percent in November.',
      },
      why: { en: 'A collective agreement sets pay and terms for a whole sector or company. A union demand opens the talks; it is not the outcome.' },
      care: { en: 'Your clients will be negotiating this, and pay matters to you and everyone at the table.' },
      background: {
        en: 'Employers and unions negotiate per sector or company. Purchasing power is what your pay can buy: if pay rises faster than prices, it grows. In construction the current agreement ends in March 2027.',
      },
      unknown: { en: 'What the agreements will finally be. That differs per agreement.' },
      views: [
        {
          who: { en: 'Employers (AWVN, VNO-NCW, MKB-Nederland)' },
          view: { en: 'First look at how a company or sector is doing. Pay can rise but has to be earned; there must be room left to invest in firms and training.' },
        },
        {
          who: { en: 'The FNV union' },
          view: {
            en: 'Without earning power there is no pay, but inflation is still high and hits purchasing power. That is where progress is needed, with tailoring where a company struggles.',
          },
        },
      ],
      contested: true,
      hedge: 'confirmed',
      asOf: '2026-12-22',
      expires: '2027-02-02',
      sources: [
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2645006-werkgevers-volgend-jaar-minder-aandacht-voor-loon-bij-cao-overleg',
          date: '2026-12-22',
          tier: 'B',
        },
        {
          name: 'AWVN, arbeidsvoorwaardenagenda 2027 (werkgeversorganisatie)',
          url: 'https://www.awvn.nl/arbeidsvoorwaarden/nieuws/arbeidsvoorwaardenagenda-2027/',
          date: '2026-09-11',
          tier: 'C',
        },
        {
          name: 'CBS, inflatie november',
          url: 'https://www.cbs.nl/nl-nl/nieuws/2026/50/inflatie-daalt-naar-3-4-procent-in-november',
          date: '2026-12-08',
          tier: 'A',
        },
      ],
      ask: [
        {
          q: { en: 'Your pay rises 3 percent and prices 4 percent. What happens to your purchasing power?' },
          options: [
            { en: 'It rises, because you get more euros than before' },
            { en: 'It stays the same, because pay follows prices' },
            { en: 'It rises, because inflation only counts next year' },
            { en: 'It falls, because you can buy less with your pay' },
          ],
          answer: 3,
          why: {
            en: 'More euros is not the same as being able to buy more. If prices rise faster than your pay you can buy less, about 1 percent in this example.',
          },
        },
      ],
    },
    {
      id: 'i4',
      module: 'world.business',
      topic: 'chains',
      title: { en: 'US chip bill hits ASML' },
      text: {
        en: 'On 21 December the US Congress passed the Match Act as part of a larger package of export rules. It mainly aims to limit sales of chipmaking machines to China, also by companies of allies such as ASML in Veldhoven. As of 22 December President Trump had not signed it. China accounts for about 20 percent of ASML’s sales.',
      },
      why: { en: 'One country’s law can steer a supply chain elsewhere when the products contain parts or technology from that first country.' },
      care: { en: 'ASML and its suppliers sit at the heart of the Dutch industry you work in.' },
      background: {
        en: 'ASML makes the machines that print the fine patterns on chips. The machines contain American technology, which is what the US bases its say on. Dutch, European and American export rules already applied.',
      },
      unknown: { en: 'Whether Trump signs, what the exact rules will look like and what allies achieve in the time set aside for talks.' },
      views: [
        {
          who: { en: 'Supporters in the US Congress' },
          view: { en: 'This is about national security: China should not get through other countries the machines and parts that US firms may not supply.' },
        },
        {
          who: { en: 'Dutch government and European Commission' },
          view: {
            en: 'We share the aim of economic security, but imposing rules from outside does not suit close partners. Our own export policy is already strict.',
          },
        },
        {
          who: { en: 'China' },
          view: {
            en: 'Washington wants to use sanctions to force other countries to follow its own rules and puts US law above international trade rules. China warns of countermeasures.',
          },
        },
      ],
      contested: true,
      hedge: 'confirmed',
      asOf: '2026-12-22',
      expires: '2027-01-05',
      sources: [
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2644949-na-senaat-stemt-ook-huis-van-afgevaardigden-voor-amerikaanse-anti-asml-wet',
          date: '2026-12-21',
          tier: 'B',
        },
        {
          name: 'NOS, reacties',
          url: 'https://nos.nl/artikel/2644986-nederlandse-reacties-op-chip-wet-in-vs-verzet-tegenmaatregelen-en-praten',
          date: '2026-12-22',
          tier: 'B',
        },
        {
          name: 'NBC News',
          url: 'https://www.nbcnews.com/business/economy/house-passes-ai-chip-export-limits-trump-nvidia-rcna615847',
          date: '2026-12-21',
          tier: 'B',
        },
        {
          name: 'NBC News, markets',
          url: 'https://www.nbcnews.com/business/markets/export-controls-nvidia-asml-trump-stocks-rcna615947',
          date: '2026-12-22',
          tier: 'B',
        },
      ],
      ask: [
        {
          q: { en: 'How can the US influence what a Dutch company sells to China?' },
          options: [
            { en: 'The US is the largest shareholder and has a vote' },
            { en: 'The product contains US technology or parts' },
            { en: 'All trade in dollars falls under Dutch law' },
            { en: 'The World Trade Organization granted the US that' },
          ],
          answer: 1,
          why: {
            en: 'Through US technology in the product the US applies rules beyond its borders. This is called extraterritorial export control, and it is exactly what the European Commission objects to.',
          },
        },
      ],
    },
    {
      id: 'i5',
      module: 'world.how',
      topic: 'chips',
      title: { en: 'Gift cards down after hack' },
      text: {
        en: 'Intersolve’s platform has been offline since 2 December after a cyber attack. The company from Woudenberg runs the technology behind more than 80 percent of Dutch gift cards, including those of Bol, HEMA and VVV. Many city passes do not work either. According to NOS the cards will probably only work again in the new year. Intersolve says balances are safe.',
      },
      why: {
        en: 'When many organisations lean on one supplier, one outage stops them all at once. That holds for gift cards and just as much for factory software.',
      },
      care: { en: 'Someone at Christmas dinner got such a card, and with a client it is a good example of a weak link.' },
      background: {
        en: 'A gift card usually holds no money itself: at payment the till asks a central system for the balance. If that system is down nobody can use the card, even though the balance is still there.',
      },
      unknown: { en: 'When everything works again, who is behind it and whether and which personal data were taken.' },
      contested: false,
      hedge: 'reported',
      asOf: '2026-12-22',
      expires: '2027-01-07',
      sources: [
        { name: 'Intersolve, verklaring', url: 'https://www.intersolve.nl/', date: '2026-12-03', tier: 'A' },
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2644895-intersolve-na-hack-cadeaukaarten-waarschijnlijk-pas-na-jaarwisseling-weer-bruikbaar',
          date: '2026-12-21',
          tier: 'B',
        },
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2645020-minima-en-winkeliers-balen-van-storing-cadeaukaarten-wacht-met-smart-op-oplossing',
          date: '2026-12-22',
          tier: 'B',
        },
      ],
      ask: [
        {
          q: { en: 'Why does a full gift card stop working when the system behind it is down?' },
          options: [
            { en: 'The chip in the card wipes the money after a few days' },
            { en: 'During an outage a shop may only accept cash by law' },
            { en: 'The balance is held centrally and the till cannot read it' },
            { en: 'The money is on the card, but its code then expires' },
          ],
          answer: 2,
          why: { en: 'The card is mainly a number pointing to a balance. Without a link to the central system the till cannot check what is on it.' },
        },
      ],
    },
    {
      id: 'i6',
      module: 'world.how',
      topic: 'fire',
      title: { en: 'Whole rocket caught again' },
      text: {
        en: 'On 21 December SpaceX caught the lower stage of a Starship rocket with the arms of its launch tower in Texas. On 22 December, after 14 orbits, it did the same with the upper stage. It is the first time both parts of one flight were recovered this way. Chief executive Elon Musk says they will fly again.',
      },
      why: { en: 'A rocket part you use again does not need to be built again. That can make flights cheaper, if refurbishing it takes little work.' },
      care: { en: 'Engineering people can picture, and a neat example of how turnaround work decides whether something pays off.' },
      background: {
        en: 'A rocket is built in stages. The lower one gives the first heavy push; the upper one puts the cargo into orbit. Usually the upper stage is lost. On SpaceX’s Falcon 9 only the lower one comes back.',
      },
      unknown: { en: 'When these two parts will fly again and how much work that will take.' },
      contested: false,
      hedge: 'confirmed',
      asOf: '2026-12-23',
      expires: '2027-02-03',
      sources: [
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2645063-mijlpaal-voor-ruimtevaart-voor-het-eerst-volledige-raket-opgevangen',
          date: '2026-12-22',
          tier: 'B',
        },
        { name: 'The Next Web', url: 'https://thenextweb.com/news/starship-double-catch-flight-16-full-recovery', date: '2026-12-23', tier: 'B' },
      ],
      ask: [
        {
          q: { en: 'Why is a rocket you can fully recover interesting?' },
          options: [
            { en: 'It can then go into space without any fuel' },
            { en: 'It then weighs less and so flies much faster' },
            { en: 'The law now bans dumping parts into the sea' },
            { en: 'You do not have to build a new one per flight' },
          ],
          answer: 3,
          why: { en: 'The gain is in reuse. Coming back actually costs extra fuel and weight; it only pays if the part can fly again quickly and cheaply.' },
        },
      ],
    },
    {
      id: 'i7',
      module: 'world.power',
      topic: 'systems',
      title: { en: 'France votes a week earlier' },
      text: {
        en: 'On 23 December the Élysée Palace announced that the French presidential election moves a week forward: first round on 11 April 2027, second on 25 April. The dates were 18 April and 2 May. The deciding round no longer falls on the day after 1 May. President Macron cannot run again.',
      },
      why: { en: 'France is one of the EU’s largest countries and its president holds much power. The result shapes what Europe decides together.' },
      care: { en: 'It will fill the news all spring; this is the moment to know how the system works.' },
      background: {
        en: 'If nobody wins more than half the votes in the first round, the top two go to a second round. A candidate needs 500 signatures from elected officials. 1 May is Labour Day, often with large demonstrations.',
      },
      unknown: { en: 'Who will reach the second round. The change may also affect turnout, since it falls in school holidays.' },
      views: [
        {
          who: { en: 'The Élysée and a majority of parties' },
          view: {
            en: 'A deciding round right after the 1 May demonstrations, when no campaigning is allowed the day before, is undesirable. So after consultation the dates moved.',
          },
        },
        {
          who: { en: 'Critics, including the Socialist Party and Mélenchon' },
          view: {
            en: 'The change comes late and, they say, shows poor planning. Voters and campaigns bear the consequences, such as costs for venues already booked.',
          },
        },
      ],
      contested: true,
      hedge: 'confirmed',
      asOf: '2026-12-23',
      expires: '2027-02-03',
      sources: [
        {
          name: 'France 24',
          url: 'https://www.france24.com/en/france/20261223-france-s-2027-presidential-election-brought-forward-to-avoid-post-may-day-vote',
          date: '2026-12-23',
          tier: 'B',
        },
        {
          name: 'Euronews',
          url: 'https://www.euronews.com/2026/12/23/france-reschedules-2027-presidential-election-following-may-day-concerns',
          date: '2026-12-23',
          tier: 'B',
        },
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2645169-frankrijk-vervroegt-presidentsverkiezingen-eerste-ronde-valt-samen-met-parijs-roubaix',
          date: '2026-12-23',
          tier: 'B',
        },
      ],
      ask: [
        {
          q: { en: 'How does France choose its president?' },
          options: [
            { en: 'By direct vote, with a second round if needed' },
            { en: 'Through parliament, after the general election' },
            { en: 'Through electors who are chosen region by region' },
            { en: 'In a single round where the most votes wins' },
          ],
          answer: 0,
          why: {
            en: 'Voters choose a person directly, and without an absolute majority a round between the top two follows two weeks later. Electors belong to the United States.',
          },
        },
      ],
    },
    {
      id: 'i8',
      module: 'world.power',
      topic: 'order',
      title: { en: 'Holiday pauses in the war' },
      text: {
        en: 'This month Russia and Ukraine agreed to three short pauses in the fighting, after US mediation: around Christmas, around New Year and from 6 to 8 January, Russian Orthodox Christmas. The first was due to start on 23 December at 22:00 Dutch time. In the days before, both countries were still attacking each other.',
      },
      why: { en: 'A temporary pause differs from an open-ended ceasefire or a peace deal. Whether it holds says something about the chances of further talks.' },
      care: { en: 'At Christmas dinner this is likely the first world topic to come up.' },
      background: {
        en: 'Russia launched its full-scale invasion of Ukraine in February 2022. Earlier temporary truces did not hold well; the sides accused each other of breaking them. Ukraine has officially marked Christmas on 25 December since 2023, Russia on 7 January.',
      },
      unknown: { en: 'Whether the pauses are observed and whether talks on a longer ceasefire follow.' },
      views: [
        {
          who: { en: 'Russia, Ministry of Defence' },
          view: {
            en: 'At President Trump’s request we halt all strikes on Ukraine during these periods. We expect Ukraine to do the same; otherwise our forces will respond.',
          },
        },
        {
          who: { en: 'Ukraine, President Zelensky' },
          view: { en: 'We support the pauses, which can show people that diplomacy works. We would rather not have to return to war after them.' },
        },
      ],
      contested: true,
      hedge: 'reported',
      asOf: '2026-12-23',
      expires: '2027-01-09',
      sources: [
        {
          name: 'AP, via PBS NewsHour',
          url: 'https://www.pbs.org/newshour/world/russia-announces-3-holiday-ceasefires-in-ukraine-urges-kyiv-to-reciprocate',
          date: '2026-12-14',
          tier: 'B',
        },
        {
          name: 'Al Jazeera',
          url: 'https://www.aljazeera.com/news/2026/12/14/russia-agrees-additional-holiday-pause-in-hostilities-against-ukraine',
          date: '2026-12-14',
          tier: 'B',
        },
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2645145-rusland-bestookt-oekraine-vlak-voor-kerstbestand-dodental-opgelopen-naar-vijftien',
          date: '2026-12-23',
          tier: 'B',
        },
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2644893-dag-na-oekraiense-aanvallen-is-treinverkeer-over-krimbrug-nog-steeds-verstoord',
          date: '2026-12-21',
          tier: 'B',
        },
      ],
      ask: [
        {
          q: { en: 'What is the difference between a pause in fighting and a peace treaty?' },
          options: [
            { en: 'A pause settles borders, a treaty only the weapons' },
            { en: 'A pause is temporary and leaves the conflict unsolved' },
            { en: 'A pause only applies once the United Nations approves' },
            { en: 'A pause is binding, a treaty is merely a promise' },
          ],
          answer: 1,
          why: { en: 'A pause stops the shooting for an agreed time. Borders, security and reconstruction are still open; a treaty settles those.' },
        },
      ],
    },
    {
      id: 'i9',
      module: 'world.earth',
      topic: 'climate',
      title: { en: 'Belgium: warmest year since 1833' },
      text: {
        en: 'Belgium’s weather institute KMI expects 2026 to be the warmest year in Uccle since measurements there began in 1833: 12.4 degrees on average, against 12.2 in 2020 and 2022. For De Bilt, Weeronline expects 11.6 degrees, joint fifth since 1901, after a record warm summer. Both figures still include a forecast for late December.',
      },
      why: { en: 'One warm year says little, a series says more. According to Weeronline the ten warmest Dutch years are all from this century.' },
      care: { en: 'Everyone lived through the summer; with these figures you can talk about it without guessing.' },
      background: {
        en: 'Weather is what happens today, climate the average over decades. That is why figures are compared with a normal: 10.8 degrees in De Bilt. According to KMI Europe is warming about twice as fast as the world on average.',
      },
      unknown: { en: 'The final annual figures, and where 2026 ends up worldwide.' },
      contested: false,
      hedge: 'estimate',
      asOf: '2026-12-19',
      expires: '2027-01-08',
      sources: [
        {
          name: 'KMI, voorlopig jaaroverzicht 2026',
          url: 'https://www.meteo.be/nl/info/nieuwsoverzicht/voorlopig-jaaroverzicht-2026',
          date: '2026-12-18',
          tier: 'A',
        },
        { name: 'VRT NWS', url: 'https://www.vrt.be/vrtnws/nl/2026/12/18/2026-wordt-warmste-jaar-ooit-gemeten-in-belgie/', date: '2026-12-18', tier: 'B' },
        { name: 'Weeronline', url: 'https://www.weeronline.nl/nieuws/weeroverzichten-2026-temperatuur', date: '2026-12-19', tier: 'B' },
      ],
      ask: [
        {
          q: { en: 'When does a temperature figure say something about climate, not just weather?' },
          options: [
            { en: 'When one day somewhere was truly exceptionally hot' },
            { en: 'When a whole summer was warmer than the one before' },
            { en: 'When you compare averages taken over several decades' },
            { en: 'When many people around you say it has got warmer' },
          ],
          answer: 2,
          why: { en: 'One day or one summer can be chance. An average over decades removes those swings and shows the direction.' },
        },
      ],
    },
    {
      id: 'i10',
      module: 'world.history',
      topic: 'accel',
      title: { en: 'Photo from Van Gogh’s funeral day' },
      text: {
        en: 'A group photo of artists in Auvers-sur-Oise has surfaced in the University of Basel library, taken on 30 July 1890, the day Vincent van Gogh was buried there. Van Gogh Museum researcher Teio Meedendorp identified most of them. They very probably attended the funeral. Strikingly, the group looks cheerful.',
      },
      why: {
        en: 'A well-known story can change through one source that lay unnoticed in an archive. According to the researcher Van Gogh was less alone than thought.',
      },
      care: { en: 'A surprising story about a Dutchman everyone knows, good for the dinner table.' },
      background: {
        en: 'Van Gogh spent the last two months of his life in Auvers, a village near Paris where many painters stayed, including Americans. He died in July 1890, aged 37. He became world famous fairly soon after, thanks partly to his sister-in-law Jo van Gogh-Bonger.',
      },
      unknown: { en: 'Who the man called “the Dutchman” on the photo is, and a few other names.' },
      contested: false,
      hedge: 'confirmed',
      asOf: '2026-12-22',
      expires: '2027-02-02',
      sources: [
        {
          name: 'The Art Newspaper',
          url: 'https://theartnewspaper.com/2026/12/18/exclusive-extraordinary-photograph-taken-just-after-van-goghs-funeral-1890',
          date: '2026-12-18',
          tier: 'B',
        },
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2645018-kunstenaars-bezochten-begrafenis-eenzame-vincent-van-gogh-blijkt-uit-foto',
          date: '2026-12-22',
          tier: 'B',
        },
      ],
      ask: [
        {
          q: { en: 'Who did much to make Van Gogh’s work known after his death?' },
          options: [
            { en: 'His sister-in-law Jo, who sold many works' },
            { en: 'The French state, which bought it all for museums' },
            { en: 'His doctor Gachet, who opened a museum for him' },
            { en: 'He himself, by exhibiting widely before he died' },
          ],
          answer: 0,
          why: { en: 'Jo van Gogh-Bonger sold dozens of works and so kept attention on them. Gachet knew him well, but that role was hers.' },
        },
      ],
    },
  ],
};
