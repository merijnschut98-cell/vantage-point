// Wereld nu, week 52 van 2026 (nieuws van ongeveer 16 tot 23 december). CONCEPT: niet gepubliceerd.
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
      title: { nl: 'De ECB verhoogt de rente' },
      text: {
        nl: 'Op 17 december verhoogde de Europese Centrale Bank (ECB) haar rentes met 0,25 procentpunt. De rente die banken krijgen op geld dat zij bij de ECB stallen, gaat op 23 december naar 2,75 procent. Het is de derde verhoging dit jaar. De ECB wijst op de dure energie: de inflatie in de eurozone was in november 3,7 procent, boven het doel van 2 procent.',
      },
      why: {
        nl: 'De ECB-rente werkt door in wat lenen kost, voor huizenkopers en bedrijven. Investeringen op krediet worden duurder, en spaarrentes volgen vaak trager.',
      },
      care: { nl: 'Bij een klant kan een investering nu op de rente stuklopen, en aan tafel gaat het over sparen en de hypotheek.' },
      background: {
        nl: 'De ECB stuurt de inflatie vooral met de rente. Duurder lenen remt uitgaven en investeringen, waardoor prijzen minder hard stijgen. Dit voorjaar stegen de energieprijzen sterk door de oorlog in het Midden-Oosten en de blokkade van de Straat van Hormuz.',
      },
      unknown: { nl: 'Of er nog een verhoging komt. De ECB zegt per vergadering te beslissen en niets vooraf vast te leggen.' },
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
          q: { nl: 'Waarom verhoogt een centrale bank de rente als de prijzen hard stijgen?' },
          options: [
            { nl: 'Banken kunnen dan meer geld uitlenen aan bedrijven' },
            { nl: 'De overheid betaalt dan minder rente op haar schuld' },
            { nl: 'Lenen wordt duurder, dus er wordt minder uitgegeven' },
            { nl: 'Energie wordt dan meteen goedkoper voor huishoudens' },
          ],
          answer: 2,
          why: {
            nl: 'Duurder lenen remt de vraag, en daarmee de druk op prijzen. De energieprijs zelf verandert er niet direct door; de ECB wil vooral dat die niet in alle andere prijzen doorwerkt.',
          },
        },
      ],
    },
    {
      id: 'i2',
      module: 'world.money',
      topic: 'growth',
      title: { nl: 'Meer groei, ook meer werklozen' },
      text: {
        nl: 'De Nederlandsche Bank (DNB) verwacht sinds 18 december voor 2026 een economische groei van 1,8 procent, een procentpunt meer dan in juni. Vooral de export profiteert, mede door wereldwijde investeringen in AI. Een dag eerder meldde het CBS dat de werkloosheid in november steeg van 4,0 naar 4,2 procent: 425 duizend mensen.',
      },
      why: {
        nl: 'Groei en werkloosheid bewegen niet altijd tegelijk. Voor bedrijven bepaalt de combinatie hoeveel orders er zijn en hoe moeilijk personeel te vinden is.',
      },
      care: { nl: 'Het raakt de orderboeken en de vacatures van de fabrieken waar je komt.' },
      background: {
        nl: 'Het bbp is de waarde van alles wat een land in een jaar maakt. De werkloosheid telt mensen zonder werk die wel zoeken en kunnen beginnen. DNB verwacht daarnaast dat de inflatie in 2027 oploopt naar 2,9 procent.',
      },
      unknown: { nl: 'Of de raming uitkomt. DNB waarschuwt zelf dat de meewind van de AI-investeringen ook kan draaien.' },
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
          q: { nl: 'Wanneer telt iemand in de officiële cijfers mee als werkloos?' },
          options: [
            { nl: 'Als hij geen werk heeft, zoekt en kan beginnen' },
            { nl: 'Als hij een uitkering krijgt van het UWV of de gemeente' },
            { nl: 'Als hij minder uren werkt dan hij eigenlijk zou willen' },
            { nl: 'Als hij geen betaald werk heeft, ook zonder te zoeken' },
          ],
          answer: 0,
          why: {
            nl: 'Zoeken en kunnen beginnen horen erbij. Het aantal WW-uitkeringen is een ander cijfer: eind november ruim 201 duizend, tegen 425 duizend werklozen.',
          },
        },
      ],
    },
    {
      id: 'i3',
      module: 'world.money',
      topic: 'growth',
      title: { nl: 'Aftrap voor de cao-onderhandelingen' },
      text: {
        nl: 'Volgend jaar worden in Nederland veel cao’s opnieuw afgesproken. Op 22 december zeiden werkgeversorganisaties MKB-Nederland, VNO-NCW en AWVN dat het loon daarbij minder centraal moet staan. Vakbond FNV vraagt gemiddeld 5,5 procent meer loon; voor dit jaar was dat 6 procent. De inflatie in Nederland was in november 3,4 procent.',
      },
      why: { nl: 'Een cao bepaalt loon en voorwaarden voor een hele sector of een bedrijf. Een looneis is de opening van het gesprek, niet de uitkomst.' },
      care: { nl: 'Bij je klanten wordt hierover onderhandeld, en het loon is ook dat van jou en je tafelgenoten.' },
      background: {
        nl: 'Werkgevers en vakbonden onderhandelen per sector of bedrijf. Koopkracht is wat je met je loon kunt kopen: stijgt het loon harder dan de prijzen, dan groeit die. In de bouw lopen de huidige afspraken in maart 2027 af.',
      },
      unknown: { nl: 'Wat de afspraken uiteindelijk worden. Dat verschilt per cao.' },
      views: [
        {
          who: { nl: 'Werkgevers (AWVN, VNO-NCW, MKB-Nederland)' },
          view: {
            nl: 'Kijk eerst hoe een bedrijf of sector ervoor staat. Loon mag stijgen, maar moet verdiend worden; er moet ruimte blijven om te investeren in bedrijven en scholing.',
          },
        },
        {
          who: { nl: 'Vakbond FNV' },
          view: {
            nl: 'Zonder verdienvermogen is er geen loon, maar de inflatie is nog hoog en raakt de koopkracht. Juist daar moet vooruitgang komen, met maatwerk waar een bedrijf het moeilijk heeft.',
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
          q: { nl: 'Je loon stijgt 3 procent en de prijzen 4 procent. Wat gebeurt er met je koopkracht?' },
          options: [
            { nl: 'Die stijgt, want je krijgt meer euro’s dan eerst' },
            { nl: 'Die blijft gelijk, want loon volgt de prijzen' },
            { nl: 'Die stijgt, want inflatie telt pas het jaar erna' },
            { nl: 'Die daalt, want je kunt er minder mee kopen' },
          ],
          answer: 3,
          why: {
            nl: 'Meer euro’s is niet hetzelfde als meer kunnen kopen. Stijgen de prijzen harder dan je loon, dan koop je er minder mee, ongeveer 1 procent in dit voorbeeld.',
          },
        },
      ],
    },
    {
      id: 'i4',
      module: 'world.business',
      topic: 'chains',
      title: { nl: 'Amerikaanse chipwet raakt ASML' },
      text: {
        nl: 'Het Amerikaanse Congres nam op 21 december de Match Act aan, als onderdeel van een groter pakket exportregels. De wet moet vooral de verkoop van chipmachines aan China beperken, ook door bedrijven van bondgenoten zoals ASML uit Veldhoven. President Trump had op 22 december nog niet getekend. China is goed voor ongeveer 20 procent van de omzet van ASML.',
      },
      why: { nl: 'Een wet van één land kan een keten in een ander land sturen, als daar onderdelen of technologie uit dat eerste land in zitten.' },
      care: { nl: 'ASML en zijn toeleveranciers zitten midden in de Nederlandse industrie waarin jij werkt.' },
      background: {
        nl: 'ASML maakt de machines die de fijne patronen op chips zetten. In die machines zit ook Amerikaanse techniek; daarop baseert de VS zijn zeggenschap. Er golden al Nederlandse, Europese en Amerikaanse exportregels.',
      },
      unknown: { nl: 'Of Trump tekent, hoe de regels er precies uit komen te zien en wat bondgenoten in de overlegtijd bereiken.' },
      views: [
        {
          who: { nl: 'Voorstanders in het Amerikaanse Congres' },
          view: {
            nl: 'Het gaat om nationale veiligheid: China mag de machines en onderdelen die bedrijven in de VS niet mogen leveren, niet via andere landen krijgen.',
          },
        },
        {
          who: { nl: 'Nederlandse regering en Europese Commissie' },
          view: {
            nl: 'Het doel van economische veiligheid delen wij, maar regels van buitenaf opleggen past niet tussen nauwe partners. Ons eigen exportbeleid is al streng.',
          },
        },
        {
          who: { nl: 'China' },
          view: {
            nl: 'Washington wil met sancties andere landen dwingen zijn eigen regels te volgen en stelt Amerikaans recht boven internationale handelsregels. China waarschuwt voor tegenmaatregelen.',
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
          q: { nl: 'Hoe kan de VS invloed hebben op wat een Nederlands bedrijf aan China verkoopt?' },
          options: [
            { nl: 'De VS is de grootste aandeelhouder en beslist mee' },
            { nl: 'In het product zit Amerikaanse techniek of onderdelen' },
            { nl: 'Alle handel in dollars valt onder de Nederlandse wet' },
            { nl: 'De Wereldhandelsorganisatie heeft de VS dat gegund' },
          ],
          answer: 1,
          why: {
            nl: 'Via Amerikaanse techniek in het product legt de VS regels op buiten zijn grenzen. Dat heet extraterritoriale exportcontrole, en juist daartegen maakt de Europese Commissie bezwaar.',
          },
        },
      ],
    },
    {
      id: 'i5',
      module: 'world.how',
      topic: 'chips',
      title: { nl: 'Cadeaubonnen plat na hack' },
      text: {
        nl: 'Sinds 2 december staat het platform van Intersolve uit na een cyberaanval. Het bedrijf uit Woudenberg regelt de techniek achter ruim 80 procent van de Nederlandse cadeaukaarten, onder meer van Bol, HEMA en VVV. Ook veel stadspassen werken niet. Volgens NOS zijn de kaarten waarschijnlijk pas na de jaarwisseling weer bruikbaar. Intersolve zegt dat de saldo’s veilig zijn.',
      },
      why: {
        nl: 'Als veel organisaties op één leverancier leunen, legt één storing ze allemaal tegelijk stil. Dat geldt voor cadeaukaarten en net zo goed voor fabriekssoftware.',
      },
      care: { nl: 'Iemand aan het kerstdiner heeft zo’n bon gekregen, en bij een klant is dit een goed voorbeeld van een kwetsbare schakel.' },
      background: {
        nl: 'Een cadeaukaart bewaart zelf meestal geen geld: bij het betalen vraagt de kassa het saldo op bij een centraal systeem. Ligt dat systeem eruit, dan kan niemand de kaart gebruiken, ook al staat het tegoed er nog.',
      },
      unknown: { nl: 'Wanneer alles weer werkt, wie erachter zit en of en welke persoonsgegevens zijn buitgemaakt.' },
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
          q: { nl: 'Waarom werkt een volle cadeaukaart niet meer als het systeem erachter uit staat?' },
          options: [
            { nl: 'De chip in de kaart wist het geld na een paar dagen' },
            { nl: 'De winkel mag bij een storing alleen contant geld aannemen' },
            { nl: 'Het saldo staat centraal, en de kassa kan het niet opvragen' },
            { nl: 'Het geld staat op de kaart, maar de code verloopt dan' },
          ],
          answer: 2,
          why: {
            nl: 'De kaart is vooral een nummer dat naar een saldo verwijst. Zonder verbinding met het centrale systeem kan de kassa niet controleren wat erop staat.',
          },
        },
      ],
    },
    {
      id: 'i6',
      module: 'world.how',
      topic: 'fire',
      title: { nl: 'Hele raket weer opgevangen' },
      text: {
        nl: 'SpaceX ving op 21 december de onderste trap van een Starship-raket op met de armen van de lanceertoren in Texas. Op 22 december, na 14 rondjes om de aarde, lukte dat ook met de bovenste trap. Het is voor het eerst dat beide delen van één vlucht zo zijn teruggehaald. Volgens topman Elon Musk worden ze opnieuw gebruikt.',
      },
      why: {
        nl: 'Een raketdeel dat je opnieuw gebruikt, hoef je niet opnieuw te bouwen. Dat kan vluchten goedkoper maken, als het opknappen weinig werk kost.',
      },
      care: { nl: 'Techniek die tot de verbeelding spreekt, en een mooi voorbeeld van herstelwerk dat bepaalt of iets rendeert.' },
      background: {
        nl: 'Een raket bestaat uit trappen. De onderste geeft de eerste, zware duw; de bovenste brengt de lading in een baan. Meestal gaat de bovenste trap verloren. Bij SpaceX’ Falcon 9 keert alleen de onderste terug.',
      },
      unknown: { nl: 'Wanneer deze twee delen weer vliegen en hoeveel werk daarvoor nodig is.' },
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
          q: { nl: 'Waarom is een raket die je helemaal terughaalt interessant?' },
          options: [
            { nl: 'Ze kan dan zonder brandstof de ruimte in' },
            { nl: 'Ze weegt dan minder en vliegt daardoor sneller' },
            { nl: 'De wet verbiedt nog langer onderdelen te dumpen' },
            { nl: 'Je hoeft niet elke vlucht een nieuwe te bouwen' },
          ],
          answer: 3,
          why: {
            nl: 'De winst zit in hergebruik. Terugkomen kost juist extra brandstof en gewicht; dat loont alleen als het deel weer snel en goedkoop kan vliegen.',
          },
        },
      ],
    },
    {
      id: 'i7',
      module: 'world.power',
      topic: 'systems',
      title: { nl: 'Frankrijk stemt een week eerder' },
      text: {
        nl: 'Het Élysée maakte op 23 december bekend dat de Franse presidentsverkiezingen een week naar voren gaan: de eerste ronde is op 11 april 2027, de tweede op 25 april. Eerst was dat 18 april en 2 mei. Zo valt de beslissende ronde niet meer op de dag na 1 mei. President Macron mag niet opnieuw meedoen.',
      },
      why: { nl: 'Frankrijk is een van de grootste landen van de EU en de president heeft veel macht. De uitslag werkt door in wat Europa samen besluit.' },
      care: { nl: 'Het komt het hele voorjaar in het nieuws; dit is het moment om te weten hoe het systeem werkt.' },
      background: {
        nl: 'Haalt niemand in de eerste ronde meer dan de helft van de stemmen, dan gaan de twee besten door naar een tweede ronde. Een kandidaat heeft 500 handtekeningen van gekozen bestuurders nodig. 1 mei is de Dag van de Arbeid, vaak met grote demonstraties.',
      },
      unknown: { nl: 'Wie de tweede ronde haalt. Ook kan de vervroeging de opkomst raken, omdat er dan schoolvakanties zijn.' },
      views: [
        {
          who: { nl: 'Élysée en een meerderheid van de partijen' },
          view: {
            nl: 'Een beslissende ronde vlak na de demonstraties van 1 mei, op een dag waarop geen campagne mag worden gevoerd, is onwenselijk. Na overleg is daarom vervroegd.',
          },
        },
        {
          who: { nl: 'Critici, onder wie de Socialistische Partij en Mélenchon' },
          view: {
            nl: 'De wijziging komt laat en toont volgens hen slecht vooruitzien. Kiezers en campagnes dragen de gevolgen, zoals kosten voor al geboekte zalen.',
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
          q: { nl: 'Hoe kiest Frankrijk zijn president?' },
          options: [
            { nl: 'Rechtstreeks, zo nodig met een tweede ronde' },
            { nl: 'Via het parlement, na de parlementsverkiezingen' },
            { nl: 'Via kiesmannen die per regio worden gekozen' },
            { nl: 'In één ronde, waarin de meeste stemmen winnen' },
          ],
          answer: 0,
          why: {
            nl: 'De kiezers stemmen zelf op een persoon, en zonder absolute meerderheid volgt twee weken later een ronde tussen de twee besten. Kiesmannen horen bij de Verenigde Staten.',
          },
        },
      ],
    },
    {
      id: 'i8',
      module: 'world.power',
      topic: 'order',
      title: { nl: 'Gevechtspauzes rond de feestdagen' },
      text: {
        nl: 'Rusland en Oekraïne stemden deze maand in met drie korte gevechtspauzes, na bemiddeling door de Verenigde Staten: rond Kerst, rond Nieuwjaar en van 6 tot 8 januari, het Russisch-orthodoxe kerstfeest. De eerste zou op 23 december om 22.00 uur Nederlandse tijd ingaan. In de dagen ervoor vielen beide landen elkaar nog aan.',
      },
      why: {
        nl: 'Een tijdelijke pauze is iets anders dan een staakt-het-vuren zonder einddatum of een vrede. Of hij standhoudt, zegt iets over de kans op verdere gesprekken.',
      },
      care: { nl: 'Aan het kerstdiner is dit waarschijnlijk het eerste onderwerp uit de wereld.' },
      background: {
        nl: 'Rusland viel Oekraïne in februari 2022 grootschalig binnen. Eerdere tijdelijke bestanden hielden niet goed stand; de partijen beschuldigden elkaar van schendingen. Oekraïne viert Kerst sinds 2023 officieel op 25 december, Rusland op 7 januari.',
      },
      unknown: { nl: 'Of de pauzes worden nageleefd en of er daarna gesprekken over een langer bestand volgen.' },
      views: [
        {
          who: { nl: 'Rusland, ministerie van Defensie' },
          view: {
            nl: 'Op verzoek van president Trump stoppen wij tijdens deze periodes alle aanvallen op Oekraïne. Wij verwachten dat Oekraïne hetzelfde doet; anders reageren onze troepen.',
          },
        },
        {
          who: { nl: 'Oekraïne, president Zelensky' },
          view: {
            nl: 'Wij steunen de pauzes, die mensen kunnen laten zien dat diplomatie werkt. Liever zouden wij daarna niet naar de oorlog hoeven terug te keren.',
          },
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
          q: { nl: 'Wat is het verschil tussen een gevechtspauze en een vredesverdrag?' },
          options: [
            { nl: 'Een pauze regelt de grenzen, een verdrag alleen de wapens' },
            { nl: 'Een pauze is tijdelijk en lost het conflict zelf niet op' },
            { nl: 'Een pauze geldt pas na goedkeuring door de Verenigde Naties' },
            { nl: 'Een pauze is bindend, een verdrag is slechts een belofte' },
          ],
          answer: 1,
          why: {
            nl: 'Een pauze stopt het schieten voor een afgesproken tijd. Over grenzen, veiligheid en herstel is dan nog niets geregeld; dat gebeurt in een verdrag.',
          },
        },
      ],
    },
    {
      id: 'i9',
      module: 'world.earth',
      topic: 'climate',
      title: { nl: 'België: warmste jaar sinds 1833' },
      text: {
        nl: 'Het Belgische weerinstituut KMI verwacht dat 2026 in Ukkel het warmste jaar wordt sinds de metingen daar in 1833 begonnen: gemiddeld 12,4 graden, tegen 12,2 in 2020 en 2022. In De Bilt rekent Weeronline op 11,6 graden. Dat is gedeeld vijfde sinds 1901, na een recordwarme zomer. Beide cijfers bevatten nog een verwachting voor eind december.',
      },
      why: { nl: 'Eén warm jaar zegt weinig, een reeks wel. In de Nederlandse top tien van warmste jaren staan volgens Weeronline alleen jaren uit deze eeuw.' },
      care: { nl: 'Iedereen heeft de zomer meegemaakt; met deze cijfers praat je erover zonder te gokken.' },
      background: {
        nl: 'Weer is wat er vandaag gebeurt, klimaat het gemiddelde over tientallen jaren. Daarom vergelijkt men met een normaal: in De Bilt is dat 10,8 graden. Volgens het KMI warmt Europa ongeveer twee keer zo snel op als de wereld gemiddeld.',
      },
      unknown: { nl: 'De definitieve jaarcijfers, en waar 2026 wereldwijd eindigt.' },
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
          q: { nl: 'Wanneer zegt een temperatuurcijfer iets over het klimaat en niet alleen over het weer?' },
          options: [
            { nl: 'Als het op één dag ergens heel uitzonderlijk warm was' },
            { nl: 'Als een hele zomer warmer was dan de zomer ervoor' },
            { nl: 'Als je het gemiddelde over tientallen jaren vergelijkt' },
            { nl: 'Als veel mensen om je heen zeggen dat het warmer is' },
          ],
          answer: 2,
          why: { nl: 'Eén dag of één zomer kan toeval zijn. Een gemiddelde over tientallen jaren haalt die schommelingen eruit en laat de richting zien.' },
        },
      ],
    },
    {
      id: 'i10',
      module: 'world.history',
      topic: 'accel',
      title: { nl: 'Foto van Van Goghs begrafenisdag' },
      text: {
        nl: 'In de universiteitsbibliotheek van Bazel is een groepsfoto opgedoken van kunstenaars in Auvers-sur-Oise, genomen op 30 juli 1890, de dag dat Vincent van Gogh daar werd begraven. Onderzoeker Teio Meedendorp van het Van Gogh Museum herkende de meeste mensen. Zij waren zeer waarschijnlijk bij de uitvaart. Opvallend: het gezelschap oogt vrolijk.',
      },
      why: {
        nl: 'Een bekend verhaal kan veranderen door één bron die lang ongezien in een archief lag. Volgens de onderzoeker stond Van Gogh minder alleen dan gedacht.',
      },
      care: { nl: 'Een verrassend verhaal over een Nederlander dat iedereen kent, goed voor aan tafel.' },
      background: {
        nl: 'Van Gogh woonde de laatste twee maanden van zijn leven in Auvers, een dorp bij Parijs waar veel schilders verbleven, ook Amerikanen. Hij overleed in juli 1890, 37 jaar oud. Kort daarna werd hij wereldberoemd, mede door zijn schoonzus Jo van Gogh-Bonger.',
      },
      unknown: { nl: 'Wie de man is die op de foto ‘de Hollander’ wordt genoemd, en nog enkele andere namen.' },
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
          q: { nl: 'Wie zorgde er na Van Goghs dood vooral voor dat zijn werk bekend werd?' },
          options: [
            { nl: 'Zijn schoonzus Jo, die veel werken verkocht' },
            { nl: 'De Franse staat, die alles voor musea kocht' },
            { nl: 'Zijn arts Gachet, die een museum voor hem opende' },
            { nl: 'Hijzelf, door vlak voor zijn dood veel te exposeren' },
          ],
          answer: 0,
          why: { nl: 'Jo van Gogh-Bonger verkocht tientallen werken en hield zo de aandacht vast. Gachet kende hem goed, maar die rol had zij.' },
        },
      ],
    },
  ],
};
