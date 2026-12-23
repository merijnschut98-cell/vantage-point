// "Wereld nu", week 52 of 2026 (news of about 16 to 23 December). DRAFT for Merijn: not in the live index.
// Checked on 23 December 2026: docs/superpowers/content/reviews/world-now-2026-w52-review.md
export default {
  id: 'world.now.d20261224',
  published: '2026-12-24',
  expires: '2027-02-03',
  items: [
    {
      id: 'i8',
      module: 'world.power',
      topic: 'order',
      place: 'ua',
      conflict: 'russia-ukraine',
      title: { nl: 'Gevechtspauzes rond de feestdagen', en: 'Holiday pauses in the war' },
      text: {
        nl: 'Rusland en Oekraïne stemden deze maand in met drie gevechtspauzes van elk 48 uur, na overleg met de Verenigde Staten. De eerste zou op 23 december om 22.01 uur Nederlandse tijd ingaan en op 25 december om 22.01 uur eindigen. Daarna volgen Nieuwjaar (31 december tot 2 januari) en het Russisch-orthodoxe kerstfeest (6 tot 8 januari). In de uren ervoor vielen beide landen elkaar nog aan.',
        en: 'This month Russia and Ukraine agreed to three pauses in the fighting of 48 hours each, after talks with the United States. The first was due to start on 23 December at 22:01 Dutch time and end on 25 December at 22:01. New Year (31 December to 2 January) and Russian Orthodox Christmas (6 to 8 January) follow. In the hours before, both countries were still attacking each other.',
      },
      why: {
        nl: 'Een tijdelijke pauze is iets anders dan een staakt-het-vuren zonder einddatum of een vrede. Of hij standhoudt, zegt iets over de kans op verdere gesprekken.',
        en: 'A temporary pause differs from an open-ended ceasefire or a peace deal. Whether it holds says something about the chances of further talks.',
      },
      care: {
        nl: 'Aan het kerstdiner is dit waarschijnlijk het eerste onderwerp uit de wereld.',
        en: 'At Christmas dinner this is likely the first world topic to come up.',
      },
      background: {
        nl: 'Rusland viel Oekraïne in februari 2022 grootschalig binnen. Bij eerdere tijdelijke bestanden beschuldigden beide partijen elkaar van schendingen. Oekraïne viert Kerst sinds 2023 officieel op 25 december, Rusland op 7 januari. De data van de pauzes gelden volgens de klok van Moskou.',
        en: 'Russia launched its full-scale invasion of Ukraine in February 2022. During earlier temporary truces each side accused the other of violations. Ukraine has officially marked Christmas on 25 December since 2023, Russia on 7 January. The dates of the pauses follow Moscow time.',
      },
      unknown: {
        nl: 'Of de pauzes worden nageleefd: toen dit werd geschreven, was de eerste net begonnen. Ook niet of er gesprekken over een langer bestand volgen.',
        en: 'Whether the pauses are observed: when this was written, the first had only just begun. Nor whether talks on a longer ceasefire follow.',
      },
      views: [
        {
          who: { nl: 'Rusland, het Kremlin en Defensie', en: 'Russia, the Kremlin and Defence Ministry' },
          view: {
            nl: 'Rusland zegt in deze periodes alle aanvallen op Oekraïne te stoppen en bij een schending meteen te reageren. De aanvallen vlak ervoor golden volgens Moskou militaire doelen.',
            en: 'Russia says it halts all strikes on Ukraine in these periods and responds at once if the truce is broken. According to Moscow, the strikes just before it were aimed at military targets.',
          },
        },
        {
          who: { nl: 'Oekraïne, president Zelensky', en: 'Ukraine, President Zelensky' },
          view: {
            nl: 'Zelensky steunt de pauzes en wil daarna liever niet terug naar de oorlog. Dat Rusland vlak ervoor nog zwaar aanvalt, laat volgens hem zien dat het levens wil verwoesten.',
            en: 'Zelensky supports the pauses and would rather not return to war after them. That Russia still attacks heavily just before them shows, he says, that it wants to destroy lives.',
          },
        },
      ],
      contested: true,
      hedge: 'reported',
      running: true,
      asOf: '2026-12-23T23:00',
      expires: '2027-01-07',
      sources: [
        {
          name: 'AP, via PBS NewsHour',
          url: 'https://www.pbs.org/newshour/world/an-hourslong-russian-barrage-ahead-of-a-christmas-ceasefire-kills-17-people-in-ukraine',
          date: '2026-12-23',
          tier: 'B',
        },
        {
          name: 'NBC News',
          url: 'https://www.nbcnews.com/world/ukraine/russia-deadly-missile-barrage-ukraine-christmas-ceasefire-rcna616099',
          date: '2026-12-23',
          tier: 'B',
        },
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2645135-eerst-zien-dan-geloven-in-kyiv-overheerst-wantrouwen-rond-kerstbestand',
          date: '2026-12-23',
          tier: 'B',
        },
        {
          name: 'Al Jazeera',
          url: 'https://www.aljazeera.com/news/2026/12/14/russia-agrees-additional-holiday-pause-in-hostilities-against-ukraine',
          date: '2026-12-14',
          tier: 'B',
        },
      ],
      ask: [
        {
          q: {
            nl: 'Wat is het verschil tussen een gevechtspauze en een vredesverdrag?',
            en: 'What is the difference between a pause in fighting and a peace treaty?',
          },
          options: [
            { nl: 'Een pauze regelt de grenzen, een verdrag alleen de wapens', en: 'A pause settles borders, a treaty only the weapons' },
            { nl: 'Een pauze is tijdelijk en lost het conflict zelf niet op', en: 'A pause is temporary and leaves the conflict unsolved' },
            { nl: 'Een pauze geldt pas na goedkeuring door de Verenigde Naties', en: 'A pause only applies once the United Nations approves' },
            { nl: 'Een pauze is bindend, een verdrag is slechts een belofte', en: 'A pause is binding, a treaty is merely a promise' },
          ],
          answer: 1,
          why: {
            nl: 'Een pauze stopt het schieten voor een afgesproken tijd. Over grenzen, veiligheid en herstel is dan nog niets geregeld; dat gebeurt in een verdrag.',
            en: 'A pause stops the shooting for an agreed time. Borders, security and reconstruction are still open; a treaty settles those.',
          },
        },
      ],
    },
    {
      id: 'i4',
      module: 'world.business',
      topic: 'chains',
      place: 'us',
      title: { nl: 'Amerikaanse chipwet wacht op Trump', en: 'US chip bill waits for Trump' },
      text: {
        nl: 'Het Amerikaanse Congres nam een pakket exportregels voor chips aan: de Senaat zonder tegenstem, het Huis op 21 december met 331 tegen 0. Een onderdeel, de Match Act, moet de verkoop van chipmachines aan China beperken, ook door bedrijven van bondgenoten zoals ASML uit Veldhoven. President Trump had op 23 december niet getekend en geen veto uitgesproken. Volgens NBC heeft hij tien dagen om te beslissen. China is goed voor zo’n 20 procent van ASML’s omzet.',
        en: 'The US Congress passed a package of export rules for chips: the Senate without opposition, the House on 21 December by 331 to 0. One part, the Match Act, aims to limit sales of chipmaking machines to China, also by companies of allies such as ASML in Veldhoven. By 23 December President Trump had neither signed nor vetoed it. NBC says he has ten days to decide. China accounts for about 20 percent of ASML’s sales.',
      },
      why: {
        nl: 'Een wet van één land kan een keten in een ander land sturen, als daar onderdelen of technologie uit dat eerste land in zitten.',
        en: 'One country’s law can steer a supply chain elsewhere when the products contain parts or technology from that first country.',
      },
      care: {
        nl: 'ASML en zijn toeleveranciers zitten midden in de Nederlandse industrie waarin jij werkt.',
        en: 'ASML and its suppliers sit at the heart of the Dutch industry you work in.',
      },
      background: {
        nl: 'ASML maakt de machines die de fijne patronen op chips zetten. In die machines zit ook Amerikaanse techniek; daarop baseert de VS zijn zeggenschap. Er gelden al Nederlandse, Europese en Amerikaanse exportregels. Op 23 december verlengden de VS en China hun handelsbestand tot 10 juli 2027.',
        en: 'ASML makes the machines that print the fine patterns on chips. The machines contain American technology, which is what the US bases its say on. Dutch, European and American export rules already apply. On 23 December the US and China extended their trade truce to 10 July 2027.',
      },
      unknown: {
        nl: 'Of Trump tekent, een veto uitspreekt of niets doet, hoe de regels er precies uit komen te zien en wat bondgenoten in de overlegtijd bereiken.',
        en: 'Whether Trump signs, vetoes or does nothing, what the exact rules will look like and what allies achieve in the time set aside for talks.',
      },
      views: [
        {
          who: { nl: 'Voorstanders in het Amerikaanse Congres', en: 'Supporters in the US Congress' },
          view: {
            nl: 'Voor hen gaat het om nationale veiligheid: China mag de machines en onderdelen die bedrijven in de VS niet mogen leveren, niet via andere landen krijgen.',
            en: 'For them this is about national security: China should not get through other countries the machines and parts that US firms may not supply.',
          },
        },
        {
          who: { nl: 'President Trump, die nog twijfelt', en: 'President Trump, who is still undecided' },
          view: {
            nl: 'Trump zegt dat hij de wet nog bekijkt. Zij kan volgens hem de koersen van chipbedrijven flink laten dalen, en dat is niet goed voor een land dat chips maakt.',
            en: 'Trump says he is still looking at the bill. In his view it could push down the shares of chip companies a lot, which is not good for a country that makes chips.',
          },
        },
        {
          who: { nl: 'Nederlandse regering en Europese Commissie', en: 'Dutch government and European Commission' },
          view: {
            nl: 'Zij willen ook economische veiligheid, maar vinden deze wet onnodig: hun exportbeleid is al streng. Regels opleggen buiten je eigen grenzen past volgens hen niet tussen nauwe partners.',
            en: 'They want economic security too, but find this law unnecessary: their export policy is already strict. Imposing rules beyond your own borders, they say, does not suit close partners.',
          },
        },
        {
          who: { nl: 'China', en: 'China' },
          view: {
            nl: 'Volgens China wil Washington andere landen met sancties dwingen de Amerikaanse regels te volgen en stelt het Amerikaans recht boven internationale handelsregels. China waarschuwt voor tegenmaatregelen.',
            en: 'According to China, Washington wants to use sanctions to force other countries to follow US rules and puts US law above international trade rules. China warns of countermeasures.',
          },
        },
      ],
      contested: true,
      hedge: 'confirmed',
      running: true,
      asOf: '2026-12-23T23:00',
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
        {
          name: 'Euronews',
          url: 'https://www.euronews.com/2026/12/23/european-stocks-rise-despite-us-bid-to-extend-china-chip-curbs-to-allies',
          date: '2026-12-23',
          tier: 'B',
        },
        {
          name: 'NBC News, handelsbestand',
          url: 'https://www.nbcnews.com/business/economy/us-china-extend-trade-truce-6-months-surprise-announcement-rcna616200',
          date: '2026-12-23',
          tier: 'B',
        },
        { name: 'ABC News', url: 'https://abcnews.com/Politics/trump-noncommittal-signing-chip-export-control-bill-congress/story?id=139132170', date: '2026-12-22', tier: 'B' },
      ],
      ask: [
        {
          q: {
            nl: 'Hoe kan de VS invloed hebben op wat een Nederlands bedrijf aan China verkoopt?',
            en: 'How can the US influence what a Dutch company sells to China?',
          },
          options: [
            { nl: 'De VS is de grootste aandeelhouder en beslist mee', en: 'The US is the largest shareholder and has a vote' },
            { nl: 'In het product zit techniek die uit de VS komt', en: 'The product contains technology that comes from the US' },
            { nl: 'ASML heeft zijn hoofdkantoor naar de VS verplaatst', en: 'ASML has moved its head office to the US' },
            { nl: 'De Wereldhandelsorganisatie heeft de VS dat gegund', en: 'The World Trade Organization granted the US that' },
          ],
          answer: 1,
          why: {
            nl: 'Via Amerikaanse techniek in het product legt de VS regels op buiten zijn grenzen. Dat heet extraterritoriale exportcontrole, en juist daartegen maakt de Europese Commissie bezwaar.',
            en: 'Through US technology in the product the US applies rules beyond its borders. This is called extraterritorial export control, and it is exactly what the European Commission objects to.',
          },
        },
      ],
    },
    {
      id: 'i11',
      module: 'world.earth',
      topic: 'resources',
      place: 'ir',
      conflict: 'iran-war',
      title: { nl: 'VN praat over kunstmest door Hormuz', en: 'UN talks on fertiliser through Hormuz' },
      text: {
        nl: 'Op 22 december overlegde de VN in Teheran met Iran over een plan om schepen met kunstmest veilig door de Straat van Hormuz te laten varen, om te beginnen vijf per dag. VN-topman Jorge Moreira da Silva spreekt van duidelijke vooruitgang. Een akkoord is er niet: Iran en de Verenigde Staten moeten allebei instemmen. Intussen liep het geweld tussen die twee landen in en rond de Golf juist op.',
        en: 'On 22 December the UN met Iran in Tehran about a plan to let ships with fertiliser pass safely through the Strait of Hormuz, starting with five a day. UN official Jorge Moreira da Silva speaks of clear progress. There is no agreement: Iran and the United States both have to consent. Meanwhile violence between those two countries in and around the Gulf was rising.',
      },
      why: {
        nl: 'Boeren zaaien in vaste weken. Komt kunstmest te laat, dan valt de oogst maanden later lager uit en wordt voedsel duurder, ook in landen ver van de Golf.',
        en: 'Farmers sow in fixed weeks. If fertiliser comes too late, the harvest months later is smaller and food gets dearer, also in countries far from the Gulf.',
      },
      care: {
        nl: 'Eén smalle doorgang die een hele keten raakt: een voorbeeld dat je bij elke klant kunt gebruiken.',
        en: 'One narrow passage that affects a whole chain: an example you can use with any client.',
      },
      background: {
        nl: 'Door de Straat van Hormuz ging voor de oorlog ongeveer een derde van de wereldhandel in ureum, een veelgebruikte kunstmest. Op 28 februari vielen de Verenigde Staten en Israël Iran aan. Iran sloot de zeestraat en de Verenigde Staten blokkeren Iraanse havens. De VN vreest vooral tekorten in Azië en Afrika.',
        en: 'Before the war about a third of world trade in urea, a widely used fertiliser, went through the Strait of Hormuz. On 28 February the United States and Israel attacked Iran. Iran closed the strait and the United States is blockading Iranian ports. The UN mainly fears shortages in Asia and Africa.',
      },
      unknown: {
        nl: 'Of Iran en de Verenigde Staten instemmen, en wanneer. Een Amerikaanse reactie op het overleg van 22 december vonden wij niet.',
        en: 'Whether Iran and the United States will consent, and when. We found no American response to the talks of 22 December.',
      },
      views: [
        {
          who: { nl: 'Iran, regering (november)', en: 'Iran, government (November)' },
          view: {
            nl: 'Iran wil de zeestraat openen als aan zijn voorwaarden is voldaan, zoals het einde van de sancties en van de zeeblokkade. De oplossing is volgens Teheran diplomatie met respect, geen geweld.',
            en: 'Iran says it will open the strait once its conditions are met, such as an end to the sanctions and the naval blockade. The solution, Tehran says, is diplomacy with respect, not force.',
          },
        },
        {
          who: { nl: 'Verenigde Staten, regering (november)', en: 'United States, government (November)' },
          view: {
            nl: 'De Verenigde Staten zeggen open te staan voor diplomatie. De economische druk op Iran werkt volgens Washington zo sterk dat grote gevechtsacties nu niet nodig zijn.',
            en: 'The United States says it is open to diplomacy. According to Washington, economic pressure on Iran works so strongly that major combat operations are not needed now.',
          },
        },
        {
          who: { nl: 'De VN, Moreira da Silva', en: 'The UN, Moreira da Silva' },
          view: {
            nl: 'Volgens Moreira da Silva kan het zaaiseizoen niet wachten op een vredesakkoord. Hij wil dat de kunstmest alvast doorgaat terwijl de landen verder praten.',
            en: 'Moreira da Silva says sowing cannot be put off until there is a peace deal. He wants the fertiliser let through while the countries go on talking.',
          },
        },
      ],
      contested: true,
      hedge: 'reported',
      running: true,
      asOf: '2026-12-23T23:00',
      expires: '2027-01-13',
      sources: [
        {
          name: 'Euronews',
          url: 'https://www.euronews.com/2026/12/23/us-warns-hostilities-with-iran-may-escalate-rapidly-as-iranian-attacks-and-hormuz-clashes-',
          date: '2026-12-23',
          tier: 'B',
        },
        {
          name: 'Euronews, gesprek met Moreira da Silva',
          url: 'https://www.euronews.com/2026/12/09/hormuz-disruption-could-push-45-million-into-hunger-unops-chief-tells-euronews',
          date: '2026-12-09',
          tier: 'B',
        },
        {
          name: 'Al Jazeera, standpunten van Iran en de VS',
          url: 'https://www.aljazeera.com/news/2026/11/11/iran-denies-talks-with-us-says-hormuz-will-stay-shut-until-demands-are-met',
          date: '2026-11-11',
          tier: 'B',
        },
        {
          name: 'Al Jazeera, het VN-plan',
          url: 'https://www.aljazeera.com/news/2026/10/14/un-official-warns-of-looming-food-crisis-as-hormuz-fertiliser-plan-stalls',
          date: '2026-10-14',
          tier: 'B',
        },
      ],
      ask: [
        {
          first: true,
          q: {
            nl: 'Waarom kan een afgesloten zeestraat maanden later een oogst ver weg raken?',
            en: 'Why can a closed sea strait affect a harvest far away months later?',
          },
          options: [
            { nl: 'Boeren krijgen hun kunstmest pas na het zaaien', en: 'Farmers get their fertiliser only after sowing' },
            { nl: 'Graan uit de Golf bereikt de wereldmarkt niet', en: 'Grain from the Gulf does not reach the world market' },
            { nl: 'Landbouwmachines komen vooral uit de Golfstaten', en: 'Farm machines mostly come from the Gulf states' },
            { nl: 'Seizoenarbeiders kunnen dan niet per schip reizen', en: 'Seasonal workers can then not travel by ship' },
          ],
          answer: 0,
          why: {
            nl: 'Uit de Golf komt veel kunstmest, en gewassen hebben die in een vaste periode nodig. Komt hij te laat, dan valt de opbrengst lager uit.',
            en: 'Much fertiliser comes from the Gulf, and crops need it in a fixed period. If it arrives too late, yields are lower.',
          },
        },
      ],
    },
    {
      id: 'i1',
      module: 'world.money',
      topic: 'debt',
      place: 'eu',
      title: { nl: 'De ECB verhoogt de rente', en: 'The ECB raises interest rates' },
      text: {
        nl: 'Op 17 december verhoogde de Europese Centrale Bank (ECB) haar rentes met 0,25 procentpunt. De rente die banken krijgen op geld dat zij bij de ECB stallen, is sinds 23 december 2,75 procent. Het is de derde verhoging dit jaar. De ECB wijst op de dure energie: de inflatie in de eurozone was in november 3,7 procent, boven het doel van 2 procent.',
        en: 'On 17 December the European Central Bank (ECB) raised its interest rates by 0.25 percentage points. The rate banks get on money they park at the ECB has been 2.75 percent since 23 December. It is the third rise this year. The ECB points to expensive energy: euro area inflation was 3.7 percent in November, above its 2 percent target.',
      },
      why: {
        nl: 'De ECB-rente werkt door in wat lenen kost, voor huizenkopers en bedrijven. Investeringen op krediet worden duurder, en spaarrentes volgen vaak trager.',
        en: 'The ECB rate feeds into the cost of borrowing for home buyers and firms. Investments paid with credit get dearer, and savings rates often follow more slowly.',
      },
      care: {
        nl: 'Bij een klant kan een investering nu op de rente stuklopen, en aan tafel gaat het over sparen en de hypotheek.',
        en: 'A client’s investment may now stall on the interest rate, and at the table people talk about savings and mortgages.',
      },
      background: {
        nl: 'De ECB stuurt de inflatie vooral met de rente. Duurder lenen remt uitgaven en investeringen, waardoor prijzen minder hard stijgen. Dit voorjaar stegen de energieprijzen sterk door de oorlog met Iran en de blokkade van de Straat van Hormuz.',
        en: 'The ECB steers inflation mainly with interest rates. Dearer borrowing slows spending and investment, so prices rise less quickly. This spring energy prices jumped because of the war with Iran and the blockade of the Strait of Hormuz.',
      },
      unknown: {
        nl: 'Of er nog een verhoging komt. De ECB zegt per vergadering te beslissen en niets vooraf vast te leggen.',
        en: 'Whether another rise will follow. The ECB says it decides meeting by meeting and commits to nothing in advance.',
      },
      contested: false,
      hedge: 'confirmed',
      asOf: '2026-12-23',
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
          q: {
            nl: 'Waarom verhoogt een centrale bank de rente als de prijzen hard stijgen?',
            en: 'Why does a central bank raise interest rates when prices are rising fast?',
          },
          options: [
            { nl: 'Banken kunnen dan meer geld uitlenen aan bedrijven', en: 'Banks can then lend more money out to companies' },
            { nl: 'De overheid betaalt dan minder rente op haar schuld', en: 'The government then pays less interest on its debt' },
            { nl: 'Lenen wordt duurder, dus er wordt minder uitgegeven', en: 'Borrowing gets dearer, so people spend less money' },
            { nl: 'Energie wordt dan meteen goedkoper voor huishoudens', en: 'Energy then gets cheaper for households at once' },
          ],
          answer: 2,
          why: {
            nl: 'Duurder lenen remt de vraag, en daarmee de druk op prijzen. De energieprijs zelf verandert er niet direct door; de ECB wil vooral dat die niet in alle andere prijzen doorwerkt.',
            en: 'Dearer borrowing slows demand and so the pressure on prices. It does not change the energy price directly; the ECB mainly wants to stop it spreading into all other prices.',
          },
          first: true,
        },
      ],
    },
    {
      id: 'i2',
      module: 'world.money',
      topic: 'growth',
      place: 'nl',
      title: { nl: 'Meer groei, ook meer werklozen', en: 'More growth, also more unemployed' },
      text: {
        nl: 'De Nederlandsche Bank (DNB) verwacht sinds 18 december dat de economie in 2026 met 1,8 procent groeit, een procentpunt meer dan in juni. Vooral de export profiteert, mede door wereldwijde investeringen in AI. Een dag eerder meldde het CBS dat de werkloosheid in november steeg van 4,0 naar 4,2 procent: 425 duizend mensen.',
        en: 'Since 18 December the Dutch central bank (DNB) expects the economy to grow 1.8 percent in 2026, a full point more than it forecast in June. Exports benefit most, partly thanks to worldwide investment in AI. A day earlier Statistics Netherlands reported that unemployment rose from 4.0 to 4.2 percent in November: 425,000 people.',
      },
      why: {
        nl: 'Groei en werkloosheid bewegen niet altijd tegelijk. Voor bedrijven bepaalt de combinatie hoeveel orders er zijn en hoe moeilijk personeel te vinden is.',
        en: 'Growth and unemployment do not move in step. For firms the combination decides how many orders there are and how hard it is to find staff.',
      },
      care: {
        nl: 'Het raakt de orderboeken en de vacatures van de fabrieken waar je komt.',
        en: 'It touches the order books and vacancies of the plants you visit.',
      },
      background: {
        nl: 'Het bbp is de waarde van alles wat een land in een jaar maakt. De werkloosheid telt mensen zonder werk die wel zoeken en kunnen beginnen. DNB verwacht daarnaast dat de inflatie in 2027 oploopt naar 2,9 procent.',
        en: 'GDP is the value of everything a country produces in a year. Unemployment counts people without work who are looking and can start. DNB also expects inflation to rise to 2.9 percent in 2027.',
      },
      unknown: {
        nl: 'Of de raming uitkomt. DNB waarschuwt zelf dat de meewind van de AI-investeringen ook kan draaien.',
        en: 'Whether the forecast comes true. DNB itself warns that the tailwind from AI investment can turn.',
      },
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
        {
          name: 'CBS',
          url: 'https://www.cbs.nl/nl-nl/nieuws/2026/51/werkloosheid-stijgt-in-november-naar-4-2-procent',
          date: '2026-12-17',
          tier: 'A',
        },
        {
          name: 'accountant.nl',
          url: 'https://www.accountant.nl/nieuws/2026/12/dnb-nederlandse-economie-groeit-sterker-dankzij-export-hoge-energieprijzen-blijven-knellen/',
          date: '2026-12-18',
          tier: 'B',
        },
        {
          name: 'Reformatorisch Dagblad',
          url: 'https://www.rd.nl/a/werkloosheid-in-nederland-stijgt-naar-4-2-procent',
          date: '2026-12-17',
          tier: 'B',
        },
      ],
      ask: [
        {
          q: {
            nl: 'Wanneer telt iemand in de officiële cijfers mee als werkloos?',
            en: 'When does someone count as unemployed in the official figures?',
          },
          options: [
            { nl: 'Als hij geen werk heeft, zoekt en kan beginnen', en: 'When they have no job, are looking and can start' },
            { nl: 'Als hij een uitkering krijgt van het UWV of de gemeente', en: 'When they receive a benefit from the state or the city' },
            { nl: 'Als hij minder uren werkt dan hij eigenlijk zou willen', en: 'When they work fewer hours than they would like to' },
            { nl: 'Als hij geen betaald werk heeft, ook zonder te zoeken', en: 'When they have no paid job, even if not looking' },
          ],
          answer: 0,
          why: {
            nl: 'Zoeken en kunnen beginnen horen erbij. Het aantal WW-uitkeringen is een ander cijfer: eind november ruim 201 duizend, tegen 425 duizend werklozen.',
            en: 'Looking and being able to start are part of it. The number of unemployment benefits is a different figure: just over 201,000 at the end of November, against 425,000 unemployed.',
          },
        },
      ],
    },
    {
      id: 'i7',
      module: 'world.power',
      topic: 'systems',
      place: 'fr',
      title: { nl: 'Frankrijk stemt een week eerder', en: 'France votes a week earlier' },
      text: {
        nl: 'Het Élysée maakte op 23 december bekend dat de Franse presidentsverkiezingen een week naar voren gaan: de eerste ronde is op 11 april 2027, de tweede op 25 april. Eerst was dat 18 april en 2 mei. Zo valt de beslissende ronde niet meer op de dag na 1 mei. President Macron mag na twee termijnen niet opnieuw meedoen.',
        en: 'On 23 December the Élysée Palace announced that the French presidential election moves a week forward: first round on 11 April 2027, second on 25 April. The dates were 18 April and 2 May. The deciding round no longer falls on the day after 1 May. After two terms President Macron cannot run again.',
      },
      why: {
        nl: 'Frankrijk is een van de grootste landen van de EU en de president heeft veel macht. De uitslag werkt door in wat Europa samen besluit.',
        en: 'France is one of the EU’s largest countries and its president holds much power. The result shapes what Europe decides together.',
      },
      care: {
        nl: 'Het komt het hele voorjaar in het nieuws; dit is het moment om te weten hoe het systeem werkt.',
        en: 'It will fill the news all spring; this is the moment to know how the system works.',
      },
      background: {
        nl: 'Haalt niemand in de eerste ronde meer dan de helft van de stemmen, dan gaan de twee besten door naar een tweede ronde. Een kandidaat heeft 500 handtekeningen van gekozen bestuurders nodig. 1 mei is de Dag van de Arbeid, vaak met grote demonstraties.',
        en: 'If nobody wins more than half the votes in the first round, the top two go to a second round. A candidate needs 500 signatures from elected officials. 1 May is Labour Day, often with large demonstrations.',
      },
      unknown: {
        nl: 'Wie er uiteindelijk meedoet en wie de tweede ronde haalt. Ook kan de vervroeging de opkomst raken, omdat er dan schoolvakanties zijn.',
        en: 'Who will finally stand and who will reach the second round. The change may also affect turnout, since it falls in school holidays.',
      },
      views: [
        {
          who: { nl: 'Voorstanders, zoals Retailleau (Les Républicains)', en: 'Supporters, such as Retailleau (Les Républicains)' },
          view: {
            nl: 'Zij vinden een tweede ronde op de dag na 1 mei onverstandig: er kan onrust komen, en overzeese gebieden zouden op 1 mei zelf moeten stemmen. Voor hen geldt: beter laat dan nooit.',
            en: 'They find a second round on the day after 1 May unwise: there could be unrest, and overseas territories would have to vote on 1 May itself. For them: better late than never.',
          },
        },
        {
          who: { nl: 'Tegenstander Mélenchon (La France insoumise)', en: 'Opponent Mélenchon (La France insoumise)' },
          view: {
            nl: 'Mélenchon wijst erop dat de data vaststonden en campagnes daarop zalen hebben geboekt. Hij vraagt wie de kosten betaalt nu die bijeenkomsten niet doorgaan.',
            en: 'Mélenchon points out that the dates were set and campaigns booked venues for them. He asks who pays the costs now that those meetings are off.',
          },
        },
        {
          who: { nl: 'Critici van het late besluit, links en rechts', en: 'Critics of the late decision, left and right' },
          view: {
            nl: 'Zij vinden dat de regering dit eerder had moeten zien. Volgens de Socialistische Partij improviseert het Élysée; het Rassemblement National zegt dat Macron eerder naar de partijen had moeten luisteren.',
            en: 'They say the government should have seen this earlier. The Socialist Party says the Élysée is improvising; the Rassemblement National says Macron should have listened to the parties sooner.',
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
          q: { nl: 'Hoe kiest Frankrijk zijn president?', en: 'How does France choose its president?' },
          options: [
            { nl: 'Rechtstreeks, zo nodig met een tweede ronde', en: 'By direct vote, with a second round if needed' },
            { nl: 'Via het parlement, na de parlementsverkiezingen', en: 'Through parliament, after the general election' },
            { nl: 'Via kiesmannen die per regio worden gekozen', en: 'Through electors who are chosen region by region' },
            { nl: 'In één ronde, waarin de meeste stemmen winnen', en: 'In a single round where the most votes wins' },
          ],
          answer: 0,
          why: {
            nl: 'De kiezers stemmen zelf op een persoon, en zonder absolute meerderheid volgt twee weken later een ronde tussen de twee besten. Kiesmannen horen bij de Verenigde Staten.',
            en: 'Voters choose a person directly, and without an absolute majority a round between the top two follows two weeks later. Electors belong to the United States.',
          },
        },
      ],
    },
    {
      id: 'i5',
      module: 'world.how',
      topic: 'chips',
      place: 'nl',
      title: { nl: 'Cadeaubonnen na hack nog onbruikbaar', en: 'Gift cards still unusable after hack' },
      text: {
        nl: 'Op 2 december haalde Intersolve uit Woudenberg zijn platform offline na een cyberaanval. Ruim 80 procent van de Nederlandse cadeaukaarten draait daarop, zoals die van Bol, HEMA en VVV. Een deel van de andere diensten is weer gestart, maar veel stadspassen werkten op 22 december nog niet. Het bedrijf verwacht dat bestaande cadeaukaarten hoogstwaarschijnlijk pas na de jaarwisseling weer bruikbaar zijn. Het zegt dat de saldo’s veilig zijn. Wel zijn er gegevens buitgemaakt, ook persoonsgegevens.',
        en: 'On 2 December Intersolve of Woudenberg took its platform offline after a cyber attack. More than 80 percent of Dutch gift cards run on it, such as those of Bol, HEMA and VVV. Some of its other services have restarted, but many city passes still did not work on 22 December. The company expects that existing gift cards will most likely be usable only after New Year. It says balances are safe. Data were taken, though, including personal data.',
      },
      why: {
        nl: 'Als veel organisaties op één leverancier leunen, legt één storing ze allemaal tegelijk stil. Dat geldt voor cadeaukaarten en net zo goed voor fabriekssoftware.',
        en: 'When many organisations lean on one supplier, one outage stops them all at once. That holds for gift cards and just as much for factory software.',
      },
      care: {
        nl: 'Iemand aan het kerstdiner heeft zo’n bon gekregen, en bij een klant is dit een goed voorbeeld van een kwetsbare schakel.',
        en: 'Someone at Christmas dinner got such a card, and with a client it is a good example of a weak link.',
      },
      background: {
        nl: 'Een cadeaukaart bewaart zelf meestal geen geld: bij het betalen vraagt de kassa het saldo op bij een centraal systeem. Ligt dat systeem eruit, dan kan niemand de kaart gebruiken, ook al staat het tegoed er nog.',
        en: 'A gift card usually holds no money itself: at payment the till asks a central system for the balance. If that system is down nobody can use the card, even though the balance is still there.',
      },
      unknown: {
        nl: 'Op welke dag de kaarten weer werken, van hoeveel mensen gegevens zijn gelekt en wie erachter zit.',
        en: 'On which day the cards will work again, how many people’s data leaked and who is behind it.',
      },
      contested: false,
      hedge: 'reported',
      running: true,
      asOf: '2026-12-23T23:00',
      expires: '2027-01-07',
      sources: [
        { name: 'Intersolve, verklaring', url: 'https://www.intersolve.nl/', date: '2026-12-03', tier: 'party' },
        {
          name: 'NOS',
          url: 'https://nos.nl/artikel/2642275-hele-sinterklaasweekend-geen-cadeaukaarten-in-te-wisselen-of-te-kopen-door-hack',
          date: '2026-12-04',
          tier: 'B',
        },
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
        { name: 'Intersolve, statuspagina', url: 'https://status.intersolve.com/', date: '2026-12-21', tier: 'party' },
        { name: 'Security.NL', url: 'https://www.security.nl/posting/964643/Gehackt+cadeaukaartplatform+waarschuwt+klanten+van+wie+gegevens+zijn+gelekt', date: '2026-12-06', tier: 'B' },
      ],
      ask: [
        {
          q: {
            nl: 'Waarom werkt een volle cadeaukaart niet meer als het systeem erachter uit staat?',
            en: 'Why does a full gift card stop working when the system behind it is down?',
          },
          options: [
            { nl: 'Het geld staat op de chip, en die moet eerst worden vernieuwd', en: 'The money is on the chip, which has to be renewed first' },
            { nl: 'De winkel krijgt het geld pas als de bon is verlopen', en: 'The shop only gets the money once the card has expired' },
            { nl: 'Het saldo staat centraal, en de kassa kan het niet opvragen', en: 'The balance is held centrally and the till cannot read it' },
            { nl: 'De uitgever moet na een hack alle tegoeden laten vervallen', en: 'After a hack the issuer has to cancel all balances' },
          ],
          answer: 2,
          why: {
            nl: 'De kaart is vooral een nummer dat naar een saldo verwijst. Zonder verbinding met het centrale systeem kan de kassa niet controleren wat erop staat.',
            en: 'The card is mainly a number pointing to a balance. Without a link to the central system the till cannot check what is on it.',
          },
          first: true,
        },
      ],
    },
    {
      id: 'i9',
      module: 'world.earth',
      topic: 'climate',
      place: 'be',
      title: { nl: 'België: warmste jaar sinds 1833', en: 'Belgium: warmest year since 1833' },
      text: {
        nl: 'Het Belgische weerinstituut KMI verwacht dat 2026 in Ukkel het warmste jaar wordt sinds de metingen daar in 1833 begonnen: gemiddeld 12,4 graden, tegen 12,2 in 2020 en 2022. De laatste twee weken van december zijn daarin nog een voorspelling. In Nederland was de zomer de warmste sinds 1901, met 19,3 graden in De Bilt. Een jaarcijfer van het KNMI was er op 23 december nog niet.',
        en: 'Belgium’s weather institute KMI expects 2026 to be the warmest year in Uccle since measurements there began in 1833: 12.4 degrees on average, against 12.2 in 2020 and 2022. The last two weeks of December in that figure are still a forecast. In the Netherlands the summer was the warmest since 1901, at 19.3 degrees in De Bilt. The Dutch institute KNMI had no figure for the year yet on 23 December.',
      },
      why: {
        nl: 'Eén warm jaar zegt weinig, een reeks wel. In de Nederlandse top tien van warmste jaren staan volgens Weeronline alleen jaren uit deze eeuw.',
        en: 'One warm year says little, a series says more. According to Weeronline the ten warmest Dutch years are all from this century.',
      },
      care: {
        nl: 'Iedereen heeft de zomer meegemaakt; met deze cijfers praat je erover zonder te gokken.',
        en: 'Everyone lived through the summer; with these figures you can talk about it without guessing.',
      },
      background: {
        nl: 'Weer is wat er vandaag gebeurt, klimaat het gemiddelde over tientallen jaren. Daarom vergelijkt men met een normaal: voor de zomer in De Bilt is dat 17,5 graden. VRT NWS meldt op basis van het KMI dat Europa twee keer zo snel opwarmt als de rest van de wereld.',
        en: 'Weather is what happens today, climate the average over decades. That is why figures are compared with a normal: 17.5 degrees for the summer in De Bilt. VRT NWS, drawing on KMI, reports that Europe is warming twice as fast as the rest of the world.',
      },
      unknown: { nl: 'De definitieve jaarcijfers, en waar 2026 wereldwijd eindigt.', en: 'The final annual figures, and where 2026 ends up worldwide.' },
      contested: false,
      hedge: 'estimate',
      asOf: '2026-12-23',
      expires: '2027-01-08',
      sources: [
        {
          name: 'KMI, voorlopig jaaroverzicht 2026',
          url: 'https://www.meteo.be/nl/info/nieuwsoverzicht/voorlopig-jaaroverzicht-2026',
          date: '2026-12-18',
          tier: 'A',
        },
        {
          name: 'VRT NWS',
          url: 'https://www.vrt.be/vrtnws/nl/2026/12/18/2026-wordt-warmste-jaar-ooit-gemeten-in-belgie/',
          date: '2026-12-18',
          tier: 'B',
        },
        {
          name: 'KNMI, zomer 2026',
          url: 'https://www.knmi.nl/nederland-nu/klimatologie/maand-en-seizoensoverzichten/2026/zomer',
          date: '2026-09-01',
          tier: 'A',
        },
        { name: 'Weeronline', url: 'https://www.weeronline.nl/nieuws/weeroverzichten-2026-temperatuur', date: '2026-12-19', tier: 'B' },
      ],
      ask: [
        {
          q: {
            nl: 'Wanneer zegt een temperatuurcijfer iets over het klimaat en niet alleen over het weer?',
            en: 'When does a temperature figure say something about climate, not just weather?',
          },
          options: [
            { nl: 'Als het op één dag ergens heel uitzonderlijk warm was', en: 'When one day somewhere was truly exceptionally hot' },
            { nl: 'Als een hele zomer warmer was dan de zomer ervoor', en: 'When a whole summer was warmer than the one before' },
            { nl: 'Als je het gemiddelde over tientallen jaren vergelijkt', en: 'When you compare averages taken over several decades' },
            { nl: 'Als er ergens een record van honderd jaar oud sneuvelt', en: 'When a record that stood for a hundred years is broken' },
          ],
          answer: 2,
          why: {
            nl: 'Eén dag of één zomer kan toeval zijn. Een gemiddelde over tientallen jaren haalt die schommelingen eruit en laat de richting zien.',
            en: 'One day or one summer can be chance. An average over decades removes those swings and shows the direction.',
          },
        },
      ],
    },
    {
      id: 'i6',
      module: 'world.how',
      topic: 'fire',
      place: 'us',
      title: { nl: 'Hele raket voor het eerst opgevangen', en: 'Whole rocket caught for first time' },
      text: {
        nl: 'SpaceX ving op 21 december de onderste trap van een Starship-raket op met de armen van de lanceertoren in Texas. Op 22 december, na 14 rondjes om de aarde, lukte dat ook met de bovenste trap. Het is voor het eerst dat beide delen van één vlucht zo zijn teruggehaald. Volgens topman Elon Musk worden ze opnieuw gebruikt.',
        en: 'On 21 December SpaceX caught the lower stage of a Starship rocket with the arms of its launch tower in Texas. On 22 December, after 14 orbits, it did the same with the upper stage. It is the first time both parts of one flight were recovered this way. Chief executive Elon Musk says they will fly again.',
      },
      why: {
        nl: 'Een raketdeel dat je opnieuw gebruikt, hoef je niet opnieuw te bouwen. Dat kan vluchten goedkoper maken, als het opknappen weinig werk kost.',
        en: 'A rocket part you use again does not need to be built again. That can make flights cheaper, if refurbishing it takes little work.',
      },
      care: {
        nl: 'Techniek die tot de verbeelding spreekt, en een mooi voorbeeld van herstelwerk dat bepaalt of iets rendeert.',
        en: 'Engineering people can picture, and a neat example of how turnaround work decides whether something pays off.',
      },
      background: {
        nl: 'Een raket bestaat uit trappen. De onderste geeft de eerste, zware duw; de bovenste brengt de lading in een baan. Meestal gaat de bovenste trap verloren. Bij SpaceX’ Falcon 9 keert alleen de onderste terug.',
        en: 'A rocket is built in stages. The lower one gives the first heavy push; the upper one puts the cargo into orbit. Usually the upper stage is lost. On SpaceX’s Falcon 9 only the lower one comes back.',
      },
      unknown: {
        nl: 'Wanneer deze twee delen weer vliegen en hoeveel werk daarvoor nodig is.',
        en: 'When these two parts will fly again and how much work that will take.',
      },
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
          q: { nl: 'Waarom is een raket die je helemaal terughaalt interessant?', en: 'Why is a rocket you can fully recover interesting?' },
          options: [
            { nl: 'Je kunt er dan meer vracht per vlucht mee vervoeren', en: 'It can then carry more cargo on each flight' },
            { nl: 'Je hebt dan minder brandstof per vlucht nodig', en: 'You then need less fuel for each flight' },
            { nl: 'Je hoeft dan geen lanceertoren meer te gebruiken', en: 'You then no longer need a launch tower' },
            { nl: 'Je hoeft niet elke vlucht een nieuwe te bouwen', en: 'You do not have to build a new one per flight' },
          ],
          answer: 3,
          why: {
            nl: 'De winst zit in hergebruik. Terugkomen kost juist extra brandstof en gewicht; dat loont alleen als het deel weer snel en goedkoop kan vliegen.',
            en: 'The gain is in reuse. Coming back actually costs extra fuel and weight; it only pays if the part can fly again quickly and cheaply.',
          },
        },
      ],
    },
    {
      id: 'i10',
      place: 'fr',
      title: { nl: 'Foto van Van Goghs begrafenisdag', en: 'Photo from Van Gogh’s funeral day' },
      text: {
        nl: 'In de universiteitsbibliotheek van Bazel is een groepsfoto gevonden van negen mensen in Auvers-sur-Oise, volgens het opschrift gemaakt op 30 juli 1890, de dag waarop Vincent van Gogh daar werd begraven. Onderzoeker Teio Meedendorp van het Van Gogh Museum herkende de meesten: kunstenaars, vooral Amerikanen. Zij waren zeer waarschijnlijk bij de uitvaart. Opvallend: het gezelschap oogt vrolijk.',
        en: 'A group photo of nine people in Auvers-sur-Oise has turned up in the University of Basel library. A note on it dates it to 30 July 1890, the day Vincent van Gogh was buried there. Van Gogh Museum researcher Teio Meedendorp recognised most of them: artists, mainly Americans. They very probably attended the funeral. Strikingly, the group looks cheerful.',
      },
      why: {
        nl: 'Een bekend verhaal kan veranderen door één bron die lang ongezien in een archief lag. Volgens de onderzoeker stond Van Gogh minder alleen dan gedacht.',
        en: 'A well-known story can change through one source that lay unnoticed in an archive. According to the researcher Van Gogh was less alone than thought.',
      },
      care: {
        nl: 'Een verrassend verhaal over een Nederlander dat iedereen kent, goed voor aan tafel.',
        en: 'A surprising story about a Dutchman everyone knows, good for the dinner table.',
      },
      background: {
        nl: 'Van Gogh woonde de laatste twee maanden van zijn leven in Auvers, een dorp bij Parijs waar veel schilders verbleven, ook Amerikanen. Hij overleed in juli 1890, 37 jaar oud. Betrekkelijk kort daarna werd hij wereldberoemd, mede door zijn schoonzus Jo van Gogh-Bonger.',
        en: 'Van Gogh spent the last two months of his life in Auvers, a village near Paris where many painters stayed, including Americans. He died in July 1890, aged 37. He became world famous relatively soon after, thanks partly to his sister-in-law Jo van Gogh-Bonger.',
      },
      unknown: {
        nl: 'Wie de man is die op de foto ‘de Hollander’ wordt genoemd, en nog enkele andere namen.',
        en: 'Who the man called “the Dutchman” on the photo is, and a few other names.',
      },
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
          q: {
            nl: 'Wie zorgde er na Van Goghs dood vooral voor dat zijn werk bekend werd?',
            en: 'Who did much to make Van Gogh’s work known after his death?',
          },
          options: [
            { nl: 'Zijn schoonzus Jo, die veel werken verkocht', en: 'His sister-in-law Jo, who sold many works' },
            { nl: 'De Franse staat, die alles voor musea kocht', en: 'The French state, which bought it all for museums' },
            { nl: 'Zijn arts Gachet, die een museum voor hem opende', en: 'His doctor Gachet, who opened a museum for him' },
            { nl: 'Hijzelf, door vlak voor zijn dood veel te exposeren', en: 'He himself, by exhibiting widely before he died' },
          ],
          answer: 0,
          why: {
            nl: 'Jo van Gogh-Bonger verkocht tientallen werken en hield zo de aandacht vast. Gachet kende hem goed, maar die rol had zij.',
            en: 'Jo van Gogh-Bonger sold dozens of works and so kept attention on them. Gachet knew him well, but that role was hers.',
          },
        },
      ],
    },
  ],
};
