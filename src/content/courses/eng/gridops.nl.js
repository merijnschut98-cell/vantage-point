// eng.gridops (Nederlands): netbedrijf en assetmanagement bij een regionale netbeheerder, in vier onderwerpen × vier niveaus: van aanvraag tot aansluiting, werk in het veld, storingen en assetrisico, congestiemanagement in de bedrijfsvoering.
export default {
  lessons: [
    // ── Onderwerp 1: Van aanvraag tot aansluiting ──
    {
      id: 'eng.gridops.request',
      gist: 'Na een aanvraag volgt een offerte (tot 10 MVA binnen 10 werkdagen); eenvoudige en middelzware grote aansluitingen krijgen 26 of 52 weken plus regionale wachttijd.',
      title: 'Een aansluiting aanvragen: offerte en termijnen',
      pre: [
        {
          q: 'Een kapperszaak vraagt een aansluiting van 3 × 50 A aan, een staalbedrijf een aansluiting van 10 kV op middenspanning. Waar hangt het vooral van af welke regels en termijnen gelden?',
          options: ['Of de aansluiting in de stad of op het platteland ligt', 'Het jaarverbruik van de klant in kWh', 'De aansluitgrootte: tot of boven 3 × 80 A', 'De sector waarin de klant actief is'],
          answer: 'De aansluitgrootte: tot of boven 3 × 80 A',
          why: 'Tot en met 3 × 80 A is het kleinverbruik, met eigen termijnen; daarboven is de klant grootverbruiker, met andere termijnen en vaak eerst een capaciteitsvraag.',
        },
      ],
      parts: [
        {
          id: 'size',
          title: 'Klein en groot verbruik',
          teach: [
            'Een aansluiting begint met een aanvraag (request) bij de regionale netbeheerder, zoals Liander, Stedin of Enexis. De eerste splitsing is de grootte. Kleinverbruik gaat tot en met 3 × 80 A en hangt aan de LS-kabel in de straat (laagspanning, 400/230 V).\n\nWie meer vraagt, is grootverbruiker: een eigen kabel uit het netstation of een MS-aansluiting (middenspanning, 10 of 20 kV).',
          ],
          why: [
            'LS-kabels in de straat delen hun beperkte capaciteit met veel aansluitingen. Een grote klant zou de ruimte van de buren opslokken, dus krijgt zo’n klant een eigen kabel uit het netstation of een aansluiting op MS.',
          ],
          simpler: [
            'Denk aan een flatgebouw met een gedeelde lift. Gewone bewoners met hun boodschappen passen er gemakkelijk bij. Een bedrijf dat zware machines wil vervoeren, krijgt een eigen goederenlift, anders houdt het de lift voor iedereen bezet. Zo gaat het ook met de straatkabel en een grote klant.',
          ],
          ask: ['r4'],
        },
        {
          id: 'offer',
          title: 'Offerte en realisatie',
          teach: [
            'Na een complete aanvraag stuurt de netbeheerder een offerte (offer): wat er komt, wat het kost en wanneer. Voor aansluitingen tot 10 MVA, klein of groot, moet die er volgens de code van de ACM binnen 10 werkdagen zijn.\n\nDe klant accepteert en betaalt, en dan begint de realisatie (realisation): ontwerp, werkvoorbereiding en uitvoering. Een onvolledige aanvraag gaat terug, en dan begint de klok opnieuw.',
          ],
          why: [
            'Voor een offerte moet de netbeheerder eerst een ontwerp en een prijs maken, en dat lukt alleen met alle gegevens van de klant. Ontbreekt er iets, dan kan dat werk niet beginnen en gaat de aanvraag terug.',
          ],
          simpler: [
            'Een aannemer die een aanbouw moet prijzen, heeft eerst de maten en de wensen nodig. Zonder tekening valt er niets te rekenen, dus vraagt de aannemer eerst door. Pas als alles op tafel ligt, schrijft de aannemer de prijs op. Daarna volgt akkoord, betaling en het echte werk.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'term',
          title: 'De aansluittermijn',
          teach: [
            'De aansluittermijn is de tijd die de netbeheerder heeft om te leveren. Tot 21 februari 2025 stond in de Elektriciteitswet een vaste termijn van 18 weken; die is geschrapt omdat volgens het Europese Hof de toezichthouder zulke termijnen moet vaststellen, niet de wetgever. Ook de Energiewet, sinds 1 januari 2026, vraagt alleen een redelijke termijn.\n\nVoor kleinverbruik werkt de ACM aan concrete termijnen; in geschillen nam ze 18 tot 22 weken als vertrekpunt.',
          ],
          why: [
            'Een vaste termijn in de wet geldt voor elke klus, terwijl een kabel door een weiland veel minder werk is dan een kabel onder een drukke straat. Een toezichthouder kan termijnen per soort klus afwegen en bijstellen.',
          ],
          simpler: [
            'Een verhuizer kan niet voor elke klant dezelfde tijd beloven. Een studio is snel leeg, een huis vol kasten kost veel meer werk. Daarom spreek je af dat de klus binnen een redelijke tijd gebeurt, en bepaalt iemand die het vak kent wat redelijk is per soort verhuizing.',
          ],
          ask: ['r2'],
        },
        {
          id: 'large',
          title: 'Termijnen voor grote aansluitingen',
          teach: [
            'Voor grote aansluitingen besloot de ACM in maart 2024 over termijnen; die gelden sinds 1 januari 2025, nu in de Systeemcode elektriciteit (eerder de Netcode). Na een analyse van de complexiteit: 26 weken voor eenvoudige klussen, 52 voor middelzware; complexe krijgen maatwerk, een termijn die de netbeheerder onderbouwt.\n\nDaarbovenop mag een regionale wachttijd komen, per kwartaal en per regio bepaald uit de voorraad werk. Die was in 2025 begrensd op 40 weken; die grens zakt met twee weken per jaar, naar 20 weken eind 2034.',
          ],
          why: [
            'De regio wacht op werk dat al ligt: hoe groter de voorraad, hoe langer een nieuwe klus moet wachten voordat die begint. Daarom komt bovenop de werktijd van een klus een wachttijd die per kwartaal en regio verschilt.',
          ],
          simpler: [
            'Bij de tandarts duurt een vulling korter dan een kroon, dus die behandelingen krijgen een eigen tijd. Daarbovenop wacht je soms op een afspraak, omdat de agenda vol zit. Hoe voller de agenda, hoe langer die wachttijd. Zo is het ook bij grote aansluitingen: eerst de duur van het werk, dan de wachttijd erbovenop.',
          ],
          ask: ['r0'],
        },
        {
          id: 'capacity',
          title: 'Wachten op werk of capaciteit',
          teach: [
            'Let op twee verschillende dingen: de aansluiting (connection), het fysieke stuk kabel en meter, en transportcapaciteit, het recht om stroom af te nemen of in te voeden. Is er geen transportcapaciteit, dan komt de klant op de wachtrij en schuift de termijn op tot er ruimte is.\n\nVraag in elk gesprek: “Is deze klant aan het wachten op werk, of op capaciteit?” Het antwoord bepaalt wie het kan oplossen.',
          ],
          why: [
            'Een kabel en meter leggen is werk op een plek. Transportcapaciteit is ruimte in het hele net erachter: ligt er al te veel afname of invoeding op, dan past een nieuwe klant er niet bij.',
          ],
          simpler: [
            'Een deur naar een bioscoopzaal is er, maar daarmee kom je nog niet binnen. Zit de zaal vol, dan blijf je buiten staan. De deur is de aansluiting, de vrije stoelen zijn de transportcapaciteit. De deur kun je aanleggen, de stoelen hangen af van de zaal.',
          ],
          example: {
            kind: 'worked',
            text: 'Een zuivelfabriek bij Tilburg vraagt een MS-aansluiting van 2 MVA aan. Er is transportcapaciteit in het onderstation. Enexis beoordeelt de klus als middelzwaar: een nieuwe MS-kabel van 1,5 km met een vergunning onder een provinciale weg. Dat geeft 52 weken.\n\nDe regionale wachttijd voor dit kwartaal is 16 weken, omdat de ploegen in die regio vol zitten. Samen is dat een uiterste termijn van 68 weken, ruim een jaar en drie maanden.\n\nDe bakkerij om de hoek, met 3 × 63 A, valt onder kleinverbruik: offerte binnen 10 werkdagen, en een redelijke termijn waarvoor de ACM 18 tot 22 weken als vertrekpunt nam.',
          },
          ask: ['r3', 'r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De offerte is de deur uit, maar die klant wacht niet op ons werk. Hij wacht op transportcapaciteit, en die is er pas na de verzwaring.”',
      recall: [
        {
          q: 'Een fabriek vraagt een nieuwe, grote aansluiting op het stroomnet aan. Er is ruimte op het net, en het werk is als eenvoudig beoordeeld. Hoe lang mag de netbeheerder er hooguit over doen?',
          options: ['52 weken, plus de extra wachttijd die nu in die regio geldt', '26 weken, en de extra wachttijd in die regio zit daar al in', 'Een redelijke termijn, dus er geldt geen vast aantal weken', '26 weken, plus de extra wachttijd die nu in die regio geldt'],
          answer: '26 weken, plus de extra wachttijd die nu in die regio geldt',
          why: 'Voor eenvoudig werk aan een grote aansluiting staan 26 weken. Hebben de ploegen in de regio het te druk, dan komt daar een regionale wachttijd bovenop, die per kwartaal wordt vastgesteld. Voor middelzwaar werk staan 52 weken, en complex werk is maatwerk.',
        },
        {
          q: 'Een bakker wil voor zijn winkel een kleine stroomaansluiting. Zijn aanvraag is vandaag compleet binnen bij de netbeheerder. Binnen hoeveel tijd moet hij een offerte hebben?',
          options: ['Binnen 18 weken na vandaag', 'Binnen 10 werkdagen na vandaag', 'Binnen een redelijke tijd, zonder grens', 'Binnen 26 weken na vandaag'],
          answer: 'Binnen 10 werkdagen na vandaag',
          why: 'Een offerte is alleen een voorstel met een prijs, dus dat mag snel: 10 werkdagen, zegt de toezichthouder. De 18 weken ging over het aanleggen van de hele aansluiting, en die regel is in 2025 vervallen. De 26 weken is voor grote aansluitingen.',
        },
        {
          q: 'Een nieuwe klant zegt tegen de netbeheerder: “U moet mijn stroomaansluiting binnen 18 weken aanleggen, dat staat in de wet.” Die regel is in februari 2025 veranderd. Wat antwoord je?',
          hint: 'Bedenk hoe verschillend een huis en een grote fabriek zijn, en wat dat betekent voor één regel voor allebei.',
          options: ['Kleine klanten krijgen nu 26 weken, en grote klanten krijgen er 52', 'De 18 weken geldt nog, maar de toezichthouder mag ervan afwijken', 'De vaste 18 weken is vervallen: nu geldt een redelijke termijn', 'De 18 weken is door een nieuwe wet verkort: nu gelden er 12 weken'],
          answer: 'De vaste 18 weken is vervallen: nu geldt een redelijke termijn',
          why: 'Het Europese Hof vond dat niet de wet, maar de onafhankelijke toezichthouder zulke termijnen moet vaststellen. Daarom verdween de 18 weken uit de wet. De toezichthouder, de ACM, werkt uit wat “redelijk” is per soort aansluiting.',
        },
        {
          q: 'Een bedrijf heeft een getekende offerte voor een grote stroomaansluiting. Maar het net in dat gebied is vol. De kabel kan er wel komen, alleen mag er nog geen stroom door. Wat gebeurt er met de termijn voor de aanleg?',
          hint: 'Houd twee dingen uit elkaar: de kabel naar het terrein en het recht om er stroom over te gebruiken. Waarop wacht de termijn hier?',
          options: ['Die schuift op tot er ruimte op het net is', 'Die loopt door, en na 52 weken volgt een boete', 'Die vervalt, en het bedrijf moet opnieuw aanvragen', 'Die blijft 26 weken, want de kabel is eenvoudig werk'],
          answer: 'Die schuift op tot er ruimte op het net is',
          why: 'Een kabel waar geen stroom door mag, helpt het bedrijf niet. Daarom hoeft de aansluiting niet eerder klaar te zijn dan de ruimte op het net. Het bedrijf houdt zijn offerte en staat op de wachtrij voor die ruimte.',
        },
        {
          q: 'Voor kleine klanten gelden andere regels en termijnen dan voor grote. Het verschil zit in de zwaarte van de aansluiting. Welke klant telt als klein?',
          hint: 'Kijk bij elke optie naar twee dingen: de grootte van de zekering en waar de kabel vandaan komt.',
          options: ['Een fabriek met een eigen kabel vanaf het netstation (transformatorhuisje)', 'Een winkel met zekeringen van 3 × 80 ampère, op de kabel in de straat', 'Een datacentrum op een kabel van 10.000 volt', 'Een bedrijventerrein met een eigen groot transformatorstation'],
          answer: 'Een winkel met zekeringen van 3 × 80 ampère, op de kabel in de straat',
          why: 'De grens ligt bij 3 × 80 ampère: tot en met die zekering ben je kleinverbruiker en zit je op dezelfde kabel als de huizen in de straat. Wie meer nodig heeft, krijgt een eigen kabel of een hogere spanning, en telt als grootverbruiker.',
        },
        {
          q: 'Een ondernemer wil stroom voor zijn nieuwe pand. In de brief van de netbeheerder staan vier woorden die hij niet kent. Wat betekent elk woord?',
          kind: 'match',
          pairs: [
            ['Kleinverbruik', 'Een klant met een zekering tot en met 3 × 80 ampère, op de kabel in de straat'],
            ['Grootverbruiker', 'Een klant boven 3 × 80 ampère, met een eigen kabel of een hogere spanning'],
            ['Offerte', 'Een voorstel: wat er komt, wat het kost en wanneer'],
            ['Regionale wachttijd', 'Extra tijd bovenop de termijn voor grote klanten, als de ploegen in een gebied het te druk hebben'],
          ],
          why: 'Het verschil tussen klein en groot is belangrijk voor de ondernemer: het bepaalt welke termijn geldt. De regionale wachttijd raakt hem alleen als hij grootverbruiker is. Een kleine klant hoeft er dus niet op te letten.',
        },
      ],
      practice: [
        {
          q: 'Een klant wil een nieuwe aansluiting. Zet op volgorde wat er gebeurt, van eerst naar laatst.',
          kind: 'order',
          items: [
            'De klant dient een complete aanvraag in',
            'De netbeheerder stuurt een offerte',
            'De klant accepteert en betaalt',
            'De realisatie begint: ontwerp, werkvoorbereiding en uitvoering',
          ],
          why: 'Pas na een complete aanvraag volgt de offerte, en pas na acceptatie en betaling begint de realisatie. Een onvolledige aanvraag gaat terug en de klok begint opnieuw.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder aan tafel met het team aansluitingen. Een accountmanager klaagt: “Klanten bellen boos, we halen onze termijnen niet.”',
        ask: 'Wat vraag je eerst?',
        model: 'Over welke klanten gaat het: kleinverbruik of grootverbruik? En wachten ze op ons werk of op transportcapaciteit? Voor wie op werk wacht, wil ik zien welke termijn we beloofden, met welke wachttijd, en waar de weken gaan zitten. Voor wie op capaciteit wacht, is de vraag wanneer de verzwaring klaar is, en of we dat eerlijk communiceren.',
        rubric: [
          'Splitst kleinverbruik en grootverbruik',
          'Scheidt wachten op werk van wachten op transportcapaciteit',
          'Vraagt welke termijn en wachttijd beloofd werden',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit welke termijnen gelden voor een kleine en een grote aansluiting, en waarom “wachten op capaciteit” iets anders is.',
      terms: [
        { term: 'Kleinverbruik', def: 'Aansluitingen tot 3 × 80 A, op de LS-kabel in de straat.' },
        { term: 'Grootverbruiker', def: 'Een klant met een aansluiting boven 3 × 80 A; in congestiegebieden wachten die op capaciteit.' },
        { term: 'Offerte', def: 'Het aanbod van de netbeheerder na een complete aanvraag: wat er komt, wat het kost en wanneer.' },
        { term: 'Aansluittermijn', def: 'De tijd die een netbeheerder heeft om een aansluiting te leveren: wettelijk een “redelijke termijn”; de vaste 18 weken is in 2025 geschrapt.' },
        { term: 'Regionale wachttijd', def: 'Extra tijd bovenop de aansluittermijn voor grootverbruik, per kwartaal en regio bepaald uit de voorraad werk; maximaal 40 weken in 2025, aflopend naar 20 eind 2034.' },
      ],
    },
    {
      id: 'eng.gridops.chain',
      gist: 'Doorlooptijd is kalendertijd van aanvraag tot werkende aansluiting; kijk naar het wachten, niet alleen naar het werken.',
      title: 'Van aanvraag tot inbedrijfname',
      pre: [
        {
          q: 'Een fabriek vraagt een zwaardere stroomaansluiting aan en heeft die een jaar later. Welk deel van dat jaar zijn er monteurs aan het werk op de plek zelf?',
          options: ['Ongeveer een derde van het jaar', 'Ruwweg de helft van het jaar', 'Ongeveer een kwart van het jaar', 'Meestal minder dan 10% van het jaar'],
          answer: 'Meestal minder dan 10% van het jaar',
          why: 'Het graven en aansluiten duurt vaak maar dagen of weken. De rest van het jaar wacht de klus: op een ontwerp, een vergunning, materiaal en een moment waarop de stroom eraf kan. Wie sneller wil leveren, moet dus vooral het wachten aanpakken.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'De keten en de doorlooptijd',
          teach: [
            'De keten: aanvraag, offerte en contract, werkvoorbereiding (ontwerp, schouw ter plaatse, schakelplan), vergunningen (toestemming van de gemeente, en vóór elk graafwerk een KLIC-melding, die laat zien waar andere kabels en leidingen liggen), materiaal, ploegplanning (eigen mensen of aannemer), uitvoering, inbedrijfname, en ten slotte revisie en administratieve afsluiting.\n\nElke stap is vaak een ander team met een ander systeem, en bij elke overdracht gaat informatie verloren.',
            'Doorlooptijd is de kalendertijd van aanvraag tot werkende aansluiting. Bij een verzwaring is dat vaak maanden tot jaren, terwijl het veldwerk dagen kost.\n\nDe termijn die de netbeheerder heeft, is een plafond: een redelijke termijn voor kleinverbruik, 26 of 52 weken plus regionale wachttijd voor grootverbruik. De vraag hier is waarom de keten zo dicht tegen dat plafond aan zit.',
          ],
          why: [
            'Elk team werkt in zijn eigen systeem en geeft de klus door als een bericht of een bestand. Wat niet in dat bericht past, valt bij elke overdracht weg, en het volgende team moet het opnieuw uitzoeken.',
            'Tussen twee stappen ligt een klus vaak stil in een wachtrij, want het volgende team heeft eerst ander werk. Die stiltes tellen op tot maanden, terwijl het echte werk op de locatie in dagen klaar is.',
          ],
          simpler: [
            'Denk aan stille post: een zin gaat van kind naar kind door te fluisteren. Aan het eind klopt er vaak niets meer van. Zo gaat het ook met een klus die langs veel teams loopt. Elk team geeft door wat het begrepen heeft, en onderweg verdwijnt telkens een stukje.',
            'Een pakketje van de webwinkel naar jouw deur rijdt maar kort in de bus. De meeste tijd ligt het stil in een depot of sorteercentrum te wachten. Zo gaat het ook met een aansluiting. Het veldwerk is de korte rit, de rest van de maanden is wachten tussen de stappen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'wait',
          model: { id: 'eng.gridops.chain.wait', after: 0 },
          title: 'Waar de flow breekt',
          teach: [
            'Waar de flow breekt: wachtrijen vóór de werkvoorbereiding, vergunningen die weken tot maanden duren, lange levertijden voor transformatoren en MS-installaties, wachten op een schakelmoment, herstelwerk als data of ontwerp veranderen.\n\nKijk naar het wachten, niet alleen naar het werken. Volg tien orders van begin tot eind en schrijf per stap op hoe lang ze wachtten en hoe lang eraan gewerkt werd. Vaak lopen stappen na elkaar die parallel kunnen.',
          ],
          why: [
            'Stappen die na elkaar staan, tellen hun wachttijd op. Stappen die niet van elkaar afhangen, kunnen tegelijk lopen, en dan bepaalt alleen de langste de totale tijd.',
          ],
          simpler: [
            'Bij het koken van pasta met saus begin je niet pas aan de saus als de pasta klaar is. Je zet beide tegelijk op het vuur, en het eten is klaar zodra het langzaamste klaar is. Zo is het ook met een vergunning en materiaal: doe ze naast elkaar, niet achter elkaar.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'ready',
          title: 'De gereedheidscheck',
          teach: [
            'Geef een klus pas vrij voor uitvoering als alles klaar is: ontwerp, vergunning, materiaal, schakelplan en ploeg. Een eenvoudige gereedheidscheck voorkomt dat ploegen bij klussen aankomen die niet kunnen.\n\nDat voelt eerst trager; het maakt de weekplanning betrouwbaar. Experts discussiëren hoe streng je moet zijn: een klus die voor 90% klaar is, is verleidelijk. Vraag: “Welk deel van de klussen komt in één keer door de check?”',
          ],
          why: [
            'Een ploeg die zonder vergunning of materiaal aankomt, kan niet beginnen en haar dag is verloren. De klus schuift door, en de klussen die erna gepland stonden verschuiven mee. Een check vooraf stopt die reeks.',
          ],
          simpler: [
            'Een piloot loopt vóór elke vlucht een checklist af en vertrekt pas als alles is afgevinkt. Dat voelt traag, maar een ontbrekend onderdeel in de lucht ontdekken is veel erger. Bij een klus werkt het zo: eerst afvinken dat alles klaarligt, dan pas de ploeg erheen sturen.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'commission',
          title: 'Inbedrijfname en revisie',
          teach: [
            'Inbedrijfname sluit de lus: testen zoals een isolatietest en een fasecontrole (staan de drie fasen in de goede volgorde?), beveiligingsinstellingen, terugschakelen volgens het plan, en de revisietekeningen in het GIS (de kaartregistratie van het net).\n\nSla die laatste stap over en de volgende klus begint op verkeerde data. Een klassieke fout: de klus is “klaar” voor de ploeg, maar staat maanden open in de administratie.',
          ],
          why: [
            'Een klus is pas af als testen bewijzen dat alles werkt en de tekeningen laten zien wat er echt ligt. Anders baseert de volgende ontwerper zich op de oude kaart, en kost dat opnieuw tijd ter plaatse.',
          ],
          simpler: [
            'Een bibliotheek haalt een teruggebracht boek pas echt van de lijst als het wordt ingescand. Blijft die stap achterwege, dan staat het boek in de computer nog bij de lener, en de volgende bezoeker zoekt vergeefs. Zo staat een klus in de administratie open terwijl de ploeg allang klaar is.',
          ],
          example: {
            kind: 'worked',
            text: 'Je volgde tien verzwaringsorders. Gemiddelde doorlooptijd: 34 weken. Daarvan 8 weken wachten op werkvoorbereiding, 3 weken voorbereiding, 9 weken vergunning (aangevraagd nadat het ontwerp af is), 13 weken materiaal (besteld nadat de vergunning er is) en 1 week uitvoering.\n\nVergunning en materiaal lopen na elkaar en kosten samen 22 weken. Vraag de vergunning aan en bestel materiaal met lange levertijden zodra het ontwerp vastligt, dan lopen ze parallel. De doorlooptijd wordt 25 weken, zonder dat iemand harder werkt.\n\nHet risico: materiaal besteld voor klussen die afvallen; standaardmateriaal beperkt dat, omdat het naar een andere klus kan. Daarna de 8 weken wachtrij vóór de voorbereiding: worden er te veel klussen tegelijk gestart?',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “Het ontwerp ligt er sinds maart. We wachten op de gemeente, en daarna heeft de trafo 30 weken levertijd.”',
      recall: [
        {
          q: 'Voor een verzwaring duurt de vergunning 6 weken en het materiaal 14 weken. Beide kunnen starten zodra het ontwerp vastligt. Hoeveel weken daarna kan de uitvoering op z’n vroegst beginnen?',
          options: ['Zo’n 6 weken, de snelste van de twee bepaalt het tempo', 'Zo’n 14 weken, de langste stap bepaalt het tempo', 'Zo’n 20 weken, de tijden tellen op', 'Zo’n 10 weken, het gemiddelde van de twee'],
          answer: 'Zo’n 14 weken, de langste stap bepaalt het tempo',
          why: 'Stappen die naast elkaar lopen kosten alleen de tijd van de langste. Pas als ze na elkaar komen, tellen ze op.',
        },
        {
          q: 'Een klus aan het net komt pas in de weekplanning als ontwerp, vergunning, materiaal en schakelplan klaar zijn: de gereedheidscheck. Wat voorkom je daarmee?',
          hint: 'De naam zegt dat wordt nagegaan of iets gereed is. Vraag je af wat, en wie er last van heeft als dat niet zo is.',
          options: ['Dat ploegen bij een klus staan die nog niet kan', 'Dat klanten te vaak nieuwe aansluitingen aanvragen', 'Dat er een vergunning van de gemeente nodig is', 'Dat een collega het schakelplan nog eens controleert'],
          answer: 'Dat ploegen bij een klus staan die nog niet kan',
          why: 'Ontbreekt er één ding, dan rijdt de ploeg voor niets en gaat er een dag verloren. Ook een aangekondigde onderbreking gaat dan niet door. Wat nog niet klaar is, los je dus op voordat de ploeg op pad gaat.',
        },
        {
          q: 'Een ploeg legt een stroomkabel een meter verder dan op de tekening. In het kaartsysteem (GIS) past niemand dat aan. De klant heeft stroom en iedereen is tevreden. Wie krijgt hier later het meeste last van?',
          hint: 'Wie kijkt er over een paar jaar op die kaart?',
          options: ['De klant, want zijn rekening klopt niet', 'De controlekamer, want de beveiliging van de kabel valt uit', 'De ploeg die daar later weer moet graven', 'De ploeg die de kabel legde, want ze krijgt niet betaald'],
          answer: 'De ploeg die daar later weer moet graven',
          why: 'De volgende ploeg graaft volgens de kaart. Ligt de kabel ergens anders, dan klopt het ontwerp niet of raakt de graafmachine hem. Daarom hoort bij elke klus de revisie: intekenen hoe het echt ligt. De stroom, de beveiliging en de rekening werken ook met een foute kaart, dus niemand merkt het meteen.',
        },
        {
          q: 'Je wilt weten waarom aansluitorders zo lang duren en volgt er tien door alle stappen. Wat noteer je bij elke stap?',
          options: ['Kosten en afwijking van de begroting van de stap', 'Wie de stap deed en wanneer die klaar was', 'Einddatum en of de stap op tijd klaar was', 'Hoe lang de order wachtte en hoe lang eraan gewerkt is'],
          answer: 'Hoe lang de order wachtte en hoe lang eraan gewerkt is',
          why: 'Een order ligt veel langer stil dan dat eraan gewerkt wordt. Een lijst met einddatums laat dat niet zien. Schrijf je per stap het wachten en het werken apart op, dan zie je meteen op welke plek een order weken blijft liggen, en dáár valt iets te winnen.',
        },
        {
          q: 'Een bedrijf heeft een offerte gekregen voor een nieuwe stroomaansluiting. Wat gebeurt er daarna? Zet de stappen op volgorde, van eerst naar laatst.',
          kind: 'order',
          items: [
            'De klant tekent de offerte voor de aansluiting',
            'Een werkvoorbereider bekijkt de plek en maakt het ontwerp',
            'De vergunning wordt aangevraagd en het materiaal besteld',
            'De ploeg graaft en legt de kabel',
            'De stroom gaat erop en de tekening wordt bijgewerkt',
          ],
          why: 'Zonder handtekening gaat niemand kosten maken, en zonder ontwerp weet je niet welke vergunning en welk materiaal je nodig hebt. De ploeg komt pas als dat er is. De bijgewerkte tekening (de revisie) sluit de klus af, want dan pas weet je hoe het echt ligt.',
        },
      ],
      practice: [
        {
          q: 'Maandag gaat een ploeg een stroomkabel vervangen. Daarvoor moet de stroom er een paar uur af. Wat moet er klaar zijn voordat de ploeg op pad mag? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het ontwerp van het werk', 'De bijgewerkte tekening van hoe de kabel nu ligt', 'Het materiaal', 'Het weer inschakelen van de nieuwe kabel', 'Het goedgekeurde plan om de stroom eraf te halen'],
          answers: ['Het ontwerp van het werk', 'Het materiaal', 'Het goedgekeurde plan om de stroom eraf te halen'],
          why: 'Mist er één ding, dan staat de ploeg stil bij een open straat. Daarom moeten ontwerp, vergunning, materiaal en het plan voor het afschakelen (het schakelplan) klaar zijn. De tekening bijwerken en weer inschakelen kan pas als de nieuwe kabel er ligt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Het hoofd van een regio zegt: “Onze doorlooptijd voor MS-verzwaringen is 40 weken, we moeten naar 25. Mijn mensen maken al overuren.”',
        ask: 'Wat stel je voor om te ontdekken waar de tijd zit?',
        model: 'Als mensen al hard werken, zit de tijd waarschijnlijk in het wachten. Ik zou voorstellen om met je team tien recente orders te volgen van aanvraag tot inbedrijfname, en per stap de wachttijd en werktijd op te schrijven. Daarna kijken we welke stappen na elkaar lopen maar parallel kunnen, en hoeveel klussen er tegelijk gestart worden.',
        rubric: [
          'Wijst erop dat doorlooptijd vooral wachten is, niet harder werken',
          'Stelt voor echte orders met het team van begin tot eind te volgen',
          'Kijkt naar stappen na elkaar en het aantal gestarte klussen',
        ],
      },
      sayIt: 'Leg een nieuwe consultant in 60 seconden uit welke stappen er zitten tussen de aanvraag van een klant en een werkende aansluiting, en waar het meestal stokt.',
      terms: [
        { term: 'Werkvoorbereiding', def: 'Vergunningen, kaarten, materiaal en planning vóór de uitvoering.' },
        { term: 'KLIC-melding', def: 'Verplichte melding voor je gaat graven, om de ligging van kabels en leidingen op te vragen.' },
        { term: 'Doorlooptijd', def: 'Kalendertijd van aanvraag tot werkende aansluiting, inclusief wachten.' },
        { term: 'Gereedheidscheck', def: 'Controle dat ontwerp, vergunning, materiaal, schakelplan en ploeg klaar zijn voordat een klus gepland wordt.' },
        { term: 'Inbedrijfname', def: 'Een nieuw of gerepareerd deel testen en in bedrijf schakelen.' },
      ],
    },
    {
      id: 'eng.gridops.data',
      gist: 'Elke fout in de netregistratie kost dagen; sluit een klus pas als de revisietekeningen verwerkt zijn.',
      title: 'Netdata en digital twins',
      pre: [
        {
          q: 'Een netbeheerder wil op een scherm zien hoe druk het nu is op zijn net. Op één plek hangen zo weinig meters dat hij het grotendeels moet berekenen. Waar is dat waarschijnlijk?',
          options: ['In de onderstations, want die zijn vaak tientallen jaren oud', 'Op de middenspanningskabels, want die liggen onder de grond', 'Bij grote bedrijven, want die regelen hun meters zelf', 'Op de kabels in de straat, want daar was lang ruimte genoeg'],
          answer: 'Op de kabels in de straat, want daar was lang ruimte genoeg',
          why: 'Een onderstation wordt goed bewaakt, ook als het oud is, want een storing daar raakt een hele stad. Van grote bedrijven krijgt de netbeheerder meetgegevens. In de straat was meten lang niet nodig. Met warmtepompen en zonnepanelen is dat veranderd, en juist daar weet hij dus het minst.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Drie soorten data',
          teach: [
            'Drie soorten data. Registratie: wat ligt waar, vastgelegd in het GIS, de registratie van het net op kaart: kabeltracés, kabeltypen, moffen (joints, de verbindingen tussen kabelstukken), stations en aansluitingen. Conditiedata: inspecties, metingen van partiële ontladingen (piepkleine vonkjes in verouderende isolatie), olieanalyse van transformatoren, storingshistorie. Belasting: metingen in onderstations, steeds vaker in MS- en LS-stations, en slimmemeterdata.\n\nRegistratie voedt ontwerp, conditie voedt vervanging, belasting voedt capaciteitsbesluiten.',
          ],
          why: [
            'Elke soort data beantwoordt een andere vraag: wat ligt waar, hoe gezond is het, hoe zwaar wordt het gebruikt. Voor een ontwerp, een vervanging en een uitbreiding heb je dus telkens een andere soort nodig.',
          ],
          simpler: [
            'Bij een auto horen verschillende soorten gegevens. Het kenteken en het type zeggen welke auto het is, de APK zegt in welke staat de auto is, en de kilometerteller zegt hoe zwaar de auto wordt gebruikt. Voor de vraag welke banden eronder moeten, heb je andere gegevens nodig dan voor de vraag wanneer de auto vervangen moet worden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'errors',
          title: 'Wat een GIS-fout kost',
          teach: [
            'De registratie is in decennia opgebouwd, deels uit papieren tekeningen. Typische fouten: kabeltype onbekend, een mof die niet geregistreerd is, een verkeerd tracé, een huis aan de verkeerde LS-kabel.\n\nDan moet de ontwerper ter plaatse kijken, vindt de graafploeg verrassingen en wordt het schakelplan herschreven. Elke verrassing kost dagen, en planners leren op elke klus speling te zetten. Je hoort het zo: “GIS zegt GPLK, de ploeg vond XLPE”: het register toont de oude kabel met papier en olie, in de grond ligt het nieuwere kunststof type.',
          ],
          why: [
            'Planners vertrouwen op de kaart en ontwerpen daarop. Klopt een kabeltype of tracé niet, dan blijkt dat pas als de ploeg gaat graven, en dan moeten ontwerp en schakelplan opnieuw.',
          ],
          simpler: [
            'Een navigatie-app met een oude kaart stuurt je gerust een straat in die allang is afgesloten. Je ontdekt het pas als je er staat, en dan moet je een andere route zoeken. Zo ontdekt een ploeg pas bij het graven dat de kabel anders ligt dan de registratie zegt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'asbuilt',
          title: 'De revisielus',
          model: { id: 'eng.gridops.data.asbuilt', after: 0 },
          teach: [
            'De lus die het erger maakt: na elke klus levert de ploeg revisietekeningen in, die laten zien wat er echt is gelegd. Komen die laat of onvolledig binnen, dan wordt het GIS met elke klus slechter, en de revisieachterstand wordt een verborgen wachtrij.\n\nLos het op bij de bron: maak revisie eenvoudig, met foto’s en een app, en sluit een klus pas als de tekeningen verwerkt zijn. Vraag: “Hoeveel weken revisiewerk ligt er te wachten?”',
          ],
          why: [
            'Elke klus die niet in de registratie komt, laat een verschil achter tussen kaart en net. De volgende klus bouwt op dat verschil voort, dus de afwijkingen stapelen zich op.',
          ],
          simpler: [
            'Een tuinier plant bollen en schrijft nergens op waar. In het najaar graaft de tuinier een nieuw bed en raakt de bollen kwijt, of vindt ze pas als de schop erin zit. Elke keer dat er niets wordt opgeschreven, wordt de kaart van de tuin slechter. Zo groeit een achterstand aan revisietekeningen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'twin',
          title: 'Digital twin en topologie',
          teach: [
            'Een digital twin is een verbonden rekenmodel van het net, topologie plus assetdata plus gemeten belasting, waarmee je belastingen berekent en schakelacties of nieuwe aansluitingen simuleert. Topologie is wat met wat verbonden is: welk huis aan welke kabel, welke kabel aan welk station.\n\nEen twin is zo goed als zijn topologie. Eén die rust op LS-aansluitingen die voor 85% kloppen, geeft voor hele straten verkeerde antwoorden over congestie.',
          ],
          why: [
            'Een model rekent uit hoe stroom zich over de verbindingen verdeelt. Zit er een verbinding verkeerd in, dan berekent het de belasting op de verkeerde kabel en klopt het antwoord voor de hele straat niet.',
          ],
          simpler: [
            'Op een metrokaart sluiten lijnen op elkaar aan. Is een overstap verkeerd getekend, dan stuurt de routeplanner reizigers over een verbinding die niet bestaat. Elk advies via die overstap klopt dan niet. Zo is een digital twin alleen zo goed als de verbindingen die erin staan.',
          ],
          ask: ['r2'],
        },
        {
          id: 'clean',
          title: 'Opschonen of repareren',
          teach: [
            'Experts discussiëren of je data in één groot project opschoont of repareert waar het pijn doet. Grote opschoonacties vervallen weer als de instroom niet klopt.\n\nSlimme meters kunnen laten zien welk huis aan welke kabel hangt, maar privacyregels beperken hoe netbeheerders die data mogen gebruiken, dus vaak per straat of station. Vraag: “Hoe compleet is de topologie, en hoe weten jullie dat?”',
          ],
          why: [
            'Fouten blijven binnenkomen zolang de bron ze maakt, bijvoorbeeld een revisie die verkeerd wordt ingevoerd. Een opschoonactie haalt de oude fouten weg, maar de nieuwe stromen er direct weer in.',
          ],
          simpler: [
            'Wie een natte vloer dweilt terwijl de kraan openstaat, is zo weer bezig. Het water blijft komen. Draai eerst de kraan dicht en dweil dan waar het pijn doet. Bij data is de kraan de plek waar de fouten ontstaan.',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio bereidt 1.000 klussen per jaar voor. Bij 25% loopt de werkvoorbereider tegen een datafout aan die een extra bezoek ter plaatse vraagt: een halve dag tijd van de werkvoorbereider en zo’n week vertraging.\n\nHet management stelt een project van twee jaar voor om alle GIS-data op te schonen.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Dat zijn 250 klussen per jaar: samen zo’n 125 dagen werkvoorbereiding, meer dan een halve voltijder, plus 250 klusweken vertraging. Het oplossen waard, maar niet blind.\n\nNeem de laatste 50 klussen met een datafout en sorteer de fouten per type: is het vooral LS-topologie, kabeltypen, of ontbrekende moffen? Los eerst de grootste één of twee op, daar waar ze gebruikt worden. Kijk ook naar de revisieachterstand: als tekeningen maanden liggen, is elke opschoning binnen een jaar weer weg.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “GIS zegt GPLK, de ploeg vond XLPE en een mof die niemand had geregistreerd. Schakelplan kan opnieuw.”',
      recall: [
        {
          q: 'Een ploeg repareert een stroomkabel en ziet dat er een ander type ligt dan op de digitale kaart staat. De reparatie lukt, en de volgende klus wacht al. Wat doet de ploeg?',
          options: ['Doorgaan, en het morgen op kantoor aan de planner vertellen', 'Doorgaan, en de kabel op de lijst voor de inspectie zetten', 'Eerst uitzoeken waarom de kaart niet klopt, dan doorgaan', 'Eerst het type en een foto in de app zetten, dan doorgaan'],
          answer: 'Eerst het type en een foto in de app zetten, dan doorgaan',
          why: 'Wie later een klus voorbereidt, kijkt op de kaart (het GIS) en niet in de grond. Staat daar de oude kabel nog, dan bestelt hij verkeerd materiaal. Morgen vertellen gaat vaak mis: de helft is dan vergeten. Nu, met de kabel in zicht, kost het een paar minuten. Waarom de kaart fout was, kan kantoor uitzoeken.',
        },
        {
          q: 'Volgende week gaat een ploeg een stroomkabel vervangen. Nu blijkt dat er een heel ander type kabel in de grond ligt dan op de kaart staat. Wat betekent dat meestal voor de klus?',
          options: ['De klus gaat niet door, en de klant moet opnieuw aanvragen', 'Het ontwerp en het schakelplan moeten over, dus de klus schuift op', 'De vergunning geldt niet meer, dus de gemeente moet opnieuw beslissen', 'De klus gaat gewoon door, en de ploeg lost het ter plekke op'],
          answer: 'Het ontwerp en het schakelplan moeten over, dus de klus schuift op',
          why: 'Het ontwerp en het materiaal waren gekozen voor de kabel op de kaart. Voor een ander type zijn andere moffen nodig (de verbindingsstukken tussen kabels), en soms een ander plan om veilig af te schakelen. Dat kost dagen, en de ploeg moet opnieuw worden ingepland.',
        },
        {
          q: 'Een computermodel van het stroomnet zegt dat de kabel in een straat overbelast is. De monteurs die daar vaak werken, herkennen dat niet. Wat is de meest waarschijnlijke oorzaak?',
          options: ['In het model hangen huizen aan de verkeerde kabel', 'De metingen in het model zijn een kwartier oud', 'Het computermodel rekent minder nauwkeurig dan een mens', 'Het model is te gedetailleerd, en daardoor in de war'],
          answer: 'In het model hangen huizen aan de verkeerde kabel',
          why: 'Een model telt het verbruik op van de huizen die volgens de kaart aan een kabel zitten. Zitten er in het model twintig huizen te veel aan, dan lijkt die kabel overbelast terwijl er niets aan de hand is. De rekensom klopt dan, maar het plaatje niet.',
        },
        {
          q: 'Een netbeheerder heeft een half jaar lang alle fouten uit de digitale kaart van zijn kabels gehaald. Een jaar later staan er weer net zoveel fouten in. Wat is de meest waarschijnlijke oorzaak?',
          options: ['Het team had langer fouten uit de kaart moeten halen', 'Oude papieren tekeningen zijn niet goed over te nemen', 'Na nieuwe klussen wordt de kaart nog slecht bijgewerkt', 'Slimme meters zetten verkeerde gegevens op de kaart'],
          answer: 'Na nieuwe klussen wordt de kaart nog slecht bijgewerkt',
          why: 'Opschonen haalt de oude fouten weg, maar verandert niets aan hoe ze ontstaan. Zolang ploegen na een klus de kaart niet goed bijwerken, komen er elke week nieuwe bij. Pak dus het moment aan waarop de fout ontstaat: het einde van de klus.',
        },
        {
          q: 'Een netbeheerder bewaart drie soorten gegevens over zijn kabels. Voor welke vraag heb je welke gegevens nodig?',
          kind: 'match',
          pairs: [
            ['Waar de kabel ligt en welk type het is', 'Hoe bereid ik een klus aan deze kabel voor?'],
            ['Hoe goed of slecht de kabel eraan toe is', 'Moet deze kabel binnenkort worden vervangen?'],
            ['Hoeveel stroom er door de kabel loopt', 'Kan er nog een nieuwe klant op deze kabel?'],
          ],
          why: 'Ontbreekt één soort gegevens, dan wordt juist dat ene besluit gokwerk. Weet je waar de kabel ligt maar niet hoe zwaar hij belast is, dan kun je wel een klus voorbereiden, maar geen nieuwe klant een eerlijk antwoord geven.',
        },
      ],
      practice: [
        {
          q: 'In het kaartsysteem van een netbeheerder (GIS) staat waar elke kabel ligt. Na elke klus moet dat worden bijgewerkt. Wat helpt om die kaart kloppend te houden? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De tekeningen een kwartaal laten liggen en dan in één keer verwerken', 'Revisie eenvoudig maken, met foto’s en een app', 'Ploegen een eigen kaart laten bijhouden', 'Een klus pas sluiten als de tekeningen verwerkt zijn'],
          answers: ['Revisie eenvoudig maken, met foto’s en een app', 'Een klus pas sluiten als de tekeningen verwerkt zijn'],
          why: 'Wat makkelijk is, gebeurt, en wat nodig is om de klus te sluiten, blijft niet liggen. Na een kwartaal weet niemand meer precies hoe het lag. Eigen kaarten van ploegen ziet de volgende ontwerper niet.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder en helpt de werkvoorbereiding versnellen: van een ontwerp een klus maken die ploegen kunnen bouwen. De werkvoorbereiders zeggen: “De helft van onze tijd gaat op aan data checken.”',
        ask: 'Wat vraag of doe je eerst?',
        model: 'Ik zou met ze twintig recente klussen doorlopen: wat checkten ze, wat bleek fout, en hoe lang kostte het? Daarna vraag ik hoe groot de revisieachterstand is en wie eigenaar is van het corrigeren van het GIS. Dan weten we of het probleem oude data is, nieuwe data die fout binnenkomt, of allebei.',
        rubric: [
          'Maakt van “de helft van onze tijd” een steekproef van echte klussen',
          'Vraagt naar de revisieachterstand en de instroom van nieuwe fouten',
          'Vraagt wie eigenaar is van het corrigeren van de data',
        ],
      },
      sayIt: 'Leg een klantmanager in 60 seconden uit waarom slechte netdata de planning bij een netbeheerder vertraagt.',
      terms: [
        { term: 'GIS', def: 'De registratie van het net op kaart: tracés, typen, moffen, stations en aansluitingen.' },
        { term: 'Conditiedata', def: 'Inspecties, metingen en storingshistorie die laten zien hoe gezond een asset is.' },
        { term: 'Revisie', def: 'Na een klus vastleggen wat er echt is aangelegd, zodat de registratie klopt.' },
        { term: 'Revisieachterstand', def: 'Ingeleverde revisietekeningen die nog niet in het GIS verwerkt zijn: een verborgen wachtrij die de data slechter maakt.' },
        { term: 'Digital twin', def: 'Een verbonden model van het net en de belasting, om mee te rekenen en te simuleren.' },
        { term: 'Topologie', def: 'Wat in het net met wat verbonden is: welk huis aan welke kabel, welke kabel aan welk station.' },
      ],
    },
    {
      id: 'eng.gridops.promise',
      gist: 'Voor de werkvoorraad geldt doorlooptijd = werkvoorraad / doorstroom; beloof een datum op gemeten doorstroom, niet op hoop.',
      title: 'Werkvoorraad en eerlijke datums',
      pre: [
        {
          q: 'Een aansluitafdeling heeft 400 orders onderhanden en maakt er 20 per week af. Hoe lang wacht een nieuwe order ongeveer, als de volgorde van binnenkomst geldt?',
          options: ['Ongeveer 2 weken', 'Ongeveer 6 weken', 'Ongeveer 20 weken', 'Ongeveer 60 weken'],
          answer: 'Ongeveer 20 weken',
          why: 'Bij 20 per week afgerond betekent een voorraad van 400 orders dat een nieuwe order zo’n 20 weken wacht: de doorlooptijd is de werkvoorraad gedeeld door wat er per week afkomt.',
        },
      ],
      parts: [
        {
          id: 'queues',
          title: 'Twee wachtrijen',
          model: { id: 'eng.gridops.promise.queues', after: 0 },
          teach: [
            'Bij een netbeheerder wachten klanten in twee verschillende rijen. De wachtrij voor transportcapaciteit: wie wacht tot het net ruimte heeft. En de werkvoorraad (work stock): klussen die wel mogen, maar wachten op voorbereiding, ploegen of materiaal.\n\nDe eerste los je op met verzwaren en congestiemanagement, de tweede met flow. Wie ze op één hoop gooit, belooft datums die nergens op slaan.',
          ],
          why: [
            'De twee rijen wachten op iets anders: ruimte in het net of werk van mensen en materiaal. Een datum voor de ene rij zegt niets over de andere, dus een gezamenlijke belofte klopt voor geen van beide.',
          ],
          simpler: [
            'In een restaurant wacht je soms op een tafel en soms op het eten uit de keuken. Het zijn verschillende rijen, met een andere oorzaak en een andere oplossing: een groter terras of meer koks. Noem je een gast zomaar een wachttijd, dan klopt die voor geen van beide.',
          ],
          ask: ['r1'],
        },
        {
          id: 'little',
          title: 'Instroom, doorstroom en doorlooptijd',
          teach: [
            'Voor de werkvoorraad geldt de wet van Little: gemiddelde doorlooptijd = werkvoorraad / doorstroom (throughput), het aantal orders dat per week afkomt.\n\nDe les voor de planning: zolang de instroom (inflow), het aantal nieuwe orders per week, groter is dan de doorstroom, groeit de voorraad en daarmee de doorlooptijd. Harder werken helpt even; de verhouding tussen instroom en doorstroom beslist.',
          ],
          why: [
            'Het werk dat in huis ligt, verdwijnt in het tempo waarmee orders klaarkomen. Komen er meer binnen dan er afgaan, dan groeit de stapel, en elke nieuwe order staat achter meer werk.',
          ],
          simpler: [
            'Denk aan een badkuip met een afvoer. Loopt er in dezelfde tijd meer water in dan er wegloopt, dan stijgt het peil. Een nieuwe druppel moet dan langer wachten voordat die weg is. De kuip is de werkvoorraad, de kraan de instroom en de afvoer de doorstroom.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'date',
          title: 'Een eerlijke datum',
          teach: [
            'Een datum belooft je op gemeten doorstroom, niet op hoop. Kijk hoe lang vergelijkbare orders de afgelopen kwartalen echt duurden en noem een datum die je in zo’n acht op de tien gevallen haalt. Leverbetrouwbaarheid, het deel van de toegezegde datums dat gehaald wordt, zegt klanten meer dan een snelle belofte.\n\nDe regionale wachttijd in de Systeemcode werkt hetzelfde: per kwartaal bepaald uit de voorraad werk in die regio.',
          ],
          why: [
            'Echte doorlooptijden uit het verleden bevatten al het wachten en de herstelrondes die ook nu zullen voorkomen. Een datum op de beste dag laat die vertragingen weg en wordt dus vaak gemist.',
          ],
          simpler: [
            'Vraag een collega naar de reistijd naar kantoor, dan noemt die misschien de tijd van een lege weg. Betrouwbaarder is de tijd die de meeste dagen echt nodig is, met de drukte erbij. Zo noem je ook bij een order de duur die je meestal haalt, niet de beste.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'failure',
          title: 'Faalvraag',
          teach: [
            'Faalvraag (failure demand) is vraag die ontstaat doordat iets eerder misging: “Waar blijft mijn aansluiting?”, een onvolledige aanvraag die terugkomt, een datum die opnieuw moet. Bij veel aansluitafdelingen is dat een groot deel van de telefoontjes en mails.\n\nElke faalvraag kost tijd die niet naar echte orders gaat. Een eerlijke datum en een status die de klant zelf kan zien, halen veel van die vraag weg.',
          ],
          why: [
            'Een onduidelijke status of een gemiste datum zet klanten aan tot bellen. Die gesprekken kosten dezelfde mensen tijd als de orders zelf, dus de orders gaan trager en er komen weer meer vragen.',
          ],
          simpler: [
            'Bij een zwembad dat de openingstijden nergens ophangt, vragen bezoekers aan de balie steeds wanneer het open is. De medewerker is de hele dag bezig met antwoorden en komt niet toe aan het eigenlijke werk. Hang je de tijden bij de deur, dan verdwijnt de vraag zelf. Zo haalt een duidelijke status veel telefoontjes weg.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sequence',
          title: 'Volgorde en te veel starten',
          teach: [
            'Waar experts over discussiëren: welke volgorde in de werkvoorraad? De wachtrij voor capaciteit volgt de ACM-regels voor maatschappelijk prioriteren; binnen de werkvoorraad heeft de netbeheerder meer ruimte, maar moet hij klanten gelijk behandelen.\n\nEen typische fout: te veel orders tegelijk starten om iedereen het gevoel te geven dat er iets gebeurt. Vraag: “Hoeveel orders starten we per week, en hoeveel maken we er af?”',
          ],
          why: [
            'Starten gaat sneller dan afmaken, en elke gestarte order eet tijd van dezelfde ploegen. Met te veel orders tegelijk verdeelt die tijd zich over alles en komt niets snel klaar.',
          ],
          simpler: [
            'Een schilder die alle kamers tegelijk begint, zet in elke kamer een laag verf. Aan het eind van de dag is geen kamer af en kun je nergens in. Maakt de schilder een kamer eerst helemaal klaar, dan kun je die meteen gebruiken.',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio van Stedin heeft 1.320 aansluitorders in de werkvoorraad en maakt er 60 per week af. Er komen 70 per week binnen. Het verkoopteam belooft nieuwe klanten 18 weken.\n\nDe leverbetrouwbaarheid is gezakt naar 40%, en een kwart van de telefoontjes gaat over “waar blijft mijn aansluiting?”.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'De doorlooptijd is nu 22 weken, dus 18 weken beloven is een belofte die je meestal niet haalt. En de voorraad groeit met 10 orders per week: over een kwartaal is hij 1.450, en dan is de doorlooptijd zo’n 24 weken.\n\nStap één: beloof op gemeten doorlooptijd, en laat de klant de status zien. Dat haalt faalvraag weg en geeft tijd terug. Stap twee: vergroot de doorstroom waar de bottleneck zit, of het nu werkvoorbereiding of ploegen zijn. Stap drie: start niet meer orders dan je afmaakt.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “We beloven 18 weken, maar de voorraad zegt 22. Dan bellen ze ons over vier maanden toch weer.”',
      recall: [
        {
          q: 'Een afdeling heeft voortdurend 200 aanvragen liggen. Ze maakte er 10 per week af. Door betere voorbereiding zijn dat er nu 20 per week. Er liggen er nog steeds 200. Wat gebeurt er met de tijd die een aanvraag gemiddeld duurt?',
          options: ['Die verdubbelt, want er wordt twee keer zoveel werk gedaan', 'Die blijft gelijk, want er liggen nog evenveel aanvragen', 'Die halveert, want dezelfde stapel is twee keer zo snel weg', 'Die daalt met een kwart, want de mensen leren gaandeweg bij'],
          answer: 'Die halveert, want dezelfde stapel is twee keer zo snel weg',
          why: 'Eerst duurde het 200 : 10 = 20 weken voordat de stapel voor jouw aanvraag weg was, nu 200 : 20 = 10 weken. Deze regel heet de wet van Little: de wachttijd is wat er ligt, gedeeld door wat er per week af komt.',
        },
        {
          q: 'Een klant heeft zijn offerte getekend, en de kabel naar zijn bedrijf is eenvoudig werk. Alleen is het stroomnet in zijn gebied vol. In welke rij staat hij?',
          options: ['Bij het werk dat op een vrije ploeg wacht', 'Bij de klanten die op ruimte in het net wachten', 'Bij de klanten van wie nog papieren ontbreken', 'Bij de aanvragen die nog een offerte krijgen'],
          answer: 'Bij de klanten die op ruimte in het net wachten',
          why: 'Kijk wat er ontbreekt: niet de offerte, niet de papieren en niet de ploeg, maar ruimte op het net. Die komt er pas als het net wordt versterkt, of als andere klanten op drukke uren minder gebruiken. Meer ploegen helpen hem dus niet direct.',
        },
        {
          q: 'Bij een netbeheerder komen al maanden 55 orders per week binnen, en er gaan er 50 per week klaar de deur uit. Wat gebeurt er met de doorlooptijd van een order?',
          options: ['Die blijft gelijk, de ploegen houden het bij', 'Die daalt langzaam doordat ploegen leren', 'Die wordt steeds langer zolang dat zo blijft', 'Die stijgt één keer en blijft daarna gelijk'],
          answer: 'Die wordt steeds langer zolang dat zo blijft',
          why: 'Elke week liggen er vijf orders meer te wachten. Een nieuwe order sluit achteraan, dus hij wacht steeds langer dan de vorige. Dat stopt pas als er evenveel uitgaat als er binnenkomt.',
        },
        {
          q: 'Een klant vraagt wanneer zijn aansluiting klaar is. Het is zwaarder werk dan de meeste orders, en het is dit jaar drukker dan vorig jaar. Waar baseer je een datum op die je waarschijnlijk haalt?',
          options: ['Hoelang vergelijkbare orders de laatste kwartalen duurden', 'Hoelang een gemiddelde order vorig jaar duurde', 'Hoeveel uren werk er voor deze order zijn gepland', 'Hoeveel weken er zijn tot de klant stroom nodig heeft'],
          answer: 'Hoelang vergelijkbare orders de laatste kwartalen duurden',
          why: 'Een gemiddelde van alle orders telt veel lichter werk mee, uit een rustiger jaar. De geplande uren tellen het wachten tussen de stappen niet mee, en daar zit vaak de meeste tijd. Kies een datum die je in zo’n acht op de tien vergelijkbare gevallen haalt, dan hoeft de klant niet te bellen.',
        },
        {
          q: 'Een afdeling voor stroomaansluitingen verdrinkt in telefoontjes en mails. Sommige waren niet nodig geweest als het eerder goed was gegaan. Welke? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een klant die een zwaardere aansluiting wil', '“Waar blijft mijn aansluiting?”', 'Een klant die gaat verhuizen en daar ook stroom wil', 'Een aanvraag die terugkomt omdat er iets ontbrak', 'Een klant die opnieuw een datum moet krijgen'],
          answers: ['“Waar blijft mijn aansluiting?”', 'Een aanvraag die terugkomt omdat er iets ontbrak', 'Een klant die opnieuw een datum moet krijgen'],
          why: 'Dit heet faalvraag: werk dat alleen bestaat doordat iets eerder misging. Een klant die op tijd bericht krijgt, hoeft niet te bellen. Een klant die verhuist of groeit, heeft gewoon een nieuwe wens; dat werk hoort erbij.',
        },
        {
          q: 'Het net heeft ruimte, maar de ploegen van een netbeheerder hebben te veel klussen. Hij wil klussen in dezelfde straat samen doen, ook als de ene klant later aanvroeg dan de andere. Waar moet hij zich dan aan houden?',
          options: ['Aan de landelijke voorrang: een ziekenhuis gaat voor een winkel', 'Aan gelijke behandeling: dezelfde regel geldt voor alle klanten', 'Aan de volgorde: wie het eerst aanvroeg, wordt het eerst geholpen', 'Aan de omvang: de aansluiting met het meeste vermogen gaat voor'],
          answer: 'Aan gelijke behandeling: dezelfde regel geldt voor alle klanten',
          why: 'De landelijke voorrangsregels zijn er voor als het nét vol is, en hier heeft het ruimte. Zijn de ploegen de bottleneck, dan mag hij klussen per straat bundelen, als hij die regel voor iedereen toepast. Eén klant voortrekken omdat hij hard belt of groot is, mag niet.',
        },
      ],
      practice: [
        {
          q: 'Een klant vraagt wanneer zijn aansluiting klaar is. Je wilt een eerlijke datum geven en ervan leren. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Kijk hoe lang vergelijkbare orders de afgelopen kwartalen echt duurden',
            'Noem een datum die je in zo’n acht op de tien gevallen haalt',
            'Laat de klant tot die datum de status van zijn order zelf zien',
            'Meet achteraf hoeveel van de toegezegde datums gehaald zijn',
          ],
          why: 'Een datum baseer je op gemeten doorlooptijd, liefst met een status die de klant zelf ziet. Achteraf meet je de leverbetrouwbaarheid, zodat je ervan leert.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De directeur klantenservice wil een campagne: “Binnen 18 weken aangesloten!” De werkvoorraad is 22 weken en groeit.',
        ask: 'Wat zeg je?',
        model: 'Ik snap de wens, maar met deze voorraad halen we 18 weken bijna nooit, en elke gemiste belofte komt terug als telefoontje. Ik zou eerst instroom en doorstroom gelijk trekken en de datum baseren op wat we meten. Wat kunnen we per week afmaken, waar zit de bottleneck, en kunnen klanten hun status zelf zien?',
        rubric: [
          'Rekent de belofte na tegen werkvoorraad en doorstroom',
          'Noemt faalvraag als gevolg van gemiste beloftes',
          'Stelt voor datums te baseren op gemeten doorlooptijd en de bottleneck aan te pakken',
        ],
      },
      sayIt: 'Leg een accountmanager in 60 seconden uit waarom een klant op capaciteit en een klant in de werkvoorraad een ander verhaal krijgen, en hoe je een eerlijke datum noemt.',
      terms: [
        { term: 'Werkvoorraad', def: 'Klussen die mogen worden uitgevoerd maar wachten op voorbereiding, ploegen of materiaal.' },
        { term: 'Instroom', def: 'Het aantal nieuwe orders per week of kwartaal.' },
        { term: 'Wet van Little', def: 'Doorlooptijd = WIP / throughput, gemiddeld genomen.' },
        { term: 'Leverbetrouwbaarheid', def: 'Het deel van de toegezegde datums dat gehaald wordt.' },
        { term: 'Faalvraag', def: 'Vraag die ontstaat doordat iets eerder misging, zoals “waar blijft mijn aansluiting?”.' },
      ],
    },

    // ── Onderwerp 2: Werk in het veld ──
    {
      id: 'eng.gridops.workload',
      gist: 'Als het werk de capaciteit overstijgt, is de vraag niet of werk wacht maar welk: veiligheid en wettelijke plichten gaan voor.',
      title: 'De opgave van de energietransitie',
      pre: [
        {
          q: 'Nederlandse netbeheerders verhogen hun investeringen snel. Wat beperkt meestal hoeveel werk er echt gebeurt?',
          options: ['Geld, de budgetten zijn te klein', 'Monteurs en werkvoorbereiders', 'Te weinig vraag van klanten', 'Goedkeuring van plannen door de ACM voor monteurs'],
          answer: 'Monteurs en werkvoorbereiders',
          why: 'De budgetten zijn harder gegroeid dan het aantal gekwalificeerde mensen dat het werk kan voorbereiden en bouwen.',
        },
      ],
      parts: [
        {
          id: 'scale',
          title: 'Opgave en tekort aan mensen',
          teach: [
            'Warmtepompen, elektrische auto’s, zonnepanelen en de elektrificatie van de industrie betekenen dat veel wijken en MS-strengen (kabelroutes uit een onderstation) verzwaring nodig hebben: een zwaardere kabel, een extra transformator of een nieuw station. Dat komt bovenop nieuwe aansluitingen en het vervangen van oude assets.\n\nDe investeringsplannen van eind 2025 gaan tot zo’n 15 miljard euro per jaar, maar ruim 400 van de ruim 900 grotere projecten lopen al later dan gepland. Geld is zelden de grens; mensen wel.',
            'Netbeheer Nederland schat dat netbeheerders en aannemers tot 2030 zo’n 30.000 technici extra nodig hebben; met een opschalingsplan (eind 2025) willen ze er 5.000 extra werven. De cijfers verschillen per bron, de richting niet.\n\nIntussen is er in veel regio’s netcongestie: op piekmomenten zou het net meer moeten dragen dan veilig kan. Grote nieuwe of grotere aansluitingen komen dan op een wachtrij voor transportcapaciteit, tot de verzwaring klaar is.',
          ],
          why: [
            'Elk nieuw apparaat zoals een warmtepomp of laadpaal trekt stroom door dezelfde kabels. Kabels en stations zijn gebouwd voor de oude belasting, dus waar die samen te hoog wordt, moet er letterlijk meer koper in de grond.',
            'Verzwaren kan alleen met geschoolde mensen, en die zijn niet snel te kweken. Zolang de vraag naar werk sneller groeit dan het aantal handen, loopt het werk achter en komen klanten in de wachtrij.',
          ],
          simpler: [
            'Een schoolkantine is gebouwd voor de leerlingen van vroeger. Eten er nu veel meer kinderen, dan zit de kantine vol en groeit de rij, tot de kantine groter is gemaakt. Zo is het ook met een straat vol warmtepompen en laadpalen: de kabel van toen is te smal, dus er komt een zwaardere in de grond.',
            'Een bakkerij die ineens veel meer broden moet leveren, kan niet meteen meer bakkers inzetten, want bakken leer je niet zomaar. De oven en het deeg zijn er, maar zonder handen blijft de rij voor de toonbank groeien. Zo is het ook bij het net.',
          ],
          ask: ['r4'],
        },
        {
          id: 'priority',
          title: 'Wat eerst als het niet past',
          teach: [
            'Als het werk de capaciteit overstijgt, is de vraag niet of werk wacht, maar welk. Veiligheid en wettelijke plichten eerst.\n\nVoor de wachtrij geldt standaard: wie eerst komt, eerst maalt. Met maatschappelijk prioriteren mogen projecten die congestie verlichten voor, dan veiligheid (zoals ziekenhuizen, hulpdiensten en defensie), dan basisbehoeften (zoals wonen en onderwijs). De rechter vernietigde het eerste kader in maart 2025; het herziene kader houdt die volgorde, en sinds 1 juli 2026 is er één wachtrij voor klein- en grootverbruik.',
          ],
          why: [
            'Zonder regel gaat het werk in volgorde van binnenkomst, en dan kan een klein klusje een gevaarlijke storing blokkeren. Een uitgesproken regel zet gevaar en wettelijke plicht voorop en maakt de keuze uitlegbaar.',
          ],
          simpler: [
            'Een ambulance met zwaailicht krijgt voorrang, ook al stond een andere auto eerder bij het kruispunt. Zonder zo’n regel bepaalt alleen de volgorde van aankomst wie gaat. Bij het werk van een netbeheerder werkt het net zo: gevaar en wettelijke plichten gaan voor, de rest volgt in een uitlegbare volgorde.',
          ],
          ask: ['r3', 'r0'],
        },
        {
          id: 'bundling',
          title: 'Bundelen in één straat',
          teach: [
            'Bundelen: open een straat één keer en doe alles erin: LS-verzwaring, nieuwe aansluitingen, oude kabel vervangen, soms ook gasleidingen en werk van de gemeente.\n\nDat scheelt graven, schakelen, vergunningen en overlast voor bewoners. De prijs is meer afstemming en een langere aanloop om iedereen op één lijn te krijgen. Een typische fout: de vergunning van één partij is te laat en de hele bundel wacht.',
          ],
          why: [
            'Een straat openleggen kost vaste moeite: afzetten, vergunningen, schakelen en overlast voor bewoners. Doe je alle klussen in één keer, dan betaal je die vaste moeite maar één keer in plaats van bij elke klus opnieuw.',
          ],
          simpler: [
            'Wie boodschappen nodig heeft, loopt niet voor elk product apart naar de winkel. Je maakt een lijstje en haalt alles tegelijk. De rit zelf kost tijd, dus die deel je met alles wat op het lijstje staat. Zo scheelt het ook als je een straat opent en alle klussen tegelijk doet.',
          ],
          ask: ['r1'],
        },
        {
          id: 'standard',
          title: 'Standaardontwerpen en handwerktijd',
          teach: [
            'Een standaardontwerp is een vast ontwerp voor een veelvoorkomend geval: een standaard MS-station, standaard LS-uitleg, standaard schakelplannen. Minder ontwerp per klus, snellere controle, eenvoudiger opleiden, inkoop in bulk.\n\nEngineers zeggen dat elke situatie anders is. Het antwoord: een standaard voor de 80%, een duidelijke route voor uitzonderingen. En let op de handwerktijd: als 50% van de dag van een monteur echt werk is en dat stijgt naar 60%, krijg je 20% meer output.',
          ],
          why: [
            'Een standaardontwerp is al eens volledig doorgerekend en gecontroleerd. Bij elke volgende klus hoeft niemand het ontwerp opnieuw te bedenken of te toetsen, en weten monteurs wat ze kunnen verwachten.',
          ],
          simpler: [
            'Een kast uit een bouwpakket heeft telkens dezelfde onderdelen en dezelfde handleiding. Wie zo’n kast heeft gebouwd, maakt de volgende sneller en zonder na te denken. Een kast naar maat is mooi, maar elke keer opnieuw ontwerpen kost veel tijd. Zo werkt een standaard voor veelvoorkomende klussen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een regio heeft 120 monteurs met elk 1.300 productieve uren per jaar. Het portfolio voor volgend jaar vraagt 210.000 uur. De regiodirecteur wil alle congestieprojecten dit jaar starten.\n\nDe capaciteit is 156.000 uur. Dat is 54.000 uur te weinig, zo’n 26% van de vraag.\n\nDe hefbomen: handwerktijd van 50% naar 60% van de dag geeft 20% meer, zo’n 31.000 uur. Bundelen en standaardontwerpen schelen misschien nog 10% op het verzwaringswerk. Ook dan blijft er een gat, dus de directeur moet openlijk kiezen, met de prioriteitsregels, welke projecten volgend jaar starten, en klanten eerlijk informeren. Alles starten betekent weinig afmaken.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Dit lossen we niet op met werven alleen. Als we die straat openleggen, doen we alles in één keer.”',
      recall: [
        {
          q: 'Een regio start alle congestieprojecten tegelijk, terwijl de monteursuren tekortschieten. Wat is daarvan het meest waarschijnlijke gevolg?',
          options: ['Het werk komt sneller klaar, omdat monteurs meer tegelijk doen', 'De prioriteitsregels vervallen, omdat er geen keuze meer nodig is', 'Weinig komt af: veel is gestart, maar niets komt snel klaar', 'Het werk wordt goedkoper door de bundeling'],
          answer: 'Weinig komt af: veel is gestart, maar niets komt snel klaar',
          why: 'Starten is niet afmaken. Zijn er te weinig uren, dan blijft veel half liggen; kiezen welke projecten volgend jaar starten, met de prioriteitsregels, levert meer af.',
        },
        {
          q: 'In één straat moeten de stroomkabel, de waterleiding en het riool worden vervangen. De partijen willen dat in één keer doen. Wat is daarvan het grootste nadeel?',
          options: ['Hogere kosten voor monteurs, omdat het werk tegelijk gebeurt', 'Meer afstemming en een langere aanloop', 'Meer onderbrekingen voor klanten', 'Er zijn meer monteurs nodig voor de veiligheid'],
          answer: 'Meer afstemming en een langere aanloop',
          why: 'Alle partijen moeten het eens worden over ontwerp, geld en datum, en de traagste bepaalt het begin. Daar staat veel tegenover: de straat gaat één keer open en bewoners hebben één keer last.',
        },
        {
          q: 'Een netbeheerder wil voor elke klus hetzelfde basisontwerp gebruiken. “Dat werkt niet, want elke situatie is anders”, zeggen de technici. Wat is het beste antwoord?',
          options: ['Maak dan ook voor de bijzondere klussen een vast basisontwerp', 'Laat het basisontwerp los in drukke steden en op het platteland', 'Laat de regio’s dan hun eigen basisontwerp kiezen', 'Gebruik het voor de 80% gewone klussen, en regel de rest apart'],
          answer: 'Gebruik het voor de 80% gewone klussen, en regel de rest apart',
          why: 'De technici hebben gelijk over een deel van de klussen, maar de meeste lijken sterk op elkaar. Met een vast ontwerp daarvoor houd je tijd over voor de bijzondere. Zou je de standaard schrappen om die paar uitzonderingen, dan begint elke klus weer bij nul.',
        },
        {
          q: 'Een netbeheerder heeft meer werk dan zijn ploegen aankunnen. Waarom legt hij vooraf in regels vast welk werk voorgaat?',
          options: ['Zodat niet de klant voorgaat die het hardst duwt', 'Omdat het de totale hoeveelheid werk in de regio verkleint', 'Zodat monteurs zelf hun klussen per week kiezen', 'Omdat klanten dan niet meer klagen bij de netbeheerder'],
          answer: 'Zodat niet de klant voorgaat die het hardst duwt',
          why: 'Er blijft hoe dan ook werk liggen. Zonder regels gaat de klant voor die het vaakst belt, ook als ander werk meer oplevert. Met regels kun je uitleggen waarom iemand wacht. Het werk wordt er niet minder van, en klachten blijven er ook.',
        },
        {
          q: 'Welke ontwikkelingen vragen om meer verzwaring en nieuwe aansluitingen op het net? Kies alles wat past.',
          kind: 'all',
          options: ['Meer warmtepompen in woonwijken', 'Een daling van het aantal nieuwe aansluitingen', 'Meer elektrische auto’s en laadpleinen', 'Elektrificatie van de industrie'],
          answers: ['Meer warmtepompen in woonwijken', 'Meer elektrische auto’s en laadpleinen', 'Elektrificatie van de industrie'],
          why: 'Warmtepompen, elektrische auto’s, zonnepanelen en de elektrificatie van de industrie vragen allemaal om meer net. Een dalend aantal nieuwe aansluitingen zou het werk juist verkleinen, maar dat is niet wat er gebeurt.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder heeft meer werk dan zijn monteurs aankunnen. Wat levert elke maatregel op?',
          kind: 'match',
          pairs: [
            ['Bundelen', 'Eén keer graven, schakelen en vergunnen'],
            ['Standaardontwerp', 'Minder ontwerpwerk per klus en snellere controle'],
            ['Meer handwerktijd (minder rijden en wachten)', 'Meer werk met dezelfde mensen'],
            ['Prioriteitsregels', 'Een uitlegbare keuze welk werk moet wachten'],
          ],
          why: 'Je kunt het tekort van twee kanten kleiner maken. Bundelen, een standaardontwerp en minder wachten zorgen dat hetzelfde werk minder uren kost. Wat dan nog overblijft, moet wachten, en met vaste regels kun je aan een klant uitleggen waarom.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Een regiomanager zegt: “De directie wil alle congestieprojecten dit jaar gestart hebben. Kun jij ons helpen dat te plannen?”',
        ask: 'Wat vraag je?',
        model: 'Graag. Eerst: hoeveel uur van monteurs en werkvoorbereiders vragen deze projecten, en hoeveel hebben we als storingen en aansluitingen gedekt zijn? Welke prioriteitsregels gelden als het niet past? En welke projecten liggen in dezelfde gebieden, zodat we kunnen bundelen en standaardontwerpen gebruiken?',
        rubric: [
          'Vergelijkt de benodigde uren met de beschikbare capaciteit',
          'Vraagt naar de prioriteitsregels als het niet past',
          'Zoekt naar bundelen en standaardontwerpen',
        ],
      },
      sayIt: 'Leg een vriend in 60 seconden uit waarom netbeheerders niet gewoon iedereen sneller kunnen aansluiten.',
      terms: [
        { term: 'Verzwaring', def: 'Het net sterker maken: een zwaardere kabel, een extra trafo of een nieuw station.' },
        { term: 'Netcongestie', def: 'Op piekmomenten is de vraag naar transport groter dan het net veilig kan dragen.' },
        { term: 'Wachtrij', def: 'De lijst klanten die wachten op transportcapaciteit, standaard op volgorde van binnenkomst. Elders ook elke rij klussen die op hun beurt wachten.' },
        { term: 'Maatschappelijk prioriteren', def: 'Regels van de ACM waarmee netbeheerders maatschappelijk belangrijke projecten voorrang geven in de wachtrij.' },
        { term: 'Bundelen', def: 'Meerdere klussen in één straat of onderbreking combineren, zodat je één keer graaft en schakelt.' },
        { term: 'Standaardontwerp', def: 'Een vast ontwerp voor een veelvoorkomende situatie, zodat een klus weinig ontwerpwerk vraagt.' },
      ],
    },
    {
      id: 'eng.gridops.switching',
      gist: 'Een schakelplan is een stap-voor-stap-script in vaste volgorde, volgens de vijf veiligheidsregels: vrijschakelen, beveiligen tegen herinschakelen, spanningsloosheid vaststellen, aarden en kortsluiten, afschermen.',
      title: 'Schakelplannen',
      pre: [
        {
          q: 'Voor veel klussen aan stroomkabels moet eerst de stroom eraf. De ploeg staat klaar, het materiaal ligt er, en toch wacht zo’n klus vaak weken. Waar meestal op?',
          options: ['Op een nieuwe kabel, die uit het centrale magazijn moet komen', 'Op een tweede ploeg van een aannemer, die nog elders bezig is', 'Op een monteur die mag afschakelen, en een moment dat het kan', 'Op geld voor het materiaal, en voor de rekening van de aannemer'],
          answer: 'Op een monteur die mag afschakelen, en een moment dat het kan',
          why: 'Afschakelen mag alleen een schakelmonteur: iemand die daar schriftelijk voor is aangewezen. Daar zijn er weinig van. Bovendien kan de stroom er niet zomaar af: andere kabels moeten het werk dan overnemen. Mensen en momenten zijn daardoor schaarser dan ploegen of kabel.',
        },
      ],
      parts: [
        {
          id: 'script',
          title: 'Het schakelplan als script',
          teach: [
            'Een schakelplan is het stap-voor-stap-script om een deel van het net uit bedrijf te nemen, veilig te maken om aan te werken, en terug te brengen.\n\nElke stap zegt welke schakelaar, in welk station, open of dicht, door wie, in welke volgorde, en wat je daarna controleert. Volgorde telt: de verkeerde volgorde kan klanten laten uitvallen, of een schakelaar een stroom laten onderbreken waarvoor hij niet gebouwd is. Een lastscheider mag normale belastingstroom onderbreken; een scheider mag alleen open als er geen stroom loopt.',
          ],
          why: [
            'Schakelaars in een station kunnen niet allemaal hetzelfde: een lastscheider onderbreekt stroom, een scheider niet. Daarom staat de volgorde vooraf op papier, zodat niemand ter plekke hoeft te bedenken wat veilig kan.',
          ],
          simpler: [
            'Een schutsluis heeft deuren die pas open mogen als het water aan beide kanten even hoog staat. Open je de verkeerde deur te vroeg, dan stort het water door. Daarom ligt de volgorde van handelingen vast. Zo werkt ook het schakelplan: het zegt welke schakelaar wanneer open mag.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rules',
          title: 'De vijf veiligheidsregels',
          teach: [
            'Elk plan volgt de vijf veiligheidsregels (NEN-EN 50110): vrijschakelen; beveiligen tegen herinschakelen met een slot en een label; spanningsloosheid vaststellen met een geteste spanningzoeker; aarden en kortsluiten; naastgelegen delen onder spanning afschermen.\n\nAarden komt pas nadat de meting heeft bewezen dat het deel spanningsloos is. Het verbindt de geleiders met aarde en met elkaar, zodat per ongeluk inschakelen de beveiliging laat aanspreken in plaats van de ploeg te raken.',
          ],
          why: [
            'Elke regel sluit een weg af waarlangs spanning terug kan komen of een monteur ermee in aanraking kan komen. Het aarden zorgt dat een vergissing de beveiliging laat afslaan in plaats van iemand te raken.',
          ],
          simpler: [
            'Wie een keukenmixer wil schoonmaken, trekt eerst de stekker eruit, legt de mixer zo neer dat niemand de stekker erin kan steken, controleert dat de motor echt stilstaat en haalt dan pas het mes eruit. Elke stap sluit een manier af waarop het mis kan gaan. Zo werken de veiligheidsregels bij het net.',
          ],
          ask: ['r0'],
        },
        {
          id: 'roles',
          title: 'Normen en rollen: IV en WV',
          teach: [
            'In Nederland volgt het werk NEN 3140 voor laagspanning en NEN 3840 voor hoogspanning (boven 1 kV, dus ook MS); netbeheerders werken daarbovenop met hun sectorregels, de BEI.\n\nDe IV (installatieverantwoordelijke) is verantwoordelijk voor de installatie en geeft toestemming om eraan te werken. De WV (werkverantwoordelijke) leidt de klus ter plaatse en is verantwoordelijk voor de veiligheid van de ploeg. Iedereen die schakelt, is schriftelijk aangewezen.',
          ],
          why: [
            'Wie weet in welke toestand de installatie is, geeft toestemming; wie ter plekke staat, bewaakt de ploeg. Door die twee taken te splitsen controleert de ene persoon wat de andere beslist.',
          ],
          simpler: [
            'In een groot kantoor beheert de gebouwbeheerder de technische ruimte en geeft de sleutel pas als het veilig is. De monteur die binnen werkt, leidt de klus en let op de collega’s. Zo houden de beheerder en de monteur elkaar scherp: de beheerder kijkt naar de installatie, de monteur naar de ploeg.',
          ],
          ask: ['r3'],
        },
        {
          id: 'approval',
          title: 'De goedkeuringsketen',
          teach: [
            'De goedkeuringsketen. Een werkvoorbereider of schakelspecialist schrijft het plan; een tweede bevoegde persoon controleert het. Het bedrijfsvoeringscentrum geeft het vrij en zet het in de schakelagenda. Klanten die zonder stroom komen, krijgen vooraf bericht.\n\nOp de dag voert de schakelmonteur elke stap uit en meldt die aan het bedrijfsvoeringscentrum, dat zo zijn actuele beeld van het net klopt. Een stap gedaan maar niet gemeld is een klassiek bijna-ongeval: het beeld klopt niet meer met het net.',
          ],
          why: [
            'Een schrijver ziet de eigen fouten slecht, dus een tweede persoon controleert. Het bedrijfsvoeringscentrum geeft vrij omdat het al het werk in het net overziet, en door terugmelden blijft het beeld in het centrum gelijk aan het net.',
          ],
          simpler: [
            'Op een krantenredactie schrijft een journalist een stuk, maar een eindredacteur leest het voordat het naar de drukker gaat. De drukker print pas na akkoord en meldt dat de krant gedrukt is. Zo weet iedereen op elk moment wat er klaar is, en glipt een fout er minder snel doorheen.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'bottleneck',
          title: 'Schakelen als bottleneck',
          teach: [
            'Waarom het een bottleneck wordt: weinig monteurs mogen schakelen, het bedrijfsvoeringscentrum kan maar een beperkt aantal geplande schakelklussen per dag aan, en onderbrekingen moeten aangekondigd worden. Ploeg klaar, materiaal op locatie, geen schakelmoment tot week 14.\n\nOplossingen: klussen bundelen in één onderbreking, standaardplannen voor standaardsituaties, meer schakelpersoneel opleiden, schakelmomenten net zo serieus plannen als ploegen. Vraag een planner: “Wanneer is het schakelplan goedgekeurd, vergeleken met de datum van de klus?”',
          ],
          why: [
            'De doorvoer van een keten is zo groot als de smalste stap. Mogen maar weinig mensen schakelen, dan kunnen er alleen zoveel klussen per dag door, ook al staan er genoeg ploegen en materiaal klaar.',
          ],
          simpler: [
            'Giet je water uit een fles met een smalle hals, dan komt er maar een beperkte stroom uit, hoe groot de fles ook is. Meer water erin of een sterkere arm helpt niet. Zo is het ook met schakelen: ploegen en materiaal zijn de fles, de schakelmomenten de hals.',
          ],
          example: {
            kind: 'worked',
            text: 'Een regio heeft 6 schakelmonteurs. Voor gepland werk doet elk 2 schakelklussen per dag, 4 dagen per week; de vijfde dag is storingsdienst. Het komende kwartaal (12 weken) staan er 700 klussen in de planning die een deel van het net uit bedrijf vragen. Elke klus vraagt 2 schakelmomenten: één om uit te schakelen, één om terug te schakelen.\n\nDe capaciteit is 576 schakelmomenten. De vraag is 1.400, ruim twee keer zo veel (2,4 keer). Het kwartaalplan kan zo niet, wat de ploegen ook doen.\n\nBij 1.400 gevraagde en 576 beschikbare schakelmomenten maak je schakelen de beperking in de planning, zodat ploegen op schakelmomenten worden ingepland en niet andersom. Zoek klussen op dezelfde delen van het net; elk paar dat één onderbreking deelt, scheelt 2 momenten. En kies openlijk welke klussen naar het volgende kwartaal gaan.',
            split: 'Bij 1.400 gevraagde en 576 beschikbare schakelmomenten maak je schakelen de beperking',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “De ploeg staat er, de trafo staat er, maar er is geen schakelmoment tot week 14.”',
      recall: [
        {
          q: 'Voor veilig werken aan een stroomkabel zijn er vijf vaste regels. De eerste drie zijn, door elkaar: de schakelaars op slot zetten, meten of er echt geen spanning meer op staat, en de kabel aan alle kanten uitschakelen. In welke volgorde moet dat?',
          hint: 'Loop het door als degene die de kabel gaat aanraken. Welke stap heeft pas zin nadat een andere is gedaan?',
          options: ['Eerst meten, dan uitschakelen, dan op slot zetten', 'Eerst uitschakelen, dan op slot zetten, dan meten', 'Eerst op slot zetten, dan meten, dan uitschakelen', 'Eerst uitschakelen, dan meten, dan op slot zetten'],
          answer: 'Eerst uitschakelen, dan op slot zetten, dan meten',
          why: 'Zonder slot kan een collega na jouw meting weer inschakelen. Test de spanningzoeker vlak voor én na het meten. In vaktaal: vrijschakelen, beveiligen tegen herinschakelen, spanningsloosheid vaststellen. Daarna komen regel 4, aarden en kortsluiten, en regel 5, afschermen wat ernaast onder spanning blijft. Pas dan begint het werk.',
        },
        {
          q: 'Een monteur zet in het veld een schakelaar van het stroomnet open, zoals in het plan staat. Hij vergeet dat te melden aan het bedrijfsvoeringscentrum, dat het net bewaakt. Wat is het gevaar?',
          options: ['Het centrum keurt straks een stap goed die niet veilig is', 'Het centrum kan de schakelaar nu niet meer dichtzetten', 'Het centrum plant de klus volgende week nog een keer in', 'Het centrum krijgt een alarm en schakelt de wijk uit'],
          answer: 'Het centrum keurt straks een stap goed die niet veilig is',
          why: 'De mensen in het centrum zien niet overal zelf hoe een schakelaar staat. Ze vertrouwen op wat er gemeld wordt. Denken zij dat hij nog dicht is, dan kunnen ze een volgende stap goedkeuren die in het echt gevaarlijk is. Een dubbele planning is vervelend, maar daar raakt niemand gewond van.',
        },
        {
          q: 'Aan één stroomkabel staan tien klussen gepland, op tien dagen. Voor elke klus moet de stroom eraf. Ploegen zijn er genoeg, maar monteurs die mogen schakelen zijn schaars. Wat helpt het meest?',
          options: ['Een ploeg extra inzetten, zodat de klussen sneller gaan', 'De klussen over meer weken spreiden, dan is het rustiger', 'De klussen op dezelfde dag zetten, op één schakelplan', 'De ploeg zelf laten schakelen, dan is er geen monteur nodig'],
          answer: 'De klussen op dezelfde dag zetten, op één schakelplan',
          why: 'Nu gaat de stroom er tien keer af, straks één keer. Dat spaart de schaarse monteur, en de klanten zitten één keer zonder stroom. Extra ploegen helpen niet: ze wachten op dezelfde monteur. Zelf schakelen zonder bevoegdheid is levensgevaarlijk. Het plan en het bericht aan de klanten blijven nodig.',
        },
        {
          q: 'Een ploeg werkt aan een stroomkabel in de straat. Verschillende mensen hebben met dat werk te maken. Wie is tijdens het werk verantwoordelijk voor de veiligheid van de ploeg?',
          options: ['De medewerker die in het bedrijfsvoeringscentrum het hele net bewaakt', 'De installatieverantwoordelijke, die toestemming geeft voor het werk', 'De installateur die in opdracht van de klant achter de meter werkt', 'De werkverantwoordelijke, die deze klus in de straat leidt'],
          answer: 'De werkverantwoordelijke, die deze klus in de straat leidt',
          why: 'De werkverantwoordelijke (WV) leidt de klus ter plaatse. Hij ziet wat er gebeurt en kan het werk stoppen, dus de veiligheid van de ploeg hoort bij hem. De installatieverantwoordelijke (IV) gaat over dit deel van het net. Zonder zijn toestemming begint het werk niet, maar hij leidt de klus niet.',
        },
        {
          q: 'Een monteur gaat stap voor stap een deel van het stroomnet uitschakelen. Alles staat van tevoren op papier in een schakelplan. Wat moet er bij elke stap staan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hoeveel het de klant gaat kosten', 'Welke schakelaar het is, en waar hij zit', 'Of hij open of dicht moet', 'Wat de monteur daarna controleert'],
          answers: ['Welke schakelaar het is, en waar hij zit', 'Of hij open of dicht moet', 'Wat de monteur daarna controleert'],
          why: 'De monteur moet zonder twijfel de goede schakelaar vinden, en meteen zien of het gelukt is. De kosten helpen daar niet bij. Verschuift het tijdstip, controleer dan opnieuw: in 2006 ging een Duitse hoogspanningslijn eerder uit dan gepland, en zaten ruim 15 miljoen huishoudens in Europa zonder stroom.',
        },
      ],
      practice: [
        {
          q: 'Voordat een monteur in het net schakelt, gaat het schakelplan door een aantal handen. Wie doet welke stap?',
          kind: 'match',
          pairs: [
            ['Het plan schrijven', 'Een werkvoorbereider of schakelspecialist'],
            ['Het plan controleren', 'Een tweede bevoegde persoon'],
            ['Het plan vrijgeven', 'Het bedrijfsvoeringscentrum'],
            ['De stappen uitvoeren en terugmelden', 'De schakelmonteur'],
          ],
          why: 'Wie een plan schrijft, ziet zijn eigen fout vaak niet, dus een ander controleert het. Het bedrijfsvoeringscentrum weet wat er verder in het net gebeurt en bepaalt of het nu kan. De monteur meldt terug, zodat het beeld blijft kloppen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Planners klagen dat vorige maand 18% van de geplande MS-klussen in de week zelf werd afgeblazen.',
        ask: 'Wat vraag je om te ontdekken of schakelen erachter zit?',
        model: 'Van die afgeblazen klussen: hoeveel vielen om op het schakelplan: niet geschreven, niet goedgekeurd, of geen schakelmonteur? En wanneer is een plan normaal goedgekeurd, vergeleken met de datum van de klus? Als plannen in de laatste week geschreven worden omdat ontwerpdata laat komt, zou ik kijken naar een regel als “geen klus in de weekplanning zonder goedgekeurd schakelplan”.',
        rubric: [
          'Vraagt naar de redenen achter het afblazen, per oorzaak',
          'Vraagt wanneer schakelplannen goedgekeurd worden ten opzichte van de klusdatum',
          'Stelt een gereedheidsregel voor voordat klussen in de weekplanning komen',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit wat een schakelplan is en waarom het gepland werk vertraagt.',
      terms: [
        { term: 'Schakelplan', def: 'Stap-voor-stap-script om een deel van het net uit te schakelen, veilig te maken en terug te schakelen.' },
        { term: 'Vijf veiligheidsregels', def: 'Vrijschakelen, beveiligen tegen herinschakelen, spanningsloosheid vaststellen, aarden en kortsluiten, naastgelegen delen onder spanning afschermen: altijd in deze volgorde.' },
        { term: 'Aarden', def: 'De spanningsloze geleiders met aarde en met elkaar verbinden, pas na het vaststellen van spanningsloosheid, zodat per ongeluk inschakelen de beveiliging laat aanspreken.' },
        { term: 'IV', def: 'Installatieverantwoordelijke: verantwoordelijk voor de veilige bedrijfsvoering van de installatie en geeft toestemming voor werk eraan.' },
        { term: 'WV', def: 'Werkverantwoordelijke: leidt één bepaalde klus ter plaatse.' },
        { term: 'Schakelmoment', def: 'Een gepland moment waarop een bevoegde monteur een deel uit- of weer inschakelt.' },
      ],
    },
    {
      id: 'eng.gridops.crews',
      gist: 'Plan veldwerk in lagen tot een bevroren week, meld kleinverbruikers een onderbreking minstens 3 werkdagen vooraf en houd buffer voor spoedwerk.',
      title: 'Ploegen plannen en geplande onderbrekingen',
      pre: [
        {
          q: 'Over een paar dagen gaat in een straat de stroom eraf voor gepland werk. Hoe lang van tevoren moeten de bewoners dat minstens weten?',
          options: ['Een dag', '3 werkdagen', 'Twee weken', 'Er geldt geen termijn'],
          answer: '3 werkdagen',
          why: 'Zo kan iemand nog een vrije dag, een vriezer of een medisch apparaat regelen. Voor grote klanten is het minstens 10 werkdagen, want een fabriek stilleggen vraagt meer voorbereiding. Schuift het werk op, dan begint de termijn opnieuw.',
        },
      ],
      parts: [
        {
          id: 'layers',
          title: 'Lagen en de bevroren week',
          teach: [
            'Veldwerk wordt in lagen gepland. Een jaarplan met projecten en budgetten, een kwartaalplan dat capaciteit en schakelmomenten verdeelt, een rollende planning van zo’n zes weken, en de weekplanning: welke ploeg welke dag welke klus doet.\n\nEen klus komt pas in de weekplanning als hij door de gereedheidscheck is. Daarna geldt een bevroren week (frozen week): het plan voor volgende week verandert alleen nog bij echte nood, zodat ploegen, schakelmonteurs en klanten erop kunnen rekenen.',
          ],
          why: [
            'Grove lagen leggen vast wat lang van tevoren moet: budget, schakelmomenten, materiaal. Fijne lagen vullen dat in per week. Door de komende week te bevriezen hoeven klanten, schakelmonteurs en ploegen hun afspraken niet opnieuw te maken.',
          ],
          simpler: [
            'Een theater legt het seizoen vast, kiest daarna de voorstellingen voor de komende periode en stelt kort van tevoren het draaiboek voor de komende week op. Zodra dat draaiboek vaststaat, weten de acteurs, de techniek en het publiek waar ze aan toe zijn. Wijzigen kan nog, maar alleen bij echte nood.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'notice',
          title: 'Aangekondigde onderbrekingen',
          teach: [
            'Een geplande onderbreking (planned interruption) is een moment waarop klanten zonder stroom zitten omdat er gewerkt wordt. Kleinverbruikers moeten dat volgens de ACM minstens 3 werkdagen vooraf horen, grootverbruikers minstens 10 werkdagen. Voor gepland onderhoud krijgen klanten geen storingsvergoeding.\n\nIn de praktijk is het een brief of bericht, soms een aggregaat voor een zorginstelling. Verschuift de klus na die aankondiging, dan begint het opnieuw: een tweede brief en een boze klant.',
          ],
          why: [
            'Klanten hebben tijd nodig om een proces stil te zetten of een aggregaat te regelen. Schuift de klus, dan zijn die voorbereidingen voor niets en moet er opnieuw bericht komen.',
          ],
          simpler: [
            'Als de gemeente een straat gaat opbreken, hangt ze borden op dat auto’s er niet mogen staan. Bewoners halen hun auto weg en zoeken een plek. Verschuift het werk, dan staan de borden er nog en moeten ze alles opnieuw regelen. Zo verspilt een uitgestelde onderbreking ieders voorbereiding.',
          ],
          ask: ['r2'],
        },
        {
          id: 'breakin',
          title: 'Spoedwerk en een buffer',
          teach: [
            'Spoedwerk (break-in work) dringt de weekplanning binnen: storingen, gevaarlijke situaties, een klant die al maanden wacht en escaleert. Sommige netbeheerders houden aparte storingsploegen, anderen een vaste reserve in elke ploeg.\n\nZonder zo’n buffer blaast elke storing een geplande klus op, met de aangekondigde onderbreking erbij.',
          ],
          why: [
            'Een volle planning heeft geen ruimte voor een storing: de ploeg die ernaartoe gaat, wordt van een geplande klus gehaald. Die klus schuift weg, samen met zijn aankondiging. Een vaste reserve vangt de storing op zonder dat.',
          ],
          simpler: [
            'Een huisarts houdt tijd vrij in het spreekuur voor patiënten die vandaag nog moeten komen. Zou de agenda helemaal vol zitten met afspraken, dan schuift een spoedgeval alle anderen een plaats op. Met vrije ruimte erin blijven de afspraken staan.',
          ],
          ask: ['r3'],
        },
        {
          id: 'compliance',
          title: 'Schedule compliance lezen',
          teach: [
            'Schedule compliance is het deel van de ingeplande klussen dat volgens planning is gedaan. Een hoog getal betekent niet dat iedereen hard werkte, maar dat de planning klopte met wat kon. Tel per niet-gedane klus de reden: niet gereed, schakelmoment vervallen, spoedwerk, weer, klant niet thuis.\n\nWaar experts over discussiëren: wie de planning maakt. Ploegleiders kennen het werk, een centrale planning ziet schakelmomenten en materiaal. Vaak werkt het best samen, in een kort weekoverleg.',
          ],
          why: [
            'Het percentage vergelijkt plan met uitkomst. Het is hoog als het plan paste bij wat de ploegen aankonden, niet als iemand harder werkte. Per gemiste klus laat de reden zien welke schakel in de planning knelt.',
          ],
          simpler: [
            'Een bus die altijd op tijd is, rijdt niet per se sneller dan de andere. De dienstregeling is gewoon realistisch, met ruimte voor haltes en verkeer. Een bus met een krappe dienstregeling komt te laat, ook als de chauffeur zich inspant. Kijk bij een te late bus dus naar de reden, niet naar de chauffeur.',
          ],
          ask: ['r0'],
        },
        {
          id: 'traps',
          title: 'Typische fouten in de planning',
          teach: [
            'Een typische fout: de planning vullen tot 100% van de uren. Dan breekt hij bij de eerste storing, en ploegen leren dat de planning niet serieus is.\n\nEen andere fout: meten hoeveel klussen klaar zijn zonder te kijken waarom de rest niet lukte. Dan lijkt elk probleem een ploeg die te traag is. Vraag een ploegleider: “Welke klus van vorige week ging niet door, en wist je dat al op maandag?”',
          ],
          why: [
            'Zonder speling heeft een storing nergens ruimte om op te vangen en schuift ze direct door in alle klussen erna. Zo leert de ploeg dat de planning toch niet klopt.',
          ],
          simpler: [
            'Op een bomvolle snelweg hoeft maar een auto even te remmen om een file te maken die kilometers doorloopt. Er is geen ruimte om het op te vangen. Een planning die tot de laatste minuut gevuld is, werkt zo: een storing schuift alles op.',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio van Liander plande vorige week 220 klussen voor 30 ploegen. Er werden er 154 gedaan zoals gepland.\n\nDe 66 andere: 24 niet gereed (vergunning of materiaal ontbrak), 18 omdat het schakelmoment verviel, 14 door spoedwerk na storingen, 10 omdat de klant of de locatie niet bereikbaar was. Bij 31 van de 66 was de onderbreking al aangekondigd.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'De schedule compliance was 70%. Van de missers lagen er 42 (24 niet gereed en 18 door het schakelmoment), bijna tweederde, al vóór de week vast: dat zijn gereedheid en schakelen, geen tempo.\n\nDus: aanscherpen dat een klus alleen de week in gaat met vergunning, materiaal en een bevestigd schakelmoment. Voor de 14 spoedklussen een vaste reserve in de planning. En de 31 al aangekondigde onderbrekingen die verschoven: klanten kregen een tweede brief; meet dat apart, want het is de duurste soort mislukking.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “De brief naar de klanten is al weg, maar het schakelmoment is eruit. Dan bellen we alle 80 adressen opnieuw.”',
      recall: [
        {
          q: 'In een regio is bijna alles wat in de weekplanning stond ook zo gedaan: de schedule compliance is hoog. Wat is de beste conclusie voor een manager?',
          kind: 'best',
          options: ['Dat de planning realistisch was, niet dat ploegen harder werkten', 'Dat de ploegen harder werkten dan de ploegen in andere regio’s', 'Dat er weinig spoedwerk was en dat storingen uitbleven', 'Dat de klanten tevreden zijn over de planning van de regio'],
          answer: 'Dat de planning realistisch was, niet dat ploegen harder werkten',
          close: 'Dat er weinig spoedwerk was en dat storingen uitbleven',
          why: 'Schedule compliance zegt welk deel van de ingeplande klussen volgens plan is gedaan. Een hoog getal laat dus zien dat de planning klopte met wat kon. Weinig spoedwerk kan daarbij geholpen hebben, maar dat mag je pas concluderen als je ook de storingscijfers van de regio ziet.',
        },
        {
          q: 'Het plan voor volgende week ligt vast, een “bevroren week”. Een ploegleider ziet een betere volgorde voor de klussen. Mag hij het plan wijzigen?',
          hint: 'Waarom wordt een plan bevroren, en wat gaat er verloren als elk beter idee het nog mag veranderen?',
          options: ['Ja, binnen de week mag de ploegleider zelf herschikken wat past', 'Alleen bij echte nood; anders blijft het plan zoals aangekondigd', 'Nee, maar klussen mogen van dag wisselen als de uren gelijk blijven', 'Ja, als de klant van de klus daarmee akkoord is'],
          answer: 'Alleen bij echte nood; anders blijft het plan zoals aangekondigd',
          why: 'De nieuwe volgorde is misschien slimmer voor deze ploeg, maar anderen hebben hun week al ingericht: klanten kregen een brief, en de monteur die de stroom eraf haalt staat op een vaste tijd klaar. Bewaar het goede idee voor de week erna.',
        },
        {
          q: 'Een netbeheerder zet een paar straten een ochtend zonder stroom voor gepland werk, en heeft dat op tijd aangekondigd. Door een spoedklus schuift het werk een week op. Wat kost dat uitstel extra?',
          options: ['Een boete van toezichthouder ACM voor het uitstel van het werk', 'Een storingsvergoeding die bewoners volgens de wet krijgen', 'Loon voor monteurs die die ochtend niets te doen hebben', 'Een tweede brief, en bewoners die je minder vertrouwen'],
          answer: 'Een tweede brief, en bewoners die je minder vertrouwen',
          why: 'Bewoners moeten minstens 3 werkdagen vooraf opnieuw bericht krijgen. En wie zijn dag er al op had ingericht, gelooft de volgende aankondiging minder snel. De monteurs zitten niet stil, want zij doen de spoedklus. Een vergoeding krijg je bij een storing, niet bij gepland werk.',
        },
        {
          q: 'Storingen blazen bijna elke week geplande klussen op en de aangekondigde onderbrekingen schuiven mee. Wat helpt het meest?',
          options: ['Een vaste reserve of aparte storingsploegen in de planning', 'De weekplanning vullen tot 100% van de uren', 'Storingen pas oppakken als de geplande klussen klaar zijn', 'Geen geplande onderbrekingen meer aankondigen aan klanten'],
          answer: 'Een vaste reserve of aparte storingsploegen in de planning',
          why: 'Spoedwerk komt toch; met een buffer hoeft het geen geplande klus op te blazen.',
        },
        {
          q: 'Een planner wil dat zijn ploegen elke week doen wat er in de weekplanning staat. Dat lukt nu slecht. Welke gewoonten maken het juist erger? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een paar uur per week vrijhouden in de planning', 'De week tot het laatste uur volplannen', 'Een klus pas inplannen als het materiaal en de vergunning er zijn', 'Tellen wat af is, en niet vragen waarom de rest bleef liggen'],
          answers: ['De week tot het laatste uur volplannen', 'Tellen wat af is, en niet vragen waarom de rest bleef liggen'],
          why: 'Zit de week helemaal vol, dan gooit één storing alles om. En als niemand vraagt waarom een klus bleef liggen, lijkt het alsof de ploeg te traag was, terwijl misschien het materiaal ontbrak. Dan gebeurt het volgende week weer.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder plant het veldwerk in lagen, van ver vooruit tot heel precies. Zet de lagen op volgorde, van grof naar fijn.',
          kind: 'order',
          items: [
            'Jaarplan met projecten en budgetten',
            'Kwartaalplan dat capaciteit en schakelmomenten verdeelt',
            'Rollende planning van zo’n zes weken',
            'Weekplanning: welke ploeg welke dag welke klus doet',
          ],
          why: 'Ver vooruit weet je nog weinig, dus plan je alleen projecten en geld. Hoe dichterbij, hoe meer je zeker weet: eerst de schakelmomenten, dan het werk van zes weken, dan welke ploeg waar staat. De laatste week verandert alleen nog bij echte nood: de bevroren week.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De manager uitvoering zegt: “Onze schedule compliance is 65%. De ploegen moeten harder werken.”',
        ask: 'Wat vraag je?',
        model: 'Waarom ging de andere 35% niet door, per reden? Als het vooral klussen zijn die niet gereed waren of waar het schakelmoment verviel, ligt het aan de planning, niet aan het tempo. Hoeveel ruimte houden we vrij voor spoedwerk? En hoeveel van de missers waren al aangekondigde onderbrekingen?',
        rubric: [
          'Vraagt naar de redenen per niet-gedane klus',
          'Scheidt problemen van gereedheid en schakelen van tempo van de ploeg',
          'Vraagt naar een buffer voor spoedwerk en naar verschoven aangekondigde onderbrekingen',
        ],
      },
      sayIt: 'Leg een ploegleider in 60 seconden uit wat een bevroren week is, en waarom een lagere bezetting de planning betrouwbaarder kan maken.',
      terms: [
        { term: 'Weekplanning', def: 'De voorbereide klussen voor volgende week, gevuld tot de beschikbare uren per vak, op volgorde van prioriteit.' },
        { term: 'Bevroren week', def: 'De week waarvan het plan alleen nog bij echte nood verandert.' },
        { term: 'Geplande onderbreking', def: 'Een aangekondigd moment waarop klanten zonder stroom zitten omdat er aan het net gewerkt wordt.' },
        { term: 'Spoedwerk', def: 'Dringend werk dat de weekplanning binnendringt en voorbereide klussen verdringt.' },
        { term: 'Schedule compliance', def: 'Het deel van de ingeplande uren of klussen dat volgens planning is gedaan.' },
      ],
    },
    {
      id: 'eng.gridops.fieldlean',
      gist: 'Wrench time, het deel van de dienst met echt handwerk, is vaak rond de helft of minder; meer handwerk is meer werk met dezelfde mensen.',
      title: 'Lean in het veldwerk',
      pre: [
        {
          q: 'Een monteur werkt aan het stroomnet en heeft een dienst van 8 uur. Wat kost hem vaak de meeste tijd, naast het echte werk?',
          options: ['Reizen, wachten en zoeken naar onderdelen', 'Administratie zoals urenstaten en werkbonnen invullen', 'Veiligheid, zoals de laatste check voor het werk (LMRA)', 'Overleg en opleiding in het depot'],
          answer: 'Reizen, wachten en zoeken naar onderdelen',
          why: 'Zijn klussen liggen verspreid over een hele regio. Hij rijdt dus veel, wacht tot de stroom eraf mag, en zoekt soms naar een onderdeel dat niet in de bus ligt. De veiligheidscheck en de administratie kosten samen veel minder.',
        },
      ],
      parts: [
        {
          id: 'wrench',
          title: 'Wrench time',
          teach: [
            'Wrench time is het deel van een dienst dat een monteur echt aan handwerk besteedt. Bij veldwerk is dat vaak rond de helft of minder: de rest gaat op aan reizen, wachten op een schakelmonteur of de klant, materiaal halen, tekeningen zoeken en administratie.\n\nMet een tekort van tienduizenden technici is elke procent winst een monteur die je niet hoeft te vinden. Van 45% naar 55% handwerk is 22% meer werk met dezelfde mensen.',
          ],
          why: [
            'Een dienst heeft een beperkt aantal uren, en alleen handwerk levert werk op. Alles daaromheen, zoals reizen en wachten, is tijd die niet in output verandert. Elk uur dat je daarvan wegneemt, kan naar handwerk.',
          ],
          simpler: [
            'In een kapsalon verdient de kapper alleen met knippen. Wachten op een klant, spoelen, een schaar zoeken en bijpraten gaan van die tijd af. Verkort je de wachttijd, dan knipt dezelfde kapper meer mensen op een dag. Zo levert meer handwerk meer werk op met dezelfde mensen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sampling',
          title: 'Meten met een multimomentopname',
          teach: [
            'Meten doe je met een multimomentopname (work sampling): op willekeurige momenten noteren wat een monteur doet. Doe het samen met de ploeg en anoniem; het gaat om de obstakels, niet om de mensen.\n\nExperts discussiëren hierover: monteurs ervaren meten snel als controle, en vakbonden letten op. Het helpt als het eerste resultaat iets oplost wat de monteurs zelf irriteerde, zoals wachten bij het magazijn.',
          ],
          why: [
            'Een willekeurige momentopname valt in een activiteit met een kans die gelijk is aan het deel van de tijd dat die activiteit duurt. Met genoeg momenten krijg je dus dezelfde verdeling als een hele dienst volgen.',
          ],
          simpler: [
            'Loop op willekeurige momenten een klaslokaal binnen en tel wat de leerlingen doen: schrijven, praten of kijken. Na genoeg bezoekjes zie je welk deel van de les waaraan opgaat, zonder dat iemand de hele les hoeft te volgen. Zo laat een multimomentopname zien waar de dienst van een monteur heen gaat.',
          ],
          ask: ['r2'],
        },
        {
          id: 'waste',
          title: 'Verspilling en tegenmiddelen',
          teach: [
            'De bekende verspillingen in het veld en hun tegenmiddel. Reizen: klussen per gebied bundelen. Wachten op locatie: de gereedheidscheck en schakelmomenten die vastliggen. Ontbrekend materiaal: kitting, de onderdelen voor een klus vooraf in één kit met een label, ’s nachts klaargezet door het magazijn of een logistieke partner.\n\nZoeken: tekeningen en het schakelplan digitaal op de tablet. Herstelwerk: standaardwerk voor de tien meest voorkomende klussen, zoals een huisaansluiting of een LS-mof.',
          ],
          why: [
            'Elke verspilling heeft een eigen oorzaak en dus een eigen middel. Een kit haalt het zoeken en halen weg door alles klaar te zetten voordat de dienst begint, zodat niemand onderweg naar het magazijn hoeft.',
          ],
          simpler: [
            'Voor een picknick pak je de dag ervoor alle spullen in een mand. Onderweg hoef je niemand terug te sturen naar de keuken. Zo werkt kitting: de onderdelen voor een klus liggen vooraf klaar in een kit, zodat de monteur niet heen en weer hoeft naar het magazijn.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'contractors',
          title: 'Aannemers en raamcontracten',
          teach: [
            'Veel werk doen aannemers, vaak onder een raamcontract: een langlopend contract voor een stroom klussen tegen vaste afspraken. Lean werkt daar alleen als de netbeheerder de klussen gereed aanlevert; een aannemer die op een niet-gereed werk staat, rekent uren en verliest motivatie.\n\nMeer mensen inzetbaar maken helpt ook: een monteur die zelf mag schakelen of een eenvoudige meting mag doen, hoeft niet te wachten op een collega.',
          ],
          why: [
            'Een aannemer rekent per uur en betaalt de ploeg ook als die wacht. Staat de ploeg bij een niet-gereed klus stil, dan betaalt de netbeheerder voor niets en voelt de ploeg dat het werk niet door kan.',
          ],
          simpler: [
            'In een taxi loopt de meter ook als de taxi stilstaat te wachten. Staat de chauffeur voor een deur die niemand opendoet, dan betaal je voor niets. Zo kost een aannemer die op een niet-gereed werk staat geld, terwijl er niets af komt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'start',
          title: 'De dagstart en de LMRA',
          teach: [
            'Een korte dagstart per ploeg, 10 tot 15 minuten bij het begin van de dienst: wat doen we vandaag, wat is gisteren misgegaan, wat hebben we nodig? Problemen die de ploeg niet zelf oplost, gaan dezelfde dag omhoog naar de ploegleider en de planning. Zo werkt getrapt overleg (tiered meetings).\n\nDe laatste minuut risicoanalyse (LMRA) bij de klus blijft, wat er ook versneld wordt. Veiligheid is geen verspilling.',
          ],
          why: [
            'Een korte start zet de problemen van gisteren en de wensen van vandaag op tafel zolang er nog iets aan te doen is. Wat de ploeg niet oplost, gaat dezelfde dag omhoog naar iemand met meer bevoegdheid.',
          ],
          simpler: [
            'Voor de race bespreekt een estafetteploeg wat er vorige keer misging en wat nu het plan is. Merkt de coach dat er iets ontbreekt, zoals een stokje, dan kan dat nog geregeld worden voor het startschot. Een korte dagstart doet dat voor een ploeg: problemen komen op tafel voordat het werk begint.',
          ],
          example: {
            kind: 'faded',
            text: 'Een aannemer van Enexis heeft 120 monteurs, elk zo’n 1.600 uur per jaar op de klus. Een multimomentopname laat zien: 45% handwerk, 20% reizen, 15% wachten op locatie, 10% materiaal halen en zoeken, 10% overig.\n\nDe regio overweegt 20 monteurs extra te werven, wat jaren duurt.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Het handwerk is nu zo’n 86.400 uur per jaar. Lukt 55%, dan komt er zo’n 19.200 uur bij, 22% meer. Dat staat gelijk aan zo’n 27 monteurs, meer dan de 20 die je zoekt.\n\nWaar zit die 10%? Wachten op locatie (15%) wijst op gereedheid en schakelmomenten; materiaal (10%) op kitting. Begin met de ploegen bij wat hen het meest ergert, meet na een kwartaal opnieuw, en werf intussen gewoon door.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “We stonden er om half acht, maar de schakelmonteur kwam om tien uur. Twee uur koffie voor vier man.”',
      recall: [
        {
          q: 'Een ploeg besteedt voortaan een groter deel van de dienst aan echt handwerk (wrench time), zonder extra monteurs. Wat levert dat de netbeheerder op?',
          options: ['Minder werk, omdat monteurs dan sneller moeten doorwerken', 'Hetzelfde werk, maar met meer controle op de monteurs', 'Meer werk met dezelfde mensen, dus minder extra monteurs nodig', 'Meer werk, maar pas na het werven van extra monteurs'],
          answer: 'Meer werk met dezelfde mensen, dus minder extra monteurs nodig',
          why: 'Wrench time is het deel van de dienst dat een monteur echt handwerk doet. Wie dat deel laat stijgen, krijgt meer werk uit dezelfde mensen: winst die sneller komt dan werven.',
        },
        {
          q: 'Een netbeheerder laat op willekeurige momenten noteren wat monteurs doen. Ze blijken veel tijd kwijt te zijn aan rijden tussen klussen. Wat helpt het meest?',
          options: ['Een app die tussen twee klussen de snelste weg kiest', 'In de planning klussen uit dezelfde buurt samenvoegen', 'De monteurs thuis laten starten in plaats van op het depot', 'Een uur vroeger beginnen, zodat ze vóór de files rijden'],
          answer: 'In de planning klussen uit dezelfde buurt samenvoegen',
          why: 'Liggen de klussen van een dag bij elkaar, dan verdwijnt het rijden zelf. Een app of een vroege start maakt dezelfde rit iets korter. Thuis starten scheelt alleen in de eerste en de laatste rit, niet tussen de klussen. De oplossing zit dus in de planning, niet bij de monteur.',
        },
        {
          q: 'Een regio wil op willekeurige momenten noteren wat monteurs aan het doen zijn. Zo ziet ze hoeveel tijd er opgaat aan rijden, wachten en zoeken. De monteurs vrezen dat ze worden gecontroleerd. Hoe pak je het aan?',
          options: ['Met de ploegleider, die daarna ieder apart helpt', 'Met een app, die ongemerkt meet wat ieder doet', 'Met de ploeg en zonder namen, gericht op obstakels', 'Met de snelste ploeg, als voorbeeld voor de rest'],
          answer: 'Met de ploeg en zonder namen, gericht op obstakels',
          why: 'Je wilt weten waar het werk op vastloopt, niet wie het langzaamst is. Meet je per persoon of ongemerkt, dan bevestig je hun vrees, gaan ze zich anders gedragen en klopt je meting niet. Een snelste ploeg als voorbeeld maakt er een wedstrijd van. Los met het eerste resultaat iets op wat hen ergert.',
        },
        {
          q: 'Een aannemer legt kabels voor een netbeheerder en wil dat zijn ploegen minder tijd verliezen met wachten. Alleen lukt hem dat niet: de netbeheerder moet meedoen. Waarom?',
          options: ['De netbeheerder moet de monteurs van de aannemer eerst opleiden', 'Het contract verbiedt de aannemer om iets aan zijn werkwijze te veranderen', 'De aannemer raakt zijn beste monteurs anders kwijt aan de netbeheerder', 'De netbeheerder regelt vergunning, materiaal en het moment van afschakelen'],
          answer: 'De netbeheerder regelt vergunning, materiaal en het moment van afschakelen',
          why: 'De ploegen wachten meestal op dingen die de netbeheerder moet leveren. De aannemer kan zijn eigen werk nog zo slim inrichten, maar zonder vergunning of als de stroom er nog op staat, kan de ploeg niet beginnen.',
        },
        {
          q: 'Een ploeg monteurs begint elke dag met een kort overleg bij de bus. Wat maakt zo’n dagstart goed? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Bespreken wat er vandaag gebeurt en wat er gisteren misging', 'De veiligheidscheck overslaan als de monteurs het druk hebben', 'Een probleem dat de ploeg niet zelf kan oplossen, dezelfde dag doorgeven', 'Er een halve dienst voor nemen, zodat iedereen uitgebreid kan praten'],
          answers: ['Bespreken wat er vandaag gebeurt en wat er gisteren misging', 'Een probleem dat de ploeg niet zelf kan oplossen, dezelfde dag doorgeven'],
          why: 'Tien tot vijftien minuten is genoeg. Wat de ploeg zelf niet kan oplossen, moet dezelfde dag bij iemand liggen die het wel kan, anders staat morgen de volgende ploeg voor hetzelfde probleem. De veiligheidscheck blijft, juist als het druk is.',
        },
      ],
      practice: [
        {
          q: 'Monteurs verliezen op een dag tijd aan dingen die geen werk aan het net zijn. Welk middel helpt tegen welk tijdverlies?',
          kind: 'match',
          pairs: [
            ['Reizen', 'Klussen per gebied bundelen'],
            ['Wachten op locatie', 'Gereedheidscheck en vaste schakelmomenten'],
            ['Materiaal ontbreekt', 'Kitting: een kit per klus, vooraf klaargezet'],
            ['Tekeningen zoeken', 'Tekeningen en schakelplan digitaal op de tablet'],
          ],
          why: 'Bijna al deze oplossingen liggen op kantoor en niet bij de monteur. Wie de klus goed voorbereidt, zorgt dat de ploeg kan beginnen zodra ze er is: kort gereden, spullen compleet, schakelmoment geregeld en de tekening bij de hand.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De HR-directeur zegt: “We hebben 40 monteurs extra nodig, en we vinden er hooguit tien per jaar.”',
        ask: 'Wat stel je voor?',
        model: 'Werven blijft nodig, maar ik zou ook meten hoeveel van de dienst nu echt handwerk is, met een multimomentopname samen met een paar ploegen. Als wachten op locatie en materiaal zoeken samen een kwart van de dag zijn, is daar winst die sneller komt dan werving. Dan kijken we naar gereedheid, kitting en een dagstart die obstakels snel omhoog brengt.',
        rubric: [
          'Stelt voor wrench time te meten, samen met de ploegen',
          'Rekent winst in handwerk om naar monteurs',
          'Noemt concrete tegenmiddelen zoals gereedheid, kitting en een dagstart',
        ],
      },
      sayIt: 'Leg een ploegleider in 60 seconden uit wat wrench time is, waarom je het meet en waarom dat geen controle op zijn mensen is.',
      terms: [
        { term: 'Wrench time', def: 'Het deel van een dienst dat een monteur echt aan handwerk besteedt.' },
        { term: 'Multimomentopname', def: 'Monteurs op willekeurige momenten observeren om te zien hoe hun tijd besteed wordt.' },
        { term: 'Kitting', def: 'De gereserveerde onderdelen voor een werkorder vóór de klus in één kit met een label verzamelen.' },
        { term: 'Raamcontract', def: 'Een langlopend contract met een aannemer voor een stroom klussen tegen vaste afspraken.' },
        { term: 'Dagstart', def: 'Een kort overleg per ploeg bij het begin van de dienst over het werk van vandaag en de obstakels van gisteren.' },
      ],
    },

    // ── Onderwerp 3: Storingen en assetrisico ──
    {
      id: 'eng.gridops.outage',
      gist: 'Bij een MS-storing schakel je het defecte deel vrij en de rest om, zodat alleen klanten daarbinnen op de reparatie wachten.',
      film: 'eng.gridops.outage',
      figure: 'eng.gridops.switching',
      title: 'Een storing afhandelen',
      pre: [
        {
          q: 'Een stroomkabel vormt een ring langs dertig netstations (transformatorhuisjes) en kan van twee kanten stroom krijgen. Op één plek gaat hij stuk, en alle huisjes vallen uit. Wat geeft de meeste klanten het snelst weer stroom?',
          options: ['De kapotte plek opgraven, en de kabel daar meteen repareren', 'Met een meetwagen in de grond de exacte plek zoeken', 'Het kapotte stuk afsluiten, en de rest van twee kanten voeden', 'Wachten tot de grote schakelaar in het station weer aangaat'],
          answer: 'Het kapotte stuk afsluiten, en de rest van twee kanten voeden',
          why: 'Een kabel opgraven en repareren duurt uren, vaak tot de volgende dag. Schakelen gaat veel sneller. Sluit je het kapotte stuk aan beide kanten af, dan krijgen de huisjes ervoor stroom van de ene kant en die erna van de andere kant.',
        },
      ],
      parts: [
        {
          id: 'detect',
          title: 'Een MS-storing opsporen',
          film: true,
          teach: [
            'Detectie. Een storing in het middenspanningsnet (MS, internationaal MV: meestal kabels van 10 of 20 kV) zie je als een beveiligingsuitschakeling in het HS/MS-onderstation, waar hoogspanning naar MS gaat. De vermogensschakelaar (circuit breaker) van het veld (feeder), de grote schakelaar aan het begin van één uitgaande kabelroute, valt eruit.\n\nHet bedrijfsvoeringscentrum, dat het net dag en nacht bewaakt en schakelt, ziet het binnen seconden in SCADA, het systeem voor bewaken en bedienen op afstand.',
          ],
          why: [
            'Bij een kortsluiting loopt een enorme stroom. De beveiliging in het onderstation meet die en opent de vermogensschakelaar binnen een fractie van een seconde; die stand gaat via een datalink naar SCADA.',
          ],
          simpler: [
            'Bij jou thuis slaat de automaat in de meterkast om als er een kortsluiting is. Dat gebeurt vanzelf, omdat de automaat de te grote stroom voelt. In het onderstation doet de beveiliging hetzelfde voor een hele kabelroute, en een melding gaat meteen naar de meldkamer.',
          ],
          ask: ['r4'],
        },
        {
          id: 'lv',
          title: 'Laagspanning: je merkt het laat',
          teach: [
            'Het laagspanningsnet in de straat (LS, 400/230 V) wordt nauwelijks gemeten. LS-storingen merk je vaak pas als klanten het landelijke storingsnummer bellen, of steeds vaker via slimme meters en sensoren in stations.\n\nElke minuut voordat je het weet, telt mee in de storingsduur. Experts discussiëren hoe ver je met sensoren moet gaan: goedkoop voor één station, duur voor tienduizenden. Vraag: “Hoe horen we nu van een LS-storing, en hoe lang duurt dat?”',
          ],
          why: [
            'In de straat liggen veel kleine kabels, en meetapparatuur voor elke kabel is duur. Zonder meting merkt het net niets, tot een klant belt of een slimme meter meldt dat er geen spanning is.',
          ],
          simpler: [
            'Een straatlantaarn die uitvalt, merkt de gemeente niet zelf. Pas als een bewoner belt, weet de beheerder het. Zolang niemand het meldt, blijft het donker. Bij het laagspanningsnet gaat het ook zo: zonder meters op elke kabel komt de melding van klanten of slimme meters.',
          ],
          ask: ['r5'],
        },
        {
          id: 'ring',
          title: 'De open ring en de verklikkers',
          teach: [
            'MS-netten zijn als ring gebouwd maar worden open bedreven: één schakelaar in de ring, het normaal openpunt, staat open. Dat houdt kortsluitstromen en beveiliging eenvoudig, met een reserveroute achter de hand.\n\nValt een stuk uit, dan lezen het bedrijfsvoeringscentrum en de storingsmonteur de kortsluitverklikkers: kleine indicatoren in elk MS-station die laten zien of er kortsluitstroom langs kwam. De fout zit tussen het laatste station dat aansprak en het eerste dat niet aansprak. De monteur opent de schakelaars aan beide kanten van dat kabelstuk.',
          ],
          why: [
            'Een ring geeft elk station twee routes, maar met een open schakelaar loopt de stroom toch van een kant. Een verklikker slaat aan als er kortsluitstroom langs komt, dus de fout zit achter de laatste die aansprak.',
          ],
          simpler: [
            'Langs een lange waterleiding zitten meters die laten zien of er water langs stroomt. Is er een groot lek, dan stroomt er water langs alle meters tot aan het lek en nauwelijks langs de meters daarachter. Zo vind je het lek tussen de laatste meter met flinke stroming en de volgende zonder. Een kortsluitverklikker doet hetzelfde met stroom.',
          ],
          ask: ['r1'],
        },
        {
          id: 'restore',
          title: 'Herstellen door te schakelen',
          teach: [
            'Herstellen door te schakelen. Met het defecte deel vrijgeschakeld schakelt het bedrijfsvoeringscentrum het veld weer in en sluit het normaal openpunt, na te controleren dat de andere kant de extra belasting aankan.\n\nDe meeste klanten zijn binnen één tot twee uur terug; met op afstand bedienbare stations is dat minuten. Alleen klanten die binnen het vrijgeschakelde deel zijn aangesloten, wachten op de reparatie: een meetwagen zoekt de fout, de ploeg graaft, maakt één of twee moffen en test. Dat kost vaak een dag, en zolang heeft de ring geen reserve.',
          ],
          why: [
            'Met twee open schakelaars rond de fout is dat stukje van de rest losgekoppeld. De rest van de ring kan dan stroom van de andere kant krijgen, dus alleen wie tussen die twee schakelaars zit, blijft zonder.',
          ],
          simpler: [
            'Is een weg afgesloten voor een reparatie, dan sturen borden het verkeer eromheen. Alleen wie in het afgesloten stuk woont, kan niet weg, de rest komt gewoon aan. Zo schakelt het bedrijfsvoeringscentrum de stroom om het kapotte stuk heen, en wachten alleen de klanten daarbinnen op de reparatie.',
          ],
          example: {
            kind: 'worked',
            text: 'Om 07:40 valt een veld in een onderstation uit. De ring erachter heeft 12 MS-stations (netstations, waar MS naar LS gaat) en 1.800 klanten. Kortsluitverklikkers zijn aangesproken in station 1 tot en met 5, niet in station 6. Station 12 heeft een normaal openpunt naar een naburige ring. De storingsmonteur is om 08:15 ter plaatse.\n\nDe foutstroom in de ring ging langs station 5 maar niet langs 6, dus de fout zit in de kabel tussen 5 en 6. De monteur opent in station 5 de schakelaar richting 6, en in station 6 die richting 5. Het veld gaat weer in: station 1 tot en met 5 zijn terug. Dan het normaal openpunt in station 12 dicht, na de controle dat de naburige ring de ochtendbelasting aankan: ook 6 tot en met 12 zijn terug.\n\nZaten alle 1.800 klanten gemiddeld 50 minuten zonder stroom, dan is dat 90.000 klantminuten. Niemand wacht op de reparatie, want de fout zit in een kabel tussen stations.',
            split: 'De foutstroom',
          },
          ask: ['r3'],
        },
        {
          id: 'numbers',
          title: 'SAIFI, CAIDI en SAIDI',
          teach: [
            'De cijfers. SAIFI is het aantal onderbrekingen per klant per jaar. CAIDI is de gemiddelde duur van één onderbreking voor de getroffen klanten. SAIDI = SAIFI × CAIDI: de gemiddelde uitvalminuten per klant per jaar.\n\nIn 2025 was de Nederlandse SAIDI voor onvoorziene onderbrekingen 23,4 minuten: 0,316 onderbrekingen van gemiddeld 73,9 minuten (Netbeheer Nederland); gepland werk kwam daar met 27,2 minuten bovenop. Een valkuil: één lange streng op het platteland kan de SAIDI van een hele regio bepalen.',
          ],
          why: [
            'SAIFI en CAIDI zijn gemiddelden over alle klanten, en minuten zonder stroom zijn aantal keren maal duur. Daarom is SAIDI precies SAIFI maal CAIDI: hoe vaak en hoe lang, vermenigvuldigd.',
          ],
          simpler: [
            'Het aantal regenbuien vermenigvuldigd met de gemiddelde duur van een bui geeft het aantal minuten dat je nat wordt. Met stroom werkt het net zo: hoe vaak het uitvalt maal hoe lang het gemiddeld duurt, geeft de minuten zonder stroom per klant.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het stuk is vrijgeschakeld en het openpunt is dicht, iedereen is terug. De ploeg graaft morgen, tot die tijd heeft die ring geen reserve.”',
      recall: [
        {
          q: 'Kabels gaan in een regio even vaak stuk als vorig jaar. Door schakelen op afstand is de stroom nu na een kwartier terug, niet na een uur. Twee cijfers: hoe vaak een klant uitvalt (SAIFI) en hoe lang het dan duurt (CAIDI). Wat verandert er?',
          options: ['SAIFI daalt en CAIDI blijft gelijk: er vallen minder klanten uit', 'SAIFI en CAIDI blijven gelijk: de kabel repareren duurt nog even lang', 'SAIFI blijft gelijk en CAIDI daalt: evenveel uitval, maar korter', 'SAIFI en CAIDI dalen: zo’n korte uitval telt niet meer mee'],
          answer: 'SAIFI blijft gelijk en CAIDI daalt: evenveel uitval, maar korter',
          hint: 'Neem elk cijfer apart: verandert schakelen op afstand hoe vaak het misgaat, of hoe lang het duurt?',
          why: 'Op afstand schakelen voorkomt niet dat een kabel stukgaat. Dezelfde klanten vallen dus even vaak uit. Ze hebben alleen sneller weer stroom, en dat zie je in de duur. De repareertijd telt voor de meesten niet mee, want zij hebben al stroom voordat de kabel gemaakt is.',
        },
        {
          q: 'Een ring van middenspanningskabels krijgt van twee kanten stroom, maar staat op een gewone dag op één punt open. Waarom laat de netbeheerder hem niet gewoon dicht?',
          hint: 'Stel je de ring gesloten voor: wat ziet een relais dan bij een fout? En waarom is het dan toch een ring?',
          options: ['Open is een fout makkelijker te beveiligen, en je houdt een reserveroute', 'Een gesloten ring is volgens de wet en de code niet toegestaan', 'Een gesloten ring heeft veel meer kabel nodig dan een open ring', 'Dan ziet het bedrijfsvoeringscentrum niet hoe zwaar de ring is belast'],
          answer: 'Open is een fout makkelijker te beveiligen, en je houdt een reserveroute',
          why: 'In een gesloten ring komt foutstroom van twee kanten, en dan is lastig te zien waar de fout zit. Open komt hij van één kant, dus een eenvoudig relais is genoeg. Na een storing sluit je het open punt en gebruik je de reserveroute.',
        },
        {
          q: 'Een klant zat dit jaar even vaak zonder stroom als vorig jaar. Maar een onderbreking duurde gemiddeld 100 minuten in plaats van 80. Wat klopt?',
          hint: 'Twee dingen bepalen het totaal: hoe vaak en hoe lang. Welke van de twee veranderde hier?',
          options: ['Er waren dit jaar minder storingen per klant', 'Het herstellen van de stroom duurde gemiddeld langer', 'Per storing zaten er meer klanten tegelijk zonder stroom', 'Per klant bleef het totaal aantal minuten zonder stroom gelijk'],
          answer: 'Het herstellen van de stroom duurde gemiddeld langer',
          why: 'Hoe vaak het misging veranderde niet, alleen hoe lang het duurde. Keer die twee en je hebt het totaal per klant: dat ging met een kwart omhoog. Vaktaal: SAIFI (hoe vaak) bleef gelijk, CAIDI (hoe lang) steeg, en dus steeg SAIDI (het totaal) ook.',
        },
        {
          q: 'Een kabel voedt veertig transformatorhuisjes en kan van twee kanten stroom krijgen. Hij is in het midden kapot. Een monteur maakt daar een klein stuk los en zet de stroom van beide kanten weer aan. Wie heeft nog geen stroom?',
          options: ['Iedereen aan de kabel, tot hij gemaakt is', 'Iedereen voorbij de kapotte plek', 'Niemand meer, want de stroom staat er weer op', 'De klanten aan het losgemaakte stuk'],
          answer: 'De klanten aan het losgemaakte stuk',
          why: 'De huisjes vóór de kapotte plek krijgen stroom van de ene kant, de huisjes erachter van de andere. Het losse stuk blijft uit, want daar gaat een ploeg aan werken zodra het is nagemeten en geaard. Zo wachten er nog maar een paar klanten op de reparatie.',
        },
        {
          q: 'Een graafmachine raakt een grote stroomkabel en een dorp valt uit. Zet op volgorde wat er in de eerste seconden gebeurt.',
          kind: 'order',
          items: [
            'In de kabel ontstaat kortsluiting',
            'Een beveiliging in het station merkt de veel te grote stroom',
            'Een schakelaar in het station zet de kabel uit',
            'In het bedrijfsvoeringscentrum verschijnt de storing op het scherm',
          ],
          why: 'De beveiliging (een relais) en de vermogensschakelaar doen hun werk vanzelf, binnen een seconde of twee. Dat moet ook, want de stroom bij kortsluiting is gevaarlijk groot. De mensen in het bedrijfsvoeringscentrum zetten de kabel dus niet zelf uit: zij zien het resultaat en gaan dan aan de slag.',
        },
        {
          q: 'In één straat valt ’s avonds de stroom uit door een kapotte kabel. In het bedrijfsvoeringscentrum gaat er geen alarm af. Hoe hoort de netbeheerder het dan meestal?',
          options: ['Van de computer, die de stroom in de straatkabels meet', 'Van bewoners die bellen, en soms van slimme meters', 'Van de beveiliging in het grote station, die de straat bewaakt', 'Van een ploeg, die dagelijks een ronde door de wijk maakt'],
          answer: 'Van bewoners die bellen, en soms van slimme meters',
          why: 'De grote kabels worden op afstand bewaakt, maar de kabels in de straat nauwelijks. Dat zijn er heel veel, en per kabel valt maar een klein aantal huizen uit. De snelste sensor in een straat is soms iemand die net zijn wifi kwijt is.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder meet met drie cijfers hoe betrouwbaar zijn stroomnet is. Op welke vraag geeft elk cijfer antwoord?',
          kind: 'match',
          pairs: [
            ['SAIFI', 'Hoe vaak per jaar valt bij een klant de stroom uit?'],
            ['CAIDI', 'Als de stroom uitvalt, hoelang duurt dat dan gemiddeld?'],
            ['SAIDI', 'Hoeveel minuten per jaar zit een klant in totaal zonder stroom?'],
          ],
          why: 'SAIDI is de andere twee keer elkaar: hoe vaak maal hoe lang. Zo zie je waar je iets kunt winnen. Is SAIFI hoog, dan moet je storingen voorkomen. Is CAIDI hoog, dan moet je klanten sneller weer stroom geven.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project om storingen te verkorten. Het team wil meer storingsmonteurs aannemen. De data laten een gemiddelde hersteltijd van 95 minuten per MS-storing zien: 35 om een monteur ter plaatse te krijgen, 40 om het defecte deel te vinden, 20 om te schakelen.',
        ask: 'Wat vraag je voordat je meer monteurs het antwoord vindt?',
        model: 'Meer monteurs verkorten alleen de 35 minuten reistijd. De 40 minuten zoeken is het grootste stuk, dus ik zou vragen hoeveel stations kortsluitverklikkers hebben die het bedrijfsvoeringscentrum op afstand kan uitlezen, en hoeveel op afstand te schakelen zijn. Welke strengen veroorzaken de meeste klantminuten? Die eerst aanpakken kan meer opleveren dan werven.',
        rubric: [
          'Splitst de 95 minuten in stappen en wijst de grootste aan',
          'Vraagt naar uitlezen en schakelen op afstand in de stations',
          'Vraagt welke strengen de meeste klantminuten veroorzaken',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit wat er gebeurt tussen een MS-kabelfout en de laatste klant die weer stroom heeft.',
      terms: [
        { term: 'Bedrijfsvoeringscentrum', def: 'Het team en de ruimte die het net dag en nacht bewaken en schakelen, met SCADA.' },
        { term: 'Normaal openpunt', def: 'De schakelaar in een MS-ring die openstaat; je sluit hem om een deel van de andere kant te voeden.' },
        { term: 'Kortsluitverklikker', def: 'Indicator die laat zien of meldt dat er foutstroom langs is gekomen.' },
        { term: 'SAIFI', def: 'Aantal onderbrekingen per klant per jaar.' },
        { term: 'CAIDI', def: 'Gemiddelde duur van één onderbreking voor de getroffen klanten.' },
        { term: 'SAIDI', def: 'Gemiddelde uitvalminuten per klant per jaar: SAIFI × CAIDI.' },
      ],
    },
    {
      id: 'eng.gridops.control',
      gist: 'Bij een storing gaat gevaar voor alles, daarna het aantal klanten; klantminuten zijn klanten zonder stroom maal minuten zonder stroom.',
      title: 'De meldkamer en de storingsdienst',
      pre: [
        {
          q: 'Een huishouden zit 3 uur zonder stroom door een kabelstoring. Krijgt het een vergoeding van de netbeheerder?',
          options: ['Ja, € 35 voor ieder huishouden aan de kabel', 'Nee, de vergoeding begint pas bij 4 uur', 'Ja, € 20 voor ieder uur dat het zonder stroom zat', 'Pas na een claim die het huishouden zelf indient'],
          answer: 'Nee, de vergoeding begint pas bij 4 uur',
          why: 'Bij 4 uur begint de vaste vergoeding: € 35 voor een gewone woning. Daarna loopt het bedrag op als het langer duurt. Je hoeft er niet zelf om te vragen. Voor 3 uur is er dus niets, hoe vervelend ook.',
        },
      ],
      parts: [
        {
          id: 'incoming',
          title: 'Hoe een storing binnenkomt',
          teach: [
            'Een storing komt op drie manieren binnen. Uit het net zelf: SCADA meldt een uitschakeling in een onderstation of een op afstand bewaakt station. Van klanten: het landelijke storingsnummer 0800-9009, gratis en dag en nacht bereikbaar, schakelt door naar de netbeheerder in die regio. En steeds vaker uit slimme meters en sensoren die melden dat een straat zonder spanning zit.\n\nDe meldkamer (dispatch), die meldingen aanneemt en monteurs op pad stuurt, legt ze naast elkaar: tien bellers uit één straat zijn één storing.',
          ],
          why: [
            'Het net, de klant en de slimme meter zien dezelfde storing van een andere kant. De meldkamer legt ze op een kaart naast elkaar, dus tien bellers uit een straat blijken één kabel te zijn.',
          ],
          simpler: [
            'Als een huis in brand staat, bellen veel mensen het alarmnummer. De meldkamer ziet dat al die meldingen bij dezelfde straat horen en stuurt een brandweerwagen, niet een per beller. Zo legt de meldkamer van een netbeheerder meldingen van klanten, slimme meters en SCADA naast elkaar: het is dezelfde storing.',
          ],
          ask: ['r4'],
        },
        {
          id: 'triage',
          title: 'Triage: wat eerst',
          teach: [
            'Dan triage: wat eerst? Gevaar gaat voor alles: een kapotte kabel die bloot ligt, brand, gaslucht. Daarna de grootte: hoeveel klanten, en zitten er kwetsbare klanten tussen, zoals een zorginstelling.\n\nDe storingsdienst (fault service) is de groep monteurs die dag en nacht oproepbaar is. De opkomsttijd (response time) is de tijd van melding tot een monteur ter plaatse; die hangt af van afstand, verkeer en hoeveel storingen er tegelijk lopen.',
          ],
          why: [
            'Een kabel die bloot ligt kan nu iemand doden; wie zonder stroom zit, moet wachten. Daarom gaat gevaar voor, daarna het aantal klanten en wie niet kan wachten, zoals een zorginstelling met apparatuur die stroom nodig heeft.',
          ],
          simpler: [
            'Op de spoedeisende hulp komt niet degene aan de beurt die het langst wacht, maar degene bij wie het gevaar het grootst is. Iemand met een schaafwond wacht langer dan iemand die niet ademt. De meldkamer doet hetzelfde met storingen: eerst gevaar, daarna de grootte van de groep en wie niet kan wachten.',
          ],
          ask: ['r1'],
        },
        {
          id: 'phases',
          title: 'Fasen en klantminuten',
          teach: [
            'Een storing heeft fasen: melding, opkomst, lokaliseren, schakelen, repareren. De hersteltijd (restoration time) loopt van het begin van de onderbreking tot de klant weer stroom heeft; voor de meeste klanten eindigt die bij het schakelen, voor een paar pas na de reparatie.\n\nKlantminuten tellen alles op: aantal klanten zonder stroom maal minuten zonder stroom, per groep. Wie de fasen apart meet, ziet waar de minuten zitten: in reizen, zoeken of wachten op materiaal.',
          ],
          why: [
            'Klanten krijgen stroom terug bij het schakelen, niet bij de reparatie. De hersteltijd is de som van de fasen ervoor, en elke fase heeft een eigen oorzaak: reistijd, zoeken of wachten op materiaal.',
          ],
          simpler: [
            'Een pizza bezorgen kent stappen: de bestelling aannemen, bakken, rijden en aanbellen. Komt de pizza te laat, dan weet je pas waarom als je elke stap apart bijhoudt: stond de bakker stil, of was het verkeer druk? Zo meet de meldkamer de fasen van een storing apart.',
          ],
          ask: ['r2', 'r0', 'c0'],
        },
        {
          id: 'message',
          title: 'Eerlijk communiceren',
          teach: [
            'Communicatie telt mee in hoe klanten een storing beleven. Netbeheerders zetten storingen op een kaart op hun website, met een verwachte hersteltijd. Een te optimistische tijd die drie keer verschuift, doet meer kwaad dan een eerlijke ruime schatting.\n\nVraag in de meldkamer: “Hoe vaak klopte de verwachte hersteltijd binnen een halfuur?” Dat getal zegt veel over hoe goed de meldkamer de storingen in de hand heeft.',
          ],
          why: [
            'Klanten plannen hun avond of proces rond de genoemde tijd. Een optimistische tijd die opschuift, breekt dat plan telkens opnieuw; een ruime schatting die klopt, laat ze één keer goed plannen.',
          ],
          simpler: [
            'Een omroeper zegt steeds dat de trein zo meteen komt, terwijl de trein blijft staan. Reizigers wachten, lopen weg en komen terug, en vertrouwen de omroeper steeds minder. Zegt de omroeper meteen dat het lang duurt, dan kiezen reizigers zelf een andere route. Zo werkt een eerlijke hersteltijd.',
          ],
          ask: ['r5'],
        },
        {
          id: 'compensation',
          title: 'De compensatieregeling',
          model: { id: 'eng.gridops.control.compensation', after: 0 },
          teach: [
            'De compensatieregeling: bij een onderbreking van 4 tot 8 uur krijgt een kleine aansluiting (tot 3 × 25 A) € 35, plus € 20 voor elke volgende 4 uur. Grotere kleinverbruikaansluitingen (3 × 35 tot 3 × 80 A) krijgen € 195 plus € 100 per 4 uur. Alleen volle periodes van 4 uur tellen. De netbeheerder betaalt binnen 6 maanden, ongevraagd; gepland werk en sommige uitzonderlijke situaties tellen niet (ACM).\n\nDaardoor is het verschil tussen 3 uur 50 en 4 uur 10 ook geld.',
          ],
          why: [
            'De regeling rekent in volle blokken van vier uur, niet per uur of minuut. Een onderbreking net onder de grens valt in een lager blok dan eentje er net boven, en dat verschil is meteen geld.',
          ],
          simpler: [
            'Op een trap sta je altijd op een trede en nooit ertussen. Pas als je de volgende trede helemaal hebt bereikt, sta je hoger. De vergoeding werkt zo: pas als er een volle trede aan uren voorbij is, wordt het bedrag hoger. Net voor of net na de grens maakt dus verschil.',
          ],
          example: {
            kind: 'worked',
            text: 'Om 19:10 valt een LS-kabel uit in een straat in Amersfoort: 60 huishoudens zonder stroom, allemaal 3 × 25 A. Om 19:25 komen de eerste telefoontjes binnen via 0800-9009; slimme meters bevestigen het. De storingsmonteur is om 20:05 ter plaatse, 40 minuten na de melding.\n\nOm 21:25 heeft hij 40 huishoudens via een andere LS-kabel uit hetzelfde netstation teruggeschakeld: 135 minuten zonder stroom. De andere 20 zitten aan het kapotte stuk en zijn om 01:40 terug, na de reparatie: 390 minuten, 6,5 uur.\n\nSamen is dat 13.200 klantminuten. De 20 huishoudens van 6,5 uur vallen in de klasse van 4 tot 8 uur, met € 35 per huishouden: € 700 aan compensatie.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Veertig zijn terug via de andere kabel. De laatste twintig worden een nachtje; dat gaat over de vier uur, dus die krijgen compensatie.”',
      recall: [
        {
          q: 'Vannacht waren er twee storingen. Bij de eerste zaten 500 klanten 10 minuten zonder stroom, bij de tweede 50 klanten 5 uur. Welke was erger, als je telt in klantminuten?',
          hint: 'Vergelijk een straat die een dag donker is met een stad die een minuut donker is. Wat moet je van elk weten?',
          options: ['De tweede, want die paar klanten zaten er heel lang in', 'De eerste, want die trof tien keer zoveel klanten', 'Ze zijn gelijk, want veel en kort is als weinig en lang', 'Dat weet je pas als je weet wat voor klanten het zijn'],
          answer: 'De tweede, want die paar klanten zaten er heel lang in',
          why: 'Klantminuten zijn het aantal klanten maal de duur. De eerste storing kostte 500 × 10 = 5.000, de tweede 50 × 300 = 15.000. Op aantal klanten leek de eerste tien keer zo erg, maar de tweede woog drie keer zo zwaar. Wat voor klanten het zijn, telt in deze maat niet mee.',
        },
        {
          q: 'De meldkamer krijgt tegelijk drie meldingen: een uitval met 800 klanten in een woonwijk, een uitval met 40 klanten waar een zorginstelling tussen zit, en een bloot liggende kabel bij een speeltuin. Welke gaat voor?',
          options: ['De uitval met 800 klanten in een woonwijk', 'De uitval met 40 klanten, waaronder een zorginstelling', 'De bloot liggende kabel bij de speeltuin', 'De melding die het eerst binnenkwam'],
          answer: 'De bloot liggende kabel bij de speeltuin',
          why: 'Bij de speeltuin kan nu iemand een schok krijgen. Zonder stroom zitten is vervelend, maar meestal niet direct levensgevaarlijk. Pas als er geen gevaar is, ga je vergelijken: hoeveel klanten zitten zonder stroom, en zijn daar kwetsbare mensen bij, zoals in de zorginstelling?',
        },
        {
          q: 'Om 20:00 valt de stroom uit. Om 20:40 is de monteur er. Om 21:30 heeft iedereen weer stroom, en de volgende middag is de kabel gemaakt. Een netbeheerder meet de opkomsttijd en de hersteltijd. Wat is het verschil?',
          hint: 'Volg een storing van de eerste melding tot het licht weer brandt. Welke momenten kun je onderweg aanwijzen?',
          options: ['Opkomsttijd is voor grote storingen, hersteltijd voor storingen in één straat', 'Opkomsttijd eindigt om 20:40, hersteltijd om 21:30, als de stroom terug is', 'Opkomsttijd en hersteltijd eindigen allebei om 21:30, als de stroom terug is', 'Opkomsttijd eindigt om 20:40, hersteltijd als de kabel gemaakt is'],
          answer: 'Opkomsttijd eindigt om 20:40, hersteltijd om 21:30, als de stroom terug is',
          why: 'Opkomst gaat over hoe snel er iemand is, herstel over hoelang de klant zonder stroom zit. De reparatie zelf duurt vaak tot de volgende dag, maar dan hebben de klanten allang weer stroom via een andere kabel. Daarom telt die tijd niet mee.',
        },
        {
          q: 'Een gezin zit door een storing 13 uur zonder stroom. De netbeheerder betaalt een vast bedrag: € 35 vanaf 4 uur, en na 8 uur € 20 voor elke volle 4 uur erbij. Hoeveel krijgt het gezin?',
          options: ['€ 35', '€ 75', '€ 195', '€ 55'],
          answer: '€ 55',
          why: 'De eerste 8 uur leveren € 35 op. Van 8 tot 12 uur is er één blok van 4 uur vol: € 20 erbij. Het dertiende uur telt niet, want dat blok is nog niet vol. Samen € 55. Het gezin hoeft er niet zelf om te vragen.',
        },
        {
          q: 'Er valt ergens de stroom uit. Hoe kan de netbeheerder dat binnen een paar minuten merken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een computer meldt dat een grote schakelaar is uitgevallen', 'Bewoners bellen het landelijke storingsnummer', 'Iemand leest het overzicht van de storingen van vorig jaar', 'Slimme meters en sensoren geven een signaal'],
          answers: ['Een computer meldt dat een grote schakelaar is uitgevallen', 'Bewoners bellen het landelijke storingsnummer', 'Slimme meters en sensoren geven een signaal'],
          why: 'De grote kabels melden zich zelf bij de computer. In de straat moet de netbeheerder het vaak van bellers hebben, en steeds vaker van slimme meters. Een jaaroverzicht is nuttig om van te leren, maar het vertelt niets over de storing van nu.',
        },
        {
          q: 'Een storing duurt langer dan de verwachte hersteltijd op de storingskaart, en die tijd is al drie keer verschoven. Wat had de meldkamer het beste kunnen doen?',
          kind: 'best',
          options: ['De storing van de kaart halen tot de oorzaak bekend is', 'De hersteltijd aanpassen telkens als de monteur iets meldt', 'Een eerlijke, ruime schatting in plaats van een optimistische tijd', 'De klanten bellen zodra de monteur van het depot vertrekt'],
          answer: 'Een eerlijke, ruime schatting in plaats van een optimistische tijd',
          close: 'De hersteltijd aanpassen telkens als de monteur iets meldt',
          why: 'De tijd is al drie keer verschoven, en elke keer hebben klanten voor niets gewacht. Eén ruime, eerlijke schatting had dat voorkomen. Aanpassen na een bericht van de monteur is goed als hij de oorzaak heeft gevonden en de nieuwe tijd dus echt klopt.',
        },
      ],
      practice: [
        {
          q: 'Een kabel in de wijk gaat kapot en klanten bellen dat ze geen stroom hebben. Zet op volgorde wat er daarna gebeurt.',
          kind: 'order',
          items: [
            'Melding',
            'Opkomst van de monteur',
            'Lokaliseren van de fout',
            'Schakelen',
            'Repareren',
          ],
          why: 'Je kunt pas om de fout heen schakelen als je weet waar hij zit. Repareren komt het laatst, want graven duurt uren. Door eerst te schakelen, hebben de meeste klanten al stroom terwijl de kabel nog kapot is.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De klachten over storingen stijgen, terwijl de SAIDI gelijk blijft. Klanten schrijven: “Ze zeiden twee uur, het werden er vijf.”',
        ask: 'Wat onderzoek je?',
        model: 'Ik zou kijken hoe vaak de verwachte hersteltijd op de storingskaart klopte, en hoe vaak die verschoof. Wie zet die tijd, en op basis waarvan? Daarnaast wil ik de fasen apart zien: opkomst, lokaliseren, schakelen, repareren. Misschien is de storingsduur niet veranderd, maar de belofte wel.',
        rubric: [
          'Vraagt hoe vaak de verwachte hersteltijd klopte',
          'Vraagt wie die tijd zet en hoe',
          'Splitst de storing in fasen om te zien waar de tijd zit',
        ],
      },
      sayIt: 'Leg een klantenservicemedewerker in 60 seconden uit wat er gebeurt nadat een klant 0800-9009 belt, en wanneer hij compensatie krijgt.',
      terms: [
        { term: 'Storingsdienst', def: 'De monteurs die dag en nacht oproepbaar zijn om storingen te verhelpen.' },
        { term: 'Opkomsttijd', def: 'De tijd van melding tot een monteur ter plaatse is.' },
        { term: 'Hersteltijd', def: 'De tijd van het begin van een onderbreking tot de klant weer stroom heeft.' },
        { term: 'Klantminuten', def: 'Aantal klanten zonder stroom × minuten zonder stroom.' },
        { term: 'Compensatieregeling', def: 'De vaste vergoeding die een netbeheerder betaalt bij een storing van 4 uur of langer.' },
      ],
    },
    {
      id: 'eng.gridops.assets',
      gist: 'Assetmanagement beslist wat je inspecteert, repareert en vervangt op risico = faalkans × effect; twee identieke assets kunnen een ander effect hebben.',
      title: 'Assetmanagement en risico',
      pre: [
        {
          q: 'Een stroomkabel van 50 jaar oud, van een oud type met papier en lood, heeft nog nooit een storing gehad. De metingen zijn goed. Wat doet een netbeheerder die naar het risico kijkt?',
          options: ['Vervangen, want hij is ouder dan waarvoor hij ontworpen is', 'Dit jaar nog vervangen, want oude kabels gaan onverwacht stuk', 'Op afstand bedienbaar maken, zodat er niemand bij hoeft te komen', 'In gebruik houden, en af en toe opnieuw meten hoe goed hij nog is'],
          answer: 'In gebruik houden, en af en toe opnieuw meten hoe goed hij nog is',
          why: 'Oud is niet hetzelfde als slecht. Veel van deze oude kabels (GPLK, met papier en lood) zijn juist erg betrouwbaar. Het geld en de monteurs die je hier spaart, kun je inzetten voor een jongere kabel die wél slechte metingen heeft.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Risico is kans maal effect',
          teach: [
            'Assetmanagement is beslissen wat je inspecteert, repareert en vervangt, over alle kabels, stations en transformatoren. De kern is risico = faalkans × effect.\n\nDe faalkans is de kans op falen per jaar, uit storingsstatistieken per assettype, leeftijd en conditie. Het effect is wat er gebeurt als het faalt, gescoord op meerdere bedrijfswaarden: veiligheid, betrouwbaarheid (klantminuten), geld, milieu, wet- en regelgeving en reputatie.',
          ],
          why: [
            'Een kans en een gevolg wegen allebei mee, want een zeldzame ramp kan meer schade doen dan een veelvoorkomende kleine storing. Het gevolg heeft meer kanten dan geld alleen, dus het wordt per waarde gescoord.',
          ],
          simpler: [
            'Een lekke fietsband komt vaak voor, maar kost je een middag. Een brand in huis komt zelden voor, maar verwoest alles. Wie alleen telt hoe vaak iets gebeurt, vergeet het gevolg. Een assetmanager kijkt daarom naar beide: hoe waarschijnlijk is het, en hoe erg is het als het gebeurt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'matrix',
          title: 'De risicomatrix en de afweging',
          teach: [
            'Een risicomatrix maakt daar een score van: kansklassen op de ene as, effectklassen op de andere, ingevuld per bedrijfswaarde. Het bedrijf bepaalt welke cellen acceptabel zijn en welke actie vragen.\n\nExperts discussiëren over de wisselkoers tussen waarden: hoeveel klantminuten wegen even zwaar als één veiligheidsincident? Een goede assetmanager legt die keuze op tafel in plaats van haar te verstoppen in de kleuren van de matrix.',
          ],
          why: [
            'Een matrix zet twee schalen tegen elkaar, kans en gevolg, en elke cel is de combinatie van beide. Waar de kleuren de grens trekken, ligt een keuze over hoeveel risico je accepteert, en die keuze moet iemand maken.',
          ],
          simpler: [
            'Het weeralarm geeft kleuren. De kleur hangt af van hoe waarschijnlijk het slechte weer is en hoe erg de schade is als het komt. Een matig onweer kan geel zijn, een zware storm boven een drukke stad rood. Een risicomatrix bij een netbeheerder doet hetzelfde met kabels en stations.',
          ],
          ask: ['r4'],
        },
        {
          id: 'standard',
          title: 'ISO 55000 en NTA 8120',
          teach: [
            'ISO 55000 in één idee: haal de meeste waarde uit je assets over hun hele levensduur door kosten, risico en prestaties af te wegen, met een duidelijke lijn van bedrijfsdoelen naar elke beslissing over een kabel of transformator.\n\nHet is geen techniek maar een managementsysteem: beleid, strategie, plannen, en leren van elke storing. Nederlandse netbeheerders werken volgens NTA 8120, de Nederlandse norm voor assetmanagement van elektriciteits- en gasnetten, die op dezelfde ideeën bouwt.',
          ],
          why: [
            'Een managementsysteem legt vast hoe beslissingen worden genomen: dezelfde afweging van kosten, risico en prestaties voor elke asset, plus het terugkijken na elke storing. Daardoor worden beslissingen onderling vergelijkbaar en beter.',
          ],
          simpler: [
            'Een topsporter wint niet door een goede training, maar door een schema voor het hele seizoen en het terugkijken van elke wedstrijd. Elke keuze past in het plan en wat misgaat, wordt de volgende keer anders. Zo werkt een managementsysteem voor assets.',
          ],
          ask: ['r3'],
        },
        {
          id: 'effect',
          title: 'Effect en typeproblemen',
          teach: [
            'Het effect verschilt vaak meer dan de kans. Een 10/0,4 kV-transformator die 150 huizen voedt en een MS-kabel die een ziekenhuis en 3.000 klanten voedt, kunnen dezelfde faalkans hebben en een heel andere prioriteit.\n\nSommige problemen zijn een typeprobleem: een moftype, een model schakelinstallatie (de kast met schakelaars in een station) of een kabelpartij met een bekende zwakte. Dat krijgt een programma voor de hele populatie, met intussen een tussenmaatregel, zoals alleen op afstand schakelen zodat niemand ervoor staat.',
          ],
          why: [
            'De faalkans hangt aan de asset, het effect aan wat eraan hangt: een ziekenhuis of een paar huizen. Een typeprobleem zit in alle exemplaren, dus een programma pakt de hele groep aan, en een tussenmaatregel neemt intussen het risico weg.',
          ],
          simpler: [
            'Een verkeerslicht dat uitvalt op een rustige dorpsweg is lastig, op een drukke kruising gevaarlijk. Hetzelfde apparaat heeft dezelfde kans om kapot te gaan, maar het gevolg verschilt. Is een type licht bekend om de storingen, dan vervang je ze allemaal, en zet je intussen een agent bij de gevaarlijke kruising.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'replace',
          title: 'Vervangen: de afweging',
          teach: [
            'Vervangingsbeslissingen vergelijken opties: doorgaan met meer inspectie, reviseren, nu vervangen, of later vervangen samen met ander werk in die straat.\n\nDe vraag waarmee je serieus genomen wordt: “Wordt deze vervanging gedreven door conditie, door een typeprobleem, of door capaciteit?” Met de energietransitie wordt veel vervanging gedreven doordat assets te klein zijn, niet te oud. Dat verandert waarmee je ze vervangt.',
          ],
          why: [
            'Elke optie ruilt kosten nu tegen kosten of risico later, en wachten kan de klus goedkoper maken als er toch al gegraven wordt. Een asset kan ook te klein zijn zonder versleten te zijn, en dan helpt reviseren niet.',
          ],
          simpler: [
            'Een gezin dat groeit krijgt een koelkast die te klein wordt. Niets is kapot of oud, de koelkast past alleen niet meer bij de boodschappen. Repareren of inspecteren lost dat niet op, een grotere koelkast wel. Zo is een kabel in een straat vol warmtepompen soms niet versleten, maar te klein.',
          ],
          example: {
            kind: 'faded',
            text: 'Er is dit jaar budget voor één vervanging.\n\nKandidaat A: een type MS-schakelinstallatie (de kast met schakelaars in een station) met een bekende faalwijze, faalkans 1 op 50 per jaar; als hij faalt kan hij in brand vliegen, en zitten 2.000 klanten 3 uur zonder stroom. Kandidaat B: een LS-kabel met een kans van 1 op 5 per jaar; als die faalt, zitten 40 klanten 4 uur zonder stroom.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Vergelijk de verwachte klantminuten per jaar, kans maal klanten maal minuten: A komt op zo’n 7.200, B op zo’n 1.900.\n\nA is alleen op betrouwbaarheid al hoger, en heeft ook een veiligheidseffect, dat in bijna elke risicomatrix het zwaarst weegt. Dus A eerst.\n\nOmdat het een typeprobleem is: vraag hoeveel van hetzelfde type er nog in het net zitten, en welke tussenmaatregelen daarvoor gelden, zoals alleen op afstand schakelen. Voor B: blijven monitoren en proberen te bundelen met ander werk in die straat.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het gaat niet om leeftijd. Dat type schakelinstallatie heeft een bekende faalwijze, dus de hele populatie zit in het vervangingsprogramma.”',
      recall: [
        {
          q: 'Een netbeheerder kan dit jaar één van twee kabels vervangen. De ene gaat vaak stuk, maar er zitten weinig klanten aan. De andere gaat zelden stuk, maar voedt een ziekenhuis. Hoe vergelijkt hij ze het beste?',
          kind: 'best',
          options: ['Op hoe groot de kans is dat ze stukgaan', 'Op hoe oud ze volgens de administratie zijn', 'Op de kans dat ze stukgaan, maal hoe erg dat is', 'Op wat een nieuwe kabel per meter kost'],
          answer: 'Op de kans dat ze stukgaan, maal hoe erg dat is',
          close: 'Op hoe groot de kans is dat ze stukgaan',
          why: 'Kans maal gevolg heet risico, en hier verschilt juist het gevolg. De kabel die zelden stukgaat, kan daardoor toch het grootste risico zijn. Alleen naar de kans kijken is goed genoeg als een storing bij beide kabels even erg zou zijn.',
        },
        {
          q: 'Twee identieke transformatoren zijn even oud en hebben dezelfde meetresultaten, maar de één krijgt een veel hogere vervangingsprioriteit. Wat verklaart dat het best?',
          options: ['Ze voeden andere klanten, dus het effect van falen verschilt', 'De één staat dichter bij het onderstation en heeft daardoor een hogere faalkans', 'De toezichthouder bepaalt per transformator welke prioriteit hij krijgt', 'De één is duurder in onderhoud en het onderhoudsbudget bepaalt de rangorde'],
          answer: 'Ze voeden andere klanten, dus het effect van falen verschilt',
          why: 'Voedt de ene een ziekenhuis en de andere een paar garages, dan is een storing bij de eerste veel erger. De kans is gelijk, maar het gevolg niet. En risico is kans maal gevolg, dus vervang je de eerste eerder.',
        },
        {
          q: 'Kabels zitten aan elkaar met moffen. Dit jaar gingen er in een regio negen stuk. Acht daarvan zijn van één model, dat weinig wordt gebruikt en door allerlei monteurs is geplaatst. Wat is je conclusie?',
          options: ['De negen zijn vervangen, dus het probleem is nu opgelost', 'De monteurs hebben betere training in moffen nodig', 'De moffen van dat model die nog liggen, zijn ook verdacht', 'De kabels in deze regio worden te zwaar belast'],
          answer: 'De moffen van dat model die nog liggen, zijn ook verdacht',
          why: 'Komt een model weinig voor en gaat het toch het vaakst stuk, dan is het model zwak. De moffen die nog liggen, kunnen dus ook falen. Maak een plan voor allemaal, in plaats van per storing te repareren. Slecht monteren of te veel stroom zou je ook bij andere modellen terugzien.',
        },
        {
          q: 'Een netbeheerder wil zijn kabels en stations beheren volgens ISO 55000, een internationale norm voor het beheer van bezit. Wat vraagt die norm in de kern?',
          hint: 'Bedenk wat de organisatie van haar assets wil, en wat dat vraagt van één besluit over één asset.',
          options: ['Onderdelen vervangen zodra hun ontwerpleeftijd voorbij is', 'Een computermodel van het hele net bouwen, en daarmee beslissen', 'De kabels en stations in het hele land jaarlijks laten inspecteren', 'Kosten, risico en prestatie tegen elkaar afwegen, passend bij je doelen'],
          answer: 'Kosten, risico en prestatie tegen elkaar afwegen, passend bij je doelen',
          why: 'De norm schrijft niet voor wanneer je iets vervangt. Hij vraagt dat je kunt uitleggen waarom je geld aan het ene uitgeeft en niet aan het andere, over de hele levensduur. Een vaste leeftijd of een vaste inspectie kan dan juist zonde van het geld zijn.',
        },
        {
          q: 'Een netbeheerder bepaalt welke kabels en stations het eerst aandacht krijgen. Daarvoor geeft hij punten voor hoe erg het is als iets faalt. Waar let hij dan op? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De veiligheid van mensen en omgeving', 'Hoeveel klanten hoe lang zonder stroom zitten', 'Hoeveel jaar het onderdeel al in bedrijf is', 'Schade aan het milieu en het overtreden van regels'],
          answers: ['De veiligheid van mensen en omgeving', 'Hoeveel klanten hoe lang zonder stroom zitten', 'Schade aan het milieu en het overtreden van regels'],
          why: 'Risico is kans maal gevolg. Leeftijd zegt iets over de kans dat iets faalt, niet over hoe erg het dan is: een oude kabel naar drie huizen heeft kleine gevolgen. Ook geld en reputatie tellen als gevolg.',
        },
        {
          q: 'Door warmtepompen en laadpalen worden veel stroomkabels te dun, terwijl ze nog lang niet versleten zijn. Wat verandert er daardoor aan het vervangen?',
          options: ['Je wacht tot de kabel 50 jaar oud is, zoals eerst', 'Je vervangt eerder, en door een zwaardere kabel', 'Je wacht tot de kabel kapotgaat, want hij is nog goed', 'Je vervangt door dezelfde kabel, maar vaker'],
          answer: 'Je vervangt eerder, en door een zwaardere kabel',
          why: 'Eerst was de vraag vooral of een kabel nog goed was. Nu gaat het er vaak om of hij de avondpiek nog aankan. Een nieuwe kabel van dezelfde dikte lost dat niet op, en wachten tot hij stukgaat ook niet.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder kan om drie redenen iets aan zijn net vervangen. Wat past bij elke reden?',
          kind: 'match',
          pairs: [
            ['Eén kabel is versleten', 'Meten, en vervangen als de metingen slecht zijn'],
            ['Een hele serie heeft dezelfde zwakke plek', 'Een plan voor alle stukken van dat soort, en tot die tijd voorzichtig ermee'],
            ['De kabel is nog goed, maar te dun', 'Er een dikkere voor in de plaats leggen, samen met ander werk in de straat'],
          ],
          why: 'Bij slijtage is elk onderdeel anders, dus je kijkt per stuk. Bij een typeprobleem zit de fout in het ontwerp, dus kunnen alle onderdelen van dat type falen. Bij capaciteit is het onderdeel nog goed maar te klein, en dan graaf je liever één keer.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De assetmanager laat een plan zien om 400 MS-stations te vervangen, vooral gekozen omdat ze ouder zijn dan 50 jaar.',
        ask: 'Wat vraag je?',
        model: 'Hoeveel hiervan wordt gedreven door conditie, door typeproblemen, en door capaciteit? Voor het deel op leeftijd: wat zeggen de storingsdata over deze typen na 50 jaar? En als capaciteit in sommige gebieden de echte drijfveer is, kunnen we vervanging dan combineren met de verzwaring, zodat we die stations maar één keer openen?',
        rubric: [
          'Scheidt conditie, typeprobleem en capaciteit als drijfveren',
          'Vraagt om storingsdata in plaats van leeftijd als reden te accepteren',
          'Zoekt naar combineren van vervanging met capaciteitswerk',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit hoe een netbeheerder beslist welke kabel of welk station het eerst vervangen wordt.',
      terms: [
        { term: 'Risico', def: 'Faalkans maal effect, gescoord op meerdere bedrijfswaarden.' },
        { term: 'Risicomatrix', def: 'Raster dat gevolg tegen kans zet, meestal elk van 1 tot 5, om risico’s te rangschikken.' },
        { term: 'ISO 55000', def: 'Norm voor assetmanagement: waarde uit assets door kosten, risico en prestaties af te wegen.' },
        { term: 'NTA 8120', def: 'De Nederlandse norm voor assetmanagement van elektriciteits- en gasnetten.' },
        { term: 'Typeprobleem', def: 'Een bekende zwakte in een bepaald assettype, die je voor de hele populatie aanpakt.' },
        { term: 'Tussenmaatregel', def: 'Een tijdelijke regel die het risico van een zwakke asset beperkt tot hij vervangen is, zoals alleen op afstand schakelen.' },
      ],
    },
    {
      id: 'eng.gridops.learn',
      gist: 'Registreer elke storing met een bruikbare oorzaak en kijk naar klantminuten per oorzaak, niet alleen naar aantallen; gemiddelden verbergen de slechtst bediende klanten.',
      title: 'Leren van storingen',
      pre: [
        {
          q: 'Klanten in een regio zitten samen te veel minuten per jaar zonder stroom. De netbeheerder heeft geld voor twee verbeteringen en wil dat aantal minuten zo ver mogelijk omlaag brengen. Welke ranglijst maakt hij het eerst?',
          options: ['Welke kabels en oorzaken de meeste minuten kosten', 'Welke kabels en oorzaken de meeste storingen geven', 'Welke kabels en verbindingen het oudst zijn', 'Welke kabels en stations de meeste klanten voeden'],
          answer: 'Welke kabels en oorzaken de meeste minuten kosten',
          why: 'Honderd storingen met elk één huis kosten samen misschien minder dan één storing met duizend huizen. Wie op het aantal storingen rangschikt, pakt dus makkelijk het verkeerde aan. Dat lijstje is wel handig om reparaties te plannen. Oud of veel klanten zegt nog niet dat er ook iets uitvalt.',
        },
      ],
      parts: [
        {
          id: 'register',
          title: 'De storingsregistratie',
          teach: [
            'Elke onderbreking wordt geregistreerd: oorzaak, getroffen asset, aantal klanten, duur. Die storingsregistratie (outage registration) voedt het jaarlijkse rapport van Netbeheer Nederland over de betrouwbaarheid van de netten, en vooral de eigen analyses.\n\nDe kwaliteit hangt af van wat de monteur ’s nachts invult. “Oorzaak onbekend” bij een derde van de storingen maakt elke analyse blind. Vraag: “Hoeveel storingen hebben een bekende oorzaak?”',
          ],
          why: [
            'Een analyse kan alleen groeperen op wat is vastgelegd. Staat de oorzaak niet of als onbekend in het systeem, dan valt die storing in een restgroep en zie je niet welke oorzaak de minuten kost.',
          ],
          simpler: [
            'Een kasboek waarin alle uitgaven onder overig staan, vertelt je niets. Je ziet dat het geld weg is, maar niet waarheen. Pas als je opschrijft waaraan je het uitgeeft, zie je waar je kunt besparen. Zo is een storing met een bekende oorzaak waardevol voor de analyse.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pareto',
          title: 'Twee pareto’s: aantallen en minuten',
          model: { id: 'eng.gridops.learn.pareto', after: 0 },
          teach: [
            'Maak twee pareto’s: storingen per oorzaak, en klantminuten per oorzaak en per streng. Die geven vaak een ander beeld. Graafschade, een graafmachine die een kabel raakt, is de grootste externe oorzaak en komt vaak voor, maar raakt meestal één LS-kabel. Een mof die faalt in een MS-ring kost veel meer minuten.\n\nGraafschade voorkom je samen met aannemers en gemeenten: de KLIC-melding is verplicht onder de WIBON, de wet over informatie van kabels en leidingen, maar handgraven bij kabels gebeurt niet altijd.',
          ],
          why: [
            'Het aantal storingen telt elke storing even zwaar, klantminuten wegen mee hoeveel klanten hoe lang geraakt zijn. Een frequente kleine oorzaak en een zeldzame grote oorzaak staan daardoor op een andere plek in de lijst.',
          ],
          simpler: [
            'Krasjes op je telefoonscherm komen vaak voor en storen nauwelijks. Een gebarsten scherm gebeurt zelden, maar dan doet niets het meer. Tel je alleen hoe vaak iets gebeurt, dan wint het krasje. Kijk je naar hoeveel hinder het geeft, dan wint het gebarsten scherm.',
          ],
          ask: ['r1'],
        },
        {
          id: 'repeat',
          title: 'Herhaalstoringen en slechtst bediende klanten',
          teach: [
            'Een herhaalstoring is dezelfde faalwijze op dezelfde asset die terugkomt, een teken dat de grondoorzaak niet is opgelost. Zie je meerdere storingen in moffen van één type, dan is het een typeprobleem voor het assetmanagement, niet langer een reparatie.\n\nGemiddelden verbergen de slechtst bediende klanten: klanten die vaak of lang zonder stroom zitten, meestal aan één lange streng. Een regio met een prima SAIDI kan een dorp hebben dat vier keer per jaar uitvalt.',
          ],
          why: [
            'Komt dezelfde fout op dezelfde plek terug, dan is de oorzaak nog niet weggenomen. Een gemiddelde telt alle klanten bij elkaar, dus een paar klanten met veel storingen verdwijnen erin.',
          ],
          simpler: [
            'Een rivier die gemiddeld tot de knie komt, kan toch een diepe plek hebben waar je verdrinkt. Het gemiddelde mengt ondiep en diep. Zo is het ook met uitvalminuten: een regio kan goed scoren, terwijl een dorp er steeds uit ligt.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'planned',
          title: 'Gepland en ongepland',
          teach: [
            'Geplande uitvalminuten zijn inmiddels groter dan ongeplande: in 2025 27,2 tegen 23,4 minuten per klant, in 2024 nog 23,3 tegen 23,9 (Netbeheer Nederland). Met meer verzwaring en vervanging stijgt het geplande deel vanzelf.\n\nTegenmiddelen: bundelen in één onderbreking, een aggregaat inzetten zodat klanten stroom houden tijdens het werk, en waar het kan schakelen zonder onderbreking. Het is een afweging tussen kosten, werk dat sneller af is, en minuten voor klanten.',
          ],
          why: [
            'Vervangen en verzwaren kan alleen met een kabel die tijdelijk uit bedrijf is, dus meer werk geeft meer geplande onderbrekingen. Bundelen en een aggregaat verkorten of verbergen die uitval.',
          ],
          simpler: [
            'Om het spoor te vernieuwen, rijden er tijdens de werkzaamheden geen treinen. Hoe meer spoor wordt vervangen, hoe vaker een stuk dicht is. Je vernieuwt dus voor de toekomst en betaalt met hinder nu. Een busverbinding of werk buiten de spits beperkt de last.',
          ],
          ask: ['r3'],
        },
        {
          id: 'review',
          title: 'De lerende evaluatie',
          teach: [
            'Na een grote storing helpt een lerende evaluatie (learning review): wat gebeurde er, wat wisten mensen op dat moment, wat werkte en wat niet? Zonder schuld te zoeken, anders hoor je de helft niet.\n\nDe uitkomst hoort in de planning: meer op afstand bedienbare stations op de strengen met de meeste minuten, een programma voor een moftype, afspraken met een gemeente over graafwerk.',
          ],
          why: [
            'Mensen vertellen alleen wat er echt gebeurde als ze niet bang zijn voor straf. Zonder schuld te zoeken krijg je het hele verhaal, en alleen daarmee vind je een oorzaak die je in de planning of de assets kunt aanpakken.',
          ],
          simpler: [
            'Na een grote oefening bespreekt de brandweer wat er gebeurde: wat zagen we, wat dachten we, wat werkte. Wijst de commandant een schuldige aan, dan zwijgt iedereen. Wijst niemand iemand aan, dan komt het volledige verhaal op tafel. De uitkomst gaat daarna in het draaiboek, niet in een la.',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio had vorig jaar 400 MS-storingen, samen 2,4 miljoen klantminuten. Per oorzaak: graafschade 140 storingen (20% van de klantminuten), moffen 120 storingen (45% van de klantminuten), veroudering van kabel 60 storingen (15%), overig en onbekend 80 storingen (20%).\n\nHet regioteam wil een campagne tegen graafschade, “want dat is de grootste oorzaak”.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Graafschade is 35% van de storingen, maar 20% van de minuten: zo’n 480.000 klantminuten. Moffen zijn 30% van de storingen en 45% van de minuten: zo’n 1.080.000. Op minuten wint de mof.\n\nVolgende vraag: zijn het moffen van één type of uit één periode? Dan is het een typeprobleem voor het assetmanagement. Kijk ook welke strengen de meeste minuten maken; daar helpen op afstand bedienbare stations het snelst. De campagne tegen graafschade kan door, maar is niet de grootste hefboom. En die 80 “overig en onbekend”: verbeter de registratie.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Graafschade halen we vaak, maar dat is één straat. Die moffen leggen een hele ring plat.”',
      recall: [
        {
          q: 'Na elke storing vult de monteur in wat de oorzaak was. Vaak is het laat, en dan kiest hij “onbekend”. Bij de helft van de storingen staat dat er nu. Wat is daarvan het grootste nadeel?',
          options: ['De uitvaltijd per storing wordt te hoog berekend', 'De helft van de storingen telt niet mee in het jaarverslag', 'Je ziet niet meer wat je moet verbeteren om storingen te voorkomen', 'De monteurs krijgen de schuld van de storingen zonder oorzaak'],
          answer: 'Je ziet niet meer wat je moet verbeteren om storingen te voorkomen',
          why: 'Wie storingen wil voorkomen, moet weten waardoor ze komen: graafwerk, oude moffen (verbindingsstukken), vocht. Is de helft onbekend, dan kies je een verbetering op gevoel. Wat één monteur ’s nachts invult, bepaalt zo waar volgend jaar het geld heen gaat.',
        },
        {
          q: 'Van alle oorzaken van buitenaf zorgt graafwerk voor de meeste stroomstoringen. Toch kost graafwerk niet per se de meeste minuten zonder stroom. Hoe kan dat?',
          options: ['Een kabel die is geraakt bij het graven, is binnen een paar minuten gemaakt', 'Minuten door een oorzaak van buitenaf worden niet meegeteld', 'Een graafmachine raakt vaak een straatkabel, en daar zitten weinig huizen aan', 'Graafwerk gebeurt overdag, en dan zijn de meeste mensen niet thuis'],
          answer: 'Een graafmachine raakt vaak een straatkabel, en daar zitten weinig huizen aan',
          why: 'Een straatkabel (laagspanning) voedt een paar tientallen huizen. Gaat er een mof, een verbindingsstuk, stuk in een middenspanningskabel, dan zitten er al snel duizend zonder stroom. Eén zo’n storing weegt dus zwaarder dan een hele reeks kapotgegraven straatkabels.',
        },
        {
          q: 'In een regio zit een klant gemiddeld maar 15 minuten per jaar zonder stroom. In één dorp aan een lange kabel valt de stroom vier keer per jaar uit, steeds door iets anders. Hoe heet zo’n groep in de cijfers?',
          options: ['Klanten met een herhaalstoring', 'Klanten met graafschade', 'Klanten met een typeprobleem', 'Slechtst bediende klanten'],
          answer: 'Slechtst bediende klanten',
          why: 'In een gemiddelde over de hele regio verdwijnt één dorp. Daarom houdt een netbeheerder apart bij wie het vaakst of het langst uitvalt. Een herhaalstoring is iets anders: dan gaat steeds hetzelfde onderdeel op dezelfde manier stuk. Hier is de oorzaak elke keer anders.',
        },
        {
          q: 'Klanten zitten in 2025 langer zonder stroom door gepland werk dan door storingen. De komende jaren groeit die geplande tijd waarschijnlijk nog. Waarom?',
          options: ['Er komt veel werk bij om het net te versterken en te vernieuwen', 'De toezichthouder gaat de minuten op een andere manier tellen', 'Er worden in de straten vaker kabels kapotgegraven', 'Aannemers beginnen vaker te laat aan hun werk'],
          answer: 'Er komt veel werk bij om het net te versterken en te vernieuwen',
          why: 'Voor veel werk aan een kabel moet de stroom eraf. Meer werk betekent dus meer geplande uren zonder stroom. Een netbeheerder kan dat beperken door klussen te bundelen, of door een aggregaat neer te zetten. Kapotgegraven kabels tellen als storing, niet als gepland.',
        },
        {
          q: 'Na een grote stroomstoring wil een team ervan leren, zonder een schuldige te zoeken. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Zet samen op een rij wat er van minuut tot minuut gebeurde',
            'Vraag wat de mensen op die momenten wisten en zagen',
            'Bespreek wat goed ging en wat niet',
            'Spreek af wat er in het net of de planning verandert',
          ],
          why: 'Zoek je meteen naar fouten, dan oordeel je met kennis van achteraf. Weet je eerst wat er gebeurde en wat mensen toen konden weten, dan begrijp je hun keuzes. En zonder de laatste stap verandert er niets.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder bekijkt de storingen van een jaar en ziet drie dingen opvallen. Hoe heet elk van die dingen?',
          kind: 'match',
          pairs: [
            ['Herhaalstoring', 'Dezelfde kabel gaat voor de derde keer op dezelfde manier stuk'],
            ['Typeprobleem', 'In acht plaatsen gaat hetzelfde soort mof (verbindingsstuk) kapot'],
            ['Slechtst bediende klanten', 'Eén dorp valt veel vaker uit dan de rest van de regio'],
          ],
          why: 'Bij elk hoort een andere aanpak. Bij een herhaalstoring is de echte oorzaak nog niet weg. Bij een typeprobleem moet je alle stukken van dat soort nalopen. En slechtst bediende klanten vind je alleen als je verder kijkt dan het gemiddelde.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Na een storing van zes uur in een stadswijk wil de directie weten “wie dit fout heeft gedaan”.',
        ask: 'Wat stel je voor?',
        model: 'Ik zou een lerende evaluatie voorstellen in plaats van een schuldvraag: met de betrokkenen de tijdlijn reconstrueren en vragen wat ze op elk moment wisten. Daarna kijken of het een herhaalstoring of typeprobleem is, en wat het voor de planning betekent: afstandsbediening op die streng, een moffenprogramma, of andere afspraken met de meldkamer.',
        rubric: [
          'Kiest een lerende evaluatie boven schuld zoeken',
          'Reconstrueert de tijdlijn met wat mensen toen wisten',
          'Vertaalt de les naar maatregelen in planning of assets',
        ],
      },
      sayIt: 'Leg een regiomanager in 60 seconden uit waarom de grootste oorzaak van storingen niet altijd de grootste oorzaak van uitvalminuten is.',
      terms: [
        { term: 'Storingsregistratie', def: 'Het vastleggen van elke onderbreking met oorzaak, asset, aantal klanten en duur.' },
        { term: 'Graafschade', def: 'Schade aan een kabel door graafwerk, de grootste externe oorzaak van storingen.' },
        { term: 'Herhaalstoring', def: 'Dezelfde faalwijze op dezelfde asset die terugkomt, een teken dat de grondoorzaak niet is opgelost.' },
        { term: 'Slechtst bediende klanten', def: 'Klanten die veel vaker of langer dan gemiddeld zonder stroom zitten.' },
        { term: 'Lerende evaluatie', def: 'Een bespreking na een incident die zoekt wat er gebeurde en wat mensen wisten, zonder schuld te zoeken.' },
      ],
    },

    // ── Onderwerp 4: Congestiemanagement in de bedrijfsvoering ──
    {
      id: 'eng.gridops.cmbasics',
      gist: 'Congestiemanagement stuurt afname of invoeding op piekmomenten: redispatch via GOPACS, of een contract waarbij de klant onder een afgesproken grens blijft.',
      title: 'Congestiemanagement in de bedrijfsvoering',
      pre: [
        {
          q: 'Een netbeheerder verwacht morgen tussen 17:00 en 19:00 dat een transformator in een onderstation te zwaar belast wordt. Wat kan hij vandaag nog doen?',
          options: ['De transformator vóór morgenavond laten vervangen', 'Flexibiliteit inkopen bij een klant in het gebied', 'De toezichthouder ACM vragen de limiet van de transformator voor morgen te verhogen', 'Afwachten: de beveiliging schakelt de transformator zo nodig uit'],
          answer: 'Flexibiliteit inkopen bij een klant in het gebied',
          why: 'Vervangen kost jaren; voor morgen koopt de netbeheerder flexibiliteit in, bijvoorbeeld via GOPACS of een contract.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat congestiemanagement is',
          teach: [
            'Congestiemanagement betekent afname of invoeding op piekmomenten sturen met contracten of betaalde flexibiliteit, zodat er meer klanten op een vol net passen. Deze les gaat over het dagelijkse werk.\n\nBij veel netbeheerders zit daarvoor een team naast het bedrijfsvoeringscentrum. Het voorspelt elke dag de belasting voor morgen, per station en per kwartier, en grijpt in waar die boven de grens komt.',
          ],
          why: [
            'Een kabel is zwaar belast in een paar uur van de dag. Verschuif je het gebruik in die uren naar elders, dan draagt dezelfde kabel meer klanten, omdat de piek lager wordt zonder dat er iets bijgebouwd wordt.',
          ],
          simpler: [
            'Na afloop van een wedstrijd wil een heel stadion tegelijk door de uitgangen, en dan stokt het. Vertrekt een deel later, omdat het nog iets drinkt of de ploeg wil groeten, dan is dezelfde uitgang genoeg. Zo spreidt congestiemanagement de piek, zodat dezelfde kabel meer huizen kan dragen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'redispatch',
          title: 'Redispatch via GOPACS',
          model: { id: 'eng.gridops.cmbasics.redispatch', after: 0 },
          teach: [
            'Het eerste middel is redispatch: productie of verbruik verschuiven van binnen een congestiegebied naar erbuiten. Dat gaat via GOPACS, het gezamenlijke platform van TenneT en de regionale netbeheerders, sinds 2019.\n\nDe netbeheerder zet een vraag uit. Een partij binnen het gebied biedt aan om minder af te nemen of minder in te voeden, via een handelsplatform dat op GOPACS is aangesloten, zoals ETPA of EPEX SPOT. GOPACS koppelt dat aan een tegengestelde order buiten het gebied, zodat de landelijke balans gelijk blijft.',
          ],
          why: [
            'In het hele net moet productie en verbruik elk moment gelijk zijn. Verschuif je dus binnen het knelpunt iets, dan moet buiten het knelpunt precies het omgekeerde gebeuren, anders raakt de landelijke balans uit evenwicht.',
          ],
          simpler: [
            'Een rugzak hangt zwaar naar links omdat alles in het linkervak zit. Verplaats een deel naar het rechtervak: de rugzak weegt precies evenveel, alleen de verdeling verandert. Zo verplaatst redispatch stroom van binnen naar buiten het knelpunt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contract',
          title: 'CSP en capaciteitscontract',
          teach: [
            'De netbeheerder betaalt het prijsverschil tussen die twee orders, de spread. Bieden mag alleen via een erkende CSP (congestion service provider): een partij die het flexibele vermogen van klanten bundelt en aanbiedt.\n\nHet tweede middel is een contract. Met het capaciteitsbeperkingscontract (CBC) krijgt een klant betaald om onder een afgesproken grens te blijven als de netbeheerder erom vraagt, op vaste momenten of een dag vooraf afgeroepen; het capaciteitssturingscontract (CSC) bouwt daarop voort. Dat is zekerder dan hopen op biedingen.',
          ],
          why: [
            'Bij een contract staan hoeveelheid, grens en afroeptijd vooraf vast, en is de vergoeding afgesproken. De netbeheerder hoeft dus niet te hopen dat er op het juiste moment iemand een bod doet.',
          ],
          simpler: [
            'Een bedrijf houdt een loodgieter op afroep voor een vast bedrag, zodat die komt als het misgaat. Je betaalt ook als er niets gebeurt, maar je weet dat er hulp is. Een bod op een marktplaats is goedkoper, maar niemand garandeert dat iemand reageert. Zo werkt een contract naast redispatch.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'regulated',
          title: 'Gereguleerde vergoeding en prognose',
          teach: [
            'Wat als de biedingen te duur zijn? Dan mag de netbeheerder, volgens de regels in de Systeemcode, overstappen op een gereguleerde vergoeding in plaats van de marktprijs. Netbeheer Nederland noemt dat niet-marktgebaseerd congestiemanagement.\n\nEen typische fout in de praktijk: een prognose die alleen op vorig jaar leunt, terwijl er sinds dit voorjaar een laadplein en drie warmtepompen bij zijn gekomen. Vraag het team: “Hoe vaak klopte de prognose van gisteren voor vandaag?”',
          ],
          why: [
            'Zijn er maar weinig partijen in een klein gebied, dan kan een bieder een hoge prijs vragen, want de netbeheerder heeft die nodig. Een vooraf vastgestelde vergoeding sluit die prijsdruk uit.',
          ],
          simpler: [
            'In een dorp is een enkele cateraar, en de club heeft morgen een lunch nodig voor een feest. De cateraar kan elke prijs vragen, want de club heeft geen keuze. Dan spreekt de club vooraf een vaste prijs af. Zo gaat het ook als een gebied weinig aanbieders van flexibiliteit heeft: de netbeheerder stapt dan over op een vaste vergoeding.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cycle',
          model: { id: 'eng.gridops.cmbasics.cycle', after: 0 },
          title: 'De dagelijkse cyclus',
          teach: [
            'De dagelijkse cyclus: prognose voor morgen, beslissen of er een tekort is, flexibiliteit inkopen of afroepen, de belasting in de gaten houden, en achteraf controleren of de klant echt leverde en afrekenen.\n\nDat is werk met deadlines: biedingen moeten op tijd binnen zijn, en een afroep onder een contract moet vóór een afgesproken tijdstip. Een team dat dit soepel doet, kan meer klanten op hetzelfde net toelaten.',
          ],
          why: [
            'Elke stap gebruikt het resultaat van de vorige: zonder prognose geen tekort, zonder tekort geen inkoop. En markten sluiten op vaste tijden, dus een stap die te laat is, valt buiten de handel.',
          ],
          simpler: [
            'Een strandtent kijkt de avond ervoor naar de weersverwachting en beslist hoeveel personeel en voorraad er nodig zijn. Overdag kijkt de eigenaar of het klopt, en achteraf rekent de eigenaar af. Bestelt de tent te laat, dan is de groothandel dicht. Zo is de cyclus van het congestieteam een keten van tijdgebonden stappen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een onderstation bij een bedrijventerrein van Liander mag 40 MW dragen. De prognose voor morgen: 43 MW tussen 17:00 en 19:00, door koude en een nieuw laadplein. Tekort: 3 MW, 2 uur lang.\n\nHet team zet een vraag uit op GOPACS. Een koelhuis in het gebied biedt via zijn CSP aan om 3 MW minder af te nemen; buiten het gebied neemt een partij 3 MW meer af, zodat de landelijke balans gelijk blijft. Het prijsverschil is € 80 per MWh.\n\nDat is 6 MWh aan redispatch en kost de netbeheerder € 480. Morgen om 19:15 kijkt het team of het koelhuis echt minderde.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De prognose zegt 43 op een trafo van 40. We hebben drie megawatt nodig van vijf tot zeven, de vraag staat op GOPACS.”',
      recall: [
        {
          q: 'Op drukke uren is het net in een gebied vol. De netbeheerder vraagt bedrijven om tegen betaling minder te gebruiken. Ze vragen er veel te veel geld voor. Wat mag hij dan volgens de regels?',
          options: ['De bedrijven afsluiten, en ze weer aansluiten als ze minder vragen', 'Een vaste, door de regels bepaalde vergoeding betalen', 'De transformator binnen een week laten vervangen door een grotere', 'Het handelsplatform voor dat gebied sluiten tot de prijs daalt'],
          answer: 'Een vaste, door de regels bepaalde vergoeding betalen',
          why: 'In een vol gebied zijn er soms maar een paar bedrijven die kunnen helpen. Die zouden dan elke prijs kunnen vragen. Met een vaste vergoeding als stok achter de deur hoeft de netbeheerder daar niet aan mee te doen.',
        },
        {
          q: 'In een vol gebied krijgt een fabriek betaald om 2 megawatt minder stroom te gebruiken. Tegelijk laat het handelsplatform een bedrijf ergens anders in Nederland 2 megawatt méér gebruiken. Waarom doet het dat?',
          options: ['Anders krijgt de fabriek haar geld niet', 'Anders klopt de landelijke balans niet meer', 'De netbeheerder van het gebied wil dat', 'De prijs voor de netbeheerder wordt er lager van'],
          answer: 'Anders klopt de landelijke balans niet meer',
          why: 'In heel Nederland moet er steeds evenveel stroom worden gemaakt als gebruikt. Gebruikt de fabriek ineens minder, dan is er landelijk iets over. Door dat ergens anders te gebruiken, is het volle gebied geholpen en merkt de rest van het land er niets van.',
        },
        {
          q: 'Een koelhuis wil op drukke uren minder stroom gebruiken als de netbeheerder daarvoor betaalt. Het werkt daarvoor met een CSP, een dienstverlener voor congestie. Wat doet die CSP?',
          hint: 'CSP staat voor congestion service provider. Bedenk voor wie zo’n dienstverlener werkt, en wat hij op de markt doet.',
          options: ['Hij bundelt het flexibele vermogen van klanten en biedt het aan', 'Hij koppelt een order in het gebied aan een order erbuiten', 'Hij keurt de biedingen goed namens de toezichthouder ACM', 'Hij voorspelt voor de netbeheerder de belasting per station'],
          answer: 'Hij bundelt het flexibele vermogen van klanten en biedt het aan',
          why: 'Eén koelhuis is vaak te klein of te druk om zelf op de markt te handelen. De CSP voegt klanten samen en zet hun aanbod op het platform GOPACS. Voor redispatch is zo’n tussenpartij verplicht.',
        },
        {
          q: 'Een netbeheerder kan op drukke uren klanten zoeken die tegen betaling minder afnemen (redispatch). Hij kan ook vooraf een contract met een klant sluiten. Wat is het voordeel van zo’n contract?',
          hint: 'Het is een dag voor een koude piek. Waar is de regelkamer met alleen redispatch nog onzeker over?',
          options: ['Het verschuift het verbruik naar buiten het gebied', 'Er is geen prognose van de drukte meer voor nodig', 'De klant moet meedoen als erom gevraagd wordt', 'Het geldt ook voor huishoudens met een warmtepomp'],
          answer: 'De klant moet meedoen als erom gevraagd wordt',
          why: 'Bij redispatch hoop je dat er die dag genoeg klanten bieden. Met een capaciteitsbeperkingscontract (CBC) is de klant verplicht onder de afgesproken grens te blijven. Je weet dus vóór een koude dag al waar je op kunt rekenen.',
        },
        {
          q: 'In een gebied is het stroomnet op winteravonden een paar uur vol. Een groter station komt pas over vijf jaar. De netbeheerder kiest voor congestiemanagement. Wat doet hij dan?',
          hint: 'Bedenk wanneer het net echt vol is, en wat je precies op dat moment zou kunnen veranderen.',
          options: ['Een zwaardere transformator neerzetten in het bestaande station', 'Klanten van het net afkoppelen zodra het te druk wordt', 'Het nieuwe station eerder laten bouwen, voor de volgende winter', 'Klanten betalen om op die drukke uren minder te gebruiken'],
          answer: 'Klanten betalen om op die drukke uren minder te gebruiken',
          why: 'Het net is maar een paar uur per dag vol. Schuift een koelhuis of batterij zijn verbruik naar een ander uur, dan kunnen er in die vijf jaar toch nieuwe klanten bij. Congestie betekent opstopping, net als op de weg. Het grotere station blijft wel nodig.',
        },
        {
          q: 'Een station dreigde gisteravond te vol te raken. De netbeheerder had met klanten afgesproken dat ze tegen betaling minder zouden gebruiken. Toch kwam het station boven zijn grens. Wat kan er mis zijn gegaan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Er waren te weinig klanten gevraagd, door een te lage voorspelling', 'De klanten kregen hun geld later dan beloofd', 'Het werd onverwacht drukker, en het team stuurde niet bij', 'Er waren meer klanten gevraagd dan er nodig waren', 'Een klant leverde minder dan hij had toegezegd'],
          answers: ['Er waren te weinig klanten gevraagd, door een te lage voorspelling', 'Het werd onverwacht drukker, en het team stuurde niet bij', 'Een klant leverde minder dan hij had toegezegd'],
          why: 'Is de voorspelling te laag, dan spreek je met te weinig klanten af dat ze minder gebruiken. Wordt het die dag drukker, dan moet het team bijsturen. En levert een klant niet, dan blijft er een gat. Te veel klanten vragen kost geld en laat betalen is vervelend, maar het station raakt daar niet vol van.',
        },
      ],
      practice: [
        {
          q: 'Een onderstation dreigt op drukke uren te vol te raken. De netbeheerder heeft daar vier vaktermen voor. Wat past bij elke term?',
          kind: 'match',
          pairs: [
            ['Redispatch', 'Voor morgenavond iemand in het gebied zoeken die minder gebruikt, terwijl iemand erbuiten meer gebruikt'],
            ['Capaciteitsbeperkingscontract', 'Een klant belooft vooraf om minder te gebruiken, telkens als erom gevraagd wordt'],
            ['CSP', 'Een bedrijf dat kleine klanten samenvoegt en hun aanbod doorgeeft'],
            ['Gereguleerde vergoeding', 'Een vast bedrag, voor als bedrijven te veel geld vragen'],
          ],
          why: 'Redispatch regel je op het laatste moment, en dan weet je nooit zeker of er iemand meedoet. Met een contract heb je die zekerheid vooraf. Een CSP maakt het mogelijk dat ook kleine klanten meedoen, en de vaste vergoeding voorkomt dat de prijs uit de hand loopt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Het congestieteam is drie mensen groot en werkt elke dag tot laat om biedingen op tijd uit te zetten. Ze vragen of jij “het proces kunt stroomlijnen”.',
        ask: 'Wat vraag je eerst?',
        model: 'Ik zou met ze één dag doorlopen: hoe komt de prognose tot stand, welke deadlines zijn er, en waar gaat de tijd heen? Hoe vaak klopte de prognose, en hoe vaak zetten ze een vraag uit die achteraf niet nodig was? En welk deel van het werk is handwerk, zoals data overtypen, dat geautomatiseerd kan?',
        rubric: [
          'Wil de dagelijkse cyclus met deadlines zien',
          'Vraagt naar de kwaliteit van de prognose',
          'Zoekt naar handwerk dat vervalt of geautomatiseerd kan',
        ],
      },
      sayIt: 'Leg een collega van de klantenservice in 60 seconden uit wat er gebeurt als het congestieteam morgen een tekort ziet.',
      terms: [
        { term: 'Congestiemanagement', def: 'Afname of invoeding op pieken sturen, met contracten en flexibiliteit, zodat er meer klanten op een vol net passen.' },
        { term: 'GOPACS', def: 'Het gezamenlijke platform van de Nederlandse netbeheerders om flexibiliteit tegen congestie in te kopen, vooral als redispatch.' },
        { term: 'Redispatch', def: 'Productie of verbruik verschuiven van binnen een congestiegebied naar erbuiten.' },
        { term: 'CSP', def: 'Congestion service provider: een partij die het flexibele vermogen van klanten bundelt en aanbiedt voor congestiemanagement.' },
        { term: 'Capaciteitsbeperkingscontract', def: 'CBC: een klant krijgt betaald om onder een afgesproken grens te blijven als de netbeheerder erom vraagt; het CSC bouwt hierop voort.' },
      ],
    },
    {
      id: 'eng.gridops.cmstudy',
      gist: 'Voor er een wachtrij komt, onderzoekt de netbeheerder of congestiemanagement het tekort oplost, eerst met vrijwillig flexibel vermogen en pas daarna met verplichte deelname.',
      title: 'Het congestieonderzoek',
      pre: [
        {
          q: 'Er komen meer aanvragen binnen dan een onderstation kan dragen. Wat moet de netbeheerder doen voordat hij nieuwe klanten op een wachtrij zet?',
          options: ['Onderzoeken of klanten op drukke uren minder willen gebruiken', 'Direct de wachtrij openen, op volgorde van binnenkomst', 'De nieuwe aanvragen schriftelijk weigeren', 'Meteen een nieuw onderstation gaan bouwen'],
          answer: 'Onderzoeken of klanten op drukke uren minder willen gebruiken',
          why: 'Misschien is het station maar een paar uur per dag vol. Willen klanten dan tegen betaling minder gebruiken (flexibiliteit), dan is er toch plek voor nieuwe. De regels zeggen daarom: eerst onderzoeken, en pas als het niet lukt een wachtrij.',
        },
      ],
      parts: [
        {
          id: 'shortage',
          title: 'Transportschaarste en het onderzoek',
          model: { id: 'eng.gridops.cmstudy.shortage', after: 0 },
          teach: [
            'Als de vraag naar transport groter wordt dan het net kan dragen, spreekt de netbeheerder eerst van transportschaarste: de verwachte piek, inclusief toegezegde capaciteit en groei, is groter dan wat het net kan dragen.\n\nVoordat er een wachtrij komt, doet hij een congestieonderzoek (congestion study): kan congestiemanagement het tekort oplossen, en hoeveel ruimte maakt dat vrij? Hij kondigt het onderzoek aan en vraagt klanten in het gebied om hun flexibel vermogen.',
          ],
          why: [
            'Een net moet nu en straks genoeg ruimte hebben. Toegezegde capaciteit telt mee, ook als klanten er nog geen gebruik van maken, want zodra ze aansluiten komt hun piek erbij op dezelfde kabel.',
          ],
          simpler: [
            'Een hotel dat meer boekingen heeft aangenomen dan er kamers zijn, merkt het pas als alle gasten komen. De kamers zijn vandaag nog leeg, maar de boekingen tellen al mee. Zo telt de netbeheerder toegezegde capaciteit mee in de verwachte piek.',
          ],
          ask: ['r0'],
        },
        {
          id: 'voluntary',
          title: 'Vrijwillig flexibel vermogen',
          teach: [
            'Flexibel vermogen is vermogen dat een klant op afroep kan verschuiven of verlagen: een koelhuis dat een uur later koelt, een batterij, een fabriek met een gasketel als reserve. Volgens Netbeheer Nederland worden klanten met een aansluiting boven 500 kW gevraagd om aan te bieden; ze bepalen zelf hoeveel en tegen welke prijs.\n\nPas als er te weinig vrijwillig aanbod is, volgt verplichte deelname.',
          ],
          why: [
            'De klant kent de eigen processen en weet het best wat verschuifbaar is en wat dat kost. Door eerst te vragen komt het goedkoopste aanbod boven, en pas als dat tekortschiet is dwang nodig.',
          ],
          simpler: [
            'Als de buurt een opruimdag organiseert, vraag je eerst wie wil meedoen. Wie zich opgeeft, weet zelf welk werk past: harken, tillen of koffie schenken. Komen er te weinig vrijwilligers, dan wijs je buren aan. Zo vraagt de netbeheerder eerst om vrijwillig flexibel vermogen en verplicht pas daarna.',
          ],
          ask: ['r4'],
        },
        {
          id: 'mandatory',
          title: 'Verplichte deelname',
          teach: [
            'Verplichte deelname: in een congestiegebied kan de netbeheerder klanten met een aansluiting vanaf 1 MW verplichten om mee te doen; hij legt zelf de ondergrens vast. Bedrijven met 60 MW of meer gecontracteerd vermogen doen altijd mee, ook buiten congestiegebieden. Bedrijven in de vitale infrastructuur zijn vrijgesteld.\n\nOok verplicht bepaalt de klant zelf zijn prijs. In principe biedt hij al zijn gecontracteerd vermogen aan; een afnemer die dat niet kan, legt schriftelijk uit waarom. Na een verplichting krijgen partijen een aanlooptermijn; die is voor afnemers langer dan voor producenten.',
          ],
          why: [
            'De grootste aansluitingen hebben de meeste verschuifbare belasting, dus een grens op aansluitgrootte haalt het meeste vermogen met de minste klanten. Vitale bedrijven zijn vrijgesteld omdat hun werk niet mag stoppen.',
          ],
          simpler: [
            'Bij droogte geldt een sproeiverbod. De regel begint bij de grote verbruikers, want een sportveld verbruikt veel meer dan de tuinen van losse bewoners. Een ziekenhuis mag wel doorgaan met water, want dat kan niet stoppen. Zo verplicht de netbeheerder de grootste aansluitingen eerst en laat vitale bedrijven vrij.',
          ],
          ask: ['r1'],
        },
        {
          id: 'outcome',
          title: 'De uitkomst van het onderzoek',
          teach: [
            'De uitkomst. Is congestiemanagement mogelijk, dan maakt het capaciteit vrij die de netbeheerder via de wachtrij uitgeeft, volgens de regels voor maatschappelijk prioriteren. Is het niet mogelijk, dan staat in het rapport waarom, en wanneer de verzwaring klaar is.\n\nZijn de prijzen van het aanbod onredelijk hoog, dan krijgen klanten een gereguleerde vergoeding: een vaste, wettelijk bepaalde prijs in plaats van hun eigen bod.',
          ],
          why: [
            'Maakt congestiemanagement ruimte vrij, dan kan die ruimte in de bestaande volgorde aan wachtende klanten worden gegeven. Lukt het niet, dan moeten klanten weten waarom en tot wanneer, zodat ze zelf kunnen plannen.',
          ],
          simpler: [
            'Een gemeente met te weinig parkeerplekken zet bewoners op een wachtlijst. Maakt een nieuwe parkeergarage plekken vrij, dan gaan die naar de bovenste op de lijst. Lukt het niet, dan krijgt iedereen te horen waarom en tot wanneer er gewacht moet worden.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'reliable',
          title: 'Hoe betrouwbaar is flex',
          teach: [
            'Waar experts over discussiëren: hoe betrouwbaar is aangeboden flexibiliteit? Een bedrijf dat op papier 2 MW kan minderen, doet dat misschien niet op een koude dinsdag in januari met een volle orderportefeuille.\n\nEen goed onderzoek kijkt daarom niet alleen naar het totaal aangeboden, maar naar wat er op het piekmoment zeker is. Vraag het team: “Hoeveel van het aangeboden vermogen hebben we vorige winter echt zien leveren?”',
          ],
          why: [
            'Flexibiliteit werkt alleen als iemand op het piekmoment echt minder gebruikt. Op een koude dag is de eigen vraag van het bedrijf het hoogst, dus de belofte op papier is precies dan het zwakst.',
          ],
          simpler: [
            'Een collega belooft je een powerbank te lenen. Op de dag dat jij de powerbank nodig hebt, is die van de collega zelf leeg of nodig voor eigen gebruik. Tel dus alleen mee wat op het piekmoment zeker beschikbaar is, en niet alles wat op papier kan.',
          ],
          example: {
            kind: 'worked',
            text: 'Een onderstation van Enexis mag 50 MW dragen. Met bestaande klanten en toegezegde capaciteit verwacht Enexis een winterpiek van 56 MW: 6 MW tekort, op zo’n 200 uur per jaar. Op de wachtrij staat 9 MW aan nieuwe aanvragen.\n\nIn het congestieonderzoek bieden vier bedrijven samen 10 MW flexibel vermogen aan dat op het piekmoment zeker beschikbaar is. Daarvan is 6 MW nodig om het bestaande tekort te dekken. Er blijft 4 MW over.\n\nDie 4 MW gaat naar de wachtrij, in de volgorde van de prioriteringsregels. De andere 5 MW blijft wachten op de verzwaring of op meer flexibel vermogen.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het onderzoek leverde tien megawatt op, zes gaan op aan het gat dat er al was. Vier kunnen we vrijgeven.”',
      recall: [
        {
          q: 'Een nieuw bedrijf krijgt te horen dat het transformatorstation vol is. Op het drukste uur wordt er maar 60% gebruikt. “Er is 40% over!”, zegt de directeur boos. Welk antwoord klopt?',
          hint: 'De directeur kijkt naar wat er vandaag wordt gebruikt. Naar welk moment moet een netbeheerder ook kijken?',
          options: ['“Overdag is er ruimte, maar ’s avonds zit het station vol.”', '“Die ruimte is beloofd aan bedrijven die nog moeten bouwen.”', '“Volgens de wet mag een station voor hooguit 60% vol zitten.”', '“De meters in het station lopen vaak een jaar achter.”'],
          answer: '“Die ruimte is beloofd aan bedrijven die nog moeten bouwen.”',
          why: 'Wat beloofd is, kan de netbeheerder niet nog een keer weggeven. Draaien straks al die bedrijven, dan is die 40% op. Op het hoogspanningsnet moet er bovendien reserve zijn, voor als er een onderdeel uitvalt. Het station is ’s avonds niet voller: 60% is het drukste uur.',
        },
        {
          q: 'Bij een vol net vraagt de netbeheerder bedrijven om op drukke uren minder te gebruiken. Heel grote bedrijven moeten daar altijd aan meedoen, ook waar het net nog ruimte heeft. Vanaf hoeveel vermogen in het contract geldt dat?',
          options: ['Vanaf een halve megawatt, zoals een groot kantoor', 'Vanaf 1 megawatt, zoals een kleine fabriek', 'Vanaf 60 megawatt, zoals een staalfabriek', 'De grootte telt niet: het gaat om onmisbare bedrijven, zoals voor water'],
          answer: 'Vanaf 60 megawatt, zoals een staalfabriek',
          why: 'Zo’n reus kan ook van een afstand een heel gebied helpen: als hij iets minder gebruikt, scheelt dat evenveel als honderden kleine bedrijven. Vanaf 1 megawatt moet je alleen meedoen in een vol gebied. Bedrijven die het land draaiende houden, zoals waterbedrijven, zijn juist vrijgesteld.',
        },
        {
          q: 'Een netbeheerder onderzoekt of klanten op een vol station op drukke uren minder kunnen gebruiken, zodat er nieuwe bij passen. Uit het onderzoek blijkt dat dat niet kan. Wat gebeurt er dan met nieuwe klanten?',
          options: ['Ze krijgen een vaste vergoeding voor het wachten', 'Ze wachten; het rapport zegt waarom en tot wanneer', 'Ze worden afgewezen en krijgen geen uitleg', 'Ze gaan met hun aanvraag over naar TenneT'],
          answer: 'Ze wachten; het rapport zegt waarom en tot wanneer',
          why: 'Als schuiven met verbruik niet genoeg oplevert, helpt alleen een zwaarder net, en dat duurt jaren. De netbeheerder moet dat in het rapport onderbouwen, zodat klanten weten waar ze aan toe zijn.',
        },
        {
          q: 'Bij een congestieonderzoek vragen klanten zelf een prijs voor het vermogen dat ze kunnen verschuiven. Wanneer krijgen ze in plaats daarvan een vaste, wettelijk bepaalde vergoeding?',
          options: ['Als ze maar een paar uur per jaar hoeven te verschuiven', 'Als ze een aansluiting onder 1 MW hebben', 'Als hun aanbod na de deadline uit de aankondiging binnenkomt', 'Als de aangeboden prijzen onredelijk hoog zijn'],
          answer: 'Als de aangeboden prijzen onredelijk hoog zijn',
          why: 'Bij onredelijk hoge prijzen werkt de markt niet meer: er zijn te weinig aanbieders om uit te kiezen. Dan geldt een gereguleerde vergoeding, een vaste prijs in plaats van het eigen bod.',
        },
        {
          q: 'Welke vormen van flexibel vermogen kan een klant op afroep verschuiven of verlagen? Kies alles wat past.',
          kind: 'all',
          options: ['Een transformator die de netbeheerder zwaarder maakt', 'Een koelhuis dat een uur later koelt', 'Een batterij die op afroep laadt of ontlaadt', 'Een fabriek met een gasketel als reserve'],
          answers: ['Een koelhuis dat een uur later koelt', 'Een batterij die op afroep laadt of ontlaadt', 'Een fabriek met een gasketel als reserve'],
          why: 'Flexibel vermogen is vermogen dat een klant op afroep kan verschuiven of verlagen, zoals een koelhuis, een batterij of een fabriek met een reserveketel. Een zwaardere transformator is verzwaren, geen flexibiliteit.',
        },
        {
          q: 'Een netbeheerder zoekt bedrijven die op koude avonden minder stroom willen gebruiken. Op papier bieden ze samen 10 megawatt aan. In zijn plan rekent hij maar met 6. Waarom is dat verstandig?',
          options: ['Hij mag het hele aanbod volgens de wet niet openbaar maken', 'Niet iedereen kan op zo’n koude avond echt leveren wat hij aanbood', 'Hij hoeft dan ook voor 6 megawatt te betalen, en niet voor 10', 'Hij kan de overige 4 megawatt dan aan andere gebieden verkopen'],
          answer: 'Niet iedereen kan op zo’n koude avond echt leveren wat hij aanbood',
          why: 'Een fabriek kan het die avond te druk hebben, en een batterij kan leeg zijn. Rekent de netbeheerder op alle 10, dan raakt het net overbelast als er een paar afvallen. Kijken hoeveel er vorige winter echt werd geleverd, geeft een eerlijker getal.',
        },
      ],
      practice: [
        {
          q: 'Een groot transformatorstation krijgt meer aanvragen dan het aankan. De netbeheerder onderzoekt of klanten op drukke uren minder kunnen gebruiken. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Hij kondigt het onderzoek aan en vraagt klanten om mee te denken',
            'Grote klanten bieden uit zichzelf aan om minder te gebruiken',
            'Is dat te weinig, dan moeten sommige klanten meedoen',
            'Een rapport zegt of er ruimte komt, en tot wanneer',
          ],
          why: 'Eerst krijgen klanten de kans om vrijwillig mee te doen. Pas als dat te weinig oplevert, wordt het verplicht. Het rapport komt als laatste, want het moet optellen wat het vrijwillige en het verplichte deel samen opleveren.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Een gemeente vraagt boos waarom een nieuw bedrijventerrein op de wachtrij staat: “Jullie hebben toch flexibiliteit ingekocht?”',
        ask: 'Wat zoek je uit voordat je antwoordt?',
        model: 'Ik zou het congestieonderzoek erbij pakken: hoeveel flexibel vermogen is er aangeboden, hoeveel is er op het piekmoment zeker, en hoeveel ging op aan het tekort dat er al was? Wat er overbleef, is via de wachtrij uitgegeven in de volgorde van de prioriteringsregels. Dan kan ik de gemeente laten zien waarom dit terrein nog wacht, en wanneer de verzwaring klaar is.',
        rubric: [
          'Gebruikt het congestieonderzoek als bron',
          'Scheidt aangeboden, zeker en al gebruikt flexibel vermogen',
          'Verwijst naar de prioriteringsregels en de datum van de verzwaring',
        ],
      },
      sayIt: 'Leg een wethouder in 60 seconden uit wat een congestieonderzoek is en waarom het niet altijd ruimte oplevert.',
      terms: [
        { term: 'Transportschaarste', def: 'De verwachte piek, inclusief toegezegde capaciteit en groei, is groter dan wat het net kan dragen.' },
        { term: 'Congestieonderzoek', def: 'Het onderzoek van de netbeheerder of congestiemanagement een tekort kan oplossen, voordat er een wachtrij komt.' },
        { term: 'Flexibel vermogen', def: 'Vermogen dat een klant op afroep kan verschuiven of verlagen.' },
        { term: 'Verplichte deelname', def: 'De plicht voor grote klanten in een congestiegebied om flexibel vermogen aan te bieden.' },
        { term: 'Gereguleerde vergoeding', def: 'Een vaste, wettelijk bepaalde prijs voor flexibel vermogen als de aangeboden prijzen onredelijk hoog zijn.' },
      ],
    },
    {
      id: 'eng.gridops.cmdesk',
      gist: 'De congestiedesk maakt een prognose per station, zet flexibiliteit in en controleert achteraf de levering tegen de baseline.',
      title: 'De congestiedesk draaien',
      pre: [
        {
          q: 'Een koelhuis kreeg betaald om gisteravond 2 megawatt minder stroom te gebruiken. De meter laat zien hoeveel het gebruikte. Hoe weet de netbeheerder of het echt 2 megawatt minder was?',
          options: ['Hij vergelijkt de meter met wat het koelhuis normaal had gebruikt', 'Hij vraagt het koelhuis om een verslag met eigen metingen', 'Hij kijkt of het koelhuis op tijd ja heeft gezegd', 'Hij vergelijkt de meter met de voorspelling voor het hele station'],
          answer: 'Hij vergelijkt de meter met wat het koelhuis normaal had gebruikt',
          why: 'De meter toont alleen wat er gebruikt is, niet wat er bespaard is. Daarvoor heb je een schatting nodig van een gewone avond. Die schatting heet de baseline. Gebruikt het koelhuis normaal 5 megawatt en gisteren 3, dan leverde het 2.',
        },
      ],
      parts: [
        {
          id: 'forecast',
          title: 'De prognose',
          teach: [
            'De prognose (forecast) is het begin van alles: de verwachte belasting per station per kwartier voor morgen, uit gemeten kwartierwaarden, het weer, de dag van de week en wat klanten hebben opgegeven.\n\nTe laag, en het station raakt overbelast; te hoog, en je betaalt voor flexibiliteit die niet nodig was. Een goede desk meet elke dag hoe ver de prognose ernaast zat, per station, en leert ervan.',
          ],
          why: [
            'De verwachte belasting volgt uit eerdere metingen op dat station, aangepast voor weer, weekdag en opgaven van klanten. Een afwijking werkt direct door: te laag laat het station overbelast raken, te hoog koopt flex die niemand nodig had.',
          ],
          simpler: [
            'Een supermarkt bestelt voor het weekend op basis van wat er de weken ervoor werd verkocht en wat het weer wordt. Bestelt de winkel te weinig, dan zijn de schappen leeg. Te veel, en het ligt te bederven. Zo wil de congestiedesk een prognose die klopt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'deploy',
          title: 'Inzet: vraag en afroep',
          teach: [
            'Dan de inzet. Via GOPACS zet het team een vraag uit voor een periode, een gebied en een richting. Voor klanten met een capaciteitscontract (CBC of CSC) volgt een afroep (call-off): het verzoek om voor een bepaalde periode onder de afgesproken grens te blijven, vóór een afgesproken tijdstip.\n\nIntraday kan de desk bijsturen als de prognose verschuift. Tijdens de piek kijkt het bedrijfsvoeringscentrum mee naar de echte belasting.',
          ],
          why: [
            'De vraag op GOPACS legt periode, gebied en richting vast, en een afroep geldt voor een afgesproken periode; zo weet elke partij wat er wanneer moet gebeuren. De prognose schuift tijdens de dag, dus bijsturen houdt het plan op koers.',
          ],
          simpler: [
            'Een thermostaat krijgt een gewenste temperatuur en kijkt steeds of het in huis klopt. Wordt het kouder dan verwacht, dan stookt de ketel bij. Zo zet de desk vooraf een plan uit en stuurt bij als de prognose verschuift, terwijl het bedrijfsvoeringscentrum de echte belasting in de gaten houdt.',
          ],
          ask: ['r5'],
        },
        {
          id: 'baseline',
          title: 'Baseline en leveringsgraad',
          model: { id: 'eng.gridops.cmdesk.baseline', after: 0 },
          teach: [
            'Achteraf de controle. De baseline is wat de klant zonder afroep zou hebben afgenomen of ingevoed. Geleverd is baseline min meting; de leveringsgraad (delivery rate) is geleverd gedeeld door besteld.\n\nEen baseline is een schatting, en daar zit de discussie. Een klant die op de dagen vóór een afroep extra afneemt, krijgt een hogere baseline en lijkt meer te leveren dan hij deed. Netbeheerders gebruiken daarom vaste regels en kijken naar patronen.',
          ],
          why: [
            'Je kunt niet meten hoeveel er niet is afgenomen, alleen wat er is gemeten. Daarom is geleverd het verschil met wat je zonder afroep verwacht had, en dat verwachte getal is een schatting die iemand kan beïnvloeden.',
          ],
          simpler: [
            'Wie wil weten hoeveel kilo een dieet heeft opgeleverd, vergelijkt het gewicht met wat het zonder dieet zou zijn. Dat gewicht kun je niet wegen, alleen schatten. Eet iemand voor de start extra, dan lijkt het afvallen groter dan het is. Zo werkt de baseline bij een afroep.',
          ],
          ask: ['r1', 'r0'],
        },
        {
          id: 'incdec',
          title: 'Het inc-dec-risico',
          teach: [
            'Inc-dec is het risico dat een partij zijn plan zo inricht dat hij betaald wordt om een knelpunt op te lossen dat hij zelf veroorzaakt: eerst veel invoeding opgeven in een vol gebied, dan geld krijgen om die weer terug te nemen. Experts en toezichthouders letten erop; voorkomen doe je met regels voor biedingen en met toezicht op opvallende patronen.\n\nEen ander risico is te weten komen dat je flexibiliteit er niet is op de dag zelf.',
          ],
          why: [
            'De vergoeding hangt aan het oplossen van een knelpunt. Kan een partij dat knelpunt eerst zelf vergroten met het eigen plan, dan loont het om het probleem te maken: wie het veroorzaakt, krijgt er ook voor betaald.',
          ],
          simpler: [
            'Een winkel zet de prijs eerst hoog en geeft daarna een grote korting. Klanten denken een koopje te hebben, maar de prijs was nooit zo hoog. Zo werkt inc-dec: een partij creëert zelf het probleem en laat zich betalen voor de oplossing.',
          ],
          ask: ['r2'],
        },
        {
          id: 'link',
          title: 'Veldwerk en KPI’s',
          teach: [
            'Congestiemanagement en het werk in het veld raken elkaar. Een geplande onderbreking voor een verzwaring kan een station tijdelijk minder sterk maken, en dan is er juist meer flexibiliteit nodig. Een goede desk zit dus in het weekoverleg met de planning.\n\nKPI’s die ertoe doen: hoe ver de prognose ernaast zat, de leveringsgraad, de kosten per vermeden overbelasting, en hoe vaak het station toch boven de grens kwam. Vraag: “Hoe vaak kwam het station vorige maand boven de grens, ondanks inzet?”',
          ],
          why: [
            'Wordt een kabel of station tijdelijk uit bedrijf genomen voor werk, dan kan het net minder dragen dan normaal. In die uren is meer flexibiliteit nodig, dus de desk moet weten wanneer het werk valt.',
          ],
          simpler: [
            'In een pretpark staat een attractie in onderhoud, en dan lopen alle bezoekers naar de andere attracties, die daardoor drukker worden. Een goede parkmanager weet dat vooraf en zet extra personeel bij de andere. Zo overlegt de desk met de planning over werk dat het net tijdelijk zwakker maakt.',
          ],
          example: {
            kind: 'faded',
            text: 'Gisteren riep de desk van Stedin een klant met een capaciteitssturingscontract af: 4 MW minder van 17:00 tot 19:00. De baseline van de klant voor die uren was 10 MW. Gemeten: gemiddeld 7 MW.\n\nIntussen bleek de prognose voor het station 1,5 MW te laag, en de transformator kwam even op 102% van zijn grens.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Er werd 3 MW geleverd van de 4 besteld, een leveringsgraad van 75%. Met de prognose 1,5 MW te laag zat de desk samen 2,5 MW tekort in de piek: vandaar de 102%.\n\nTwee sporen. Met de klant: waarom 1 MW minder, en klopt de baseline? Is dit vaker zo, reken dan met een veiligheidsmarge op zijn levering. Voor de prognose: welke nieuwe klanten of welk weer zaten er niet in? Leg beide vast, en kijk over een maand of de leveringsgraad en de prognosefout verbeteren.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Hij zou vier megawatt minderen, het werden er drie. En onze prognose zat ook nog anderhalf te laag.”',
      recall: [
        {
          q: 'Een fabriek zou op drukke avonden 4 megawatt minder stroom gebruiken, maar het werden er steeds maar 2. De netbeheerder houdt daarvoor de leveringsgraad bij. Die is hier 50%. Wat zegt dat cijfer hem?',
          options: ['Hoeveel de fabriek met haar hulp heeft verdiend', 'Hoeveel van de gevraagde hulp er echt kwam', 'Hoeveel de fabriek op zijn hoogst zou kunnen missen', 'Hoe goed hij de drukke avonden had voorspeld'],
          answer: 'Hoeveel van de gevraagde hulp er echt kwam',
          why: 'Leveringsgraad is geleverd gedeeld door gevraagd: 2 van de 4. Met dat cijfer kan hij de volgende keer beter plannen. Heeft hij 4 megawatt nodig en komt meestal de helft, dan vraagt hij ook andere klanten om hulp.',
        },
        {
          q: 'Een fabriek kreeg betaald om 2 megawatt minder stroom te gebruiken. “Dat hebben we gedaan”, zegt de fabriek. “Het was er maar 1”, zegt de netbeheerder. Over de meter zijn ze het eens. Waar gaat de ruzie dan over?',
          options: ['Over de prijs, want de netbeheerder stelt die één keer per jaar vast', 'Over hoeveel de fabriek zónder verzoek zou hebben gebruikt', 'Over de tijd, want de meter van het station loopt anders', 'Over de weersverwachting, want die kwam die dag niet uit'],
          answer: 'Over hoeveel de fabriek zónder verzoek zou hebben gebruikt',
          why: 'Wat de fabriek anders had gebruikt, kun je niet meten, alleen schatten. En de fabriek kan die schatting beïnvloeden: gebruikt ze de dagen ervoor extra veel, dan lijkt de besparing groter. Spreek dus vooraf af hoe je die schatting maakt. Hij heet de baseline.',
        },
        {
          q: 'Het net in een gebied is vol. Een zonnepark meldt expres dat het morgen heel veel stroom gaat leveren. Daarna laat het zich betalen om toch minder te leveren. Wat is hier aan de hand?',
          options: ['Het park verdient aan een probleem dat het zelf heeft gemaakt', 'Het park helpt het net, zoals de regels dat bedoelen', 'Het park heeft de zon te laag voorspeld en herstelt dat', 'Het park past zijn plan aan omdat het net drukker werd'],
          answer: 'Het park verdient aan een probleem dat het zelf heeft gemaakt',
          why: 'Zonder die eerste melding was er geen probleem geweest, en dus ook niets te betalen. Deze truc heet inc-dec, van increase-decrease: eerst omhoog, dan omlaag. Hij maakt het net duurder voor iedereen. Daarom zijn er regels en toezicht op.',
        },
        {
          q: 'Op de congestiedesk van een netbeheerder zorgen mensen dat het volle stroomnet niet overbelast raakt. Elke week praten ze mee over het werk dat monteurs buiten gaan doen. Waarom?',
          options: ['Zij sturen de monteurs daarna de hele week aan', 'Het werk buiten bepaalt welke klanten een contract krijgen', 'De planners van het werk maken ook de voorspelling van de drukte', 'Voor dat werk gaat soms een kabel uit, en dan kan het net minder aan'],
          answer: 'Voor dat werk gaat soms een kabel uit, en dan kan het net minder aan',
          why: 'Is er een kabel uit voor onderhoud, dan moet de rest van het net zijn stroom overnemen. Juist op die dagen moeten klanten dan misschien wat minder gebruiken. Weet de desk dat een week vooraf, dan kan ze dat op tijd regelen, of vragen om een rustiger dag.',
        },
        {
          q: 'Een netbeheerder voorspelt dat een station vanavond 2 megawatt te veel krijgt. Hij betaalt klanten om samen 2 megawatt minder te gebruiken. ’s Avonds is het drukker dan voorspeld. Wat is het gevolg?',
          options: ['Hij heeft betaald voor hulp die niet nodig was', 'De klanten moeten hun geld voor vanavond teruggeven', 'Er is te weinig hulp, dus het station raakt overbelast', 'De klanten leverden minder dan ze hadden beloofd'],
          answer: 'Er is te weinig hulp, dus het station raakt overbelast',
          why: 'Te laag voorspellen is hier het gevaarlijkst: de klanten doen hun werk, maar het is niet genoeg. Te hoog voorspellen kost alleen geld, voor hulp die je niet nodig had. Daarom rekent een netbeheerder vaak met een beetje extra.',
        },
        {
          q: 'Morgenavond wordt een station waarschijnlijk te druk. Wat kan de netbeheerder nog doen om dat te voorkomen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Bedrijven in het gebied vragen om tegen betaling minder te gebruiken', 'Een klant met een contract oproepen om minder te gebruiken', 'Nieuwe klanten voorlopig niet op de wachtlijst zetten', 'Morgen overdag nog bijsturen als het drukker lijkt te worden'],
          answers: ['Bedrijven in het gebied vragen om tegen betaling minder te gebruiken', 'Een klant met een contract oproepen om minder te gebruiken', 'Morgen overdag nog bijsturen als het drukker lijkt te worden'],
          why: 'Voor morgenavond helpt alleen iets dat morgenavond het verbruik verandert. Klanten op de wachtlijst gebruiken nog geen stroom, dus de lijst sluiten maakt het station niet leger.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder betaalt een bedrijf om op drukke avonden minder stroom te gebruiken. Daar horen vier vaktermen bij. Wat betekent elke term?',
          kind: 'match',
          pairs: [
            ['Baseline', 'De schatting van wat het bedrijf anders had gebruikt'],
            ['Leveringsgraad', 'Welk deel van de gevraagde hulp er echt kwam'],
            ['Afroep', 'Het bericht: vanavond van vijf tot acht graag minder gebruiken'],
            ['Inc-dec', 'Expres een probleem veroorzaken en je laten betalen om het op te lossen'],
          ],
          why: 'Of een klant leverde, zie je alleen door te vergelijken met wat hij anders zou hebben gebruikt. Daar zit ook het gevaar: wie eerst expres meer gebruikt en dan tegen betaling mindert, verdient aan zijn eigen knelpunt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De kosten van congestiemanagement zijn dit jaar verdubbeld. De controller wil “de knop dichtdraaien”.',
        ask: 'Wat vraag je?',
        model: 'Waar komt de verdubbeling vandaan: meer inzet, hogere prijzen, of een prognose die te hoog zit zodat we te veel inkopen? Hoe is de leveringsgraad, en betalen we voor levering die we niet kregen? En wat levert het op: hoeveel klanten zijn er dankzij deze inzet aangesloten? Dichtdraaien kan betekenen dat die klanten weer op de wachtrij moeten.',
        rubric: [
          'Splitst de kostenstijging in volume, prijs en prognosefout',
          'Vraagt naar de leveringsgraad',
          'Zet de kosten af tegen wat de inzet mogelijk maakt',
        ],
      },
      sayIt: 'Leg een controller in 60 seconden uit wat een baseline is en waarom je die nodig hebt om congestiemanagement af te rekenen.',
      terms: [
        { term: 'Prognose', def: 'De verwachte belasting per station per kwartier voor de komende dag.' },
        { term: 'Afroep', def: 'Het verzoek van de netbeheerder aan een klant met een contract om voor een periode onder de afgesproken grens te blijven.' },
        { term: 'Baseline', def: 'Wat een klant zonder afroep zou hebben afgenomen of ingevoed; de maat om levering te meten.' },
        { term: 'Leveringsgraad', def: 'Geleverde flexibiliteit gedeeld door bestelde flexibiliteit.' },
        { term: 'Inc-dec', def: 'Het risico dat een partij betaald wordt om een knelpunt op te lossen dat hij zelf veroorzaakt.' },
      ],
    },
    {
      id: 'eng.gridops.cmvalue',
      gist: 'Congestiemanagement is een brug tot de verzwaring klaar is; flexibiliteit werkt het best bij korte pieken en minder bij lange winterpieken.',
      title: 'Flexibiliteit of wachten: de afweging',
      pre: [
        {
          q: 'Een netbeheerder houdt op een station altijd wat ruimte vrij voor noodgevallen. Nu verkoopt hij ook die ruimte, aan klanten die beloven soms minder te gebruiken. Op een koude avond gaat er een kabel kapot. Wat is het probleem?',
          options: ['De afspraken met die klanten vervallen als er een kabel kapotgaat', 'De kabel mag niet worden gemaakt zolang die afspraken lopen', 'Er is geen ruimte meer om de stroom via een andere kabel te sturen', 'De klanten moeten dan juist méér stroom gaan gebruiken'],
          answer: 'Er is geen ruimte meer om de stroom via een andere kabel te sturen',
          why: 'De vrije ruimte leek ongebruikt, maar was een reservewiel: je hebt het pas nodig als er iets stukgaat. Vakmensen noemen die eis van reserve N-1. Zonder die ruimte blijft het donker tot de kabel is gemaakt, of moeten klanten op een heel slecht moment afgeschakeld worden.',
        },
      ],
      parts: [
        {
          id: 'bridge',
          title: 'Een brug tot de verzwaring',
          model: { id: 'eng.gridops.cmvalue.bridge', after: 0 },
          teach: [
            'Congestiemanagement is een brug, geen eindpunt. De overbruggingsperiode is de tijd tot de verzwaring klaar is; zolang zorgt flexibiliteit ervoor dat klanten niet hoeven te wachten.\n\nDe winst is vrijgespeelde capaciteit: het vermogen dat de netbeheerder dankzij congestiemanagement aan klanten op de wachtrij kan geven. Een fabriek die drie jaar eerder kan elektrificeren, een woonwijk die eerder wordt aangesloten. Dat is wat je afzet tegen de kosten.',
          ],
          why: [
            'Flexibiliteit maakt ruimte vrij die nu al aan wachtende klanten kan worden gegeven, terwijl de verzwaring nog onderweg is. Tot die klaar is, zorgt het voor een overbrugging; daarna is het niet meer nodig.',
          ],
          simpler: [
            'Is een brug in aanbouw, dan zet de gemeente een veerpont in. De pont draagt het verkeer in de tussentijd, kost per overtocht geld en verdwijnt als de brug klaar is. Zo overbrugt congestiemanagement de tijd tot de verzwaring: klanten kunnen alvast verder, en het kost iets.',
          ],
          ask: ['r0'],
        },
        {
          id: 'reliable',
          title: 'Hoe betrouwbaar is de brug',
          teach: [
            'Hoe betrouwbaar is de brug? Flexibiliteit werkt het best bij korte pieken: een paar uur op een zomermiddag met veel zon. Lange winterpieken, uren per avond en dagen achter elkaar, zijn moeilijker: een batterij is na twee uur leeg, en een koelhuis kan niet de hele week later koelen.\n\nDaarom zijn netbeheerders voorzichtig met wat ze uitgeven. Vaak krijgen nieuwe klanten non-firm capaciteit: capaciteit die de netbeheerder mag terugregelen, bijvoorbeeld als de reserve nodig is.',
          ],
          why: [
            'Een batterij heeft een vaste hoeveelheid energie en een proces kan maar even worden uitgesteld. Een korte piek past daarin, een lange niet. Daarom mag de netbeheerder non-firm capaciteit terugregelen, zodat de zekere capaciteit zeker blijft.',
          ],
          simpler: [
            'Een zaklamp met een kleine batterij is prima om even de kelder in te gaan. Moet de zaklamp een hele nacht branden, dan raakt de batterij leeg. Flexibiliteit werkt zo: een korte piek overbrug je makkelijk, een lange winteravond put de energie uit, en processen kunnen ook niet urenlang opschuiven.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contract',
          title: 'Slimmere contracten: het CSC',
          teach: [
            'De contracten worden slimmer. In december 2025 nam de ACM het capaciteitssturingscontract (CSC) op in de code: de netbeheerder mag een klant niet alleen vragen minder te gebruiken, maar ook méér in de richting tegengesteld aan de congestie, bijvoorbeeld een batterij die juist laadt als er veel zon wordt ingevoed. Het bouwt voort op het CBC; de voorwaarden veranderen nog, dus check de actuele code.\n\nDe ACM zet druk: in juni 2026 maakte ze bindende afspraken met zeven netbeheerders, TenneT inbegrepen, om het net beter te benutten.',
          ],
          why: [
            'Bij het capaciteitssturingscontract kan de klant naar beide kanten bewegen: minder gebruiken, of juist meer. Bij een invoedingsknelpunt neemt een batterij bijvoorbeeld het teveel aan zonnestroom op, wat het knelpunt net zo goed verlicht.',
          ],
          simpler: [
            'Het beheer van een stuwmeer kan water vasthouden of juist laten lopen, afhankelijk van wat de rivier nodig heeft. Beide helpen. Een klant met een CSC kan evenzo minder afnemen of juist meer, afhankelijk van waar het net last van heeft.',
          ],
          ask: ['r2'],
        },
        {
          id: 'reserve',
          title: 'Niet te veel op flex uitgeven',
          teach: [
            'Een grens die experts noemen: als je te veel capaciteit op flexibiliteit uitgeeft, stapel je risico. Valt op een koude avond een kabel uit en is de reserve al verkocht (N-1: het net blijft werken als een onderdeel uitvalt), dan heb je geen buffer meer.\n\nDe afweging gaat dus over drie dingen tegelijk: de kosten per vrijgespeelde MW, de zekerheid van de flexibiliteit op het piekmoment, en hoeveel reserve het net overhoudt.',
          ],
          why: [
            'Voor een uitval moet er altijd capaciteit over zijn waarmee een andere route het kan overnemen. Is die reserve als flex uitgegeven, dan blijft er niets over wanneer een kabel op een drukke avond uitvalt.',
          ],
          simpler: [
            'Je auto heeft een reservewiel voor als een band lek raakt. Leen je het uit omdat je het nooit gebruikt, dan sta je langs de weg zodra het gebeurt. Zo is een reserve in het net bedoeld voor een uitval. Geef je die al aan klanten, dan blijft er niets over wanneer een kabel uitvalt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'kpi',
          title: 'Welke KPI’s tellen',
          teach: [
            'KPI’s voor een congestieprogramma: vrijgespeelde MW naar de wachtrij, kosten per vrijgespeelde MW per jaar, leveringsgraad, en hoe vaak het station boven de grens kwam. Euro’s uitgegeven zonder MW vrijgespeeld is het verkeerde doel.\n\nEen fout die je ziet: congestiemanagement als excuus om een verzwaring uit te stellen, tot de flexibiliteit op een winteravond tekortschiet. Vraag: “Wanneer is de verzwaring klaar, en wat doen we als de flex het eerder niet meer haalt?”',
          ],
          why: [
            'Uitgegeven euro’s laten zien wat het kost, niet wat het oplevert. Pas het aantal MW dat naar de wachtrij kan, gedeeld door de kosten, laat zien of het programma loont. De leveringsgraad laat zien of die MW er echt zijn.',
          ],
          simpler: [
            'Een sportschoolabonnement kost een vast bedrag, maar of het de moeite waard is, hangt af van hoe vaak je gaat. Alleen het bedrag zegt niets. Deel je het bedrag door het aantal bezoeken, dan zie je wat een bezoek je kost. Zo toets je een congestieprogramma: euro’s per vrijgespeelde megawatt.',
          ],
          example: {
            kind: 'faded',
            text: 'In een gebied van Liander kost congestiemanagement € 1,2 miljoen per jaar. Het speelt 12 MW vrij, die naar de wachtrij gaan: een bedrijventerrein en een nieuwe wijk. De verzwaring is over vier jaar klaar.\n\nDe flexibiliteit komt vooral uit batterijen en een koelhuis. De piek in dit gebied is een winteravond van 17:00 tot 21:00.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'De kosten per vrijgespeelde MW zijn € 100.000 per jaar, over vier jaar € 4,8 miljoen. Zet dat af tegen wat het terrein en de wijk opleveren als ze vier jaar eerder kunnen starten; voor veel bedrijven is dat meer waard.\n\nMaar kijk naar de zekerheid: een piek van vier uur is lang voor batterijen. Hoeveel van de 12 MW is er op een koude avond zeker? Geef het deel dat onzeker is non-firm uit, houd de N-1-reserve buiten de verkoop, en zorg dat de verzwaring niet schuift omdat “de flex het toch oplost”.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die flex is goud waard in de zomer. Maar een winteravond van vier uur trekken die batterijen niet; dat deel geven we non-firm uit.”',
      recall: [
        {
          q: 'Een directeur wil een verzwaring uitstellen omdat congestiemanagement zo goed werkt. Wat is daarvan het risico op termijn?',
          options: ['De vrijgespeelde capaciteit verdwijnt, omdat flexibiliteit na een jaar niet meer mag', 'De flexibiliteit haalt de pieken op een gegeven moment niet meer, en klanten wachten alsnog', 'De netbeheerder mag geen nieuwe klanten meer op de wachtrij zetten', 'De kosten per vrijgespeelde MW dalen, waardoor het contract vervalt'],
          answer: 'De flexibiliteit haalt de pieken op een gegeven moment niet meer, en klanten wachten alsnog',
          why: 'Congestiemanagement is een brug, geen eindpunt. Wordt het een excuus om de verzwaring uit te stellen, dan haalt de flexibiliteit op een zware winteravond de piek niet meer en wachten de klanten alsnog.',
        },
        {
          q: 'In januari is het net elke avond urenlang te vol, in de zomer soms één uur. ’s Nachts is er altijd ruimte. De netbeheerder wil allebei oplossen met batterijen en fabrieken die even wachten. Waarom lukt dat in januari slechter?',
          options: ['Een batterij raakt leeg, en een fabriek kan niet de hele avond wachten', 'Een batterij krijgt in januari te weinig zonnestroom om te laden', 'Klanten vragen in januari meer geld per keer dan in de zomer', 'Klanten gebruiken in januari minder, dus er valt weinig te schuiven'],
          answer: 'Een batterij raakt leeg, en een fabriek kan niet de hele avond wachten',
          why: 'De meeste batterijen leveren een paar uur stroom, en een koelhuis kan zijn koeling even uitzetten, maar niet een hele avond. En morgen begint het weer. Laden kan ’s nachts uit het net, dus aan de zon ligt het niet. Voor lange winteravonden heb je uiteindelijk een zwaarder net nodig.',
        },
        {
          q: 'Op een zonnige middag is er in een gebied te veel zonnestroom voor de kabels. De netbeheerder wil dat een grote batterij juist dan gaat laden. Hij gebruikt daarvoor een capaciteitssturingscontract. Waarom past dat contract hier?',
          hint: 'Ga eerst na wat een net met te veel invoeding ontlast. Houd daar dan elke optie naast.',
          options: ['Hij mag de batterij daarmee zelf op afstand bedienen', 'Hij kan daarmee vragen om onder een grens te blijven', 'Hij kan daarmee ook vragen om méér te gebruiken', 'Hij mag de batterij daarmee eerder laten aansluiten'],
          answer: 'Hij kan daarmee ook vragen om méér te gebruiken',
          why: 'Is er te veel stroom, dan helpt het als iemand in de buurt die gebruikt. Met het gewone contract (CBC) vraagt de netbeheerder om onder een grens te blijven, en dat past bij een winteravond met te veel verbruik. Dit contract (CSC) werkt twee kanten op. De klant bedient zijn batterij zelf.',
        },
        {
          q: 'Een netbeheerder betaalt klanten om op drukke uren minder te gebruiken, zodat er nieuwe klanten bij kunnen. De directie wil één cijfer om te zien of dat iets oplevert. Welk cijfer kies je?',
          options: ['Hoeveel geld er dit jaar aan die klanten is betaald', 'Hoe vaak klanten dit jaar zijn gevraagd om minder te gebruiken', 'Hoeveel bedrijven er in het gebied aan meedoen', 'Hoeveel ruimte er voor de wachtlijst vrijkwam, en wat die kostte'],
          answer: 'Hoeveel ruimte er voor de wachtlijst vrijkwam, en wat die kostte',
          why: 'Het doel is dat bedrijven op de wachtlijst eerder stroom krijgen. Veel geld uitgeven of vaak vragen zegt alleen dat je druk bezig bent. Pas als je de vrijgekomen ruimte naast de kosten legt, zie je of het beter is dan bijvoorbeeld eerder bouwen.',
        },
        {
          q: 'Een station is vol. De netbeheerder wil klanten betalen om op drukke uren minder te gebruiken, zodat er nieuwe bij kunnen. Waar moet hij naar kijken voordat hij ja zegt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Wat een vrijgemaakte megawatt kost', 'Hoe het bedrijf heet dat de klanten samenbrengt', 'Of de klanten op een koude avond echt minder gebruiken', 'Of er genoeg ruimte overblijft als er een kabel kapotgaat'],
          answers: ['Wat een vrijgemaakte megawatt kost', 'Of de klanten op een koude avond echt minder gebruiken', 'Of er genoeg ruimte overblijft als er een kabel kapotgaat'],
          why: 'Goedkope hulp die op het drukste moment wegvalt, helpt niet. En ook zekere hulp is riskant als er geen ruimte meer over is voor een kapotte kabel. Pas als alle drie kloppen, kun je veilig nieuwe klanten aansluiten.',
        },
      ],
      practice: [
        {
          q: 'Een station is vol, en het grotere station komt pas over vier jaar. Tot die tijd betaalt de netbeheerder klanten om soms minder te gebruiken. Wat betekent elke vakterm?',
          kind: 'match',
          pairs: [
            ['Overbruggingsperiode', 'Die vier jaar'],
            ['Vrijgespeelde capaciteit', 'De ruimte die er zo komt voor bedrijven op de wachtlijst'],
            ['Non-firm', 'Een aansluiting waarbij de netbeheerder je op drukke uren mag terugregelen'],
            ['CSC (capaciteitssturingscontract)', 'Een contract waarmee de netbeheerder ook kan vragen om juist méér te gebruiken'],
          ],
          why: 'Tot de verzwaring er is, kan een netbeheerder toch klanten helpen. Gebruiken anderen op drukke uren minder, dan komt er vermogen vrij voor de wachtrij. Met non-firm sluit een klant eerder aan, in ruil voor soms minder. Een CSC kan juist ook om meer gebruik vragen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Een directeur stelt voor de verzwaring van een onderstation twee jaar uit te stellen: “Congestiemanagement werkt prima, waarom zouden we nu bouwen?”',
        ask: 'Wat vraag je?',
        model: 'Hoe zeker is de flexibiliteit op het zwaarste moment, een koude winteravond van uren? Hoeveel van de vrijgespeelde capaciteit is firm uitgegeven, en hoeveel reserve houdt het net over bij een storing? En wat kost twee jaar extra congestiemanagement, tegenover de klanten die blijven wachten als de flex het niet meer haalt?',
        rubric: [
          'Vraagt naar de zekerheid van flexibiliteit bij lange pieken',
          'Vraagt naar firm en non-firm uitgegeven capaciteit en de reserve',
          'Zet de kosten van uitstel af tegen het risico voor klanten',
        ],
      },
      sayIt: 'Leg een directeur in 60 seconden uit waarom congestiemanagement een brug is en geen vervanging van verzwaren.',
      terms: [
        { term: 'Overbruggingsperiode', def: 'De tijd tot een verzwaring klaar is, waarin congestiemanagement de klanten helpt.' },
        { term: 'Vrijgespeelde capaciteit', def: 'Het vermogen dat de netbeheerder dankzij congestiemanagement aan klanten op de wachtrij kan geven.' },
        { term: 'Non-firm', def: 'Capaciteit die de netbeheerder mag terugregelen, bijvoorbeeld als de reserve nodig is.' },
        { term: 'Capaciteitssturingscontract', def: 'CSC: een contract waarin een klant zijn gebruik op afroep of in vaste blokken beperkt of verhoogt tegen een vergoeding; bouwt voort op het CBC.' },
      ],
    },
  ],
};
