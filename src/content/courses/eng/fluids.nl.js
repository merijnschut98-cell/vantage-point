// eng.fluids (NL): Pompen, stroming en warmte als 4 onderwerpen × 4 niveaus: stroming en druk in leidingen, pompen, warmteoverdracht en warmtewisselaars, stoom en utilities.
export default {
  lessons: [
    // Onderwerp: Stroming en druk in leidingen
    {
      id: 'eng.fluids.flow',
      gist: 'Wrijving verbruikt de druk die de pomp maakt; bij turbulente stroming groeit de drukval ongeveer met het kwadraat van het debiet.',
      title: 'Druk, debiet en drukval',
      pre: [
        {
          q: 'Het debiet door een bestaande leiding verdubbelt. De stroming is turbulent (wervelend), zoals in de meeste procesleidingen. Wat gebeurt er ongeveer met de druk die in de leiding verloren gaat aan wrijving?',
          options: ['Die verdubbelt ongeveer, net als het debiet', 'Die blijft gelijk, want de leiding is hetzelfde', 'Die wordt ongeveer vier keer zo groot', 'Die halveert, want de vloeistof stroomt sneller'],
          answer: 'Die wordt ongeveer vier keer zo groot',
          why: 'Bij turbulente stroming groeit de wrijvingsdrukval ongeveer met de snelheid in het kwadraat: 2 × 2 = 4.',
        },
      ],
      parts: [
        {
          id: 'head',
          title: 'Druk en opvoerhoogte',
          teach: [
            'Vloeistof stroomt van hoge naar lage druk. Een pomp maakt de druk; leidingen, bochten, afsluiters (valves), filters en warmtewisselaars (die warmte van de ene vloeistof aan de andere geven) verbruiken die door wrijving.\n\nPompmensen praten in opvoerhoogte: de hoogte in meters tot waar de pomp de vloeistof zou kunnen opstuwen. 10 m water is ongeveer 1 bar. Een centrifugaalpomp, een pomp met een draaiend wiel erin, geeft met elke dunne vloeistof dezelfde opvoerhoogte; de druk die dat oplevert schaalt met de dichtheid (density), de massa per m³.',
          ],
          why: [
            'Vloeistof zoekt de weg naar lagere druk, dus de pomp bouwt aan het begin druk op en wrijving neemt die onderweg weg. Een kolom vloeistof drukt met zijn gewicht, daarom kun je druk ook als hoogte in meters uitdrukken.',
          ],
          simpler: [
            'Denk aan een watertoren boven een dorp. Hoe hoger het water staat, hoe harder het uit de kraan komt. Daarom zeggen pompmensen dat een pomp vloeistof zoveel meter kan opstuwen, in plaats van zoveel druk te geven. Onderweg door de buizen gaat een deel van die kracht verloren.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'drop',
          title: 'Drukval en debiet',
          teach: [
            'De drukval is de druk die tussen twee punten verloren gaat aan wrijving. Bij turbulente stroming, de wervelende stroming in de meeste procesleidingen, groeit die ongeveer met de snelheid in het kwadraat. Verdubbel het debiet (flow) in dezelfde leiding en de drukval wordt ongeveer vier keer zo groot.\n\nDaarom lukt meer door een bestaande leiding duwen vaak niet: de pomp kan die extra druk niet leveren. Eén maat grotere leiding verlaagt de snelheid, en de drukval zakt flink.',
          ],
          why: [
            'Bij turbulente stroming wervelt de vloeistof tegen de wand en tegen zichzelf. Meer snelheid betekent meer vloeistof die per seconde botst, en elke botsing is ook harder, dus de wrijving groeit met het kwadraat.',
          ],
          simpler: [
            'Denk aan een drukke gang na een concert. Als iedereen sneller loopt, stoten mensen vaker en harder tegen elkaar en tegen de muren, en het kost veel meer moeite om vooruit te komen. Een bredere gang geeft iedereen meer ruimte, dus daar is het veel rustiger.',
          ],
          ask: ['r0'],
        },
        {
          id: 'speed',
          title: 'Snelheid en leidingmaat',
          teach: [
            'Snelheid = debiet / doorsnede van de leiding, het oppervlak van de binnencirkel. Gangbare ontwerpsnelheden voor waterachtige vloeistoffen zijn 1 tot 3 m/s. Daarboven nemen erosie (de vloeistof slijt de leiding weg), geluid en drukval toe; daaronder kunnen vaste deeltjes bezinken.\n\nLeidingmaat wordt gegeven als DN, de nominale diameter in mm: DN50 is ongeveer 50 mm inwendig. De echte binnenmaat hangt af van de wanddikte, dus vraag ernaar als het krap wordt.',
          ],
          why: [
            'Dezelfde hoeveelheid vloeistof moet door minder doorsnede, dus de vloeistof stroomt sneller. Snelle vloeistof schuurt en maakt lawaai; langzame vloeistof kan zijn vaste deeltjes niet meer dragen, die zakken dan naar de bodem.',
          ],
          simpler: [
            'Denk aan een beek. Waar de beek breed is, stroomt het water traag en blijft het zand op de bodem liggen. Waar de beek smal wordt, stroomt het snel en schuurt het de oever weg. Een leiding krijgt daarom een maat in het midden: niet te smal, niet te breed.',
          ],
          ask: ['r4'],
        },
        {
          id: 'laminar',
          title: 'Laminair of turbulent',
          teach: [
            'Langzame, dikke stroming is laminair: lagen schuiven netjes langs elkaar, het snelst in het midden. De meeste stroming van dunne vloeistoffen is turbulent.\n\nHet getal van Reynolds zegt welke: dichtheid × snelheid × diameter / viscositeit (hoe dik de vloeistof is). Onder ongeveer 2.300 laminair, boven ongeveer 4.000 turbulent. Water met 1,4 m/s in een buis van 50 mm geeft zo’n 70.000; een dikke siroop in dezelfde buis kan onder de 100 zakken. Turbulentie mengt goed en draagt warmte goed over; laminaire stroming warmt traag op.',
          ],
          why: [
            'Stroperigheid dempt elke verstoring, dus een langzame of dikke vloeistof blijft in nette lagen. Bij hoge snelheid wint de neiging om rechtdoor te stromen en slaan verstoringen om in wervels. Reynolds weegt die twee af.',
          ],
          simpler: [
            'Honing die van een lepel druipt, vloeit in gladde lagen: de dikte dempt elke onrust. Water dat als waterval naar beneden stort, kolkt en spat, omdat het te snel is om rustig te blijven. Dat kolken mengt alles door elkaar, ook de warmte.',
          ],
          model: { id: 'eng.fluids.flow.laminar', after: 0 },
          ask: ['r3', 'c0'],
        },
        {
          id: 'fittings',
          title: 'Bochten, filters en leidingkeuze',
          teach: [
            'In de praktijk geeft elke bocht, afsluiter en filter zijn eigen drukval; engineers tellen elk als een stuk rechte leiding dat evenveel verliest. Een verstopt vuilfilter (strainer), een grof filter dat vuil opvangt, kan een paar keer zoveel druk kosten als een schoon.\n\nExperts discussiëren over leidingmaat: een dikkere leiding kost meer bij aanschaf, een dunnere kost twintig jaar pompenergie. Scherpe vraag als een leiding niet levert: “Wat is nu de druk vóór en na elk filter en elke afsluiter?”',
          ],
          why: [
            'Waar de stroming van richting verandert of door een vernauwing moet, laat de stroming los van de wand en wervelt. Dat kost energie net als wrijving. Een dichtgeslibd filter perst alles door een kleiner gat, dus daar groeit het verlies.',
          ],
          simpler: [
            'Denk aan een snelweg. Op het rechte stuk rijdt iedereen soepel door. Bij een scherpe bocht of waar rijstroken samenkomen remmen auto’s af en trekken weer op, en dat kost tijd en brandstof. Een leiding met bochten en filters verliest druk op dezelfde manier.',
          ],
          example: {
            kind: 'worked',
            text: 'Een koelwatercircuit pompt 10 m³ per uur door een DN50-leiding. De snelheid is dan zo’n 1,4 m/s en de wrijvingsdrukval 0,8 bar.\n\nEen nieuwe machine vraagt het dubbele debiet, 20 m³ per uur. De snelheid wordt 2,8 m/s en de drukval ongeveer vier keer zo groot, zo’n 3,2 bar. De pomp kan bij dat debiet maar 2 bar leveren, dus dat gaat niet. Met een DN80-leiding zakt de snelheid naar zo’n 1,1 m/s en de drukval naar zo’n 0,3 bar: de leiding was het probleem, niet de pomp.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Verdubbel het debiet in die leiding en je hebt vier keer de druk nodig. Dat trekt de pomp niet, dus we gaan een maat groter.”',
      recall: [
        {
          q: 'Door een leiding stroomt 12 m³ water per uur. Het water wervelt (turbulente stroming) en verliest 0,5 bar aan wrijving. Het debiet gaat naar 18 m³ per uur in dezelfde leiding. Wat gebeurt er ongeveer met de drukval?',
          hint: 'Kijk eerst met welke factor het debiet groeit. Groeit de drukval bij turbulente stroming met dezelfde factor, of sneller?',
          options: ['Hij stijgt evenredig met het debiet, naar zo’n 0,75 bar', 'Hij stijgt met het kwadraat van het debiet, naar zo’n 1,1 bar', 'Hij blijft ongeveer gelijk, want de leiding is niet veranderd', 'Hij wordt ongeveer drie keer zo groot, naar zo’n 1,5 bar'],
          answer: 'Hij stijgt met het kwadraat van het debiet, naar zo’n 1,1 bar',
          why: 'Bij turbulente stroming groeit de drukval ongeveer met het debiet in het kwadraat: anderhalf keer zoveel debiet geeft ongeveer 2,25 keer zoveel drukval, dus zo’n 1,1 bar.',
        },
        {
          q: 'Een pomp stuwt water door een lange leiding met een filter naar een open tank. Er zitten drukmeters bij de ingang en de uitgang van de pomp, na het filter en bij de tank. Waar is de druk het hoogst?',
          options: ['Bij de tank, want daar hoopt het water zich op', 'Overal gelijk, want water laat zich niet samendrukken', 'Bij de uitgang van de pomp, want daarna gaat er druk verloren', 'Bij de ingang van de pomp, want daar begint de leiding'],
          answer: 'Bij de uitgang van de pomp, want daarna gaat er druk verloren',
          hint: 'Volg het water van de pomp naar de tank en vraag je bij elk onderdeel af wat het met de druk doet.',
          why: 'De pomp bouwt de druk op bij zijn uitgang. Vanaf daar nemen de leiding en het filter hem stukje bij beetje af, tot het water de open tank instroomt.',
        },
        {
          q: 'Dezelfde centrifugaalpomp, bij hetzelfde debiet en toerental, pompt nu een dunne vloeistof met een dichtheid van 1.200 kg/m³ in plaats van water (1.000 kg/m³). Wat verandert er?',
          options: ['De opvoerhoogte zakt zo’n 20%, de druk in bar blijft gelijk', 'Zelfde opvoerhoogte in meters, zo’n 20% meer druk in bar', 'Opvoerhoogte en druk blijven allebei gelijk aan die met water', 'Het debiet verdubbelt ongeveer omdat de vloeistof zwaarder is'],
          answer: 'Zelfde opvoerhoogte in meters, zo’n 20% meer druk in bar',
          why: 'Een centrifugaalpomp geeft voor elke dunne vloeistof dezelfde opvoerhoogte; druk = dichtheid × g × opvoerhoogte, dus die stijgt mee met de dichtheid: 1.200 / 1.000 = 20% meer.',
        },
        {
          q: 'Een fabriek verwarmt een dikke saus door hem door een hete buis te pompen. De saus bij de wand is al heet, die in het midden nog koud. Waarom?',
          options: ['Hij stroomt rustig in laagjes, die nauwelijks met elkaar mengen', 'Dikke saus kan minder warmte opnemen dan dunne saus', 'De saus gaat te snel door de buis om warmte op te nemen', 'De wand van de buis laat te weinig warmte door'],
          answer: 'Hij stroomt rustig in laagjes, die nauwelijks met elkaar mengen',
          why: 'De hete saus blijft langs de wand hangen. De koude saus in het midden komt daar nauwelijks, dus de warmte moet er langzaam doorheen kruipen. Stromen in laagjes heet laminair. Mengen helpt daarom veel meer dan een betere wand.',
        },
        {
          q: 'Een ontwerper kiest hoe dik een waterleiding wordt. Hoe dunner de leiding, hoe sneller het water moet stromen. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Voor water kiest hij vaak een snelheid van 1 tot 3 meter per seconde', 'De maat “DN50” betekent dat de leiding vanbinnen 50,0 mm is', 'Stroomt het te snel, dan maakt de leiding lawaai en slijt ze', 'Stroomt het te langzaam, dan zakt vuil naar de bodem', 'Hoe sneller het stroomt, hoe minder wrijving de pomp moet overwinnen'],
          answers: ['Voor water kiest hij vaak een snelheid van 1 tot 3 meter per seconde', 'Stroomt het te snel, dan maakt de leiding lawaai en slijt ze', 'Stroomt het te langzaam, dan zakt vuil naar de bodem'],
          why: 'Te snel en te langzaam hebben allebei een prijs, en daarom is 1 tot 3 meter per seconde gangbaar. Sneller stromen geeft juist meer wrijving. DN is een ronde naam: de echte binnenmaat hangt af van hoe dik de wand is.',
        },
        {
          q: 'Een leiding levert niet het verwachte debiet. Zet de stappen van de aanpak in de goede volgorde.',
          kind: 'order',
          items: ['Meet bij het echte debiet de druk vóór en na elk filter en elke afsluiter', 'Vergelijk elke drukval met het datablad of de verwachting', 'Zoek het onderdeel met de grootste afwijking, bijvoorbeeld een verstopt filter', 'Pas dat onderdeel aan voordat je een grotere pomp of leiding bestelt'],
          why: 'Eén drukmeting zegt niets; pas als je haar met de verwachting vergelijkt, zie je wat er afwijkt. Pak daarna de grootste afwijking, want kleine verschillen lossen het tekort niet op. Vaak is het een vol filter of een kraan die half dicht staat. Een grotere pomp zou dat probleem alleen verbergen.',
        },
      ],
      practice: [
        {
          q: 'Een leverancier legt uit welke pomp en leiding hij aanbiedt. Hij gebruikt vier vaktermen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Opvoerhoogte', 'Pompdruk uitgedrukt in meters vloeistofkolom'],
            ['DN', 'Nominale leidingdiameter in mm'],
            ['Laminair', 'Rustige stroming in lagen, met weinig menging'],
            ['Turbulent', 'Wervelende stroming die goed mengt en warmte goed overdraagt'],
          ],
          why: 'Opvoerhoogte in meters zegt hoe hoog een pomp de vloeistof kan duwen; dat is handig, want het getal is voor water en andere dunne vloeistoffen gelijk. DN is een maatnaam, geen exacte binnenmaat. En het verschil tussen rustig en wervelend is belangrijk: wervelen kost pompdruk, maar warmt wel sneller op.',
        },
      ],
      situation: {
        scene: 'Je zit bij een kunststofklant. Ze willen het debiet in een koelwatercircuit met 40% verhogen om een nieuwe machine te koelen, met de bestaande leidingen en pomp.',
        ask: 'Wat vraag je?',
        model: 'Wat is de drukval in het circuit nu, en wat doet 40% meer debiet daarmee: ongeveer 1,4² = 2 keer de wrijvingsdrukval? Waar op zijn karakteristiek, de grafiek van opvoerhoogte tegen debiet, draait de pomp, en haalt hij die opvoerhoogte bij het hogere debiet? Welk leidingdeel heeft de hoogste snelheid? Misschien is één te krap stuk of een verstopt filter de echte beperking.',
        rubric: [
          'Verwacht dat de wrijvingsdrukval met het debiet in het kwadraat stijgt',
          'Checkt de pompkarakteristiek bij het nieuwe debiet',
          'Zoekt het nauwste stuk of een vernauwing zoals een filter',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom je niet zomaar twee keer zoveel door dezelfde leiding kunt duwen.',
      terms: [
        { term: 'Opvoerhoogte', def: 'Druk, zoals pompdruk, uitgedrukt in meters vloeistofkolom; 10 m water is ongeveer 1 bar.' },
        { term: 'Drukval', def: 'Druk die verloren gaat aan wrijving in leidingen, afsluiters en apparatuur; groeit bij turbulente stroming met de snelheid in het kwadraat.' },
        { term: 'DN', def: 'Nominale leidingdiameter in mm; de echte binnenmaat hangt af van de wanddikte.' },
        { term: 'Laminair', def: 'Rustige stroming in lagen, typisch voor langzame of dikke vloeistoffen; weinig menging.' },
        { term: 'Turbulent', def: 'Wervelende stroming, typisch voor dunne vloeistoffen in procesleidingen; mengt en draagt warmte goed over.' },
        { term: 'Getal van Reynolds', def: 'Getal dat laminair (onder ongeveer 2.300) van turbulent (boven ongeveer 4.000) onderscheidt.' },
      ],
    },
    {
      id: 'eng.fluids.friction',
      gist: 'Drukval = f × (L / D) × ρ × v² / 2, met wrijvingsfactor f uit het Moody-diagram bij turbulente stroming.',
      title: 'Leidingwrijving: Darcy–Weisbach en het Moody-diagram',
      pre: [
        {
          q: 'Een oude koolstofstalen koelwaterleiding levert duidelijk minder debiet dan toen hij nieuw was, met dezelfde pomp op hetzelfde toerental. Wat is de meest waarschijnlijke reden?',
          options: ['Het water is in de loop der jaren merkbaar dikker geworden', 'Pompen verliezen na vijf jaar de helft van hun opvoerhoogte', 'Oude leidingen lekken zo erg dat de debietmeter veel te laag aanwijst', 'Roest en aanslag maakten de wand ruwer en de binnenmaat nauwer'],
          answer: 'Roest en aanslag maakten de wand ruwer en de binnenmaat nauwer',
          why: 'Door roest en aanslag wordt de opening kleiner en de wand korrelig. Het water ondervindt dan meer wrijving, en dezelfde pomp krijgt er minder doorheen. De pomp nakijken kan ook nuttig zijn, maar de helft van zijn opvoerhoogte is hij niet zomaar na vijf jaar kwijt.',
        },
      ],
      parts: [
        {
          id: 'equation',
          title: 'De Darcy–Weisbach-vergelijking',
          teach: [
            'Engineers rekenen leidingwrijving uit met de Darcy–Weisbach-vergelijking: drukval = f × (L / D) × ρ × v² / 2. L is de leidinglengte, D de binnendiameter, ρ (rho) de dichtheid en v de snelheid.\n\nHet laatste stuk, ρ × v² / 2, is de snelheidshoogte (velocity head) uitgedrukt als druk: voor water met 2 m/s is dat 2.000 Pa, 0,02 bar. Twee keer zo lang verdubbelt de drukval; twee keer zo snel maakt hem vier keer zo groot.',
          ],
          why: [
            'Elk stukje leiding wrijft evenveel, dus meer lengte telt gewoon op. Een smallere buis heeft meer wand per liter vloeistof, vandaar L gedeeld door D. De snelheid komt in het kwadraat, omdat meer vloeistof harder tegen de wand botst.',
          ],
          simpler: [
            'Denk aan een fietser tegen de wind. Elke kilometer kost evenveel moeite, dus een langer stuk kost meer. Maar wie sneller trapt, voelt de wind veel sterker: de weerstand groeit sneller dan de snelheid zelf.',
          ],
          ask: ['r0'],
        },
        {
          id: 'factor',
          title: 'De wrijvingsfactor en het Moody-diagram',
          teach: [
            'f is de wrijvingsfactor (friction factor), een getal zonder eenheid. Hij hangt af van Reynolds en de ruwheid van de wand vergeleken met de diameter.\n\nBij laminaire stroming is hij gewoon 64 / getal van Reynolds. Bij turbulente stroming lezen engineers hem af uit het Moody-diagram (Moody chart), in 1944 gepubliceerd door Lewis Moody: een grafiek van f tegen het getal van Reynolds, met één lijn per relatieve ruwheid. Voor gewone stalen leidingen met turbulent water is f meestal 0,015 tot 0,03.',
          ],
          why: [
            'Hoe groter de bobbels op de wand vergeleken met de buis, hoe meer wervels erachter en hoe groter f. Bij laminaire stroming glijden de lagen langs de bobbels, dus telt alleen de stroperigheid mee, via Reynolds.',
          ],
          simpler: [
            'Een schaatser op glad ijs glijdt ver; op ruw, korrelig ijs blijf je haken. Hoe groter de bobbels vergeleken met de schaats, hoe meer weerstand. Het Moody-diagram is een kaart die vertelt hoeveel weerstand je bij welke snelheid en welke ruwheid mag verwachten.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'rough',
          title: 'Ruwheid, roest en aanslag',
          teach: [
            'Wandruwheid (roughness) is de hoogte van de oneffenheden op de binnenwand. Nieuw getrokken rvs, zoals in voedingsfabrieken, zit rond 0,0015 mm; nieuw koolstofstaal rond 0,045 mm. Roest en aanslag (scale) maken oude leidingen veel ruwer en ook nauwer.\n\nDat is het klassieke sluipende verlies: dezelfde pomp levert elk jaar een beetje minder, en niemand merkt het tot er een nieuwe gebruiker bijkomt.',
          ],
          why: [
            'Roest en aanslag zijn bobbels op de wand waar de stroming achter loswervelt. De aanslaglaag maakt de buis ook smaller, dus dezelfde vloeistof moet sneller, en snelheid telt in het kwadraat mee.',
          ],
          simpler: [
            'Denk aan een afvoer die jaren niet is schoongemaakt. Aan de wand zit een korst van zeep en vet. Het gat is smaller en de wand is ruw, dus het water loopt moeizamer weg. Niemand ziet het gebeuren, tot de gootsteen vol blijft staan.',
          ],
          model: { id: 'eng.fluids.friction.rough', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'minor',
          title: 'Bochten, afsluiters en filters',
          teach: [
            'Bochten, T-stukken, afsluiters en vuilfilters geven een lokale weerstand (minor loss): K × ρ × v² / 2, met K een getal per onderdeel uit tabellen. Een open schuifafsluiter (gate valve) heeft een K van zo’n 0,2; een bocht van 90° ruwweg 0,2 tot 1,5, afhankelijk van type en maat; een volledig open klepafsluiter (globe valve), waar de stroming door een zitting draait, zo’n 5 tot 10.\n\nIn een compacte installatie met veel onderdelen kunnen de lokale weerstanden net zo groot zijn als de rechte leiding.',
          ],
          why: [
            'Een bocht of zitting dwingt de stroming van richting te veranderen. De vloeistof laat dan los van de wand en maakt een wervel, die zijn energie als warmte kwijtraakt. Hoe scherper de omleiding, hoe groter K.',
          ],
          simpler: [
            'Denk aan een winkelwagen door een supermarkt. In een rechte gang rolt de wagen soepel. Bij elke scherpe hoek moet je afremmen en bijsturen, en bij een smal poortje moet je zigzaggen. Hoe scherper de bocht, hoe meer snelheid je kwijtraakt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een zuivelfabriek pompt spoelwater met 2 m/s door 100 m rvs-leiding met een binnenmaat van 80 mm. Het getal van Reynolds is zo’n 160.000, dus turbulent; voor glad rvs geeft het Moody-diagram zo’n 0,017, hier afgerond naar f ≈ 0,02 voor lassen en wat veroudering.\n\nDe rechte leiding verliest dan zo’n 0,5 bar. Tien bochten met K = 0,5 kosten samen zo’n 0,1 bar en één open klepafsluiter met K = 8 nog eens 0,16 bar.\n\nSamen zo’n 0,76 bar, en een derde daarvan zit in de onderdelen. De klepafsluiter vervangen door een afsluiter met weinig weerstand scheelt bij elke run 0,16 bar.',
          },
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Schatting of meting',
          teach: [
            'Experts weten dat deze getallen schattingen zijn. Leerboeken stromingsleer rekenen wrijvingsfactoren uit het Moody-diagram nauwkeurig tot ruwweg 15%, en de echte ruwheid na tien jaar is gokwerk.\n\nEen berekende drukval is dus een begin, geen feit. Levert een leiding niet, dan wint een gemeten drukval van elke berekening. Scherpe vraag: “Is die drukval berekend, of heeft iemand hem bij dit debiet gemeten?”',
          ],
          why: [
            'De wrijvingsfactor komt uit proeven met nette buizen, terwijl echte leidingen elk hun eigen ruwheid, lassen en aanslag hebben. Een meting pakt al die afwijkingen in één keer mee.',
          ],
          simpler: [
            'Een routeplanner schat de reistijd uit de lengte en het wegtype. Maar de echte rit hangt af van werkzaamheden, regen en bruggen die open staan. Wie echt wil weten hoe lang het duurt, rijdt het stuk met een stopwatch.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De helft van de drukval in dat skid zit in de onderdelen. Tel eerst de bochten en kijk naar die klepafsluiter voordat je een grotere pomp koopt.”',
      recall: [
        {
          q: 'Twee leidingen hebben dezelfde diameter, dezelfde wrijvingsfactor en dezelfde snelheid, maar de ene is twee keer zo lang. Wat is het verschil in wrijvingsdrukval?',
          options: ['Even groot, want de snelheid is gelijk', 'De langere leiding heeft twee keer zoveel drukval', 'De langere leiding heeft vier keer zoveel drukval', 'De langere leiding heeft maar een kwart meer drukval'],
          answer: 'De langere leiding heeft twee keer zoveel drukval',
          why: 'Elke meter leiding remt het water evenveel af. Twee keer zoveel meters kost dus twee keer zoveel druk. Vier keer zoveel hoort bij iets anders: twee keer zo snel stromen, want de snelheid telt in het kwadraat.',
        },
        {
          q: 'Dikke glucosestroop stroomt rustig in laagjes door een leiding (laminair). De binnenkant van de leiding is wat ruw. Hoeveel maakt die ruwheid uit voor de wrijving?',
          options: ['Bijna niets: snelheid, dikte van de stroop en leidingmaat bepalen de wrijving', 'Heel veel: net als bij wervelend water bepaalt vooral de wand de wrijving', 'Dat hangt af van het toerental van de pomp en de lengte van de leiding', 'Dat hangt af van het materiaal van de pomp en van het aantal bochten'],
          answer: 'Bijna niets: snelheid, dikte van de stroop en leidingmaat bepalen de wrijving',
          why: 'Bij de wand staat een laagje stroop bijna stil. Dat dekt de oneffenheden af, dus de rest schuift eroverheen. Snelheid, dikte en leidingmaat zitten samen in één getal, het getal van Reynolds (Re). Bij rustige stroming is de wrijvingsfactor 64 / Re. Bij wervelend water steken de oneffenheden wel in de stroming.',
        },
        {
          q: 'Een engineer zoekt in een grafiek op hoeveel wrijving water in een leiding heeft. Onderaan kiest hij hoe sterk het water wervelt. Daarna moet hij een van de lijnen kiezen. Waar staat elke lijn voor?',
          hint: 'De grafiek geeft de wrijving voor een recht stukje buis. Wat verschilt er dan nog tussen twee buizen?',
          options: ['Hoe ruw de wand is, vergeleken met de diameter', 'Hoe lang de leiding is, vergeleken met de diameter', 'Hoeveel bochten en kranen er in de leiding zitten', 'Hoeveel water er per uur door de leiding gaat'],
          answer: 'Hoe ruw de wand is, vergeleken met de diameter',
          why: 'Oneffenheden van 0,1 mm remmen meer in een dunne buis dan in een dikke. Daarom telt de ruwheid vergeleken met de diameter. Lengte en bochten tellen ook mee voor het drukverlies, maar pas in de som erna. Hoeveel water er stroomt, zit al in het wervelen (het getal van Reynolds). Dit is het Moody-diagram.',
        },
        {
          q: 'Een kraan voor noodgevallen staat het hele jaar open. In dit type, een klepafsluiter, maakt het water een knik. Een collega wil een schuifafsluiter: daar schuift een plaat omhoog. Wat vind je?',
          options: ['Niet doen, want open kranen kosten allebei evenveel druk', 'Niet doen, want die plaat hangt half in de stroming', 'Wel doen, want het kost de pomp het hele jaar minder druk', 'Wel doen, want met een plaat kun je het water beter regelen'],
          answer: 'Wel doen, want het kost de pomp het hele jaar minder druk',
          why: 'Wat remt is de weg die het water aflegt, niet of de kraan open staat. Door een open schuifafsluiter loopt het bijna rechtdoor, want de plaat is helemaal weg. Een open klepafsluiter kost al snel 25 keer zoveel druk. Regelen kan die juist beter, maar dat is hier niet nodig.',
        },
        {
          q: 'Een oude stalen waterleiding vraagt steeds meer druk van de pomp, terwijl er evenveel water doorheen gaat. Hoe kan dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Staal wordt met de jaren gladder, en dat kost druk', 'Door roest en aanslag wordt de wand ruwer', 'Water wordt zwaarder als het lang in dezelfde leiding stroomt', 'Door aanslag wordt de opening kleiner', 'Water dat rustig in laagjes stroomt, heeft het meeste last van een ruwe wand'],
          answers: ['Door roest en aanslag wordt de wand ruwer', 'Door aanslag wordt de opening kleiner'],
          why: 'Een ruwe wand en een kleinere opening remmen het water allebei af, dus de pomp moet harder duwen. Een ruwe wand telt vooral als het water wervelt. Stroomt het in rustige laagjes, dan dekt het stille water langs de wand de oneffenheden af.',
        },
        {
          q: 'Volgens een berekening verliest een leiding van tien jaar oud 0,5 bar druk. Twee metingen bij dezelfde stroming geven allebei 0,9 bar. Wat is de beste reactie?',
          options: ['Uitgaan van 0,5, want de wrijvingsgrafiek is nauwkeurig', 'Uitgaan van 0,9, en zoeken waar het verschil vandaan komt', 'Uitgaan van 0,7, want het verlies ligt er vast tussenin', 'Uitgaan van 0,9, en een pomp bestellen die dat aankan'],
          answer: 'Uitgaan van 0,9, en zoeken waar het verschil vandaan komt',
          why: 'Een berekening werkt met een geschatte ruwheid, en hoe ruw een leiding na tien jaar is, weet niemand. Twee gelijke metingen winnen dus. Bijna het dubbele wijst op iets wat je kunt vinden, zoals aanslag of een halfdichte kraan. Een grotere pomp duwt daar alleen harder tegenaan, en dat kost elke dag stroom.',
        },
      ],
      practice: [
        {
          q: 'In de formule voor het drukverlies in een leiding staan vier symbolen. Wat vertelt elk symbool je?',
          kind: 'match',
          pairs: [
            ['f', 'Hoe sterk de wand de stroming afremt'],
            ['L / D', 'Hoe lang de leiding is vergeleken met haar binnenmaat'],
            ['ρ × v² / 2', 'Hoeveel druk er in de beweging van het water zit'],
            ['K', 'Hoeveel een bocht of afsluiter extra afremt'],
          ],
          why: 'Zo zie je waar je kunt winnen. Een leiding die korter of wijder is maakt L / D kleiner. Langzamer stromen helpt het meest, want de snelheid v telt in het kwadraat. Minder bochten of een ruimere afsluiter verlaagt K. En een gladde, schone wand verlaagt f.',
        },
      ],
      situation: {
        scene: 'Je zit bij een zuivelfabriek. Het CIP-systeem, dat tanks en leidingen reinigt zonder ze uit elkaar te halen, haalt in de langste leiding zijn reinigingssnelheid niet. Reinigingsrichtlijnen vragen vaak zo’n 1,5 m/s of meer. De projectengineer wil een grotere CIP-aanvoerpomp.',
        ask: 'Wat vraag je voordat de pomp besteld wordt?',
        model: 'Welke snelheid halen we in die leiding echt, gemeten, en welke drukval ziet de pomp daar? Hoe lang is hij, welke binnenmaat, en hoeveel bochten, afsluiters en vuilfilters zitten erin? Vreet een onderdeel zoals een klepafsluiter of een half verstopt filter de druk op? Is de leiding in de loop der jaren verlengd? Een grotere pomp vecht tegen de onderdelen; een paar grote weerstanden weghalen is misschien goedkoper.',
        rubric: [
          'Vraagt naar gemeten snelheid en drukval in die leiding',
          'Kijkt naar lengte, binnenmaat en de lokale weerstanden van onderdelen',
          'Overweegt grote weerstanden weg te halen voordat er een grotere pomp komt',
        ],
      },
      sayIt: 'Leg een projectengineer in 60 seconden uit wat de wrijvingsfactor is en waarom onderdelen ertoe doen.',
      terms: [
        { term: 'Darcy–Weisbach-vergelijking', def: 'Drukval = wrijvingsfactor × (lengte / diameter) × dichtheid × snelheid² / 2; de standaardformule voor leidingwrijving.' },
        { term: 'Wrijvingsfactor', def: 'Het getal f in Darcy–Weisbach; hangt af van het getal van Reynolds en de relatieve ruwheid van de wand.' },
        { term: 'Moody-diagram', def: 'Grafiek van de wrijvingsfactor tegen het getal van Reynolds, één lijn per relatieve ruwheid (Moody, 1944).' },
        { term: 'Wandruwheid', def: 'Hoogte van de oneffenheden op de binnenwand van een leiding; stijgt door roest en aanslag en verhoogt de wrijving.' },
        { term: 'Lokale weerstand', def: 'Drukval in een onderdeel zoals een bocht of afsluiter: K × dichtheid × snelheid² / 2.' },
      ],
    },
    {
      id: 'eng.fluids.valves',
      gist: 'Een regelklep regelt het debiet met drukval: voor water is debiet = Kv × √(drukval in bar); elke bar in de klep is verstookte pompenergie.',
      title: 'Regelkleppen, Kv en drukstoten',
      pre: [
        {
          q: 'Een regelklep in een koelwaterleiding staat bijna het hele jaar op 15% open. Wat zegt dat waarschijnlijk?',
          options: ['De klep is goed gekozen voor dit werk en hoeft niet te veranderen', 'De debietmeter in de leiding is kapot en wijst veel te hoog aan', 'De leiding is te klein voor het debiet, dus de klep gaat nauwelijks open', 'Klep en pomp zijn te groot, dus de klep verstookt de overtollige pompdruk'],
          answer: 'Klep en pomp zijn te groot, dus de klep verstookt de overtollige pompdruk',
          why: 'Bij 15% open houdt de klep veel druk tegen. Die druk heeft de pomp eerst met stroom gemaakt, dus dat is weggegooid geld. Was de leiding te klein, dan stond de klep juist ver open. Zo dicht bij zijn sluitstand regelt hij ook slecht: een klein tikje verandert de stroom meteen veel.',
        },
      ],
      parts: [
        {
          id: 'kv',
          title: 'Kv: de maat van een klep',
          teach: [
            'Een regelklep verandert het debiet door drukval toe te voegen. Het is het gebruikelijke eindorgaan (final element) van een regelkring: het onderdeel dat het signaal van de regelaar uitvoert.\n\nDe maat van een klep is de Kv-waarde: het debiet water in m³ per uur door de open klep bij 1 bar drukval. Voor water geldt: debiet = Kv × √(drukval in bar); deel bij andere vloeistoffen de drukval eerst door de relatieve dichtheid. Amerikanen gebruiken Cv, in US gallons per minuut bij 1 psi: Cv ≈ 1,16 × Kv.',
          ],
          why: [
            'Een klep vernauwt de doorgang, en door die vernauwing perst de vloeistof zich met meer snelheid, wat druk kost. Kv is de maat voor hoe ruim de doorgang is: een grotere Kv heeft minder drukval nodig voor hetzelfde debiet.',
          ],
          simpler: [
            'Denk aan de ingang van een festival. Is de poort breed, dan lopen veel mensen soepel door zonder gedrang. Is de poort smal, dan moeten ze duwen om dezelfde stroom erdoor te krijgen. Kv zegt hoe breed de poort is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'authority',
          title: 'Klepautoriteit en overdimensionering',
          teach: [
            'Klepautoriteit (valve authority) is het deel van de drukval in het circuit dat de klep voor zijn rekening neemt. Te weinig, en de klep verandert het debiet nauwelijks tot hij bijna dicht is; ontwerpers mikken vaak op ruwweg 0,3 tot 0,5.\n\nMaar elke bar in een klep is verstookte pompenergie. Een handboek (sourcebook) van het Amerikaanse DOE en het Hydraulic Institute noemt dat veel regelkleppen normaal minder dan 50% open staan: een teken van overdimensionering. Een klep die onder 20% of boven 80% open leeft, is het bekijken waard.',
          ],
          why: [
            'Een klep stuurt het debiet pas als hij een flink deel van de drukval draagt; anders bepaalt de rest van het circuit. Een te grote klep moet daarom bijna dicht en knijpt pompdruk weg.',
          ],
          simpler: [
            'Denk aan een versterker die veel te sterk is voor de kamer. Je draait de volumeknop maar een klein stukje omhoog en het is al luid, dus fijn instellen lukt nauwelijks. Een te grote klep gedraagt zich zo: de klep staat bijna dicht, en de pomp levert kracht die de klep meteen weer wegknijpt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'survey',
          title: 'Het drukprofiel',
          teach: [
            'Een drukprofiel (pressure survey) laat zien waar de druk blijft. Meet bij het echte debiet de druk aan de zuig- en perskant van de pomp en vóór en na elke wisselaar, elk vuilfilter en elke klep. Vergelijk elke drukval met het datablad.\n\nJe vindt snel de verrassing: een vuilfilter dat 1,2 bar verliest waar 0,3 normaal is, een regelklep die 3 bar verstookt, een warmtewisselaar die dichtgeslibd is.',
          ],
          why: [
            'Druk raakt onderweg op in elk onderdeel, en die verliezen zie je alleen als je ze apart meet. Het verschil tussen twee meetpunten is precies wat het onderdeel ertussen opeet.',
          ],
          simpler: [
            'Denk aan je loon dat veel te snel op is. Pas als je je bankafschrift doorloopt, zie je welke posten het opslokken: een abonnement hier, een duur etentje daar. Een drukprofiel is dat afschrift voor de druk van de pomp.',
          ],
          example: {
            kind: 'faded',
            text: 'Een drukprofiel op de koelwateraanvoer naar een chemische reactor, bij het normale debiet van 20 m³ per uur: pers van de pomp 5,2 bar, na de warmtewisselaar 4,6 bar, vóór de regelklep 4,4 bar, na de klep 1,4 bar, retour naar de koeltoren 1,0 bar. De klep heeft een nominale Kv van 40. Bij dit debiet werkt hij met een Kv van zo’n 11,5, ongeveer 29% van zijn nominale waarde, en hij neemt 3,0 van de 4,2 bar drukval in het circuit: zo’n 71%.',
            ask: 'Wat zegt dit over de klep, en wat stel je voor?',
            reveal: 'De klep is veel groter dan deze taak vraagt en leeft op bijna een derde van zijn bereik, terwijl hij het grootste deel van de pompdruk verstookt. Zo’n 2 bar daarvan is overbodig: dat is zo’n 1,1 kW hydraulisch vermogen dat het hele jaar verloren gaat, nog vóór pomp- en motorverliezen.\n\nDraai de waaier af of zet er een toerenregeling op, zodat de klep zo’n 1 bar neemt en nog steeds regelt.',
          },
          ask: ['r2'],
        },
        {
          id: 'hammer',
          title: 'Drukstoten en waterslag',
          teach: [
            'Een drukstoot, waterslag in een vloeistofleiding, volgt op een klep die snel dichtgaat. De vergelijking van Joukowsky geeft de grootte: stijging = dichtheid × golfsnelheid × snelheidsverandering. In een stalen leiding vol water loopt de drukgolf met ruwweg 1.000 tot 1.400 m/s; in kunststof leiding veel langzamer.\n\nWater van 1 m/s stilzetten bij een golfsnelheid van 1.200 m/s geeft een stoot van zo’n 12 bar. Dat blaast pakkingen eruit en schudt leidingsteunen los.',
            'Tegen drukstoten: kleppen langzaam sluiten, ruim langer dan de tijd die de golf nodig heeft om de leiding op en neer te lopen, en windketels (surge vessels) op lange leidingen.',
          ],
          why: [
            'Stromende vloeistof heeft massa en snelheid. Sluit de klep, dan stopt al die beweging in een oogwenk en loopt de stop als drukgolf terug. Water is nauwelijks samendrukbaar, dus de golf is snel en de piek hoog.',
            'Sluit je de klep langzamer dan de golf nodig heeft om heen en weer te lopen, dan komt de teruggekaatste golf aan terwijl de klep nog open is en dooft de stoot. Een windketel heeft een gaskussen dat meeveert.',
          ],
          simpler: [
            'Denk aan een lange trein die plotseling hard remt. De voorste wagons staan stil, maar de rest rolt nog door en botst erop, en die klap loopt als een golf langs de hele trein. Remt de machinist rustig, dan lopen de wagons zachtjes op elkaar aan.',
            'Denk aan een springkussen waar kinderen op vallen: de lucht erin veert mee en vangt de klap op, terwijl een stenen vloer meteen terugslaat. Een windketel is zo’n kussen van gas voor een drukstoot. Een klep die langzaam sluit, laat de stroom rustig uitlopen.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'choice',
          title: 'Klep of toerenregeling',
          teach: [
            'Experts discussiëren over het eindorgaan: een klep regelt snel en fijn; een toerenregeling (volgend onderwerp) verspilt minder. Veel fabrieken combineren ze: de frequentieregelaar zet de druk, de klep regelt fijn bij.\n\nScherpe vraag: “Wat zijn de stand en de drukval van deze klep bij normaal debiet?”',
          ],
          why: [
            'Een klep knijpt druk weg die de pomp eerst heeft gemaakt, dus de pomp werkt even hard door. Een frequentieregelaar laat de pomp zelf minder druk maken. Daarom spaart toerenregeling energie, terwijl een klep wel sneller en fijner regelt.',
          ],
          simpler: [
            'Denk aan een stofzuiger op de hoogste stand waarvan je de slang dichtknijpt om minder zuigkracht te krijgen. Het wordt zachter, maar de motor raast door en het verbruik zakt nauwelijks. Zet je de stand lager, dan werkt de motor zelf minder hard.',
          ],
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die klep staat op vijftien procent en pakt drie bar. We betalen de pomp om tegen de klep te vechten.”',
      recall: [
        {
          q: 'De drukval over een open regelklep in een waterleiding wordt vier keer zo groot. Wat gebeurt er met het debiet door de klep?',
          hint: 'Denk aan de Kv-formule: het debiet groeit niet één op één met de drukval. Welke rekenstap verbindt ze?',
          options: ['Het debiet verdubbelt', 'Het debiet wordt vier keer zo groot', 'Het debiet blijft gelijk', 'Het debiet halveert'],
          answer: 'Het debiet verdubbelt',
          why: 'Wil je twee keer zoveel water door dezelfde opening persen, dan heb je vier keer zoveel druk nodig. Andersom geeft vier keer zoveel drukval dus twee keer zoveel debiet. Engineers rekenen met debiet = Kv × √(drukval), en √4 is 2. Kv zegt hoeveel water de klep doorlaat.',
        },
        {
          q: 'In een lange stalen leiding gaat een klep heel snel dicht. Het stromende water botst dan tegen de klep en geeft een drukstoot. In welk geval wordt die klap zwaarder?',
          hint: 'De klap komt van vloeistof die haar beweging kwijt moet. Wat aan die beweging kan groter of kleiner zijn?',
          options: ['Als je de klep langzamer laat sluiten', 'Als de leiding van kunststof is in plaats van staal', 'Als het water vóór het sluiten sneller stroomde', 'Als er een lichtere vloeistof dan water door stroomt'],
          answer: 'Als het water vóór het sluiten sneller stroomde',
          why: 'Snel water heeft meer beweging, en die moet in één keer weg. Kunststof rekt een beetje mee en dempt dus. Een lichte vloeistof duwt minder hard. En langzaam sluiten geeft het water de tijd om af te remmen. Engineers rekenen dit uit met de formule van Joukowsky.',
        },
        {
          q: 'Je meet dat een vuilfilter bij normaal debiet 0,9 bar druk kost. Volgens de fabrikant is dat 0,2 bar als het schoon is. Wat concludeer je?',
          options: ['Het filter zit dicht: reinig het en bewaak voortaan het drukverschil', 'Het datablad klopt niet; vuilfilters verliezen in de praktijk zo’n 1 bar aan druk', 'De pomp is te klein voor dit circuit en moet eerst vervangen worden', 'Het filter werkt prima: meer drukval betekent dat het meer vuil vangt'],
          answer: 'Het filter zit dicht: reinig het en bewaak voortaan het drukverschil',
          why: 'Meer dan vier keer de schone drukval bij hetzelfde debiet betekent vuil; een drukverschilmeter erover vertelt operators wanneer ze moeten reinigen.',
        },
        {
          q: 'Een operator wil een klep in een lange vloeistofleiding in een seconde laten dichtgaan. Waarom laten engineers zulke kleppen juist langzaam sluiten?',
          options: ['Om de zitting van de klep te sparen, die sneller slijt als hij dichtklapt', 'Omdat snelle kleppen veel duurder zijn in aanschaf', 'Om de debietmeter in de leiding genoeg tijd te geven om te stabiliseren', 'Om een drukstoot te voorkomen die pakkingen en steunen sloopt'],
          answer: 'Om een drukstoot te voorkomen die pakkingen en steunen sloopt',
          why: 'Snel sluiten zet de vloeistof plotseling stil; de drukstoot volgens Joukowsky kan tientallen bar halen. Thuis hoor je het soms: de wasmachine klapt een klep dicht en de leiding geeft een bonk.',
        },
        {
          q: 'Een pomp levert koelwater en een regelklep knijpt de stroom. Die klep staat al het hele jaar voor een derde open. Een collega vraagt wat daar mis mee is. Wat vertel je hem? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De klep is waarschijnlijk te groot gekozen', 'Verder dichtdraaien spaart druk in de klep', 'Bij 85% open zou de klep te groot zijn', 'De druk die de klep wegneemt, kostte de pomp eerst stroom', 'De Kv-waarde op de klep zegt hoeveel druk hij aankan'],
          answers: ['De klep is waarschijnlijk te groot gekozen', 'De druk die de klep wegneemt, kostte de pomp eerst stroom'],
          why: 'Een te grote klep moet ver dicht om de stroom klein te houden. De pomp maakt dan druk die de klep meteen weer vernietigt. Staat hij 85% open, dan is hij eerder aan de kleine kant. De Kv-waarde zegt hoeveel water erdoor kan, niet hoeveel druk hij verdraagt.',
        },
        {
          q: 'Een pomp draait op vol toerental. Vlak erachter staat een regelklep bijna het hele jaar maar 20% open. De pomp duwt dus hard en de klep houdt tegen. Welke vraag stel je als eerste?',
          options: ['Hoeveel druk gaat er in de klep verloren, en kan de pomp langzamer?', 'Kan de klep langzamer sluiten, zodat er geen drukstoot ontstaat?', 'Kan er een grotere pomp komen, zodat de klep meer te regelen heeft?', 'Kan er een grotere klep komen, zodat er meer water doorheen kan?'],
          answer: 'Hoeveel druk gaat er in de klep verloren, en kan de pomp langzamer?',
          why: 'Het is gas geven en remmen tegelijk. Draait de pomp langzamer, dan maakt hij die extra druk niet en kan de klep verder open. Een grotere pomp duwt nog harder. Een grotere klep moet nog verder dicht. Een drukstoot is een ander probleem, dat bij snel sluiten hoort.',
        },
      ],
      practice: [
        {
          q: 'Vier woorden die je hoort als het over kleppen in een waterleiding gaat. Wat betekent elk woord?',
          kind: 'match',
          pairs: [
            ['Kv', 'Hoeveel m³ water per uur door de open klep gaat bij 1 bar drukverschil'],
            ['Klepautoriteit', 'Welk deel van het drukverlies in het hele circuit in de klep zit'],
            ['Drukstoot', 'De klap in de leiding als stromend water plotseling stilstaat'],
            ['Windketel', 'Een vat met lucht dat zo’n klap in een lange leiding opvangt'],
          ],
          why: 'Bij het kiezen van een klep kijk je eerst of er genoeg water door kan: Kv. Zit bijna al het drukverlies ergens anders, dan merk je weinig van draaien aan de klep: lage klepautoriteit. Een klep die snel sluit geeft een drukstoot; de lucht in een windketel veert dan mee.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsfabriek. Operators klagen over harde klappen in de heetwaterleiding elke keer dat een vulmachine stopt, en dit kwartaal zijn er twee pakkingen gesprongen. Onderhoud wil sterkere pakkingen.',
        ask: 'Wat vraag je?',
        model: 'Wat gebeurt er als de vuller stopt: klapt er een automatische klep dicht, en hoe snel? Hoe lang is de leiding, en wat is de snelheid erin? Snel sluiten geeft een drukstoot van dichtheid × golfsnelheid × snelheidsverandering, makkelijk meer dan 10 bar. Kan de klep langzamer dicht, of kunnen we een windketel plaatsen? Sterkere pakkingen verschuiven de storing naar het volgende zwakke punt.',
        rubric: [
          'Koppelt de klappen aan een snel sluitende klep en een drukstoot',
          'Vraagt naar sluittijd, leidinglengte en snelheid',
          'Stelt langzamer sluiten of een windketel voor in plaats van sterkere pakkingen',
        ],
      },
      sayIt: 'Leg een onderhoudsleider in 60 seconden uit wat een Kv-waarde is en waarom een klep op 15% open energie verspilt.',
      terms: [
        { term: 'Regelklep', def: 'Klep met een aandrijving die een regelaar open en dicht stuurt om het proces bij te sturen.' },
        { term: 'Kv-waarde', def: 'Debiet water in m³ per uur door een open klep bij 1 bar drukval; Cv ≈ 1,16 × Kv.' },
        { term: 'Klepautoriteit', def: 'Het deel van de drukval in een circuit dat de regelklep neemt; vaak gemikt op ruwweg 0,3 tot 0,5.' },
        { term: 'Drukprofiel', def: 'De druk vóór en na elk onderdeel meten bij het echte debiet, om te zien waar de druk blijft.' },
        { term: 'Drukstoot', def: 'Waterslag in een vloeistofleiding: een drukpiek als de stroming snel stopt; dichtheid × golfsnelheid × snelheidsverandering.' },
      ],
    },
    {
      id: 'eng.fluids.sizing',
      gist: 'De wrijvingsdrukval schaalt ongeveer met 1 / D⁵, dus leidingmaat is een economische keuze: de economische diameter heeft de laagste levensduurkosten.',
      title: 'Leidingmaat en levensduurkosten',
      pre: [
        {
          q: 'Je vervangt een leiding door een die twee keer zo wijd is. Er gaat evenveel water door, dus het stroomt vier keer zo langzaam. De wrijving telt met de snelheid in het kwadraat. Wat blijft er ongeveer over van het drukverlies door wrijving?',
          options: ['De helft, want de leiding is twee keer zo wijd', 'Een kwart, want het water stroomt vier keer zo langzaam', 'Een paar procent, want de lagere snelheid telt in het kwadraat', 'Evenveel, want er gaat net als eerst evenveel water door'],
          answer: 'Een paar procent, want de lagere snelheid telt in het kwadraat',
          why: 'Vier keer zo langzaam in het kwadraat is al een zestiende. En in een wijde leiding raakt een kleiner deel van het water de wand, wat het nog eens halveert: ongeveer 3% blijft over. Daarom kan een maat groter zoveel pompstroom schelen, terwijl de leiding zelf maar iets duurder is.',
        },
      ],
      parts: [
        {
          id: 'fifth',
          title: 'Eén maat groter: de vijfde macht',
          teach: [
            'Bij hetzelfde debiet schaalt de snelheid met 1 / D², en Darcy–Weisbach deelt v² nog een keer door D. De wrijvingsdrukval schaalt dus met ongeveer 1 / D⁵.\n\nEén maat groter, van 80 naar 100 mm binnenmaat: de drukval zakt met twee derde. In een rekenvoorbeeld uit het pomphandboek van het DOE en het Hydraulic Institute ging een leiding van 6 naar 8 inch, en de jaarlijkse pompkosten voor wrijving werden zo’n vier keer kleiner.',
          ],
          why: [
            'Een wijdere buis wint op twee fronten: de doorsnede groeit met het kwadraat van de diameter, dus de snelheid zakt, en wrijving telt die snelheid weer in het kwadraat. Een beetje extra diameter geeft zo een groot verschil.',
          ],
          simpler: [
            'Denk aan limonade door een rietje. Neem je een rietje dat maar een beetje wijder is, dan gaat drinken veel makkelijker: je zuigt minder hard voor dezelfde slok. Een leiding met een maat meer werkt zo: de stroming krijgt veel meer ruimte.',
          ],
          ask: ['r0'],
        },
        {
          id: 'economic',
          title: 'De economische leidingdiameter',
          teach: [
            'Leidingmaat is dus een economische keuze. Een dikkere leiding kost meer aan aanschaf, ondersteuning en isolatie; een dunnere kost elk uur pompenergie, tientallen jaren lang. De economische leidingdiameter (economic pipe diameter) is waar die twee samen het laagst zijn: de laagste levensduurkosten.\n\nDe gebruikelijke ontwerpsnelheden van 1 tot 3 m/s zijn een vuistregel voor die optelsom. Wordt energie duurder, dan schuift het optimum naar dikkere leidingen en lagere snelheden.',
          ],
          why: [
            'De aanschaf van een leiding groeit ongeveer met de maat, terwijl de pompkosten met een hoge macht van de maat dalen. Die lijnen kruisen: eerst win je veel met wat meer diameter, later kost extra staal meer dan het bespaart.',
          ],
          simpler: [
            'Een ledlamp kost meer in de winkel, maar gebruikt veel minder stroom, dus over de jaren is de lamp goedkoper. Een lamp die nog veel duurder is en nauwelijks minder stroom gebruikt, loont niet meer. Bij een leiding zoek je het punt waar kopen en gebruik samen het goedkoopst zijn.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'power',
          title: 'Wat een leiding aan energie kost',
          teach: [
            'Wrijvingsvermogen is het vermogen dat een leiding kost: drukval in Pa × debiet in m³ per seconde geeft watt hydraulisch vermogen. Deel door het rendement van net tot water, vaak maar 50 tot 70%, en je hebt het elektrisch vermogen.\n\nVoorbeeld: 0,5 bar extra bij 100 m³ per uur is zo’n 1,4 kW hydraulisch, zo’n 2,1 kW elektrisch bij 65%, zo’n 17.000 kWh per jaar bij 8.000 uur.',
          ],
          why: [
            'Vermogen is kracht maal snelheid: de drukval duwt tegen een volume dat per seconde langskomt. Wat de pomp daarvoor moet leveren, moet de motor uit het net halen via een keten van omzettingen die elk wat verliest.',
          ],
          simpler: [
            'Denk aan een kruiwagen vol zand die je een helling op duwt. Wat je levert hangt af van het gewicht van de kruiwagen en van je looptempo. Maar je lichaam moet meer eten dan dat: je spieren halen maar een deel uit je brood.',
          ],
          model: { id: 'eng.fluids.sizing.power', after: 0 },
          ask: ['r1'],
        },
        {
          id: 'thick',
          title: 'Dikke voedingsproducten',
          teach: [
            'Dikke voedingsproducten breken de simpele regels. Yoghurt, sauzen en chocolade zijn vaak afschuifverdunnend (shear-thinning): ze worden dunner naarmate ze sneller geschoven worden, dus de viscositeit is niet één getal. Ze stromen meestal laminair, waar de wrijving ruwweg evenredig met de snelheid stijgt, niet met het kwadraat.\n\nVoor het dimensioneren heb je reologiedata (rheology data) nodig, metingen van hoe de dikte met de afschuiving verandert, en meestal verdringerpompen.',
          ],
          why: [
            'Bij afschuifverdunning richten lange deeltjes zich op als je sneller schuift en glijden dan makkelijker langs elkaar, dus de dikte hangt van de snelheid af. Bij laminaire stroming schuiven alleen lagen langs elkaar, dus de wrijving groeit met de snelheid.',
          ],
          simpler: [
            'Denk aan ketchup in een fles: de saus blijft hangen tot je erop slaat of hard schudt, en dan stroomt het ineens vlot. Ketchup is dun als je het beweegt en dik als het stilligt. Daarom heeft zulk spul geen vaste dikte.',
          ],
          ask: ['r3'],
        },
        {
          id: 'retrofit',
          title: 'Een bestaande leiding ontknellen',
          teach: [
            'Experts in bestaande fabrieken discussiëren over het ontknellen van een leiding. Vervangen door een dikkere legt de productie stil; een parallelle leiding ernaast verdeelt het debiet, en twee gelijke leidingen dragen elk de helft, dus de drukval zakt naar zo’n kwart.\n\nTypische fout: een project kiest de goedkoopste leiding en geeft de productie een pomprekening mee. Scherpe vraag: “Wat kost deze leiding per jaar aan pompenergie, vergeleken met één maat groter?”',
          ],
          why: [
            'In leidingen naast elkaar stroomt de vloeistof langzamer, en omdat wrijving met het kwadraat van de snelheid gaat, zakt de drukval veel sterker dan het debiet per leiding. Een extra leiding werkt als een bredere, zonder de oude te slopen.',
          ],
          simpler: [
            'Bij een drukke bioscoop staat een rij voor de kaartjesbalie. De balie vervangen door een snellere legt de verkoop stil. Een extra balie naast de bestaande openen verdeelt de wachtenden, en de rijen bij beide worden veel korter.',
          ],
          example: {
            kind: 'faded',
            text: 'Een zuivelfabriek plant een nieuwe weileiding van 300 m voor 60 m³ per uur, 6.000 uur per jaar. Met f = 0,02: een binnenmaat van 80 mm geeft 3,3 m/s en 4,1 bar wrijvingsdrukval; 100 mm geeft 2,1 m/s en 1,35 bar. De grotere rvs-leiding kost geïnstalleerd zo’n €18.000 meer. Het rendement van net tot water is 65%; stroom kost €0,15 per kWh. Het drukverschil van zo’n 2,8 bar kost bij dat rendement ruwweg 7 kW elektrisch: zo’n 42.600 kWh en €6.400 per jaar.',
            ask: 'Welke leiding kies je, en wat controleer je nog voor je besluit?',
            reveal: 'De grotere leiding: de meerprijs verdient zich in zo’n 2,8 jaar terug en de leiding gaat tientallen jaren mee. De kleine leiding zit met 3,3 m/s bovendien boven het gebruikelijke snelheidsbereik.\n\nControleer nog de pompkarakteristiek, want de kleinere leiding vraagt ook een grotere pomp, en toets de stroomprijs: bij goedkopere stroom duurt de terugverdientijd langer.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “De dunne leiding is goedkoper op de inkooporder en daarna elke maand duurder. Laat me het getal over twintig jaar zien.”',
      recall: [
        {
          q: 'Een leiding van 50 mm wordt vervangen door een van 65 mm, dus 30% wijder. Er gaat evenveel water door, dat nu nog maar 60% van de oude snelheid heeft. Wat blijft er ongeveer over van het drukverlies door wrijving?',
          options: ['Een kwart, want wrijving zakt veel harder dan de snelheid', 'Driekwart, want het drukverlies zakt even hard als de leiding groeit', 'Ruim de helft, want het drukverlies zakt even hard als de snelheid', 'Evenveel, want het debiet bepaalt het drukverlies en dat is gelijk'],
          answer: 'Een kwart, want wrijving zakt veel harder dan de snelheid',
          why: 'De snelheid telt in het kwadraat: 60% van 60% is nog 36%. De wijdere leiding heeft ook minder wand per liter water, en dan kom je op ongeveer een kwart uit. Een klein stapje in leidingmaat maakt dus veel uit voor de stroomrekening van de pomp.',
        },
        {
          q: 'Een leiding heeft 0,8 bar meer wrijvingsdrukval dan nodig bij 50 m³ per uur. Welke twee dingen heb je naast de drukval en het debiet nodig om de jaarlijkse elektriciteitskosten van die extra drukval in te schatten?',
          options: ['Het rendement van stopcontact tot water en de draaiuren', 'De leidinglengte en de wrijvingsfactor van de leiding', 'Het getal van Reynolds en de ruwheid van de leidingwand', 'De aanschafprijs van de leiding en van de pomp'],
          answer: 'Het rendement van stopcontact tot water en de draaiuren',
          why: 'Drukval maal debiet is het vermogen dat in het water verloren gaat. Motor en pomp verliezen ook, dus haal je meer uit het stopcontact: deel door het rendement. Maal de draaiuren krijg je kWh, en die betaal je. Lengte en wrijvingsfactor zitten al in de 0,8 bar.',
        },
        {
          q: 'De economische diameter is de leidingmaat die over alle jaren samen het minst kost: aanschaf plus pompstroom. Een fabriek verwacht dat stroom veel duurder wordt. Wat gebeurt er met die maat bij een nieuw project?',
          hint: 'De economische diameter weegt twee kosten af. Welke van de twee verandert met de stroomprijs, en welke leidingmaat verlaagt die?',
          options: ['Die wordt kleiner, want een dunne leiding is goedkoper', 'Die wordt groter, want de pomp moet meer water leveren', 'Die wordt groter, want wrijving in de leiding kost dan meer', 'Die blijft gelijk, want het debiet verandert niet'],
          answer: 'Die wordt groter, want wrijving in de leiding kost dan meer',
          why: 'In een dikke leiding stroomt het water langzamer, dus er is minder wrijving en de pomp gebruikt minder stroom. Is stroom duur, dan verdien je de dikkere leiding sneller terug. Een dunne leiding is wel goedkoper in aanschaf; die wint als stroom goedkoop is of de pomp weinig draait.',
        },
        {
          q: 'Een dikke saus stroomt rustig in laagjes door een leiding (laminair). Ga ervan uit dat hij even dik blijft. Het debiet gaat 20% omhoog. Wat gebeurt er ongeveer met de drukval door wrijving?',
          options: ['Die stijgt zo’n 44%', 'Die verdubbelt ongeveer', 'Die blijft gelijk', 'Die stijgt zo’n 20%'],
          answer: 'Die stijgt zo’n 20%',
          why: 'In rustige laagjes gaat de wrijving gelijk op met de snelheid: 20% sneller geeft zo’n 20% meer drukval. De 44% (1,2 × 1,2) hoort bij wervelend water, waar de snelheid in het kwadraat telt. Vraag dus eerst hoe een vloeistof stroomt voordat je rekent.',
        },
        {
          q: 'Een waterleiding in een fabriek is te krap: er gaat te veel druk verloren. Vijf collega’s hebben een idee. Wie heeft gelijk? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['“Een tweede, gelijke leiding ernaast helpt niet, want er stroomt evenveel”', '“Een tweede leiding ernaast verdeelt het water en scheelt drukverlies”', '“Een dikkere leiding scheelt drukverlies, maar vervangen kost stilstand”', '“Een dunnere leiding kost de pomp minder stroom”', '“Meet eerst per stuk leiding waar de druk verloren gaat”'],
          answers: ['“Een tweede leiding ernaast verdeelt het water en scheelt drukverlies”', '“Een dikkere leiding scheelt drukverlies, maar vervangen kost stilstand”', '“Meet eerst per stuk leiding waar de druk verloren gaat”'],
          why: 'Door twee gelijke leidingen gaat elk de helft van het water. Het drukverlies zakt dan naar ongeveer een kwart. Een dikkere leiding helpt ook, maar vraagt stilstand. In een dunnere leiding moet de pomp juist harder werken. Meten voorkomt dat je het verkeerde stuk vervangt.',
        },
        {
          q: 'Voor een nieuwe koelwaterleiding zijn er twee plannen. De dunne leiding is goedkoper, maar de pomp moet er harder voor werken. De dikke is duurder. Wat is de beste vraag om te kiezen?',
          kind: 'best',
          options: ['Wat kosten aanschaf en stroom samen, over alle jaren?', 'Wat kost elke leiding om te kopen en te plaatsen?', 'Stroomt het water met een gewone snelheid van 1 tot 3 m/s?', 'Hoeveel ophangpunten heeft elke leiding nodig?'],
          answer: 'Wat kosten aanschaf en stroom samen, over alle jaren?',
          close: 'Stroomt het water met een gewone snelheid van 1 tot 3 m/s?',
          why: 'De dunne wint bij aanschaf, de dikke bij stroom. De kosten over alle jaren tellen die twee op. Een snelheid van 1 tot 3 meter per seconde is een goede vuistregel voor een eerste maat, maar beide leidingen kunnen eraan voldoen.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek kiest een leiding voor een dikke saus. In het overleg vallen vier vaktermen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Economische diameter', 'De leidingmaat die over alle jaren samen het minst kost'],
            ['Afschuifverdunnend', 'Een product dat dunner wordt als je het sneller laat stromen'],
            ['Reologiedata', 'Metingen van hoe dik het product is bij verschillende snelheden'],
            ['Wrijvingsvermogen', 'Het pompvermogen dat opgaat aan wrijving in de leiding'],
          ],
          why: 'Een dunne leiding is goedkoop, maar vraagt elk jaar meer pompstroom: dat weeg je af. Bij saus is dat lastiger dan bij water. Ketchup wordt bijvoorbeeld dunner als hij beweegt. Zonder metingen van die dikte reken je met het verkeerde getal en kies je een te grote of te kleine pomp.',
        },
      ],
      situation: {
        scene: 'Je zit bij een chemieklant. Een project voor een tweede reactor stelt een nieuwe transportleiding van 400 m voor in de kleinste maat die “het debiet aankan”, om binnen budget te blijven. De energiemanager zit niet in het projectteam.',
        ask: 'Wat vraag je het projectteam?',
        model: 'Welke snelheid en wrijvingsdrukval geeft de gekozen maat, en wat geeft één maat groter? Hoeveel uur per jaar gaat hij draaien, en wat kost de pompenergie per jaar bij elke optie? Wat zijn de extra aanschafkosten, en de terugverdientijd? Dwingt de kleinere leiding een grotere pomp af? Laten we de levensduurkosten van beide opties op één blad zetten voordat het budget beslist.',
        rubric: [
          'Vraagt naar snelheid en drukval bij de gekozen en de volgende maat',
          'Rekent de drukval om naar pompenergie en kosten per jaar',
          'Vergelijkt levensduurkosten, niet alleen de aanschafprijs',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit waarom de goedkoopste leiding vaak de duurste is.',
      terms: [
        { term: 'Economische leidingdiameter', def: 'De leidingmaat waarbij aanschafkosten plus pompenergie over de levensduur het laagst zijn.' },
        { term: 'Levensduurkosten', def: 'Alle kosten van een asset over zijn leven: aanschaf, energie, bediening, onderhoud, stilstand en afvoer. Kort: LCC.' },
        { term: 'Wrijvingsvermogen', def: 'Drukval × debiet: het hydraulisch vermogen dat in een leiding aan wrijving verloren gaat, in watt.' },
        { term: 'Afschuifverdunnend', def: 'Dunner worden naarmate het sneller geschoven wordt, zoals yoghurt en veel sauzen; de viscositeit is niet één getal.' },
      ],
    },
    // Onderwerp: Pompen
    {
      id: 'eng.fluids.pumps',
      gist: 'Het werkpunt van een centrifugaalpomp ligt waar pompkarakteristiek en leidingkarakteristiek elkaar snijden; een verdringerpomp heeft een overdrukventiel nodig.',
      title: 'Pompkarakteristiek, leidingkarakteristiek en werkpunt',
      pre: [
        {
          q: 'Een centrifugaalpomp, een pomp met een draaiend wiel erin, draait met de persafsluiter (de afsluiter op zijn uitlaat) helemaal dicht. Wat gebeurt er?',
          hint: 'Het wiel blijft draaien terwijl er niets weg kan. Waar blijft dan de energie van de motor?',
          options: ['De druk stijgt wat, het debiet is nul en de vloeistof warmt op', 'De druk loopt op tot de leiding ten slotte knapt', 'De pomp slaat vanzelf af zodra het debiet op nul komt', 'Niks bijzonders: dat is gewoon een normaal werkpunt'],
          answer: 'De druk stijgt wat, het debiet is nul en de vloeistof warmt op',
          why: 'Een centrifugaalpomp heeft zijn hoogste opvoerhoogte bij nul debiet; al zijn vermogen wordt dan warmte in de ingesloten vloeistof.',
        },
      ],
      parts: [
        {
          id: 'centrifugal',
          title: 'De centrifugaalpomp',
          teach: [
            'Twee pompfamilies. Een centrifugaalpomp draait een waaier (impeller) rond, een wiel met gebogen schoepen, en slingert de vloeistof naar buiten. Hij is eenvoudig, goedkoop en ideaal voor dunne vloeistoffen en grote debieten.\n\nZijn debiet zakt als de tegendruk stijgt, en tegen een dichte afsluiter roert hij alleen maar: de druk bereikt zijn maximum, het debiet is nul en de ingesloten vloeistof warmt op.',
          ],
          why: [
            'De waaier geeft de vloeistof snelheid en het pomphuis zet die om in druk. Bij meer tegendruk glijdt vloeistof terug langs de schoepen, dus zakt het debiet. Tegen een dichte afsluiter blijft alleen roeren over.',
          ],
          simpler: [
            'Draai aan de slinger van een slazwierder. De sla vliegt naar de buitenwand en het water wordt eruit geslingerd. Duw je met de hand tegen die wand om het water tegen te houden, dan komt er steeds minder uit, terwijl de slinger gewoon blijft draaien.',
          ],
          ask: ['r4'],
        },
        {
          id: 'displacement',
          title: 'De verdringerpomp en het overdrukventiel',
          teach: [
            'Een verdringerpomp (tandwiel, lob, schroef, zuiger, membraan) duwt per omwenteling een vast volume, dus zijn debiet verandert nauwelijks met de druk. Geschikt voor dikke vloeistoffen, doseren en hoge druk.\n\nMaar tegen een dichte afsluiter loopt de druk op tot er iets breekt. Daarom heeft hij een overdrukventiel (relief valve) nodig: een veerbelaste klep die bij een ingestelde druk opengaat en de vloeistof terugstuurt.',
          ],
          why: [
            'Een verdringerpomp sluit een vast volume in en duwt dat vooruit, wat de tegendruk ook is. Is de uitgang dicht, dan kan de vloeistof nergens heen en stijgt de druk tot iets het begeeft. Een overdrukventiel geeft een uitweg.',
          ],
          simpler: [
            'Denk aan een spuit waarvan je de punt dichthoudt. Je duwt op de zuiger en die geeft niet mee: de druk in de spuit loopt op tot iets scheurt of losschiet. Een overdrukventiel is een zijkanaaltje dat opengaat voordat het zover is, zodat de vloeistof terug kan.',
          ],
          ask: ['r0'],
        },
        {
          id: 'curves',
          title: 'Pomp- en leidingkarakteristiek',
          teach: [
            'Een centrifugaalpomp heeft een pompkarakteristiek: opvoerhoogte tegen debiet, hoog bij weinig debiet en dalend naarmate het debiet stijgt. Het leidingwerk heeft een leidingkarakteristiek: statische opvoerhoogte (hoogteverschil en vatdruk die overwonnen moeten worden) plus wrijving, die met het debiet in het kwadraat groeit.\n\nWaar de twee lijnen elkaar snijden ligt het werkpunt: het debiet en de opvoerhoogte die je echt krijgt. Verander het leidingwerk en het werkpunt schuift over de pompkarakteristiek.',
          ],
          why: [
            'De pomp geeft minder druk naarmate er meer doorheen stroomt, terwijl het leidingwerk meer druk vraagt naarmate er meer doorheen moet. Alleen waar die twee gelijk zijn, is de stroming in evenwicht, en daar stelt het debiet zich in.',
          ],
          simpler: [
            'Denk aan een elektrische step op een vlak stuk. Hoe sneller de step gaat, hoe minder de motor nog kan duwen en hoe meer de wind terugduwt. De step stabiliseert op de snelheid waar die krachten even groot zijn. Zo vindt een pomp een debiet in een leidingnet.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'bep',
          title: 'Het best efficiency point',
          teach: [
            'Elke pomp heeft een best efficiency point (BEP), het debiet waarbij hij het zuinigst en rustigst draait. Ver ervan af, grofweg onder 70% of boven 120% van het BEP-debiet, krijg je trillingen, opwarming en slijtage van afdichtingen en lagers.\n\nDe mechanische afdichting (mechanical seal), waar de draaiende as het pomphuis uit gaat, begeeft het meestal als eerste; trillingsmetingen staan in de module Onderhoud. Veel “slechte pompen” zijn goede pompen op de verkeerde plek op hun karakteristiek.',
          ],
          why: [
            'Waaier en pomphuis zijn gemaakt voor een bepaald stroombeeld. Bij ander debiet botst de vloeistof op de verkeerde plek tegen de schoepen en wervelt erachter los, en die onrust schudt aan as, lagers en afdichting.',
          ],
          simpler: [
            'Hardlopers hebben een tempo waarin ze het soepelst lopen. Forceer je het tempo ver erboven of eronder, dan wordt de pas stuntelig en raken knieën en enkels sneller beschadigd. Een pomp heeft zo’n tempo: het BEP.',
          ],
          model: { id: 'eng.fluids.pumps.bep', after: 0 },
          ask: ['r3', 'c0'],
        },
        {
          id: 'throttle',
          title: 'Smoren en te grote pompen',
          teach: [
            'Smoren, een afsluiter dichtknijpen om het debiet te verlagen, verschuift het werkpunt door extra wrijving: het werkt, maar je verstookt energie over de afsluiter. Hydraulisch vermogen = dichtheid × g × debiet × opvoerhoogte; de motor moet dat leveren gedeeld door het pomprendement.\n\nWaarom zijn zoveel pompen te groot? Elke ontwerper telt een veiligheidsmarge op debiet en opvoerhoogte, en die marges stapelen zich op. Scherpe vraag: “Wat zijn nu het echte debiet en de opvoerhoogte, vergeleken met het BEP?”',
          ],
          why: [
            'Smoren verandert niets aan de pomp: bij gelijk toerental blijft de pompcurve dezelfde. De klep vernietigt het overschot aan druk als warmte in de vloeistof. Marges van elke ontwerper stapelen zich op tot een pomp die te groot is.',
          ],
          simpler: [
            'Denk aan een kamer waar de verwarming vol aanstaat en je het raam openzet omdat het te warm wordt. Het werkt, het wordt koeler, maar de verwarming blijft stoken en de warmte gaat naar buiten. Smoren is dat open raam.',
          ],
          example: {
            kind: 'worked',
            text: 'Een koelwaterpomp is gekozen met zijn best efficiency point (BEP) bij 100 m³ per uur, maar de fabriek heeft er maar 60 nodig, dus een afsluiter staat half dicht. Bij 60 m³ per uur maakt de pomp 45 m opvoerhoogte. Het leidingwerk heeft maar 25 m nodig: 20 m gaat op in de afsluiter.\n\nHet hydraulisch vermogen van de pomp is dan zo’n 7,4 kW, terwijl er maar 4,1 kW nodig is. Zo’n 3,3 kW gaat verloren in de afsluiter: ruim 26.000 kWh per jaar bij 8.000 uur, nog vóór motor- en pompverliezen.\n\nEn op 60% van het BEP-debiet trilt de pomp: afdichtingen houden vier maanden. De waaier afdraaien (op de draaibank verkleinen) of een toerenregeling lost allebei op.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “Die pomp is niet slecht, hij is dichtgeknepen tot 60% van zijn BEP. Draai de waaier af en ik durf te wedden dat het afdichtingsprobleem weg is.”',
      recall: [
        {
          q: 'Een tandwielpomp duwt bij elke draai evenveel olie weg. Hij draait, en iemand doet de afsluiter op zijn uitlaat dicht. Wat beschermt de pomp en de leiding?',
          hint: 'Deze pomp blijft elke omwenteling hetzelfde volume wegduwen. Waar kan die vloeistof heen als de uitlaat dicht is?',
          options: ['Een terugslagklep na de pomp, die terugstromen tegenhoudt', 'Een overdrukventiel, dat opengaat als de druk te hoog wordt', 'Een filter vóór de pomp, dat het grove vuil opvangt', 'Niets: de olie stopt gewoon en de druk blijft gelijk'],
          answer: 'Een overdrukventiel, dat opengaat als de druk te hoog wordt',
          why: 'De pomp blijft olie wegduwen die nergens heen kan, dus de druk loopt snel op tot er iets opengaat of breekt. Het overdrukventiel laat de olie op tijd weg. Een terugslagklep houdt alleen stroming de verkeerde kant op tegen. Zo’n pomp heet een verdringerpomp.',
        },
        {
          q: 'Een centrifugaalpomp hangt aan een leiding. Het debiet waarop hij vanzelf uitkomt, heet zijn werkpunt. Waar ligt dat?',
          hint: 'De pomp kan veel combinaties leveren en het leidingwerk vraagt er ook veel. Welke ene krijg je in de praktijk?',
          options: ['Bij het debiet dat op het typeplaatje staat', 'Waar hij net de druk geeft die de leiding vraagt', 'Waar de pomp zijn allerhoogste druk kan geven', 'Waar in de pomp de eerste dampbellen ontstaan'],
          answer: 'Waar hij net de druk geeft die de leiding vraagt',
          why: 'De pomp levert minder water naarmate de tegendruk stijgt. De leiding vraagt juist meer druk naarmate er meer water door gaat. Er is maar één punt waar die twee gelijk zijn, en daar gaat de pomp vanzelf draaien. Zet je een klep dichter, dan schuift dat punt naar minder water.',
        },
        {
          q: 'Een pomp moet evenveel water blijven leveren, maar het twee keer zo hoog opduwen: de opvoerhoogte verdubbelt. Wat gebeurt er met het vermogen dat hij aan het water geeft?',
          options: ['Het blijft gelijk, want het debiet verandert niet', 'Het wordt vier keer zo groot, want de opvoerhoogte telt in het kwadraat', 'Het halveert, want een hogere opvoerhoogte remt de pomp af', 'Het verdubbelt, want het vermogen schaalt met de opvoerhoogte'],
          answer: 'Het verdubbelt, want het vermogen schaalt met de opvoerhoogte',
          why: 'Elke liter twee keer zo hoog brengen kost twee keer zoveel energie. Het aantal liters per seconde blijft gelijk, dus het vermogen verdubbelt. Kwadraten kom je tegen bij wrijving, niet bij optillen. Kijk dus of de motor dat aankan.',
        },
        {
          q: 'Een centrifugaalpomp levert het hele jaar maar 40% van het debiet waarvoor hij gebouwd is (zijn BEP). Wat is het waarschijnlijke gevolg?',
          options: ['Hij draait op zijn zuinigste punt', 'Meer trillingen, opwarming en slijtage van afdichtingen en lagers', 'Minder slijtage, want hij pompt veel minder dan waarvoor hij gebouwd is', 'Geen merkbaar gevolg voor de pomp'],
          answer: 'Meer trillingen, opwarming en slijtage van afdichtingen en lagers',
          why: 'De pomp is gevormd voor veel meer water. Bij 40% botst en kolkt het binnenin, en dat duwt de as steeds opzij. Lagers en afdichtingen slijten daardoor. Ook wordt een groter deel van de energie warmte in plaats van stroming. Minder water betekent hier dus niet minder slijtage.',
        },
        {
          q: 'De meeste waterpompen zijn centrifugaalpompen: een draaiend schoepenwiel slingert het water naar buiten. Wat klopt er over zo’n pomp? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Moet hij tegen meer druk in pompen, dan levert hij minder water', 'Hij heeft een draaiend wiel, geen zuiger die heen en weer gaat', 'Hij levert evenveel water, hoe hoog de druk ook is', 'Hij past goed bij veel dunne vloeistof, zoals water', 'Hij past goed bij kleine beetjes van iets heel dikks, zoals pasta'],
          answers: ['Moet hij tegen meer druk in pompen, dan levert hij minder water', 'Hij heeft een draaiend wiel, geen zuiger die heen en weer gaat', 'Hij past goed bij veel dunne vloeistof, zoals water'],
          why: 'Het wiel slingert, maar sluit het water niet op. Bij meer tegendruk glipt er dus water terug en komt er minder uit. Een pomp die steeds een vast hapje opsluit en doorduwt, een verdringerpomp, levert wel vast en past beter bij dikke producten.',
        },
        {
          q: 'Je wilt weten hoeveel water een pomp gaat leveren in jouw leiding. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Neem de grafiek van de pomp: hoeveel druk hij geeft bij elk debiet', 'Teken in die grafiek een tweede lijn: hoeveel druk de leiding vraagt bij elk debiet', 'Zoek waar de twee lijnen elkaar kruisen: dat is het werkpunt', 'Vergelijk dat punt met het debiet waarbij de pomp het zuinigst draait'],
          why: 'De pomp alleen vertelt niet hoeveel water er komt; dat hangt ook af van de leiding. Daarom heb je beide lijnen nodig voordat je een snijpunt kunt vinden. Dan pas kun je kijken of dat punt dicht bij het BEP ligt, het debiet waarbij de pomp het zuinigst en rustigst draait.',
        },
      ],
      practice: [
        {
          q: 'Een monteur laat je een pomp zien die uit elkaar ligt. Hij noemt vier vaktermen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Waaier', 'Draaiend wiel met gebogen schoepen dat de vloeistof naar buiten slingert'],
            ['Overdrukventiel', 'Veerbelaste klep die bij een ingestelde druk opengaat'],
            ['BEP', 'Het debiet waarbij de pomp het zuinigst en rustigst draait'],
            ['Mechanische afdichting', 'Afdichting waar de draaiende as het pomphuis uitgaat'],
          ],
          why: 'De waaier geeft het water vaart, en het BEP zegt bij hoeveel water dat het best gaat. Draait een pomp daar ver vandaan, dan trilt hij en gaat de afdichting rond de as sneller lekken. Het overdrukventiel is er voor de veiligheid: het laat druk weg voordat er iets breekt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een chemieklant. De onderhoudsleider zegt dat pomp P-204 “mechanical seals vreet”, de afdichtingen waar de as de pomp uit gaat, en wil overstappen op een duurder merk.',
        ask: 'Wat vraag je voordat ze dat kopen?',
        model: 'Waar op zijn karakteristiek draait P-204 echt: wat zijn het werkelijke debiet en de opvoerhoogte ten opzichte van zijn BEP? Wordt hij met een afsluiter gesmoord? Zijn er tekenen van cavitatie, koken bij de pompinlaat, zoals een grindgeluid of een lage zuigtank? En past het type afdichting bij deze vloeistof en temperatuur? Een pomp die ver van zijn BEP draait, vreet elk merk afdichting.',
        rubric: [
          'Vraagt naar het werkelijke werkpunt ten opzichte van het BEP',
          'Checkt op smoren of een te grote pomp',
          'Denkt aan cavitatie en de keuze van de afdichting voordat het merk de schuld krijgt',
        ],
      },
      sayIt: 'Leg een onderhoudsplanner in 60 seconden uit wat een pompkarakteristiek, een leidingkarakteristiek en het werkpunt zijn.',
      terms: [
        { term: 'Centrifugaalpomp', def: 'Pomp met een draaiende waaier; het debiet zakt als de tegendruk stijgt.' },
        { term: 'Verdringerpomp', def: 'Pomp die per omwenteling een vast volume verplaatst; heeft een overdrukventiel nodig.' },
        { term: 'Pompkarakteristiek', def: 'De grafiek van de fabrikant met opvoerhoogte tegen debiet, bij een bepaald toerental.' },
        { term: 'Leidingkarakteristiek', def: 'De opvoerhoogte die het leidingwerk bij elk debiet vraagt: statische opvoerhoogte plus wrijving.' },
        { term: 'Werkpunt', def: 'Snijpunt van pomp- en leidingkarakteristiek: het echte debiet en de echte opvoerhoogte.' },
        { term: 'BEP', def: 'Best efficiency point: het debiet waarbij een pomp het zuinigst en rustigst draait.' },
      ],
    },
    {
      id: 'eng.fluids.speed',
      gist: 'Bij een centrifugaalpomp schaalt het vermogen met het toerental tot de derde macht, dus toerenregeling bespaart veel in wrijvingssystemen en minder bij veel statische opvoerhoogte.',
      title: 'Toerenregeling en de affiniteitswetten',
      pre: [
        {
          q: 'Een pomp laat water rondgaan in een gesloten circuit zonder hoogteverschil, dus al zijn opvoerhoogte gaat op aan wrijving. Hij gaat terug naar 80% toerental. Wat gebeurt er ongeveer met zijn vermogen?',
          options: ['Dat zakt naar 80%, net als het toerental', 'Dat zakt naar 64%, met het toerental in het kwadraat', 'Dat zakt naar ongeveer de helft', 'Dat blijft gelijk, want het circuit is hetzelfde'],
          answer: 'Dat zakt naar ongeveer de helft',
          why: 'Vermogen schaalt met het toerental tot de derde: 0,8 × 0,8 × 0,8 = 0,51.',
        },
      ],
      parts: [
        {
          id: 'laws',
          title: 'De affiniteitswetten',
          teach: [
            'Een frequentieregelaar verandert het toerental van een motor door de frequentie te veranderen van de stroom die hij de motor geeft: 50 Hz is vol toerental op het Europese net, 40 Hz is 80%.\n\nVoor een centrifugaalpomp of ventilator zeggen de affiniteitswetten: het debiet schaalt met het toerental, de opvoerhoogte met het toerental in het kwadraat, en het vermogen met het toerental tot de derde. Op 80% toerental krijg je 80% debiet, 64% opvoerhoogte en zo’n 51% vermogen.',
          ],
          why: [
            'De waaier geeft de vloeistof een snelheid evenredig met het toerental. De druk volgt uit die snelheid in het kwadraat, het debiet groeit met het toerental, en vermogen is druk maal debiet. Zo groeit het vermogen met de derde macht.',
          ],
          simpler: [
            'Denk aan een windmolen. Waait de wind iets zachter, dan haalt de molen veel minder stroom op, want de energie in de wind groeit sneller dan de windsnelheid zelf. Zo gaat het met een pomp: een klein stapje toerental terug geeft een veel groter stapje minder vermogen.',
          ],
          model: { id: 'eng.fluids.speed.laws', after: 0 },
          ask: ['r0', 'r1'],
        },
        {
          id: 'throttle',
          title: 'Smoren of toerenregeling',
          teach: [
            'Vergelijk dat met smoren: een afsluiter verder dichtdraaien om het debiet te verlagen. Wil je zo 80% debiet, dan blijft de pomp op vol toerental draaien en zakt zijn vermogen maar een beetje, want de afsluiter verstookt de extra opvoerhoogte.\n\nBij systemen die vooral wrijving zijn, zoals circulatiecircuits, ventilatie en koelcircuits, bespaart toerenregeling meestal veel meer.',
          ],
          why: [
            'Smoren laat de pomp op volle druk draaien en knijpt het overschot weg, dus het vermogen zakt amper. Een lager toerental laat de pomp zelf minder druk maken, en het vermogen daalt met de derde macht van het toerental.',
          ],
          simpler: [
            'Denk aan een scooter waarvan je vol gas geeft terwijl de rem half aanstaat om langzamer te gaan. De motor werkt hard en de rem wordt heet, dus de energie gaat verloren. Neem je gas terug, dan verbruikt de scooter veel minder.',
          ],
          ask: ['r4'],
        },
        {
          id: 'static',
          title: 'Statische opvoerhoogte',
          teach: [
            'Het addertje is de statische opvoerhoogte: de hoogte of druk die de pomp ook bij nul debiet moet overwinnen. Moet de pomp vloeistof 30 m omhoog brengen of in een vat van 5 bar duwen, dan moet hij die hoogte eerst halen voordat er überhaupt iets stroomt. Zet je het toerental te ver terug, dan zakt het debiet in tot nul.\n\nIn zulke systemen is de besparing kleiner dan de derdemachtswet suggereert: vraag hoeveel van de opvoerhoogte statisch is.',
          ],
          why: [
            'Statische opvoerhoogte is een drempel die de pomp moet halen voordat er iets stroomt. Bij lager toerental ligt de pompdruk onder de drempel, dus de stroming valt weg, terwijl alleen het deel boven de drempel met het toerental meeschaalt.',
          ],
          simpler: [
            'Denk aan een zware deur met een stevige deurdranger. Duw je te zacht, dan beweegt de deur helemaal niet. Pas boven een bepaalde kracht gaat de deur open. Zo heeft een pomp naar een hoog vat een minimum toerental nodig voordat er iets stroomt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'extras',
          title: 'Voordelen en kosten van de regelaar',
          teach: [
            'Andere voordelen: rustig opstarten, geen waterslag (de klap als de stroming plots stopt), en druk of debiet direct regelen vanaf een sensor in plaats van met een afsluiter.\n\nKosten: de regelaar zelf, zo’n 3% verlies in de regelaar, harmonischen (harmonics: vervorming van de netspanning die transformatoren kan opwarmen en andere apparatuur kan storen), en lagerstromen: kleine stroompjes door de motorlagers die er putjes in branden. Motoren en regelaars uitgebreid: module Motoren, aandrijvingen en perslucht.',
          ],
          why: [
            'Een regelaar bouwt het toerental geleidelijk op, dus de stroming versnelt zacht en er komt geen stoot. De regelaar maakt de spanning met snel schakelende halfgeleiders; dat kost wat warmte, vervormt de stroom en stuurt schakelspanning naar de lagers.',
          ],
          simpler: [
            'Denk aan een dimmer in de woonkamer. Het licht gaat rustig aan in plaats van met een klap, en je regelt precies hoeveel je wilt. Maar de dimmer wordt zelf warm en kan een lamp laten zoemen of storing op de stroom geven. De regelaar van een pomp is zo’n dimmer.',
          ],
          ask: ['r5'],
        },
        {
          id: 'profile',
          title: 'Het belastingprofiel',
          teach: [
            'Experts waarschuwen dat de derdemachtswet te rooskleurig is: bij laag toerental zakt ook het rendement van motor en pomp, dus de echte besparing is kleiner. Veelvoorkomende valkuil: een regelaar die erop zit maar op 50 Hz blijft staan, met de oude afsluiter nog steeds gesmoord.\n\nDaarom rekenen engineers de case door met een belastingprofiel: hoeveel uur per jaar bij welk debiet. Scherpe vraag: “Laat me het toerental en de klepstand over een normale week zien.”',
          ],
          why: [
            'De derdemachtswet geldt voor een ideale pomp. In het echt daalt bij laag toerental ook het rendement van pomp en motor, en dat eet een deel van de winst op. Hoe lang welk debiet draait, bepaalt hoeveel er overblijft.',
          ],
          simpler: [
            'Denk aan een sportabonnement. Of het loont, hangt niet alleen af van de prijs, maar van hoe vaak je echt gaat. Een regelaar is zo’n abonnement: de besparing hangt af van hoe lang de pomp op laag debiet draait.',
          ],
          example: {
            kind: 'worked',
            text: 'Een circulatiepomp trekt op vol toerental 30 kW in een circuit met alleen wrijving. Hij draait 8.000 uur per jaar: 2.000 uur op vol debiet en 6.000 uur op 70% debiet.\n\nSmoort een afsluiter hem terug naar 70% debiet, dan trekt hij volgens de pompkarakteristiek nog steeds zo’n 25,5 kW: samen zo’n 213.000 kWh per jaar. Met een frequentieregelaar op 70% toerental zakt het vermogen naar zo’n 10 kW, met 3% verlies in de regelaar erbij: samen zo’n 125.000 kWh per jaar.\n\nDat scheelt zo’n 88.000 kWh per jaar, ruwweg €13.000 bij €0,15 per kWh, voor een regelaar die een fractie daarvan kost.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is een gesloten circuit, alleen wrijving. Zet er een regelaar op, regel op drukverschil (het verschil in druk over het circuit), en die afsluiter kan gewoon open.”',
      recall: [
        {
          q: 'Een pomp in een circuit met alleen wrijving gaat terug naar 50% toerental, zonder verliezen in de regelaar. Wat gebeurt er ongeveer met zijn vermogen?',
          options: ['Het halveert ongeveer', 'Het zakt tot ongeveer een kwart', 'Het zakt tot ongeveer een achtste', 'Het zakt tot ongeveer 70%'],
          answer: 'Het zakt tot ongeveer een achtste',
          why: 'Het vermogen schaalt met het toerental tot de derde macht, dus een half toerental geeft ongeveer een achtste van het vermogen. Het debiet halveert, de opvoerhoogte zakt tot een kwart.',
        },
        {
          q: 'Een pomp voedt sproeiers die een minimale druk nodig hebben voor een fijne nevel. Het toerental gaat een beetje omlaag. Het debiet daalt een beetje, maar de nevel wordt grof. Hoe komt dat?',
          options: ['De druk volgt het vermogen, dus hij daalt met de derde macht van het toerental', 'Het debiet daalt met het kwadraat van het toerental, dus het zakt sneller dan de druk', 'De druk daalt evenredig met het toerental, dus hij zakt even snel als het debiet', 'De druk daalt met het kwadraat van het toerental, dus hij zakt sneller dan het debiet'],
          answer: 'De druk daalt met het kwadraat van het toerental, dus hij zakt sneller dan het debiet',
          hint: 'Kijk hoe debiet en druk elk van het toerental afhangen.',
          why: 'Het debiet volgt het toerental, de opvoerhoogte het kwadraat en het vermogen de derde macht. Een klein lager toerental haalt de druk dus ongeveer twee keer zoveel naar beneden, in procenten, als het debiet, en de sproeiers komen als eerste tekort.',
        },
        {
          q: 'Een frequentieregelaar laat een pomp of ventilator langzamer draaien als er minder nodig is. Een fabriek heeft geld voor drie regelaars en vier machines. Bij welke levert de regelaar het minst op?',
          options: ['Een pomp die water rondpompt in een gesloten kring', 'Een pomp die water naar een hoge tank op het dak brengt', 'Een ventilator die de meeste uren minder lucht hoeft te geven', 'Een pomp met een klep die bijna helemaal dicht staat'],
          answer: 'Een pomp die water naar een hoge tank op het dak brengt',
          why: 'Het water moet hoe dan ook omhoog, en draait de pomp veel langzamer, dan haalt hij het dak niet meer. Hij kan dus maar een beetje terug. Bij de andere drie gaat de kracht op aan wrijving, en die zakt snel als je langzamer draait.',
        },
        {
          q: 'Een frequentieregelaar laat een pomp langzamer draaien als er minder water nodig is. Je wilt schatten hoeveel stroom dat per jaar bespaart. Welk gegeven heb je het hardst nodig?',
          options: ['Hoeveel stroom de motor volgens het typeplaatje vraagt', 'Hoe de vraag naar water over de uren van het jaar verdeeld is', 'Hoeveel m³ de pomp per jaar bij elkaar verplaatst', 'Hoeveel water de pomp volgens het ontwerp kan geven'],
          answer: 'Hoe de vraag naar water over de uren van het jaar verdeeld is',
          why: 'Op vol debiet bespaart de regelaar niets. De winst komt uit de uren waarin de pomp langzamer kan. Het totaal per jaar verbergt dat: duizend rustige uren en een paar volle kunnen hetzelfde totaal geven als een pomp die altijd half draait. Zo’n lijst met uren per debiet heet een belastingprofiel.',
        },
        {
          q: 'Een pomp laat water rondgaan in een gesloten circuit, waar alle druk opgaat aan wrijving. Voortaan is 70% van het debiet genoeg. Wat is de beste reactie?',
          kind: 'best',
          options: ['Het toerental verlagen: het vermogen zakt dan veel sterker dan met dichtknijpen', 'De afsluiter dichtknijpen: dat is snel en goedkoop, en de pomp neemt dan ook minder op', 'Een tweede pomp parallel zetten en allebei op vol toerental laten draaien', 'Een kleinere motor plaatsen en verder niets veranderen'],
          answer: 'Het toerental verlagen: het vermogen zakt dan veel sterker dan met dichtknijpen',
          close: 'De afsluiter dichtknijpen: dat is snel en goedkoop, en de pomp neemt dan ook minder op',
          why: 'De pomp moet voortaan minder leveren, dus de besparing telt jarenlang. In een circuit met alleen wrijving zakt het vermogen bij een lager toerental met de derde macht. Smoren bespaart maar een beetje, want de afsluiter verstookt de extra druk. Dichtknijpen is goed als het maar voor een paar dagen is.',
        },
        {
          q: 'Een pomp krijgt een regelaar waarmee hij langzamer kan draaien. In het overleg daarover vallen vier vaktermen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Frequentieregelaar', 'Verandert het motortoerental door de frequentie aan te passen'],
            ['Harmonischen', 'Vervorming van de netspanning die transformatoren kan opwarmen'],
            ['Lagerstromen', 'Kleine stroompjes door de motorlagers die er putjes in branden'],
            ['Waterslag', 'De klap als de stroming plots stopt'],
          ],
          why: 'Een frequentieregelaar start een pomp rustig en laat hem langzamer draaien, dus er is minder kans op waterslag. Maar hij heeft ook nadelen. Hij vervuilt de netspanning met harmonischen, en er kunnen stroompjes door de lagers van de motor lopen. Vraag de leverancier daarom wat hij tegen die twee doet.',
        },
      ],
      practice: [
        {
          q: 'Een pomp draait altijd voluit, en een klep knijpt het water af. Je wilt aantonen wat een regelaar bespaart die de pomp langzamer laat draaien. Zet de stappen op volgorde.',
          kind: 'order',
          items: ['Meet hoeveel uur per jaar er veel of weinig water nodig is', 'Bepaal voor die situaties het vermogen: nu met de klep, straks met de regelaar', 'Reken dat verschil om naar euro’s per jaar', 'Kijk na de inbouw of de pomp echt langzamer draait en de klep open staat'],
          why: 'Een pomp die het hele jaar voluit nodig is, levert met een regelaar niets op. Daarom begin je met de uren. Dan vergelijk je per situatie nu en straks, en pas dan heb je euro’s. Na de inbouw kijk je of de oude klep niet nog steeds knijpt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een klant in de voedingsmiddelenindustrie. Een leverancier wil frequentieregelaars op alle 40 pompen zetten, met “50% energiebesparing gegarandeerd”.',
        ask: 'Wat vraag je voordat iemand tekent?',
        model: 'Welke van deze pompen draaien echt lang op lager debiet, en welke staan vol open? Hoeveel van de opvoerhoogte is per pomp statisch? Een pomp die naar een hoge tank pompt, bespaart weinig. Kunnen we op de tien grootste twee weken debiet of klepstand loggen voor een belastingprofiel? En wat betekent “gegarandeerd” precies: hoe gemeten, tegen welke nulmeting (baseline), het verbruik van vóór de verandering?',
        rubric: [
          'Vraagt welke pompen op deellast draaien en hoe lang',
          'Noemt statische opvoerhoogte als grens aan de besparing',
          'Vraagt om metingen: belastingprofiel en een nulmeting voor de garantie',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden de affiniteitswetten uit, en waarom een frequentieregelaar niet op elke pomp bespaart.',
      terms: [
        { term: 'Frequentieregelaar', def: 'Regelt het toerental van een motor door de frequentie van de voeding te veranderen; ook wel VFD of omvormer.' },
        { term: 'Affiniteitswetten', def: 'Debiet schaalt met het toerental, opvoerhoogte met het kwadraat, vermogen met de derde macht.' },
        { term: 'Smoren', def: 'Een afsluiter dichtknijpen om het debiet te verlagen; de pomp blijft op vol toerental en de afsluiter verstookt de extra opvoerhoogte.' },
        { term: 'Statische opvoerhoogte', def: 'Hoogte- en drukverschil dat de pomp ook bij nul debiet moet overwinnen.' },
        { term: 'Belastingprofiel', def: 'Uren per jaar bij elk debiet of elke belasting; de basis van elke besparingsschatting.' },
      ],
    },
    {
      id: 'eng.fluids.cavitation',
      gist: 'Een pomp cavitateert als de druk bij de inlaat onder de dampspanning zakt; houd NPSHa boven NPSHr, met marge.',
      title: 'Cavitatie en NPSH',
      pre: [
        {
          q: 'Een pomp klinkt alsof hij grind verpompt. Zijn zuigtank, de tank waar hij uit zuigt, is bijna leeg en de vloeistof is heet. Wat is de meest waarschijnlijke oorzaak?',
          options: ['Een losse koppeling tussen de motor en de pomp', 'Te veel weerstand aan de perskant van de pomp', 'Een verstopte koelopening van de motor van de pomp', 'Dampbellen, door te weinig druk bij de ingang'],
          answer: 'Dampbellen, door te weinig druk bij de ingang',
          why: 'Een laag tankniveau geeft minder druk bij de ingang van de pomp, en hete vloeistof kookt eerder. Samen is dat genoeg om dampbellen te maken. Verderop in de pomp klappen die weer dicht, en dat klinkt als grind. Dit heet cavitatie, en het vreet het pompwiel aan.',
        },
      ],
      parts: [
        {
          id: 'boiling',
          title: 'Koken door lage druk',
          teach: [
            'Een vloeistof kookt als de druk erop onder zijn dampspanning zakt, en die stijgt met de temperatuur. Water van 20 °C kookt bij ongeveer 0,023 bar absoluut (gemeten vanaf vacuüm); bij 80 °C al bij zo’n 0,47 bar absoluut.\n\nKoken gaat dus niet alleen over warmte. Verlaag de druk genoeg en koud water kookt ook.',
          ],
          why: [
            'Moleculen in een vloeistof ontsnappen steeds als damp, en de druk erboven duwt ze terug. Is die druk lager dan de dampspanning, dan winnen de ontsnappende moleculen en vormt zich damp in de vloeistof. Warmte maakt de ontsnappingsdrang groter.',
          ],
          simpler: [
            'Denk aan koken op grote hoogte. Boven op een hoge berg is de luchtdruk lager, dus water kookt er al bij een lagere temperatuur, ver voordat het écht heet is. Een pomp die water aanzuigt, maakt aan de inlaat zo’n gebied met lage druk.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bubbles',
          title: 'Cavitatie in de pomp',
          teach: [
            'Bij de pompinlaat is de druk het laagst. Zakt die onder de dampspanning, dan ontstaan daar dampbellen die verderop in de waaier, het draaiende wiel, met geweld imploderen. Dat is cavitatie.\n\nKenmerken: een knetterend geluid alsof er grind doorheen gaat, trillingen, dalend debiet en opvoerhoogte, en een aangevreten, sponsachtige waaier. Ook afdichtingen en lagers lijden eronder. Flinke cavitatie kan een waaier in een paar weken slopen.',
          ],
          why: [
            'De bellen ontstaan waar de druk laag is en worden meegevoerd naar hogere druk in de waaier. Daar klappen ze in elkaar, en het water dat de ruimte opvult, slaat tegen het metaal. Elke klap schilfert metaal af.',
          ],
          simpler: [
            'Denk aan noppenfolie waar je op stapt: de lucht in de noppen wordt samengedrukt en het plastic klapt met een knal in elkaar. Dampbellen in een pomp doen dat telkens opnieuw, vlak tegen het metaal van de waaier, en slaan er stukjes uit.',
          ],
          ask: ['r4'],
        },
        {
          id: 'npsh',
          title: 'NPSHa en NPSHr',
          teach: [
            'Engineers checken dit met NPSH, net positive suction head, in meters. NPSHr (required, benodigd) komt van de karakteristiek van de pompfabrikant en stijgt met het debiet.\n\nNPSHa (available, beschikbaar) volgt uit de installatie: de druk op het vloeistofoppervlak als opvoerhoogte, plus de vloeistofhoogte boven de pompinlaat, min de wrijving in de zuigleiding (de leiding van tank naar pomp), min de dampspanning als opvoerhoogte. De regel: NPSHa moet boven NPSHr blijven, met marge.',
          ],
          why: [
            'NPSHa is wat er aan druk overblijft bij de inlaat: oppervlaktedruk plus hoogte, min wrijving in de zuigleiding en min dampspanning. NPSHr is wat de pomp zelf nodig heeft, omdat de vloeistof in de waaier nog druk verliest.',
          ],
          simpler: [
            'Denk aan een wandelaar met een volle waterfles. Onderweg gaat een deel verloren door lekken en verdampen. Wat bij de top nog over is, moet genoeg zijn voor wat je daar nodig hebt. NPSHa is het water dat aankomt, NPSHr wat je minimaal nodig hebt.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'fixes',
          title: 'Wat NPSHa verlaagt',
          teach: [
            'Wat NPSHa verlaagt: een laag tankniveau, hete vloeistof, een lange of nauwe zuigleiding, een verstopt zuigfilter (suction strainer), een half dichte zuigafsluiter, een vat onder vacuüm.\n\nOplossingen: de tank hoger of de pomp lager, een wijdere en kortere zuigleiding, koelere vloeistof, een schoon filter, en nooit aan de zuigkant knijpen. Boven het ontwerpdebiet draaien verhoogt NPSHr.',
          ],
          why: [
            'Alles wat druk bij de inlaat weghaalt, laat de marge tegen koken slinken: minder hoogte erboven, meer wrijving in de zuigleiding of een hogere dampspanning door warmte. De oplossingen draaien elk een van die oorzaken terug.',
          ],
          simpler: [
            'Een brandweerwagen die water uit een gracht zuigt, gaat slecht als de slang lang, dun en geknikt is, of als de gracht laag staat. Zet de wagen dichter bij het water en neem een wijde, korte slang, en het gaat weer. Heet water maakt het nog moeilijker.',
          ],
          model: { id: 'eng.fluids.cavitation.fixes', after: 0 },
          ask: ['r3'],
        },
        {
          id: 'margin',
          title: 'Hoeveel marge is genoeg',
          teach: [
            'Een detail dat velen missen: fabrikanten meten NPSHr op het punt waar de opvoerhoogte al 3% is gezakt door cavitatie. Bij NPSHa = NPSHr caviteert de pomp dus al.\n\nExperts verschillen over hoeveel marge genoeg is. De richtlijn van het Hydraulic Institute, de Amerikaanse pompvereniging, adviseert een NPSHa van grofweg 1,1 tot 2 keer NPSHr, afhankelijk van de toepassing: meer voor grote, snelle pompen. Scherpe vraag: “Wat is NPSHa bij het laagste tankniveau en op de heetste dag, niet bij ontwerp?”',
          ],
          why: [
            'Fabrikanten noemen NPSHr het punt waar de opvoerhoogte merkbaar is gezakt, en dan zijn de bellen er al. Bij NPSHa gelijk aan NPSHr slaan ze dus al stukjes uit de waaier, daarom heb je marge nodig.',
          ],
          simpler: [
            'Denk aan een touw waarvan de maker zegt dat het bij een bepaald gewicht al begint te rekken. Dat getal is de grens waarbij de schade begint, niet de veilige last. Een verstandige klimmer hangt er ruim onder, ook op een slechte dag.',
          ],
          example: {
            kind: 'faded',
            text: 'Een condensaatpomp haalt water van 95 °C uit een tank die open staat naar de buitenlucht. Druk op het oppervlak: 1,01 bar absoluut; dampspanning bij 95 °C: 0,85 bar. Het verschil, 0,16 bar, is zo’n 1,7 m water.\n\nHet vloeistofniveau staat 1,5 m boven de pompinlaat; de wrijving in de zuigleiding is 0,5 m. Daarmee is NPSHa zo’n 2,7 m. Volgens de karakteristiek is NPSHr bij dit debiet 3,0 m, en de waaier is aangevreten.',
            ask: 'Wat zegt dit, en wat is de oplossing?',
            reveal: 'NPSHa ligt onder de 3,0 m NPSHr, dus de pomp caviteert, en de waaier laat het zien.\n\nDe tank 1 m hoger zetten geeft NPSHa van zo’n 3,7 m: een marge van 0,7 m, zo’n 1,2 keer NPSHr. Dat is aan de lage kant van wat gebruikelijk is, dus check het bij de pompleverancier. Dát is de oplossing, niet een ander pompmerk.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Heet condensaat met anderhalve meter vloeistof boven de pomp. Natuurlijk caviteert die. Zet die tank hoger.”',
      recall: [
        {
          q: 'Een pomp zuigt uit een open tank en begint te caviteren: er vormen zich dampbellen. Welke verandering geeft de pomp nog minder zuigdruk (NPSHa)?',
          options: ['Een hoger vloeistofniveau in de zuigtank', 'Warmere vloeistof in de zuigtank dan voorheen', 'Een wijdere, kortere zuigleiding vanaf de tank', 'De pomp op een lager toerental laten draaien'],
          answer: 'Warmere vloeistof in de zuigtank dan voorheen',
          why: 'Hoe warmer een vloeistof, hoe makkelijker ze kookt. Er is dus minder drukverlies nodig voordat er bellen ontstaan, en de reserve aan de zuigkant wordt kleiner. Een hoger niveau en een wijde, korte leiding vergroten die reserve juist. Een lager toerental verlaagt vooral wat de pomp zelf nodig heeft.',
        },
        {
          q: 'Als de druk bij de ingang van een pomp te laag wordt, ontstaan er dampbellen die de pomp beschadigen (cavitatie). De fabrikant geeft op hoeveel zuigdruk de pomp nodig heeft. Wanneer zit je veilig?',
          options: ['Als de vloeistof bij de pompingang net begint te koken', 'Als de installatie ruim meer zuigdruk biedt dan de pomp nodig heeft', 'Als de pomp meer zuigdruk nodig heeft dan de installatie biedt', 'Als de zuigleiding zo nauw is dat de vloeistof sneller binnenkomt'],
          answer: 'Als de installatie ruim meer zuigdruk biedt dan de pomp nodig heeft',
          why: 'Wat de installatie biedt heet NPSHa (available), wat de pomp nodig heeft NPSHr (required). Precies gelijk is niet genoeg: bij de opgegeven waarde vormen zich al bellen. Vandaar de marge. Een nauwe zuigleiding geeft juist extra wrijving, en dan blijft er minder druk over.',
        },
        {
          q: 'Aan de ingang van een pomp is druk nodig, anders ontstaan er dampbellen. NPSHr is wat de pomp nodig heeft, NPSHa wat de installatie geeft. Het water in de zuigtank stijgt; het debiet blijft gelijk. Wat gebeurt er?',
          options: ['NPSHa stijgt, en NPSHr blijft gelijk', 'NPSHa stijgt, en NPSHr daalt', 'NPSHa blijft gelijk, en NPSHr daalt', 'NPSHa en NPSHr blijven allebei gelijk'],
          answer: 'NPSHa stijgt, en NPSHr blijft gelijk',
          hint: 'Vergelijk wat het niveau verandert met wat de pomp zelf bepaalt.',
          why: 'Meer water boven de ingang duwt harder, dus de installatie geeft meer. Wat de pomp nodig heeft, hangt af van de pomp zelf en van het debiet. Daaraan is niets veranderd. De marge wordt dus groter.',
        },
        {
          q: 'Een pomp levert te veel water. Een operator draait daarom de zuigafsluiter, de kraan vóór de pomp, half dicht. Wat is het gevolg?',
          options: ['Dit is de veiligste manier om minder water te geven', 'Er kunnen dampbellen ontstaan; knijp liever achter de pomp', 'De druk bij de ingang stijgt, want er stroomt minder water', 'Pomp, afdichting en lagers merken er weinig van'],
          answer: 'Er kunnen dampbellen ontstaan; knijp liever achter de pomp',
          why: 'De druk zakt nu precies waar hij al het laagst is: bij de ingang van de pomp. Daar kan de vloeistof gaan koken, en de bellen slaan putjes in de waaier. Dat heet cavitatie. Knijp je achter de pomp, dan blijft de druk aan de ingang goed. Nog beter is de pomp langzamer laten draaien.',
        },
        {
          q: 'Een pomp heeft cavitatie: in de vloeistof ontstaan dampbellen, die in het pompwiel (de waaier) weer in elkaar klappen. Wat kun je dan merken? Kies alles wat past.',
          kind: 'all',
          options: ['Een stijgende opvoerhoogte naarmate de bellen groeien', 'Een knetterend geluid alsof er grind doorheen gaat', 'Een pomp die tegen een dichte afsluiter rondroert', 'Trillingen en een dalend debiet', 'Putjes in de waaier, die er sponsachtig uitziet'],
          answers: ['Een knetterend geluid alsof er grind doorheen gaat', 'Trillingen en een dalend debiet', 'Putjes in de waaier, die er sponsachtig uitziet'],
          why: 'Als de bellen in elkaar klappen, hoor je geknetter en trilt de pomp. Ze nemen ruimte in, dus debiet en opvoerhoogte dalen juist. De klappen slaan op den duur putjes in het metaal. De pistoolgarnaal doet dit expres: de knal van zijn schaar komt van zo’n bel.',
        },
        {
          q: 'Een pomp heeft bij zijn normale debiet 4,0 m zuigdruk nodig (NPSHr). De installatie biedt volgens het ontwerp 4,3 m (NPSHa). Wat is de beste conclusie?',
          options: ['De pomp is veilig, want NPSHa ligt boven wat hij nodig heeft', 'De pomp heeft meteen een grotere waaier nodig', 'Er is geen risico zolang de pomp niet knettert', 'De marge is klein: reken na met een lage tank op een hete dag'],
          answer: 'De marge is klein: reken na met een lage tank op een hete dag',
          why: 'Zakt het tankniveau of wordt de vloeistof warmer, dan is die 0,3 m zo weg. En bij de opgegeven 4,0 m levert de pomp al 3% minder opvoerhoogte: zo is dat getal bepaald. Het Hydraulic Institute adviseert daarom minstens 1,1 keer die waarde, en voor veel pompen meer.',
        },
      ],
      practice: [
        {
          q: 'Aan de zuigkant van een pomp moet genoeg druk staan, anders gaat de vloeistof koken. Wat betekenen deze vier woorden?',
          kind: 'match',
          pairs: [
            ['NPSHr', 'De zuigdruk die de pomp minstens nodig heeft (required)'],
            ['NPSHa', 'De zuigdruk die de installatie echt biedt (available)'],
            ['Dampspanning', 'De druk waaronder een vloeistof begint te koken'],
            ['Zuigfilter', 'Een grof filter dat vuil tegenhoudt vóór de pomp'],
          ],
          why: 'Houd de letters uit elkaar: r is van de pomp, a is van jouw installatie. Wat je biedt, kan ongemerkt zakken. Warmere vloeistof kookt al bij een hogere druk, en een vol zuigfilter laat minder door. Komt a dan te dicht bij r, dan hoor je de pomp knetteren.',
        },
      ],
      situation: {
        scene: 'Je zit bij een brouwerij. De CIP-retourpomp, die de reinigingsvloeistof terugpompt na het reinigen van tanks en leidingen zonder demontage, heeft dit jaar al drie keer een nieuwe waaier nodig gehad; de oude zijn aangevreten als een spons. Onderhoud geeft de leverancier de schuld.',
        ask: 'Wat vraag je?',
        model: 'Dat aanvreten lijkt op cavitatie. Hoe heet is de reinigingsvloeistof bij de pomp, en hoe hoog staat het niveau boven de pompinlaat? Hoe lang en nauw is de zuigleiding, en zit er een filter of een half dichte afsluiter vóór de pomp? Wat is NPSHr bij het echte debiet, en draait hij boven het ontwerpdebiet? Laten we NPSHa en NPSHr naast elkaar leggen voordat we van leverancier wisselen.',
        rubric: [
          'Herkent het aanvreten als waarschijnlijk teken van cavitatie',
          'Vraagt naar temperatuur, vloeistofniveau en vernauwingen in de zuigleiding',
          'Stelt voor NPSHa met NPSHr te vergelijken bij het echte debiet',
        ],
      },
      sayIt: 'Leg een productieleider in 60 seconden uit wat cavitatie is, en wat het erger maakt.',
      terms: [
        { term: 'Dampspanning', def: 'De druk waarbij een vloeistof bij een bepaalde temperatuur kookt; stijgt met de temperatuur.' },
        { term: 'Cavitatie', def: 'Dampbellen die in een pomp ontstaan en imploderen omdat de inlaatdruk te laag is.' },
        { term: 'Zuigleiding', def: 'De leiding van de tank naar de pompinlaat; de wrijving erin verlaagt NPSHa.' },
        { term: 'NPSHa', def: 'Beschikbare NPSH: de zuigmarge die de installatie biedt, in meters.' },
        { term: 'NPSHr', def: 'Benodigde NPSH: wat de pomp bij een bepaald debiet nodig heeft, volgens de fabrikant (gemeten bij 3% verlies aan opvoerhoogte).' },
      ],
    },
    {
      id: 'eng.fluids.pumpsystem',
      gist: 'Het systeemrendement van net tot water is motor × frequentieregelaar × pomp; bespaar ruwweg in deze volgorde: uitzetten, verliezen weghalen, dimensioneren, toerenregeling, revisie.',
      title: 'Pompsystemen: van net tot water',
      pre: [
        {
          q: 'Twee gelijke koelwaterpompen draaien het hele jaar samen. Achter allebei staat een klep half dicht, omdat ze samen het grootste deel van het jaar bijna twee keer zoveel leveren als nodig. Wat doe je als eerste?',
          options: ['Van beide pompen de waaier kleiner laten maken', 'Beide kleppen openzetten, zodat er minder weerstand is', 'Op beide pompen een toerenregelaar laten zetten', 'Meten of één pomp genoeg is, en dan de andere uitzetten'],
          answer: 'Meten of één pomp genoeg is, en dan de andere uitzetten',
          why: 'Een pomp die uitstaat gebruikt niets, en uitzetten kost geen investering. Is het een warme dag, dan zet je de tweede erbij. Kleinere waaiers of toerenregelaars passen als je steeds beide pompen nodig hebt. Met de kleppen open leveren ze nog meer water dat niemand vraagt.',
        },
      ],
      parts: [
        {
          id: 'efficiency',
          title: 'Rendement van net tot water',
          teach: [
            'Het systeemrendement (wire-to-water efficiency) is het hydraulisch vermogen dat het water bereikt, gedeeld door de elektriciteit uit het net: motor × frequentieregelaar × pomp. Met 95%, 97% en 70% is dat samen zo’n 64%.\n\nEen handboek (sourcebook) van het Amerikaanse DOE en het Hydraulic Institute noemt pomprendementen van 50 tot 60% of lager gewoon in fabrieken, en zegt dat een pomp 10 tot 25% van zijn rendement kan verliezen voordat hij vervangen wordt, door versleten slijtringen en waaiers.',
          ],
          why: [
            'Elke schakel geeft maar een deel door van wat hij krijgt, en het verlies van de ene schakel kan de volgende niet herstellen. Daarom vermenigvuldig je de rendementen: er blijft altijd minder over dan de zwakste schakel afzonderlijk doorlaat.',
          ],
          simpler: [
            'Denk aan mensen die in een rij emmers water doorgeven om een brand te blussen. Bij elke overdracht gaat een scheutje over de rand. Hoe meer schakels in de rij, hoe minder er aan het eind aankomt.',
          ],
          model: { id: 'eng.fluids.pumpsystem.efficiency', after: 0 },
          ask: ['r0'],
        },
        {
          id: 'specific',
          title: 'Specifiek pompenergieverbruik',
          teach: [
            'Een handig fabrieksgetal is het specifiek pompenergieverbruik: kWh per verpompte m³. Het laat afwijkingen over maanden zien, en vergelijkt pompen die hetzelfde werk doen.\n\nHetzelfde handboek noemt twee alarmsignalen: een pomp die 30% of meer van zijn BEP-debiet af draait, en een systeemonbalans boven 20%, waarbij het geleverde hydraulisch vermogen meer dan een vijfde hoger is dan wat de gebruikers nodig hebben.',
          ],
          why: [
            'Een pomp die zijn werk slechter doet, vraagt meer energie voor hetzelfde volume. Door energie door volume te delen, lees je dat direct af, ook als het debiet verandert, en je ziet slijtage groeien lang voor er een storing is.',
          ],
          simpler: [
            'Denk aan het verbruik van een koffiezetapparaat per kop. Zet je steeds meer stroom in voor dezelfde kop, dan is er iets mis. Het getal per kop laat dat zien, ook als je de ene dag veel en de andere dag weinig koffie zet.',
          ],
          ask: ['r1'],
        },
        {
          id: 'options',
          title: 'De besparingsopties in volgorde',
          teach: [
            'De opties, ruwweg op volgorde: uitzetten wat niet nodig is (pompen voor niks, open bypassleidingen); systeemverliezen weghalen (kleppen open, filters schoon); goed dimensioneren (waaier afdraaien, kleinere pomp); toerenregeling; rendement herstellen door revisie.\n\nDe waaier afdraaien (impeller trimming) volgt de affiniteitswetten voor de diameter: debiet met de diameter, opvoerhoogte met het kwadraat, vermogen ruwweg met de derde macht. 2% afdraaien geeft zo’n 2% minder debiet, 4% minder opvoerhoogte en 6 tot 8% minder vermogen (het handboek noemt 8%). Waaiers gaan zelden onder zo’n 70% van hun oorspronkelijke maat.',
          ],
          why: [
            'Je begint bij wat het goedkoopst is en het meeste wegneemt: wat je uitzet, hoef je niet efficiënter te maken. Een afgedraaide waaier is kleiner aan de rand, dus krijgt de vloeistof minder snelheid en maakt de pomp minder druk.',
          ],
          simpler: [
            'Denk aan opruimen voor een verhuizing. Je gooit weg wat je niet gebruikt, repareert wat kapot is, kiest dan een passende maat en koopt als laatste nieuwe meubels. De volgorde zorgt dat je niet betaalt voor dingen die je nooit nodig had.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'parallel',
          title: 'Pompen parallel',
          teach: [
            'Parallelle pompen zijn gewoon in koel- en watersystemen. Een tweede identieke pomp bijzetten verdubbelt het debiet niet als het systeem veel wrijving heeft: de leidingkarakteristiek loopt steil omhoog, dus de tweede pomp voegt veel minder toe.\n\nCascaderegeling (staging) betekent zo weinig mogelijk pompen laten draaien, elk dicht bij zijn BEP. Met toerenregeling kunnen twee pompen op lager toerental zuiniger zijn dan één op vol toerental; de karakteristieken beslissen, niet de gewoonte.',
          ],
          why: [
            'Bij gelijke opvoerhoogte leveren de pompen samen het dubbele debiet. Maar in een systeem met veel wrijving stijgt de benodigde opvoerhoogte met het debiet in het kwadraat, dus het nieuwe werkpunt ligt hoger, waar elke pomp minder levert.',
          ],
          simpler: [
            'Denk aan een roeiboot waar een extra roeier bij komt. Samen duwen ze harder, maar de boot gaat maar een stukje sneller, want de weerstand van het water neemt snel toe met de snelheid. Hoe hoger de snelheid, hoe minder een extra roeier toevoegt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Meten voordat je koopt',
          teach: [
            'Experts meten voordat ze kopen: een opklembare debietmeter (clamp-on), twee drukmeters en een vermogensmeter geven in een dag het echte werkpunt en rendement. In de Amerikaanse maakindustrie gebruiken pompen volgens dezelfde bron ruwweg een kwart van de elektriciteit van industriële motorsystemen, dus dit telt.\n\nEnergie is meestal de grootste kostenpost over het leven van een pomp die veel uren draait. Scherpe vraag: “Wat is de kWh per m³ van deze pomp, en wat zou die moeten zijn?”',
          ],
          why: [
            'Met debiet, drukverschil over de pomp en opgenomen vermogen ken je alles wat nodig is: debiet maal drukverschil is wat het water krijgt, en het vermogen is wat het net levert. Hun verhouding is het echte rendement.',
          ],
          simpler: [
            'Wil je afvallen, dan begin je met meten wat je eet en weeg je jezelf, voordat je een dieetplan koopt. Zonder meten weet je niet waar het gewicht vandaan komt. Zo meten engineers eerst debiet, druk en vermogen, voordat ze een pomp kopen.',
          ],
          example: {
            kind: 'faded',
            text: 'Twee pompen van 55 kW leveren parallel koelwater bij een chemische fabriek, allebei gesmoord. Gemeten: samen 300 m³ per uur bij 42 m opvoerhoogte; elektrisch opgenomen 2 × 40 = 80 kW. De gebruikers hebben 300 m³ per uur bij 28 m nodig. De fabriek draait 8.000 uur per jaar bij €0,15 per kWh. De pompen leveren samen zo’n 34 kW hydraulisch, een systeemrendement van zo’n 43%; nodig is zo’n 23 kW, dus de systeemonbalans is zo’n 50%. Eén pomp met frequentieregelaar die 23 kW levert bij 70% van net tot water, neemt zo’n 33 kW op.',
            ask: 'Wat zegt dit, en wat stel je voor?',
            reveal: 'Een systeemrendement van 43% en een onbalans van 50% liggen ver van wat een goed systeem haalt: de onbalans hoort onder de 20%. Eén pomp met frequentieregelaar die levert wat nodig is, bespaart zo’n 47 kW: ruwweg 378.000 kWh en €57.000 per jaar.\n\nCheck welke reserve de fabriek nodig heeft voordat de tweede pomp eruit gaat.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Drieënveertig procent van net tot water en de helft meer opvoerhoogte dan iemand nodig heeft. Dat pomphuis is een kachel.”',
      recall: [
        {
          q: 'Een leverancier geeft drie rendementen voor een pompsysteem: de frequentieregelaar haalt 95%, de motor 90% en de pomp 60%. Hoeveel van de stroom wordt ongeveer omgezet in druk en stroming van het water?',
          hint: 'Stop er in gedachten 100 eenheden stroom in en volg die door elk onderdeel.',
          options: ['Zo’n 82%: het gemiddelde van de drie rendementen', 'Zo’n 60%: het rendement van de zwakste schakel', 'Zo’n 51%: de drie rendementen met elkaar vermenigvuldigd', 'Zo’n 45%: 100% min de drie verliezen bij elkaar'],
          answer: 'Zo’n 51%: de drie rendementen met elkaar vermenigvuldigd',
          why: 'Van 100 eenheden geeft de regelaar er 95 door. De motor maakt daar 85 of 86 van, en de pomp geeft 60% daarvan aan het water: zo’n 51. Elke schakel verliest dus een deel van wat hij krijgt, niet van de volle 100. Tel je de verliezen op, dan tel je een deel dubbel.',
        },
        {
          q: 'Een pomp draait al jaren op 30 kW en 150 m³ per uur. Nu neemt hij nog steeds 30 kW op, maar levert hij maar 120 m³ per uur. Wat laat zijn specifiek pompenergieverbruik (kWh per m³) zien?',
          options: ['Het is gedaald: de pomp gebruikt minder energie per uur', 'Het is gestegen: dezelfde energie verplaatst nu minder water', 'Het is gelijk gebleven, omdat het opgenomen vermogen gelijk is', 'Het is gedaald: het lagere debiet geeft minder wrijving in het systeem'],
          answer: 'Het is gestegen: dezelfde energie verplaatst nu minder water',
          why: 'Specifiek pompenergieverbruik is de energie van een uur gedeeld door het volume dat in dat uur verpompt wordt. Dezelfde 30 kWh verplaatst nu 120 in plaats van 150 m³, dus het stijgt van 0,20 naar 0,25 kWh per m³: een afwijking om uit te zoeken.',
        },
        {
          q: 'Een waaier wordt 5% kleiner afgedraaid. Met de vuistregels (vermogen schaalt bij kleine stappen met de diameter tot de derde): met hoeveel zakt het vermogen ongeveer?',
          options: ['Zo’n 5%', 'Zo’n 10%', 'Zo’n 14%', 'Zo’n 25%'],
          answer: 'Zo’n 14%',
          why: 'De waaier wordt 0,95 keer zo groot. Tot de derde macht is dat 0,95 × 0,95 × 0,95, ongeveer 0,86. Er blijft dus 86% van het vermogen over: zo’n 14% minder. Een klein stukje afdraaien scheelt dus veel stroom.',
        },
        {
          q: 'Een koelcircuit met veel wrijving draait op één pomp. Een tweede identieke pomp wordt parallel bijgezet. Wat gebeurt er met het debiet?',
          options: ['Dat neemt toe, maar veel minder dan het dubbele', 'Dat verdubbelt, want de pompen zijn gelijk', 'Dat daalt, want de pompen werken elkaar tegen', 'Dat blijft gelijk, want de leiding laat niet meer door'],
          answer: 'Dat neemt toe, maar veel minder dan het dubbele',
          why: 'Meer water door dezelfde leiding geeft veel meer wrijving. Beide pompen moeten dus harder duwen, en dan levert elk minder dan toen er één alleen draaide. Samen geven ze wel meer dan één pomp, maar in zo’n circuit scheelt het weinig.',
        },
        {
          q: 'Je wilt het energieverbruik van een pompsysteem omlaag brengen. Zet de stappen in de gebruikelijke volgorde.',
          kind: 'order',
          items: ['Uitzetten wat niet hoeft te draaien, zoals open bypassleidingen', 'In wat blijft draaien de weerstand weghalen: kleppen open, filters schoon', 'De pomp passend maken voor die lagere weerstand: kleiner of afgedraaid', 'Wat daarna nog wisselt in de vraag volgen met toerenregeling', 'De geregelde pomp die overblijft reviseren om zijn rendement te herstellen'],
          why: 'Een pomp die uitstaat hoef je niet meer te verbeteren, dus dat komt eerst. Haal je daarna weerstand weg, dan kan de pomp kleiner; koop je hem eerder, dan is hij meteen weer te groot. Toerenregeling is voor wat dan nog wisselt. En reviseren doe je alleen aan de pomp die blijft.',
        },
        {
          q: 'Een fabriek denkt dat haar grote koelwaterpomp meer levert dan nodig is en daardoor te veel stroom gebruikt. Wat is de beste eerste stap?',
          kind: 'best',
          options: ['Een dag de motorstroom meten, en die met het typeplaatje vergelijken', 'De waaier kleiner laten maken, en na een maand het verbruik vergelijken', 'De kWh van de pomp een jaar bijhouden, en die per maand vergelijken', 'Een dag debiet, druk en vermogen meten, en die met de vraag vergelijken'],
          answer: 'Een dag debiet, druk en vermogen meten, en die met de vraag vergelijken',
          close: 'De waaier kleiner laten maken, en na een maand het verbruik vergelijken',
          why: 'Pas met debiet, druk en vermogen samen weet je wat de pomp echt levert en wat dat kost. Aan stroom alleen zie je niet hoeveel water er komt. Een kleinere waaier is goed als de meting laat zien dat de pomp steeds te veel levert. Terugdraaien kan niet, dus eerst meten.',
        },
      ],
      practice: [
        {
          q: 'Welke signalen zeggen dat een pompsysteem aandacht verdient? Het BEP is het debiet waarbij de pomp het zuinigst draait. Kies alles wat past.',
          kind: 'all',
          options: ['De pomp draait 30% of meer van zijn BEP-debiet af', 'Twee parallelle pompen draaien allebei dicht bij hun BEP', 'De pomp geeft het water ruim een vijfde meer vermogen dan nodig is', 'De kWh per m³ verpompt water is al jaren gelijk', 'De klep achter de pomp staat vol open', 'De kWh per m³ verpompt water stijgt maand na maand'],
          answers: ['De pomp draait 30% of meer van zijn BEP-debiet af', 'De pomp geeft het water ruim een vijfde meer vermogen dan nodig is', 'De kWh per m³ verpompt water stijgt maand na maand'],
          why: 'Het DOE-handboek noemt een pomp die 30% of meer van zijn BEP af draait en een onbalans boven 20% als alarmsignalen, en een stijgend specifiek verbruik laat afwijkingen over maanden zien. De andere drie wijzen juist op een gezond systeem.',
        },
      ],
      situation: {
        scene: 'Je zit bij een grote zuivelfabriek. Op de energierekening is het koelwaterpomphuis een van de grootste stroomverbruikers. Niemand kent het echte debiet; de pompen zijn vijftien jaar geleden geplaatst voor een uitbreiding die er nooit kwam.',
        ask: 'Wat vraag je, en wat stel je voor te meten?',
        model: 'Hoeveel pompen draaien er, op welke klepstanden, en hoeveel uur? Kunnen we per pomp een week debiet, zuig- en persdruk en elektrisch vermogen meten? Dan kennen we het werkpunt, het systeemrendement en de systeemonbalans. Zijn de pompen gekozen voor een uitbreiding die nooit kwam, dan kan één pomp uitzetten, waaiers afdraaien of een toerenregeling elk veel opleveren. Welke pompen zijn nodig als reserve?',
        rubric: [
          'Vraagt naar echt debiet, opvoerhoogte, vermogen en draaiuren',
          'Rekent systeemrendement en systeemonbalans uit',
          'Overweegt uitzetten, afdraaien en toerenregeling, met oog voor reserve',
        ],
      },
      sayIt: 'Leg een energiemanager in 60 seconden uit wat systeemrendement is en hoe je verspilling in een pomphuis vindt.',
      terms: [
        { term: 'Systeemrendement', def: 'Hydraulisch vermogen dat het water bereikt gedeeld door de opgenomen elektriciteit: motor × frequentieregelaar × pomp.' },
        { term: 'Specifiek pompenergieverbruik', def: 'Elektriciteit per verpompte m³, in kWh per m³; volgt de prestatie van een pomp in de tijd.' },
        { term: 'Systeemonbalans', def: 'Hoeveel het geleverde hydraulisch vermogen hoger is dan wat de gebruikers nodig hebben; boven 20% wijst op verspilling (DOE).' },
        { term: 'Waaier afdraaien', def: 'Een waaier kleiner draaien om debiet, opvoerhoogte en vermogen blijvend te verlagen.' },
        { term: 'Parallelle pompen', def: 'Twee of meer pompen op één verzamelleiding; de tweede voegt minder debiet toe naarmate de wrijving groeit.' },
        { term: 'Cascaderegeling', def: 'Zo weinig mogelijk pompen laten draaien, elk dicht bij zijn BEP, en er pas meer bijzetten bij vraag.' },
      ],
    },
    // Onderwerp: Warmteoverdracht en warmtewisselaars
    {
      id: 'eng.fluids.transfer',
      gist: 'Warmte gaat door geleiding, convectie en straling; warmtestroom Q = U × A × ΔT, en het zwakste laagje bepaalt U.',
      title: 'Hoe warmte beweegt: geleiding, convectie, isolatie',
      pre: [
        {
          q: 'Warmte stroomt door de wand van een leiding van de hete stoom binnen naar de koude lucht buiten. Welke verandering laat meer warmte stromen?',
          options: ['Een dikkere laag isolatie eromheen', 'Koudere stoom in de leiding', 'Een groter temperatuurverschil', 'Stilstaande lucht rond de leiding in plaats van tocht'],
          answer: 'Een groter temperatuurverschil',
          why: 'Warmtestroom = U × oppervlak × temperatuurverschil: een groter verschil drijft meer warmte. Isolatie en stilstaande lucht remmen hem af.',
        },
      ],
      parts: [
        {
          id: 'modes',
          title: 'Drie manieren van warmtetransport',
          teach: [
            'Warmte stroomt op drie manieren van warm naar koud. Geleiding (conduction): door een vaste stof of een stilstaande laag, van molecuul naar molecuul. Convectie (convection): een stromende vloeistof of gas voert de warmte mee. Straling (radiation): hete oppervlakken stralen warmte uit, zichtbaar of niet.\n\nVoor wanden en leidingen combineren engineers ze: warmtestroom Q = U × A × ΔT. A is het oppervlak, ΔT het temperatuurverschil en U de U-waarde, in W per m² per °C: hoe makkelijk warmte erdoor gaat.',
          ],
          why: [
            'Warmte beweegt van warm naar koud, omdat snelle moleculen hun energie doorgeven aan trage. Hoe groter het verschil, hoe sterker die overdracht. Meer oppervlak laat meer moleculen meedoen, dus Q groeit met zowel A als ΔT.',
          ],
          simpler: [
            'Denk aan een kampvuur. Je gezicht voelt de stralingswarmte zonder iets aan te raken. Een metalen pook in het vuur wordt aan jouw kant ook warm, doordat de warmte door het metaal kruipt. En de hete lucht stijgt op en voert warmte naar boven.',
          ],
          model: { id: 'eng.fluids.transfer.modes', after: 0 },
          ask: ['r0', 'r4'],
        },
        {
          id: 'conduct',
          title: 'Geleiding en isolatie',
          teach: [
            'De warmtegeleidingscoëfficiënt (λ, thermal conductivity) zegt hoe goed een materiaal warmte geleidt, in W per meter per °C. Koper zo’n 400, koolstofstaal zo’n 50, rvs zo’n 16, water 0,6, minerale wol zo’n 0,04.\n\nIsolatie werkt omdat ze stilstaande lucht vasthoudt in vezels of schuim. 50 mm minerale wol houdt de warmte ongeveer zo goed tegen als een stalen wand van zo’n 60 m dik zou doen.',
          ],
          why: [
            'In metaal dragen vrije elektronen de warmte razendsnel door. In vezels of schuim zit stilstaande lucht, en gas geleidt slecht omdat de moleculen ver uit elkaar zitten. Isolatie is vooral een manier om lucht stil te houden.',
          ],
          simpler: [
            'Een donsjas houdt warm, niet door het dons zelf, maar doordat het stilstaande lucht vasthoudt tussen de pluisjes. Een metalen bankje voelt in de winter veel kouder dan een houten bankje, ook al hebben ze dezelfde temperatuur, omdat metaal de warmte van je lichaam veel sneller wegvoert.',
          ],
          ask: ['r2'],
        },
        {
          id: 'films',
          title: 'Laagjes en weerstanden',
          teach: [
            'Op elk oppervlak kleeft een dun laagje vloeistof of gas dat de warmte tegenhoudt. Stilstaande lucht buiten een leiding voert slecht af, zo’n 10 W per m² per °C inclusief straling; turbulent water binnenin voert duizenden af.\n\nEngineers tellen de weerstanden op als schakels in een ketting: 1 / U = de som van alle laag- en wandweerstanden. Het zwakste laagje bepaalt U, dus verbeter eerst die kant.',
          ],
          why: [
            'Vlak bij een wand staat de vloeistof bijna stil, dus de warmte moet daar vooral door geleiding. Die laag is dun maar geleidt slecht. De weerstanden staan achter elkaar, dus de grootste bepaalt vrijwel het geheel.',
          ],
          simpler: [
            'Een pakketje gaat door meerdere schakels en het sorteercentrum is de traagste. Maak je de bezorger sneller, dan merk je niets: de levertijd wordt bepaald door het sorteercentrum. Zo bepaalt het slechtst geleidende laagje de warmteoverdracht.',
          ],
          ask: ['r3'],
        },
        {
          id: 'bare',
          title: 'Kale leidingen en afsluiters',
          teach: [
            'Kale hete oppervlakken zijn verspilling die je kunt zien. Een tipblad (tip sheet) over stoom van het Amerikaanse DOE schat het verlies van een kale stoomleiding van 2 inch (zo’n DN50) op ongeveer 10 bar(g) op ruwweg 500 W per meter, het hele jaar door, en zegt dat isolatie zulke verliezen meestal met 90% verlaagt. Het DOE adviseert elk oppervlak boven zo’n 50 °C te isoleren.\n\nEen kale DN100-afsluiter van 150 °C verliest ruwweg 0,7 kW. Afsluiters en flenzen worden vaak gestript voor onderhoud en nooit meer ingepakt.',
          ],
          why: [
            'Een heet oppervlak geeft warmte af aan de lucht en door straling, evenredig met zijn oppervlak en temperatuurverschil, zolang het heet is. Isolatie legt stilstaande lucht om het metaal, dus het buitenoppervlak wordt veel koeler en het verlies zakt sterk.',
          ],
          simpler: [
            'Denk aan thee in een open kop of in een thermoskan. In de open kop koelt de thee vlug af, omdat de warmte vrij naar de lucht gaat. In de thermoskan houdt de isolatie de warmte lang vast. Een kale afsluiter is die open kop, dag en nacht.',
          ],
          example: {
            kind: 'worked',
            text: 'Op een rondgang door een voedingsfabriek tel je 40 m kale DN50-stoomleiding op zo’n 10 bar(g) en 6 kale afsluiters. Met zo’n 530 W per meter en zo’n 0,9 kW per afsluiter met zijn flenzen verlies je samen zo’n 27 kW.\n\nOver 8.000 uur is dat zo’n 213.000 kWh warmte. Bij een ketelrendement van 85% is dat ruwweg 250.000 kWh gas, en bij €0,045 per kWh gas zo’n €11.300 per jaar.\n\nIsolatie die 90% bespaart, is zo’n €10.100 per jaar waard. Afneembare isolatiekussens voor de afsluiters en nieuwe isolatie op de leiding verdienen zich vaak binnen een jaar of zo terug.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'insulate',
          title: 'Isolatiedikte en onderhoud',
          teach: [
            'Experts discussiëren over isolatiedikte: dikker bespaart warmte maar kost meer en neemt ruimte; gratis software zoals 3E Plus zoekt het optimum. Natte isolatie isoleert slecht, en water onder de beplating veroorzaakt corrosie onder isolatie (corrosion under insulation).\n\nIsolatie beschermt mensen ook tegen brandwonden. Scherpe vraag op een rondgang: “Welke hete afsluiters en flenzen zijn bij onderhoud opengemaakt en nooit opnieuw geïsoleerd?”',
          ],
          why: [
            'Water in isolatie neemt de plaats van stilstaande lucht in, en water geleidt warmte veel beter, dus de laag verliest zijn werking. Het blijft bovendien tegen het metaal liggen, waar het ongezien corrosie veroorzaakt onder de beplating.',
          ],
          simpler: [
            'Een natte wollen trui houdt veel minder warm dan een droge, want water neemt de plek van de lucht in de vezels in en voert warmte weg. Blijf je erin lopen, dan wordt het ook nog klam op je huid. Natte isolatie doet hetzelfde met een leiding.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Elke kale afsluiter op die stoomverdeler is een kachel die het hele jaar aanstaat. Zet er kussens op.”',
      recall: [
        {
          q: 'Een heetwatertank verliest warmte via zijn wand. Het temperatuurverschil met de hal verdubbelt, de rest blijft gelijk. Wat gebeurt er met het warmteverlies?',
          options: ['Het warmteverlies blijft gelijk, want de isolatie verandert niet', 'Het warmteverlies wordt vier keer zo groot', 'Het warmteverlies verdubbelt', 'Het warmteverlies halveert'],
          answer: 'Het warmteverlies verdubbelt',
          why: 'Q = U × A × ΔT: het warmteverlies is evenredig met het temperatuurverschil. Dubbel verschil geeft dubbel verlies; het kwadraat hoort bij de stroming in leidingen, niet bij warmte.',
        },
        {
          q: 'Een kale stoomleiding verliest zo’n 500 W per meter zolang hij heet is, en isolatie verlaagt dat verlies met ongeveer 90%. De leiding draait nu 4.000 uur per jaar in plaats van 8.000. Wat gebeurt er met de jaarlijkse warmtebesparing door isolatie?',
          options: ['Ze halveert: de besparing is het vermeden vermogen maal de bedrijfsuren', 'Ze blijft gelijk, want het verlies per meter is gelijk', 'Ze daalt met ongeveer 90%, het deel dat isolatie weghaalt', 'Ze stijgt, want een leiding die uit staat koelt en warmt vaker op'],
          answer: 'Ze halveert: de besparing is het vermeden vermogen maal de bedrijfsuren',
          why: 'Bespaarde energie = vermeden vermogen × bedrijfsuren. Half zoveel uren geeft de helft van de besparing, wat het verlies per meter ook is.',
        },
        {
          q: 'Een hete leiding verliest warmte. Je mag er één laag van 5 cm omheen doen. Vier collega’s noemen een materiaal. Welk houdt de warmte het best binnen?',
          options: ['“Staal: dat is zo dicht dat er weinig warmte door komt”', '“Rvs: dat voelt koud aan, dus het houdt warmte tegen”', '“Water: dat neemt veel warmte op en houdt die vast”', '“Minerale wol: daar zit lucht in die niet kan bewegen”'],
          answer: '“Minerale wol: daar zit lucht in die niet kan bewegen”',
          why: 'Stilstaande lucht geeft warmte heel slecht door. Staal en rvs geven warmte juist goed door: rvs voelt koud, omdat het de warmte uit je hand trekt. Water zit ertussenin, maar laat nog veel meer warmte door dan wol. Daarom pak je een hete leiding in met wol.',
        },
        {
          q: 'Door buizen stroomt een dikke, trage saus. Heet water om de buizen warmt haar op, maar dat gaat te langzaam. Waar kun je de warmte het best sneller laten doorstromen?',
          options: ['Bij het hete water, door er meer water langs te laten stromen', 'In de buiswand, door over te stappen op buizen van koper', 'Bij de saus, waar een stilstaand laagje de warmte tegenhoudt', 'Nergens: het materiaal van de wand bepaalt hoe snel het gaat'],
          answer: 'Bij de saus, waar een stilstaand laagje de warmte tegenhoudt',
          why: 'De warmte moet door drie lagen: water, metaal en saus. De langzaamste bepaalt het tempo. Water en metaal laten warmte makkelijk door; het trage laagje saus tegen de wand niet. Beter mengen aan die kant helpt dus het meest. Hoe goed alle lagen samen warmte doorlaten, heet de U-waarde.',
        },
        {
          q: 'Je praat met een installateur over warmteverlies. Welk voorbeeld of welke uitleg hoort bij elk woord?',
          kind: 'match',
          pairs: [
            ['Geleiding', 'Een stalen lepel in hete soep wordt ook bovenaan heet'],
            ['Convectie', 'Een ventilator blaast warme lucht de kamer in'],
            ['Straling', 'De zon verwarmt je gezicht op een koude winterdag'],
            ['U-waarde', 'Hoe makkelijk warmte door een wand gaat, in W per m² per °C'],
          ],
          why: 'In de lepel gaat de warmte van deeltje naar deeltje omhoog: geleiding. De ventilator laat lucht stromen, en die neemt de warmte mee: convectie. De zon raakt je niet aan en de lucht is koud, dus dat is straling. De U-waarde is geen vierde manier waarop warmte zich verplaatst, maar het totaal voor een wand.',
        },
        {
          q: 'Na een reparatie ligt een afsluiter van 150 °C er kaal bij. De monteur vindt opnieuw inpakken niet nodig. Welke antwoorden aan hem kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['“Boven zo’n 50 °C is isoleren het advies van het Amerikaanse energieministerie”', '“Poets hem maar op: glanzend metaal kaatst de warmte terug, dat is genoeg”', '“Pak hem droog in: natte isolatie werkt slecht en het metaal gaat roesten”', '“Doe het voor de energie; tegen brandwonden helpt isolatie niet”', '“Zonder afspraak blijft zo’n afsluiter vaak jaren kaal”'],
          answers: ['“Boven zo’n 50 °C is isoleren het advies van het Amerikaanse energieministerie”', '“Pak hem droog in: natte isolatie werkt slecht en het metaal gaat roesten”', '“Zonder afspraak blijft zo’n afsluiter vaak jaren kaal”'],
          why: 'Isolatie werkt als een dikke trui: ze houdt lucht vast die niet kan bewegen. Wordt ze nat, dan zit er water op die plek. Een kale afsluiter blijft warmte verliezen aan de lucht eromheen, ook als hij glanst. En hij is gevaarlijk: bij 150 °C verbrand je je hand meteen.',
        },
      ],
      practice: [
        {
          q: 'In een fabriek zie je hete stoomleidingen zonder isolatie. Je wilt de baas laten zien wat inpakken per jaar oplevert. In welke volgorde werk je?',
          kind: 'order',
          items: ['De meters kale leiding en de kale afsluiters tellen', 'Met een vuistregel per meter schatten hoeveel vermogen er weglekt', 'Dat vermogen keer de bedrijfsuren doen: de warmte per jaar', 'Die warmte omrekenen naar gas en euro’s'],
          why: 'Het verlies geldt per meter en per afsluiter, dus je telt eerst. Dan weet je wat er op dit moment weglekt. Pas met de bedrijfsuren erbij is dat een hoeveelheid per jaar, en daar hoort een bedrag bij. Een ruwe schatting is genoeg om te zien of inpakken de moeite waard is.',
        },
      ],
      situation: {
        scene: 'Je zit bij een chemische fabriek op een Gemba-walk, een rondgang om het werk te zien waar het gebeurt. In het ketelhuis en langs de stoomverdeler zie je kale afsluiters, flenzen zonder kap en een stuk leiding waar de beplating gedeukt en nat is.',
        ask: 'Wat vraag je, en wat stel je voor?',
        model: 'Hoeveel kaal oppervlak is er, op welke temperatuur, en hoeveel uur per jaar is het heet? Wie isoleert opnieuw na onderhoud, en hoort dat bij het afsluiten van de werkorder? Waarom is die beplating nat: een lekkende afsluiter of regen? Met ruwe getallen per meter en per afsluiter zetten we er een jaarverlies op en plannen we afneembare kussens, plus een controle op corrosie onder het natte stuk.',
        rubric: [
          'Vraagt naar het kale oppervlak, de temperatuur en de uren dat het heet is',
          'Koppelt ontbrekende isolatie aan hoe onderhoud zijn werk afsluit',
          'Noemt de natte isolatie als verlies en als corrosierisico',
        ],
      },
      sayIt: 'Leg een onderhoudsmanager in 60 seconden uit waarom kale afsluiters en flenzen geld kosten en wat U betekent.',
      terms: [
        { term: 'Geleiding', def: 'Warmte die door een vaste stof of stilstaande laag gaat, van molecuul naar molecuul.' },
        { term: 'Convectie', def: 'Warmte die wordt meegevoerd door een stromende vloeistof of gas.' },
        { term: 'U-waarde', def: 'Hoe makkelijk warmte door een wand en de laagjes erop gaat, in W per m² per °C; Q = U × A × ΔT.' },
        { term: 'Warmtegeleidingscoëfficiënt', def: 'Hoe goed een materiaal warmte geleidt, in W per m per °C; koper zo’n 400, minerale wol zo’n 0,04.' },
        { term: 'Isolatie', def: 'Een laag die stilstaande lucht vasthoudt om de warmtestroom te remmen; verlaagt het verlies van een kale leiding meestal met zo’n 90%.' },
      ],
    },
    {
      id: 'eng.fluids.heat',
      gist: 'De warmtelast Q = m × cp × ΔT volgt uit elke stroom; tegenstroom draagt de meeste warmte over per oppervlak.',
      title: 'Warmtewisselaars',
      pre: [
        {
          q: 'In een warmtewisselaar stromen heet en koud water langs elkaar, in tegengestelde richting, met een metalen wand ertussen. Het hete water koelt af van 80 naar 40 graden. Kan het koude water er met 60 graden uitkomen?',
          options: ['Nee, want het koude water blijft onder de 40 graden', 'Nee, want dan moeten ze dezelfde kant op stromen', 'Ja, want de metalen wand maakt zelf ook warmte', 'Ja, want het gaat eruit waar het hete water binnenkomt'],
          answer: 'Ja, want het gaat eruit waar het hete water binnenkomt',
          why: 'Op de laatste meters stroomt het koude water langs water van bijna 80 graden, dus daar kan het nog flink opwarmen. Stromen ze dezelfde kant op, dan lopen ze samen naar één temperatuur toe en blijft het koude water onder de 40 graden. Daarom kiezen fabrieken meestal voor tegenstroom.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Platen- en pijpenbundelwisselaars',
          teach: [
            'Een warmtewisselaar brengt warmte van een warme stroom naar een koude via een wand, zonder dat ze mengen.\n\nEen platenwarmtewisselaar is een pakket dunne, geprofileerde platen met rubberen pakkingen: compact, efficiënt, makkelijk open te maken en te reinigen; veel in voeding en installatietechniek, maar beperkt in druk en gevoelig voor deeltjes. Een pijpenbundelwarmtewisselaar heeft een bundel buizen in een grote mantel: hij kan hoge druk, hoge temperatuur en vuile stromen aan; veel in chemie en raffinaderijen.',
          ],
          why: [
            'Een wand laat warmte door maar geen vloeistof. Veel dunne platen geven per volume veel wand en turbulentie, maar de pakkingen houden alleen lage druk. Een buizenbundel in een mantel is stevig en kan druk en vuil aan.',
          ],
          simpler: [
            'Denk aan een boekje. Elke pagina is een wand waar warmte doorheen gaat, en je kunt het makkelijk openslaan om schoon te maken, maar het houdt geen hoge druk tegen. Een buizenbundel is een stevige pijpenkoker: minder contact per volume, maar stevig genoeg voor hoge druk en vuil.',
          ],
          ask: ['r4'],
        },
        {
          id: 'duty',
          title: 'De warmtelast',
          teach: [
            'De warmtelast is de warmte die per seconde wordt overgedragen, in kW. Die volgt uit elk van beide stromen: Q = m × cp × ΔT (massadebiet × soortelijke warmte × temperatuurverschil). In stationaire toestand geeft de warme kant af wat de koude kant opneemt, min kleine verliezen.\n\nWat een wisselaar kán overdragen is Q = U × A × ΔT gemiddeld: U is hoe goed warmte door de wand en de vloeistoflaagjes erop gaat, A het oppervlak, en ΔT gemiddeld het gemiddelde temperatuurverschil tussen de stromen.',
          ],
          why: [
            'Wat de ene stroom aan warmte kwijtraakt, neemt de andere op, want warmte verdwijnt niet. Per kilo vloeistof hoort bij een temperatuurverandering altijd dezelfde hoeveelheid warmte, dus massa, soortelijke warmte en temperatuurverschil bepalen samen de warmtelast.',
          ],
          simpler: [
            'Denk aan het vullen van een badkuip. Elke liter heet water die je erin laat, geeft warmte af aan het koudere water in het bad. De warmte die het hete water kwijtraakt, is precies wat het badwater erbij krijgt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een productkoeler: 5.000 kg per uur, cp 3,8 kJ per kg per °C, gekoeld van 70 naar 30 °C. De warmtelast is zo’n 211 kW. Het koelwater komt binnen op 15 °C en mag eruit op 25 °C: daarvoor is zo’n 18 m³ per uur nodig.\n\nIn de zomer komt het water binnen op 20 °C. Om op 25 °C eruit te blijven mag het maar 5 °C opwarmen, dus is er twee keer zoveel water nodig, zo’n 36 m³ per uur, en door het kleinere temperatuurverschil is het oppervlak misschien helemaal niet genoeg. Daarom hebben koelers het in juli moeilijk.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'flow',
          title: 'Tegenstroom en meestroom',
          teach: [
            'Bij tegenstroom, met de stromen in tegengestelde richting, houd je over de hele lengte een temperatuurverschil. Dat geeft de meeste warmteoverdracht per oppervlak, en de koude stroom kan er warmer uitkomen dan de warme stroom eruit komt.\n\nBij meestroom (parallel flow), beide stromen dezelfde kant op, kan de koude uitlaat nooit boven de warme uitlaat komen.',
          ],
          why: [
            'Bij tegenstroom ontmoet het koudste product het koelste deel van de warme stroom, het warmste product het heetste. Zo blijft overal een drijvend verschil. Bij meestroom naderen de temperaturen elkaar en sterft het verschil weg.',
          ],
          simpler: [
            'Denk aan de poten van een eend in koud water. Het bloed op weg naar de voet geeft warmte af aan het bloed dat terugkomt, want ze stromen in tegengestelde richting langs elkaar. Zo wordt de voet koud, maar blijft de warmte in het lichaam.',
          ],
          model: { id: 'eng.fluids.heat.flow', after: 0 },
          ask: ['r2'],
        },
        {
          id: 'approach',
          title: 'De nadering en waarom het stokt',
          teach: [
            'De naderingstemperatuur (approach) is het kleinste temperatuurverschil tussen de twee stromen. Een krappe nadering van 2 tot 5 °C wint veel warmte terug maar vraagt veel oppervlak.\n\nHaalt een wisselaar zijn temperatuur niet meer, vraag dan wat er veranderd is: hoger debiet, vervuiling (fouling) op de wand (aanslag die U verlaagt), een warmer koelmedium, of lucht of condensaat (gecondenseerde stoom) dat een deel van het oppervlak blokkeert.',
          ],
          why: [
            'Warmte stroomt alleen bij verschil, en een kleiner verschil gaat langzamer. Wil je de stromen dicht bij elkaar brengen, dan heb je veel wand nodig voor de laatste graden. Vervuiling of warmer koelmedium eet dat verschil op.',
          ],
          simpler: [
            'Denk aan bakken water die met een buisje zijn verbonden. Staat het water in de ene bak veel hoger, dan stroomt het snel over. Zijn de peilen bijna gelijk, dan loopt het steeds trager. Voor het allerlaatste stukje heb je een veel wijder buisje nodig.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'clean',
          title: 'Reinigen en een lekveilige kant',
          teach: [
            'Experts discussiëren over reinigen: op een vast schema, of zodra U een afgesproken stuk is gezakt? Te vroeg kost productietijd, te laat kost energie.\n\nKlassieke valkuil in de voeding: een gaatje in een plaat laat rauw product in gepasteuriseerd product lekken. Daarom houd je de gepasteuriseerde kant op hogere druk: een lek stroomt dan de veilige kant op. Scherpe vraag: “Wat is U nu, vergeleken met U vlak na reinigen?”',
          ],
          why: [
            'Een laagje aanslag werkt als isolatie in de wand, dus zolang het groeit, zakt U. Een lek loopt van hoge naar lage druk; houd je de veilige kant op hogere druk, dan lekt schoon product naar het ruwe, niet andersom.',
          ],
          simpler: [
            'Denk aan tandplak. Elke dag groeit er een laagje bij en je voelt het niet. Poets je nooit, dan krijg je gaatjes; poets je alsmaar, dan is het zonde van je tijd. Een wisselaar reinigen is zoeken naar het goede ritme.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Zelfde debieten, zelfde ingangstemperaturen, vier graden warmer eruit dan vorige maand. Dat is hoogstwaarschijnlijk vervuiling. Plan een reiniging in.”',
      recall: [
        {
          q: 'In een koeler geven platen warmte door van product naar koelwater. Een kwart van de platen is afgesloten voor reparatie. De stromen en de temperaturen waarmee ze binnenkomen zijn gelijk. Wat is er als eerste kleiner geworden?',
          options: ['Hoe goed een plaat warmte doorlaat, want er zijn minder platen over', 'Het temperatuurverschil bij de ingang, want warm en koud komen minder samen', 'Het oppervlak dat warmte doorgeeft, want de afgesloten platen doen niet mee', 'De stroom koelwater, want een kwart van de platen is afgesloten'],
          answer: 'Het oppervlak dat warmte doorgeeft, want de afgesloten platen doen niet mee',
          hint: 'Vraag je af welke van de drie de hardware beschrijft en welke de stromen.',
          why: 'De hoeveelheid warmte hangt af van drie dingen: hoe goed een plaat doorlaat (U), hoeveel oppervlak er is en het temperatuurverschil. De platen die overblijven zijn niet slechter geworden, maar het zijn er minder. Daardoor komt het product warmer uit de koeler.',
        },
        {
          q: 'Een koeler moet een vaste warmtelast afvoeren. Het koelwater mag nu 15 °C opwarmen in plaats van 5 °C. Wat gebeurt er met het benodigde waterdebiet?',
          options: ['Het waterdebiet wordt ongeveer drie keer zo groot', 'Het waterdebiet zakt tot ongeveer een derde', 'Het waterdebiet zakt tot ongeveer de helft', 'Het waterdebiet blijft gelijk, want de warmtelast is gelijk'],
          answer: 'Het waterdebiet zakt tot ongeveer een derde',
          why: 'De warmtelast is massadebiet × soortelijke warmte × temperatuurstijging. Bij dezelfde warmtelast en een drie keer zo grote stijging is een derde van het water genoeg.',
        },
        {
          q: 'Een koeler koelt melk met koud water, dat tegen de melk in stroomt. Na onderhoud zijn de waterslangen verwisseld: het water stroomt nu met de melk mee. Verder is alles gelijk. Wat merk je?',
          options: ['De melk komt er even koud uit, want de wand is even groot gebleven', 'De melk komt er warmer uit, want aan het eind is er weinig temperatuurverschil meer', 'De melk komt er kouder uit, want het koudste water raakt nu de heetste melk', 'De melk komt er even koud uit, want er stroomt evenveel water langs'],
          answer: 'De melk komt er warmer uit, want aan het eind is er weinig temperatuurverschil meer',
          why: 'Warmte gaat over zolang er verschil is. Stromen melk en water dezelfde kant op, dan is het verschil eerst groot en daarna bijna weg: het laatste stuk wand doet weinig. Stroomt het water tegen de melk in, dan komt de melk aan het eind juist het koudste water tegen. Zet de slangen dus terug.',
        },
        {
          q: 'Een platenkoeler koelt product met water. De stromen en de temperaturen waarmee ze binnenkomen zijn gelijk aan vorige maand. Toch komt het product er nu 4 °C warmer uit. Wat is de meest waarschijnlijke oorzaak?',
          options: ['Vuil op de platen houdt de warmte tegen', 'Er stroomt meer product door dan vorige maand', 'Het koelwater komt kouder binnen dan eerst', 'Er is een grotere koeler voor in de plaats gekomen'],
          answer: 'Vuil op de platen houdt de warmte tegen',
          why: 'Alles wat erin gaat is gelijk, dus de koeler zelf geeft minder warmte door. Aanslag op de platen werkt als een dekentje; engineers zeggen dat de U-waarde zakt. Kouder water of een grotere koeler zou het product juist kouder maken.',
        },
        {
          q: 'Een fabriek kiest een apparaat dat warmte van de ene vloeistof aan de andere geeft. Het kan een pakket dunne platen zijn, of een bundel buizen in een dikke mantel. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het pakket platen is klein en makkelijk open te maken om te reinigen', 'Het pakket platen kan de hoogste druk aan', 'De bundel buizen kan hoge druk en vuile vloeistof aan', 'Tussen de platen blijven vaste deeltjes makkelijk steken', 'De bundel buizen neemt de minste ruimte in'],
          answers: ['Het pakket platen is klein en makkelijk open te maken om te reinigen', 'De bundel buizen kan hoge druk en vuile vloeistof aan', 'Tussen de platen blijven vaste deeltjes makkelijk steken'],
          why: 'Een pakket platen haal je zo uit elkaar, maar het rubber ertussen kan niet tegen hoge druk en de spleten zijn smal. Buizen in een mantel zijn groter en sterker, en vuil loopt er makkelijker doorheen.',
        },
        {
          q: 'Een warmtewisselaar warmt melk op met heet water. De melk haalt elke week een graad minder. Aan de stroming en de temperatuur van het water is niets veranderd. Wat wil je als eerste weten?',
          options: ['Hoeveel een grotere warmtewisselaar zou kosten', 'Hoeveel platen er volgens de tekening in zitten', 'Of het hete water misschien nog heter kan', 'Hoe hij presteerde toen hij net schoon was'],
          answer: 'Hoe hij presteerde toen hij net schoon was',
          why: 'Presteert hij vlak na reinigen goed en daarna steeds minder, dan zit er waarschijnlijk vuil op de wand. Reinigen is dan genoeg. Heter water verbergt het probleem even, en melk brandt er eerder door aan. Engineers drukken uit hoe goed hij warmte doorgeeft in de U-waarde, en volgen die in de tijd.',
        },
      ],
      practice: [
        {
          q: 'Een engineer legt uit hoe het gaat met een wisselaar die water opwarmt met stoom. Hij gebruikt vier vaktermen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Warmtelast', 'De warmte die per seconde wordt overgedragen, in kW'],
            ['Naderingstemperatuur', 'Het kleinste temperatuurverschil tussen de twee stromen'],
            ['Vervuiling', 'Aanslag op de wand die de warmte tegenhoudt'],
            ['Condensaat', 'Gecondenseerde stoom'],
          ],
          why: 'De warmtelast is het werk, de nadering laat zien hoe ver de wisselaar komt. Wordt die kleinste afstand tussen warm en koud groter terwijl er verder niets verandert, dan kijk je naar aanslag. In een stoomverwarmer kan ook condensaat dat niet wegloopt een deel van het oppervlak blokkeren.',
        },
      ],
      situation: {
        scene: 'Je zit bij een brouwerij. In de zomer krijgt de wortkoeler het wort, de zoete vloeistof waar bier van wordt, niet naar 12 °C, en de brouwmeester wil een grotere koelmachine (chiller), die het koude water maakt.',
        ask: 'Wat vraag je?',
        model: 'Wat zijn de temperaturen in en uit aan beide kanten in de zomer, vergeleken met de winter? Komt het koelmedium warmer binnen, dan krimpt het temperatuurverschil en draagt dezelfde wisselaar minder over. Wanneer is hij voor het laatst gereinigd, en zakt U in de loop van de tijd? Zit het probleem in de capaciteit van de koelmachine, het oppervlak van de wisselaar of het debiet van het koelmedium? Elk vraagt een andere oplossing.',
        rubric: [
          'Vraagt naar in- en uitgaande temperaturen aan beide kanten, zomer tegen winter',
          'Checkt vervuiling en het verloop van de prestatie',
          'Maakt onderscheid tussen koelcapaciteit, wisselaaroppervlak en debiet',
        ],
      },
      sayIt: 'Leg een nieuwe procesoperator in 60 seconden uit waardoor een warmtewisselaar beter of slechter werkt.',
      terms: [
        { term: 'Platenwarmtewisselaar', def: 'Compacte wisselaar van gestapelde, geprofileerde platen; makkelijk te reinigen, beperkt in druk.' },
        { term: 'Pijpenbundelwarmtewisselaar', def: 'Wisselaar met een buizenbundel in een mantel; robuust bij hoge druk en vuile stromen.' },
        { term: 'Warmtelast', def: 'De warmte die een wisselaar per seconde overdraagt, in kW: massadebiet × soortelijke warmte × temperatuurverschil.' },
        { term: 'Tegenstroom', def: 'Stromen in tegengestelde richting; de effectiefste opstelling.' },
        { term: 'Naderingstemperatuur', def: 'Het kleinste temperatuurverschil tussen de warme en de koude stroom in een wisselaar.' },
        { term: 'Vervuiling', def: 'Afzetting op het warmteoverdragend oppervlak, waardoor U en dus de overgedragen warmte daalt.' },
      ],
    },
    {
      id: 'eng.fluids.lmtd',
      gist: 'Q = U × A × LMTD, het gemiddelde temperatuurverschil: vervuiling verlaagt U en een krappe nadering verkleint de LMTD, dus het oppervlak moet groeien.',
      title: 'LMTD, U en waarom wisselaars tekortschieten',
      pre: [
        {
          q: 'In een warmtewisselaar is het verschil tussen warm en koud aan het ene eind 40 °C, aan het andere 10 °C. Engineers nemen dan niet gewoon het midden, 25 °C. Waarom niet?',
          options: ['Omdat het midden te laag is zodra het water gaat wervelen', 'Omdat oude stoomtabellen nu eenmaal een andere rekenwijze gebruiken', 'Omdat het verschil eerst snel zakt en daarna steeds langzamer', 'Omdat het midden niet laat zien welke vloeistof waar stroomt'],
          answer: 'Omdat het verschil eerst snel zakt en daarna steeds langzamer',
          why: 'Waar het verschil groot is, gaat er veel warmte over en krimpt het dus snel. Daarna blijft het over een lang stuk klein. Het echte gemiddelde ligt daarom lager dan het midden. Daarvoor bestaat een eigen formule: het logaritmisch gemiddelde temperatuurverschil, kortweg LMTD.',
        },
      ],
      parts: [
        {
          id: 'lmtd',
          title: 'Het logaritmisch gemiddelde',
          teach: [
            'De rekenformule is Q = U × A × LMTD. De LMTD, het logaritmisch gemiddeld temperatuurverschil, is het echte gemiddelde verschil: (ΔT1 − ΔT2) / ln(ΔT1 / ΔT2), met ΔT1 en ΔT2 de verschillen aan de twee uiteinden.\n\nBij tegenstroom koppelt het ene eind warm-in aan koud-uit, het andere warm-uit aan koud-in. Verschillen van 30 en 10 °C geven een LMTD van zo’n 18,2 °C, niet het gewone gemiddelde van 20.',
          ],
          why: [
            'Het verschil tussen de stromen verandert langs de wisselaar niet lineair: waar het groot is, loopt het snel terug, waar het klein is, langzamer. Een gewoon gemiddelde telt het grote verschil te zwaar mee; het logaritmische gemiddelde corrigeert dat.',
          ],
          simpler: [
            'Een hete pan op het aanrecht koelt in het begin snel af, en naarmate de pan lauwer wordt steeds trager. De temperatuur zakt dus niet in een rechte lijn, en een gewoon gemiddelde tussen begin en eind klopt niet. Zo loopt ook het temperatuurverschil in een wisselaar terug.',
          ],
          ask: ['r0'],
        },
        {
          id: 'uvalues',
          title: 'U-waarden en de nadering',
          teach: [
            'Typische U-waarden, als grove ordegrootte: een platenwisselaar water-water zo’n 3.000 tot 7.000 W per m² per °C; pijpenbundel water-water zo’n 800 tot 1.500; alles met een gaskant veel lager.\n\nEen krappe naderingstemperatuur verkleint de LMTD, dus het oppervlak moet groeien. Dragen beide stromen ongeveer evenveel warmte per graad, dan verdubbelt een halvering van de nadering ruwweg het oppervlak. Dat is de afweging energie tegen oppervlak achter ΔTmin bij pinch-analyse (Procestechniek: de basis).',
          ],
          why: [
            'Een krappe nadering betekent een klein drijvend verschil, en Q = U × A × LMTD moet dezelfde warmte halen met minder LMTD. Meer oppervlak is dan de enige weg. Een gaskant geleidt slecht, dus daar blijft U laag.',
          ],
          simpler: [
            'Denk aan zonnepanelen. Een zonnige dag geeft veel stroom per paneel, een grijze dag veel minder. Wil je op een grijze dag evenveel stroom halen, dan heb je veel meer panelen nodig. Een krappe nadering is die grijze dag.',
          ],
          ask: ['r3', 'r1'],
        },
        {
          id: 'fouling',
          title: 'Vervuilingsweerstand en marge',
          teach: [
            'Vervuiling (fouling) voegt een weerstand toe, de vervuilingsweerstand (fouling resistance): 1 / U vuil = 1 / U schoon + vervuilingsweerstand, in m² °C per W. Ontwerpers geven extra oppervlak als vervuilingsmarge (fouling margin), vaak 10 tot 25%, uit tabellen zoals die van TEMA, de Amerikaanse vereniging van pijpenbundelbouwers.\n\nVervuiling gaat sneller bij lage snelheid en hoge wandtemperatuur; melkeiwit bijvoorbeeld brandt aan op hete platen.',
          ],
          why: [
            'Aanslag is een extra laagje in de reeks weerstanden, en laagjes tellen op. Bij lage snelheid spoelt de stroming de deeltjes niet weg, en bij hoge wandtemperatuur bakken stoffen zoals eiwit aan de wand vast.',
          ],
          simpler: [
            'Een waterkoker in een streek met hard water krijgt een korst op het verwarmingselement. De warmte komt moeilijk in het water en het koken duurt steeds langer. Zo werkt aanslag in een wisselaar: een dun laagje houdt de warmte tegen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rating',
          title: 'Een controleberekening uit eigen data',
          teach: [
            'Een controleberekening (rating) gaat na wat een bestaande wisselaar levert: U = Q / (A × LMTD), uitgerekend uit de eigen debieten en temperaturen van de fabriek. Zet die dagelijks in een trend en je ziet de vervuiling groeien en het effect van elke reiniging.\n\nWaarom koelers het in de zomer moeilijk hebben: warmer koelwater verkleint de LMTD, en verder verandert er niks. Minder debiet aan één kant verlaagt ook de warmteoverdracht van dat laagje, dus U zakt mee.',
          ],
          why: [
            'Je kent warmtelast, oppervlak en gemiddeld verschil uit meetwaarden, dus U is wat er overblijft in de vergelijking. Daalt U in de tijd bij dezelfde vloeistoffen, dan zit er een extra weerstand in de wand: aanslag.',
          ],
          simpler: [
            'Denk aan je gasmeter. Uit de meterstanden en het weer kun je uitrekenen hoeveel gas je huis per graad kou nodig heeft. Wordt dat getal door de jaren hoger, dan lekt je huis warmte, bijvoorbeeld door kieren of natte isolatie.',
          ],
          example: {
            kind: 'faded',
            text: 'De platenkoeler van een zuivelfabriek koelt 5 kg per seconde product (cp 3,9 kJ per kg per °C) van 60 naar 20 °C, in tegenstroom met koelwater van 12 naar 32 °C. De warmtelast is 780 kW en het oppervlak 12 m². Vlak na reinigen was U 5.000 W per m² per °C. De eindverschillen zijn 28 en 8 °C: een LMTD van zo’n 16 °C. Uit de huidige data volgt een U van zo’n 4.070 W per m² per °C.',
            ask: 'Wat zegt dit over de koeler, en wat doe je?',
            reveal: 'U zit zo’n 19% onder de schone 5.000: een vervuilingsweerstand van zo’n 0,000046 m² °C per W verklaart dat. Zet U in een trend: zakt hij verder, plan de reiniging dan rond de productie, niet pas als het product buiten spec gaat.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'traps',
          title: 'Valkuilen in de data',
          teach: [
            'Experts kennen de valkuilen. Temperatuursensoren zitten vaak 0,5 °C ernaast; bij een nadering van 2 °C laat dat alleen al de berekende U een kwart schommelen. Meergangs- en kruisstroomwisselaars hebben een correctiefactor onder 1 op de LMTD nodig.\n\nAls de uitlaattemperaturen onbekend zijn, gebruiken engineers de effectiviteitsmethode (effectiveness method). Scherpe vraag: “Laat me U over de afgelopen zes maanden zien, uit onze eigen temperaturen.”',
          ],
          why: [
            'U komt uit een deling door een klein temperatuurverschil, en een kleine fout in een kleine noemer wordt een grote fout in het antwoord. Bij kruisstroom lopen de stromen niet zuiver tegen elkaar, dus een correctiefactor schaalt de LMTD terug.',
          ],
          simpler: [
            'Denk aan het wegen van een kat door jezelf mét en zónder kat op de weegschaal te wegen. Wijkt de weegschaal maar een beetje af, dan klopt het gewicht van de kat opeens niet meer, omdat je grote getallen van elkaar aftrekt. Een krappe nadering werkt hetzelfde.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “U is een vijfde gezakt sinds de laatste reiniging, en het is hetzelfde platenpakket. Koop geen koelmachine, plan een CIP.”',
      recall: [
        {
          q: 'In een warmtewisselaar is het verschil tussen warm en koud aan het begin 40 °C en aan het eind 10 °C. Het zakt eerst snel en blijft daarna lang klein. Hoe groot is het verschil gemiddeld over de hele lengte?',
          options: ['Meer dan 25 °C, want het grote verschil telt het zwaarst mee', 'Minder dan 25 °C, want over het langste stuk is het verschil klein', 'Gelijk aan 25 °C, want dat ligt midden tussen 40 en 10 °C', 'Gelijk aan 10 °C, want het kleinste verschil bepaalt de warmte'],
          answer: 'Minder dan 25 °C, want over het langste stuk is het verschil klein',
          why: 'Het echte gemiddelde is hier zo’n 21,6 °C. Reken je met 25 °C, dan denk je dat er meer warmte overgaat dan in het echt en koop je een te kleine wisselaar. Engineers noemen dit gemiddelde de LMTD. Zijn de verschillen aan beide kanten gelijk, dan klopt het gewone gemiddelde wel.',
        },
        {
          q: 'Een koeler moet steeds dezelfde hoeveelheid warmte afvoeren. In welke gevallen heeft hij daar méér plaatoppervlak voor nodig? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het koelwater komt kouder binnen dan eerst', 'De platen worden vaker gereinigd en blijven schoner', 'Er zit aanslag op de platen, die warmte tegenhoudt', 'De ontwerper rekent geen reserve voor vuil meer mee', 'Het product moet bijna net zo koud worden als het koelwater'],
          answers: ['Er zit aanslag op de platen, die warmte tegenhoudt', 'Het product moet bijna net zo koud worden als het koelwater'],
          why: 'Oppervlak maakt goed wat er elders ontbreekt. Aanslag laat per m² minder warmte door. En als product en water bijna even koud zijn, drijft er weinig verschil de warmte over. Kouder water en schone platen werken juist mee. Zonder reserve wordt de koeler kleiner, maar bij vervuiling schiet hij dan snel tekort.',
        },
        {
          q: 'De U van een warmtewisselaar zegt hoe goed hij warmte doorgeeft. Uit fabrieksdata zie je U in drie maanden van 4.000 naar 3.000 zakken, bij dezelfde debieten. Wat is de beste reactie?',
          options: ['Vervang de sensoren, want U is een vaste waarde van de wisselaar', 'Verhoog het productdebiet om de platen schoon te spoelen', 'Bestel meteen een grotere wisselaar', 'Zie het als vervuiling en plan de reiniging op de trend'],
          answer: 'Zie het als vervuiling en plan de reiniging op de trend',
          why: 'Een gestage daling van U bij gelijke debieten is het kenmerk van vervuiling; met de trend reinig je voordat het de productie raakt.',
        },
        {
          q: 'Koelwater van 10 °C koelt product. De ene koeler moet het product tot 18 °C brengen, een andere tot 12 °C, dus bijna zo koud als het water. Waarom heeft de tweede veel meer oppervlak nodig?',
          options: ['Op het laatste stuk is het verschil klein, dus gaat de warmte traag over', 'Voor zulke lage temperaturen zijn dikke platen van roestvast staal nodig', 'Het koelwater moet dan vier keer zo snel langs de platen stromen', 'De platen laten minder warmte door naarmate het product kouder wordt'],
          answer: 'Op het laatste stuk is het verschil klein, dus gaat de warmte traag over',
          why: 'Warmte gaat sneller over als het verschil groter is. Bij 18 °C is er aan het eind nog 8 °C verschil, bij 12 °C maar 2 °C. Die laatste graden kosten dus het meeste oppervlak. Dat kleinste verschil heet de nadering. Vraag daarom altijd of die laatste graden echt nodig zijn.',
        },
        {
          q: 'In een offerte voor een warmtewisselaar staan vier vaktermen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['U', 'Hoe makkelijk warmte door de wand gaat'],
            ['LMTD', 'Het gemiddelde verschil tussen de warme en de koude stroom'],
            ['Vervuilingsweerstand', 'Hoeveel aanslag op de wand de warmte extra tegenhoudt'],
            ['TEMA', 'Een Amerikaanse vereniging met tabellen voor ontwerpers'],
          ],
          why: 'Met U en LMTD bepaalt de leverancier hoeveel oppervlak een schone wisselaar nodig heeft. Daarna telt hij reserve op voor vuil: dat is de vervuilingsweerstand, vaak uit de tabellen van TEMA. Vraag dus welke waarde hij nam: te weinig reserve en je moet vaker reinigen, te veel en je koopt te groot.',
        },
        {
          q: 'Elke dag berekent een team uit vier temperatuurmeters hoe goed een koeler werkt. Product en koelwater verschillen aan het eind maar 2 °C. De uitkomst springt van dag tot dag op en neer. Wat is de beste verklaring?',
          options: ['De platen zijn de ene dag veel vuiler dan de andere dag', 'De formule klopt niet voor koelers met zo’n klein verschil', 'Een meter die 0,5 °C afwijkt, telt zwaar bij zo’n klein verschil', 'De koeler werkt van nature de ene dag beter dan de andere'],
          answer: 'Een meter die 0,5 °C afwijkt, telt zwaar bij zo’n klein verschil',
          why: 'Een halve graad op 2 °C verschil is al een kwart; op 20 °C zou je het niet merken. Vuil groeit langzaam aan, over weken, en springt niet heen en weer. IJk dus eerst de meters en kijk naar de lijn over weken voordat je iemand laat reinigen.',
        },
      ],
      practice: [
        {
          q: 'Je wilt weten of een warmtewisselaar in de loop van de tijd slechter gaat werken. Zet de stappen in volgorde.',
          kind: 'order',
          items: ['De stromen en temperaturen aan beide kanten meten', 'Uit die metingen uitrekenen hoeveel warmte er wordt overgedragen', 'Bij die warmte het gemiddelde temperatuurverschil bepalen, uit dezelfde metingen', 'De warmte delen door het oppervlak en dat verschil, en de uitkomst elke week bijhouden'],
          why: 'Zonder metingen heb je niets om mee te rekenen. Voor de laatste deling heb je zowel de warmte als het gemiddelde verschil nodig, dus die komen eerst. De uitkomst is de U-waarde: warmte per m² per graad verschil. Zakt die week na week, dan is de wisselaar aan het vervuilen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsfabriek. De koelsectie van de pasteur haalt in de zomer elke middag zijn uitlaattemperatuur niet. De engineeringmanager wil voor €40.000 platen bijplaatsen.',
        ask: 'Wat vraag je voordat de platen besteld worden?',
        model: 'Kunnen we U uitrekenen uit de eigen data van de fabriek, ochtend tegen middag, en sinds de laatste reiniging? Is het U die zakt, wat op vervuiling wijst, of alleen de LMTD, omdat het ijswater ’s middags warmer binnenkomt? Hoe nauwkeurig zijn de temperatuursensoren? Als de koelmachine zijn aanvoertemperatuur niet houdt, lossen meer platen het niet op.',
        rubric: [
          'Vraagt om U uit fabrieksdata in de tijd uit te rekenen',
          'Maakt onderscheid tussen een dalende U en een krimpende LMTD',
          'Checkt sensornauwkeurigheid en de koelaanvoer voordat er oppervlak bijkomt',
        ],
      },
      sayIt: 'Leg een engineeringmanager in 60 seconden uit wat de LMTD is en hoe een U-trend vervuiling laat zien.',
      terms: [
        { term: 'LMTD', def: 'Logaritmisch gemiddeld temperatuurverschil: (ΔT1 − ΔT2) / ln(ΔT1 / ΔT2), het echte gemiddelde verschil in een wisselaar.' },
        { term: 'Vervuilingsweerstand', def: 'De extra warmteweerstand van een aanslaglaag: 1 / U vuil = 1 / U schoon + vervuilingsweerstand.' },
        { term: 'Vervuilingsmarge', def: 'Extra oppervlak bij het ontwerp, zodat een wisselaar vervuild nog zijn warmtelast haalt; vaak 10 tot 25%.' },
        { term: 'Controleberekening', def: 'Nagaan wat een bestaande wisselaar levert, of welke U hij haalt, uit echte debieten en temperaturen.' },
      ],
    },
    {
      id: 'eng.fluids.recovery',
      gist: 'Regeneratie wint warmte terug maar kost platen en drukval; reinig op het interval waar energieverlies plus reinigingskosten per productie-uur het laagst zijn.',
      title: 'Warmteterugwinning en de economie van reinigen',
      pre: [
        {
          q: 'Regeneratie is warmte terugwinnen uit melk die al gepasteuriseerd is. Een melkpasteur haalt nu 85%. De leverancier biedt extra platen om 93% te halen. Wat koop je daar vooral mee?',
          options: ['Minder verwarmen en koelen, maar de pomp moet harder duwen', 'Een kortere reinigingstijd tussen productieruns', 'Een hogere pasteurisatietemperatuur voor dezelfde melk', 'Minder product in de installatie dat bij de reiniging verloren gaat'],
          answer: 'Minder verwarmen en koelen, maar de pomp moet harder duwen',
          why: 'De koude melk komt al warmer bij de verwarmer en de warme melk al koeler bij de koeler, dus die twee hoeven minder te doen. Daar staat iets tegenover: extra platen kosten geld, remmen de melk en houden meer product vast. Kijk dus of de besparing dat waard is.',
        },
      ],
      parts: [
        {
          id: 'regen',
          title: 'Regeneratie in de pasteur',
          teach: [
            'Een pasteur wint warmte terug in zijn regeneratiesectie: de hete gepasteuriseerde melk warmt de koude rauwe melk voor. Regeneratierendement = temperatuurwinst in de regeneratie / totale stijging van rauw naar pasteurisatietemperatuur.\n\nHet Dairy Processing Handbook van Tetra Pak gebruikt 90 tot 94% in zijn ontwerpvoorbeeld voor een melkpasteur. Elk extra procent bespaart twee keer: minder verwarmen aan de warme kant en minder koelen aan de koude kant.',
          ],
          why: [
            'De hete melk moet toch gekoeld worden, en de koude melk moet verwarmd worden. Laat je ze elkaar helpen via een wand, dan levert de ene kant de warmte die de andere nodig heeft, zonder externe bron.',
          ],
          simpler: [
            'Denk aan het ventilatiesysteem van een school met warmteterugwinning. De warme lucht die naar buiten gaat, verwarmt in een kastje de koude verse lucht die naar binnen komt, zonder dat ze mengen. Je hoeft zo veel minder bij te stoken.',
          ],
          ask: ['r1'],
        },
        {
          id: 'cost',
          title: 'Wat extra platen kosten',
          teach: [
            'Meer regeneratie is niet gratis. Meer platen betekent meer oppervlak, meer drukval, dus een sterkere boosterpomp, en meer product dat in de installatie staat.\n\nEen lek in een plaat mag het product niet vervuilen: de gepasteuriseerde kant moet op de hogere druk blijven, zodat een gaatje de veilige kant op lekt. Daarom worden platenpakketten regelmatig op druk getest.',
          ],
          why: [
            'Meer platen betekent meer wand om de melk langs te dwingen, dus de pomp moet harder werken. Een lek stroomt van hoge naar lage druk, dus met de schone kant onder hogere druk blijft het product schoon.',
          ],
          simpler: [
            'Een mondkapje met een extra laag vangt meer, maar ademen gaat zwaarder, want de lucht moet door meer stof heen. Zo werkt een wisselaar met extra platen: je haalt meer warmte terug, maar de pomp moet harder duwen om de melk er doorheen te krijgen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cleaning',
          title: 'Het goedkoopste reinigingsinterval',
          teach: [
            'Vervuiling maakt reinigen een kostenafweging. Tussen twee reinigingen zakt U, dus stijgt het verbruik van stoom en ijswater, of zakt de doorzet; een reiniging kost stilstand, water en chemicaliën.\n\nHet reinigingsinterval dat het minst kost, ligt waar de gemiddelde kosten per productie-uur, energieverlies plus reinigen, het laagst zijn. Fabrieken die “elke vrijdag” reinigen, weten zelden waar dat punt ligt.',
          ],
          why: [
            'Elke dag nemen de verliezen toe, maar een reiniging kost een vast bedrag. Gemiddeld per dag wint eerst het wachten, omdat de vaste kosten zich verdelen; daarna wint het groeiende verlies. Het minimum ligt waar ze balanceren.',
          ],
          simpler: [
            'Denk aan naar de kapper gaan. Ga je veel te vaak, dan kost het veel tijd en geld. Ga je nooit, dan zit je haar steeds slechter en zie je niets meer. Ergens in het midden heb je de laagste kosten voor een nette kop. Zo is het met reinigen.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'sources',
          title: 'Andere bronnen van restwarmte',
          teach: [
            'Verder dan één machine: koppel hete stromen die gekoeld moeten worden aan koude stromen die verwarmd moeten worden, zoals pinch-analyse doet in Procestechniek: de basis. In batchfabrieken past de timing zelden, dus overbrugt warmteopslag, zoals een buffertank met heet water, het gat.\n\nAndere bronnen: rookgas van de ketel via een economiser, een warmtewisselaar die het ketelvoedingswater voorverwarmt en meestal een paar procent brandstof bespaart; compressorwarmte (module Motoren, aandrijvingen en perslucht); warmtepompen voor warmte op lage temperatuur.',
          ],
          why: [
            'Warmte gaat alleen van warm naar koud, dus een warme stroom kan alleen verwarmen wat kouder is. Vallen aanbod en vraag niet samen, dan bewaart een geïsoleerde tank de warmte. Een warmtepomp pompt warmte tegen die richting in, met stroom.',
          ],
          simpler: [
            'Denk aan het hete douchewater dat naar het riool stroomt. Een wisselaar in de afvoer geeft de warmte aan het koude water dat naar de douche gaat. Is er geen douche tegelijk, dan bewaar je de warmte in een boiler. Zo gebruik je warmte die anders wegspoelt.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'loops',
          title: 'Complexiteit van terugwinlussen',
          teach: [
            'Experts discussiëren over complexiteit: elke terugwinlus voegt pompen, regelingen en een afhankelijkheid tussen twee processtappen toe. Stopt de ene, dan moet de andere nog steeds op stoom of koelwater kunnen draaien.\n\nTypische fout: een terugwinwisselaar die jaren geleden is dichtgeslibd en nu gebypasst wordt, terwijl iedereen denkt dat hij werkt. Scherpe vraag: “Welke terugwinwisselaars zijn echt in bedrijf, en welke temperatuur halen ze vandaag?”',
          ],
          why: [
            'Een terugwinlus verbindt twee processen die dan van elkaar afhangen. Valt de bron weg, dan mist de gebruiker zijn warmte. Een dichtgeslibde wisselaar valt niet op, omdat de bypass de stroom gewoon doorlaat en het proces blijft draaien.',
          ],
          simpler: [
            'Denk aan een carpoolgroep. Samen rijden bespaart benzine, maar zodra de bestuurder ziek is, moeten alle anderen op een andere manier naar het werk. En als de auto stiekem stuk is en iedereen toch met de bus gaat, merkt niemand dat de carpool niet meer werkt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een zuivelfabriek pasteuriseert 5,7 kg melk per seconde (cp 3,9 kJ per kg per °C) van 4 °C rauw naar 74 °C, 4.000 uur per jaar. De regeneratie is 85%; de leverancier biedt 93%. Warmte kost zo’n €0,05 per kWh; koeling komt van ijswater uit een koelmachine met een COP van 3 (3 kWh koude per kWh stroom) bij €0,15 per kWh. Bij 85% moet de verwarmer zo’n 233 kW leveren, bij 93% nog zo’n 109 kW: zo’n 124 kW minder, en de koeler spaart even veel.',
            ask: 'Wat is de extra regeneratie per jaar waard, en wat zet je ertegenover?',
            reveal: 'Dat is zo’n €25.000 per jaar aan warmte en nog eens zo’n €25.000 aan koeling: samen zo’n €50.000 per jaar, vóór de kosten van extra platen en pompenergie.\n\nZet daar de extra drukval, het productvolume in de installatie en de reinigingsfrequentie tegenover voordat je 93% bestelt.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Elk procent regeneratie betaalt zich twee keer uit: één keer bij de verwarmer, één keer bij de koelmachine.”',
      recall: [
        {
          q: 'Een fabriek wil restwarmte gebruiken in plaats van weggooien. In het plan staan vier maatregelen. Wat gebeurt er bij elke maatregel?',
          kind: 'match',
          pairs: [
            ['Regeneratie', 'Hete gepasteuriseerde melk verwarmt de koude rauwe melk voor'],
            ['Economiser', 'Rookgas verwarmt het ketelvoedingswater voor'],
            ['Warmteopslag', 'Een buffertank bewaart heet water tot het nodig is'],
            ['Warmtepomp', 'Een machine brengt lauwe warmte met stroom naar een hogere temperatuur'],
          ],
          why: 'Welke je kiest hangt af van wat er mis is met de warmte. Is de temperatuur goed en is er tegelijk vraag, dan geef je haar direct door, zoals bij melk of rookgas. Komt ze op het verkeerde moment, dan bewaar je haar. Is ze te lauw, dan brengt een warmtepomp haar omhoog, met stroom.',
        },
        {
          q: 'Een pasteur wint 90% van de warmte terug uit de uitgaande melk (regeneratie). Rauwe melk komt binnen op 5 °C en moet naar 75 °C. Welk deel van die stijging moet de verwarmer nog leveren?',
          options: ['De eerste 10% van de stijging, van 5 tot 12 °C', 'De laatste 10% van de stijging, van 68 tot 75 °C', '90% van de stijging, van 5 tot 68 °C', 'De hele stijging van 5 tot 75 °C: regeneratie verandert de verwarmerslast niet'],
          answer: 'De laatste 10% van de stijging, van 68 tot 75 °C',
          why: '90% regeneratie dekt 90% van de stijging van 70 °C, van 5 tot 68 °C. De verwarmer levert alleen de laatste 10%, van 68 tot 75 °C.',
        },
        {
          q: 'Een plantmanager wil de verwarmer van de pasteur zo zelden mogelijk reinigen, om productietijd te sparen. Waarom is dat niet het goedkoopste?',
          options: ['Vervuiling vertraagt de doorzet, maar kost geen extra energie', 'De platen slijten sneller als ze vaak gereinigd worden', 'De voedselwet schrijft voor een verwarmer een vast aantal reinigingen per week voor', 'Een vuile verwarmer kost steeds meer stoom en soms ook tempo'],
          answer: 'Een vuile verwarmer kost steeds meer stoom en soms ook tempo',
          why: 'Vuil op de wand houdt warmte tegen. De verwarmer vraagt dus steeds meer stoom, en soms moet de melk langzamer. Dat verlies zie je niet als stilstand, maar je betaalt het elke dag. Bij heel weinig reinigen kost het meer dan de reinigingen die je uitspaart; bij heel veel reinigen is het andersom.',
        },
        {
          q: 'In een fabriek komt het hete afvalwater ’s middags vrij, en het proces heeft ’s ochtends warm water nodig. Die tijden liggen vast, en het afvalwater is heet genoeg. Wat heb je nodig om de warmte te gebruiken?',
          options: ['Een warmtewisselaar met een groter oppervlak', 'Een warmtepomp die de temperatuur verhoogt', 'Een buffertank die goed geïsoleerd is', 'Een regeling die beide stromen gelijk houdt'],
          answer: 'Een buffertank die goed geïsoleerd is',
          why: 'De warmte is er, alleen op het verkeerde moment. Een geïsoleerde tank bewaart haar tot de volgende ochtend. Een grotere warmtewisselaar helpt als beide stromen tegelijk lopen, en een warmtepomp als de warmte niet heet genoeg is. Hier is alleen de tijd het probleem.',
        },
        {
          q: 'Een melkfabriek warmt koude rauwe melk op met de warmte van gepasteuriseerde melk, in een wisselaar met platen. Ze wil platen toevoegen om energie te besparen. Waar moet ze op rekenen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De melk verliest meer druk tussen de platen', 'Er staat straks minder melk in de installatie', 'Er kan een sterkere pomp nodig zijn', 'Ze bespaart op verwarmen en ook op koelen', 'Met genoeg platen haalt ze meer dan 100% van de warmte terug', 'De gepasteuriseerde kant moet op hogere druk blijven'],
          answers: ['De melk verliest meer druk tussen de platen', 'Er kan een sterkere pomp nodig zijn', 'Ze bespaart op verwarmen en ook op koelen', 'De gepasteuriseerde kant moet op hogere druk blijven'],
          why: 'Extra platen besparen aan twee kanten, maar kosten druk en er staat meer melk in de installatie. Meer dan 100% terughalen kan niet. Is de druk aan de gepasteuriseerde kant te laag, dan lekt er bij een gaatje rauwe melk bij. Dat is gevaarlijk voor wie de melk drinkt.',
        },
        {
          q: 'Een fabriek wint op vier plekken restwarmte terug met warmtewisselaars. Toch blijft het gasverbruik hoog. Je loopt een ronde om te zien hoe dat komt. Wat is de beste eerste vraag?',
          options: ['Hoeveel platen zitten er per wisselaar, volgens de tekening?', 'Kunnen er nog wisselaars bij, zodat er meer warmte terugkomt?', 'Welke plek haalt op papier het kleinste deel van de warmte uit de stroom terug?', 'Welke wisselaars staan echt aan, en welke temperatuur halen ze nu?'],
          answer: 'Welke wisselaars staan echt aan, en welke temperatuur halen ze nu?',
          why: 'Een wisselaar die jaren geleden verstopt raakte, wordt soms met een omleiding overgeslagen. Iedereen denkt dat hij werkt, maar er gaat geen warmte meer door. Dat zie je aan de temperaturen van vandaag, niet op de tekening. Zoek dat uit voordat je er een bijkoopt.',
        },
      ],
      practice: [
        {
          q: 'Een warmtewisselaar vervuilt langzaam. Reinigen kost geld, maar te lang wachten ook. Zet de stappen in volgorde om te bepalen om de hoeveel tijd reinigen het goedkoopst is.',
          kind: 'order',
          items: ['Meten hoeveel meer stoom en ijswater hij gebruikt naarmate hij vuiler wordt', 'Uitrekenen wat dat extra verbruik kost bij kort en bij lang doordraaien', 'Daar de kosten van een reiniging bij optellen, zoals stilstand en middelen', 'De tijd tussen twee reinigingen kiezen waarbij alles samen per draaiuur het minst kost'],
          why: 'Zonder meting is het extra verbruik een gok. Kijk je alleen daarnaar, dan zou je elke dag reinigen; daarom tel je de kosten van een reiniging mee voordat je kiest. Het beste moment ligt ertussenin. Eist de voedselveiligheid eerder reinigen, dan gaat dat voor.',
        },
      ],
      situation: {
        scene: 'Je zit bij een kaasfabriek. Zes jaar geleden is er een terugwinwisselaar tussen wei en ingaande melk geplaatst. Het energierapport telt zijn besparing nog steeds mee, maar het stoomverbruik per ton is weer opgelopen.',
        ask: 'Wat vraag je?',
        model: 'Is die wisselaar echt in bedrijf, of wordt hij gebypasst? Welke temperaturen haalt hij vandaag vergeleken met de oplevering, en hoe loopt zijn U? Hoe vaak wordt hij gereinigd, en wie is eigenaar? Lopen wei en melk nog steeds tegelijk sinds de planning veranderde? De besparing in het rapport staat misschien alleen op papier.',
        rubric: [
          'Checkt of de terugwinwisselaar echt in bedrijf is',
          'Vergelijkt temperaturen en U van vandaag met de oplevering',
          'Vraagt naar reinigen, eigenaarschap en of de stromen nog samenvallen',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom regeneratie zich twee keer terugbetaalt en hoe je een reinigingsinterval kiest.',
      terms: [
        { term: 'Regeneratiesectie', def: 'Het deel van een pasteur waar het warme uitgaande product het koude ingaande product voorverwarmt.' },
        { term: 'Regeneratierendement', def: 'Temperatuurwinst in de regeneratie gedeeld door de totale stijging van rauw naar pasteurisatietemperatuur.' },
        { term: 'Reinigingsinterval', def: 'Tijd tussen twee reinigingen; het goedkoopste weegt groeiend vervuilingsverlies af tegen de kosten van elke reiniging.' },
        { term: 'Warmteopslag', def: 'Een voorraad warmte, zoals een heetwatertank, die de tijd tussen een hete en een koude stroom overbrugt.' },
        { term: 'Economiser', def: 'Een warmtewisselaar die het ketelvoedingswater voorverwarmt met het rookgas en zo brandstof bespaart.' },
      ],
    },
    // Onderwerp: Stoom en utilities
    {
      id: 'eng.fluids.steam',
      gist: 'Stoom geeft zijn warmte vooral bij het condenseren; een condenspot laat condensaat door en houdt stoom tegen, en gaat stilletjes stuk.',
      title: 'Stoom en condensaat',
      pre: [
        {
          q: 'Een fabriek kan haar vaten verwarmen met heet water of met stoom uit een ketel. Veel fabrieken kiezen stoom. Wat is het grote voordeel?',
          options: ['Stoom is gratis zodra de ketel is afbetaald', 'Stoom is zwaarder dan water en neemt daardoor meer warmte mee', 'Stoom hoeft niet door leidingen, water wel', 'Stoom die weer water wordt, geeft ineens veel warmte af'],
          answer: 'Stoom die weer water wordt, geeft ineens veel warmte af',
          why: 'Daarbij blijft de temperatuur ook nog gelijk. Heet water kan alleen warmte geven door zelf af te koelen. Het wordt onderweg steeds lauwer, en je moet er veel meer van rondpompen.',
        },
      ],
      parts: [
        {
          id: 'latent',
          title: 'Stoom en latente warmte',
          teach: [
            'Fabrieken gebruiken meestal verzadigde stoom: stoom op het kookpunt dat bij zijn druk hoort. Die draagt zijn warmte vooral als latente warmte (latent heat), de warmte die vrijkomt als hij weer water wordt. Condenseert 1 kg van ongeveer 7 bar(g), dan komt er zo’n 2.050 kJ vrij, bij een vaste temperatuur van ongeveer 170 °C.\n\nDaardoor is stoom compact te verdelen en makkelijk te regelen: de stoomdruk bepaalt de verwarmingstemperatuur. Druk omhoog, temperatuur omhoog.',
          ],
          why: [
            'Om water te laten koken moet je veel energie toevoegen om moleculen uit elkaar te trekken, en die komt weer vrij bij condensatie. Bij een vaste druk gebeurt dat bij een vaste temperatuur, dus de druk stuurt de verwarmingstemperatuur.',
          ],
          simpler: [
            'Denk aan een fluitketel. De stoom die uit de tuit komt, brandt je hand veel erger dan hete lucht van dezelfde temperatuur, omdat stoom bij het condenseren op je huid een enorme hoeveelheid warmte afgeeft. Daarom is stoom zo’n goede verwarmer.',
          ],
          ask: ['r3'],
        },
        {
          id: 'trap',
          title: 'De condenspot',
          teach: [
            'Na het condenseren moet het water, het condensaat, de warmtewisselaar uit, anders loopt het oppervlak onder en zakt de verwarming. Daar is een condenspot (steam trap) voor: een automatische klep die condensaat doorlaat en stoom tegenhoudt.\n\nEen condenspot die openstaat blaast verse stoom de condensaatleiding in. Een die dicht zit laat de wisselaar vollopen en kan waterslag geven: stoom slingert proppen water door de leidingen, met klappen die leidingen en pakkingen kapotmaken.',
          ],
          why: [
            'Een condenspot werkt op het verschil tussen water en stoom: een vlotter, bimetaal of schijfje reageert op dichtheid of temperatuur. Water laat hij door en de lichtere, hetere stoom sluit hem af.',
          ],
          simpler: [
            'Denk aan de vlotterschakelaar van een kelderpomp. Stijgt het water, dan tilt de vlotter mee en slaat de pomp aan; is het water weg, dan zakt de vlotter en stopt de pomp. Een condenspot werkt zo: water tilt de vlotter en opent de afvoer, stoom laat de vlotter zakken en sluit de afvoer.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fail',
          title: 'Condenspotten gaan stilletjes stuk',
          teach: [
            'Condenspotten gaan stilletjes stuk. In systemen zonder testprogramma kan 15 tot 30% van de potten defect zijn: het Amerikaanse DOE noemt die marge voor systemen die drie tot vijf jaar niet onderhouden zijn. Goede fabrieken testen elke pot regelmatig door te luisteren met een ultrasoon tester of de temperatuur aan beide kanten te meten.\n\nCondensaat is heet, schoon water: terug naar de ketel scheelt brandstof, water en chemicaliën voor de waterbehandeling. Het bevat nog een groot deel van de warmte die de ketel in de stoom stopte.',
          ],
          why: [
            'Een pot die openblijft laat stoom ontsnappen, vaak zonder lawaai of zichtbaar lek, en een pot die dichtgaat laat alleen het proces verslappen. Niets geeft alarm. Alleen testen laat zien welke pot stuk is.',
          ],
          simpler: [
            'Denk aan een rookmelder waarvan de batterij leeg is. De melder piept niet, er brandt geen lampje, en niemand merkt iets tot er brand is. Een defecte condenspot werkt zo: stilletjes stuk. Alleen wie de pot test, weet of die nog werkt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'flash',
          title: 'Flashstoom en echte lekken',
          teach: [
            'Niet elke pluim is een lek. Zakt heet condensaat naar een lagere druk, dan kookt een deel ervan op als flashstoom (ook wel nastoom genoemd): van 7 bar(g) naar de buitenlucht zo’n 13% van het condensaat. Een ontluchting (een open pijp naar buiten) op een condensaattank laat vaak wat zien.\n\nExperts zien het verschil aan de vorm: verse stoom uit een kapotte pot is de eerste centimeters helder; flashstoom is meteen wit, lui en nat.',
          ],
          why: [
            'Condensaat onder hoge druk is heter dan het kookpunt bij lage druk. Valt de druk weg, dan heeft het water te veel energie en een deel kookt weg, waarbij de rest afkoelt tot het nieuwe kookpunt.',
          ],
          simpler: [
            'Denk aan een snelkookpan die je opent terwijl de inhoud nog heet is. De druk valt weg, en de hete inhoud kookt direct een beetje op: de damp komt als wolk eruit zonder dat je iets bijstookt.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'numbers',
          title: 'De getallen om naar te vragen',
          teach: [
            'Stoomlekken en ongeïsoleerde leidingen en afsluiters zijn zichtbaar geld. De getallen om naar te vragen: ketelrendement, het aandeel condensaat dat terugkomt, en stoomverbruik per ton product.\n\nVervuiling in stoomverwarmde wisselaars, zoals ketelsteen (scale, harde kalkaanslag) of aangebrand product, verlaagt de warmteoverdracht net als in elke wisselaar. Scherpe vraag: “Wanneer is elke condenspot voor het laatst getest, en welk deel was stuk?”',
          ],
          why: [
            'Elk getal laat een andere schakel van de keten zien: het ketelrendement de opwekking, de retour het hergebruik, stoom per ton het eindgebruik. Een afwijking wijst aan waar je moet zoeken, ook zonder te weten wat er mis is.',
          ],
          simpler: [
            'Denk aan een huisarts die een paar cijfers bekijkt: bloeddruk, gewicht en bloedwaarden. Elk cijfer zegt iets anders en samen wijzen ze aan waar het schuurt. Zo kijk je naar een stoomsysteem: rendement, retour en verbruik per ton.',
          ],
          example: {
            kind: 'worked',
            text: 'Een inspectie van condenspotten bij een voedingsfabriek vindt 30 van de 200 potten die openstaan. Eén openstaande pot verliest naar schatting 15 kg stoom per uur: zo’n 120 ton stoom per jaar bij 8.000 uur.\n\nBij een aangenomen €40 per ton stoom (afhankelijk van de gasprijs) is dat €4.800 per jaar per pot, en €144.000 voor alle 30, als ze elk zoveel lekken. Een nieuwe pot kost een paar honderd euro. Zelfs als het echte gemiddelde verlies de helft is, verdient de reparatie zich binnen een paar maanden terug.\n\nVervang potten alleen met de leiding afgesloten, drukloos en afgekoeld. Zet daarna een vaste test op, zodat het niet terugsluipt.',
          },
          ask: ['r0', 'r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Voordat we het over een nieuwe ketel hebben: eerst de condenspotten doorlopen. Elke pot die openstaat is een lekje dat je het hele jaar betaalt.”',
      recall: [
        {
          q: 'Een verwarmer krijgt een twee keer zo grote warmtelast uit condenserende stoom, op dezelfde stoomdruk. Wat gebeurt er ongeveer met zijn stoomverbruik in kg per uur?',
          options: ['Het blijft gelijk, want de stoomdruk bepaalt het verbruik', 'Het wordt ongeveer vier keer zo groot, want warmte schaalt met het kwadraat', 'Het halveert ongeveer, want een grotere last gebruikt stoom zuiniger', 'Het verdubbelt ongeveer, want elke kg stoom geeft evenveel warmte af'],
          answer: 'Het verdubbelt ongeveer, want elke kg stoom geeft evenveel warmte af',
          why: 'Bij een vaste druk geeft elke kg stoom bij condenseren evenveel warmte af, dus het stoomverbruik volgt de warmtelast: dubbele warmtelast, dubbel zoveel kg stoom per uur.',
        },
        {
          q: 'Stoom verwarmt een warmtewisselaar en wordt daarbij weer water. Een condenspot laat dat water weglopen en houdt de stoom binnen. Nu blijft de pot dicht zitten. Wat gebeurt er?',
          options: ['Verse stoom blaast door de pot recht naar de afvoer', 'De wisselaar loopt vol water en verwarmt steeds slechter', 'De wisselaar verwarmt beter, want er ontsnapt geen stoom', 'Weinig, want een wisselaar werkt ook zonder condenspot'],
          answer: 'De wisselaar loopt vol water en verwarmt steeds slechter',
          why: 'Het water bedekt steeds meer van de wand waar stoom hoort te condenseren, dus er gaat minder warmte over. Stoom kan het water ook meesleuren en met een klap door de leiding slaan: waterslag. Verse stoom die doorblaast hoort juist bij een pot die open blijft staan.',
        },
        {
          q: 'Een fabriek verwarmt met stoom uit een ketel. De stoom geeft zijn warmte af en wordt weer water: condensaat. Waarom gaat dat water terug naar de ketel?',
          hint: 'Bedenk wat de ketel anders moet innemen: wat is er al met dit water gedaan, en wat neemt het mee?',
          options: ['De wet verplicht fabrieken om dat water zelf opnieuw te gebruiken', 'Het is nog heet en schoon: dat scheelt brandstof en chemicaliën', 'Het is vuil geworden, en in de ketel wordt het weer schoongekookt', 'Het verhoogt de druk in de ketel, zodat er meer stoom uit komt'],
          answer: 'Het is nog heet en schoon: dat scheelt brandstof en chemicaliën',
          why: 'Dat water is nog bijna zo heet als kokend, dus de ketel hoeft het minder op te warmen dan koud leidingwater. Het is ook al behandeld: er zit bijna geen kalk in. Wat je weggooit, betaal je dus opnieuw. De druk in de ketel verandert er niet door.',
        },
        {
          q: 'Stoom verwarmt een ketel soep en wordt daarbij weer water. De stoomdruk gaat van 3 naar 6 bar boven de buitenlucht. Wat gebeurt er met de temperatuur waarmee de stoom verwarmt?',
          options: ['Die stijgt, want onder hogere druk ligt het kookpunt hoger', 'Die daalt, want dichtere stoom draagt minder warmte per kilo', 'Die blijft gelijk, want stoom is nu eenmaal 100 °C', 'Dat hangt af van het soort condenspot dat erop zit'],
          answer: 'Die stijgt, want onder hogere druk ligt het kookpunt hoger',
          why: 'Onder hogere druk kookt water pas bij een hogere temperatuur, zoals in een snelkookpan. Stoom wordt dan ook bij die hogere temperatuur weer water: ongeveer 144 °C bij 3 bar en 165 °C bij 6 bar boven de buitenlucht. De bekende 100 °C geldt alleen zonder extra druk.',
        },
        {
          q: 'Bij een tank met condensaat, het hete water dat uit stoom ontstaat, komt een witte, natte pluim uit een open pijp. Een collega zegt: “Er is vast een condenspot stuk.” Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De pluim bewijst dat er een condenspot openstaat', 'Een deel van het hete water kookt, omdat de druk hier lager is', 'Verse stoom uit een lek zou er net zo uitzien', 'Zo’n pluim krijg je pas bij stoom boven 20 bar', 'Bij deze tank is zo’n pluim gewoon; het hoeft geen lek te zijn'],
          answers: ['Een deel van het hete water kookt, omdat de druk hier lager is', 'Bij deze tank is zo’n pluim gewoon; het hoeft geen lek te zijn'],
          why: 'Dit heet flashstoom. Heet condensaat staat in de leiding onder druk. In de open tank valt die druk weg en kookt een deel op. Verse stoom uit een kapotte condenspot is de eerste centimeters helder; flashstoom is meteen wit, lui en nat. Kom er niet met je hand bij: beide zijn gevaarlijk heet.',
        },
        {
          q: 'In stoomleidingen zitten condenspotten: kleppen die water doorlaten en stoom tegenhouden. Sommige zijn kapot en lekken dure stoom. Je pakt dat aan. Zet de stappen op volgorde.',
          kind: 'order',
          items: ['Test elke pot, met geluid of met een temperatuurmeting aan beide kanten', 'Schat van de kapotte potten hoeveel stoom ze per uur doorlaten', 'Reken die stoom om naar euro’s per jaar en vraag geld voor de reparatie', 'Vervang ze, met de leiding afgesloten, zonder druk en afgekoeld', 'Laat de potten daarna elk jaar opnieuw testen'],
          why: 'Eerst moet je weten welke potten lekken en hoeveel stoom dat kost. Met een bedrag in euro’s krijg je de reparatie geregeld. Er zit hete stoom onder druk in de leiding, dus werk je er pas aan als hij is afgesloten, drukloos en afgekoeld. Zonder vaste test gaan er ongemerkt weer nieuwe stuk.',
        },
      ],
      practice: [
        {
          q: 'Een monteur legt uit wat er in een stoomleiding gebeurt als stoom afkoelt. Hij gebruikt vier vaktermen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Condenspot', 'Automatische klep die condensaat doorlaat en stoom tegenhoudt'],
            ['Latente warmte', 'Warmte die vrijkomt als stoom weer water wordt'],
            ['Flashstoom', 'Stoom die ontstaat als heet condensaat naar lagere druk zakt'],
            ['Waterslag', 'Stoom die proppen water met een klap door de leidingen slingert'],
          ],
          why: 'Stoom geeft haar warmte af door weer water te worden. Dat water moet weg, en daar zorgt de condenspot voor. Blijft het staan, dan kan stoom het als een prop meesleuren: gevaarlijke waterslag. Flashstoom is geen storing: een deel van het hete water kookt gewoon weer op als de druk zakt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsfabriek. De gasrekening is flink gestegen en de plantmanager wil de 20 jaar oude ketel vervangen door een hoogrendementsketel.',
        ask: 'Wat vraag je voor het besluit over de ketel?',
        model: 'Hoeveel stoom gebruiken we per ton product, en hoe is dat verlopen? Welk deel van het condensaat komt terug naar de ketel? Wanneer zijn de condenspotten voor het laatst gecontroleerd, en hoeveel waren er stuk? Zijn er lekken en ongeïsoleerde afsluiters? En wat is het gemeten rendement van de huidige ketel? Een nieuwe ketel lost alleen dat laatste op.',
        rubric: [
          'Vraagt naar stoomverbruik per ton product en het verloop',
          'Brengt condenspotten, lekken, isolatie en condensaatretour in',
          'Vraagt naar het gemeten ketelrendement voordat de ketel vervangen wordt',
        ],
      },
      sayIt: 'Leg een financieel manager in 60 seconden uit wat een condenspot doet en waarom kapotte potten geld kosten.',
      terms: [
        { term: 'Verzadigde stoom', def: 'Stoom op zijn kookpunt; de druk legt de temperatuur vast.' },
        { term: 'Condensaat', def: 'Het hete water dat overblijft als stoom zijn latente warmte heeft afgegeven.' },
        { term: 'Condenspot', def: 'Een automatische klep die condensaat uit stoomapparatuur laat en stoom tegenhoudt.' },
        { term: 'Waterslag', def: 'Harde drukstoten in een leiding, bijvoorbeeld als condensaat door stoomleidingen wordt geslagen of een vloeistof plots stopt.' },
        { term: 'Flashstoom', def: 'Stoom die ontstaat als heet condensaat naar een lagere druk gaat; normaal, geen lek.' },
      ],
    },
    {
      id: 'eng.fluids.cooling',
      gist: 'Een koeltoren koelt door verdamping richting de natteboltemperatuur; de spui is verdamping / (indikkingsfactor − 1).',
      title: 'Koelwater, koeltorens en koelmachines',
      pre: [
        {
          q: 'Uit de koeltoren van een fabriek komt een witte pluim. Warm water valt er van boven naar beneden door een luchtstroom. Hoe raakt het water daar de meeste warmte kwijt?',
          hint: 'De lucht in de toren neemt maar weinig warmte op door zelf warmer te worden. Wat kan hij nog meer opnemen?',
          options: ['Door een klein deel van het water in de lucht te laten verdampen', 'Door het water door vinnenbuizen te laten stromen waar lucht overheen blaast', 'Door een koelmachine in de toren die met elektriciteit koude maakt', 'Door koude buitenlucht die het water afkoelt zonder dat er water verdampt'],
          answer: 'Door een klein deel van het water in de lucht te laten verdampen',
          why: 'Het is hetzelfde als met zweet: als water verdampt, neemt het warmte mee. In de toren valt het warme water door een luchtstroom. Een klein deel verdampt, en de rest wordt daar koeler van. Daarom moet je steeds wat water bijvullen, en kan zo’n toren kouder water maken dan een droge koeler.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Vier manieren om te koelen',
          teach: [
            'Fabrieken koelen op vier manieren. Doorstroomkoeling (once-through) gebruikt leidingwater of grondwater één keer en loost het: simpel en verspillend. Een open koeltoren koelt door verdamping. Een droge koeler (dry cooler) blaast lucht over vinnenbuizen en komt nooit onder de luchttemperatuur. Een koelmachine maakt water kouder dan de buitenlucht, ten koste van elektriciteit.\n\nHet zijn allemaal utilities: hulpsystemen die het proces nodig heeft maar niet verkoopt.',
          ],
          why: [
            'Hoe lager de gewenste temperatuur, hoe meer je ervoor moet doen. Lucht koelt alleen tot de luchttemperatuur, verdamping gaat daar tot de natteboltemperatuur onder, en alleen een machine met stroom pompt warmte van koud naar warm.',
          ],
          simpler: [
            'Denk aan hete soep die je wilt laten afkoelen. Laat je de soep staan, dan koelt die tot kamertemperatuur. Blaas je erop, dan gaat het sneller doordat een beetje verdampt. Wil je de soep kouder dan de kamer, dan moet die in de koelkast, en die vraagt stroom.',
          ],
          ask: ['r4'],
        },
        {
          id: 'evaporation',
          title: 'Verdamping en natteboltemperatuur',
          teach: [
            'Water verdampen kost zo’n 2.400 kJ per kg. Een koeltoren verliest daardoor ruwweg 1% van zijn circulerende water per 6 °C afkoeling. Het koelbereik (range) is de daling van warm water in naar koud water uit.\n\nEen toren kan alleen koelen richting de natteboltemperatuur: de laagste temperatuur die verdamping in de buitenlucht kan halen. Het verschil tussen koud water uit en natteboltemperatuur is de naderingstemperatuur van de toren, net als bij wisselaars, vaak een paar graden.',
          ],
          why: [
            'De snelste moleculen ontsnappen bij verdamping en nemen veel energie mee, dus de rest koelt af. Verdamping stopt als de lucht verzadigd is, dus de natteboltemperatuur, die de vochtigheid van de lucht meeneemt, is de ondergrens.',
          ],
          simpler: [
            'Denk aan zweten op een warme dag. Het vocht dat van je huid verdampt, neemt warmte mee en koelt je af. Op een droge dag werkt dat goed, op een zwoele dag met vochtige lucht verdampt er weinig en blijf je plakkerig warm. Een koeltoren werkt zo.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'blowdown',
          title: 'Indikking en spui',
          teach: [
            'Verdamping laat de zouten achter. De indikkingsfactor (cycles of concentration) zegt hoeveel keer geconcentreerder het torenwater is dan het suppletiewater (make-up water), gemeten via de geleidbaarheid. Om de zouten onder een grens te houden, wordt een deel van het water afgelaten: de spui (blowdown).\n\nSpui = verdamping / (indikkingsfactor − 1). Het Amerikaanse Federal Energy Management Program noemt dat veel systemen op 2 tot 4 draaien, terwijl 6 of meer kan met goede waterbehandeling.',
          ],
          why: [
            'Verdampt water neemt geen zouten mee, dus die blijven achter in het circuit. Voeg je vers water toe, dan loopt de concentratie op tot je een deel aftapt. Hoe hoger de indikking, hoe minder aftappen nodig is voor dezelfde zoutgrens.',
          ],
          simpler: [
            'Denk aan een meer zonder afvoer, zoals de Dode Zee. Rivieren brengen zout aan, de zon verdampt alleen het water, en het zout blijft achter. Het meer wordt steeds zouter. Wil je dat voorkomen, dan moet er water uit en vers water in.',
          ],
          example: {
            kind: 'worked',
            text: 'De koeltoren van een voedingsfabriek laat 200 m³ per uur rondgaan en koelt dat van 35 naar 29 °C, een koelbereik van 6 °C. Dat vraagt een verdamping van zo’n 2,1 m³ per uur.\n\nBij indikkingsfactor 3 is de spui zo’n 1,05 m³ per uur en de suppletie 3,15 m³ per uur. Bij factor 5 zakt de spui naar zo’n 0,53 en de suppletie naar 2,63 m³ per uur.\n\nDe besparing, zo’n 0,53 m³ per uur over 6.000 uur, is ruwweg 3.150 m³ per jaar: bij een aangenomen €2 per m³ voor water plus lozing zo’n €6.300, als de waterbehandeling indikking 5 aankan.',
          },
          ask: ['r1'],
        },
        {
          id: 'chiller',
          title: 'Koelmachines en legionella',
          teach: [
            'De COP (coefficient of performance) van een koelmachine is de geleverde koude per eenheid elektriciteit, vaak zo’n 3 tot 6 voor watergekoelde machines. Elke graad warmer ijswater bespaart meestal een paar procent.\n\nIn Nederland vraagt een natte koeltoren ook een legionella-risicoanalyse, een beheersplan en een logboek, volgens het Besluit activiteiten leefomgeving (Bal). Legionellabacteriën groeien in warm water en verspreiden zich met de nevel.',
          ],
          why: [
            'Een koelmachine pompt warmte van koud naar warm en heeft daar minder energie voor nodig naarmate dat temperatuurverschil kleiner is. Daarom is warmer ijswater zuiniger. Legionella gedijt in warm, stilstaand water, en nevel brengt het in de lucht.',
          ],
          simpler: [
            'Denk aan water omhoog pompen naar een dakterras. Hoe hoger het terras, hoe meer kracht dat kost. Een koelmachine pompt warmte omhoog in temperatuur. Hoe minder hoog de machine die warmte hoeft te tillen, hoe zuiniger het werkt.',
          ],
          ask: ['r5'],
        },
        {
          id: 'waste',
          title: 'Verspilling in koelwater',
          teach: [
            'Typische verspilling die een Lean-oog ziet: leidingwater dat een vacuümpomp één keer koelt en dan het riool in gaat; ijswater van 7 °C waar torenwater van 28 °C zou volstaan; koelmachines die in de winter draaien terwijl buitenlucht gratis kan koelen (free cooling); torenventilatoren het hele jaar op vol toeren.\n\nExperts discussiëren over de indikking: hoger spaart water, maar kalkaanslag en corrosie vragen betere behandeling. Scherpe vraag: “Welke temperatuur heeft deze gebruiker echt nodig, en waar komt zijn koude vandaan?”',
          ],
          why: [
            'Koude kost energie, en hoe kouder, hoe meer. Gebruik je ijswater voor iets wat warm water ook doet, dan betaal je een machine voor temperatuur die niemand nodig heeft. Gratis buitenlucht kan in de winter dezelfde klus doen zonder compressor.',
          ],
          simpler: [
            'Denk aan een kantoor waar de verwarming en de airco ’s nachts gewoon doorlopen, terwijl het gebouw leeg is. Niemand heeft het zo gewild; het is zo ingesteld en niemand vroeg waarom. Verspilling van koelwater is vaak zo’n gewoonte.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die vacuümpomp draait op leidingwater recht het riool in. Hang hem aan het torencircuit en stop met dubbel betalen.”',
      recall: [
        {
          q: 'Een koeltoren koelt zijn circulatiewater 12 °C af in plaats van 6 °C, bij hetzelfde debiet. Wat gebeurt er met de verdamping?',
          options: ['Ze blijft gelijk: ze volgt het debiet, niet de afkoeling', 'Ze verdubbelt: dubbele afkoeling, dubbele verdamping', 'Ze halveert: een groter bereik heeft minder water nodig', 'Ze stijgt een beetje: de meeste warmte gaat met de lucht mee'],
          answer: 'Ze verdubbelt: dubbele afkoeling, dubbele verdamping',
          why: 'Twee keer zoveel graden kouder betekent twee keer zoveel warmte weghalen. In een koeltoren doet verdamping het meeste van dat werk, dus verdampt er ook twee keer zoveel. Als vuistregel verdwijnt er ongeveer 1% van het water per 6 °C, dus hier zo’n 2%. Dat moet je steeds bijvullen.',
        },
        {
          q: 'Een koeltoren loost water (spui), anders wordt het te zout. De indikkingsfactor zegt hoeveel keer zo zout het torenwater is als vers water. Spui = verdamping gedeeld door (factor − 1). De factor gaat van 2 naar 4. Wat gebeurt er met de spui?',
          options: ['Hij halveert, want de factor verdubbelt', 'Hij zakt tot ongeveer een derde', 'Hij blijft gelijk, net als de verdamping', 'Hij verdubbelt, net als de factor'],
          answer: 'Hij zakt tot ongeveer een derde',
          why: 'Bij factor 2 deel je de verdamping door 1, dus de spui is even groot als de verdamping. Bij factor 4 deel je door 3, dan blijft een derde over. Zouter torenwater spaart dus veel water. Het kan alleen als de waterbehandeling aanslag en corrosie dan nog tegenhoudt.',
        },
        {
          q: 'Een koeltoren kan water hooguit afkoelen tot de natteboltemperatuur, vandaag 21 °C. Volgens het ontwerp blijft hij daar 4 °C boven, maar hij levert water van 30 °C. Wat concludeer je?',
          options: ['Dit is normaal voor een koeltoren op een warme dag', 'De toren is prima, maar het water erin is veel te zout', 'De waterbehandeling doseert veel te veel chemicaliën in het water', 'De toren koelt slecht: kijk vulling, ventilatoren en sproeiers na'],
          answer: 'De toren koelt slecht: kijk vulling, ventilatoren en sproeiers na',
          why: 'Volgens het ontwerp hoort er water van 21 + 4 = 25 °C uit te komen, en het is 30 °C. De warme dag is geen excuus, want die zit al in de 21 °C. Vaak is de vulling (waar het water langs druppelt) vervuild, staat een ventilator stil of verdelen de sproeiers het water slecht.',
        },
        {
          q: 'Een proces heeft koelwater van zo’n 30 °C nodig maar wordt gekoeld met ijswater van 6 °C. Waar zit de verspilling?',
          options: ['Nergens: kouder is voor het proces de veiligste keus', 'De pompenergie voor het extra debiet aan ijswater', 'Koelmachinestroom voor koude die een toren goedkoper levert', 'De isolatie die de ijswaterleidingen nodig hebben'],
          answer: 'Koelmachinestroom voor koude die een toren goedkoper levert',
          why: 'Een koelmachine werkt als een koelkast: hoe kouder, hoe meer stroom. Water van 30 °C kan een koeltoren ook leveren, en die gebruikt alleen stroom voor een ventilator en een pomp. Je betaalt dus voor kou die het proces niet nodig heeft. Vraag bij elke gebruiker van ijswater welke temperatuur echt nodig is.',
        },
        {
          q: 'Een fabriek heeft koelwater nodig en krijgt vier voorstellen van leveranciers. De directeur vraagt jou wat elk voorstel eigenlijk doet. Wat hoort bij elkaar?',
          kind: 'match',
          pairs: [
            ['Doorstroomkoeling', 'Gebruikt water één keer en loost het'],
            ['Open koeltoren', 'Koelt door verdamping'],
            ['Droge koeler', 'Blaast lucht over vinnenbuizen en komt nooit onder de luchttemperatuur'],
            ['Koelmachine', 'Maakt water kouder dan de buitenlucht, met elektriciteit'],
          ],
          why: 'Elke manier heeft zijn prijs. Water één keer gebruiken kost veel water. Een open toren verdampt een klein deel en koelt daardoor dieper dan lucht alleen. Een droge koeler spaart dat water, maar haalt op een warme dag niet genoeg. Een koelmachine komt lager, maar kost de meeste stroom.',
        },
        {
          q: 'Een fabriek koelt haar proces met een koelmachine en een koeltoren op het dak, waarin water verdampt. Wat moet je daarover weten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De bacterie legionella groeit vooral in ijskoud water', 'Een koelmachine met een hogere COP geeft meer koude per kWh stroom', 'Hoeft het koelwater minder koud te zijn, dan gebruikt de machine minder stroom', 'Een koelmachine maakt koude zonder stroom te gebruiken', 'Voor de koeltoren zijn een legionellaplan en een logboek nodig', 'Een koeler die alleen lucht blaast, koelt nooit verder dan de temperatuur van die lucht'],
          answers: ['Een koelmachine met een hogere COP geeft meer koude per kWh stroom', 'Hoeft het koelwater minder koud te zijn, dan gebruikt de machine minder stroom', 'Voor de koeltoren zijn een legionellaplan en een logboek nodig', 'Een koeler die alleen lucht blaast, koelt nooit verder dan de temperatuur van die lucht'],
          why: 'Een koelmachine is een soort koelkast: hoe kouder het moet, hoe harder hij werkt. In de koeltoren zit lauw water dat vernevelt. Daarin kan legionella groeien en zich verspreiden, en dat maakt mensen ziek. Vandaar het plan en het logboek.',
        },
      ],
      practice: [
        {
          q: 'Een vacuümpomp wordt gekoeld met leidingwater dat daarna het riool in gaat. Wat is de beste eerste vraag?',
          kind: 'best',
          options: ['Wat kost het leidingwater plus lozing per jaar?', 'Welke temperatuur heeft de pomp echt nodig, en kan koeltorenwater die leveren?', 'Kan het leidingwater nog kouder, zodat de pomp zuiniger draait?', 'Kan de vacuümpomp zonder koeling draaien?'],
          answer: 'Welke temperatuur heeft de pomp echt nodig, en kan koeltorenwater die leveren?',
          close: 'Wat kost het leidingwater plus lozing per jaar?',
          why: 'De kosten weten helpt pas als er iets te kiezen valt. Eerst moet duidelijk zijn hoe koud de pomp het echt nodig heeft, want dan weet je of koeltorenwater volstaat. De jaarkosten zijn de beste vraag als het alternatief al vaststaat en je de investering moet onderbouwen.',
        },
      ],
      situation: {
        scene: 'Je zit in januari bij een chemische fabriek. Op je rondgang hoor je de koelmachines draaien en zie je de koeltorenventilatoren op vol toeren; een rij vacuümpompen wordt gekoeld met leidingwater dat het riool in loopt.',
        ask: 'Wat vraag je?',
        model: 'Welke gebruikers hebben echt ijswater nodig, op welke temperatuur, en kan buitenlucht ze in de winter koelen (free cooling)? Hoe worden de torenventilatoren geregeld, op temperatuur of altijd aan? Hoeveel leidingwater gebruiken die vacuümpompen per jaar, en kunnen ze op het torencircuit? Op welke indikkingsfactor draait de toren? Elk hiervan is verspilling zonder productieverlies.',
        rubric: [
          'Vraagt welke gebruikers echt ijswater nodig hebben en denkt aan free cooling',
          'Stelt vragen over ventilatorregeling en doorstroomkoeling met leidingwater',
          'Vraagt naar de indikkingsfactor en het waterverbruik',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit hoe een koeltoren werkt en waar koelwater verspild wordt.',
      terms: [
        { term: 'Utilities', def: 'De hulpsystemen die het proces nodig heeft maar niet verkoopt, zoals stoom, koelwater of perslucht.' },
        { term: 'Koeltoren', def: 'Een toren die water koelt door een klein deel ervan in de lucht te laten verdampen.' },
        { term: 'Natteboltemperatuur', def: 'De laagste temperatuur die verdamping in de buitenlucht kan halen; de grens voor een koeltoren.' },
        { term: 'Indikkingsfactor', def: 'Hoeveel keer geconcentreerder het circulerende water is dan het suppletiewater.' },
        { term: 'Spui', def: 'Een deel van het water aflaten om opgeloste zouten onder een grens te houden; bij koeltorens en ketels.' },
        { term: 'COP', def: 'Coefficient of performance: geleverde koude (of warmte) per eenheid verbruikte elektriciteit.' },
      ],
    },
    {
      id: 'eng.fluids.steamloss',
      gist: 'De stoomprijs volgt uit stoomwarmte min voedingswarmte, ketelrendement en brandstofprijs; verliezen zitten in het ketelhuis (rookgas, spui) en in de distributie.',
      title: 'Verliezen in het stoomsysteem, van ketel tot condenspot',
      pre: [
        {
          q: 'Een fabriek maakt stoom met een gasketel en de gasrekening is hoog. Vier collega’s wijzen een plek aan waar warmte weggaat. Welke plek kost meestal het meest?',
          options: ['De schoorsteen: daar gaan de verbrande gassen weg', 'De mantel: die geeft dag en nacht warmte af', 'De waterinlaat: daar gaat koeler water in', 'De spui: daar loopt kokend ketelwater weg'],
          answer: 'De schoorsteen: daar gaan de verbrande gassen weg',
          why: 'De vlam verwarmt het water, maar de verbrande lucht gaat heet de schoorsteen uit. Hoe heter de rook, hoe meer gas je voor niets verbrandt. De mantel is geïsoleerd en via de spui gaat maar weinig water weg. Kijk dus eerst naar de temperatuur van het rookgas.',
        },
      ],
      parts: [
        {
          id: 'price',
          title: 'Wat een ton stoom kost',
          teach: [
            'Wat een ton stoom kost, volgt uit drie getallen: de warmte in de stoom min de warmte die al in het voedingswater zit, het ketelrendement en de brandstofprijs. Stoom van 10 bar(g) bevat zo’n 2.780 kJ per kg; voedingswater van 80 °C zo’n 335.\n\nElke ton vraagt dus zo’n 2.445 MJ; bij 88% rendement 2.780 MJ gas, zo’n 88 m³ Nederlands aardgas (31,65 MJ per m³). Bij €0,45 per m³ is dat zo’n €40 per ton.',
          ],
          why: [
            'Het water moet van voedingswatertemperatuur tot stoom, en die energie komt uit brandstof waarvan de ketel maar een deel in de stoom krijgt. Delen door het rendement geeft wat je inkoopt, maal de prijs wat je betaalt.',
          ],
          simpler: [
            'Denk aan een geiser die koud leidingwater warm maakt. Wat je aan gas verbruikt, hangt af van hoe koud het water begon, hoe warm het moet worden en hoeveel warmte de geiser zelf verliest. Stoom maken is dat, alleen met veel hogere temperaturen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'boilerhouse',
          title: 'Verliezen in het ketelhuis',
          teach: [
            'In het ketelhuis is het rookgasverlies het grootst: warmte die met de uitlaatgassen weggaat. Een economiser wint daar een deel van terug. De spui, het aflaten van ingedikt ketelwater, kost nog een paar procent.\n\nEen ketel die bij lage last aan en uit pendelt, verspilt ook: bij elke herstart spoelt koude lucht de hete vuurhaard door, en de mantelverliezen blijven bij elke last gelijk. Het ketelrendement is het deel van de brandstofenergie dat in de stoom terechtkomt.',
          ],
          why: [
            'Het verbrandingsgas moet heet de schoorsteen uit en neemt dus altijd warmte mee. Bij lage last pendelt de ketel aan en uit, en elke herstart spoelt de hete vuurhaard door met koude lucht, terwijl de mantel evenveel warmte blijft verliezen.',
          ],
          simpler: [
            'Denk aan een open haard. De warmte van de vlammen verwarmt de kamer, maar een groot deel gaat met de hete rook de schoorsteen uit. Telkens als je de haard opnieuw aansteekt, trekt koude lucht erdoor en koelt de haard af.',
          ],
          ask: ['r3'],
        },
        {
          id: 'distribution',
          title: 'Verliezen in de distributie',
          teach: [
            'In de distributie: lekken, kapotte condenspotten, kale leidingen en afsluiters die warmte aan de hal afgeven, en dode einden (dead legs), ongebruikte aftakkingen die nog warm gehouden worden. Het DOE adviseert condenspotten wekelijks tot maandelijks te testen bij hoge druk, maandelijks tot per kwartaal bij middeldruk en minstens jaarlijks bij lage druk.\n\nHeet condensaat van hoge druk kan naar een flashvat: een tank op lagere druk waar de flashstoom wordt afgescheiden en gebruikt, bijvoorbeeld voor verwarming op lage druk.',
          ],
          why: [
            'Stoom verliest overal waar hij kan: door gaten, door het metaal naar de lucht, en in aftakkingen die niemand gebruikt maar die stoom vullen en laten condenseren. Een flashvat laat heet condensaat op lagere druk koken en benut die stoom.',
          ],
          simpler: [
            'Denk aan een lange tuinslang naar de achtertuin met een paar gaatjes. Aan het eind komt minder water aan dan aan het begin inging, en niemand ziet waar het blijft. In een stoomnet zijn de gaatjes lekken en kapotte potten, en ook kale leiding geeft warmte af.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'return',
          title: 'Condensaatretour',
          teach: [
            'De condensaatretour is het deel van het condensaat dat terugkomt bij de ketel. Elke ton die naar het riool gaat, verliest zijn warmte, zo’n 335 MJ bij 90 °C vergeleken met suppletiewater van 10 °C, plus het water, de chemicaliën voor de behandeling en de lozingsheffing.\n\nSommig condensaat wordt geloosd omdat er product in zou kunnen zitten. Een geleidbaarheids- of troebelheidsmeter kan dan alleen de slechte partijen afvoeren in plaats van alles.',
          ],
          why: [
            'Condensaat is al heet water dat door de ketel is behandeld. Gooi je het weg, dan betaal je opnieuw voor opwarmen vanaf koud water, voor de chemicaliën en voor de lozing. Een meter kan bepalen welk deel schoon is.',
          ],
          simpler: [
            'Denk aan frituurolie. Gooi je de olie na elke portie patat weg en vul je koude olie bij, dan moet je alles opnieuw opwarmen. Filter je de olie alleen waar het nodig is en hergebruik je de rest, dan bespaar je veel.',
          ],
          example: {
            kind: 'faded',
            text: 'Een voedingsfabriek maakt 20.000 ton stoom per jaar. 45% van het condensaat komt terug op 90 °C; suppletiewater komt binnen op 10 °C. Een project kan de retour naar 75% brengen. Ketelrendement 88%, gas 31,65 MJ per m³ voor €0,45, water plus behandeling plus lozing zo’n €3 per ton. Warmte in water: 4,19 kJ per kg per °C. De extra retour is zo’n 6.000 ton per jaar; elke ton komt 80 °C warmer binnen dan suppletiewater, wat zo’n 12 m³ gas scheelt.',
            ask: 'Wat is het project per jaar waard, en wat zet je ertegenover?',
            reveal: 'Gas: zo’n 72.000 m³ per jaar, ruwweg €32.500. Water en behandeling: 6.000 × €3 is zo’n €18.000. Samen zo’n €50.000 per jaar, af te wegen tegen leidingen, pompen en een meter tegen verontreiniging.',
          },
          ask: ['r2'],
        },
        {
          id: 'balance',
          title: 'De stoombalans',
          teach: [
            'Experts maken een stoombalans: geproduceerde stoom tegen verbruikte stoom per afdeling, gemeten, met het gat als verlies. Het onverklaarde gat is vaak groter dan iemand dacht. Nederlandse fabrieken wegen nu ook e-boilers en warmtepompen af tegen gas; de gas- en stroomprijs beslissen.\n\nScherpe vraag: “Wat kost een ton van onze stoom, en hoeveel daarvan bereikt een product?”',
          ],
          why: [
            'Wat de ketel aan stoom maakt, moet ergens aankomen. Meet je elke afdeling afzonderlijk, dan blijft het verschil over als verlies dat niemand wordt toegerekend. Zo wordt een vermoeden een getal en een afdeling.',
          ],
          simpler: [
            'Denk aan een regenton met kraantjes. Je weet hoeveel water erin ging en meet bij elk kraantje wat eruit kwam. Is er minder uitgekomen dan erin ging, dan lekt er ergens iets. Zo vind je het verlies in een stoomnet: wat er niet uit komt, is weg.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “We lozen de helft van ons condensaat omdat er in één leiding product zou kunnen zitten. Zet op die leiding een geleidbaarheidsmeter en haal de rest naar huis.”',
      recall: [
        {
          q: 'Twee fabrieken maken stoom met een gasketel. De ene betaalt per ton stoom veel meer aan gas dan de andere. Welke drie getallen vraag je op om dat verschil te verklaren?',
          options: ['Stoomdruk, leidinglengte en het aantal condenspotten', 'Warmte per kilo stoom, ketelrendement en gasprijs', 'Waterprijs, de gebruikte chemicaliën en lozingskosten', 'Ketelgrootte, bedrijfsuren en het aantal ketels'],
          answer: 'Warmte per kilo stoom, ketelrendement en gasprijs',
          why: 'Volg de euro. Eerst: hoeveel warmte moet er in elke kilo water? Dan: hoeveel gaat er in de ketel verloren, want daarvoor moet je extra gas verbranden. Dat is het rendement. En dan: wat kost dat gas? Condenspotten en draaiuren bepalen hoeveel stoom je nodig hebt, niet wat een ton kost.',
        },
        {
          q: 'Een fabriek heeft 400 condenspotten die al vier jaar niemand heeft getest. Wat verwacht je ongeveer aan defecte potten?',
          options: ['Waarschijnlijk is er niets mis, want condenspotten zijn robuust', 'Waarschijnlijk is zo’n 15 tot 30% defect: testen loont', 'Waarschijnlijk is zo’n 1 tot 2% defect: een enkele pot', 'Waarschijnlijk is meer dan de helft defect'],
          answer: 'Waarschijnlijk is zo’n 15 tot 30% defect: testen loont',
          why: 'Het Amerikaanse DOE noemt 15 tot 30% defecte potten voor systemen die drie tot vijf jaar niet onderhouden zijn. Condenspotten gaan stilletjes stuk, dus zonder testprogramma merkt niemand het.',
        },
        {
          q: 'Stoom wordt na gebruik weer heet water: condensaat. Een fabriek stuurt maar 30% terug naar de ketel. De rest gaat het riool in, uit angst dat er product in zit. Wat is de beste volgende stap?',
          options: ['Het condensaat terugsturen en het risico op product accepteren', 'De druk in de ketel verhogen om de verloren warmte goed te maken', 'Schone stromen terugsturen en een meter zetten op de stromen met risico', 'Een grotere waterbehandeling kopen om de ketel met vers water te vullen'],
          answer: 'Schone stromen terugsturen en een meter zetten op de stromen met risico',
          why: 'Bij veel verbruikers kan er helemaal geen product bij het condensaat komen; dat water is heet, schoon en al betaald. Waar het wel kan, laat een meter alleen het vervuilde deel weglopen. Alles zomaar terugsturen is gevaarlijk: product in de ketel kan de ketel beschadigen.',
        },
        {
          q: 'Een stoomketel is veel te groot voor de vraag van nu. Hij slaat elke paar minuten aan en weer af. Voor elke start blaast een ventilator de vuurhaard schoon met koude lucht. Waarom kost dit extra gas?',
          options: ['Een start kost meer gas dan een heel uur branden', 'De stoom wordt te nat om nog mee te kunnen verwarmen', 'De veiligheidsklep laat bij het starten stoom ontsnappen', 'Bij het schoonblazen verdwijnt warmte door de schoorsteen'],
          answer: 'Bij het schoonblazen verdwijnt warmte door de schoorsteen',
          why: 'Schoonblazen is er voor de veiligheid: er mag geen gas zijn achtergebleven. Dat sla je dus nooit over. Wel kun je zorgen dat de ketel minder vaak start, bijvoorbeeld met een kleinere ketel bij weinig vraag. Ook de buitenkant blijft warmte verliezen, hoe weinig stoom je ook maakt.',
        },
        {
          q: 'Je loopt met vijf mensen langs de stoomleidingen van een fabriek, op zoek naar warmte die verloren gaat. Wie heeft gelijk? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['“Deze aftakking gebruikt niemand, maar hij is heet en kost dus geld”', '“Uit heet condensaat kunnen we bij lagere druk weer stoom halen”', '“Hier stroomt droge stoom, dus een kale leiding kan geen kwaad”', '“De condenspotten op hoge druk moeten we vaker testen”', '“Een kapotte condenspot laat stoom door die we al betaald hebben”'],
          answers: ['“Deze aftakking gebruikt niemand, maar hij is heet en kost dus geld”', '“Uit heet condensaat kunnen we bij lagere druk weer stoom halen”', '“De condenspotten op hoge druk moeten we vaker testen”', '“Een kapotte condenspot laat stoom door die we al betaald hebben”'],
          why: 'Een hete leiding verliest warmte, of de stoom nu nat of droog is en of iemand hem gebruikt of niet. Een kapotte condenspot verliest bij hoge druk meer stoom, dus test je daar vaker. Stoom die uit heet condensaat ontstaat, heet flashstoom en kun je opvangen om mee te verwarmen.',
        },
        {
          q: 'Een fabriek wil weten waar haar stoom blijft: er wordt veel meer geproduceerd dan er bij de afdelingen aankomt. Wat is de beste aanpak?',
          hint: 'Vraag bij elke optie wat je daarna echt weet dat je nu niet weet.',
          options: ['Het ketelrendement van het typeplaatje aannemen en de rest als stoomverbruik zien', 'Stoom per afdeling meten en tegen de productie zetten: het onverklaarde gat is het verlies', 'Een grotere ketel plaatsen, zodat het stoomgat bij de afdelingen niet opvalt', 'De stoomdruk verlagen zodat er minder stoom verloren kan gaan'],
          answer: 'Stoom per afdeling meten en tegen de productie zetten: het onverklaarde gat is het verlies',
          why: 'Een stoombalans zet de geproduceerde stoom tegen de gemeten stoom per afdeling, en het onverklaarde gat is vaak groter dan iemand dacht. Aannames over het rendement verstoppen dat gat in plaats van het te tonen.',
        },
      ],
      practice: [
        {
          q: 'Een energiemanager wil weten hoeveel gasgeld er in een ton stoom zit. Hij begint bij het water dat de ketel in gaat. In welke volgorde rekent hij?',
          kind: 'order',
          items: ['Neem de warmte in de stoom en trek de warmte in het voedingswater af', 'Deel door het ketelrendement voor de brandstofenergie', 'Reken de brandstofenergie om naar m³ gas', 'Vermenigvuldig met de gasprijs voor de kosten per ton'],
          why: 'Water dat al warm de ketel in gaat, hoeft minder warmte te krijgen: daarom trek je dat eerst af. De ketel verliest een deel, dus moet er meer gas in dan er warmte uit komt. Pas als je weet hoeveel energie dat is, kun je het omrekenen naar m³ en dan naar euro’s.',
        },
      ],
      situation: {
        scene: 'Je zit bij een zuivelfabriek. Het stoomverbruik per ton product is in twee jaar 15% gestegen terwijl de productie gelijk bleef. De utilitiesmanager zegt dat de ketel prima is, want hij is door zijn rendementstest gekomen.',
        ask: 'Wat vraag je?',
        model: 'Als de ketel prima is, waar gaat de extra stoom dan heen? Is er een stoombalans per afdeling, met meters? Welk deel van het condensaat komt nu terug, vergeleken met twee jaar geleden? Wanneer zijn de condenspotten voor het laatst doorgelopen, en welk deel was stuk? Zijn er nieuwe dode einden, kale afsluiters of lekken uit recente projecten? Ketelrendement gaat alleen over het ketelhuis; de verliezen zitten misschien verderop.',
        rubric: [
          'Scheidt ketelrendement van verliezen in distributie en gebruik',
          'Vraagt naar een stoombalans, de condensaatretour en de uitkomst van de condenspotronde',
          'Zoekt naar recente veranderingen zoals dode einden, kale afsluiters en lekken',
        ],
      },
      sayIt: 'Leg een financieel manager in 60 seconden uit wat een ton stoom kost en waar die weglekt.',
      terms: [
        { term: 'Ketelrendement', def: 'Het deel van de brandstofenergie dat in de stoom terechtkomt.' },
        { term: 'Rookgasverlies', def: 'Warmte die met de uitlaatgassen uit een ketel weggaat; meestal het grootste verlies.' },
        { term: 'Flashvat', def: 'Een tank op lagere druk waar flashstoom uit heet condensaat wordt afgescheiden en opnieuw gebruikt.' },
        { term: 'Condensaatretour', def: 'Het deel van het condensaat dat terugkomt bij het ketelhuis.' },
        { term: 'Stoombalans', def: 'Geproduceerde tegen verbruikte stoom per afdeling, gemeten; het gat laat de verliezen zien.' },
      ],
    },
    {
      id: 'eng.fluids.audit',
      gist: 'Zoek verspilling in utilities met de weekendtest, bewijs besparing tegen een energiebaseline, en werk in volgorde: vraag verlagen, opwekking verbeteren, bron veranderen.',
      title: 'De rondgang langs de utilities en de energiecase',
      pre: [
        {
          q: 'Een fabriek maakt zelf stoom, perslucht en koeling: de utilities. Het is zaterdag en de productie ligt stil. Welke meting zegt het meest over verspilling daarvan?',
          options: ['Hoeveel vermogen er op het typeplaatje van de ketel staat', 'Hoeveel stoom, perslucht en koeling een gewone werkdag vraagt', 'Hoeveel de energie voor de utilities vorig jaar heeft gekost', 'Hoeveel stoom, perslucht en koeling er nu nog wordt gebruikt'],
          answer: 'Hoeveel stoom, perslucht en koeling er nu nog wordt gebruikt',
          why: 'Als er niets gemaakt wordt, hoort er bijna niets nodig te zijn. Wat de meters dan toch aangeven, gaat dus naar lekken of naar apparaten die zijn blijven aanstaan. Op een werkdag zie je dat niet, omdat het tussen het gewone verbruik verdwijnt. Dezelfde verspilling loopt dan wel door.',
        },
      ],
      parts: [
        {
          id: 'weekend',
          title: 'De weekendtest',
          teach: [
            'Verspilling in de utilities verstopt zich omdat niemand er eigenaar van is. Behandel het als elke verspilling: ga kijken. De weekendtest laat de basislast zien: compressoren die nog laden (lekken, vaak 20 tot 30% van de output in fabrieken zonder lekprogramma; zie Motoren, aandrijvingen en perslucht), stoom die nog stroomt, koelmachines en torenventilatoren die draaien, pompen die voor niks rondpompen.\n\nSchrijf elke vondst op met een schatting van kW en uren.',
          ],
          why: [
            'Zonder productie hoeft niets te draaien, dus alles wat nog verbruikt gaat naar lekken, verlies en vergeten apparaten. Dat blijft verborgen op een werkdag, omdat dan het nuttige verbruik er overheen ligt.',
          ],
          simpler: [
            'Denk aan de watermeter van je huis. Zet je alle kranen dicht en draait de meter toch door, dan lekt er ergens een leiding. Een weekendtest is die meterstand bij gesloten kranen: wat er nog loopt, is verlies.',
          ],
          ask: ['r4'],
        },
        {
          id: 'baseline',
          title: 'De energiebaseline',
          teach: [
            'Besparingen vragen een energiebaseline (Motoren, aandrijvingen en perslucht laat zien hoe je er besparingen mee bewijst): de energie die een fabriek zonder de verandering had gebruikt, gecorrigeerd voor de productie. Een gangbare vorm is een rechte lijn door maanddata: energie = vast deel + variabel deel × tonnen.\n\nHet vaste deel is de basislast, het variabele deel de kWh per ton. Zakt het vaste deel na een lekcampagne, dan zie je dat; een daling die door een drukkere maand wordt gemaskeerd, zie je niet.',
          ],
          why: [
            'Verbruik heeft een deel dat met de productie meegroeit en een deel dat er niet van afhangt. Haal je die uit elkaar met een rechte lijn, dan zie je een daling in het vaste deel, ook in een drukke maand.',
          ],
          simpler: [
            'Denk aan een telefoonabonnement: een vast bedrag plus een tarief per gesprek. Een hogere rekening kan door het vaste bedrag komen of door meer bellen. Wie ze uit elkaar haalt, ziet welk deel is gedaald.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'priority',
          title: 'Prioriteren en terugverdientijd',
          teach: [
            'Prioriteer op geld en moeite, en in de goede volgorde: eerst de vraag verlagen (uitzetten, lekken dichten, drukken en temperaturen omlaag), dan de opwekking efficiënt maken, dan de bron veranderen.\n\nDe terugverdientijd, investering gedeeld door de jaarlijkse kasbesparing, is de gangbare eerste zeef; Kostprijs en investeringen behandelt NPV en de rest. Dicht lekken voordat je een nieuwe compressor of ketel dimensioneert, anders koop je capaciteit voor verliezen.',
          ],
          why: [
            'Elke kWh die je niet vraagt, hoef je niet op te wekken, te distribueren en te koelen. Een maatregel vooraan de keten werkt dus door in alles erna. Wie eerst de bron dimensioneert, koopt capaciteit voor verliezen.',
          ],
          simpler: [
            'Denk aan een zwembad dat water lekt. Je kunt een zwaardere pomp en een groter reservoir kopen om het peil op te houden, of het gat dichten. Dicht je het gat, dan hoef je niets groters te kopen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een weekendronde bij een zuivelfabriek levert vier maatregelen op, elk met een investering en een jaarlijkse kasbesparing: luchtlekken repareren, €4.000 voor €30.000; kapotte condenspotten vervangen, €6.000 voor €25.000; toerenregeling op de koeltorenpompen, €25.000 voor €9.000; een warmtepomp voor het CIP-water, €400.000 voor €60.000. De terugverdientijden zijn zo’n zeven weken, zo’n 0,24 jaar, zo’n 2,8 jaar en zo’n 6,7 jaar. De locatie gebruikt ruim meer dan 25.000 m³ gas per jaar.',
            ask: 'Welke maatregelen halen een eerste check op vijf jaar, en in welke volgorde pak je ze aan?',
            reveal: 'De eerste drie halen een check op vijf jaar, dus vallen waarschijnlijk onder de energiebesparingsplicht; bevestig dat met de wettelijke methode en prijzen. Doe lekken en condenspotten eerst: die verkleinen ook de warmte- en luchtvraag waarop de warmtepomp en de regelingen gedimensioneerd worden.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'law',
          title: 'De energiebesparingsplicht',
          teach: [
            'In Nederland geldt de energiebesparingsplicht voor locaties die per jaar 50.000 kWh elektriciteit of 25.000 m³ aardgas (of het equivalent) of meer gebruiken. Zij moeten alle maatregelen nemen met een terugverdientijd van vijf jaar of minder, berekend met een wettelijk vastgelegde methode en prijzen. Een verruiming naar zeven jaar vanaf 2027 is voorgesteld, dus check RVO (Rijksdienst voor Ondernemend Nederland).\n\nZe rapporteren elke vier jaar, met de Erkende maatregelenlijst van RVO met geaccepteerde maatregelen per sector.',
            'Locaties vanaf 10 miljoen kWh of 170.000 m³ gas per jaar hebben mogelijk ook een aparte onderzoeksplicht: een energieonderzoek naar hun processen.',
          ],
          why: [
            'De regel vraagt alleen wat zich snel terugverdient, zodat niemand er financieel slechter van wordt. Een vaste terugverdientijd laat bedrijven niet zelf kiezen wat ze meenemen, en vaste prijzen en een lijst maken het controleerbaar.',
            'Grote verbruikers hebben veel meer te winnen en meer processen waarin verspilling zit, dus voor hen is een algemene lijst niet genoeg. Een onderzoek gaat na waar hun energie echt blijft, in plaats van alleen standaardmaatregelen af te vinken.',
          ],
          simpler: [
            'Denk aan een regel voor huiseigenaren: doe de verbeteringen die zich snel terugbetalen, zoals isolatieglas of spouwmuurisolatie. De eigenaar betaalt niets extra’s, want de besparing dekt de kosten. Alleen maatregelen die zich pas na lange tijd terugbetalen, hoeven niet.',
            'Denk aan school. Voor een klein vak volstaat een korte toets. Voor een groot vak met veel stof is een uitgebreid examen nodig, omdat een korte toets niet laat zien waar de gaten zitten.',
          ],
          ask: ['r2'],
        },
        {
          id: 'stick',
          title: 'Besparingen laten blijven',
          teach: [
            'Experts weten dat besparingen wegzakken: een gedicht lek komt terug, een klep gaat weer dicht. Besparingen blijven met een eigenaar, een dagelijkse of wekelijkse kWh per ton op het bord, en een controle in de routine.\n\nVoorkom dubbeltellingen tussen projecten die dezelfde kWh claimen. Scherpe vraag: “Wie kijkt elke week naar het getal van deze utility, en wat doet die als het stijgt?”',
          ],
          why: [
            'Een gerepareerd lek is niet blijvend: slangen slijten, kleppen worden weer dichtgedraaid en nieuwe lekken ontstaan. Zonder iemand die het getal volgt, drijft het verbruik terug naar waar het was. Een eigenaar en een zichtbaar cijfer houden de aandacht erop.',
          ],
          simpler: [
            'Denk aan een tuin. Je wiedt de tuin en het ziet er mooi uit, maar onkruid groeit door. Zonder iemand die regelmatig kijkt, staat de tuin binnen korte tijd weer vol.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Zaterdagochtend, niks draait, en de fabriek trekt nog een derde van haar doordeweekse last. Dat is onze eerste projectenlijst.”',
      recall: [
        {
          q: 'Een toerenregeling kost €18.000 en bespaart €9.000 per jaar aan stroom. Hoe bereken je de terugverdientijd van die maatregel?',
          hint: 'Probeer het met de twee bedragen uit de vraag: welke bewerking geeft een aantal jaren dat kan kloppen?',
          options: ['De jaarlijkse kasbesparing gedeeld door de investering', 'De investering vermenigvuldigd met de levensduur van de maatregel', 'De investering gedeeld door de jaarlijkse kasbesparing', 'De besparing in kWh gedeeld door het aantal bedrijfsuren'],
          answer: 'De investering gedeeld door de jaarlijkse kasbesparing',
          why: '€18.000 gedeeld door €9.000 per jaar is 2 jaar: dan is het geld terug. Draai je de deling om, dan krijg je 0,5, en dat is het deel dat je per jaar terugkrijgt. Let op: de terugverdientijd zegt niets over wat de maatregel daarna nog oplevert.',
        },
        {
          q: 'Een fabriek legt haar energiebaseline vast als energie = vast deel + variabel deel × ton. Een lekcampagne haalt persluchtlekken weg die de hele dag liepen, ongeacht de productie. Welk deel van de baseline moet dalen?',
          options: ['Het variabele deel, de kWh per ton', 'Het vaste deel, de basislast', 'Het vaste en het variabele deel, met hetzelfde aandeel', 'Geen van beide: de besparing zie je in het totale verbruik'],
          answer: 'Het vaste deel, de basislast',
          why: 'Lekken lopen ongeacht de productie, dus ze zitten in het vaste deel, de basislast. Een daling daar is zichtbaar; een daling in het totale verbruik kan door een drukkere maand verborgen raken.',
        },
        {
          q: 'De energiebesparingsplicht geldt voor locaties met bepaalde milieubelastende activiteiten, als ze per jaar minstens 50.000 kWh stroom of 25.000 m³ aardgas gebruiken. Vier bedrijven hebben zo’n activiteit. Welk bedrijf valt onder de plicht?',
          hint: 'Er zijn twee drempels, een voor elektriciteit en een voor gas. Moet een locatie beide halen, of is één genoeg?',
          options: ['40.000 kWh stroom en 30.000 m³ gas per jaar', '30.000 kWh stroom en 15.000 m³ gas per jaar', '45.000 kWh stroom en 20.000 m³ gas per jaar', '20.000 kWh stroom en 10.000 m³ gas per jaar'],
          answer: '40.000 kWh stroom en 30.000 m³ gas per jaar',
          why: 'Het woordje “of” beslist: één grens halen is genoeg. Met 30.000 m³ gas zit de locatie boven de gasgrens, ook al blijft de stroom eronder. Een locatie die bij allebei net onder de grens blijft valt er niet onder; de twee getallen tel je niet bij elkaar op.',
        },
        {
          q: 'In een fabriek lekt perslucht, is de stoomketel oud en wil de directie van het gas af. Alles moet een keer gebeuren. In welke volgorde werk je?',
          options: ['Eerst een andere energiebron, dan zuiniger opwekken, dan minder gebruiken', 'Eerst zuiniger opwekken, dan minder gebruiken, dan een andere energiebron', 'Eerst minder gebruiken, dan zuiniger opwekken, dan een andere energiebron', 'Eerst een andere energiebron, dan minder gebruiken, dan zuiniger opwekken'],
          answer: 'Eerst minder gebruiken, dan zuiniger opwekken, dan een andere energiebron',
          why: 'Wat je niet verbruikt, hoef je ook niet op te wekken. Koop je eerst een nieuwe ketel of warmtepomp, dan is die te groot zodra de lekken dicht zijn. Minder gebruiken is meestal ook het goedkoopst: uitzetten en lekken dichten kost weinig. Een ketel die het begeeft, kan natuurlijk niet wachten.',
        },
        {
          q: 'Een fabriek meet op zaterdag, terwijl de productie stil ligt, wat er aan energie wordt gebruikt. Welke bevindingen wijzen op verspilling? Kies alles wat past.',
          kind: 'all',
          options: ['Het verbruik per ton product bij volle productie', 'Persluchtcompressoren die nog laden door lekken', 'Stoom die nog stroomt, bijvoorbeeld door lekken of kapotte potten', 'De terugverdientijd van een maatregel', 'Koelmachines en torenventilatoren die nog draaien'],
          answers: ['Persluchtcompressoren die nog laden door lekken', 'Stoom die nog stroomt, bijvoorbeeld door lekken of kapotte potten', 'Koelmachines en torenventilatoren die nog draaien'],
          why: 'De weekendtest laat de basislast zien: wat draait terwijl er niets gemaakt wordt. Het verbruik per ton en de terugverdientijd vragen productie of een berekening, en volgen later.',
        },
        {
          q: 'Een lekcampagne bespaarde vorig jaar veel perslucht, maar dit jaar loopt het verbruik weer op. Wat is de beste eerste vraag?',
          kind: 'best',
          options: ['Moeten we een nieuwe lekdetectiecampagne starten?', 'Wie kijkt wekelijks naar dit getal, en wat doet die als het stijgt?', 'Welke maatregel heeft de langste terugverdientijd?', 'Hoeveel kost de volgende compressor als het verbruik zo blijft stijgen?'],
          answer: 'Wie kijkt wekelijks naar dit getal, en wat doet die als het stijgt?',
          close: 'Moeten we een nieuwe lekdetectiecampagne starten?',
          why: 'De campagne werkte, maar het verbruik loopt terug: dan ontbreekt de borging. Een besparing blijft alleen met een eigenaar, een getal op het bord en een vaste controle. Een nieuwe campagne is goed als die er al zijn en het getal toch stijgt; anders begint hetzelfde verval opnieuw.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek zoekt naar energieverspilling en wil laten zien wat maatregelen opleveren. In het plan staan vier begrippen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Energiebaseline', 'De energie die zonder de verandering was gebruikt, gecorrigeerd voor productie'],
            ['Basislast', 'Het vaste deel van het verbruik, ook bij stilstand'],
            ['Terugverdientijd', 'Investering gedeeld door de jaarlijkse kasbesparing'],
            ['Weekendtest', 'Meting bij stilstaande productie die verborgen verbruik laat zien'],
          ],
          why: 'Stel dat je lekken dicht. Door drukte stijgt het totale verbruik toch. De baseline laat dan zien dat het zonder jou nog hoger was geweest. In het weekend, als alles stilstaat, zie je de basislast en dus waar nog iets te halen valt. De terugverdientijd helpt kiezen wat je eerst doet.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf dat volgend jaar moet rapporteren voor de energiebesparingsplicht. De vestigingsmanager vraagt je om in twee dagen “de quick wins te vinden”.',
        ask: 'Hoe pak je die twee dagen aan, en waar vraag je om?',
        model: 'Mag ik de maandelijkse energie- en productiedata van twee jaar zien, om een baseline te trekken en de basislast te zien? Kunnen we zaterdag een ronde doen met de productie stil, en daarbij perslucht, stoom en stroom meten? Welke utilities hebben meters en eigenaars? Ik zet elke vondst op een lijst met kW, uren, investering en terugverdientijd, check die tegen de Erkende maatregelenlijst, en zet vraagverlaging zoals lekken en condenspotten vooraan.',
        rubric: [
          'Vraagt om energie- en productiedata voor een baseline en de basislast',
          'Plant een weekendronde langs perslucht, stoom, koeling en stroom',
          'Rangschikt vondsten op terugverdientijd en checkt de plicht en de maatregelenlijst',
        ],
      },
      sayIt: 'Leg een vestigingsmanager in 60 seconden uit wat de Nederlandse energiebesparingsplicht vraagt en hoe een weekendronde verspilling in de utilities vindt.',
      terms: [
        { term: 'Basislast', def: 'Het vermogen dat wordt opgenomen als er niks wordt gemaakt.' },
        { term: 'Energiebaseline', def: 'Een model van het energieverbruik in een referentieperiode, waarmee je voorspelt wat de fabriek later zou hebben gebruikt; het verschil is de besparing.' },
        { term: 'Terugverdientijd', def: 'Investering gedeeld door de jaarlijkse kasbesparing.' },
        { term: 'Energiebesparingsplicht', def: 'Nederlandse regel: locaties vanaf 50.000 kWh elektriciteit of 25.000 m³ gas per jaar moeten alle maatregelen nemen die zich in vijf jaar of minder terugverdienen (zeven jaar vanaf 2027 is voorgesteld), en elke vier jaar rapporteren.' },
        { term: 'Erkende maatregelenlijst', def: 'De lijst van RVO met geaccepteerde energiebesparende maatregelen per sector, gebruikt voor de plicht.' },
      ],
    },
  ],
};
