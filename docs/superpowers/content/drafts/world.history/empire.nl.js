// world.history (NL), onderwerp empire: Rijken en hun einde. Vier niveaus als microlessen. Concept; bronnen in README-empire.md.
export default {
  lessons: [
    {
      id: 'world.history.colony',
      gist: 'Nederland handelde en bestuurde overzee, in Azië en rond de Atlantische Oceaan, en hield daar mensen in slavernij.',
      title: 'Wat een koloniaal rijk was',
      noModel: 'Twee wereldkaarten als plaatje volstaan; er is geen model of kader voor een aparte kaart.',
      pre: [
        {
          q: 'In de zeventiende eeuw had Nederland over de hele wereld forten en kolonies, gebieden die het zelf bestuurde. In één van deze vier landen was dat niet zo. In welk land niet?',
          hint: 'Vraag bij elk land wie daar besliste over de Nederlanders.',
          options: ['In Sri Lanka, ten zuiden van India', 'In Brazilië, in Zuid-Amerika', 'In Japan, in het oosten van Azië', 'In het noorden van Amerika'],
          answer: 'In Japan, in het oosten van Azië',
          why: 'In Japan mochten de Nederlanders vanaf 1641 alleen handelen, vanaf het eilandje Deshima, en de Japanse overheid besliste. In Sri Lanka bouwden ze forten, en in Brazilië en in Noord-Amerika (Nieuw-Nederland) hadden ze een kolonie.',
        },
      ],
      parts: [
        {
          id: 'empire',
          title: 'Kolonie en rijk',
          teach: [
            'Een kolonie is een gebied dat door een ander land, of door een bedrijf uit dat land, van ver weg wordt bestuurd. De mensen die er wonen, beslissen niet zelf. Een rijk is een staat met alle gebieden die hij beheerst. Rond 1914 was Nederlands-Indië een kolonie van Nederland en India van Groot-Brittannië.\n\nEen handelspost is iets anders: je mag er kopen en verkopen, maar de vorst van het land beslist.',
          ],
          why: ['Wie handelt, heeft toestemming nodig. Wie bestuurt, geeft zelf toestemming. Dat verschil bepaalt wie de baas was.'],
          simpler: ['Bij een handelspost ben je te gast en kun je worden weggestuurd. Bij een kolonie heb jij het voor het zeggen, en de mensen die er wonen niet.'],
          example: {
            kind: 'worked',
            text: 'Fort Elmina, in het huidige Ghana, was van de Nederlanders. Zij ruilden daar mensen voor textiel, metaal en wapens. Die mensen waren door het koninkrijk Ashanti geroofd of in oorlogen gevangengenomen.\n\nHet fort bestuurden de Nederlanders zelf. Voor de handel hadden ze ook een rijk buiten het fort nodig. Zelf de baas zijn op één plek en handelen met een ander gaan dus samen.',
          },
          ask: ['r0'],
        },
        {
          id: 'dutch',
          title: 'De VOC en de WIC',
          teach: [
            'In 1602 begon de VOC, een handelsbedrijf voor Azië. Zij mocht namens de Republiek verdragen sluiten, oorlog voeren en gebieden besturen. In 1619 veroverde gouverneur-generaal Jan Pieterszoon Coen de stad die Batavia werd. In 1621 kwam de WIC, voor het gebied rond de Atlantische Oceaan.\n\nHet ging om geld, en daarbij hoorde geweld.',
            'De Banda-eilanden, in de Molukken, leverden nootmuskaat. In 1621 verzetten de bewoners zich tegen de VOC. Coen liet bijna de hele bevolking uitmoorden en de overlevenden tot slaaf maken. Van de 15.000 Bandanezen bleven er nog geen duizend op een van de eilanden achter (Canon van Nederland).',
          ],
          why: ['Een bedrijf met soldaten en eigen bestuur is meer dan een winkel. Dat verklaart hoe een handelsbedrijf een eilandenrijk kon maken.', 'De VOC wilde als enige nootmuskaat kopen. Wie dat niet accepteerde, kreeg geweld.'],
          simpler: ['De VOC verkocht spullen, maar had ook eigen soldaten en schepen, en mocht gebieden besturen. Zo was zij tegelijk een bedrijf, een leger en een bestuur.', 'De bewoners van de Banda-eilanden wilden hun nootmuskaat ook aan anderen verkopen. Daarom gebruikte de VOC massaal geweld en doodde zij bijna iedereen.'],
          ask: ['r1', 'r2', 'c2'],
        },
        {
          id: 'trade',
          title: 'De slavenhandel over de oceaan',
          teach: [
            'Europese handelaren brachten ongeveer 12,5 miljoen mensen met schepen uit Afrika naar Amerika; ongeveer 10,7 miljoen kwamen levend aan. Op Nederlandse schepen ging een half miljoen of meer, ongeveer één op de twintig. Voor korte tijd was de Republiek de grootste slavenhandelaar van de wereld (Canon).\n\nDe schepen namen suiker, koffie en tabak mee terug naar Europa.',
          ],
          why: ['Een klein aandeel in een heel grote handel is nog steeds een half miljoen mensen. Lees dus altijd ook het aantal.'],
          simpler: ['Schepen voeren met spullen naar Afrika, met mensen naar Amerika en met suiker terug. Nederlanders deden daar fors aan mee.'],
          ask: ['r3'],
        },
        {
          id: 'east',
          title: 'Ook in Azië',
          teach: [
            'Slavernij was niet alleen iets van de Atlantische Oceaan. Ook in Azië verhandelden Nederlanders honderdduizenden mensen (Canon van Nederland). Ze werkten op plantages, in mijnen en in huishoudens.',
          ],
          why: ['Wie alleen aan Suriname denkt, mist een groot deel van het verhaal. In Azië handelde de VOC.'],
          simpler: ['Ook aan de andere kant van de wereld hielden en verkochten Nederlanders mensen. Wie alleen aan Amerika denkt, mist dat deel van de geschiedenis.'],
          ask: ['r4', 'c1'],
        },
        {
          id: 'end',
          title: 'Het einde',
          teach: [
            'Tot slaaf gemaakten kwamen steeds in verzet. In 1795 leidde Tula op Curaçao een opstand voor vrijheid. Het koloniale bestuur sloeg die neer; Tula en zijn medestrijders werden gemarteld en gedood.\n\nIn 1860 gold een wet tegen slavernij in Nederlands-Indië, al duurde die in delen nog tot rond 1910. Op 1 juli 1863 schafte Nederland haar af in Suriname en op de Caribische eilanden.',
          ],
          why: ['Vrijheid was niet alleen iets dat van boven kwam. Mensen vochten er zelf voor, lang voor de wetten.'],
          simpler: ['Mensen die gedwongen moesten werken, verzetten zich, soms met gevaar voor hun leven. Pas later veranderde de wet, en dat gebeurde niet overal op hetzelfde moment.'],
          ask: ['r5', 'r6', 'c0'],
        },
        {
          id: 'words',
          title: 'De woorden',
          teach: [
            '“Tot slaaf gemaakte” zegt dat iemand door anderen tot slaaf is gemaakt, en niet zo is geboren of dat is van zichzelf. De Canon gebruikt dat woord; het CBS schreef in 2013 nog “slaven”. Deze app zegt “tot slaaf gemaakten”.\n\nElk jaar op 1 juli is Keti Koti, Surinaams voor “ketenen gebroken”: herdenken en vieren van de afschaffing.',
          ],
          why: ['Een woord kiest wat je ziet: een soort mens, of iets wat mensen iemand aandeden.'],
          simpler: ['Met dit woord zeg je dat iemand iets is aangedaan. Zo ligt de aandacht bij wie het deed, en niet alleen bij wie het overkwam.'],
          ask: ['r7'],
        },
      ],
      said: 'Wat je hoort: “Nederland was een handelsland, geen rijk.” Vraag: waar handelde het, en waar bestuurde het?',
      recall: [
        {
          q: 'Een bedrijf uit land A koopt en verkoopt in een haven van land B. De vorst van land B kan het bedrijf elk moment wegsturen. Wat is deze haven voor het bedrijf?',
          hint: 'Vraag wie er beslist over het blijven.',
          options: ['Een kolonie, want er werken mensen uit land A', 'Een handelspost, want de vorst van B beslist', 'Een rijk, want land A en B delen de haven', 'Een kolonie, want er wordt winst gemaakt'],
          answer: 'Een handelspost, want de vorst van B beslist',
          why: 'Een handelspost is een plek waar je mag handelen met toestemming van het land zelf. Een kolonie bestuurt iemand van buiten. Winst of personeel zegt niets over wie de baas is.',
        },
        {
          q: 'De VOC was een handelsbedrijf voor Azië. Wat mocht zij namens de Republiek dat een gewoon bedrijf van nu niet mag?',
          hint: 'Denk aan wat alleen een staat doet.',
          options: ['Oorlog voeren en veroverde gebieden besturen', 'Goederen goedkoop kopen en duur verkopen', 'Mensen uit andere landen in dienst nemen', 'Schepen bouwen en eigen pakhuizen huren'],
          answer: 'Oorlog voeren en veroverde gebieden besturen',
          why: 'De VOC kreeg rechten die normaal bij een staat horen: verdragen sluiten, oorlog voeren en gebieden besturen. Daarom kon een bedrijf met soldaten en ambtenaren een rijk opbouwen. Kopen, verkopen en mensen aannemen doet elk bedrijf.',
        },
        {
          q: 'In 1621 liet Jan Pieterszoon Coen van de VOC bijna alle bewoners van de Banda-eilanden uitmoorden. Waar ging het de VOC om?',
          hint: 'Wat groeide er op die eilanden?',
          options: ['Om suiker voor de plantages in Suriname te krijgen', 'Om als enige de nootmuskaat van de eilanden te kopen', 'Om een haven voor schepen op weg naar Japan te krijgen', 'Om bewoners voor het leger in Europa te werven'],
          answer: 'Om als enige de nootmuskaat van de eilanden te kopen',
          why: 'Nootmuskaat was duur en groeide alleen op Banda. De bewoners wilden ook aan anderen verkopen. De VOC antwoordde met massaal geweld en liet daarna anderen de nootmuskaat onder dwang verbouwen. Dat was een keuze van de VOC en haar leiding.',
        },
        {
          q: 'Op Nederlandse schepen werden tot slaaf gemaakte mensen van Afrika naar Amerika gebracht. Wat namen die schepen op de terugweg vooral mee naar Europa?',
          hint: 'Wat groeide er op de plantages?',
          options: ['Nootmuskaat en kruidnagel van de eilanden', 'Textiel en wapens om in Europa te verkopen', 'Suiker, koffie en tabak van de plantages', 'Zilver en zijde uit havens in Japan'],
          answer: 'Suiker, koffie en tabak van de plantages',
          why: 'De route had drie zijden: spullen naar Afrika, mensen naar Amerika en plantageproducten terug. Textiel en wapens gingen juist naar Afrika, en specerijen kwamen uit Azië. Zo verdiende Europa aan het werk van tot slaaf gemaakten.',
        },
        {
          q: 'Een collega zegt: “Slavernij was iets van de Atlantische Oceaan, van suiker en plantages in Amerika.” Wat vul je aan?',
          hint: 'Waar werkte de VOC?',
          options: ['Ook in Nederland zelf stonden er zulke suikerplantages', 'Ook in Azië verhandelden Nederlanders veel mensen', 'In Azië begon het pas nadat Suriname haar had afgeschaft', 'In Azië gingen die mensen vooral door naar Suriname'],
          answer: 'Ook in Azië verhandelden Nederlanders veel mensen',
          why: 'Ook in Azië verhandelden Nederlanders honderdduizenden mensen. Ze werkten op plantages, in mijnen en in huishoudens. De Aziatische handel was een eigen systeem, naast de Atlantische.',
        },
        {
          q: 'Een kennis zegt: “In 1863 schafte Nederland in al zijn gebieden de slavernij af.” Wat klopt daar niet aan?',
          hint: 'Waar gold welke wet?',
          options: ['De wet van 1863 was voor Indië, niet voor Suriname', 'Nederland schafte de slavernij pas na 1945 af', 'Indië had een eigen wet, die niet meteen werkte', 'De wet van 1863 is aangenomen, maar niet uitgevoerd'],
          answer: 'Indië had een eigen wet, die niet meteen werkte',
          why: 'De wet van 1863 ging over Suriname en de Caribische eilanden. In Nederlands-Indië gold een wet uit 1860, maar in delen van dat gebied bleef slavernij nog tot rond 1910 bestaan. Eén jaartal dekt dus niet het hele verhaal.',
        },
        {
          q: 'Iemand zegt: “De vrijheid is door Nederlandse politici bedacht en gegeven.” Welk feit over 1795 past daar niet bij?',
          hint: 'Wie handelde er, ver voor de wetten?',
          options: ['Op Curaçao leidde Tula toen een opstand voor vrijheid', 'In Den Haag stelde een Kamerlid toen de vrijheid voor', 'In Suriname gaf de gouverneur toen iedereen de vrijheid', 'In Indië verbood de VOC toen de handel in mensen'],
          answer: 'Op Curaçao leidde Tula toen een opstand voor vrijheid',
          why: 'Tot slaaf gemaakten vochten zelf voor hun vrijheid, onder wie Tula en zijn medestrijders. Het koloniale bestuur sloeg de opstand neer. De wet kwam pas 68 jaar later: vrijheid werd niet alleen gegeven, er werd ook om gestreden.',
        },
        {
          q: 'Een museum schrijft niet “slaven” maar “tot slaaf gemaakten”. Een bezoeker vraagt waarom. Wat leg je uit?',
          hint: 'Wat zegt elk woord over wie er iets deed?',
          options: ['Het woord laat zien dat anderen hen dat aandeden', 'Het woord is korter en daarom makkelijker te lezen', 'Het woord geldt voor mensen die in Azië werkten', 'Het woord is verplicht sinds de wet van 1863'],
          answer: 'Het woord laat zien dat anderen hen dat aandeden',
          why: '“Slaaf” klinkt als iets wat iemand is. “Tot slaaf gemaakte” zegt dat anderen die persoon dat aandeden. De Canon van Nederland en deze app gebruiken het. In oudere teksten, zoals van het CBS in 2013, staat nog “slaven”.',
        },
      ],
      practice: [
        {
          q: 'Zet deze gebeurtenissen uit de Nederlandse geschiedenis overzee van vroeg naar laat.',
          kind: 'order',
          hint: 'Tussen de eerste en de laatste zin liggen meer dan 250 jaar.',
          items: ['De VOC begint voor de handel met Azië', 'Tula leidt een opstand op Curaçao', 'Een wet schaft de slavernij af in Nederlands-Indië', 'Een wet schaft de slavernij af in Suriname'],
          why: 'De VOC begon in 1602, Tula’s opstand was in 1795, de wet voor Indië kwam in 1860 en die voor Suriname en de eilanden in 1863. Het verzet kwam dus eerder dan de wetten.',
        },
        {
          q: 'Een vriend vraagt wat er waar is over Nederland en slavernij. Welke zinnen kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Denk aan beide kanten van de wereld, en aan wat mensen zelf deden.',
          options: ['Slavernij was er in Amerika, maar niet in Azië', 'Nederlandse schepen brachten mensen naar Amerika', 'Ook in Azië werden mensen door Nederlanders verhandeld', 'In Indië hield de slavernij in 1863 op', 'Tot slaaf gemaakten kwamen zelf in verzet'],
          answers: ['Nederlandse schepen brachten mensen naar Amerika', 'Ook in Azië werden mensen door Nederlanders verhandeld', 'Tot slaaf gemaakten kwamen zelf in verzet'],
          why: 'Nederland deed aan slavernij in Azië en in het Atlantische gebied, en mensen verzetten zich. In Indië hield het niet in 1863 op: daar gold een wet uit 1860 en duurde het in delen tot rond 1910.',
        },
        {
          q: 'Koppel elke plek aan wat de Nederlanders daar deden.',
          kind: 'match',
          hint: 'Vraag per plek: handelen, besturen, mensen kopen of laten werken?',
          pairs: [
            ['Deshima, bij Nagasaki', 'Handelen met toestemming van Japan'],
            ['Batavia, op Java', 'Het bestuur van de VOC in Azië leiden'],
            ['Fort Elmina, aan de kust van West-Afrika', 'Mensen inkopen voor de overtocht'],
            ['De plantages in Suriname', 'Tot slaaf gemaakten laten werken'],
          ],
          why: 'Op Deshima waren ze gast, in Batavia en Suriname waren ze de baas, en Elmina was een fort waar mensen werden ingekocht. Het verschil tussen handelen en besturen zit in wie beslist.',
        },
      ],
      situation: {
        scene: 'Op 1 juli is een collega vrij. In de kantine vraagt iemand waarom, en een ander zegt: “Dat is toch ergens in Suriname iets?”',
        ask: 'Wat zeg je, in drie zinnen?',
        model: 'Vandaag is Keti Koti, de dag waarop de afschaffing van de slavernij in Suriname en op de Caribische eilanden in 1863 wordt herdacht en gevierd. Nederland heeft lang mensen verhandeld en in slavernij gehouden, ook in Azië. Veel families hier hebben dat verleden bij zich.',
        rubric: ['Noemt Keti Koti en wat er wordt herdacht', 'Zegt dat Nederland zelf meedeed', 'Praat over mensen, niet over “iets daar ver weg”'],
      },
      sayIt: 'Was dit handelen of besturen, en wie besliste daar?',
      terms: [
        { term: 'Handelspost', def: 'Een plek waar je mag kopen en verkopen, terwijl het land zelf de baas blijft.' },
        { term: 'Tot slaaf gemaakte', def: 'Iemand die door anderen tot slaaf is gemaakt en gedwongen werkt.' },
        { term: 'Plantage', def: 'Een groot landbouwbedrijf dat één of een paar producten voor de verkoop teelt.' },
        { term: 'Keti Koti', def: 'De herdenking en viering van de afschaffing van de slavernij op 1 juli.' },
      ],
    },
  ],
};
