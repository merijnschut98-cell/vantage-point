// Toetsbank eng.fluids (Nederlands): vaste vragen voor de onderwerp- en niveautoetsen. Id’s b1, b2, ... worden nooit hergebruikt; een vervallen vraag komt in retired.
// Merijn, 6 dec: geen enkele vraag uit de lessen komt terug; een variant (zelfde vraag, alle getallen anders) is hooguit een vijfde van de bank. Deze bank heeft er geen.
export default {
  items: [
    // ---- pipes: Stroming en druk in leidingen ----
    {
      id: 'b1',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'Daarboven nemen erosie (de vloeistof slijt de leiding weg), geluid en drukval toe; daaronder kunnen vaste deeltjes bezinken.'
      },
      q: 'Water met zand stroomt door een lange leiding. Om stroom te sparen draait de pomp nu op een kwart van het oude debiet. Na een paar weken zit de leiding vol zand. Hoe komt dat?',
      options: [
        'Het water werd dikker en kon geen zand meer dragen',
        'Het water ging sneller en schuurde de leiding kapot',
        'Het water stroomt te langzaam om het zand mee te nemen',
        'Het water verliest nu meer druk door de wrijving'
      ],
      answer: 'Het water stroomt te langzaam om het zand mee te nemen',
      why: 'Een kwart van het debiet geeft een kwart van de snelheid. Zand blijft pas zweven bij ruwweg 1 meter per seconde; langzamer zakt het naar de bodem. Het water wordt niet dikker, en de drukval wordt bij minder debiet juist kleiner. Stel dus een laagste toerental in, of kies een dunnere leiding.'
    },
    {
      id: 'b2',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'In de praktijk geeft elke bocht, afsluiter en filter zijn eigen drukval; engineers tellen elk als een stuk rechte leiding dat evenveel verliest.'
      },
      q: 'Twee leidingen zijn even dik en voeren evenveel water. Leiding A is 15 meter lang, met negen bochten, drie afsluiters en een filter. Leiding B is 30 meter lang en recht. Welke verliest de meeste druk?',
      options: ['Waarschijnlijk A: elk onderdeel telt als extra buis', 'B: twee keer zo lang is twee keer zoveel verlies', 'Beide evenveel: dikte en debiet zijn gelijk', 'B: door een rechte buis stroomt water sneller'],
      answer: 'Waarschijnlijk A: elk onderdeel telt als extra buis',
      why: 'Elke bocht, afsluiter en filter kost druk, net als een stuk rechte buis. Samen kunnen die meer kosten dan de 15 meter die leiding A korter is. Lengte telt dus wel, maar niet alleen. Het water stroomt in beide even snel, want de dikte en het debiet zijn gelijk.'
    },
    {
      id: 'b3',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'Het getal van Reynolds zegt welke: dichtheid × snelheid × diameter / viscositeit (hoe dik de vloeistof is).'
      },
      kind: 'all',
      q: 'Siroop stroomt zo rustig door een leiding dat hij niet mengt. Je wilt wervels: turbulente stroming. Daarvoor moet het getal van Reynolds omhoog. Wat helpt? Kies alle juiste antwoorden.',
      options: [
        'De siroop warmer maken, zodat hij dunner wordt',
        'Meer siroop per uur door dezelfde leiding pompen',
        'Dezelfde siroop door een wijdere leiding laten stromen',
        'De siroop koelen, zodat hij dikker wordt',
        'De leiding korter maken'
      ],
      answers: [
        'De siroop warmer maken, zodat hij dunner wordt',
        'Meer siroop per uur door dezelfde leiding pompen'
      ],
      why: 'Wervels ontstaan bij een hoge snelheid en een dunne vloeistof. Warme siroop is dunner, en meer siroop per uur betekent meer snelheid. In een wijdere leiding stroomt dezelfde hoeveelheid juist langzamer, en dat weegt zwaarder dan de grotere diameter. De lengte telt niet mee.'
    },
    {
      id: 'b4',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Bij laminaire stroming is hij gewoon 64 / getal van Reynolds.'
      },
      q: 'Een pomp duwt zware olie door een lange leiding. De olie stroomt rustig, in lagen. In de winter slaat de pomp af op te hoge druk, bij hetzelfde debiet. Wat helpt het meest?',
      options: ['De leiding van binnen gladder maken', 'De druk waarbij de pomp afslaat hoger zetten', 'Een sterkere motor op de pomp zetten', 'De leiding met de olie verwarmen'],
      answer: 'De leiding met de olie verwarmen',
      why: 'Koude olie kan vele malen dikker zijn. Stroomt olie in lagen, dan stijgt de wrijving gelijk op met die dikte. Warme olie is dunner, dus dan zakt de druk. Een gladde wand maakt bij zo’n rustige stroming bijna niets uit. Een sterkere motor of een hogere grens belast de leiding nog zwaarder.'
    },
    {
      id: 'b5',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Wandruwheid (roughness) is de hoogte van de oneffenheden op de binnenwand.'
      },
      q: 'Een fabriek kan één oude, ruwe leiding vervangen door een gladde van dezelfde maat. Leiding A voert snel koelwater vol wervels, leiding B dikke shampoo, rustig in lagen. Waar daalt het drukverlies het meest?',
      options: ['Bij de shampoo: die blijft aan ruwe wanden hangen', 'Bij het water: wervels botsen op de ruwe wand', 'Bij beide evenveel: de wanden worden even glad', 'Bij geen van beide: de maat blijft immers gelijk'],
      answer: 'Bij het water: wervels botsen op de ruwe wand',
      why: 'Snel water wervelt tot aan de wand, dus elke oneffenheid geeft extra wrijving. Een gladde wand haalt die weg. Shampoo die in lagen stroomt, glijdt met een heel traag laagje langs de wand; daar maakt ruwheid bijna niets uit. De maat telt zwaar mee, maar die blijft hier gelijk.',
      hint: 'Hoe snel beweegt elke vloeistof vlak langs de wand?'
    },
    {
      id: 'b6',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Dat is het klassieke sluipende verlies: dezelfde pomp levert elk jaar een beetje minder, en niemand merkt het tot er een nieuwe gebruiker bijkomt.'
      },
      kind: 'match',
      q: 'Drie leidingen leveren minder water dan verwacht. Wat is bij elke leiding de waarschijnlijkste oorzaak?',
      pairs: [['Het debiet daalt al jaren langzaam', 'Roest en aanslag maken de buis ruwer en nauwer'], ['Een korte, nieuwe leiding haalde haar debiet nog nooit', 'De bochten en afsluiters kosten zelf veel druk'], ['Sinds het onderhoud van gisteren is het debiet laag', 'Een filter is verkeerd teruggezet of verstopt']],
      why: 'Kijk naar het moment. Een langzame daling past bij roest en aanslag, die elk jaar iets groeien. Een plotselinge daling na onderhoud wijst op het onderdeel waaraan gewerkt is. Is het verlies er vanaf het begin, kijk dan naar het ontwerp: bochten en afsluiters tellen als extra meters buis.'
    },
    {
      id: 'b7',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Tegen drukstoten: kleppen langzaam sluiten, ruim langer dan de tijd die de golf nodig heeft om de leiding op en neer te lopen, en windketels (surge vessels) op lange leidingen.'
      },
      q: 'Aan het eind van een lange waterleiding gaat een klep in 2 seconden dicht. Bij elke keer sluiten schudt de leiding, en er is al een steun losgeraakt. Wat pak je het eerst aan?',
      options: ['De steunen van de leiding zwaarder maken', 'De klep veel langzamer laten sluiten', 'Een dunnere leiding nemen, met minder water erin', 'De klep vervangen: hij sluit niet goed meer'],
      answer: 'De klep veel langzamer laten sluiten',
      why: 'Een lange leiding vol stromend water heeft veel vaart. Stopt dat water in 2 seconden, dan loopt er een drukgolf terug: waterslag. Sluit de klep langzaam, dan blijft die golf klein. Zwaardere steunen houden de leiding vast, maar de drukstoot blijft. In een dunnere leiding stroomt het water sneller, en dat maakt de klap groter.'
    },
    {
      id: 'b8',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Experts discussiëren over het eindorgaan: een klep regelt snel en fijn; een toerenregeling (volgend onderwerp) verspilt minder.'
      },
      q: 'Een pomp brengt water naar een tank op 40 meter hoogte. Een klep knijpt de stroom af. Een leverancier wil de pomp langzamer laten draaien en belooft een enorme besparing. Wat is het beste oordeel?',
      options: [
        'Er is winst, maar minder: de 40 meter hoogte blijft',
        'Er is geen winst: zo’n pomp moet vol blijven draaien',
        'De belofte klopt: zonder klep is er geen verlies meer',
        'Houd de klep: afknijpen kost geen extra stroom'
      ],
      answer: 'Er is winst, maar minder: de 40 meter hoogte blijft',
      why: 'Een klep verspilt druk, dus langzamer draaien scheelt echt. Maar de leverancier rekent alsof er alleen wrijving is. Hier moet de pomp steeds genoeg druk maken voor 40 meter, dus het toerental kan maar een beetje omlaag. Vraag om een berekening met de hoogte erin.'
    },
    {
      id: 'b9',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'Ze stromen meestal laminair, waar de wrijving ruwweg evenredig met de snelheid stijgt, niet met het kwadraat.'
      },
      q: 'Een ontwerper kiest een leiding en een pomp voor verf, met de vuistregels voor water. Verf is dik, maar wordt dunner als ze sneller stroomt. Wat vraag je hem?',
      options: ['“Hoe dik is deze verf in het blik, als ze stilstaat?”', '“Is gemeten hoe dik ze is bij onze snelheid?”', '“Hoe zwaar is een liter van deze verf?”', '“Kan de pomp kleiner, nu stromende verf dunner is?”'],
      answer: '“Is gemeten hoe dik ze is bij onze snelheid?”',
      why: 'De regels voor water gaan uit van een dunne vloeistof die wervelt. Verf stroomt rustig in lagen, en haar dikte verandert met de snelheid. De dikte in het blik zegt dus te weinig; je hebt een meting nodig bij de snelheid in de leiding. Zonder die meting is ook een kleinere pomp een gok.'
    },
    {
      id: 'b10',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'Vervangen door een dikkere legt de productie stil; een parallelle leiding ernaast verdeelt het debiet, en twee gelijke leidingen dragen elk de helft, dus de drukval zakt naar zo’n kwart.'
      },
      kind: 'best',
      q: 'Een fabriek heeft een kwart meer water nodig, maar de leiding is te krap en de pomp zit op zijn maximum. De fabriek moet blijven draaien. Wat is de beste keuze?',
      options: [
        'De leiding vervangen door een dikkere',
        'Een tweede, gelijke leiding ernaast leggen',
        'Een sterkere pomp op dezelfde leiding zetten',
        'Het debiet in kleine stappen verhogen'
      ],
      answer: 'Een tweede, gelijke leiding ernaast leggen',
      close: 'De leiding vervangen door een dikkere',
      why: 'Door twee gelijke leidingen stroomt elk de helft, dus de wrijving zakt sterk. De tweede kun je leggen terwijl de eerste werkt. Een dikkere leiding wint als de fabriek toch al een tijd stilligt. Een sterkere pomp betaalt jarenlang voor de extra wrijving.'
    },
    // ---- pumps: Pompen ----
    {
      id: 'b11',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Verander het leidingwerk en het werkpunt schuift over de pompkarakteristiek.'
      },
      kind: 'match',
      q: 'Er verandert iets aan een koelcircuit met een centrifugaalpomp. Wat gebeurt er met het debiet en met de druk direct na de pomp?',
      pairs: [
        [
          'Een klep na de pomp gaat verder dicht',
          'Minder debiet, meer druk'
        ],
        [
          'Er komt een aftakking bij die opengaat',
          'Meer debiet, minder druk'
        ],
        [
          'De waaier van de pomp is versleten',
          'Minder debiet, minder druk'
        ]
      ],
      why: 'Maak je de weg nauwer, dan komt er minder water door en loopt de druk op. Geef je het water een extra weg, dan gebeurt het omgekeerde. Een versleten waaier maakt de pomp zelf zwakker, dus zakken beide. Zo zie je aan twee metingen of je bij de leiding of bij de pomp moet zoeken.'
    },
    {
      id: 'b12',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Een verdringerpomp (tandwiel, lob, schroef, zuiger, membraan) duwt per omwenteling een vast volume, dus zijn debiet verandert nauwelijks met de druk.'
      },
      q: 'Een reactor heeft precies 40 liter additief per uur nodig. De druk in de reactor wisselt tussen 6 en 10 bar. Welke pomp past het best?',
      options: ['Een grote centrifugaalpomp met een klep erachter', 'Een centrifugaalpomp die bij 10 bar 40 liter geeft', 'Een membraanpomp met een vast volume per slag', 'Twee kleine centrifugaalpompen naast elkaar'],
      answer: 'Een membraanpomp met een vast volume per slag',
      why: 'Bij een centrifugaalpomp hangt het debiet af van de tegendruk. Wisselt die van 6 naar 10 bar, dan wisselt ook de dosering, met welke klep of waaier dan ook. Een membraanpomp duwt per slag evenveel, bijna los van de druk. Hij heeft wel een overdrukventiel nodig, voor als de leiding verstopt raakt.'
    },
    {
      id: 'b13',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Hydraulisch vermogen = dichtheid × g × debiet × opvoerhoogte; de motor moet dat leveren gedeeld door het pomprendement.'
      },
      q: 'Een centrifugaalpomp gebruikt 20 kW om water te verpompen. Nu gaat er pekel door, die 1,25 keer zo zwaar is per liter. Debiet, toerental en rendement blijven gelijk. Hoeveel vermogen is er nodig?',
      options: ['16 kW', '20 kW', '25 kW', '31 kW'],
      answer: '25 kW',
      why: 'De pomp brengt evenveel liters even hoog, maar elke liter weegt 1,25 keer zoveel. Het vermogen stijgt dus even hard mee: 20 × 1,25 = 25 kW. De druk na de pomp stijgt ook met 1,25. Controleer dus of de motor en de leiding dat aankunnen voordat je van vloeistof wisselt.',
      hint: 'Denk aan het gewicht dat de pomp per seconde verplaatst.'
    },
    {
      id: 'b14',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'In zulke systemen is de besparing kleiner dan de derdemachtswet suggereert: vraag hoeveel van de opvoerhoogte statisch is.'
      },
      kind: 'match',
      q: 'Een pomp gaat 10% langzamer draaien. Hoeveel water komt er dan nog, bij elk van deze drie systemen?',
      pairs: [
        [
          'Een gesloten koelcircuit, zonder hoogteverschil',
          'Zo’n 10% minder'
        ],
        [
          'Een leiding naar een tank die 30 meter hoger staat',
          'Duidelijk meer dan 10% minder'
        ],
        [
          'Een drukvat waarvoor de pomp al bijna zijn hoogste druk nodig had',
          'Bijna niets meer'
        ]
      ],
      why: 'Zonder hoogte volgt het debiet het toerental. Moet het water omhoog, dan gaat eerst een vast deel van de druk op aan die hoogte. De druk van de pomp daalt sneller dan het toerental, dus er blijft minder over. Had de pomp al bijna al zijn druk nodig, dan houdt de stroom vrijwel op.'
    },
    {
      id: 'b15',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'Bij systemen die vooral wrijving zijn, zoals circulatiecircuits, ventilatie en koelcircuits, bespaart toerenregeling meestal veel meer.'
      },
      kind: 'all',
      q: 'Langzamer draaien spaart stroom als een machine vaak minder hoeft te geven en geen hoogte hoeft te overwinnen. Waar loont een frequentieregelaar? Kies alle juiste antwoorden.',
      options: [
        'Een koelpomp in een gesloten kring, meestal half nodig',
        'Een ketelpomp die dag en nacht evenveel debiet levert',
        'Een koelpomp met een klep die het hele jaar half dicht staat',
        'Een brandweerpomp die 20 uur per jaar draait',
        'Een ventilator die ’s nachts half zoveel hoeft te geven',
        'Een pomp naar een tank op 50 meter hoogte'
      ],
      answers: [
        'Een koelpomp in een gesloten kring, meestal half nodig',
        'Een koelpomp met een klep die het hele jaar half dicht staat',
        'Een ventilator die ’s nachts half zoveel hoeft te geven'
      ],
      why: 'De twee koelpompen en de ventilator geven vaak meer dan nodig is; dat overschot haal je weg. De ketelpomp heeft geen overschot. De brandweerpomp draait te weinig uren om een regelaar terug te verdienen. De pomp naar de hoge tank moet vooral hoogte halen, en dat lukt niet als hij langzaam draait.'
    },
    {
      id: 'b16',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'Kosten: de regelaar zelf, zo’n 3% verlies in de regelaar, harmonischen (harmonics: vervorming van de netspanning die transformatoren kan opwarmen en andere apparatuur kan storen), en lagerstromen: kleine stroompjes door de motorlagers die er putjes in branden.'
      },
      q: 'Drie grote pompen kregen een frequentieregelaar en gebruiken nu minder stroom. Toch wordt de transformator warmer, en andere apparatuur heeft storingen. Wat is de waarschijnlijkste oorzaak?',
      options: [
        'De pompen koelen de transformator niet meer genoeg',
        'De regelaars vervormen de stroom in het net',
        'De pompen trekken bij laag toerental meer stroom',
        'De regelaars staan te dicht bij de transformator'
      ],
      answer: 'De regelaars vervormen de stroom in het net',
      why: 'Een regelaar neemt stroom op in korte pulsen. Die vervorming, harmonischen genoemd, maakt de transformator warm en stoort andere apparatuur, ook als het verbruik daalt. Meet hoe sterk de vervorming is. Smoorspoelen of filters maken de stroom weer gladder.'
    },
    {
      id: 'b17',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'Boven het ontwerpdebiet draaien verhoogt NPSHr.'
      },
      q: 'Sinds de lente levert een pomp 30% meer water dan daarvoor. Nu zitten er diepe putjes in de waaier van de pomp, terwijl het water schoon is. Wat laat je het eerst nakijken?',
      options: ['Of de leiding ná de pomp wijd genoeg is', 'Of de motor genoeg vermogen over heeft', 'Of de lagers van de pomp versleten zijn', 'Of de druk aan de inlaat hoog genoeg is'],
      answer: 'Of de druk aan de inlaat hoog genoeg is',
      why: 'Bij meer debiet heeft de pomp meer inlaatdruk nodig, terwijl de zuigleiding minder overhoudt. Zakt de druk te ver, dan ontstaan er dampbellen die in de pomp dichtklappen (cavitatie). Dat slaat putjes in de waaier. Een zwakke motor, een krappe leiding erna of versleten lagers maken zulke putjes niet.'
    },
    {
      id: 'b18',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'NPSHa (available, beschikbaar) volgt uit de installatie: de druk op het vloeistofoppervlak als opvoerhoogte, plus de vloeistofhoogte boven de pompinlaat, min de wrijving in de zuigleiding (de leiding van tank naar pomp), min de dampspanning als opvoerhoogte.'
      },
      q: 'Een pomp zuigt water aan uit een vat waarin het water kookt. In de pomp ontstaan dampbellen, die hem beschadigen. Welke wijziging helpt?',
      options: [
        'De druk in het vat nog verder verlagen',
        'Een grotere waaier in de pomp zetten',
        'De klep vóór de pomp iets dichtdraaien',
        'De pomp een paar meter lager plaatsen'
      ],
      answer: 'De pomp een paar meter lager plaatsen',
      why: 'Kokend water wordt bij iets minder druk meteen damp. Extra druk bij de inlaat krijg je hier alleen van het gewicht van het water erboven, en dat groeit als de pomp lager staat. Een klep vóór de pomp kost juist druk. In een vat met minder druk kookt het water koeler, maar het blijft koken.'
    },
    {
      id: 'b19',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'De waaier afdraaien (impeller trimming) volgt de affiniteitswetten voor de diameter: debiet met de diameter, opvoerhoogte met het kwadraat, vermogen ruwweg met de derde macht.'
      },
      kind: 'best',
      q: 'Een koelpomp levert het hele jaar een kwart te veel water, en dat blijft zo. Wat is de beste manier om daar voor weinig geld stroom te besparen?',
      options: [
        'De klep na de pomp verder dichtdraaien',
        'Een frequentieregelaar op de pomp zetten',
        'De waaier (het draaiende wiel) kleiner maken',
        'Een kleinere motor op dezelfde pomp zetten'
      ],
      answer: 'De waaier (het draaiende wiel) kleiner maken',
      close: 'Een frequentieregelaar op de pomp zetten',
      why: 'Een kleinere waaier spaart hier ongeveer evenveel stroom als een regelaar, voor veel minder geld. Een regelaar is beter als de behoefte wisselt, bijvoorbeeld per seizoen. Met een klep blijft de pomp druk maken die je weggooit. Een kleinere motor raakt overbelast, want de pomp vraagt nog evenveel vermogen.'
    },
    {
      id: 'b20',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'De opties, ruwweg op volgorde: uitzetten wat niet nodig is (pompen voor niks, open bypassleidingen); systeemverliezen weghalen (kleppen open, filters schoon); goed dimensioneren (waaier afdraaien, kleinere pomp); toerenregeling; rendement herstellen door revisie.'
      },
      kind: 'order',
      q: 'Een pompenhuis verspilt stroom. Eerst haal je de verspilling uit het systeem, daarna pas je de pompen aan. In welke volgorde doe je dit?',
      items: [
        'De open omloop sluiten, waardoor water voor niets rondgaat',
        'Het filter schoonmaken waar het overgebleven water door moet',
        'Bij deze lage weerstand meten welke waaiers te groot zijn, en ze verkleinen',
        'Op de pomp met de passende waaier een regelaar zetten',
        'Nameten hoeveel stroom het pompenhuis nu minder gebruikt'
      ],
      why: 'Eerst stopt het water dat niets doet, dan gaat de weerstand omlaag. Pas daarna weet je hoeveel de pomp echt moet leveren en welke waaier past. De regelaar volgt daarna de wisselende vraag. Begin je met een regelaar terwijl het filter vol zit, dan bespaar je minder dan beloofd.'
    },
    // ---- heat: Warmteoverdracht en warmtewisselaars ----
    {
      id: 'b21',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Isolatie werkt omdat ze stilstaande lucht vasthoudt in vezels of schuim.'
      },
      q: 'Om een stoomleiding zit wol als isolatie. Omdat er weinig ruimte is, drukt een monteur de wol plat. De buitenkant wordt daarna veel heter. Hoe komt dat?',
      options: ['In platte wol zit minder stilstaande lucht', 'In platte wol zit meer materiaal dat isoleert', 'De stoom in de leiding is heter geworden', 'Platte wol ligt strakker tegen de hete buis'],
      answer: 'In platte wol zit minder stilstaande lucht',
      why: 'Niet de wol houdt de warmte tegen, maar de lucht die tussen de vezels stilstaat. Druk je die lucht eruit, dan gaat de warmte er veel makkelijker doorheen. Hoe strak de wol ligt, doet er weinig toe. Is er weinig ruimte, kies dan dunner materiaal dat beter isoleert.'
    },
    {
      id: 'b22',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Natte isolatie isoleert slecht, en water onder de beplating veroorzaakt corrosie onder isolatie (corrosion under insulation).'
      },
      q: 'Een koude waterleiding loopt door een warme, vochtige hal. Een aannemer wil hem isoleren met open wol, net als de stoomleiding ernaast. Waarom gaat dat mis?',
      options: [
        'Vocht uit de lucht wordt water in de koude wol',
        'Wol laat bij lage temperatuur veel meer warmte door',
        'De mantel om de wol trekt warmte uit de hal aan',
        'Isoleren heeft geen zin bij zo’n klein verschil'
      ],
      answer: 'Vocht uit de lucht wordt water in de koude wol',
      why: 'Vochtige lucht kruipt door de open wol naar de koude buis en wordt daar water, zoals op een koud glas. Natte wol isoleert slecht en de buis gaat roesten. Bij een stoomleiding droogt het vocht juist weg. Een koude leiding heeft schuim nodig waar geen lucht doorheen kan, met dichte naden.'
    },
    {
      id: 'b23',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Isolatie beschermt mensen ook tegen brandwonden.'
      },
      kind: 'all',
      q: 'Een leiding met water van 120 °C loopt op hoofdhoogte door een hal. Wat levert isoleren op? Kies alle juiste antwoorden.',
      options: [
        'Er is minder brandstof nodig om het water heet te houden',
        'Niemand verbrandt zich nog aan de buitenkant',
        'Het water komt heter aan bij de gebruikers',
        'De leiding kan meer druk aan',
        'De buis kan onder de isolatie niet meer roesten'
      ],
      answers: [
        'Er is minder brandstof nodig om het water heet te houden',
        'Niemand verbrandt zich nog aan de buitenkant',
        'Het water komt heter aan bij de gebruikers'
      ],
      why: 'Isolatie houdt warmte binnen, en dat werkt naar drie kanten: minder brandstof, heter water aan het eind en een veilige buitenkant. De buis zelf wordt niet sterker. Roesten kan juist wel: water dat onder de isolatie komt, blijft daar zitten en je ziet het niet.'
    },
    {
      id: 'b24',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'Die volgt uit elk van beide stromen: Q = m × cp × ΔT (massadebiet × soortelijke warmte × temperatuurverschil).'
      },
      q: 'Een rapport rekent uit hoeveel stoom nodig is om olie te verwarmen. De ingenieur nam voor een kubieke meter 1.000 kilo, zoals bij water. In het echt is er minder stoom nodig. Hoe komt dat?',
      options: ['De stoom geeft meer warmte af dan gedacht', 'De olie heeft per kilo meer warmte nodig', 'De olie weegt per liter minder dan water', 'De olie komt kouder binnen dan water'],
      answer: 'De olie weegt per liter minder dan water',
      why: 'Hoeveel warmte je nodig hebt, hangt af van het aantal kilo’s. Een kubieke meter van deze olie weegt zo’n 850 kilo, geen 1.000. Het rapport verwarmt op papier dus kilo’s die er niet zijn. Had olie per kilo meer warmte nodig, dan kwam er juist stoom tekort.'
    },
    {
      id: 'b25',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'Haalt een wisselaar zijn temperatuur niet meer, vraag dan wat er veranderd is: hoger debiet, vervuiling (fouling) op de wand (aanslag die U verlaagt), een warmer koelmedium, of lucht of condensaat (gecondenseerde stoom) dat een deel van het oppervlak blokkeert.'
      },
      q: 'Een koeler koelt een product met water. Vandaag komen het product én het water allebei warmer naar buiten dan normaal. Wat erin gaat is even warm als altijd, en het productdebiet is gelijk. Waar zoek je het eerst?',
      options: [
        'Bij vuil op de platen van de koeler',
        'Bij de pomp van het product',
        'Bij de temperatuur van het koelwater dat erin gaat',
        'Bij de toevoer van het koelwater'
      ],
      answer: 'Bij de toevoer van het koelwater',
      why: 'Stroomt er minder koelwater, dan warmt elke liter meer op en neemt het water samen toch minder warmte mee. Dat past bij beide metingen. Vuil op de platen is de bekendste oorzaak van slecht koelen, maar dan zou het water juist kouder naar buiten komen. Kijk naar een verstopte zeef of een halfdichte klep.'
    },
    {
      id: 'b26',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'Een platenwarmtewisselaar is een pakket dunne, geprofileerde platen met rubberen pakkingen: compact, efficiënt, makkelijk open te maken en te reinigen; veel in voeding en installatietechniek, maar beperkt in druk en gevoelig voor deeltjes.'
      },
      q: 'Een zuivelfabriek zoekt een warmtewisselaar voor een schoon product bij lage druk. Hij moet snel open kunnen, zodat je van binnen elk oppervlak kunt controleren. Welk type past, en waarom?',
      options: ['Een buizenwisselaar: je trekt de bundel er zo uit', 'Een buizenwisselaar: die kan de hoogste druk aan', 'Een platenwisselaar: die is het kleinst en zuinigst', 'Een platenwisselaar: je haalt de platen los van elkaar'],
      answer: 'Een platenwisselaar: je haalt de platen los van elkaar',
      why: 'Een platenwisselaar is een pakket dunne platen met rubbers ertussen. Maak je het pakket open, dan zie je elke plaat aan beide kanten. Hij is ook klein en zuinig, maar daar vroeg de fabriek niet om. Bij hoge druk of vuile stromen wint de buizenwisselaar.',
      hint: 'De vraag noemt twee wensen voor deze warmtewisselaar. Toets elke optie op beide.'
    },
    {
      id: 'b27',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'Vervuiling (fouling) voegt een weerstand toe, de vervuilingsweerstand (fouling resistance): 1 / U vuil = 1 / U schoon + vervuilingsweerstand, in m² °C per W.'
      },
      q: 'Een leverancier rekent bij een melkkoeler geen extra platen voor aanslag. “Onze platen geven warmte zo goed door dat een dun laagje niets uitmaakt.” Wat antwoord je?',
      options: [
        '“Akkoord: op zulke goede platen blijft niets zitten.”',
        '“Reken extra platen: juist hier telt aanslag zwaar.”',
        '“Akkoord: aanslag kost een goede en slechte koeler evenveel.”',
        '“Verhoog liever het debiet, dan is aanslag geen probleem.”'
      ],
      answer: '“Reken extra platen: juist hier telt aanslag zwaar.”',
      why: 'Een laagje aanslag houdt warmte tegen, en die hoeveelheid is altijd ongeveer gelijk. Bij een slechte wisselaar valt dat weg tegen de rest. Bij heel goede platen is het opeens een groot deel: de koeler kan een kwart slechter gaan werken. Daarom rekenen ontwerpers vaak 10 tot 25% extra.'
    },
    {
      id: 'b28',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'Een krappe naderingstemperatuur verkleint de LMTD, dus het oppervlak moet groeien.'
      },
      q: 'Een warmtewisselaar bestaat in drie maten. Van klein naar middel is in 2 jaar terugverdiend, van middel naar groot in 10. In één keer van klein naar groot duurt 4 jaar. De grens is 5 jaar. Wat kies je?',
      options: ['Klein: die kost het minst', 'Groot: 4 jaar is onder de grens', 'Middel: de volgende stap duurt te lang', 'Klein: 2 en 10 jaar samen is te lang'],
      answer: 'Middel: de volgende stap duurt te lang',
      why: 'Beoordeel elke stap apart. De eerste stap haalt de grens ruim, dus wie klein kiest, laat een goede investering liggen. Die 4 jaar voor groot lijkt goed, maar komt door de sterke eerste stap: het extra geld voor de tweede komt pas na 10 jaar terug.'
    },
    {
      id: 'b29',
      topic: 'heat',
      level: 4,
      source: { lesson: 'eng.fluids.recovery', quote: 'In batchfabrieken past de timing zelden, dus overbrugt warmteopslag, zoals een buffertank met heet water, het gat.' },
      kind: 'order',
      q: 'Een fabriek maakt haar producten per partij. Ze wil warmte van de ene stap gebruiken in een andere. Zet de stappen op volgorde.',
      items: ['Opschrijven welke stromen moeten koelen en welke moeten opwarmen', 'Koppelen wat qua temperatuur bij elkaar past', 'Nagaan of elk paar op hetzelfde moment draait', 'Warmte opslaan waar de tijden niet passen', 'Na de start controleren of de warmte echt wordt gebruikt'],
      why: 'Je kunt pas koppelen als je de stromen kent. Daarna telt de tijd: bij werken per partij is de ene stap vaak klaar voordat de andere begint. Een tank met heet water overbrugt dat. De laatste controle is nodig omdat een wisselaar soms wordt omzeild zonder dat iemand het merkt.',
    },
    {
      id: 'b30',
      topic: 'heat',
      level: 4,
      source: {
        lesson: 'eng.fluids.recovery',
        quote: 'Stopt de ene, dan moet de andere nog steeds op stoom of koelwater kunnen draaien.'
      },
      q: 'Een warmtewisselaar geeft 160 van de 200 kW die een product nodig heeft. Een kleine stoomverwarmer doet de rest. De productie draait dag en nacht, maar de wisselaar moet soms uit voor reiniging. Wat adviseer je?',
      options: ['De verwarmer vervangen door een van 200 kW', 'De verwarmer vervangen door een van 160 kW', 'Niets veranderen, en in het weekend reinigen', 'Niets veranderen, en de wisselaar heter water geven'],
      answer: 'De verwarmer vervangen door een van 200 kW',
      why: 'Staat de wisselaar uit, dan moet de verwarmer alles alleen doen: 200 kW. Met 160 kW kom je 40 kW tekort, want de oude verwarmer is dan vervangen. In het weekend draait de productie ook. Heter water helpt niet als de wisselaar uit staat. Leg ook een leiding om de wisselaar heen.'
    },
    // ---- utilities: Stoom en utilities ----
    {
      id: 'b31',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Experts zien het verschil aan de vorm: verse stoom uit een kapotte pot is de eerste centimeters helder; flashstoom is meteen wit, lui en nat.'
      },
      kind: 'match',
      q: 'Een condenspot laat water uit een stoomleiding weg en houdt de stoom tegen. Wat is er aan de hand in deze drie situaties?',
      pairs: [
        [
          'Uit de condensaattank komt een trage, witte pluim',
          'Normaal: heet water kookt even op'
        ],
        [
          'Achter een condenspot komt een straal die eerst helder is',
          'De condenspot staat open en lekt stoom'
        ],
        [
          'Een verwarmer wordt niet warm, en de condenspot is koud',
          'De condenspot zit dicht en houdt water vast'
        ]
      ],
      why: 'Echte stoom zie je niet; pas verderop wordt hij wit. Een straal die eerst helder is, is dus stoom die ontsnapt. Een pluim die meteen wit is, komt van heet water dat bij lagere druk even kookt. Blijft de pot koud, dan staat er water in de verwarmer, en dat kan harde klappen geven.'
    },
    {
      id: 'b32',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Condenseert 1 kg van ongeveer 7 bar(g), dan komt er zo’n 2.050 kJ vrij, bij een vaste temperatuur van ongeveer 170 °C.'
      },
      q: 'Een product moet 95 °C worden. Nu gebeurt dat met stoom. Een project wil gratis restwarmte gebruiken: water van 90 °C. Wat is het probleem?',
      options: ['Het water geeft zijn warmte te langzaam af', 'Het water heeft ook een condenspot nodig', 'Het water is te moeilijk te regelen', 'Het water is zelf kouder dan 95 °C'],
      answer: 'Het water is zelf kouder dan 95 °C',
      why: 'Warmte gaat van warm naar koud, dus een product wordt nooit warmer dan het water ernaast. Weggooien hoef je het idee niet: laat het hete water voorverwarmen en laat stoom de laatste graden doen. Een condenspot hoort bij stoom, niet bij heet water.'
    },
    {
      id: 'b33',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Daardoor is stoom compact te verdelen en makkelijk te regelen: de stoomdruk bepaalt de verwarmingstemperatuur.'
      },
      q: 'Vruchtenpuree brandt aan als de wand van de verwarmer heter wordt dan 125 °C. De wand wordt even heet als de stoom. Je wilt zo snel mogelijk verwarmen. Welke stoom kies je?',
      options: [
        '0,5 bar: stoom van 111 °C',
        '1 bar: stoom van 120 °C',
        '1,5 bar: stoom van 127 °C',
        '2 bar: stoom van 134 °C'
      ],
      answer: '1 bar: stoom van 120 °C',
      why: 'De druk bepaalt hoe heet de stoom is. Hoe heter de stoom, hoe sneller het gaat, dus je zoekt de heetste die onder 125 °C blijft. Stoom van 111 °C kan ook, maar is trager. Bij 127 °C brandt de puree vast, en dan moet je stoppen om schoon te maken.'
    },
    {
      id: 'b34',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'Een toren kan alleen koelen richting de natteboltemperatuur: de laagste temperatuur die verdamping in de buitenlucht kan halen.'
      },
      kind: 'all',
      q: 'Een proces heeft koelwater van 28 °C nodig. Buiten is het 35 °C, maar een nat oppervlak koelt door verdamping af tot 22 °C. Wat kan het koelwater leveren? Kies alle juiste antwoorden.',
      options: [
        'Een koeltoren, waarin water verdampt',
        'Een droge koeler met een heel groot oppervlak',
        'Een koelmachine op stroom',
        'Een droge koeler met een sterkere ventilator',
        'Twee droge koelers achter elkaar'
      ],
      answers: [
        'Een koeltoren, waarin water verdampt',
        'Een koelmachine op stroom'
      ],
      why: 'Een droge koeler blaast lucht van 35 °C langs buizen, dus het water wordt nooit kouder dan 35 °C, hoe groot of sterk hij ook is. In een toren verdampt water, en zo komt hij een paar graden boven de 22 °C uit. Een koelmachine kan het ook, maar gebruikt meer stroom.'
    },
    {
      id: 'b35',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'De COP (coefficient of performance) van een koelmachine is de geleverde koude per eenheid elektriciteit, vaak zo’n 3 tot 6 voor watergekoelde machines.'
      },
      q: 'Een koelmachine levert 500 kW kou. De koeltoren die haar warmte afvoert, is ook op 500 kW gekozen. Op warme dagen blijkt de toren te klein. Wat is er vergeten?',
      options: [
        'De stroom van de koelmachine wordt ook warmte',
        'De toren had op de stroom gekozen moeten worden',
        'De koelmachine maakt de buitenlucht vochtiger',
        'De toren koelt ’s zomers met vochtige lucht slechter'
      ],
      answer: 'De stroom van de koelmachine wordt ook warmte',
      why: 'De toren moet twee dingen kwijt: de warmte uit het proces en de stroom die de koelmachine zelf gebruikt. Die stroom komt er vaak als zo’n kwart extra bij, dus hier ongeveer 625 kW. Vochtige lucht maakt het wel moeilijker, maar daar wordt een toren al op uitgezocht.'
    },
    {
      id: 'b36',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'Een droge koeler (dry cooler) blaast lucht over vinnenbuizen en komt nooit onder de luchttemperatuur.'
      },
      q: 'Een koelmachine maakt het hele jaar water van 8 °C. Een leverancier wil dat in de winter gratis doen met een droge koeler, die buitenlucht langs buizen blaast. Wat vraag je als eerste?',
      options: [
        'Hoeveel uur per jaar het buiten kouder is dan 8 °C',
        'Hoe vochtig de buitenlucht in de winter is',
        'Of de droge koeler groter kan voor de warme zomerdagen',
        'Of de koelmachine daarna verkocht kan worden'
      ],
      answer: 'Hoeveel uur per jaar het buiten kouder is dan 8 °C',
      why: 'Een droge koeler maakt water nooit kouder dan de buitenlucht. Voor water van 8 °C moet het buiten nog een paar graden kouder zijn. Het aantal van die uren bepaalt dus de besparing. Vocht telt bij een koeltoren, waar water verdampt. In de zomer heb je de koelmachine nog nodig.'
    },
    {
      id: 'b37',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'Nederlandse fabrieken wegen nu ook e-boilers en warmtepompen af tegen gas; de gas- en stroomprijs beslissen.'
      },
      q: 'Een fabriek heeft twee stoomketels: een elektrische met 99% rendement en een gasketel met 88%. Toch stookt ze bijna altijd op gas. Wanneer is de elektrische ketel wel de voordeligste?',
      options: ['Dag en nacht: dan telt 99% rendement het zwaarst', 'Op uren dat stroom heel goedkoop is', 'In de winter: dan is er de meeste stoom nodig', 'Bij lage druk: dan is het water minder heet'],
      answer: 'Op uren dat stroom heel goedkoop is',
      why: 'Rendement zegt hoeveel energie je kwijtraakt, niet wat die energie kost. Per kWh kost stroom meestal veel meer dan gas, en 11 procentpunt minder verlies maakt dat niet goed. Dag en nacht draaien maakt het verschil juist groter. Op uren met heel goedkope stroom draait het om. Daarom is het vaak slim de gasketel ernaast te houden.'
    },
    {
      id: 'b38',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'Een ketel die bij lage last aan en uit pendelt, verspilt ook: bij elke herstart spoelt koude lucht de hete vuurhaard door, en de mantelverliezen blijven bij elke last gelijk.'
      },
      q: 'In de zomer heeft een fabriek zo weinig stoom nodig dat één ketel genoeg is. Toch draaien er twee, op lage stand. “Zo werkt geen van beide te hard,” zeggen de operators. Wat adviseer je?',
      options: ['Zo laten: op lage stand is een ketel het zuinigst', 'Zo laten: anders heeft de fabriek geen reserve', 'Per dag wisselen welke ketel het hardst werkt', 'Eén laten draaien, met de andere als reserve'],
      answer: 'Eén laten draaien, met de andere als reserve',
      why: 'Een hete ketel verliest warmte door zijn wand, ook als hij bijna niets doet. Met twee ketels verlies je dat dubbel. Op lage stand gaan ze ook steeds aan en uit, en bij elke start blaast koude lucht door de hete ketel. Een reserve hoeft niet mee te draaien: ze moet kunnen starten.'
    },
    {
      id: 'b39',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Voorkom dubbeltellingen tussen projecten die dezelfde kWh claimen.'
      },
      q: 'Een fabriek repareert eerst haar persluchtlekken: 20% minder stroom. Daarna komt er een zuiniger compressor, die 15% bespaart. De energiemanager belooft samen 35%. Klopt dat?',
      options: [
        'Nee, minder: die 15% geldt voor wat er overblijft',
        'Ja: je mag de besparingen bij elkaar optellen',
        'Nee, meer: de twee maatregelen versterken elkaar',
        'Ja, zodra de compressor een vol jaar draait'
      ],
      answer: 'Nee, minder: die 15% geldt voor wat er overblijft',
      why: 'Stel dat het verbruik nu 100 is. Na de lekken is het 80. De compressor bespaart 15% van die 80, dus 12. Samen is dat 32%, geen 35%. Zo’n verschil lijkt klein, maar een rapport dat steeds optelt, belooft al snel meer dan de rekening laat zien.'
    },
    {
      id: 'b40',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Dicht lekken voordat je een nieuwe compressor of ketel dimensioneert, anders koop je capaciteit voor verliezen.'
      },
      q: 'Een fabriek heeft een nieuwe stoomketel nodig. Er gaat nu veel stoom verloren door kapotte condenspotten en kale leidingen. Repareren is binnen een jaar terugverdiend. Wat is het beste plan?',
      options: [
        'Nu een ketel voor de huidige piek kopen, later repareren',
        'Nu repareren, en toch de grote ketel kopen voor groei',
        'Eerst repareren, dan meten en daarop de ketel kiezen',
        'Nu een kleinere ketel kopen, later repareren'
      ],
      answer: 'Eerst repareren, dan meten en daarop de ketel kiezen',
      why: 'In de piek van nu zit ook de stoom die verloren gaat. Na de reparatie is er minder nodig, maar hoeveel minder weet je pas als je meet. Een te grote ketel draait jarenlang onzuinig. Een kleinere nu kopen is een gok: tot de reparatie komt hij stoom tekort.'
    },
  ],
};
