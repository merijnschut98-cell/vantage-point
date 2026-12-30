// eng.joining (NL): Lassen en verbinden: MIG/MAG en TIG, puntlassen, lasfouten, inspectie, boutverbindingen, lijmen en klinken.
export default {
  lessons: [
    {
      id: 'eng.joining.arc',
      gist: 'Booglassen smelt de randen met een elektrische boog; MIG/MAG is snel, TIG langzamer maar schoon en precies, en beschermgas houdt de lucht weg.',
      film: 'eng.joining.arc',
      figure: 'eng.joining.mig',
      title: 'MIG/MAG- en TIG-lassen',
      pre: [
        {
          q: 'Lassen met een draad die vanzelf wordt aangevoerd heet soms MIG en soms MAG. De machine en de draad zijn ongeveer gelijk. De G staat voor gas. Waarin verschillen de twee?',
          options: [
            'In hoe dik de draad in de toorts is',
            'In wie er last: een mens of een robot',
            'In het gas dat de las beschermt',
            'In de stroom: wissel- of gelijkstroom',
          ],
          answer: 'In het gas dat de las beschermt',
          why: 'De I is van inert: dat gas, zoals argon, doet zelf niets met het smeltbad. Dat is nodig bij aluminium. De A is van actief: een beetje CO₂ maakt de boog rustiger en is goed voor staal.',
        },
      ],
      parts: [
        {
          id: 'arc',
          title: 'De boog en het smeltbad',
          teach: [
            'Booglassen verbindt twee metalen delen door de randen samen te smelten. De warmte komt van een elektrische boog: een doorlopende vonk tussen de elektrode (de draad of staaf waar de stroom door gaat) en het werkstuk, bij zo’n 20 tot 35 volt en 100 tot 400 ampère. Een waterkoker trekt zo’n 10 ampère.\n\nHet gesmolten metaal vormt een gloeiend plasje, het smeltbad, dat stolt tot de las. Extra metaal, het toevoegmateriaal, vult de naad; de delen zelf heten het basismateriaal.',
          ],
          why: [
            'De boog is een stroom die door de lucht springt en daar zo heet wordt dat staal smelt. Het gesmolten metaal van de randen en van de draad loopt samen en stolt tot één stuk.',
          ],
          simpler: [
            'Duw ijsblokjes met hun kanten tegen elkaar en verwarm de rand. Het ijs smelt, loopt in elkaar en vriest vast als één blok. Een las werkt zo: de randen worden vloeibaar, het smeltbad vloeit samen en bij het stollen zit alles vast.',
          ],
          ask: ['r4'],
        },
        {
          id: 'gas',
          title: 'Beschermgas houdt lucht weg',
          teach: [
            'Lucht moet weg blijven van het smeltbad: zuurstof en stikstof laten gasbelletjes achter (porositeit) en maken de las bros. Daarom stroomt er beschermgas uit de toorts, het laspistool, rond het smeltbad, meestal 12 tot 18 liter per minuut.\n\nOp de vloer hoor je het: een goede MAG-boog knettert gelijkmatig, als spek in de pan. Een ploppende boog met veel spatten (rondvliegende metaaldruppels) wijst op verkeerde instellingen of te weinig gas.',
          ],
          why: [
            'Vloeibaar staal neemt gretig zuurstof en stikstof uit de lucht op. Die vormen gasbelletjes en brosse plekjes in de las, dus een gasstroom moet het bad afsluiten tot het gestold is.',
          ],
          simpler: [
            'Boven een winkeldeur hangt soms een luchtgordijn: een straal lucht die de buitenlucht tegenhoudt. Het beschermgas doet dat rond het smeltbad. Zolang de straal blijft staan, komt er geen lucht bij, en breekt de straal, dan dringt alles naar binnen.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'migmag',
          title: 'MIG en MAG met draad',
          teach: [
            'MIG/MAG: een draad van 0,8 tot 1,2 mm dik wordt continu van een haspel door de toorts geduwd; de draad is elektrode én toevoegmateriaal. MAG (metal active gas) is voor staal: argon met 8 tot 20% CO₂, vaak 82% argon en 18% CO₂. Het CO₂ is actief: het reageert in de boog, zodat de las dieper en rustiger in het staal smelt.\n\nMIG (metal inert gas) gebruikt zuiver argon, dat nergens mee reageert, voor aluminium. MIG/MAG is snel en goed te automatiseren: lasrobotcellen voor auto-onderdelen, frames en aanhangwagens.',
          ],
          why: [
            'De draad wordt steeds nagevoerd, voert de stroom en smelt als vulmetaal in het bad. Actief gas zoals CO₂ reageert in de boog en geeft diepe inbranding in staal, inert argon reageert nergens mee en past bij aluminium.',
          ],
          simpler: [
            'Een naaimachine trekt steeds nieuwe draad van de klos, en dezelfde machine werkt met elke soort garen. Zo voert een MIG/MAG-machine de draad door, en het gas bepaalt hoe de boog zich gedraagt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'tig',
          title: 'TIG met wolfraam en staaf',
          teach: [
            'TIG: een puntige elektrode van wolfraam, een metaal dat pas rond 3.400 °C smelt en dus vast blijft; een losse lasstaaf die de lasser met de hand in het smeltbad dipt, en zuiver argon. De lasser regelt de warmte met een voetpedaal. Het is langzamer, vaak drie tot vijf keer, maar schoon en precies.\n\nTIG gebruik je voor rvs-leidingen (roestvast staal) in voeding en farma, dunne plaat, aluminium en de grondlaag: de eerste laag onderin een pijplas. Een goede TIG-lasser is schaars en goed betaald.',
          ],
          why: [
            'De wolfraamelektrode smelt niet af, dus de boog levert alleen warmte. De lasser voegt metaal zelf toe met een staaf en stuurt de warmte met een pedaal: dat is traag, maar je beheerst elk detail.',
          ],
          simpler: [
            'Een schilder met een fijn penseel gaat langzamer dan met een roller, maar de rand wordt strak en netjes. TIG is dat penseel: je werkt traag met je handen en een voetpedaal, en krijgt daarvoor een schone, precieze las.',
          ],
          ask: ['r1'],
        },
        {
          id: 'heat',
          title: 'Warmte per millimeter las',
          teach: [
            'Booglasenergie is de warmte per millimeter las, in kJ/mm (kilojoule per mm): volt × ampère × 60 / (lassnelheid × 1.000), met de lassnelheid, hoe snel de toorts langs de naad gaat, in mm per minuut. De warmte-inbreng is booglasenergie maal het deel van de warmte dat echt in het werkstuk komt: 0,8 voor MAG, 0,6 voor TIG.\n\nTe veel warmte laat het werkstuk kromtrekken en verbreedt de WBZ, de warmtebeïnvloede zone: staal naast de las dat heet werd en verzwakte. Te weinig en de las smelt niet in.',
          ],
          why: [
            'De boog levert steeds dezelfde warmte per seconde. Gaat de toorts langzamer, dan zakt die warmte in een korter stuk naad en wordt het staal daar heter en breder verhit.',
          ],
          simpler: [
            'Beweeg een strijkijzer langzaam over een shirt, dan wordt de stof heet, en blijft het te lang liggen, dan verschroeit de stof. Gaat het te snel, dan merk je niets. Een las wil net genoeg warmte: te veel trekt krom, te weinig smelt niet in.',
          ],
          ask: ['r0'],
        },
        {
          id: 'robot',
          title: 'Poreuze lassen in de robotcel',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een robot MAG-last een beugel op 24 V, 220 A en een lassnelheid van 400 mm per minuut. Booglasenergie = 24 × 220 × 60 / (400 × 1.000) = 0,79 kJ/mm. Maal het MAG-rendement van 0,8 geeft een warmte-inbreng van 0,63 kJ/mm, binnen de 0,5 tot 0,9 kJ/mm die de lasmethode (het vastgelegde recept voor deze las) toestaat.\n\nOp dinsdag raakt de gasslang achter de robot geknikt en zakt het gasdebiet van 15 naar 5 liter per minuut. Binnen een uur zitten de lassen vol poriën (gasbelletjes).\n\nDe oplossing: een gasdebietsensor die de robot stopt zodra het debiet onder de 10 liter per minuut zakt.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is porositeit, gasbelletjes, over de hele naad. Check eerst het gas: het debiet, het gasmondstuk (het koperen kapje dat het gas richt), tocht van de deur. Negen van de tien keer is het het gas.”',
      recall: [
        {
          q: 'Een stalen plaat is na het lassen krom getrokken en de zone naast de las is breed. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'Het beschermgas was inert in plaats van actief',
            'De lasdraad was te dun voor de toorts',
            'Er ging te veel warmte per millimeter las in',
            'De las is te snel gestold',
          ],
          answer: 'Er ging te veel warmte per millimeter las in',
          why: 'Hoe meer warmte er per millimeter in gaat, hoe breder de strook staal die heet wordt. Bij het afkoelen krimpt die hele strook en trekt de plaat krom. Sneller lassen of minder stroom houdt de strook smal.',
        },
        {
          q: 'Een zuivelfabriek laat een melkleiding van rvs lassen. Aan de binnenkant mogen geen spatten zitten, want daar blijft melk achter. Welke manier van lassen kies je?',
          options: ['MAG: de draad komt vanzelf aan en het gaat snel', 'TIG: langzaam, met een losse lasstaaf in de hand', 'Puntlassen: twee platen op één plek aan elkaar', 'Gevulde draad: met een poeder dat de las beschermt'],
          answer: 'TIG: langzaam, met een losse lasstaaf in de hand',
          why: 'Bij TIG regelt de lasser de warmte en de lasstaaf los van elkaar. Dat kost tijd, maar het spat niet en de binnenkant wordt glad. Zo vinden bacteriën geen plek om te groeien. MAG en gevulde draad gaan sneller, maar geven spatten. Puntlassen is voor platen, niet voor een dichte leiding.',
        },
        {
          q: 'Uit de toorts van een lasser stroomt tijdens het lassen gas rond de boog. Wat is de belangrijkste taak van dat gas?',
          hint: 'Het smeltbad is vloeibaar en gloeiend heet. Waartegen zou het bescherming nodig kunnen hebben?',
          options: [
            'De toorts koelen',
            'Lasmetaal aan het smeltbad toevoegen',
            'Het werkstuk schoonmaken voor het lassen',
            'De lucht weghouden van het smeltbad',
          ],
          answer: 'De lucht weghouden van het smeltbad',
          why: 'Vloeibaar metaal neemt makkelijk zuurstof en stikstof uit de lucht op. Dan komen er gasbelletjes in de las en wordt hij bros. Het gas duwt de lucht weg tot het metaal gestold is.',
        },
        {
          q: 'Je last aluminium met een draad en een beschermgas. Vloeibaar aluminium reageert heel snel met zuurstof en laat dan harde huidjes in de las achter. Welk gas kies je?',
          options: ['Argon', 'Zuiver CO₂', 'Argon met 18% CO₂', 'Zuurstof'],
          answer: 'Argon',
          why: 'Argon reageert nergens mee en houdt de lucht weg. In CO₂ zit ook zuurstof, en die komt in de hitte van de boog vrij. Bij staal kan een beetje daarvan geen kwaad, bij aluminium wel. Lassen met een inert gas heet MIG.',
        },
        {
          q: 'Je staat met een laskap op naast een lasser. Hij noemt vier dingen waar hij mee werkt. Wat is elk?',
          kind: 'match',
          pairs: [
            ['Elektrode', 'De draad of staaf waar de stroom doorheen gaat'],
            ['Smeltbad', 'Het plasje gesmolten metaal dat stolt tot de las'],
            ['Toevoegmateriaal', 'Extra metaal dat de naad vult'],
            ['Basismateriaal', 'De delen die je aan elkaar last'],
          ],
          why: 'De stroom loopt door de elektrode en maakt een boog. Die smelt de rand van de delen en het toevoegmateriaal samen tot het smeltbad. Stolt dat, dan heb je een las. Bij MAG is de draad elektrode en toevoegmateriaal tegelijk.',
        },
        {
          q: 'Een handlasser last MAG in een open hal. Zodra de grote deur openstaat ploft de boog en zitten er gasbelletjes in de las. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'De draad is te dik voor de machine',
            'Tocht blaast het beschermgas weg',
            'De lasser last te langzaam',
            'De wolfraamelektrode is versleten',
          ],
          answer: 'Tocht blaast het beschermgas weg',
          why: 'Een tochtstroom duwt het beschermgas weg, waarna lucht bij het smeltbad komt. Zuurstof en stikstof laten gasbelletjes achter en laten de boog ploffen.',
        },
      ],
      practice: [
        {
          q: 'Bij MAG-lassen blaast de toorts gas over de las, zodat er geen lucht bij het vloeibare staal komt. Aan welke dingen merk je dat er te weinig gas is? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het lassen knalt en spettert',
            'Er zitten gasbelletjes in de las',
            'Het lassen knettert gelijkmatig, als spek in de pan',
            'De las breekt snel, want er is lucht in het staal gekomen',
            'Het lassen geeft een gladde, gelijkmatig brede naad',
          ],
          answers: [
            'Het lassen knalt en spettert',
            'Er zitten gasbelletjes in de las',
            'De las breekt snel, want er is lucht in het staal gekomen',
          ],
          why: 'Zonder gas komt er lucht bij het vloeibare staal. Die stolt mee als belletjes en maakt de las bros, en de vlamboog wordt onrustig. Een gelijkmatig geluid en een gladde, even brede las horen juist bij een goede instelling.',
        },
      ],
      situation: {
        scene: 'Je bent bij een aanhangwagenbouwer. Sinds november is de porositeit (gasbelletjes in de las) in de handmatige MAG-lassen verdubbeld. De lascoördinator wijt het aan een nieuwe partij lasdraad.',
        ask: 'Wat vraag je voordat de draadleverancier de schuld krijgt?',
        model: 'Waar komen de poreuze lassen vandaan: welke lascabines, bij welke deuren? In de winter gaan de deuren open voor heftrucks en blaast de tocht het gas weg. Op welk gasdebiet staat het, en wanneer zijn de gasmondstukken voor het laatst van spatten ontdaan? En komt het staal koud en nat binnen van de buitenopslag? Als de porositeit de plek volgt en niet de draadpartij, ligt het niet aan de draad.',
        rubric: [
          'Vraagt waar de fouten ontstaan, op zoek naar tocht',
          'Vraagt naar gasdebiet en de staat van de gasmondstukken',
          'Denkt aan vocht op koud materiaal voordat de draad de schuld krijgt',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden het verschil uit tussen MIG/MAG en TIG en waar je welke gebruikt.',
      terms: [
        {
          term: 'MIG/MAG',
          def: 'Booglassen met een draad die continu wordt aangevoerd en ook het toevoegmateriaal is; inert gas (MIG, voor aluminium) of actief gas (MAG, voor staal).',
        },
        {
          term: 'TIG',
          def: 'Booglassen met een wolfraamelektrode die niet afsmelt en een losse lasstaaf, met de hand toegevoegd.',
        },
        {
          term: 'Smeltbad',
          def: 'Het plasje gesmolten metaal onder de boog dat stolt tot de las.',
        },
        {
          term: 'Beschermgas',
          def: 'Gas dat uit de toorts stroomt en de lucht weghoudt van het smeltbad.',
        },
        {
          term: 'Booglasenergie',
          def: 'Warmte per mm las: volt × ampère × 60 / (lassnelheid × 1.000), in kJ/mm.',
        },
        {
          term: 'WBZ',
          def: 'Warmtebeïnvloede zone (Engels: HAZ): het metaal naast de las dat heet werd en veranderde, vaak zwakker of brosser.',
        },
      ],
    },
    {
      id: 'eng.joining.weldparams',
      gist: 'De lassnelheid is de sterkste knop: halveer je die bij gelijke volt en ampère, dan verdubbelt de warmte-inbreng.',
      figure: 'eng.joining.mig',
      title: 'Lasparameters: draad, spanning en snelheid',
      pre: [
        {
          q: 'Bij MAG-lassen smelt een draad in de boog. Een lasser laat die draad sneller aanvoeren. De machine zorgt dat hij toch wegsmelt. Wat stijgt daarvoor vooral?',
          hint: 'Meer draad per minuut moet ook allemaal smelten. Waar komt de warmte daarvoor vandaan?',
          options: ['De stroom, in ampère', 'De hoeveelheid gas, in liters', 'De snelheid van de toorts', 'De dikte van de draad'],
          answer: 'De stroom, in ampère',
          why: 'Meer draad per minuut vraagt meer warmte om te smelten, en die levert de machine met meer stroom. De spanning houdt ze vast. Wil je bij MAG dus meer of minder ampère, dan draai je aan de draadsnelheid.',
        },
      ],
      parts: [
        {
          id: 'knobs',
          title: 'De vier knoppen van MAG',
          teach: [
            'Een MAG-lasser heeft vier knoppen: de draadsnelheid (meters draad per minuut de toorts in), de spanning, de lassnelheid (hoe snel de toorts langs de naad gaat) en de vrije draadlengte (stick-out): het stukje draad tussen contactbuis (het koperen buisje dat de stroom op de draad zet) en boog, zo’n 10 tot 20 mm.\n\nDe stroombron houdt de spanning vast en de stroom volgt de draad: meer draad per minuut trekt meer ampère. Lassers zeggen “draad omhoog” voor meer stroom. De spanning bepaalt de booglengte: hoger is langer, breder en platter.',
          ],
          why: [
            'De stroombron houdt de spanning vast en laat de stroom de draad volgen. Meer draad per minuut trekt dus meer stroom, en de spanning bepaalt hoe lang en breed de boog staat.',
          ],
          simpler: [
            'Een waterkraan op vaste druk geeft meer water naarmate je hem verder opendraait. De draadsnelheid is die kraan voor de stroom: meer draad per minuut, meer stroom. De spanning is de druk die bepaalt hoe de straal loopt.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'transfer',
          title: 'Hoe het metaal overgaat',
          teach: [
            'Hoe het metaal van de draad naar het smeltbad gaat, heet de druppelovergang (metal transfer). Bij lage instellingen krijg je een kortsluitboog: de draad tikt tientallen keren per seconde in het smeltbad. Weinig warmte, dus goed voor dunne plaat en lassen in positie, tegen de wand of boven het hoofd.\n\nBij hoge stroom en argonrijk gas krijg je een sproeiboog: een fijne straal druppeltjes, diepe inbranding en veel lasmetaal, maar alleen vlak of horizontaal. Moderne machines hebben ook een pulsboog (pulsed arc), die tussen hoog en laag wisselt.',
          ],
          why: [
            'Bij lage instelling raakt de draad het bad en schiet de stroom de draadpunt steeds los, met weinig warmte. Bij hoge stroom en argonrijk gas is de boog zo heet dat een fijne druppelstraal loskomt.',
          ],
          simpler: [
            'Laat honing van een lepel druipen en het valt in losse, trage druppels. Kantel de lepel verder en het loopt als een gestage draad. De kortsluitboog is het druipen, rustig en zacht; de sproeiboog is de draad, gestaag en diep.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'speed',
          title: 'Lassnelheid en warmte-inbreng',
          teach: [
            'De warmte-inbreng is de booglasenergie, de warmte per mm las, maal het rendement van het proces: 0,8 voor MAG, 0,6 voor TIG, volgens EN 1011-1. De lassnelheid is de sterkste knop: halveer je de snelheid bij dezelfde volt en ampère, dan verdubbelt de warmte-inbreng.\n\nDe lasmethode geeft een bereik, en de lascoördinator, verantwoordelijk voor de laskwaliteit, controleert dat met een meter of in het robotlog. Meet de spanning dicht bij de boog: lange kabels geven verlies.',
          ],
          why: [
            'Warmte-inbreng is warmte per millimeter naad: dezelfde boogwarmte over minder naad is meer warmte per millimeter. Het rendement houdt rekening met boogwarmte die het werkstuk niet in gaat.',
          ],
          simpler: [
            'Een föhn die je langzaam langs een natte muur beweegt, droogt elke plek flink uit. Ga je snel, dan blijft er veel nat. Lassnelheid werkt net zo: hoe langzamer de toorts, hoe meer warmte op elk stukje naad.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'deposit',
          title: 'Hoeveel lasmetaal per uur',
          teach: [
            'De neersmeltsnelheid is hoeveel kilo lasmetaal er per uur bij komt. Die hangt van drie dingen af: hoe dik de draad is, hoeveel meter draad per minuut de toorts in gaat en hoe zwaar het metaal is. Bij massieve draad gaat een paar procent verloren aan spatten.\n\nDit getal betaalt de productiemanager: het bepaalt hoe lang een meter las duurt. Een grotere las vraagt meer kilo’s, dus meer tijd en meer warmte.',
          ],
          why: [
            'Wat de draad bijdraagt is zijn doorsnede maal de lengte die per minuut binnenkomt, en dat is volume. Volume maal dichtheid geeft gewicht, minus de spatten die niet in de las komen.',
          ],
          simpler: [
            'Met een lijmpistool komt er meer lijm uit naarmate je harder knijpt, en een dikker mondstuk geeft een dikkere streep. Zo bepalen draaddikte en draadsnelheid hoeveel lasmetaal er per uur bij komt, en dus hoe lang een naad duurt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een robot last een hoeklas met een keeldoorsnede van 5 mm (a5) met draad van 1,2 mm op een draadsnelheid van 10 m per minuut. Dat is zo’n 5 kg lasmetaal per uur, na spatverlies. Een a5-hoeklas vraagt zo’n 196 gram lasmetaal per meter, dus de robot haalt een lassnelheid van zo’n 420 mm per minuut.\n\nHet robotlog toont 29 V en 300 A. Dat geeft een warmte-inbreng van ongeveer 1,0 kJ/mm. Zou de productieleider de lassnelheid verhogen zonder de draad mee te laten gaan, dan komt dezelfde hoeveelheid metaal over meer lengte en wordt de las kleiner.',
          },
          ask: ['r0'],
        },
      ],
      said: 'Wat lassers zeggen: “Hij staat op tien meter draad en negenentwintig volt, mooie sproeiboog. Wil je sneller lassen, dan moet de draad omhoog, anders wordt je hoeklas te klein.”',
      recall: [
        {
          q: 'Een bedrijf stapt op dezelfde machine over van draad van 1,0 mm op draad van 1,2 mm, met dezelfde draadsnelheid. Wat gebeurt er met het lasmetaal dat per uur wordt neergelegd?',
          options: [
            'Het blijft gelijk, want de draadsnelheid blijft gelijk',
            'Het hangt van de lassnelheid af, niet van de draad',
            'Het daalt, want de boog moet dikkere draad gaan smelten',
            'Het stijgt, want dikkere draad bevat per meter meer metaal',
          ],
          answer: 'Het stijgt, want dikkere draad bevat per meter meer metaal',
          why: 'Dikkere draad heeft een grotere doorsnede, dus elke meter bevat meer metaal. Bij dezelfde draadsnelheid komt er elke minuut meer metaal in het smeltbad.',
        },
        {
          q: 'De boog van een MAG-lasser brandt in de open lucht boven de plaat. Uit spanning, stroom en lassnelheid weet je hoeveel energie de boog levert. Hoeveel daarvan komt als warmte in het werkstuk?',
          hint: 'Stel je de open boog boven de plaat voor. Waar kan de warmte allemaal heen?',
          options: [
            'De volle boogenergie, want de warmte gaat het werkstuk in',
            'Meer dan dat, omdat de draad extra warmte meebrengt',
            'Minder: ongeveer 80 procent van de boogenergie',
            'Evenveel als bij TIG, want het proces maakt niet uit',
          ],
          answer: 'Minder: ongeveer 80 procent van de boogenergie',
          why: 'Een deel van de warmte verdwijnt in de lucht. Voor MAG rekent de norm EN 1011-1 daarom met 80 procent van de boogenergie. Bij TIG gaat er nog meer verloren: daar is het 60 procent.',
        },
        {
          lintOk: 'Volt en ampère blijven gelijk, dus wie de snelheid vergeet denkt dat de warmte ook gelijk blijft.',
          q: 'Een lasser gaat half zo snel langs de naad: van 400 naar 200 mm per minuut. De stroom en de spanning blijven gelijk. Wat gebeurt er met de warmte die elke millimeter las krijgt?',
          options: [
            'Die halveert',
            'Die blijft gelijk',
            'Die verdubbelt',
            'Die wordt vier keer zo groot',
          ],
          answer: 'Die verdubbelt',
          why: 'De boog geeft per seconde evenveel warmte, maar blijft bij elke millimeter twee keer zo lang. De plaat wordt dus heter en trekt sneller krom. Trager lassen lijkt zorgvuldig, maar is niet vanzelf beter.',
        },
        {
          q: 'Een lasser moet plaat van 1,5 mm dun lassen, rechtop tegen een wand. Het gesmolten metaal kan door de plaat zakken of naar beneden lopen. Welke boog kiest hij?',
          options: [
            'Een hete boog die diep inbrandt (sproeiboog)',
            'Een koele boog met een klein smeltbad (kortsluitboog)',
            'Een onrustige boog met grote druppels',
            'Dat maakt bij dunne plaat weinig uit',
          ],
          answer: 'Een koele boog met een klein smeltbad (kortsluitboog)',
          why: 'Met weinig warmte blijft het smeltbad klein en stolt het snel, dus het loopt niet weg en de plaat brandt niet door. De draad tikt dan steeds even in het smeltbad: de kortsluitboog. De hete sproeiboog is voor dikke, vlakke plaat.',
        },
        {
          q: 'Een las wordt smal en hoog, omdat de boog tussen draad en werkstuk heel kort is. De lasser wil een langere boog, die de warmte breder uitspreidt. Wat zet hij hoger?',
          options: [
            'De spanning, in volt',
            'De aanvoer van de draad',
            'De snelheid van de toorts',
            'De hoeveelheid gas',
          ],
          answer: 'De spanning, in volt',
          why: 'Een hogere spanning kan een grotere afstand overbruggen, dus de boog wordt langer en breder. De las vloeit dan platter uit. Meer draad doet het omgekeerde: er komt meer stroom en metaal bij, en de boog wordt korter.',
        },
      ],
      practice: [
        {
          q: 'Bij MAG-lassen stelt de lasser deze vier dingen in. Hoe sneller de draad komt, hoe meer er moet smelten. Wat hoort bij elk?',
          kind: 'match',
          pairs: [
            ['Draadsnelheid', 'Bepaalt de stroom'],
            ['Spanning', 'Bepaalt de booglengte'],
            ['Lassnelheid', 'Bepaalt de warmte per millimeter naad'],
            ['Vrije draadlengte', 'Het stukje draad tussen contactbuis en boog'],
          ],
          why: 'Meer draad vraagt meer stroom om te smelten. Een hogere spanning overbrugt een grotere afstand, dus een langere boog. En wie sneller langs de naad gaat, geeft elke millimeter minder warmte. Houd het uitstekende stukje draad kort en gelijk.',
        },
        {
          q: 'Bij de sproeiboog, een van de bogen bij MAG-lassen, vliegt de draad zonder kortsluiting naar het smeltbad. Er komt veel warmte bij vrij. Wat hoort daar nog meer bij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De draad tikt telkens in het smeltbad',
            'Hoge stroom en een argonrijk gas',
            'Een fijne straal druppeltjes',
            'Lassen boven het hoofd',
          ],
          answers: ['Hoge stroom en een argonrijk gas', 'Een fijne straal druppeltjes'],
          why: 'Pas bij veel stroom knijpt de boog fijne druppels van de draad, en dat lukt alleen met veel argon in het gas. Het smeltbad wordt groot en heet: fijn voor dikke plaat, maar boven je hoofd loopt het eruit.',
        },
      ],
      situation: {
        scene: 'Je loopt mee bij een aanhangwagenbouwer. Een robot last a5-hoeklassen aan het chassis. Om de output te verhogen wil de productieleider de lassnelheid met 30% verhogen.',
        ask: 'Wat vraag je voordat de snelheid omhoog gaat?',
        model: 'Blijft de draadsnelheid gelijk? Dan komt dezelfde hoeveelheid lasmetaal over 30% meer lengte, en wordt de doorsnede 1 / 1,3 = 77%: de keel zakt van 5 naar zo’n 4,4 mm, onder de tekening. Gaat de draad mee omhoog, dan stijgt de stroom: past dat nog binnen de lasmethode? En brandt hij nog goed in, of krijgen we bindingsfouten? Ik zou het op proefstukken testen, met een doorgezaagde en geëtste las, voordat de robot in productie sneller gaat.',
        rubric: [
          'Ziet dat sneller lassen met dezelfde draad een kleinere las geeft',
          'Vraagt of de nieuwe stroom en warmte-inbreng binnen de lasmethode passen',
          'Stelt een proef met een doorgezaagde las voor vóór de wijziging',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit welke knoppen een MAG-lasser heeft en waarom de lassnelheid zo belangrijk is.',
      terms: [
        {
          term: 'Draadsnelheid',
          def: 'Hoeveel meter lasdraad per minuut de toorts in gaat; bij MAG bepaalt die de stroom.',
        },
        {
          term: 'Kortsluitboog',
          def: 'Druppelovergang bij lage instellingen: de draad tikt steeds in het smeltbad. Weinig warmte, goed voor dunne plaat en lassen in positie.',
        },
        {
          term: 'Sproeiboog',
          def: 'Druppelovergang bij hoge stroom: een fijne straal druppels, diepe inbranding, alleen vlak of horizontaal.',
        },
        {
          term: 'Warmte-inbreng',
          def: 'Booglasenergie maal het procesrendement (0,8 MAG, 0,6 TIG): de warmte per mm die echt in het werkstuk komt, in kJ/mm.',
        },
        {
          term: 'Neersmeltsnelheid',
          def: 'Hoeveel kilo lasmetaal er per uur bij komt; bepaalt hoe lang een meter las duurt.',
        },
      ],
    },
    {
      id: 'eng.joining.wps',
      gist: 'Een LMK bewijst dat een lasmethode werkt, de LMB is het recept bij de werkplek, en een LMK geldt alleen binnen zijn geldigheidsgebied.',
      figure: 'eng.joining.mig',
      title: 'Lassen op papier: LMB, LMK en gekwalificeerde lassers',
      pre: [
        {
          q: 'Een manier van lassen is getest op een plaat van 12 mm en goedgekeurd. Nu wil je er platen van 30 mm mee lassen. Het staal en de lasser zijn hetzelfde. Mag dat zonder nieuwe test?',
          options: [
            'Ja, want het staal en de lasser zijn niet veranderd',
            'Nee, want 30 mm ligt te ver af van de geteste dikte',
            'Ja, als je de dikkere plaat in meer lagen last',
            'Nee, want voor iedere dikte is een eigen test nodig',
          ],
          answer: 'Nee, want 30 mm ligt te ver af van de geteste dikte',
          why: 'Een test geldt voor een gebied rond de proefplaat, tot ongeveer twee keer zo dik. Een plaat van 20 mm mocht dus nog wel. Een veel dikkere plaat zuigt de warmte sneller weg, en dan kan de las hard worden en scheuren. Daarom is hier een nieuwe test nodig, ook met dezelfde lasser.',
        },
      ],
      parts: [
        {
          id: 'route',
          title: 'Van proefstuk naar lasmethode',
          teach: [
            'Of een las sterk en taai genoeg is, kun je achteraf niet volledig meten. Daarom leggen normen het vooraf vast. Een voorlopige lasmethode, de pLMB, beschrijft hoe je het wilt doen. Daarmee wordt een proefstuk gelast en getest volgens ISO 15614-1: visueel, NDO (niet-destructief onderzoek), trek-, buig- en macroproeven, soms kerfslag (impact test) en hardheid.\n\nKeurt het lab het goed, dan heb je een LMK, het testbewijs. Daaruit volgt de LMB (ISO 15609-1), het recept bij de werkplek. Voor licht werk bestaan kortere routes, zoals een standaardlasmethode (ISO 15612).',
          ],
          why: [
            'Je kunt een las achteraf niet volledig doormeten zonder hem kapot te maken. Daarom bewijs je vooraf op een proefstuk dat de methode een goede las geeft, en leg je die methode dan vast als recept.',
          ],
          simpler: [
            'Een restaurant proefkookt een nieuw gerecht voordat het recept op de kaart komt. Zo gaat het met een lasmethode: eerst een proefstuk en testen, daarna het goedgekeurde recept naast de lasplek.',
          ],
          ask: ['r4'],
        },
        {
          id: 'range',
          title: 'Waar een LMK voor geldt',
          model: { id: 'eng.joining.wps.range', after: 0 },
          teach: [
            'Een LMK geldt niet voor alles. Elke essentiële variabele, zoals proces, materiaalgroep, toevoegmateriaal, gas, positie, dikte en voorwarmen, heeft een geldigheidsgebied rond de geteste waarde. Ga je erbuiten, dan moet er een nieuwe test komen.\n\nVoorbeelden uit ISO 15614-1 (2017): een stompe proeflas in meerdere lagen dekt tot twee keer de proefdikte; een plaat van 12 mm dekt 3 tot 24 mm. Zijn er kerfslageisen, dan mag de warmte-inbreng tot 25% boven de test; met hardheidseisen tot 25% eronder.',
          ],
          why: [
            'Een proef bewijst alleen wat is getest en ongeveer wat daar dichtbij ligt. Ga je ver buiten dikte, gas of warmte van het proefstuk, dan weet niemand of de las nog sterk en taai genoeg is.',
          ],
          simpler: [
            'Een jas in maat M past ook een beetje groter of kleiner, maar niet iemand die er veel groter of kleiner is. Een LMK werkt zo: hij dekt een bereik rond wat getest is, en daarbuiten moet je opnieuw passen.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'welder',
          title: 'De gekwalificeerde lasser',
          model: { id: 'eng.joining.wps.welder', after: 0 },
          teach: [
            'De lasser wordt apart gekwalificeerd volgens ISO 9606-1: per proces, materiaalgroep, plaat of pijp, positie en diktebereik. Het certificaat blijft alleen geldig als hij binnen dat bereik blijft lassen: elke zes maanden bevestigt de werkgever of de examinator dat, en ligt hij langer dan zes maanden stil, dan vervalt het. Verlengen: nieuwe test (3 jaar), bewijs (2 jaar) of doorlopend, bij dezelfde werkgever met een getoetst kwaliteitssysteem.\n\nWie een lasrobot bedient, is een lasoperator (welding operator) en wordt gekwalificeerd volgens ISO 14732.',
          ],
          why: [
            'Een lasser is alleen bewezen goed voor het proces, materiaal en de positie waarin hij examen deed. Blijft hij lang weg van dat werk, dan is dat bewijs verouderd en moet het opnieuw worden bevestigd.',
          ],
          simpler: [
            'Met een rijbewijs mag je wat je geleerd hebt, maar wie jarenlang niet reed, moet weer oefenen. Een lassercertificaat vervalt op dezelfde manier als het werk waarvoor het is behaald te lang niet wordt gedaan.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'coordinator',
          model: { id: 'eng.joining.wps.coordinator', after: 0 },
          title: 'De lascoördinator en de audit',
          teach: [
            'De lascoördinator (ISO 14731) is verantwoordelijk voor dit papierwerk: welke LMB bij welke las hoort, welke lasser welke las mag maken, welk materiaal en toevoegmateriaal er op de vloer ligt. Onder EN 1090-2 is hij verplicht vanaf uitvoeringsklasse EXC2, de tweede van vier strengheidsklassen voor staalconstructies.\n\nEen las die er goed uitziet maar niet gedekt is door een LMB of een geldig certificaat, kan bij een audit worden afgekeurd. Vraag dus: welke LMB hoort bij deze las, welke LMK zit erachter, en wie mag hem maken?',
          ],
          why: [
            'Een las is alleen gedekt als methode, lasser en materiaal alle drie passen bij wat gekwalificeerd is. De coördinator koppelt elke las aan LMB, certificaat en materiaal, zodat een auditor de keten kan volgen.',
          ],
          simpler: [
            'Bij de paspoortcontrole vergelijkt een douanier de pas met de persoon en het visum met de reis. De lascoördinator doet dat bij elke las: past de lasser, het materiaal en het recept bij elkaar, en klopt het op papier?',
          ],
          example: {
            kind: 'faded',
            text: 'Een LMK is gemaakt op een proefplaat van 12 mm S355, het gangbare constructiestaal, MAG, met een gemeten warmte-inbreng van 1,2 kJ/mm. De klant eist kerfslagwaarden (taaiheid, gemeten door gekerfde proefstaafjes stuk te slaan) bij −20 °C. Een nieuwe order vraagt platen van 22 mm, en de lassers willen op 1,6 kJ/mm lassen om minder lagen te hoeven leggen.\n\nDikte: de LMK dekt 3 tot 24 mm, dus de 22 mm is gedekt. Warmte-inbreng: met kerfslageisen mag je tot 25% boven de test, en dat is hier 1,5 kJ/mm.',
            ask: 'Is 1,6 kJ/mm gedekt, en wat zijn de opties?',
            reveal: 'Nee. 1,6 ligt boven de grens van 1,5 kJ/mm. Optie één: lassen binnen 1,5 kJ/mm, met een lagenplan dat daar past. Optie twee: een nieuwe LMK op hogere warmte-inbreng, met een proefplaat en labtests die weken kosten. De keuze hangt af van hoeveel lagen het scheelt en hoe snel de order moet starten.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Die LMB is gekwalificeerd op twaalf millimeter, dus we zijn gedekt tot vierentwintig. Deze order is dertig: dan hebben we eerst een nieuwe proefplaat nodig, niet achteraf.”',
      recall: [
        {
          q: 'Een lasmethode is goedgekeurd door op een proefplaat te lassen, met meerdere lagen in een stompe naad. De goedkeuring geldt voor een bereik van plaatdiktes. Welke plaat valt daar buiten?',
          options: [
            'Een plaat die iets dunner is dan de gebruikte proefplaat',
            'Een plaat die iets dikker is dan de proefplaat',
            'Een plaat ruim drie keer zo dik als de proefplaat',
            'Een plaat van dezelfde dikte als de proefplaat',
          ],
          answer: 'Een plaat ruim drie keer zo dik als de proefplaat',
          why: 'Het bereik loopt tot ongeveer twee keer de proefdikte, dus een plaat van ruim drie keer die dikte valt er ver buiten.',
        },
        {
          q: 'Een las in een brug moet ook bij vorst taai blijven. Dat is getest met een bepaalde hoeveelheid warmte per millimeter. Te veel warmte maakt de las brosser, maar de norm geeft een kleine marge. Hoeveel warmte mag je in de productie gebruiken?',
          options: [
            'Hooguit een kwart meer dan bij de test',
            'Twee keer zoveel, want warmte maakt de las sterker',
            'Net zoveel als bij de test, want de marge is nul',
            'Zoveel als nodig is, want de test gaat over kou',
          ],
          answer: 'Hooguit een kwart meer dan bij de test',
          why: 'Meer warmte maakt de korrels in het staal grover, en dan breekt het bij kou eerder. Daarom laat ISO 15614-1 bij een taaiheidseis hooguit zo’n 25% boven de test toe. Ga je daar overheen, dan is de las niet bewezen veilig.',
        },
        {
          q: 'Het certificaat van een lasser loopt nog een jaar. Door ziekte heeft hij acht maanden niet gelast. Morgen moet hij aan een las waarvoor dat certificaat nodig is. Mag dat?',
          options: [
            'Ja, want het certificaat loopt nog een heel jaar door',
            'Nee, hij moet eerst een week met een collega meelassen',
            'Ja, zodra de lascoördinator het certificaat aftekent',
            'Nee, hij moet eerst opnieuw slagen voor een proeflas',
          ],
          answer: 'Nee, hij moet eerst opnieuw slagen voor een proeflas',
          why: 'Zonder oefening gaat vaardigheid achteruit, en dat zie je niet aan een datum. Daarom moet het bedrijf elke zes maanden bevestigen dat de lasser dit werk nog doet. Na acht maanden zonder lassen kan niemand dat bevestigen, ook de lascoördinator niet, en vervalt het certificaat. De regel staat in ISO 9606-1.',
        },
        {
          lintOk: 'De lasstroom staat ook in de lasmethode, dus controleren lijkt logisch; het gas zelf is hier de variabele die verandert.',
          q: 'Een lasmethode is goedgekeurd met argon en 18% CO₂ als beschermgas. De productie wil nu zuiver CO₂ gebruiken. Wat controleert de lasingenieur?',
          options: [
            'Niets: het gas hoort niet bij de lasmethode',
            'Of de lasstroom nog dezelfde is',
            'Of dit gas nog onder die goedkeuring valt',
            'Of het nieuwe gas goedkoper is per fles',
          ],
          answer: 'Of dit gas nog onder die goedkeuring valt',
          why: 'De goedkeuring bewijst alleen iets voor lassen die lijken op het proefstuk. Een ander gas verandert de boog en de las, dus het kan zijn dat er een nieuwe test nodig is. Dat zoek je op voordat je gaat lassen.',
        },
        {
          q: 'Een bedrijf wil op een nieuwe manier gaan lassen en moet bewijzen dat die lassen goed genoeg zijn. In welke volgorde gaat dat?',
          kind: 'order',
          items: [
            'Een voorlopig lasrecept opschrijven (pLMB)',
            'Met dat recept een proefstuk lassen',
            'Dat proefstuk in het lab testen',
            'Na goedkeuring het echte recept vastleggen (LMB)',
          ],
          why: 'Je kunt pas iets testen als er een proefstuk is, en dat las je volgens een recept op papier. Keurt het lab het goed, dan leg je het bewijs vast (de LMK) en het recept dat de lassers voortaan volgen (de LMB).',
        },
      ],
      practice: [
        {
          q: 'Een klant vraagt je aan te tonen dat de papieren voor deze ene las in orde zijn. Wat moet je daarvoor weten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Of de las visueel mooi is',
            'Welke lasinstructie (LMB) bij deze las hoort',
            'Welke test (LMK) die instructie onderbouwt',
            'Welke toorts de lasser gebruikt',
            'Of deze lasser deze las mag maken',
          ],
          answers: [
            'Welke lasinstructie (LMB) bij deze las hoort',
            'Welke test (LMK) die instructie onderbouwt',
            'Of deze lasser deze las mag maken',
          ],
          why: 'Gedekt betekent dat de las bij een LMB hoort, dat een LMK die LMB onderbouwt en dat de lasser gekwalificeerd is voor deze las. Het uiterlijk of de gebruikte toorts zegt daar niets over.',
        },
      ],
      situation: {
        scene: 'Je bent bij een staalbouwer. Er komt een grote order binnen voor liggers van 30 mm S355. De planner zegt: “We hebben een LMB voor MAG, we kunnen maandag beginnen.” De LMK erachter is gemaakt op 12 mm.',
        ask: 'Wat vraag je?',
        model: 'Op welke dikte is de LMK gemaakt, en welk bereik dekt die? Bij 12 mm is dat tot 24 mm, dus 30 mm valt erbuiten. Zijn de lassers gekwalificeerd voor deze dikte en positie? Hoe lang duurt een nieuwe proefplaat met labtests, en past dat in de planning? Liever nu een week voor de test plannen dan straks lassen moeten afkeuren bij de audit.',
        rubric: [
          'Vraagt welk diktebereik de LMK dekt',
          'Vraagt naar de kwalificatie van de lassers voor deze opdracht',
          'Zet de doorlooptijd van een nieuwe kwalificatie in de planning',
        ],
      },
      sayIt: 'Leg een directeur in 60 seconden uit waarom een goede las ook goed op papier moet staan.',
      terms: [
        {
          term: 'pLMB',
          def: 'Voorlopige lasmethodebeschrijving (Engels pWPS): het recept dat je wilt testen, vóór de kwalificatie.',
        },
        {
          term: 'Essentiële variabele',
          def: 'Een instelling of omstandigheid die, als je hem buiten het bereik verandert, een nieuwe kwalificatie vraagt: proces, materiaal, dikte, gas, positie.',
        },
        {
          term: 'Geldigheidsgebied',
          def: 'Het bereik rond de geteste situatie waarvoor een LMK of lasserscertificaat geldt.',
        },
        {
          term: 'ISO 9606-1',
          def: 'Norm voor het kwalificeren van lassers voor staal, per proces, materiaal, positie en dikte.',
        },
        {
          term: 'Lascoördinator',
          def: 'Degene die verantwoordelijk is voor de laskwaliteit: lasmethodes, lassers, materialen (ISO 14731).',
        },
      ],
    },
    {
      id: 'eng.joining.metallurgy',
      gist: 'Hoe snel de WBZ afkoelt bepaalt wat je krijgt; een waterstofscheur heeft waterstof, een harde structuur en spanning tegelijk nodig.',
      film: 'eng.joining.metallurgy',
      figure: 'eng.joining.haz',
      title: 'Wat warmte met het staal doet: WBZ, voorwarmen en lastige metalen',
      pre: [
        {
          q: 'Je last een dikke en een dunne plaat van hetzelfde staal, met dezelfde instellingen. De las in de dikke plaat wordt hard en scheurt sneller. Hoe komt dat?',
          options: [
            'De dikke plaat voert warmte af: de las koelt sneller af',
            'De dikke plaat bevat meer koolstof: de las wordt harder',
            'De dikke plaat houdt warmte vast: de las koelt trager af',
            'De dikke plaat vraagt meer stroom: de las wordt heter',
          ],
          answer: 'De dikke plaat voert warmte af: de las koelt sneller af',
          why: 'Al dat koude metaal rond de las zuigt de warmte weg, zoals koud water een hete pan laat schrikken. Koelt dit staal zo snel af, dan wordt het hard en bros. Meer koolstof maakt een las ook harder, maar hier is het staal hetzelfde.',
        },
      ],
      parts: [
        {
          id: 'cooling',
          title: 'Afkoeltijd en harde structuur',
          teach: [
            'Het staal naast de las, de WBZ (warmtebeïnvloede zone), wordt in seconden heet en koelt dan af. Hoe snel, bepaalt wat je krijgt. Engineers meten dat met t8/5: de tijd in seconden waarin de las afkoelt van 800 naar 500 °C.\n\nIs t8/5 kort, dan vormt zich martensiet: een hard, bros soort staal dat makkelijk scheurt. Is t8/5 heel lang, dan wordt de WBZ zacht en verliest hij taaiheid. Meer warmte-inbreng en voorwarmen verlengen t8/5; dikke plaat verkort hem, omdat de massa de warmte wegtrekt.',
          ],
          why: [
            'Staal dat snel afkoelt, krijgt geen tijd om zacht te blijven en vormt een harde, brosse structuur. Dikke plaat trekt de warmte snel weg en koelt dus sneller dan dunne plaat, ook bij dezelfde warmte-inbreng.',
          ],
          simpler: [
            'Hete karamel die je op een koude plaat giet, wordt snel hard en breekt als glas. Laat je hem langzaam afkoelen, dan blijft hij taaier. Zo gedraagt de las zich: hoe sneller hij afkoelt, hoe harder en brosser hij wordt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'hydrogen',
          title: 'Waterstofscheuren en CEV',
          teach: [
            'Hoe snel een staal hard wordt, vat je samen in het koolstofequivalent: CEV = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15, in procent van het materiaalcertificaat (EN 1011-2 methode A).\n\nEen waterstofscheur heeft waterstof, een harde structuur en spanning tegelijk nodig; haal er één weg (droog waterstofarm toevoegmateriaal, voorwarmen, minder inklemming) en hij komt niet. Hij kan dagen later komen, dus de controle wacht een wachttijd af, vaak 16 tot 48 uur. EN 1011-2 bepaalt het voorwarmen uit CEV, dikte, waterstof en warmte-inbreng.',
          ],
          why: [
            'Waterstof uit vocht en toevoegmateriaal lost op in het hete staal en trekt naar de harde zone. Daar bouwt het druk op en scheurt het harde materiaal onder spanning, soms pas na dagen.',
          ],
          simpler: [
            'Een vuur heeft brandstof, zuurstof en hitte nodig. Haal er één weg en het dooft. Een waterstofscheur is hetzelfde: hij heeft waterstof, een harde structuur en spanning tegelijk nodig, en zonder één ervan komt hij niet.',
          ],
          ask: ['r1', 'r0'],
        },
        {
          id: 'stainless',
          title: 'Austenitisch rvs lassen',
          teach: [
            'Austenitisch rvs, zoals 304 en 316, wordt niet hard en kent geen waterstofscheuren. Het zet wel zo’n 40% meer uit dan gewoon staal en geleidt warmte slecht, dus het trekt flink krom. Houd de tussenlaagtemperatuur laag, de temperatuur van de las voordat de volgende laag erop gaat; vaak geldt een maximum rond 150 °C.\n\nAanloopkleuren, de blauwe en bruine verkleuring naast de las, moeten eraf door beitsen (pickling) of borstelen, anders roest het daar. Pijp wordt aan de binnenkant met argon gespoeld.',
          ],
          why: [
            'Austenitisch rvs heeft een structuur die niet hard wordt, dus waterstofscheuren blijven weg. Het zet echter veel uit en geleidt warmte slecht, zodat de warmte lokaal blijft hangen en het werkstuk krom trekt.',
          ],
          simpler: [
            'Hou een plastic liniaal boven een kaarsvlam en hij buigt alleen op de plek waar de warmte komt, want plastic geleidt warmte slecht. Rvs doet dat in mindere mate ook. Daarom houd je de warmte laag en wacht je tussen de lagen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'aluminium',
          title: 'Aluminium lassen',
          teach: [
            'Aluminium geleidt warmte goed en heeft een oxidehuid die pas rond 2.050 °C smelt, ver boven het metaal (660 °C): borstelen en ontvetten vlak voor het lassen. Vocht geeft poriën.\n\nVeredelde legeringen zoals 6082-T6 verliezen in de WBZ flink sterkte: ontwerpers rekenen daar volgens Eurocode 9 met ongeveer de helft van de vloeigrens. Een extra las “voor de zekerheid” maakt een aluminium frame dus zwakker. Vraag bij elk lastig materiaal: welke norm bepaalt het voorwarmen, en wie heeft dat uitgerekend?',
          ],
          why: [
            'Aluminium is bedekt met een oxidehuid die pas veel boven het metaal zelf smelt, dus die moet er vooraf af. De veredeling die sterkte geeft, verdwijnt door de lashitte in de WBZ, en dus is die zone zwakker.',
          ],
          simpler: [
            'Op afgekoelde vla zit een vliesje dat je eraf haalt voordat je de vla eronder eet. Aluminium heeft zo’n vlies, een oxidelaag die niet meesmelt, dus je borstelt en ontvet vlak voor het lassen. En de warmte maakt de zone naast de las zwakker.',
          ],
          ask: ['r3'],
        },
        {
          id: 'beam',
          title: 'Voorwarmen bij een dikke ligger',
          film: true,
          example: {
            kind: 'faded',
            text: 'Een kraanbouwer last ligger-flenzen van 40 mm S355. Het materiaalcertificaat geeft: C 0,17%, Mn 1,50%, Cr + Mo + V samen 0,10%, Ni + Cu samen 0,30%.\n\nCEV = 0,17 + 1,50/6 + 0,10/5 + 0,30/15.',
            ask: 'Wat is de CEV, en wat betekent dat voor deze dikke plaat?',
            reveal: 'CEV = 0,17 + 0,25 + 0,02 + 0,02 = 0,46. Dat is hoog voor S355, en met 40 mm plaat vraagt EN 1011-2 vrijwel zeker voorwarmen. Voorwarmen kost branders, gas en tijd per ligger. EN 1011-2 laat je ruilen: een waterstofarmere draad of een hogere warmte-inbreng binnen de LMB kan de voorwarmtemperatuur verlagen. Vraag de lasingenieur de berekening te laten zien.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is S690, die WBZ wordt snel hard. Voorwarmen blijft, draad uit de droogkast, en niet testen voordat de wachttijd voorbij is.”',
      recall: [
        {
          q: 'Sommige staalsoorten worden na het lassen glashard als ze snel afkoelen, en dan scheuren ze makkelijk. Het koolstofequivalent (CEV) telt daarom koolstof en andere elementen samen. Wat zegt een hoge CEV?',
          hint: 'Let op het woord equivalent: andere elementen tellen mee alsof ze koolstof zijn. Waarvoor wil een lasser dat weten?',
          options: [
            'Dat er veel zuivere koolstof in het staal zit',
            'Dat het staal bij kamertemperatuur zwak is',
            'Dat het staal naast de las snel hard wordt',
            'Dat het staal veel waterstof uit de lucht opneemt',
          ],
          answer: 'Dat het staal naast de las snel hard wordt',
          why: 'Koolstof maakt staal hardbaar, maar mangaan en chroom helpen ook mee. De CEV telt ze op alsof ze koolstof zijn. Bij een hoge waarde warm je voor, zodat de las langzamer afkoelt en taai blijft.',
        },
        {
          q: 'Een las scheurt twee dagen na het lassen. Er was vocht in de lasdraad gekomen, en daaruit komt waterstof. Dat kruipt langzaam door het staal en drukt het open waar het bros is en er kracht op staat. Welke drie dingen waren er dus nodig?',
          hint: 'Streep eerst de rijtjes weg met iets dat je juist tegen scheuren doet. Bedenk dan wat dagen nodig heeft om te werken.',
          options: [
            'Hard staal, voorwarmen en droge draad',
            'Zuurstof, hard staal en spanning',
            'Waterstof, zacht staal en spanning',
            'Waterstof, hard staal en spanning',
          ],
          answer: 'Waterstof, hard staal en spanning',
          why: 'Haal je er één weg, dan komt de scheur niet. Droge draad geeft minder waterstof, voorwarmen houdt het staal minder hard, en een las die vrij kan krimpen heeft minder spanning. Omdat kruipen tijd kost, controleer je pas later.',
        },
        {
          q: 'Je last dezelfde las met dezelfde warmte op een plaat van 30 mm in plaats van 10 mm. Wat gebeurt er met t8/5, de tijd waarin de las afkoelt van 800 naar 500 °C?',
          options: ['Die wordt langer', 'Die wordt korter', 'Die blijft gelijk', 'Die wordt nul'],
          answer: 'Die wordt korter',
          why: 'Een dikke plaat is een groot koud blok en zuigt de warmte sneller weg. De las is dus eerder van 800 op 500 °C. Koelt staal zo snel af, dan wordt het harder en scheurt het makkelijker.',
        },
        {
          q: 'Een sterke soort aluminium (6082-T6) heeft in de fabriek zijn sterkte gekregen door een nauwkeurige warmtebehandeling. Een lasser last er een frame van. Hoe sterk is het metaal vlak naast de las daarna?',
          hint: 'De sterkte kwam van een nauwkeurige warmtebehandeling. Wat doet nieuwe hitte daarmee?',
          options: [
            'Even sterk als de rest van het frame',
            'Sterker dan de rest, door de extra warmte',
            'Flink zwakker: ongeveer de helft',
            'Zwakker met TIG, maar met MIG even sterk',
          ],
          answer: 'Flink zwakker: ongeveer de helft',
          why: 'De laswarmte maakt de behandeling voor een deel ongedaan. Eurocode 9 rekent daar met ongeveer de helft van de sterkte. Leg een las daarom op een plek waar weinig kracht op staat, of maak de wand er dikker.',
        },
        {
          q: 'Je last een leiding van gewoon roestvast staal (304 of 316). Dit staal zet bij warmte veel uit, voert warmte slecht af en verliest zijn bescherming als het heet met lucht in aanraking komt. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Verkleuring naast de las mag je laten zitten',
            'De las wordt niet hard en krijgt geen waterstofscheuren',
            'De leiding trekt sneller krom dan gewoon staal',
            'Tussen twee lagen laat je de las eerst afkoelen',
            'De binnenkant van de leiding vul je met argon',
          ],
          answers: [
            'De las wordt niet hard en krijgt geen waterstofscheuren',
            'De leiding trekt sneller krom dan gewoon staal',
            'Tussen twee lagen laat je de las eerst afkoelen',
            'De binnenkant van de leiding vul je met argon',
          ],
          why: 'Warmte blijft hangen, dus laat je de las tussendoor afkoelen. Argon in de leiding houdt lucht van de binnenkant weg. Verkleuring wijst op een aangetaste huid die kan gaan roesten, dus die haal je weg. Hard worden doet dit staal niet.',
        },
        {
          q: 'CEV is een getal voor hoe hard staal door lassen kan worden. Een bedrijf last dikke plaat van een staal met een lagere CEV dan het gewone S355. Wat verandert er voor het voorwarmen?',
          options: [
            'Er is minder voorwarmen nodig, soms zelfs geen',
            'Er is meer voorwarmen nodig, want er komt meer waterstof vrij',
            'Niets, want bij het voorwarmen telt de dikte en niet het staal',
            'Voorwarmen kun je overslaan, hoe dik de plaat ook is',
          ],
          answer: 'Er is minder voorwarmen nodig, soms zelfs geen',
          why: 'De CEV zegt hoe snel een staal hard wordt. Een lagere CEV geeft een zachtere zone naast de las, dus EN 1011-2 vraagt dan een lagere voorwarmtemperatuur of helemaal geen.',
        },
      ],
      practice: [
        {
          q: 'Bij deze vier dingen loop je bij het lassen elk tegen iets anders aan. Wat hoort bij welk?',
          kind: 'match',
          pairs: [
            ['Dikke plaat', 'De massa trekt de warmte weg, dus de las koelt snel af'],
            ['Waterstofscheur', 'Kan dagen later komen, dus je controleert niet meteen'],
            ['Roestvast staal 304', 'Wordt niet hard, maar trekt flink krom'],
            ['Aluminium 6082-T6', 'Wordt naast de las veel zwakker'],
          ],
          why: 'Veel koud metaal zuigt warmte weg, en snel afkoelen maakt gewoon staal hard. Waterstof heeft daarna tijd nodig om een scheur te maken. Rvs hardt niet, maar zet veel uit. En sterk aluminium verliest door hitte zijn eerdere warmtebehandeling.',
        },
      ],
      situation: {
        scene: 'Je zit met de plantmanager van een kraanbouwer. De liggers zijn van S690, een hogesterktestaal. Hij wil het voorwarmen schrappen: “Dat kost twintig minuten per ligger, en we hebben nog nooit een scheur gezien.”',
        ask: 'Wat vraag je?',
        model: 'Waterstofscheuren komen uren of dagen na het lassen, dus “nooit gezien” hangt af van wanneer we testen: houden we de wachttijd aan? Welke EN 1011-2-berekening ligt onder de voorwarmtemperatuur, en kan een waterstofarmere draad of een hogere warmte-inbreng binnen de LMB een deel ervan vervangen? Een scheur die de klant vindt, kost meer dan twintig minuten per ligger. Laten we de berekening opnieuw doen in plaats van het voorwarmen te schrappen.',
        rubric: [
          'Legt uit dat waterstofscheuren vertraagd komen',
          'Vraagt naar de berekening achter het voorwarmen en de alternatieven',
          'Zet de twintig minuten af tegen de kosten van een scheur bij de klant',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom dik staal wordt voorgewarmd en wat er gebeurt als je het overslaat.',
      terms: [
        {
          term: 't8/5',
          def: 'De afkoeltijd van de las van 800 naar 500 °C, in seconden; kort betekent hard en scheurgevoelig.',
        },
        {
          term: 'Martensiet',
          def: 'Hard, bros soort staal dat ontstaat als staal snel afkoelt.',
        },
        {
          term: 'Koolstofequivalent',
          def: 'CEV: één getal voor hoe snel een staal hard wordt bij lassen, uit koolstof en legeringselementen.',
        },
        {
          term: 'Tussenlaagtemperatuur',
          def: 'De temperatuur van de las vlak voordat de volgende laag erop gaat; vaak met een minimum en een maximum.',
        },
        {
          term: 'Aanloopkleuren',
          def: 'Blauwe en bruine verkleuring naast een rvs-las; moet eraf, anders roest het daar.',
        },
      ],
    },
    {
      id: 'eng.joining.spot',
      gist: 'Puntlassen smelt een laslens tussen overlappende platen; als vuistregel moet de lens minstens 4√t zijn, met t de dikte van de dunste plaat.',
      film: 'eng.joining.spot',
      figure: 'eng.joining.spot',
      title: 'Weerstandspuntlassen',
      pre: [
        {
          q: 'Een autocarrosserie bestaat uit honderden stukken plaat. Robots zetten ze aan elkaar met puntlassen, vaak om de paar centimeter één. Hoeveel puntlassen zijn dat ongeveer per auto?',
          options: ['Zo’n 500', 'Zo’n 1.500', 'Zo’n 4.000–5.000', 'Zo’n 20.000'],
          answer: 'Zo’n 4.000–5.000',
          why: 'Langs elke naad zit om de paar centimeter een punt, en dat loopt op tot duizenden. Een kleine fout in de instelling zit daardoor snel in heel veel lassen.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat puntlassen is',
          teach: [
            'Weerstandspuntlassen verbindt twee of drie overlappende stalen platen op losse punten, als steken. Een lastang, een zware tang aan een robot, knijpt de platen tussen twee koperen elektroden en stuurt er een enorme stroom doorheen: 8 tot 12 kA (8.000 tot 12.000 ampère), gedurende 200 tot 400 milliseconden.\n\nHet metaal biedt weerstand en wordt heet waar de platen elkaar raken, tot er een laslens ontstaat: een lensje gesmolten metaal van zo’n 4 tot 7 mm doorsnede dat stolt tot de las. Geen toevoegmateriaal, geen gas.',
            'De body-in-white, de kale carrosserie voor het lakken, telt 4.000 tot 5.000 laspunten. Op de vloer zie je vonkenregens en hoor je bij elk punt een scherpe klak; om de paar honderd punten zwaait de tang naar de kappenfrees, een kleine frees die de koperen kappen weer in vorm snijdt.\n\nPuntlassen is snel (minder dan een seconde per punt), goedkoop en vraagt geen geschoolde lasser. Maar het werkt alleen op overlappende plaat, meestal 0,6 tot 3 mm dik, en van buiten zie je niet of een punt goed is.',
          ],
          why: [
            'Stroom die door overlappende platen loopt, vindt de meeste weerstand waar de platen elkaar raken. Daar wordt het heet en smelt een lensje metaal, terwijl de watergekoelde koperen kappen koel blijven.',
            'De warmte ontstaat precies op de naad, dus er is geen gas, draad of lasser nodig en een punt is snel klaar. Maar de lens zit tussen de platen, daarom zie je van buiten niet hoe goed hij is.',
          ],
          simpler: [
            'Een stekker met een slecht contact wordt warm op de plek waar de stroom moeite heeft om over te gaan. Bij puntlassen gebeurt dat met opzet: de stroom heeft het zwaarst waar de platen elkaar raken, en daar smelt het metaal.',
            'Een nietmachine drukt in een oogwenk een nietje door papier: snel, goedkoop en zonder vakman. Maar of het nietje aan de binnenkant goed is omgebogen, zie je niet. Een laspunt is net zo: snel gezet, maar de kwaliteit zit verstopt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'settings',
          title: 'Stroom, tijd en kracht',
          teach: [
            'Drie hoofdinstellingen: stroom, lastijd en elektrodekracht, hoe hard de tang knijpt: zo’n 2 tot 4 kN (kilonewton; 1 kN is ongeveer het gewicht van 100 kg). Warmte = stroom² × weerstand × tijd, dus de stroom telt in het kwadraat: 10% meer stroom geeft zo’n 21% meer warmte.\n\nTe weinig warmte geeft een kleine lens of geen: een plakpunt dat er goed uitziet maar niets houdt. Te veel geeft uitspatten: vonken van weggeslingerd gesmolten metaal, diepe deuken en een zwakkere verbinding.',
          ],
          why: [
            'Warmte groeit met het kwadraat van de stroom, dus een klein beetje meer stroom geeft veel meer warmte. De kracht houdt het gesmolten metaal op zijn plek: te weinig kracht en het spat weg.',
          ],
          simpler: [
            'Een broodrooster wordt veel heter als je de stroom door de gloeidraad wat opvoert. Te koud en het brood blijft wit, te heet en het verbrandt. Bij puntlassen zoek je zo ook het gebied tussen een te kleine lens en een weggespatte lens.',
          ],
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'lens',
          title: 'De lensdiameter als maat',
          teach: [
            'De lensdiameter is de kwaliteitsmaat. Een gangbare vuistregel: de lens moet minstens 4√t zijn, met t de dikte van de dunste plaat in mm. Voor 1 mm plaat is dat 4 mm; voor 2 mm plaat zo’n 5,7 mm. Autobouwers verschillen: sommige eisen 5√t, dus kijk in de specificatie.\n\nDe maat ken je alleen door proefstukken uit elkaar te breken (beitel- of peeltest) of door met ultrageluid te meten. Vraag dus: hoe vaak controleren we de lenzen per robot, en wat gebeurt er als er een te klein is?',
          ],
          why: [
            'De sterkte van een punt hangt af van hoeveel metaal echt is samengesmolten: de lens. Dikkere plaat vraagt een grotere lens, en die maat ken je alleen door een punt open te breken of met geluid te meten.',
          ],
          simpler: [
            'Hoe groter het stuk klittenband dat echt vastzit, hoe moeilijker je het lostrekt. Bij een laspunt telt alleen het stukje dat is samengesmolten, de lens. Een groot uitziend punt met een kleine lens houdt dus weinig.',
          ],
          ask: ['r0'],
        },
        {
          id: 'caps',
          title: 'Slijtende kappen en de stepper',
          teach: [
            'De koperen kappen slijten: ze paddenstoelen uit, worden platter en breder, zodat dezelfde stroom zich over een groter vlak verdeelt. De stroom per mm² kapvlak, de stroomdichtheid, daalt en de lens krimpt.\n\nTwee tegenmaatregelen: een stepper, een besturingsfunctie die de stroom verhoogt naarmate het aantal punten oploopt, en kappenfrezen, waarbij een kleine frees de kappen weer in vorm snijdt. Op verzinkt (met zink tegen roest beschermd) staal vaak zo’n om de 200 punten, omdat zink het koper aantast.',
          ],
          why: [
            'Elk punt perst de koperen kap wat platter en het zink tast het koper aan. Het kapvlak wordt breder en dezelfde stroom verdeelt zich over meer oppervlak: minder stroom per mm², dus een kleinere lens.',
          ],
          simpler: [
            'Een potlood met een stompe punt trekt een dikke, lichte lijn: dezelfde druk verdeelt zich over meer papier. Een afgesleten kap werkt zo. Dezelfde stroom over een groter vlak geeft minder warmte op elke plek.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mill',
          title: 'Een kappenfrees die vastloopt',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een tang last twee verzinkte platen van 1,2 mm op 9,5 kA, 300 ms en 3 kN, met een kapvlak van Ø6 mm (6 mm doorsnede): een oppervlak van 28,3 mm², dus 9.500 / 28,3 = 336 A per mm².\n\nDe kappenfrees loopt vast en niemand merkt het. Na 500 punten is het kapvlak Ø7,5 mm: 44,2 mm², en de stroomdichtheid zakt naar 215 A per mm², 36% minder.\n\nDe lens krimpt van 5,5 naar zo’n 3,8 mm, onder het minimum van de fabriek: 4√1,2 = 4,4 mm. De dagelijkse beiteltest (de platen uit elkaar wrikken en het punt meten) vangt het, maar twee ploegen aan carrosserieën moeten nagekeken worden.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Niet zomaar de stroom opdraaien. Check eerst de kappenfrees. Als de kappen uitgepaddenstoeld zijn, breed en plat, krijg je met meer ampère alleen maar spatten en een zwakker punt.”',
      recall: [
        {
          q: 'Jullie puntlassen zijn al jaren groot genoeg volgens de gebruikelijke vuistregel. Nu maken jullie van dezelfde platen een onderdeel voor een andere autofabrikant. Een collega zegt dat de lassen dus al goedgekeurd zijn. Wat vind jij?',
          options: [
            'Mee eens: dezelfde platen vragen bij een andere klant geen grotere las',
            'Mee eens: onze breektesten tonen al dat de lassen goed zijn, wie ook koopt',
            'Nog niet: die klant kan een grotere las eisen, dus kijk dat eerst na',
            'Nog niet: verhoog eerst de stroom, zodat de lassen wat maat over hebben',
          ],
          answer: 'Nog niet: die klant kan een grotere las eisen, dus kijk dat eerst na',
          why: 'De gangbare vuistregel is een las van minstens 4√t breed (t is de plaatdikte), maar autobouwers verschillen: sommige eisen 5√t. Lassen die jouw grens haalden, kunnen voor hen te klein zijn, dus kijk eerst wat zij eisen. Zomaar de stroom verhogen geeft kans op spatten.',
        },
        {
          q: 'Een puntlasser verhoogt de lasstroom met 10%; weerstand en lastijd blijven gelijk. Wat gebeurt er met de warmte in het punt?',
          options: [
            'De warmte neemt met hetzelfde percentage toe',
            'Ze blijft gelijk, want de lastijd verandert niet',
            'Ze neemt af, want meer stroom koelt het metaal',
            'Sneller dan de stroom: die telt in het kwadraat',
          ],
          answer: 'Sneller dan de stroom: die telt in het kwadraat',
          why: 'Warmte is stroom in het kwadraat maal weerstand maal tijd. Een kleine stijging van de stroom geeft daardoor een grotere stijging van de warmte.',
        },
        {
          q: 'De koperen punten van een puntlastang zijn door gebruik breder en platter geworden. Aan de instelling is niets veranderd. Wat gebeurt er met de laspunten?',
          options: [
            'Ze worden groter en sterker',
            'Ze blijven gelijk, want de stroom is gelijk',
            'Ze worden kleiner, want de stroom spreidt zich uit',
            'Ze worden groter, want de stroom per mm² stijgt',
          ],
          answer: 'Ze worden kleiner, want de stroom spreidt zich uit',
          why: 'De stroom is gelijk, maar gaat nu door een groter vlak. Per mm² komt er dus minder warmte, en er smelt minder metaal. Daarom frees je de punten op tijd bij of zet je de stroom stap voor stap hoger.',
        },
        {
          q: 'Een lasrobot knijpt twee platen tussen een tang en stuurt er stroom door: puntlassen. Bij elke las spat er vloeibaar metaal tussen de platen uit. Wat is de waarschijnlijke oorzaak?',
          options: [
            'Er loopt te weinig stroom door de tang',
            'Er is te veel stroom, of de tang knijpt te zacht',
            'De punten van de tang zijn net schoongemaakt',
            'De platen zijn te dik voor deze tang',
          ],
          answer: 'Er is te veel stroom, of de tang knijpt te zacht',
          why: 'Bij te veel stroom wordt het metaal zo heet dat het tussen de platen uit spuit. Knijpt de tang te zacht, dan houdt niets het vloeibare metaal binnen. Bij te weinig stroom krijg je juist een te kleine las.',
        },
        {
          q: 'Bij puntlassen knijpt een tang twee platen samen en smelt ze met stroom op één plek aan elkaar. Wat klopt daarover? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Van buiten zie je of een punt goed is',
            'Het heeft geen toevoegmateriaal en geen gas nodig',
            'Het werkt op overlappende plaat',
            'Het vraagt een geschoolde lasser bij de tang',
            'Een punt kost minder dan een seconde',
          ],
          answers: [
            'Het heeft geen toevoegmateriaal en geen gas nodig',
            'Het werkt op overlappende plaat',
            'Een punt kost minder dan een seconde',
          ],
          why: 'De platen smelten zelf aan elkaar, dus er is geen lasdraad of gas nodig. Dat duurt minder dan een seconde, en vaak doet een robot het. De las zit tussen de platen, dus van buiten zie je niet of hij goed is.',
        },
        {
          q: 'Twee laspunten zien er van buiten hetzelfde uit: dezelfde deuk, dezelfde kleur. Het ene heeft een goede lens, het andere is een plaklas. Wat is de beste manier om het slechte punt te vinden?',
          options: [
            'Door de deuk en de kleur nauwkeuriger te bekijken',
            'Door een steekproef te testen: beitel, peel of ultrasoon',
            'Door met je duim op het punt te drukken',
            'Door te tellen hoeveel punten de tang vandaag heeft gelast',
          ],
          answer: 'Door een steekproef te testen: beitel, peel of ultrasoon',
          why: 'De lens zit tussen de platen, dus de buitenkant zegt er niets over. Alleen een beitel- of peeltest of een ultrasone meting laat een plaklas zien.',
        },
      ],
      practice: [
        {
          q: 'Bij puntlassen knijpen twee koperen punten (kappen) de platen samen en gaat er stroom doorheen. Wat hoort bij elk?',
          kind: 'match',
          pairs: [
            ['Te weinig warmte', 'Een te kleine las, of platen die alleen plakken'],
            ['Te veel warmte', 'Spatten en diepe deuken'],
            ['Stepper', 'Geeft meer stroom naarmate de kap slijt'],
            ['Kappenfrees', 'Snijdt de kap weer in vorm'],
          ],
          why: 'Te weinig warmte smelt het metaal nauwelijks, te veel laat het wegspuiten. De koperen kap wordt door het lassen steeds platter, en dan verdeelt de stroom zich over een groter vlak. De stepper geeft daarom meer stroom, tot de frees de kap weer spits maakt.',
        },
      ],
      situation: {
        scene: 'Je bent in een carrosseriebouw (waar autocarrosserieën gelast worden). De beiteltest vond te kleine laspunten op robot 14. Het voorstel van de ploeg is de stroom op die robot met 15% te verhogen.',
        ask: 'Wat vraag je voordat ze de instellingen veranderen?',
        model: 'Wanneer zijn de kappen op robot 14 voor het laatst gefreesd, en snijdt de kappenfrees echt? Staan de kappen recht tegenover elkaar, en klopt de tangkracht? Als de kappen uitgepaddenstoeld zijn, maskeert meer stroom het een dag en geeft het daarna spatten. Ik zou eerst kappen, frees en kracht checken, en pas daarna naar het lasprogramma (de instellingen voor stroom en tijd) kijken.',
        rubric: [
          'Vraagt naar het kappenfrezen en de staat van de kappen',
          'Vraagt naar elektrodekracht en uitlijning',
          'Waarschuwt dat meer stroom de oorzaak verbergt en spatten geeft',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit hoe een laspunt ontstaat en waarom kappenfrezen ertoe doet.',
      terms: [
        {
          term: 'Laslens',
          def: 'Het lensje samengesmolten metaal tussen de platen dat het laspunt vormt.',
        },
        {
          term: 'Body-in-white',
          def: 'De kale, gelaste carrosserie voor het lakken.',
        },
        {
          term: 'Uitspatten',
          def: 'Gesmolten metaal dat als vonken uit de las spat: te veel warmte of te weinig kracht.',
        },
        {
          term: 'Stroomdichtheid',
          def: 'Stroom per mm² kapvlak; daalt als de kappen breder slijten.',
        },
        {
          term: 'Kappenfrezen',
          def: 'De koperen elektrodekappen met een kleine frees weer in vorm snijden, zodat het contactvlak klopt.',
        },
        {
          term: 'Stepper',
          def: 'Besturingsfunctie die de stroom stap voor stap verhoogt naarmate de kappen slijten.',
        },
      ],
    },
    {
      id: 'eng.joining.spotwear',
      gist: 'Naarmate het kapvlak groeit houdt de stepper de stroomdichtheid gelijk door de stroom te verhogen; na het frezen springt hij terug naar de basisstroom.',
      film: 'eng.joining.spotwear',
      figure: 'eng.joining.spot',
      title: 'Kappen, frezen en de stepper in de praktijk',
      pre: [
        {
          q: 'De koperen punt van een puntlastang is gesleten. Het ronde contactvlak is nu 6,5 mm breed in plaats van 6 mm, dus zo’n 8% breder. Hoeveel meer stroom is nodig om evenveel stroom per mm² te houden?',
          options: ['Zo’n 4%', 'Zo’n 8%', 'Zo’n 17%', 'Zo’n 50%'],
          answer: 'Zo’n 17%',
          why: 'Een rond vlak groeit in de lengte én in de breedte. Is het 8% breder, dan is het oppervlak dus twee keer 8% groter, met een klein beetje extra: zo’n 17%. De stroom moet evenveel mee omhoog.',
        },
      ],
      parts: [
        {
          id: 'dress',
          title: 'Frezen en kappen wisselen',
          teach: [
            'Elke tang heeft een puntenteller: de besturing telt de punten sinds het laatste kappenfrezen. Na een vast aantal, op verzinkt staal vaak 100 tot 300, zwaait de robot naar de frees. Die snijdt een dun laagje van de koperen kap, zodat het kapvlak weer de juiste maat heeft, bijvoorbeeld Ø6 mm.\n\nNa een aantal keer frezen is de kap te kort. Dan volgt een kappenwissel: een automatische wisselaar trekt de oude kap eraf en drukt een nieuwe op de schacht, de watergekoelde houder.',
          ],
          why: [
            'Frezen snijdt een dun laagje koper weg en maakt het kapvlak weer rond en op maat. Elke keer wordt de kap korter, dus op een dag is hij op en komt er een nieuwe op de schacht.',
          ],
          simpler: [
            'Een auto gaat na een vast aantal kilometers naar de garage voor een beurt, en soms moet een onderdeel zelf worden vervangen. De tang doet hetzelfde met punten: tellen, frezen en op tijd een nieuwe kap.',
          ],
          ask: ['r1'],
        },
        {
          id: 'stepper',
          title: 'De stepper houdt de dichtheid gelijk',
          teach: [
            'Tussen twee keer frezen groeit het kapvlak weer. De stepper verhoogt dan de stroom, zodat de stroomdichtheid, de stroom per mm² kapvlak, gelijk blijft. De regel: nieuwe stroom = oude stroom × (nieuwe diameter / oude diameter)².\n\nNa het frezen springt de stepper terug naar de basisstroom. Een korte stepper-curve betekent: de frees doet zijn werk. Staat de stepper al op een hoog percentage, dan maskeert hij slijtage die de frees had moeten weghalen.',
          ],
          why: [
            'Een breder kapvlak verdeelt de stroom over meer oppervlak, en de oppervlakte groeit met het kwadraat van de diameter. Daarom moet de stroom met ongeveer dat kwadraat omhoog om per mm² dezelfde stroom te houden.',
          ],
          simpler: [
            'Een zaklamp met een breder wordende bundel geeft per plekje minder licht. Wil je dezelfde helderheid, dan heb je een sterkere lamp nodig. De stepper geeft de lens zo meer stroom naarmate de kap breder wordt, tot de frees alles weer terugzet.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'check',
          title: 'Kapafdruk en koelwater',
          teach: [
            'De insteller controleert het frezen met een kapafdruk: de tang knijpt op een stukje papier met carbon, en de afdruk laat zien of het kapvlak rond, gecentreerd en op maat is. Nieuwere cellen meten dat met een camera na elke freesbeurt.\n\nEn hij checkt het koelwater: de kappen worden van binnen gekoeld. Valt het debiet weg, dan worden ze heet en zacht en paddenstoelen ze in een paar honderd punten uit. Een dichtgeslibd filter is een bekende oorzaak.',
          ],
          why: [
            'Carbonpapier laat zien hoe het kapvlak echt op de plaat drukt, dus ronde en gecentreerde afdrukken tonen een goede kap. Koper blijft alleen hard zolang het koel is, en zonder koelwater zakt het in.',
          ],
          simpler: [
            'Een stempel met inkt laat op papier zien of hij rond en recht drukt. Zo toont de kapafdruk of het kapvlak rond en in het midden zit. En zonder koelwater worden de kappen heet en zacht, en ze zakken dan snel in.',
          ],
          ask: ['r2'],
        },
        {
          id: 'align',
          title: 'Uitlijning en de insteller',
          teach: [
            'De uitlijning: de twee kappen moeten recht tegenover elkaar staan. Staan ze scheef of verschoven, dan wordt de laslens ovaal en te klein, en slijten de kappen scheef.\n\nZo werkt een goede insteller: eerst kappen, frees, koelwater, uitlijning en tangkracht checken, met een krachtmeter tussen de kappen. Pas daarna gaat hij aan de stroom zitten. Meer stroom op een slechte kap geeft spatten en deuken, geen betere las.',
          ],
          why: [
            'Staan de kappen scheef, dan drukt de kracht ongelijk en loopt de stroom door een ovaal vlak. De lens wordt ovaal en klein, en meer stroom op een slechte kap geeft alleen spatten.',
          ],
          simpler: [
            'Een schaar met bladen die scheef staan knipt slecht, hoe hard je ook knijpt. Bij een tang is dat hetzelfde: staan de kappen scheef, dan lost meer stroom niets op. Eerst de scheve stand rechtzetten, daarna pas aan de instelling.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'blunt',
          title: 'Een bot geworden freesbeitel',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een tang last op 9,0 kA met een kapvlak van Ø6,0 mm: π × 3² = 28,3 mm², dus 9.000 / 28,3 = 318 A per mm².\n\nNa 250 punten is het kapvlak Ø6,5 mm: π × 3,25² = 33,2 mm². Om 318 A per mm² te houden is 9,0 × 33,2 / 28,3 = 10,6 kA nodig, 17% meer. De stepper loopt daar in stapjes naartoe en springt na het frezen terug naar 9,0 kA.\n\nMaar de freesbeitel is bot en het kapvlak groeit door naar Ø7,5 mm: 44,2 mm². Dan zou 9,0 × 44,2 / 28,3 = 14,1 kA nodig zijn, 56% meer. Dat haalt geen stepper zonder spatten: de oplossing is een nieuwe freesbeitel.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat instellers zeggen: “Tang zeven zit alweer op plus vijftien procent op de stepper. Kijk eerst naar de frees: als die beitel bot is, worden die kappen niet bijgesneden.”',
      recall: [
        {
          q: 'De ronde punt van een puntlastang slijt breder. Om even goed te blijven lassen moet er evenveel stroom door elke vierkante millimeter gaan. Hoe moet de totale stroom dan meegroeien?',
          options: [
            'Met evenveel procent als de breedte',
            'Helemaal niet, want de stroom blijft goed',
            'Met half zoveel procent als de breedte',
            'Met het kwadraat van de breedte',
          ],
          answer: 'Met het kwadraat van de breedte',
          why: 'Een cirkel die twee keer zo breed is, heeft een vier keer zo groot oppervlak. Voor evenveel stroom per mm² is dus ook vier keer zoveel nodig. Een besturing die dit bijhoudt heet een stepper. Bijfrezen houdt de punt klein, zodat het niet uit de hand loopt.',
        },
        {
          q: 'De koperen punten (kappen) van een puntlastang slijten. Af en toe brengt een frees ze weer in vorm. Toch komt er na een aantal keren een nieuwe kap op. Waarom?',
          options: [
            'Frezen snijdt koper weg, dus de kap krimpt',
            'Een gefreesde kap geleidt de stroom slechter',
            'De robot vindt een gefreesde kap niet terug',
            'Koper wordt harder van frezen en breekt',
          ],
          answer: 'Frezen snijdt koper weg, dus de kap krimpt',
          why: 'Elke keer frezen haalt een laagje koper weg. Na genoeg keren is de kap te kort om de platen goed samen te knijpen en de warmte af te voeren. Dan zet de wisselaar er een nieuwe op.',
        },
        {
          q: 'Door een vuil filter stroomt nog maar de helft van het koelwater door een puntlastang. Wat gebeurt er?',
          hint: 'Elk punt maakt de kappen heet. Wat gebeurt er met zacht koper als die warmte blijft zitten?',
          options: [
            'De koperen punten worden zacht en slijten sneller',
            'De puntlassen van die tang worden groter',
            'Niets bijzonders: koper voert de warmte toch wel af',
            'Er ontstaan minder spatten',
          ],
          answer: 'De koperen punten worden zacht en slijten sneller',
          why: 'Elk laspunt maakt het koper heet, en het water moet die warmte wegnemen. Lukt dat niet, dan wordt het koper zacht en drukt de punt plat. De stroom spreidt zich dan uit en de laspunten worden kleiner.',
        },
        {
          q: 'De koperen punten van een puntlastang slijten breder, tot ze worden bijgefreesd. De stepper, die intussen de stroom verhoogt, staat een week uit. Wat verwacht je?',
          options: [
            'De lassen blijven gelijk, want het frezen vangt dat op',
            'Tussen twee keer frezen worden de lassen steeds kleiner',
            'De lassen worden groter, omdat de punten beter koelen',
            'De tang spat vanaf de eerste las na het frezen',
          ],
          answer: 'Tussen twee keer frezen worden de lassen steeds kleiner',
          why: 'Tussen twee freesbeurten blijft het kapvlak groeien, dus de stroomdichtheid daalt. Zonder stepper die de stroom verhoogt, wordt de lens steeds kleiner.',
        },
        {
          q: 'Een puntlastang maakt te kleine, ovale laspunten. Wat controleert de insteller voordat hij aan de stroom draait? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De stroom omhoog zetten',
            'Of de koperen punten recht tegenover elkaar staan',
            'De vorm van de koperen punten en de frees',
            'De puntenteller op nul zetten',
            'De knijpkracht van de tang, met een krachtmeter',
          ],
          answers: [
            'Of de koperen punten recht tegenover elkaar staan',
            'De vorm van de koperen punten en de frees',
            'De knijpkracht van de tang, met een krachtmeter',
          ],
          why: 'Een insteller zoekt eerst de oorzaak in kappen, frees, koelwater, uitlijning en tangkracht. Meer stroom op een slechte kap geeft alleen spatten en deuken.',
        },
        {
          q: 'Een fabriek gaat met dezelfde puntlastangen van kaal naar verzinkt staal. De koperen punten worden na evenveel lassen bijgefreesd als eerst. Wat gebeurt er waarschijnlijk?',
          options: [
            'Niets: zink doet niets met koperen punten',
            'De punten slijten sneller en de las wordt eerder te klein',
            'De punten gaan langer mee, omdat zink smeert',
            'De stroom hoeft niet meer mee omhoog met de slijtage',
          ],
          answer: 'De punten slijten sneller en de las wordt eerder te klein',
          why: 'Zink mengt zich met het koper en vreet de punten aan. Ze worden dus sneller breed dan bij kaal staal, en dan spreidt de stroom zich uit. Frees je niet vaker bij, dan worden de lassen te klein voordat de beurt komt.',
        },
      ],
      practice: [
        {
          q: 'Bij een puntlastang drukken twee koperen punten de platen samen. Ze worden met water gekoeld en af en toe bijgefreesd. Je ziet vier storingen. Wat is bij elk de waarschijnlijke oorzaak?',
          kind: 'match',
          pairs: [
            ['De koperen punten worden snel zacht', 'Er stroomt te weinig koelwater'],
            ['Twee punten raken elkaar maar half', 'De armen van de tang staan niet recht tegenover elkaar'],
            ['De stroom is automatisch al ver verhoogd', 'Het frezen haalt de slijtage niet weg'],
            ['Eén punt geeft een scheve afdruk', 'Het vlak van die punt zelf is ongelijk'],
          ],
          why: 'Koper wordt zacht als het te heet wordt. Staan de punten naast elkaar, dan raken ze maar een deel van elkaar. De besturing geeft meer stroom als de punten breder worden, dus veel extra stroom verraadt een frees die niets meer doet.',
        },
      ],
      situation: {
        scene: 'Je loopt mee in een carrosseriebouw. De ploegleider klaagt over de kosten van kappen en stelt voor om elke 400 punten te frezen in plaats van elke 200.',
        ask: 'Wat vraag je?',
        model: 'Wat zeggen de data: hoe groot zijn de laslenzen bij 200, 300 en 400 punten na het frezen, uit ultrasone metingen of beiteltests? Hoeveel snijdt de frees per beurt, en hoeveel freesbeurten haalt een kap? En wat kost een kap tegenover één carrosserie die nagekeken moet worden? Ik zou het eerst op één tang proberen, met extra ultrasone controles, en pas uitrollen als de lenzen boven het minimum blijven.',
        rubric: [
          'Vraagt naar lensmaat tegen het aantal punten sinds het frezen',
          'Weegt de kapkosten af tegen het risico op afkeur',
          'Stelt een proef op één tang met extra controles voor',
        ],
      },
      sayIt: 'Leg een ploegleider in 60 seconden uit waarom je een slijtende kap niet met alleen meer stroom oplost.',
      terms: [
        {
          term: 'Puntenteller',
          def: 'De teller in de lasbesturing die de punten sinds het laatste kappenfrezen telt.',
        },
        {
          term: 'Kappenwissel',
          def: 'Een versleten kap, na een aantal freesbeurten te kort, vervangen door een nieuwe; vaak automatisch.',
        },
        {
          term: 'Kapafdruk',
          def: 'Afdruk van het kapvlak op papier met carbon, om te zien of het rond, gecentreerd en op maat is.',
        },
        {
          term: 'Koelwater',
          def: 'Water dat de kappen van binnen koelt; valt het weg, dan slijten ze snel.',
        },
        {
          term: 'Uitlijning',
          def: 'Of de twee kappen precies recht tegenover elkaar staan.',
        },
      ],
    },
    {
      id: 'eng.joining.spotquality',
      gist: 'Peeltest en ultrasoon controleren de lens; een adaptieve regeling meet elk punt terwijl het gelast wordt, maar vervangt de controle niet.',
      figure: 'eng.joining.spot',
      title: 'Laspunten controleren: peeltest, ultrasoon en adaptieve regeling',
      pre: [
        {
          lintOk: 'Een vreemde breuk wijten aan de test is een gewone reflex; de les leest er een te klein of bros punt in.',
          q: 'Je trekt twee platen los om een laspunt te testen (een peeltest). Meestal scheurt er dan een rond knoopje uit een van de platen. Nu breekt de las zelf, precies tussen de platen. Wat zegt dat?',
          options: [
            'Het punt is verdacht: te klein of te bros',
            'Het punt is extra sterk',
            'De test is verkeerd uitgevoerd en moet over',
            'Er zat te veel stroom in het punt',
          ],
          answer: 'Het punt is verdacht: te klein of te bros',
          why: 'In zacht staal is een goed punt sterker dan de plaat eromheen, dus de plaat scheurt het eerst. Breekt de las zelf, dan is de gesmolten kern waarschijnlijk te klein of te bros.',
        },
      ],
      parts: [
        {
          id: 'peel',
          title: 'Peel- en beiteltest',
          teach: [
            'Bij de peeltest trek je twee gelaste stroken uit elkaar, of je sloopt een heel onderdeel. Een goed punt trekt een knoop uit de plaat: een rond propje lasmetaal. Meet de grootste en de kleinste diameter, haaks op elkaar. Neem het gemiddelde en vergelijk dat met de eis.\n\nDe beiteltest drijft een wig naast het punt tussen de platen. Destructief tot het punt breekt, of niet-destructief tot een vaste spleet, zodat het onderdeel bruikbaar blijft. Breekt het punt door het lasvlak, dan heet dat grensvlakbreuk: in zacht staal een afkeur.',
          ],
          why: [
            'Bij een goed punt is de lens sterker dan de plaat eromheen, dus bij het trekken scheurt de plaat en komt er een knoop uit. Scheurt het punt door het lasvlak, dan was de lens te klein of te bros.',
          ],
          simpler: [
            'Plak plakband stevig op papier en trek hem eraf. Zit de plak goed, dan scheurt het papier mee en blijft er een stukje aan de band hangen. Laat de band los zonder papier, dan zat hij niet goed. Zo vertelt de peeltest hoe goed het punt was.',
          ],
          pictures: [
            {
              id: 'eng.joining.spotquality.button',
              alt: 'De knoop meten in drie stappen: de grootste en de kleinste diameter meten, het gemiddelde nemen en vergelijken met de eis.',
            },
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'ultra',
          title: 'Ultrasoon meten',
          teach: [
            'Slopen is duur, dus fabrieken meten de meeste punten ultrasoon. Een kleine taster met een waterkussentje staat op het punt. Bij een goede laslens loopt het geluid door beide platen en zie je echo’s op de afstand van het hele pakket. Bij een plakpunt, platen die alleen aan elkaar kleven zonder echte lens, kaatst het geluid terug op het grensvlak, met echo’s op de afstand van de bovenste plaat.\n\nDe operator moet getraind zijn, en zijn metingen worden geregeld vergeleken met gesloopte delen.',
          ],
          why: [
            'Geluid gaat door een samengesmolten lens heen en kaatst terug van de onderkant van het pakket. Een plakpunt heeft een grensvlak, daar kaatst het geluid al terug aan de bovenplaat.',
          ],
          simpler: [
            'Een echolood op een boot stuurt geluid naar beneden en meet wanneer de echo terugkomt. Komt hij snel terug, dan is er dichtbij iets hards. Zo laat de echo bij een laspunt zien tot waar het geluid is gekomen: door de lens, of niet.',
          ],
          pictures: [
            {
              id: 'eng.joining.spotquality.checks',
              alt: 'Tabel met peeltest en ultrasoon: wat een goed punt laat zien en wat een verdacht punt.',
            },
          ],
          ask: ['r2'],
        },
        {
          id: 'adaptive',
          title: 'Adaptieve regeling',
          teach: [
            'Een adaptieve regeling meet elk punt terwijl het gelast wordt: de dynamische weerstand (hoe de elektrische weerstand verandert als het metaal smelt), uit spanning en stroom, of hoe ver de kappen uit elkaar gaan als de lens uitzet. Wijkt dat af, dan past de besturing stroom of tijd binnen hetzelfde punt aan en logt het resultaat.\n\nDat vervangt de controle niet, maar verandert het plan: minder slopen, en de data laten per tang zien waar het verloopt.',
          ],
          why: [
            'Wanneer het metaal smelt, daalt de elektrische weerstand en zetten de platen uit. De besturing leest dat af uit spanning, stroom of kapbeweging en stuurt dan bij binnen hetzelfde punt.',
          ],
          simpler: [
            'Een thermostaat meet tijdens het bakken hoe warm de oven is en stuurt de verwarming bij. Een adaptieve regeling doet dat bij elk punt: hij meet onderweg wat het metaal doet en past de stroom aan, en schrijft op wat er gebeurde.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'plan',
          title: 'Het controleplan',
          teach: [
            'De proces-engineer beslist over het controleplan. Welke punten zijn kritisch, bijvoorbeeld bij gordels en stoelen? Hoe vaak meten we per tang? En wat gebeurt er bij een te klein punt: alles sinds de laatste goede meting in quarantaine, vaker meten, de oorzaak zoeken in kappen, kracht of pasvorm (fit-up: hoe goed de platen op elkaar aansluiten).\n\nHoe je bepaalt of een proces stabiel genoeg is om minder te meten, staat in de module Kwaliteit (procesgeschiktheid).',
          ],
          why: [
            'Een fout in één punt herhaalt zich in elk onderdeel na de laatste goede meting, want de oorzaak, zoals een versleten kap, blijft werken. Daarom meet je kritische punten vaak en zet je alles sinds die meting vast.',
          ],
          simpler: [
            'Een museumbewaker loopt elke paar minuten langs het onbetaalbare beeld en eens per uur langs de museumwinkel, omdat een verlies daar het zwaarst weegt. Zo kiest ook de proces-engineer welke punten het strengst en het vaakst worden gecontroleerd.',
          ],
          example: {
            kind: 'faded',
            text: 'Een plaat van 1,5 mm wordt op een plaat van 2,0 mm gelast. De eis is 4√t, met t de dunste plaat: een knoop van minstens 4,9 mm. De ochtendsloop van tang 12 geeft drie punten. Punt 1: knoop van 5,6 en 5,2 mm, gemiddeld 5,4 mm. Punt 2: knoop van 5,1 en 4,5 mm, gemiddeld 4,8 mm. Punt 3 breekt door het lasvlak.',
            ask: 'Welke punten zijn goed, en wat doe je nu?',
            reveal: 'Punt 1 is goed. Punt 2 zit net onder 4,9 mm: afkeur. Punt 3 is grensvlakbreuk, afkeur in dit staal. Dus: alle carrosserieën sinds de laatste goede controle van tang 12 in quarantaine en ultrasoon meten. Dan kappen, frees, kracht en uitlijning van tang 12 checken voordat er aan de stroom gedraaid wordt.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Eén knoop onder de 4,9 op tang twaalf en één grensvlakbreuk. Alles sinds de laatste goede meting in quarantaine, en de volgende carrosserie gaat de sloop in.”',
      recall: [
        {
          q: 'Je puntlast een plaat van 0,8 mm op een plaat van 2,5 mm. Welke plaat bepaalt hoe breed de las minstens moet zijn?',
          options: [
            'De dikste plaat',
            'De plaat die eerst wordt gelast',
            'Het gemiddelde van de platen',
            'De dunste plaat',
          ],
          answer: 'De dunste plaat',
          why: 'De vuistregel 4√t gebruikt de dunste plaat, want die scheurt als eerste uit. Een lens die te klein is voor de dunste plaat houdt het punt niet bij elkaar.',
        },
        {
          q: 'Je trekt een puntlas los en er scheurt een ovaal rondje uit de plaat: 6 mm in de ene richting en 5 mm in de andere. De eis is minstens 5,2 mm. De afspraak is dat je beide richtingen meetelt. Wat doe je?',
          options: [
            '5 mm vergelijken met de eis: de kleinste maat',
            '6 mm vergelijken met de eis: de grootste maat',
            '5,5 mm vergelijken met de eis: het gemiddelde',
            '11 mm vergelijken met de eis: de twee maten samen',
          ],
          answer: '5,5 mm vergelijken met de eis: het gemiddelde',
          why: 'Zo’n rondje is zelden mooi rond. Eén richting nemen geeft een te gunstig of te streng beeld, dus neem je het gemiddelde van de grootste en de kleinste maat: hier 5,5 mm. Een duidelijk ovaal punt is wel een reden om de tang na te kijken.',
        },
        {
          q: 'Je controleert een puntlas in twee platen met ultrasoon geluid. Je ziet alleen echo’s die van de bovenste plaat komen. Wat betekent dat?',
          options: [
            'Een goede las, door beide platen heen gesmolten',
            'Een plakpunt: geluid kaatst terug',
            'Te veel stroom tijdens het lassen',
            'Een extra dikke las tussen de platen',
          ],
          answer: 'Een plakpunt: geluid kaatst terug',
          why: 'Bij een goede las zijn de platen één geheel, dus het geluid loopt door tot de onderkant van de onderste plaat. Komt het al bij de bovenste plaat terug, dan zit daar nog een kier. De platen plakken dan alleen aan elkaar.',
        },
        {
          lintOk: 'De elektrode wordt echt warm, dus meten lijkt logisch; de regeling volgt weerstand of kapbeweging.',
          q: 'Een slimme puntlasbesturing stuurt de stroom bij terwijl een punt wordt gelast (adaptief). Waaraan meet ze hoe de las groeit?',
          options: [
            'Aan de weerstand of de beweging van de punten',
            'Aan het geluid dat de tang maakt',
            'Aan de afstand tussen twee laspunten',
            'Aan de temperatuur van de koperen punten',
          ],
          answer: 'Aan de weerstand of de beweging van de punten',
          why: 'Als het metaal smelt, verandert de weerstand en duwt het zwellende metaal de punten iets uit elkaar. Daaraan merkt de besturing hoe ver de las is. Ze kan de stroom dan nog bijstellen terwijl het punt wordt gemaakt.',
        },
        {
          q: 'Een autofabriek maakt duizenden laspunten per dag en kan ze niet allemaal openbreken. Daarom komt er een controleplan. Wat zet je daarin? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Welke punten kritisch zijn, zoals bij gordels en stoelen',
            'Hoe snel de robot tussen de punten beweegt',
            'Hoe vaak per tang wordt gemeten',
            'Welke punten je mag overslaan als de lijn achterloopt',
          ],
          answers: [
            'Welke punten kritisch zijn, zoals bij gordels en stoelen',
            'Hoe vaak per tang wordt gemeten',
          ],
          why: 'Je kunt maar een klein deel openbreken, dus kies je waar je kijkt: eerst de punten die iemand moeten beschermen. Elke tang slijt in haar eigen tempo, dus meet je per tang. Juist als de lijn achterloopt, wordt er gehaast. Dan is een controle overslaan het gevaarlijkst.',
        },
      ],
      practice: [
        {
          q: 'Een puntlas kun je op vier manieren controleren. Wat doet of toont elke manier?',
          kind: 'match',
          pairs: [
            ['Peeltest', 'Een goede las scheurt een rondje uit de plaat'],
            ['Beiteltest', 'Een wig naast de las, tot een vaste spleet, zonder te breken'],
            ['Ultrasoon', 'Echo’s laten zien of de las door beide platen loopt'],
            ['Adaptieve regeling', 'Meet elke las terwijl die wordt gemaakt'],
          ],
          why: 'Een peeltest zegt het meest, maar het deel is daarna kapot. De beitel gaat tot een vaste spleet, dus een goede las overleeft hem. Ultrasoon beschadigt niets. Alleen de regeling bekijkt elke las, omdat ze tijdens het lassen meet.',
        },
      ],
      situation: {
        scene: 'Een kwaliteitsingenieur wil de dagelijkse sloop van carrosserieën schrappen. De nieuwe adaptieve lasbesturing “garandeert” volgens de leverancier elk punt.',
        ask: 'Wat vraag je?',
        model: 'Hoe goed klopt de adaptieve data met de werkelijkheid: hebben we de signalen vergeleken met gesloopte en ultrasoon gemeten punten, voor elke plaatcombinatie? Welke punten zijn veiligheidskritisch? En hoe merken we verloop op als we niet meer slopen? Ik zou de sloop terugbrengen naar bijvoorbeeld één keer per week als controle op de regeling, niet in één keer schrappen.',
        rubric: [
          'Vraagt of de adaptieve regeling gevalideerd is tegen gesloopte punten',
          'Vraagt naar de kritische punten',
          'Stelt minder slopen voor in plaats van helemaal stoppen',
        ],
      },
      sayIt: 'Leg een kwaliteitsmanager in 60 seconden uit hoe je weet of een laspunt goed is zonder elke auto te slopen.',
      terms: [
        {
          term: 'Peeltest',
          def: 'Twee gelaste stroken of delen uit elkaar trekken en de knoop van elk punt meten.',
        },
        {
          term: 'Beiteltest',
          def: 'Een wig naast het punt tussen de platen drijven; destructief, of niet-destructief tot een vaste spleet.',
        },
        {
          term: 'Knoop',
          def: 'Het ronde propje lasmetaal dat een goed punt bij de peeltest uit de plaat trekt. Bij clinchen: de vervormde plek waarmee de platen in elkaar haken.',
        },
        {
          term: 'Grensvlakbreuk',
          def: 'Een punt dat dwars door het lasvlak breekt in plaats van een knoop uit te trekken; verdacht.',
        },
        {
          term: 'Adaptieve regeling',
          def: 'Lasbesturing die elk punt tijdens het lassen meet en stroom of tijd bijstuurt.',
        },
      ],
    },
    {
      id: 'eng.joining.spotlobe',
      gist: 'Het lasvenster loopt van de stroom voor de minimale lens tot uitspatten; de breedte is je marge, en verzinkt staal maakt het smaller.',
      figure: 'eng.joining.spot',
      title: 'Het lasvenster en lastige materialen',
      pre: [
        {
          q: 'Bij puntlassen maakt stroom het metaal zo heet dat twee platen aan elkaar smelten. Een autofabriek stapt over van staal naar aluminium en heeft opeens veel meer stroom nodig. Waarom?',
          options: [
            'Stroom loopt makkelijk door aluminium, dus het wordt minder heet',
            'Aluminium is zachter, dus de tang knijpt de platen te dun',
            'Aluminium smelt pas bij een hogere temperatuur dan staal',
            'Aluminium is lichter, dus de tang drukt er minder hard op',
          ],
          answer: 'Stroom loopt makkelijk door aluminium, dus het wordt minder heet',
          why: 'Metaal wordt heet doordat het de stroom tegenhoudt. Aluminium houdt weinig tegen, dus dezelfde stroom geeft weinig warmte. Je hebt grofweg twee tot drie keer de stroom van staal nodig. Smelten doet aluminium juist al bij een lagere temperatuur.',
        },
      ],
      parts: [
        {
          id: 'window',
          title: 'Het lasvenster',
          teach: [
            'Het lasvenster is een grafiek van stroom tegen lastijd. Aan de onderkant ligt de stroom waarbij de lens net de minimummaat haalt; aan de bovenkant de stroom waarbij uitspatten begint. De breedte in kA is je marge tegen kapslijtage, slechte pasvorm en variatie in coating.\n\nEngineers meten het venster op proefstroken voor elke plaatcombinatie, zoals 1,2 mm op 1,0 mm of drie platen op elkaar, volgens ISO 14327 of AWS D8.9. Een smal venster betekent: weinig ruimte voor fouten.',
          ],
          why: [
            'Onder een bepaalde stroom smelt er geen lens van de minimummaat, en boven een andere stroom spat het metaal weg. Het gebied ertussen is het venster, en een breed venster vangt slijtage en variatie op.',
          ],
          simpler: [
            'Een radio die op een sterk station staat, klinkt nog goed als je de knop een beetje draait. Bij een zwak station geeft het kleinste draaitje alleen ruis. Het lasvenster is dat bereik voor de stroom: hoe breder, hoe meer ruimte voor fouten.',
          ],
          ask: ['r0'],
        },
        {
          id: 'coated',
          title: 'Verzinkt staal en AHSS',
          teach: [
            'Verzinkt staal vraagt meer stroom en vaak langere tijd. Het zink smelt vroeg, verlaagt de weerstand tussen de platen en vreet het koper aan; het venster is smaller dan bij onbekleed staal.\n\nAHSS, geavanceerd hogesterktestaal zoals dual-phase-staal (harde korrels in een zachte basis) en warmgevormd boorstaal, heeft een hogere weerstand en sterkte. Het vraagt meer tangkracht en vaak een meerpulsprogramma: een paar stroompulsen achter elkaar, zoals voorpuls, laspuls en nawarmpuls. Grensvlakbreuk komt hier vaker voor, dus de eisen per klant verschillen.',
          ],
          why: [
            'Zink smelt vroeg, verlaagt de weerstand tussen de platen en tast de koperen kappen aan. Er is dus meer stroom nodig en het venster wordt smaller, ook omdat hogesterktestaal zelf meer kracht en pulsen vraagt.',
          ],
          simpler: [
            'Strooizout laat ijs op de weg al bij lagere temperatuur smelten, maar het vreet ook aan je auto. Zo gedraagt zink zich: het smelt vroeg, verandert hoe de stroom door de platen gaat en tast het koper van de kappen aan.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'alu',
          title: 'Aluminium puntlassen',
          teach: [
            'Aluminium vraagt grofweg twee tot drie keer de stroom van staal, in een kortere tijd: voor 1,2 mm plaat geeft TWI zo’n 22 tot 28 kA. Het aluminium legeert met het koper, dus de kappen slijten veel sneller dan op staal.\n\nDaarom kiezen veel aluminium carrosseriebouwers voor zelfponsende klinknagels of lijm in plaats van puntlassen. Wie toch aluminium puntlast, heeft zware tangen, vaak schuren of frezen en strakke procescontrole nodig.',
          ],
          why: [
            'Aluminium geleidt stroom en warmte veel beter dan staal, dus er ontstaat minder warmte per ampère en de warmte verdwijnt snel. Daarom is zeer veel stroom nodig, en het aluminium legeert met het koper van de kappen.',
          ],
          simpler: [
            'Op het fornuis warmt een aluminium pan snel op en geeft de warmte meteen weer door, zodat je een flink vuur nodig hebt om een plek echt heet te krijgen. Zo gaat het met stroom in aluminium: veel stroom nodig voor een lens.',
          ],
          ask: ['r3'],
        },
        {
          id: 'manager',
          title: 'Wat een manager weegt',
          teach: [
            'Wat een manager weegt: welke plaatcombinatie heeft het smalste venster, en hoe dicht draaien we tegen de rand? Wat gebeurt er als inkoop een andere staalleverancier of coating kiest: meten we het venster opnieuw? Hebben de tangen genoeg stroom en kracht voor het nieuwe materiaal?\n\nEen nieuw model met meer AHSS of aluminium kan betekenen: nieuwe tangen, nieuwe lasprogramma’s en weken aan proeven. Dat hoort in de investering, niet in de aanloopproblemen.',
          ],
          why: [
            'Elke plaatcombinatie heeft een eigen venster, en een ander materiaal verschuift de grenzen. Wie een staalsoort, coating of model wisselt zonder te meten, kan dus buiten het venster lassen zonder het te weten.',
          ],
          simpler: [
            'Wie een winkel een nieuwe soort vloer geeft, merkt dat de oude schuurmachine niet meer past: andere vloer, ander gereedschap en tijd voor proeven. Een nieuw materiaal in de carrosserie vraagt zo ook nieuwe tangen en lasprogramma’s.',
          ],
          pictures: [
            {
              id: 'eng.joining.spotlobe.zinc',
              alt: 'Raster van het lasvenster per stroom, zonder zinklaag en op verzinkt DP600: van 6,9 tot 9,1 kA tegen van 7,6 tot 9,0 kA.',
            },
          ],
          example: {
            kind: 'faded',
            text: 'Een venstertest op 1,2 mm verzinkt DP600 (een dual-phase AHSS) op 1,0 mm plaat, bij 300 ms lastijd: de lens haalt de minimummaat bij 7,6 kA, uitspatten begint bij 9,0 kA: een lasvenster van 7,6 tot 9,0 kA. Dezelfde combinatie zonder zinklaag had een venster van 6,9 tot 9,1 kA. Onder het venster is de lens te klein, erboven begint uitspatten.\n\nGangbare praktijk: zet de stroom in het bovenste deel van het venster, een paar honderd ampère onder uitspatten, omdat kapslijtage de lens in de loop van de tijd kleiner maakt.',
            ask: 'Is het venster met zink breder of smaller dan zonder, en waar zet je de stroom?',
            reveal: 'Smaller: 1,4 kA breed tegen 2,2 kA zonder zink, dus ruim een derde minder marge. Zet de stroom bijvoorbeeld op 8,7 kA: 0,3 kA onder uitspatten en 1,1 kA boven het minimum. Die 1,1 kA is alle ruimte voor slijtage, dus de frees en de stepper moeten strak staan.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Op de oude coating hadden we twee kA venster, op deze amper anderhalf. Zet je hem op 8,7, dan zit je driehonderd ampère van uitspatten: één slechte pasvorm en hij spuugt.”',
      recall: [
        {
          q: 'Je test bij welke stroom een puntlas groot genoeg is en bij welke stroom het gaat spatten. Die twee waarden liggen dicht bij elkaar. Wat zegt dat?',
          options: [
            'Je hebt veel speling en het proces is stabiel',
            'De koperen punten moeten juist breder worden',
            'De platen zijn te dik voor de tang',
            'Er is weinig ruimte voor slijtage en variatie',
          ],
          answer: 'Er is weinig ruimte voor slijtage en variatie',
          why: 'De breedte van het venster is je marge. Een smal venster laat weinig ruimte voor kapslijtage, slechte pasvorm en variatie in de coating voordat de lens te klein wordt of uitspat.',
        },
        {
          q: 'Het lasvenster is het bereik van de stroom waarin een puntlas groot genoeg is zonder te spatten. Door een nieuwe coating wordt het smaller. Wat betekent dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Er is minder marge tegen slijtage van de koperen laspunten (kappen)',
            'Er is meer ruimte om de stroom hoog te zetten',
            'Er is minder marge tegen een kier tussen de platen (slechte pasvorm)',
            'Een kleine afwijking raakt eerder de rand van het venster',
          ],
          answers: [
            'Er is minder marge tegen slijtage van de koperen laspunten (kappen)',
            'Er is minder marge tegen een kier tussen de platen (slechte pasvorm)',
            'Een kleine afwijking raakt eerder de rand van het venster',
          ],
          why: 'Bij te weinig stroom is de las te klein, bij te veel spat hij. Een smal venster betekent dat die twee dicht bij elkaar liggen. Een versleten kap of een kier tussen de platen is dan al genoeg om erbuiten te vallen. Controleer dus vaker.',
        },
        {
          q: 'Bij puntlassen komt de warmte van de weerstand tussen de twee platen. Op verzinkt staal moet een lasser meer stroom zetten dan op kaal staal. Waarom?',
          options: [
            'Verzinkte plaat is dikker en heeft dus meer nodig',
            'Zink is harder dan staal en laat zich slecht indrukken',
            'Zink houdt de stroom tegen, als een isolerende laag',
            'Zink smelt snel en verlaagt de weerstand ertussen',
          ],
          answer: 'Zink smelt snel en verlaagt de weerstand ertussen',
          why: 'Het zachte, gesmolten zink vult de kleine kiertjes tussen de platen. De stroom kan er dan makkelijk door en maakt minder warmte. Met meer stroom haal je dat weer in. Het zink slijt ook de koperen punten sneller.',
        },
        {
          q: 'Een fabriek last nu staalplaat met puntlastangen en denkt over aluminium. Aluminium geleidt stroom veel beter dan staal en hecht zich makkelijk aan koper. Wat wordt het grootste probleem met de tangen?',
          options: [
            'Ze geven te veel stroom en verbranden de plaat',
            'Ze hebben veel meer stroom nodig en slijten snel',
            'Ze worden niet heet genoeg, want aluminium smelt later',
            'Ze hebben een beschermgas nodig om te werken',
          ],
          answer: 'Ze hebben veel meer stroom nodig en slijten snel',
          why: 'Wat stroom goed geleidt, wordt er minder warm van, dus je hebt twee tot drie keer zoveel stroom nodig. En de koperen punten vervuilen met aluminium en moeten vaak worden bijgefreesd. Bestaande tangen kunnen dat vaak niet aan.',
        },
        {
          q: 'Inkoop bestelt de platen voortaan bij een andere leverancier, met een andere coating. De dikte blijft gelijk en de platen worden gepuntlast. Wat stel je voor?',
          hint: 'Let op wat er verandert en wat gelijk blijft. Waar zit de coating tijdens een punt, en wat kan dat uitmaken?',
          options: [
            'De stroom laten staan: de dikte is toch gelijk',
            'Opnieuw testen bij welke stroom de las goed is',
            'De knijpkracht van de tang halveren',
            'Meteen overstappen op aluminium platen',
          ],
          answer: 'Opnieuw testen bij welke stroom de las goed is',
          why: 'Een andere coating verschuift de grenzen van het venster. Alleen meten laat zien of de huidige stroom nog binnen het venster ligt, voordat de fout in de productie zit.',
        },
      ],
      practice: [
        {
          q: 'Een lasrobot last platen op losse punten: een tang knijpt ze samen en stuurt er stroom door. Wat moet je bij elk soort plaat anders doen of verwachten?',
          kind: 'match',
          pairs: [
            ['Gewoon staal zonder laagje', 'Het makkelijkst: stroom en tijd komen niet zo nauw'],
            ['Staal met een laagje zink', 'Meer stroom, want het laagje smelt en verspreidt die'],
            ['Extra sterk staal', 'De tang harder laten knijpen, want de plaat veert terug'],
            ['Aluminium', 'De meeste stroom, en de punten van de tang slijten snel'],
          ],
          why: 'Zink smelt tussen de platen en maakt de weg voor de stroom te makkelijk, dus er is meer nodig. Sterk staal veert terug en vraagt kracht. Aluminium geleidt zo goed dat het moeilijk heet wordt. Gewoon staal heeft geen van die problemen.',
        },
      ],
      situation: {
        scene: 'Inkoop bij een autotoeleverancier stapt voor een carrosseriepaneel over op een goedkopere staalleverancier met een andere zinklaag. De start is over zes weken. De productiemanager vraagt of dat “gewoon kan”.',
        ask: 'Wat vraag je?',
        model: 'Is het lasvenster gemeten voor de nieuwe plaatcombinaties, en hoe breed is het tegenover het oude? Waar staat onze stroom nu in dat venster? Moeten de lasprogramma’s, het freesinterval of de stepper mee veranderen? Ik zou vóór de start een venstertest laten doen, en de eerste carrosserieën extra ultrasoon laten meten. En wie tekent de vrijgave: kwaliteit, engineering of inkoop?',
        rubric: [
          'Vraagt naar een nieuwe venstertest op de nieuwe coating',
          'Vraagt waar de huidige instelling in het venster valt',
          'Plant extra controles op de eerste productie en een duidelijke vrijgave',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom een andere zinklaag op het staal het puntlassen kan raken.',
      terms: [
        {
          term: 'Lasvenster',
          def: 'Het gebied van stroom en lastijd tussen de minimale lensmaat en het begin van uitspatten; de breedte is je marge.',
        },
        {
          term: 'Plaatcombinatie',
          def: 'De platen die samen gelast worden, met hun dikte, staalsoort en coating; elk heeft een eigen lasvenster.',
        },
        {
          term: 'AHSS',
          def: 'Geavanceerd hogesterktestaal (advanced high-strength steel), zoals dual-phase en warmgevormd boorstaal.',
        },
        {
          term: 'Meerpulsprogramma',
          def: 'Een lasprogramma met meerdere stroompulsen achter elkaar, bijvoorbeeld voor AHSS.',
        },
      ],
    },
    {
      id: 'eng.joining.defects',
      gist: 'Porositeit komt van gasverlies of vuil, een bindingsfout van te weinig warmte of te snel lassen, en een scheur wordt nooit geaccepteerd.',
      figure: 'eng.joining.ndt',
      title: 'Lasfouten en hun oorzaken',
      pre: [
        {
          q: 'Een las moet straks een zware last dragen. Je keurt hem met het blote oog. Welke fout is dan het gevaarlijkst?',
          options: [
            'Metaaldruppels die naast de las zijn vastgeplakt',
            'Een verkleurde rand in het staal naast de las',
            'Een groefje langs de rand van de las',
            'Lasmetaal dat op de plaat ligt maar niet vastzit',
          ],
          answer: 'Lasmetaal dat op de plaat ligt maar niet vastzit',
          why: 'Dit heet een bindingsfout: de las ziet er glad en netjes uit, maar is niet met de plaat versmolten. Je merkt het pas als er kracht op komt. Druppels, verkleuring en een groefje zie je tenminste, dus die kun je laten beoordelen en herstellen.',
        },
      ],
      parts: [
        {
          id: 'pores',
          title: 'Porositeit: gas in de las',
          teach: [
            'Porositeit: gasbelletjes die in de las zijn opgesloten. Oorzaken: het beschermgas viel weg (tocht, te laag debiet, spatten die het gasmondstuk verstoppen), of het metaal was vuil, vettig of nat, of zink van een coating verdampte.\n\nPoriën aan het oppervlak zie je als speldenprikjes; poriën binnenin vragen röntgen- of ultrasoon onderzoek (geluidspulsen die op fouten terugkaatsen). Een paar kleine poriën mag vaak; een hele rij niet.',
          ],
          why: [
            'Gas dat in het vloeibare metaal is opgelost, kan niet ontsnappen als het stolt en blijft als bel zitten. Valt het beschermgas weg of is er vocht, vet of zink, dan komt gas of lucht in het smeltbad.',
          ],
          simpler: [
            'Bij een pannenkoek in de pan komen bellen omhoog en blijven er gaatjes achter als het beslag stolt. In een las gebeurt dat ook: gas in het vloeibare metaal kan niet meer ontsnappen zodra het hard wordt, en blijft als gaatje zitten. Vet of vocht op het werkstuk levert extra gas.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fusion',
          title: 'Bindingsfouten: niet versmolten',
          teach: [
            'Bindingsfout: het lasmetaal ligt op het werkstuk zonder erin op te smelten, als lijm op een vettig vlak. Onvolledige doorlassing: de las kwam niet tot de grondnaad, de onderkant van de naad. Oorzaken: te weinig warmte, te snel lassen, de verkeerde toortshoek, een slecht voorbereide naad.\n\nDit is de meest gevreesde fout: een las kan er van buiten perfect uitzien en binnenin een platte, scheurachtige spleet verbergen. Onder herhaalde belasting groeit die uit tot een scheur.',
          ],
          why: [
            'Smelt het lasmetaal het werkstuk niet mee op, dan ligt het er alleen tegenaan zonder te versmelten. Te weinig warmte of te snel lassen laat het werkstuk koud, en van buiten ziet de las er toch vol uit.',
          ],
          simpler: [
            'Een kleedje op een gladde vloer lijkt vast te liggen, maar rust er alleen op en schuift bij een duw. Een bindingsfout is zo: het lasmetaal ligt op het werkstuk zonder erin vast te zitten. Van buiten zie je het niet, en onder wisselende belasting groeit de spleet uit tot een scheur.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cracks',
          title: 'Scheuren: warm en koud',
          teach: [
            'Scheuren worden nooit geaccepteerd. Warmscheuren ontstaan tijdens het stollen, midden in de rups (de lijn lasmetaal). Koudscheuren, ook waterstofscheuren genoemd, ontstaan uren na het lassen, in de warmtebeïnvloede zone (het staal naast de las dat heet werd) van hogesterktestaal; vocht brengt de waterstof binnen.\n\nDe remedie: droog toevoegmateriaal en voorwarmen, de delen vooraf opwarmen tot bijvoorbeeld 100 °C. Bij dikke lassen en sterkere staalsoorten laten normen zoals EN 1090 de laatste scheurcontrole wachten, vaak 16 tot 48 uur.',
          ],
          why: [
            'Warmscheuren ontstaan als het laatste vloeibare metaal in het midden stolt en krimp het uit elkaar trekt. Koudscheuren komen door waterstof uit vocht, die in hard staal blijft zitten en het uren later laat scheuren.',
          ],
          simpler: [
            'Klei dat in de zon droogt, krimpt en barst als de buitenkant sneller droogt dan de binnenkant. Zo trekt ook een stollende las zich samen en scheurt hij soms in het midden. Een waterstofscheur is de sluipende variant: die komt pas als de las allang is afgekoeld.',
          ],
          ask: ['r2'],
        },
        {
          id: 'distortion',
          title: 'Vervorming door krimp',
          teach: [
            'Vervorming: warmte zet het metaal uit en afkoelen laat het krimpen, dus delen trekken krom en hoeken trekken dicht. Het is meer een fout van het onderdeel dan van de las. Remedies: lasmallen (vasthoudframes) en klemmen, de delen vooraf in de tegengestelde hoek zetten, een uitgebalanceerde lasvolgorde, en minder warmte.\n\nSpatten (metaaldruppels naast de las) en een kleine randinkarteling (een groefje langs de rand van de las) zijn meestal cosmetisch of klein.',
          ],
          why: [
            'Verwarmd metaal zet uit en krimpt weer bij afkoelen, maar het koude metaal eromheen houdt de las tegen. Zo trekt de las het onderdeel krom, en een klem of lasmal houdt het onderdeel op zijn plek.',
          ],
          simpler: [
            'Een houten plank die aan de onderkant nat wordt, buigt krom omdat die kant uitzet en de droge kant niet. Bij lassen warmt alleen de las op, krimpt daarna af en trekt het onderdeel mee. Vooraf tegen de verwachte buiging in klemmen helpt, zoals je de plank vooraf andersom vastzet.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'level',
          title: 'Hoe groot mag een fout zijn?',
          teach: [
            'Hoe groot mag een fout zijn? ISO 5817 legt grenzen vast in drie kwaliteitsniveaus: B (het strengst, bijvoorbeeld kranen en drukdelen), C (normaal constructiewerk) en D (licht werk). Op de tekening hoort te staan welk niveau geldt.\n\nDaar wordt over gesteggeld: overal niveau B eisen maakt elke las traag en duur; niveau D op een kraan is gevaarlijk. Een goede vraag: welk kwaliteitsniveau staat op de tekening, en wie heeft dat gekozen?',
          ],
          why: [
            'Een strenger kwaliteitsniveau laat minder fout toe, dus er is meer inspectie, nauwkeuriger werk en herstel nodig. Dat kost tijd en geld, dus het niveau hoort bij wat een bezwijken kost en moet op de tekening staan.',
          ],
          simpler: [
            'Appels voor de fruitschaal moeten glad en zonder vlekje zijn, voor sap mag een appel gedeukt zijn. Zo hoort bij een las die veel belast wordt een strenge eis, en bij een las die weinig doet een ruimere. Overal de strengste eis maakt alles traag en duur.',
          ],
          ask: ['r4'],
        },
        {
          id: 'boom',
          title: 'Een giek met bindingsfouten',
          example: {
            kind: 'worked',
            text: 'Een graafmachinegiek (de lange arm): ultrasoon onderzoek vindt bindingsfouten in 3 van de 40 lassen, allemaal verticaal opgaand gelast door de tweede ploeg.\n\nDe lasmethode zegt een lassnelheid van 300 mm per minuut; gemeten is 405 mm per minuut, 35% te snel, en dat verlaagt de booglasenergie met 26%. De lassers lieten ook de pendelbeweging weg, het heen-en-weer bewegen van de toorts.\n\nWaarom? Na een robotstoring kreeg de ploeg een strakker doel en ging sneller lassen. Elke reparatie betekent de foute las uitgutsen (wegsnijden met een boog en perslucht), opnieuw lassen en opnieuw onderzoeken: zo’n 3,5 uur. De oplossing is een realistische planning en controle op lassnelheid, geen preek over vakmanschap.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Van buiten ziet hij er prachtig uit, maar het ultrasoon onderzoek laat geen binding op de flank zien, de schuine kant van de plaat: de las is daar nooit in opgesmolten. Ze hebben veel te snel gelast.”',
      recall: [
        {
          lintOk: 'Een verkeerde spanning is een echte oorzaak van lasfouten; te hoog geeft juist meer warmte, geen koude flank.',
          q: 'Bij één lasser zit de las steeds aan de zijkant van de naad niet vast aan de plaat. Gas, draad en instellingen zijn in orde. Wat is de waarschijnlijkste oorzaak?',
          options: [
            'De toorts wees niet goed naar die zijkant',
            'De lasspanning stond te hoog',
            'De draad was te dik voor de toorts',
            'De platen waren te sterk voorgewarmd',
          ],
          answer: 'De toorts wees niet goed naar die zijkant',
          why: 'Wijst de toorts van de zijkant weg, dan wordt die rand niet heet genoeg om te smelten. Het lasmetaal ligt er dan alleen tegenaan. Dat heet een bindingsfout, en aan de buitenkant kan de las er toch goed uitzien.',
        },
        {
          q: 'In een werkplaats blaast de lastoorts gas over de las, om de lucht weg te houden. Toch zitten er vandaag steeds gasbelletjes in de lassen. Wat is de waarschijnlijkste oorzaak?',
          options: [
            'Tocht blaast het gas weg, bijvoorbeeld door een open deur',
            'De lasser beweegt te langzaam, zodat de las te breed wordt',
            'Het staal is voor het lassen eerst warm gemaakt',
            'Er zit een dikkere lasdraad in de toorts dan gisteren',
          ],
          answer: 'Tocht blaast het gas weg, bijvoorbeeld door een open deur',
          why: 'Komt er lucht bij het vloeibare staal, dan lost daar gas in op. Stolt het metaal, dan zit dat gas als belletjes vast. Sluit dus de deur, zet een scherm neer of maak het mondstuk schoon. Meer gas geven helpt vaak niet: dat gaat wervelen.',
        },
        {
          q: 'Een las in heel sterk staal zag er na het lassen goed uit. Een dag later zit er een scheur vlak naast de las. Wat is het waarschijnlijk?',
          options: [
            'Een warmscheur, van het stollen van de las',
            'Porositeit in de las',
            'Een koudscheur, door waterstof in het staal',
            'Vervorming van het gelaste onderdeel',
          ],
          answer: 'Een koudscheur, door waterstof in het staal',
          why: 'Waterstof uit vocht kruipt bij het lassen het staal in. Vlak naast de las is sterk staal hard en bros geworden. De waterstof heeft uren nodig om daar een scheur te maken, dus je ziet hem pas later. Een warmscheur ontstaat al bij het stollen.',
        },
        {
          q: 'Lasnaden krimpen als ze afkoelen, en trekken een constructie daardoor krom. Twee balken worden met lassen aan beide kanten verbonden. Hoe houd je ze het best recht?',
          options: [
            'De stroom flink hoger zetten',
            'Eerst de ene kant helemaal af lassen',
            'Langzamer lassen, met meer warmte',
            'De kanten om en om lassen',
          ],
          answer: 'De kanten om en om lassen',
          why: 'Las je om en om, dan trekt de krimp naar beide kanten even hard. Wat overblijft vang je op door de delen vooraf een beetje de andere kant op te zetten. Meer warmte of eerst één kant af maakt het juist erger.',
        },
        {
          q: 'Hoe klein lasfouten moeten zijn, staat in een norm met drie niveaus: van D (mild) tot B (streng). Wat klopt over het kiezen van zo’n niveau? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De lasser kiest het niveau terwijl hij last',
            'Het niveau staat op de tekening of in de specificatie',
            'Bij een kraan past niveau D, want dat is goedkoper',
            'Bij een kraan past een strenger niveau dan bij een tuinhek',
          ],
          answers: [
            'Het niveau staat op de tekening of in de specificatie',
            'Bij een kraan past een strenger niveau dan bij een tuinhek',
          ],
          why: 'Alleen de ontwerper weet hoeveel kracht er op de las komt en wat er gebeurt als hij breekt. Daarom ligt het niveau vooraf vast. Bij een kraan kan een breuk levens kosten, dus daar hoort B. De norm is ISO 5817.',
        },
        {
          q: 'Bij veel lassen van de nachtploeg zit het lasmetaal niet goed aan de plaat vast. Dat begon toen de lasrobots een nieuw programma kregen. Wat is het beste eerste voorstel?',
          kind: 'best',
          options: [
            'De nachtploeg een cursus lassen laten volgen',
            'De nieuwe instellingen vergelijken met het geteste lasrecept',
            'De kwaliteitseis voor die lassen verlagen',
            'Meer lassers inzetten om de reparaties snel bij te benen',
          ],
          answer: 'De nieuwe instellingen vergelijken met het geteste lasrecept',
          close: 'De nachtploeg een cursus lassen laten volgen',
          why: 'De fouten kwamen samen met het nieuwe programma, dus kijk je daar eerst. Vergelijken met het lasrecept (de LMB) is zo gedaan. Een cursus voor de nachtploeg is pas de beste stap als de instellingen kloppen en de fouten bij een paar lassers blijven.',
        },
      ],
      practice: [
        {
          q: 'Vier lassen worden afgekeurd, elk om een andere fout. Waardoor ontstaat elke soort fout meestal?',
          kind: 'match',
          pairs: [
            ['Porositeit', 'Beschermgas dat wegwaait of een vuil werkstuk'],
            ['Bindingsfout', 'Te weinig warmte of te snel lassen'],
            ['Waterstofscheur', 'Vocht in hard staal, uren na het lassen'],
            ['Vervorming', 'Krimp bij het afkoelen van de laswarmte'],
          ],
          why: 'Belletjes ontstaan als er lucht of vuil bij het smeltbad komt. Smelt de rand van de plaat niet mee, dan ligt de las er los tegenaan. Waterstof uit vocht heeft uren nodig om hard staal open te drukken. En krimp trekt alles krom.',
        },
      ],
      situation: {
        scene: 'Je bent bij een fabrikant van stalen frames voor kranen. De lascoördinator zegt: “Onze lassen zien er prima uit, we controleren ze allemaal visueel.” Er is geen ander onderzoek.',
        ask: 'Wat vraag je?',
        model: 'Visuele controle vangt oppervlaktefouten, maar bindingsfouten en inwendige scheuren kunnen er van buiten perfect uitzien. Welk kwaliteitsniveau volgens ISO 5817 vraagt de tekening of de klant voor deze dragende lassen, en welk deel krijgt ultrasoon onderzoek, met geluid dat fouten binnenin vindt? Als het antwoord “niets” is, wil ik eerst een steekproef van kritische lassen laten onderzoeken voordat we het over iets anders hebben.',
        rubric: [
          'Benoemt dat visuele controle inwendige fouten mist',
          'Vraagt wat de specificatie, norm of het kwaliteitsniveau eist',
          'Stelt een steekproef met inwendig onderzoek (ultrasoon of röntgen) op kritische lassen voor',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden de vier belangrijkste lasfouten uit en van welke een lasingenieur wakker ligt.',
      terms: [
        {
          term: 'Porositeit',
          def: 'Gasbelletjes die in de las zijn opgesloten.',
        },
        {
          term: 'Bindingsfout',
          def: 'Lasmetaal dat niet is opgesmolten in het basismateriaal of de vorige laag; van buiten vaak onzichtbaar.',
        },
        {
          term: 'Waterstofscheur',
          def: 'Vertraagde scheur in de warmtebeïnvloede zone, door waterstof (uit vocht) en spanning.',
        },
        {
          term: 'Voorwarmen',
          def: 'De delen vooraf opwarmen zodat ze langzamer afkoelen en waterstof kan ontsnappen.',
        },
        {
          term: 'Vervorming',
          def: 'Krom trekken of krimpen van het onderdeel door de laswarmte. Algemeen: een verandering van vorm, ook onder belasting.',
        },
        {
          term: 'ISO 5817',
          def: 'Norm die vastlegt hoe groot lasfouten mogen zijn, in kwaliteitsniveaus B (streng), C en D.',
        },
      ],
    },
    {
      id: 'eng.joining.inspection',
      gist: 'Visueel onderzoek komt eerst; kies daarna de methode bij de gevreesde fout: PT of MT voor het oppervlak, UT of RT voor binnenin.',
      figure: 'eng.joining.ndt',
      title: 'Lasinspectie, LMB en LMK',
      pre: [
        {
          lintOk: 'Vier papieren die in dezelfde lasmap zitten; wie de afkorting niet kent haalt rapport en instructie door elkaar.',
          q: 'Een lasser begint aan een belangrijke las in een drukvat. Hij wil weten welke draad, welk gas, hoeveel stroom en hoeveel lagen hij moet gebruiken. In welk papier staat dat?',
          hint: 'Welke van de vier papieren gebruikt een lasser, welke een keurder en welke een tekenaar?',
          options: [
            'In zijn lascertificaat, dat zegt wat hij kan',
            'In het keuringsrapport van de las',
            'In de lasinstructie, de LMB',
            'In de tekening met de lassymbolen',
          ],
          answer: 'In de lasinstructie, de LMB',
          why: 'Een LMB (lasmethodebeschrijving, in het Engels WPS) is het recept voor één soort las. Zo last iedere lasser hem op de manier die getest is. Het certificaat zegt alleen dat de lasser het kan, en het rapport komt pas na de las.',
        },
      ],
      parts: [
        {
          id: 'vt',
          title: 'Eerst kijken: visueel onderzoek',
          teach: [
            'Visueel onderzoek (VT) komt eerst en is het goedkoopst. De inspecteur kijkt naar lasmaat, randinkarteling, oppervlakteporiën, scheuren en spatten. Bij een hoeklas, de driehoekige las in de hoek tussen twee platen, is de maat de keeldoorsnede, de diepte van de hoek tot het lasoppervlak, gemeten met een lasmaat: een klein metalen meetmalletje.\n\nVT ziet alleen het oppervlak. Bij de meeste staalconstructies krijgt elke las het.',
          ],
          why: [
            'Licht dat van het oppervlak weerkaatst laat maat, randinkarteling en scheuren direct zien, en je meet ze op. Van binnenuit bereikt niets het oog, dus diepere fouten vragen methoden die door het staal kijken.',
          ],
          simpler: [
            'Een huisarts kijkt eerst naar je keel en voelt aan je hals voordat er een scan nodig is. Dat is snel en goedkoop en laat al veel zien. Zo kijkt een lasinspecteur eerst naar de buitenkant van de las, en volgt pas daarna een duurdere methode.',
          ],
          ask: ['r4'],
        },
        {
          id: 'surface',
          title: 'Penetrant en magnetisch: het oppervlak',
          teach: [
            'Penetrantonderzoek (PT): een rode vloeistof wordt opgespoten en trekt in oppervlaktescheuren; na afvegen haalt een wit poederlaagje, de ontwikkelaar, hem eruit als rode lijntjes. Magnetisch onderzoek (MT) werkt op magnetisch staal: het onderdeel wordt gemagnetiseerd en fijn ijzerpoeder hoopt zich op bij scheuren, ook net onder het oppervlak.\n\nBeide zijn goedkoop en snel, maar zien alleen de buitenkant. Samen met VT, UT en RT heet dit NDO: niet-destructief onderzoek, in het Engels NDT.',
          ],
          why: [
            'Penetrant kruipt door haarvaten in een scheur en blijft er zitten als je het oppervlak afveegt. Een scheur in magnetisch staal verstoort het magnetische veld, en daar blijft ijzerpoeder hangen.',
          ],
          simpler: [
            'Schenk gekleurd water in een kop met een haarscheurtje en veeg de kop af: het gekleurde lijntje blijft zichtbaar. Zo werkt penetrant. Strooi je ijzervijlsel boven een magneet, dan blijft het hangen waar het veld het sterkst is, en bij een scheur gebeurt dat ook.',
          ],
          ask: ['r1'],
        },
        {
          id: 'inside',
          title: 'Ultrasoon en röntgen: binnenin',
          model: { id: 'eng.joining.inspection.inside', after: 0 },
          teach: [
            'Ultrasoon onderzoek (UT): een meetkop (taster) op het staal stuurt geluidspulsen naar binnen en luistert naar echo’s van fouten binnenin, zoals bindingsfouten. Er is een getrainde operator nodig die het echobeeld kan lezen.\n\nRadiografie (RT) maakt een röntgenfoto door de las heen; goed voor poriën, maar traag, en het gebied moet ontruimd worden vanwege de straling. Vraag welke methode past bij de fout die je vreest: platte fouten zie je het best met UT, ronde poriën met RT.',
          ],
          why: [
            'Geluid kaatst terug van een grensvlak, dus een platte fout geeft een duidelijke echo. Röntgenstraling wordt door een gat minder gedempt dan door metaal, daarom tonen poriën zich als vlekjes op de opname.',
          ],
          simpler: [
            'Tik met je nagel tegen een keramische mok: een heldere klank betekent heel, een doffe klank een verborgen barst. Zo vindt ultrasoon een platte fout binnenin. Bij een röntgenfoto van de tandarts loopt iedereen de kamer uit, en op de foto zie je holtes als donkere plekjes.',
          ],
          ask: ['r2'],
        },
        {
          id: 'destructive',
          title: 'Destructief testen',
          teach: [
            'Destructieve testen breken proefstukken. Bij puntlassen wrikken de beiteltest en de peeltest de platen uit elkaar; een goed punt scheurt een knoopje, een rond propje las, uit de plaat, en je meet de diameter.\n\nEen macro-ets (een las doorzagen en het zaagvlak met zuur etsen) laat zien hoe diep hij in het materiaal is gesmolten. Buig- en trekproeven gebruik je om lasmethodes goed te keuren. Allemaal op steekproeven: per ploeg, per robot of per partij.',
          ],
          why: [
            'Je ziet pas hoe sterk een las echt is als je hem laat bezwijken. Daarom breek je proefstukken uit een partij en leid je daaruit af hoe goed de rest is. Elk geteste stuk is daarna weg.',
          ],
          simpler: [
            'Een glasfabriek laat een fles op de grond vallen om te zien hoeveel klap hij aankan. Die fles is daarna kapot, maar je weet wel of de rest van de partij sterk genoeg is. Zo kies je wat je opoffert voor de steekproef.',
          ],
          ask: ['r0'],
        },
        {
          id: 'qualify',
          title: 'LMK en LMB: bewijs en recept',
          teach: [
            'Een LMK (lasmethodekwalificatie, Engels WPQR) bewijst dat een recept werkt: er wordt een proefstuk gelast en getest volgens ISO 15614. De LMB (lasmethodebeschrijving, Engels WPS) is het recept dat eruit volgt, bij de werkplek: proces, toevoegmateriaal, gas, bereik voor stroom en spanning, positie, voorwarmen.\n\nLassers worden apart gekwalificeerd volgens ISO 9606, met een certificaat per proces en positie. Voor de meeste dragende staalconstructies onder EN 1090 (de Europese norm voor bouwstaal) is dit verplicht, net als een lascoördinator: degene die verantwoordelijk is voor de laskwaliteit.',
          ],
          why: [
            'Een lasmethode wordt eerst op een proefstuk gelast en beproefd, en dat bewijs is de LMK. Het recept met de bereiken voor stroom en spanning volgt daaruit en is de LMB bij de werkplek.',
          ],
          simpler: [
            'Een architect bouwt eerst een proefhuisje en toetst het. Daaruit volgt de bouwtekening die naar de bouwplaats gaat. Het proefhuisje is de LMK die bewijst dat het werkt, en de bouwtekening is de LMB waar de lasser mee werkt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'plant',
          title: 'Een carrosseriebouwer meet slim',
          example: {
            kind: 'worked',
            text: 'Een carrosseriebouw met 12 lasrobots doet per robot per ploeg een peeltest op één onderdeel: 32 punten, elk knoopje gemeten met een schuifmaat (een meetlat met schuivende bek), minimaal 4,4 mm bij 1,2 mm plaat. De vernielde delen kosten 12 robots × 3 ploegen × €140 = €5.040 per dag.\n\nDus de fabriek voegt handmatige ultrasone controles toe: 200 punten per ploeg zonder iets kapot te maken, met de resultaten in een regelkaart per robot (een grafiek die verloop in de tijd laat zien).\n\nDe peeltests gaan terug naar één keer per dag per robot, en worden nog gebruikt om te checken of de ultrasone metingen kloppen met de echte knoopjes.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Is er een LMB, het lasrecept, voor die las, en is die lasser gekwalificeerd voor verticaal opgaand, van onder naar boven lassen op een staande naad? Want de auditor vraagt naar allebei.”',
      recall: [
        {
          q: 'Een fabriek controleert puntlassen door af en toe een onderdeel open te trekken (een peeltest). Er komen meer robots en ploegen bij. Waarom wordt dat testen dan veel duurder?',
          options: [
            'Voor een peeltest is per robot een eigen meetkop nodig',
            'De punten van de robot slijten sneller door een peeltest',
            'Een extern lab moet de peeltest uitvoeren',
            'De geteste onderdelen zijn kapot en niet te verkopen',
          ],
          answer: 'De geteste onderdelen zijn kapot en niet te verkopen',
          why: 'Je test per robot en per ploeg. Komen er meer bij, dan trek je dus elke dag meer goede onderdelen kapot. Daarom stappen fabrieken bij grote aantallen vaak over op meten met geluid, want dat laat het onderdeel heel.',
        },
        {
          q: 'Je zoekt een heel fijn scheurtje dat aan het oppervlak van een las begint. De las is van roestvast staal dat niet magnetisch is. Welke methode past het best?',
          options: ['IJzerpoeder strooien en een magneet erop zetten', 'Een gekleurde vloeistof in de scheur laten trekken', 'Een röntgenfoto van de hele las maken', 'Een beitel naast de las in de plaat slaan'],
          answer: 'Een gekleurde vloeistof in de scheur laten trekken',
          why: 'De gekleurde vloeistof kruipt in de scheur en komt er bij het ontwikkelen weer uit, zodat je een rode streep ziet. Dat werkt op bijna elk metaal en heet penetrantonderzoek. De methode met een magneet vraagt magnetisch staal.',
        },
        {
          q: 'Je vermoedt dat een dikke las binnenin niet goed aan de plaat vastzit (een bindingsfout). Hoe kom je daarachter zonder het onderdeel te vernielen?',
          options: ['Goed kijken met een lamp (visueel)', 'Rode kleurvloeistof op de las (penetrant)', 'Een beitel in de dikke las slaan', 'Geluid door het staal sturen (ultrasoon)'],
          answer: 'Geluid door het staal sturen (ultrasoon)',
          why: 'Geluid gaat door het staal en kaatst terug op een plek waar het metaal niet vastzit. Zo vind je een fout binnenin. Kijken en kleurvloeistof vinden wat aan het oppervlak komt, en een beitel maakt het onderdeel kapot.',
        },
        {
          lintOk: 'De twee namen omgedraaid, precies de verwisseling die op de vloer voorkomt.',
          q: 'Een bedrijf wil een nieuw soort verbinding gaan lassen. Daarvoor zijn twee documenten nodig: een LMK (Engels: WPQR) en een LMB (WPS). Waarvoor dient elk?',
          hint: 'Eén van de twee ontstaat in het lab, de andere ligt op de werkplek. Welke vraag beantwoordt elk?',
          options: [
            'De LMB bewijst dat de methode werkt, de LMK zegt de lasser wat hij moet doen',
            'De LMK bewijst dat de methode werkt, de LMB zegt de lasser wat hij moet doen',
            'De LMB bewijst dat de lasser het kan, de LMK dat de lasrobot het kan',
            'De LMK is er voor lasrobots, de LMB voor mensen die met de hand lassen',
          ],
          answer: 'De LMK bewijst dat de methode werkt, de LMB zegt de lasser wat hij moet doen',
          why: 'Eerst last iemand een proefstuk en test een lab het: dat is de LMK, het bewijs dat de methode werkt. Daarna schrijf je de LMB, het recept voor de lasser. Zonder bewijs is het recept maar een idee.',
        },
        {
          q: 'Een stalen trap is gelast. De inspecteur bekijkt de lassen met het blote oog en een klein meetmalletje. Wat kan hij zo beoordelen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De porositeit diep in het midden van de las',
            'De lasmaat, bijvoorbeeld de keeldoorsnede van een hoeklas',
            'Een bindingsfout binnenin de las',
            'Randinkarteling en scheuren aan het oppervlak',
            'De spanning in de las na het afkoelen',
          ],
          answers: [
            'De lasmaat, bijvoorbeeld de keeldoorsnede van een hoeklas',
            'Randinkarteling en scheuren aan het oppervlak',
          ],
          why: 'Het oog ziet maat, randinkarteling, scheuren en spatten aan het oppervlak. Poriën en bindingsfouten binnenin vragen ultrasoon of röntgen.',
        },
        {
          q: 'Een lasser moet een verbinding verticaal opgaand lassen, maar de enige LMB op de vloer is gekwalificeerd voor de onderhandse positie. Wat is de beste reactie van de lascoördinator?',
          options: [
            'Stoppen: zorg voor een LMB en kwalificatie die verticaal opgaand dekken',
            'Doorgaan: de positie verandert de lasmethode niet',
            'Doorgaan: de lasser heeft een certificaat en dat is genoeg',
            'De onderhandse LMB gebruiken, maar de stroom voor de positie verhogen',
          ],
          answer: 'Stoppen: zorg voor een LMB en kwalificatie die verticaal opgaand dekken',
          why: 'De positie is een essentiële variabele: een kwalificatie dekt alleen de geteste posities. Zonder LMB die verticaal opgaand dekt, is de las niet gedekt, hoe goed hij er ook uitziet.',
        },
      ],
      practice: [
        {
          q: 'Je zoekt fouten in lassen zonder ze stuk te maken. Koppel elke methode aan wat ze het best vindt.',
          kind: 'match',
          pairs: [
            ['Gekleurde vloeistof die in kieren kruipt (PT)', 'Scheuren aan het oppervlak op elk metaal'],
            ['IJzerpoeder en een magneet (MT)', 'Scheuren aan of net onder het oppervlak van magnetisch staal'],
            ['Geluid dat terugkaatst (UT)', 'Platte fouten binnenin, zoals bindingsfouten'],
            ['Een röntgenfoto (RT)', 'Ronde fouten binnenin, zoals poriën'],
          ],
          why: 'Vloeistof kan alleen in een scheur die open is aan de buitenkant. Een magneet voelt ook net onder het oppervlak. Geluid kaatst goed terug op een plat vlak binnenin. Een röntgenfoto toont vooral een holte, want daar zit minder metaal in de weg.',
        },
      ],
      situation: {
        scene: 'Je bent bij een staalbouwer die onder EN 1090 werkt. Er begint vandaag een nieuwe lasser aan een dragende constructie. De lascoördinator zegt: “Hij heeft twintig jaar ervaring, dat komt wel goed.”',
        ask: 'Wat vraag je?',
        model: 'Is hij gekwalificeerd volgens ISO 9606 voor dit proces, dit materiaal en deze positie, en is zijn certificaat nog geldig? Ligt er een LMB voor deze lassen bij de werkplek, onderbouwd met een LMK? Ervaring is prima, maar onder EN 1090 vragen de auditor en de klant naar de papieren, en zonder die papieren moeten de lassen er misschien weer uit.',
        rubric: [
          'Vraagt naar de kwalificatie van de lasser voor dit proces en deze positie',
          'Vraagt naar de LMB bij de werkplek en de bijbehorende LMK',
          'Legt het gevolg onder EN 1090 uit zonder de ervaring weg te zetten',
        ],
      },
      sayIt: 'Leg een projectsponsor in 60 seconden uit wat een LMB en een lasserskwalificatie zijn, en waarom een audit erom vraagt.',
      terms: [
        {
          term: 'NDO',
          def: 'Niet-destructief onderzoek (Engels NDT): lassen controleren zonder ze kapot te maken (VT, PT, MT, UT, RT).',
        },
        {
          term: 'Penetrantonderzoek',
          def: 'Rode vloeistof en een witte ontwikkelaar die fijne oppervlaktescheuren zichtbaar maken.',
        },
        {
          term: 'Ultrasoon onderzoek',
          def: 'Geluidspulsen het staal in sturen; echo’s verraden fouten binnenin de las.',
        },
        {
          term: 'LMB',
          def: 'Lasmethodebeschrijving (Engels WPS): het recept voor hoe een bepaalde las gemaakt moet worden.',
        },
        {
          term: 'LMK',
          def: 'Lasmethodekwalificatie (Engels WPQR): het testbewijs achter een LMB.',
        },
      ],
    },
    {
      id: 'eng.joining.ndt',
      gist: 'De ontwerper of klant kiest het kwaliteitsniveau; ultrasoon vindt platte fouten het best, radiografie ronde fouten, en de tester moet gekwalificeerd zijn.',
      figure: 'eng.joining.ndt',
      title: 'NDO in de praktijk en wie het kwaliteitsniveau kiest',
      pre: [
        {
          q: 'Hoe zwaarder een staalconstructie belast wordt, hoe kleiner de lasfouten mogen zijn. Er zijn drie niveaus: D is mild, C is gemiddeld, B is streng. Een gewone hal valt in de op een na lichtste van vier klassen (EXC2). Welk niveau past daar meestal bij?',
          options: ['B: de strengste eisen', 'C: de middelste eisen', 'D: de mildste eisen', 'Geen niveau: de lasser kiest'],
          answer: 'C: de middelste eisen',
          why: 'Bij een gewone hal hoort het middelste niveau, C. D is voor heel licht werk zoals een schuurtje, en B voor bruggen en stadions. EN 1090-2 koppelt zo klasse en niveau, tenzij de tekening iets anders zegt.',
        },
      ],
      parts: [
        {
          id: 'level',
          title: 'Wie kiest het niveau',
          teach: [
            'Wie kiest het kwaliteitsniveau B, C of D uit ISO 5817? De ontwerper of de klant, op de tekening. In de staalbouw geeft de uitvoeringsklasse een standaard: EN 1090-2 deelt constructies in van EXC1 (licht) tot EXC4 (bruggen, stadions), en koppelt EXC1 aan D, EXC2 aan C en EXC3 aan B.\n\nEN 1090-2 legt ook vast hoeveel extra NDO er per lassoort en per klasse nodig is, als percentage van de lassen. Die getallen staan in de projectspecificatie: lees ze daar, niet uit je hoofd.',
          ],
          why: [
            'De ontwerper weet wat een bezwijken kost, dus die kiest het niveau en legt het vast. De uitvoeringsklasse zet een standaard in de norm, en het aantal extra tests staat in de projectspecificatie.',
          ],
          simpler: [
            'Een bord bij een school vraagt een lagere snelheid dan een bord langs de snelweg, omdat een ongeluk daar veel erger is. Zo hoort bij een zwaar belaste constructie een strenger kwaliteitsniveau, en dat leg je vooraf vast op de tekening.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'ut',
          title: 'Ultrasoon met een hoekkop',
          teach: [
            'Ultrasoon onderzoek in de praktijk: de operator zet een hoekkop naast de las. Die stuurt het geluid schuin het staal in, vaak onder 45, 60 of 70 graden, zodat het de lasflanken raakt. Op het scherm ziet hij een A-scan: een lijn met pieken, waarbij een piek een echo van een fout is.\n\nHij vergelijkt de hoogte van de echo met een referentie uit een ijkblok en meet de lengte. UT vindt platte fouten, zoals bindingsfouten en scheuren, het best, en werkt goed op dikke plaat.',
          ],
          why: [
            'Een schuin ingestuurde bundel raakt de lasflank, waar bindingsfouten liggen, en kaatst terug naar de kop. De echohoogte is een maat voor de fout, geijkt op een blok met een bekende fout.',
          ],
          simpler: [
            'Een biljarter ziet aan de hoek waaronder de bal terugkaatst waar de band ligt. De hoekkop stuurt geluid schuin het staal in, zodat het tegen de lasflank kaatst. Aan de piek op het scherm leest de operator af of er een fout zit.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rt',
          title: 'Radiografie en magnetisch',
          model: { id: 'eng.joining.ndt.rt', after: 0 },
          teach: [
            'Radiografie (RT) maakt een opname door de las heen, op film of een digitale plaat. Goed voor ronde fouten zoals poriën en slakinsluitingen, en je hebt een blijvend bewijs. Maar platte fouten die niet in de straalrichting liggen, mis je, en de ruimte moet ontruimd worden; daarom gebeurt het vaak ’s nachts.\n\nMagnetisch onderzoek (MT) werkt met een magneetjuk en ijzerpoeder in vloeistof, alleen op magnetisch staal. Het vindt scheuren aan en net onder het oppervlak, en is snel op hoeklassen.',
          ],
          why: [
            'Een röntgenbundel laat een ronde porie goed zien, maar een dun plat scheurtje dat dwars op de bundel ligt, dempt de straling nauwelijks. Daarom is een tweede methode nodig voor platte fouten, en de straling vraagt ruimen van het gebied.',
          ],
          simpler: [
            'Een bagagescanner laat een rond voorwerp in een koffer goed zien, maar een dun vel papier dat dwars op de straal ligt, valt bijna weg. Zo kan radiografie een platte fout missen die dwars op de straal ligt, en het gebied wordt ontruimd vanwege de straling.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cert',
          title: 'Gekwalificeerd testen',
          teach: [
            'Wie test, moet gekwalificeerd zijn volgens ISO 9712: niveau 2 voert de test uit en beoordeelt hem, niveau 3 schrijft de procedures. Een test door iemand zonder certificaat, of te vroeg na het lassen, telt niet: bij hogesterktestaal geldt een wachttijd tegen vertraagde waterstofscheuren.\n\nKeurt de test een las af, dan wordt die gerepareerd en opnieuw getest, en de specificatie zegt hoeveel extra lassen van dezelfde lasser of partij je dan test.',
          ],
          why: [
            'Dezelfde piek op een echoscherm kan een fout zijn of een onschuldige weerkaatsing, en alleen een getrainde operator ziet het verschil. Een te vroege test mist bovendien waterstofscheuren die later komen.',
          ],
          simpler: [
            'Een gasleiding mag alleen worden afgenomen door een installateur met een erkenning, en niet door een handige buurman, hoe goed de bedoelingen ook zijn. Zo telt een las-test alleen als de tester gecertificeerd is en op het juiste moment test.',
          ],
          ask: ['r3'],
        },
        {
          id: 'frame',
          title: 'Een hallenframe in EXC2',
          example: {
            kind: 'faded',
            text: 'Een hallenframe valt in EXC2. Er zijn 160 stompe lassen die op trek belast worden. De projectspecificatie vraagt 10% extra ultrasoon onderzoek op die lassen, dat zijn 16 lassen, beoordeeld op niveau C, door een operator met ISO 9712 niveau 2, na de wachttijd.',
            ask: 'Wie mag deze tests uitvoeren en wanneer, en wat gebeurt er als er twee lassen worden afgekeurd?',
            reveal: '10% van 160 = 16 lassen. Twee afkeuren: die twee worden uitgeslepen, opnieuw gelast en opnieuw getest. Dan breidt het onderzoek uit naar meer lassen van dezelfde lassers, zoals de specificatie voorschrijft. En de lascoördinator zoekt de oorzaak: welke fout, welke positie, welke lasser.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is EXC2, dus niveau C, tenzij de tekening anders zegt. De spec vraagt tien procent UT op de trekbelaste stuiklassen; keurt er één af, dan testen we meer werk van die lasser.”',
      recall: [
        {
          q: 'Je plant ultrasoon onderzoek van de lassen in een brug. Die valt in een hogere uitvoeringsklasse, met strengere eisen, dan de hal van hiervoor. Een collega zegt: test hetzelfde percentage lassen als bij de hal. Wat doe je?',
          options: [
            'Verdubbelen: een hogere klasse vraagt twee keer zoveel en dat volstaat',
            'Overnemen: het kwaliteitsniveau bepaalt het percentage, welk werk het ook is',
            'Opnieuw opzoeken: het ISO 9712-niveau van de onderzoeker bepaalt dat percentage',
            'Opnieuw opzoeken: bij deze klasse en lassoorten hoort een eigen percentage',
          ],
          answer: 'Opnieuw opzoeken: bij deze klasse en lassoorten hoort een eigen percentage',
          why: 'EN 1090-2 legt het extra onderzoek vast per lassoort en uitvoeringsklasse, als percentage van de lassen. De getallen voor dit werk staan in de projectspecificatie, dus lees ze daar en neem ze niet over van het vorige werk.',
        },
        {
          q: 'In een las mogen kleine foutjes zitten. Hoeveel, hangt af van het kwaliteitsniveau uit ISO 5817 dat voor die las geldt. Wie bepaalt dat niveau?',
          options: ['De ontwerper of de klant, op de tekening', 'De lasser, tijdens het lassen', 'De onderzoeker, tijdens het testen van de las', 'De lascoördinator, uit ervaring met zulke lassen'],
          answer: 'De ontwerper of de klant, op de tekening',
          why: 'De ontwerper of klant weet hoe zwaar de las belast wordt en wat het kost als hij breekt. Daarom zet die het niveau op de tekening, voordat er gelast wordt. De lasser en de onderzoeker werken er daarna mee.',
        },
        {
          q: 'Twee staalplaten van 25 mm dik zijn aan elkaar gelast. Je vreest dat de las diep van binnen, langs de schuine kant, niet aan de plaat vastzit. Hoe onderzoek je dat het best?',
          options: [
            'Met een röntgenfoto, recht van boven door het staal',
            'Met een magneet en ijzerpoeder op de las',
            'Met geluid dat je schuin het staal in stuurt',
            'Met rode vloeistof die in scheurtjes trekt',
          ],
          answer: 'Met geluid dat je schuin het staal in stuurt',
          why: 'De fout is een plat vlak langs de schuine zijkant van de las. Geluid dat er recht op valt, kaatst terug: ultrasoon onderzoek. Op een röntgenfoto zie je zo’n dun vlak vaak niet. Magneet en vloeistof werken aan het oppervlak.',
        },
        {
          q: 'Een las in een brug wordt met ultrasoon geluid gecontroleerd. Op het scherm staan pieken die je goed moet leren lezen. Wie mag deze controle doen en zeggen of de las goed is?',
          options: [
            'Een lasser die al jaren dit soort lassen maakt',
            'Een onderzoeker met een certificaat voor deze test',
            'De planner die weet welke lassen aan de beurt zijn',
            'De klant die de brug betaalt en gaat gebruiken',
          ],
          answer: 'Een onderzoeker met een certificaat voor deze test',
          why: 'Een piek kan een fout zijn, maar ook gewoon de rand van de las. Wie dat verwart, keurt een gevaarlijke las goed. Daarom vraagt de norm (ISO 9712) een examen: met niveau 2 mag je testen en beoordelen.',
        },
        {
          q: 'Een bedrijf maakt röntgenfoto’s van lassen. De straling gaat door het metaal en maakt een beeld op film. Een holte laat meer straling door. Wat klopt daarover? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een platte scheur dwars op de straal zie je er het best mee',
            'Je houdt een foto over die je kunt bewaren',
            'Niemand mag dichtbij zijn als de foto gemaakt wordt',
            'Bij roestvast staal werkt het niet, want dat is niet magnetisch',
          ],
          answers: [
            'Je houdt een foto over die je kunt bewaren',
            'Niemand mag dichtbij zijn als de foto gemaakt wordt',
          ],
          why: 'De foto kun je jaren later nog bekijken, maar straling is gevaarlijk, dus de omgeving moet leeg. Een platte scheur dwars op de straal neemt bijna geen metaal weg en valt dus niet op. Daarvoor is ultrasoon geluid beter.',
        },
        {
          q: 'Heel sterk staal kan dagen na het lassen nog scheuren. Een collega zonder certificaat testte zo’n las meteen met ultrasoon geluid en vond niets. Een gecertificeerde tester kan pas over drie dagen. Wat doe je?',
          options: [
            'De collega morgen nog eens laten testen, voor de zekerheid',
            'Drie dagen wachten en de las dan door die tester laten testen',
            'Nu goedkeuren, en de tester er later een steekproef uit laten doen',
            'Nu goedkeuren, want zo’n test had een scheur laten zien',
          ],
          answer: 'Drie dagen wachten en de las dan door die tester laten testen',
          why: 'Een scheur was er misschien nog niet, en zonder opleiding lees je de meting makkelijk verkeerd. Morgen nog eens testen lost dat tweede niet op, en drie dagen later kan er alsnog een scheur zijn. Goedkeuren en later kijken is gevaarlijk: dan is de las al in gebruik.',
        },
      ],
      practice: [
        {
          q: 'Met geluid kun je in een las kijken: een fout in het staal kaatst het terug. Wat hoort bij elk onderdeel van zo’n onderzoek?',
          kind: 'match',
          pairs: [
            ['Een piek op het scherm', 'Er zit iets in het staal dat geluid terugkaatst'],
            ['Een ijkblok, een stuk staal met een bekende fout', 'Hiermee vergelijk je hoe groot de echo is'],
            ['Een onderzoeker van niveau 2', 'Doet het onderzoek en beoordeelt de uitslag'],
            ['Een onderzoeker van niveau 3', 'Schrijft op hoe het onderzoek moet gebeuren'],
          ],
          why: 'Een echo zegt pas iets als je hem kunt vergelijken. Daarom meet je eerst een ijkblok met een bekende fout. Het beoordelen doet iemand van niveau 2, volgens een werkwijze die iemand van niveau 3 heeft geschreven.',
        },
      ],
      situation: {
        scene: 'Je zit bij een overleg met een klant van een staalbouwer. Het frame valt in EXC2, maar de klant wil “overal niveau B, voor de zekerheid”. De productiemanager kijkt jou aan.',
        ask: 'Wat vraag je?',
        model: 'Welke lassen zijn echt kritisch, bijvoorbeeld op vermoeiing of trek belast? Niveau B overal betekent langzamer lassen, meer reparaties en meer NDO, en dat moet in de prijs en de planning. Kunnen we B op de tekening zetten voor die specifieke lassen en C voor de rest, zoals EXC2 voorschrijft? Laten we dat vóór de productie schriftelijk vastleggen.',
        rubric: [
          'Vraagt welke lassen echt kritisch zijn',
          'Maakt de kosten van niveau B overal zichtbaar',
          'Stelt per las een niveau op de tekening voor, vooraf schriftelijk vastgelegd',
        ],
      },
      sayIt: 'Leg een klant in 60 seconden uit wat kwaliteitsniveau B, C en D betekenen en waarom je ze niet overal op B zet.',
      terms: [
        {
          term: 'Uitvoeringsklasse',
          def: 'EXC1 tot EXC4 volgens EN 1090-2: hoe streng de eisen aan een staalconstructie zijn, van licht tot bruggen.',
        },
        {
          term: 'Hoekkop',
          def: 'Ultrasone taster die het geluid schuin het staal in stuurt, zodat het de lasflanken raakt.',
        },
        {
          term: 'A-scan',
          def: 'Het scherm van een ultrasoon toestel: een lijn met pieken, waarbij een piek een echo is.',
        },
        {
          term: 'Magnetisch onderzoek',
          def: 'MT: het staal magnetiseren en ijzerpoeder laten zien waar scheuren aan of net onder het oppervlak zitten.',
        },
        {
          term: 'ISO 9712',
          def: 'Norm voor het certificeren van NDO-personeel in niveaus 1, 2 en 3.',
        },
      ],
    },
    {
      id: 'eng.joining.weldrca',
      gist: 'Leg elke fout vast en zet ze in een pareto; het patroon, zoals lasser, positie, robot of partij, wijst de richting van de oorzaak.',
      figure: 'eng.joining.ndt',
      title: 'Terugkerende lasfouten, vervorming en restspanning',
      pre: [
        {
          q: 'Bij veel lassen zit het lasmetaal niet goed vast aan de plaat. Het gebeurt bij alle lassers en op alle werkplekken, maar bijna alleen als ze van onder naar boven lassen. Waar zoek je de oorzaak eerst?',
          options: [
            'In de lasinstellingen die ze daarbij gebruiken',
            'In de opleiding van een paar van de lassers',
            'In de partij lasdraad die ze nu gebruiken voor de plaat',
            'In de gastoevoer op een van de werkplekken',
          ],
          answer: 'In de lasinstellingen die ze daarbij gebruiken',
          why: 'De fout volgt de houding. Kijk dus hoe er omhoog gelast wordt en of het lasrecept (de LMB) daar goede instellingen voor geeft. Een cursus past als de fout bij een paar lassers zit, het gas als het één werkplek is, en de draad als ook andere lassen slecht zijn.',
        },
      ],
      parts: [
        {
          id: 'data',
          title: 'Elke fout vastleggen',
          teach: [
            'De maat van een manager is het reparatiepercentage: de lengte gerepareerde las gedeeld door de lengte die getest is. Om er iets aan te doen, leg je elke fout vast: het soort fout met een code uit ISO 6520-1 (401 is bindingsfout), de lasser, de positie, de verbinding, de ploeg, de LMB en bij robots het programma.\n\nZet dat in een pareto, een staafgrafiek van groot naar klein. Hoe je daarna een oorzaak zoekt, staat in de module Technisch probleemoplossen; hier gaat het om wat lasdata je vertellen.',
          ],
          why: [
            'Alleen een percentage zegt niet waar het misgaat. Leg je bij elke fout het soort, de lasser, de positie en de ploeg vast, dan kun je ze sorteren en zie je in een pareto welke oorzaak de meeste reparaties geeft.',
          ],
          simpler: [
            'Een fietsenmaker die elke lekke band opschrijft met de plek van het lek, ziet na een tijd dat de meeste banden bij het ventiel lekken. Zonder die lijst zou de fietsenmaker blijven gokken. Zo leg je bij lassen elke fout vast, zodat het patroon zichtbaar wordt.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'pattern',
          title: 'Het patroon wijst de richting',
          teach: [
            'Het patroon wijst de richting. Volgt de fout één lasser, dan is het vaardigheid of instructie. Volgt hij een positie, zoals verticaal opgaand, dan is het de techniek of de LMB. Volgt hij één robot of één tijdstip, kijk dan naar apparatuur, gas en mal. Volgt hij een materiaalpartij, dan de leverancier.\n\nLeg daarna het parameterlog naast de LMB. Een cursus voor iedereen, zonder eerst naar de data te kijken, lost zelden iets op.',
          ],
          why: [
            'Een fout die met één factor meegaat, wijst naar die factor. Gaat hij mee met een lasser, dan zit het bij de mens; met een machine, positie of partij, dan in apparatuur, techniek of materiaal.',
          ],
          simpler: [
            'Raken pakketjes bij alle chauffeurs kwijt op dezelfde bezorgroute, dan ligt het aan de route en niet aan de chauffeur. Zo zoek je bij lasfouten naar wat ze gemeen hebben: dezelfde lasser, dezelfde positie, dezelfde robot of dezelfde partij.',
          ],
          ask: ['r2'],
        },
        {
          id: 'stress',
          title: 'Restspanning',
          teach: [
            'Restspanning: na het lassen blijft er spanning in het onderdeel, omdat de las krimpt en het koude metaal eromheen hem tegenhoudt. Bij ingeklemde lassen komt die tot rond de vloeigrens, de spanning waarbij staal blijvend vervormt. Wordt het onderdeel later verspaand, dan komt die spanning vrij en trekt het krom.\n\nRemedies: minder warmte, een gebalanceerde lasvolgorde, onderbroken lassen waar de tekening dat toestaat, en vóór het verspanen spanningsarmgloeien: het hele onderdeel in een oven langzaam opwarmen en afkoelen.',
          ],
          why: [
            'Een las krimpt, maar het koude metaal eromheen houdt hem tegen, dus er blijft spanning in het onderdeel zitten. Haal je later materiaal weg, dan verdwijnt het evenwicht en trekt het onderdeel krom.',
          ],
          simpler: [
            'Een tent heeft strak gespannen scheerlijnen. Je ziet niets bewegen zolang alles vastzit, maar maak je een lijn los, dan trekt de paal scheef. Zo zit er spanning verstopt in een gelast onderdeel, en die komt vrij zodra je er iets uit freest.',
          ],
          ask: ['r3'],
        },
        {
          id: 'overweld',
          title: 'Overlassen: de stille kostenpost',
          model: { id: 'eng.joining.weldrca.overweld', after: 0 },
          teach: [
            'Overlassen, een las groter maken dan de tekening vraagt, is de stille kostenpost. Het lasmetaal in een hoeklas groeit met de keel in het kwadraat: een iets grotere keel kost dus veel meer draad en tijd, en geeft meer warmte en vervorming.\n\nDe vragen die je stelt: wat is ons reparatiepercentage per product, wat zijn de drie grootste fouten, wat kost één reparatie inclusief uitgutsen en opnieuw testen, en hoeveel overlassen we?',
          ],
          why: [
            'Het doorsnedeoppervlak van een hoeklas is een driehoek, en een driehoek met een grotere keel wordt in twee richtingen groter. Daarom groeit het lasmetaal sneller dan de keel zelf.',
          ],
          simpler: [
            'Een pizzapunt die iets breder en ook iets hoger wordt, bevat veel meer pizza dan je op het oog verwacht, omdat breedte en hoogte allebei groeien. Zo kost een hoeklas met een iets te grote keel veel meer draad en tijd dan de tekening nodig had.',
          ],
          ask: ['r1'],
        },
        {
          id: 'quarter',
          title: 'Een machinebouwer na een kwartaal',
          example: {
            kind: 'faded',
            text: 'Een machinebouwer heeft in een kwartaal 2.400 meter las getest. Er is 62 meter gerepareerd: 41 m bindingsfout, 12 m randinkarteling en 9 m porositeit. Van de 41 m bindingsfout zit 33 m in verticaal opgaande lassen, verdeeld over alle lassers.\n\nDaarnaast meet de inspecteur hoeklassen met een keel die groter is dan de tekening vraagt.',
            ask: 'Wat is het reparatiepercentage, waar zit de oorzaak, en wat betekent het overlassen?',
            reveal: 'Het reparatiepercentage is 62 van 2.400 meter: 2,6%. Bindingsfout is 41 van 62 meter, ongeveer twee derde van de reparaties, en 33 van die 41 meter zit in verticaal opgaand, verspreid over alle lassers: de oorzaak is de techniek of de LMB voor die positie, niet één persoon. Check de lassnelheid en de instellingen daar; een pulsboog kan helpen. Overlassen: een iets te grote keel kost veel meer lasmetaal, dus ook daar valt tijd en draad te winnen.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “We zitten op 2,6% reparaties en tweederde is bindingsfout in verticaal opgaand. Het is niet één lasser, het zijn ze allemaal: kijk naar de lassnelheid in die positie.”',
      recall: [
        {
          q: 'Een lasafdeling repareerde dit kwartaal meer meters las dan vorig kwartaal. Er is ook veel meer las getest, terwijl de productie gelijk bleef. Je wilt weten of de kwaliteit echt slechter is. Welk getal vergelijk je?',
          options: [
            'De gerepareerde meters per lasser in dit kwartaal',
            'De gerepareerde meters per ploeg in dit kwartaal',
            'De gerepareerde meters per product in dit kwartaal',
            'De gerepareerde meters per geteste meter las',
          ],
          answer: 'De gerepareerde meters per geteste meter las',
          why: 'Wie meer test, vindt meer fouten, ook als de lassen even goed zijn. Deel daarom door wat er getest is: dat is het reparatiepercentage. Per product lijkt eerlijk en werkt als je steeds evenveel test, maar dat is hier juist veranderd.',
        },
        {
          q: 'Een lasser maakt een hoeklas over de hele lengte dikker dan de tekening vraagt: de keel (de dikte van de las) is groter. Wat gebeurt er met de hoeveelheid lasmetaal?',
          options: [
            'Die groeit procentueel evenveel als de keel',
            'Die groeit procentueel sterker dan de keel',
            'Die neemt minder toe, want de las blijft even breed',
            'Die blijft gelijk, want de las wordt smaller',
          ],
          answer: 'Die groeit procentueel sterker dan de keel',
          why: 'De doorsnede van een hoeklas is een driehoek, en die wordt tegelijk hoger én breder. Even sterk groeien klopt als je de las langer maakt, want dan groeit maar één maat. Een iets te dikke las kost dus veel extra draad, tijd en warmte.',
        },
        {
          q: 'Porositeit komt voor bij robot 3, in alle ploegen, en niet bij de andere robots. Waar zoek je eerst?',
          options: [
            'Bij de leverancier van het plaatstaal voor de robots',
            'Bij de lasser die vaak bij robot 3 staat',
            'Bij de apparatuur van robot 3: gas, mondstuk en mal',
            'Bij de lasmethode die voor de robots gelijk is',
          ],
          answer: 'Bij de apparatuur van robot 3: gas, mondstuk en mal',
          why: 'De fout volgt één robot en niet de ploeg of het materiaal, dus de oorzaak zit in die robot. Gas, gasmondstuk en mal zijn de eerste verdachten bij porositeit.',
        },
        {
          q: 'Een gelast frame is recht en ligt al weken stil. Iemand freest er aan één kant een laag af, en daarna is het krom. Er zat nog spanning in van het lassen. Wat voorkomt dit de volgende keer?',
          options: [
            'Het frame voor het frezen in een oven langzaam verwarmen',
            'Het frame voor het frezen een paar weken laten rusten',
            'Het frame tijdens het frezen op meer punten vastklemmen',
            'Het frame na het frezen met een pers weer recht drukken',
          ],
          answer: 'Het frame voor het frezen in een oven langzaam verwarmen',
          why: 'Die spanningen hielden elkaar in evenwicht. Frees je één kant weg, dan buigt het frame. Langzaam verwarmen en afkoelen haalt de meeste spanning eruit: spanningsarm gloeien. Rusten hielp hier niet, en vastklemmen houdt het frame alleen recht zolang het vastzit. Klemmen is wel goed tegen trillen.',
        },
        {
          q: 'Een werkplaats wil weten waar lasfouten vandaan komen. Wat schrijf je bij elke fout op, zodat je na een tijd een patroon ziet? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De naam van de klant op de tekening',
            'Het soort fout, met een code uit ISO 6520-1',
            'De lasser en de positie van de las',
            'De kleur van de helm van de lasser',
            'De ploeg en het lasrecept, bij robots ook het programma',
          ],
          answers: [
            'Het soort fout, met een code uit ISO 6520-1',
            'De lasser en de positie van de las',
            'De ploeg en het lasrecept, bij robots ook het programma',
          ],
          why: 'Komt een fout steeds voor bij één lasser, één lashouding, één ploeg of één lasrecept, dan weet je waar je moet zoeken. De naam van de klant en de kleur van de helm hebben geen invloed op de las.',
        },
        {
          q: 'In een lasbedrijf moet dit kwartaal een groter deel van de lassen worden gerepareerd dan eerst. Van iedere reparatie is genoteerd om welke fout het ging en waar, maar niemand heeft dat nog bekeken. Wat is de beste eerste stap?',
          kind: 'best',
          options: [
            'Een cursus organiseren voor de lassers die veel repareren',
            'Tellen welke fouten het vaakst voorkomen, en waar',
            'De recepten van de lassen nalopen, de oudste eerst',
            'De meters lasonderzoek uitbreiden, ook op licht werk',
          ],
          answer: 'Tellen welke fouten het vaakst voorkomen, en waar',
          close: 'Een cursus organiseren voor de lassers die veel repareren',
          why: 'Een staafdiagram van fouten en plaatsen laat zien waar de stijging vandaan komt. Daarna kies je pas een maatregel. Een cursus is de goede stap als blijkt dat de fouten bij het handwerk van bepaalde lassers zitten. Nu weet je dat nog niet, en raak je misschien de verkeerde oorzaak.',
        },
      ],
      practice: [
        {
          q: 'Je zoekt waar lasfouten vandaan komen. Waar kijk je het eerst bij elk patroon?',
          kind: 'match',
          pairs: [
            ['De fout zit vooral bij één lasser', 'Vaardigheid of instructie van die persoon'],
            ['De fout zit vooral in één lashouding', 'De techniek of de lasinstructie voor die houding'],
            ['De fout zit vooral bij één robot', 'De apparatuur, het gas of de mal daar'],
            ['De fout zit vooral in één partij materiaal', 'De leverancier van dat materiaal'],
          ],
          why: 'Zoek wat alle fouten gemeen hebben. Gaat de fout mee met de persoon, dan ligt het aan het werk van die persoon. Blijft hij bij de robot, ook met een andere ploeg, dan ligt het daar. Zo hoef je niet alles tegelijk te onderzoeken.',
        },
      ],
      situation: {
        scene: 'De plantmanager van een machinebouwer zegt: “Het aantal lasreparaties stijgt. We sturen alle lassers op cursus.” Er ligt een budget van €40.000 klaar.',
        ask: 'Wat vraag je voordat het geld uitgegeven wordt?',
        model: 'Wat zeggen de data: welke fouten, bij welke lassers, in welke posities, op welke robots en in welke ploegen? Als het één positie is, helpt een gerichte training op die techniek of een aanpassing van de LMB meer dan een cursus voor iedereen. Kloppen de echte instellingen met de LMB? En wat kost één reparatie, zodat we weten wat het oplevert? Laten we eerst een pareto van het laatste kwartaal maken.',
        rubric: [
          'Vraagt om foutdata per soort, lasser, positie en ploeg',
          'Wil de echte instellingen naast de LMB leggen',
          'Koppelt de oplossing aan de oorzaak en aan de kosten per reparatie',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit hoe je van reparatiedata naar de echte oorzaak van lasfouten komt.',
      terms: [
        {
          term: 'Reparatiepercentage',
          def: 'De lengte gerepareerde las gedeeld door de lengte die getest is.',
        },
        {
          term: 'ISO 6520-1',
          def: 'Norm die lasfouten indeelt en nummert, zoals 401 voor bindingsfout.',
        },
        {
          term: 'Restspanning',
          def: 'Spanning die na het lassen in het onderdeel achterblijft, door krimp die wordt tegengehouden.',
        },
        {
          term: 'Spanningsarmgloeien',
          def: 'Het onderdeel in een oven langzaam opwarmen en afkoelen om restspanning te verlagen.',
        },
        {
          term: 'Overlassen',
          def: 'Een las groter maken dan de tekening vraagt; kost draad, tijd en geeft meer vervorming.',
        },
      ],
    },
    {
      id: 'eng.joining.bolts',
      gist: 'De sterkteklasse geeft de treksterkte (eerste getal maal 100) en de vloeigrens; een bout bezwijkt in de draad, dus reken je met de spanningsdoorsnede.',
      title: 'Bouten en moeren: wat je ziet en wat de cijfers betekenen',
      pre: [
        {
          q: 'Op de kop van een bout staat 10.9. Wat zegt dat?',
          options: [
            'De lengte van de bout in millimeters',
            'De sterkte: treksterkte en vloeigrens',
            'Het aanhaalmoment dat nodig is, in Nm',
            'De coating, bijvoorbeeld of de bout verzinkt is',
          ],
          answer: 'De sterkte: treksterkte en vloeigrens',
          why: 'Het eerste getal maal 100 is de spanning waarbij de bout breekt: 1.000 MPa, dus 1.000 newton per mm². Het getal achter de punt zegt bij welk deel daarvan hij blijvend uitrekt: 0,9, dus 900 MPa.',
        },
      ],
      parts: [
        {
          id: 'names',
          title: 'Wat de boutnaam zegt',
          model: { id: 'eng.joining.bolts.names', after: 0 },
          teach: [
            'Een boutverbinding heeft drie delen: de bout met kop en schroefdraad, de moer, en meestal een sluitring (washer) onder de moer. Draai je de bout in een gat met schroefdraad in het onderdeel zelf, dan heet hij een tapbout (screw).\n\nDe maat staat in de naam. M10 × 1,5 × 40 is een metrische draad van 10 mm doorsnede, met een spoed van 1,5 mm, en 40 mm lang. De spoed is de afstand tussen twee draadtoppen: zoveel schuift de moer op per omwenteling.',
          ],
          why: [
            'Een metrische draad heeft een vaste afstand tussen de draadtoppen, de spoed. Draai je de moer een omwenteling, dan schuift hij precies zo ver op, dus de naam legt doorsnede, spoed en lengte vast.',
          ],
          simpler: [
            'Op een wenteltrap loop je bij elke ronde een vast stuk omhoog, hoe je ook loopt. Een schroefdraad werkt zo: bij elke omwenteling schuift de moer een vaste afstand op, de spoed. Daarom hoeft de naam van de bout alleen de maat en die afstand te noemen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'class',
          title: 'De sterkteklasse op de kop',
          teach: [
            'Op de kop staat de sterkteklasse, bijvoorbeeld 8.8 of 10.9, volgens ISO 898-1. Het eerste getal maal 100 is de treksterkte: de spanning waarbij de bout breekt, in MPa (newton per mm²). Het tweede getal is de verhouding tussen vloeigrens en treksterkte. De vloeigrens is de spanning waarbij de bout blijvend gaat rekken.\n\nDus 8.8: 800 MPa en 0,8 × 800 = 640 MPa. En 10.9: 1.000 MPa en 900 MPa. De moer heeft een eigen klasse, 8 of 10, die bij de bout moet passen.',
          ],
          why: [
            'Het materiaal en de warmtebehandeling bepalen twee waarden: de treksterkte en de vloeigrens. De klasse zet die in twee getallen op de kop, zodat je niet hoeft te meten.',
          ],
          simpler: [
            'Een paperclip die je een klein beetje buigt, veert terug. Buig je verder, dan blijft hij krom: dat is de vloeigrens. Buig je nog verder, dan breekt hij: dat is de treksterkte. De klasse op de kop van een bout geeft die twee grenzen aan.',
          ],
          pictures: [
            {
              id: 'eng.joining.bolts.classes',
              alt: 'Tabel met sterkteklasse 8.8 en 10.9 met treksterkte en vloeigrens in MPa.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'stress',
          title: 'De spanningsdoorsnede',
          model: { id: 'eng.joining.bolts.stress', after: 0 },
          teach: [
            'Een bout breekt niet over zijn volle doorsnede, maar in de schroefdraad, waar minder materiaal zit. Daarom rekenen engineers met de spanningsdoorsnede: de doorsnede die de draad werkelijk draagt, uit een tabel.\n\nKracht is spanning maal doorsnede. Een M10 in klasse 8.8 gaat vloeien bij zo’n 37 kN: het gewicht van bijna vier ton.',
          ],
          why: [
            'In de schroefdraad zitten groeven, dus daar is minder materiaal dan in de gladde schacht. Een bout bezwijkt op de zwakste plek, dus je rekent met de doorsnede van de draad en niet met die van de schacht.',
          ],
          simpler: [
            'Een reep chocola breekt langs de groeven, waar hij het dunst is, en niet in het dikke stuk ernaast. Een bout breekt zo ook in de draad, omdat daar groeven in het metaal zitten. Daarom gebruik je voor de kracht de doorsnede van de draad.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'loose',
          title: 'Een moer die vast blijft zitten',
          teach: [
            'Hoe voorkom je dat een moer losloopt? Het beste middel is genoeg voorspanning (preload): de klemkracht van de uitgerekte bout. Daarnaast is er schroefdraadborging, een lijm die in de draad uithardt, en zijn er borgmoeren (lock nuts) met een kunststof ring die tegen draaien remt. Veerringen helpen in trillingsproeven niet.\n\nLet ook op het materiaal en de afwerking: verzinkt, zwart of roestvast (A2-70, waarbij 70 voor 700 MPa staat) vragen elk een eigen aanhaalmoment.',
          ],
          why: [
            'Voorspanning drukt de delen met zoveel kracht op elkaar dat ze niet kunnen schuiven, en dan draait de moer niet terug. Een veerring levert die kracht niet, dus hij helpt niet; borglijm remt de draad extra.',
          ],
          simpler: [
            'Een wasknijper die hard in je washand klemt, glijdt er niet vanaf, ook niet als de lijn trilt. Zo blijft een moer zitten als de bout de delen hard genoeg op elkaar klemt. Een laagje lijm in de draad remt het draaien nog extra.',
          ],
          ask: ['r3'],
        },
        {
          id: 'bin',
          title: 'Bouten van de verkeerde klasse',
          example: {
            kind: 'worked',
            text: 'Een monteur vindt in de bak bouten M12 met 8.8 op de kop, maar de tekening vraagt 10.9. Hoeveel scheelt dat? De 8.8 gaat vloeien bij zo’n 54 kN, de 10.9 pas bij zo’n 76 kN.\n\nDe 8.8 vloeit dus al bij ruim zeventig procent van wat de ontwerper rekende. Aangedraaid op het moment voor 10.9 kan hij blijvend uitrekken. Conclusie: bouten per klasse scheiden in het magazijn, en de klasse op de kop controleren bij de eerste-stukcontrole.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat monteurs zeggen: “Kijk even op de kop: staat er 8.8 of 10.9? Ze lijken precies op elkaar, maar de 10.9 mag veel strakker.”',
      recall: [
        {
          q: 'Op een bout staat 8.8. Die breekt bij een trekspanning van ongeveer 800 MPa. Een tekening vraagt bouten met 12.9. Bij welke trekspanning breken die ongeveer?',
          options: ['1.200 MPa', '129 MPa', '1.080 MPa', '120 MPa'],
          answer: '1.200 MPa',
          why: 'Het getal voor de punt maal honderd is de treksterkte: 8 geeft 800, dus 12 geeft 1.200 MPa. Het getal na de punt zegt welk deel daarvan je kunt gebruiken voordat de bout blijvend rekt: hier 0,9, dus 1.080 MPa.',
        },
        {
          q: 'Je zoekt een moer bij een bout. Op de tekening staat M8 × 1,25. De M is van metrisch. Wat zeggen de twee getallen?',
          options: [
            'De sterkte van de bout en hoe lang hij is',
            'De lengte van de bout en hoe dik hij is',
            'De dikte van de bout en de afstand tussen de draadgangen',
            'De klasse van de moer en hoe strak je hem draait',
          ],
          answer: 'De dikte van de bout en de afstand tussen de draadgangen',
          why: 'De spoed is hoe ver een moer per omwenteling opschuift. Moer en bout moeten in dikte én spoed gelijk zijn, anders loopt de moer na een paar slagen vast. Er bestaat ook een M8 met een fijnere draad. Kijk maar naar je fiets: de linkertrapper heeft linkse draad, anders kan hij loslopen.',
        },
        {
          q: 'Een bout heeft een gladde steel en een stuk met draad. Wil een engineer weten hoeveel de bout kan dragen, dan rekent hij met de doorsnede van het stuk met draad. Waarom?',
          hint: 'Trek in gedachten aan een bout tot hij knapt. Waar verwacht je de breuk, en wat betekent dat voor het rekenen?',
          options: [
            'Omdat de moer de kracht van de bout draagt',
            'Omdat de kop van de bout zwakker is dan de draad',
            'Omdat de norm een veiligheidsfactor eist van de bout',
            'Omdat de bout in de draad breekt, waar minder staal zit',
          ],
          answer: 'Omdat de bout in de draad breekt, waar minder staal zit',
          why: 'De groeven van de draad snijden staal weg, dus daar is de bout het dunst en breekt hij het eerst. Reken je met de dikkere steel, dan lijkt de bout sterker dan hij is. De maat in de draad heet de spanningsdoorsnede.',
        },
        {
          q: 'Een trillende machine heeft een moer die steeds losdraait. Wat houdt hem het best op zijn plek?',
          options: [
            'Een verende ring onder de moer leggen',
            'Een tweede platte ring onder de moer leggen',
            'De moer regelmatig met een sleutel aandraaien',
            'De bout strak genoeg vastzetten, zo nodig met lijm',
          ],
          answer: 'De bout strak genoeg vastzetten, zo nodig met lijm',
          why: 'Klemt de bout hard genoeg, dan kunnen de delen niet langs elkaar schuiven, en zonder schuiven draait de moer niet los. Lijm in de draad geeft extra zekerheid. Regelmatig aandraaien helpt maar even: de oorzaak blijft. Verende ringen lijken handig, maar in trillingsproeven doen ze niets.',
        },
        {
          q: 'Een engineer rekent uit bij welke trekkracht een bout breekt. De bout heeft een gladde schacht en daaronder schroefdraad. Welke adviezen kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Neem de gladde schacht, want daar loopt de kracht door”',
            '“Zoek de spanningsdoorsnede op in een tabel, per draadmaat”',
            '“Neem de kop, want daar trekt de bout aan”',
            '“Reken met het stuk met draad, daar zit het minste materiaal”',
          ],
          answers: [
            '“Zoek de spanningsdoorsnede op in een tabel, per draadmaat”',
            '“Reken met het stuk met draad, daar zit het minste materiaal”',
          ],
          why: 'De kracht loopt door de hele bout, maar hij breekt waar hij het dunst is: in de draad. De spanningsdoorsnede is het oppervlak dat daar echt draagt. Reken je met de gladde schacht, dan denk je dat de bout meer kan dragen dan waar is, en dat is gevaarlijk.',
        },
        {
          q: 'De tekening vraagt een stalen bout van klasse 8.8 (800 MPa). Een monteur vindt er een met het stempel A2-70. Dat is roestvast staal van 700 MPa. Wat betekent dat voor de verbinding?',
          options: [
            'Hij is sterker, dus je kunt hem even strak aandraaien',
            'Hij is zwakker, dus het oude aanhaalmoment geldt niet',
            'Hij is even sterk, want het is ook een stalen bout',
            'Hij is even sterk, want 70 is de lengte van de draad',
          ],
          answer: 'Hij is zwakker, dus het oude aanhaalmoment geldt niet',
          why: 'De bout is minder sterk, en rvs wrijft ook anders in de draad. Draai je hem even strak aan als de 8.8, dan kan hij te ver rekken of vastvreten. Meld het dus en laat uitzoeken welke bout en welk moment hier horen.',
        },
      ],
      practice: [
        {
          q: 'Een fabrikant trekt een bout steeds harder uit, tot hij breekt. In zijn rapport staan vier woorden. Wat betekent elk woord?',
          kind: 'match',
          pairs: [
            ['Spoed', 'De afstand tussen twee draadtoppen'],
            ['Treksterkte', 'De spanning waarbij de bout breekt'],
            ['Vloeigrens', 'De spanning waarbij de bout blijvend rekt'],
            ['Spanningsdoorsnede', 'De doorsnede die de draad werkelijk draagt'],
          ],
          why: 'Trek je steeds harder, dan veert de bout eerst terug. Bij de vloeigrens blijft hij langer, en bij de treksterkte breekt hij. Dat rekenen doe je met het staal dat echt draagt: in de draad is dat minder dan in de gladde schacht.',
        },
      ],
      situation: {
        scene: 'Je loopt een gemba-walk bij een maker van transportbanden. In een bak bij de montage liggen bouten M12 door elkaar: 8.8, 10.9 en een paar zonder markering. De teamleider zegt: “Een bout is een bout.”',
        ask: 'Wat zeg je, en wat stel je voor?',
        model: 'Een bout is niet zomaar een bout. Een M12 in 8.8 gaat vloeien rond 54 kN, in 10.9 pas rond 76 kN. Wie een 8.8 aandraait op het moment voor 10.9, rekt hem mogelijk blijvend uit. Van bouten zonder markering weet je niets, dus die gaan eruit. Mijn voorstel: aparte bakken per klasse met een duidelijk label, en de klasse checken bij de eerste-stukcontrole.',
        rubric: [
          'Legt uit dat de klasse op de kop de sterkte aangeeft',
          'Noemt het risico van de verkeerde klasse op het voorgeschreven moment',
          'Stelt scheiden per klasse en een controle voor',
        ],
      },
      sayIt: 'Leg een nieuwe monteur in 60 seconden uit wat M10 × 1,5 en 8.8 op een bout betekenen.',
      terms: [
        {
          term: 'Sterkteklasse',
          def: 'Code op de kop, zoals 8.8 of 10.9: eerste getal × 100 is de treksterkte in MPa, het tweede de verhouding vloeigrens/treksterkte.',
        },
        {
          term: 'Spoed',
          def: 'Afstand tussen twee draadtoppen; zoveel schuift de moer op per omwenteling.',
        },
        {
          term: 'Vloeigrens',
          def: 'De spanning waarbij metaal, bijvoorbeeld in een bout, blijvend gaat rekken; bij een bout 8.8 is dat 640 MPa.',
        },
        {
          term: 'Spanningsdoorsnede',
          def: 'De doorsnede die de schroefdraad werkelijk draagt, uit een tabel; M10 heeft 58 mm².',
        },
        {
          term: 'Schroefdraadborging',
          def: 'Lijm die in de draad uithardt en de moer tegen losdraaien borgt.',
        },
      ],
    },
    {
      id: 'eng.joining.bolting',
      gist: 'Voorspanning houdt een verbinding bij elkaar, niet het moment; grofweg 90% van het aanhaalmoment gaat op aan wrijving.',
      film: 'eng.joining.bolting',
      figure: 'eng.joining.bolt',
      title: 'Boutverbindingen: aanhaalmoment en voorspanning',
      pre: [
        {
          q: 'Je draait een bout aan met een momentsleutel. Veel van je draaikracht gaat verloren aan wrijving, onder de boutkop en in de draad. Wat overblijft rekt de bout uit en klemt de delen. Hoeveel is dat ongeveer?',
          options: ['Zo’n 85–90%', 'Zo’n 45–55%', 'Zo’n 70–80%', 'Zo’n 10–15%'],
          answer: 'Zo’n 10–15%',
          why: 'Ongeveer de helft gaat verloren onder de kop en zo’n 40% in de draad. Omdat er zo weinig overblijft, werkt een kleine verandering in de wrijving hard door. Een druppel olie kan de klemkracht dus flink verhogen.',
        },
      ],
      parts: [
        {
          id: 'preload',
          title: 'Voorspanning houdt de delen vast',
          teach: [
            'Een bout werkt als een stijve veer: de moer aandraaien rekt de bout een fractie van een millimeter uit, en die spanning, de voorspanning, klemt de delen op elkaar. Voorspanning, ook klemkracht genoemd, houdt de verbinding bij elkaar, niet het moment.\n\nHet aanhaalmoment is de draaikracht op de sleutel, in Nm (newtonmeter): 50 Nm is een duw van 200 N, zo’n 20 kg, op een sleutel van 25 cm.',
          ],
          why: [
            'Aandraaien rekt de bout een fractie uit, en die uitgerekte bout trekt als een veer de delen tegen elkaar. Die klemkracht houdt de verbinding bij elkaar, het moment is alleen de draaikracht op de sleutel.',
          ],
          simpler: [
            'Een elastiekje om een bundel pennen rekt iets uit en houdt de bundel daardoor bij elkaar. De bout werkt zo: aandraaien rekt hem uit en dat trekt de delen tegen elkaar. Het rekken telt, niet hoe hard je aan de sleutel trok.',
          ],
          ask: ['r4'],
        },
        {
          id: 'class',
          title: 'Een M10 en zijn grenzen',
          teach: [
            'Een M10-bout heeft een metrische schroefdraad van 10 mm doorsnede. Sterkteklasse 8.8, ingeslagen op de kop, betekent een treksterkte, de spanning waarbij hij breekt, van 800 MPa (newton per mm²) en een vloeigrens, waar hij blijvend gaat rekken, op 80% daarvan: 640 MPa.\n\nBij normale wrijving geeft een aanhaalmoment van ongeveer 49 Nm een M10-bout 8.8 zo’n 25 kN voorspanning: ruwweg het gewicht van 2,5 ton. Bij zo’n 37 kN gaat hij vloeien.',
          ],
          why: [
            'De sterkteklasse zegt hoeveel spanning de bout aankan, en dat legt vast hoeveel voorspanning er veilig in kan. Je blijft ruim onder de vloeigrens, anders rekt de bout blijvend en verliest hij klemkracht.',
          ],
          simpler: [
            'Op een hijsband staat de maximale last die je mag hijsen, en daar blijf je ruim onder. Op de kop van een bout staat zo de klasse, die zegt hoeveel spanning hij aankan, en de voorspanning houd je daar ruim onder.',
          ],
          ask: ['r5'],
        },
        {
          id: 'friction',
          title: 'Wrijving eet het moment op',
          teach: [
            'Het aanhaalmoment is maar een indirecte maat. Grofweg 50% gaat op aan wrijving onder de kop, 40% aan wrijving in de schroefdraad, en maar 10% aan het uitrekken van de bout.\n\nVerander de wrijving met olie, een andere coating, vuil of roest, en hetzelfde moment geeft 25 tot 30% meer of minder voorspanning. Een geoliede bout die op een droog moment wordt aangedraaid, kan voorbij zijn vloeigrens worden gerekt. Zelfs onder goede omstandigheden spreidt de voorspanning bij aandraaien op moment meestal zo’n ±25%.',
          ],
          why: [
            'Draad en kopvlak glijden langs elkaar, en die wrijving eet het grootste deel van het moment op. Verandert de wrijving door olie, coating of roest, dan blijft er voor de voorspanning meer of minder over.',
          ],
          simpler: [
            'Een deur met roestige scharnieren duw je hard open, maar hij komt nauwelijks mee: bijna alle kracht gaat in wrijving zitten. Bij een bout gaat het zo: het grootste deel van het moment verdwijnt in wrijving, en wat overblijft maakt de voorspanning.',
          ],
          ask: ['r0', 'r1', 'r3'],
        },
        {
          id: 'tools',
          title: 'Gereedschap en controle',
          teach: [
            'Gereedschap: klikmomentsleutels voor handwerk, pulsgereedschap (luchtgereedschap dat in korte stoten aandraait) en schroefspindels (nutrunners): elektrische spindels die moment en hoek regelen en vastleggen. In de autoassemblage worden resultaten van veiligheidsverbindingen zoals wielen en remmen per auto opgeslagen.\n\nAandraaien op moment-hoek, eerst een laag moment dat de delen tegen elkaar trekt en dan een vaste hoek verder, is nauwkeuriger. Audits meten het losbreekmoment, het moment waarbij een vastgedraaide bout verder gaat draaien, met een gekalibreerde (regelmatig gecontroleerde) sleutel, of gebruiken verfstrepen over bout en onderdeel.',
          ],
          why: [
            'Een schroefspindel meet moment en hoek en legt ze vast, dus je kunt achteraf zien of een verbinding goed is aangedraaid. Het losbreekmoment laat zien welke klemkracht er werkelijk zit.',
          ],
          simpler: [
            'Een keukenweegschaal laat zien hoeveel bloem je echt hebt afgewogen, in plaats van dat je op het oog schept. Zo laat een gekalibreerde sleutel of schroefspindel zien hoe goed een bout is aangedraaid, en bewaart hij de uitslag.',
          ],
          ask: ['r6'],
        },
        {
          id: 'loosen',
          title: 'Waarom bouten losraken',
          teach: [
            'Waarom bouten losraken: trillingen die de verbinding zijdelings laten schuiven, waardoor de moer terugdraait; zetting, waarbij ruwe vlakken of verf onder de kop platgedrukt worden en voorspanning verdwijnt; en te weinig voorspanning vanaf het begin.\n\nRemedies: de juiste voorspanning, langere bouten (die rekken meer, dus zetting kost minder), flenskoppen (koppen met een brede kraag), geen verf in de verbinding. Veerringen helpen niet in trillingsproeven; schroefdraadborgmiddel wel. Een goede vraag: welke voorspanning hebben we nodig, en hoe weten we dat we die halen?',
          ],
          why: [
            'Trillingen laten de delen zijdelings schuiven, en bij te lage voorspanning draait de moer dan terug. Zetting maakt de bout slap doordat ruwe vlakken of verf platgedrukt worden, en een langere bout rekt meer, dus verliest hij minder.',
          ],
          simpler: [
            'Een kussen in een bankstel zakt in na veel gebruik en de bank zit dan losser. Zo verliest een boutverbinding voorspanning als ruwe vlakken of verf onder de kop platgedrukt worden. Dat merk je het minst als de bout lang is en veel meegeeft.',
          ],
          ask: ['r2'],
        },
        {
          id: 'audit',
          title: 'Een stoelframe met een los punt',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een autostoelframe zit vast met vier M10-bouten; het ingestelde moment op de schroefspindel is 50 Nm ±10%. De ploegaudit meet het losbreekmoment op vijf auto’s: 53, 52, 31, 54 en 52 Nm. Het losbreekmoment ligt normaal dicht bij het aandraaimoment, vaak iets erboven, dus 31 is een probleem.\n\nHet log van de spindel toont vier keer OK voor die auto, maar twee daarvan op dezelfde bout: de operator draaide een al vastzittende bout nog eens aan, wat direct OK geeft, en de vierde bout was alleen op gevoel aangedraaid met een gewone steeksleutel.\n\nDe oplossing: positiebewaking op het gereedschap, zodat elke boutpositie maar één keer telt.',
          },
          ask: ['r7', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het gereedschap zegt vijftig newtonmeter, prima, maar wat is de klemkracht, de echte voorspanning? Iemand heeft die bouten geolied, dus we zitten er ver boven.”',
      recall: [
        {
          q: 'De voorspanning (de trekkracht die je met aandraaien in een bout zet) verschilt te veel van bout tot bout. Jullie gaan de wrijving in de draad strak beheersen, maar niet de wrijving onder de boutkop. Wat zeg je?',
          options: [
            'Genoeg: de draad doet het klemwerk, dus die wrijving telt',
            'Niet genoeg: een ruw vlak onder de kop geeft meer grip en zo meer voorspanning',
            'Genoeg: de boutkop glijdt maar wat, en het sleutelmoment dekt dat al',
            'Niet genoeg: onder de kop gaat nog meer draaikracht verloren dan in de draad',
          ],
          answer: 'Niet genoeg: onder de kop gaat nog meer draaikracht verloren dan in de draad',
          why: 'Ongeveer de helft van het moment gaat op aan wrijving onder de kop, meer dan de 40% in de draad. Een verandering van dat vlak verandert dus de voorspanning bij hetzelfde moment, dus beheers dat ook.',
        },
        {
          q: 'Een monteur zet zijn momentsleutel op 50 Nm en draait er tien dezelfde bouten mee aan. Wat weet hij nu over de kracht waarmee ze klemmen?',
          options: [
            'Hetzelfde moment kan heel verschillende klemkrachten geven door wrijving',
            'Hetzelfde moment geeft dezelfde klemkracht op iedere bout van dezelfde maat',
            'Een hoger moment geeft een lagere klemkracht, want de wrijving stijgt mee',
            'De klemkracht volgt uit de sterkteklasse van de bout, niet uit wrijving',
          ],
          answer: 'Hetzelfde moment kan heel verschillende klemkrachten geven door wrijving',
          why: 'Het grootste deel van het moment gaat verloren aan wrijving onder de kop en in de draad, en die wrijving verschilt per bout. Hetzelfde moment kan dus heel verschillende voorspanningen geven.',
        },
        {
          q: 'De bouten van een trillende zeef zitten na een paar weken weer los. De monteur trekt ze steeds opnieuw aan. Waardoor komen ze waarschijnlijk los?',
          options: [
            'Het materiaal van de bout raakt vermoeid',
            'De delen schuiven heen en weer en draaien de moer terug',
            'De veerringen onder de moeren zijn na die weken versleten',
            'De momentsleutel van de monteur raakt ontregeld',
          ],
          answer: 'De delen schuiven heen en weer en draaien de moer terug',
          why: 'Klemt de bout te zwak, dan schuiven de delen bij elke trilling een beetje heen en weer. Bij elke schuif raakt de draad even zijn grip kwijt en draait de moer een stukje terug. Genoeg voorspanning voorkomt het schuiven.',
        },
        {
          q: 'Monteurs oliën bouten die droog aangedraaid moeten worden, en draaien ze aan op het droge moment. Wat gebeurt er?',
          options: [
            'De voorspanning daalt, want olie glijdt weg',
            'De voorspanning stijgt, soms boven vloeigrens',
            'Er verandert niets, want het moment is gelijk',
            'De bouten raken eerder los door de olie',
          ],
          answer: 'De voorspanning stijgt, soms boven vloeigrens',
          why: 'Normaal gaat het grootste deel van het moment op aan wrijving. Olie haalt een deel van die wrijving weg, dus er gaat meer kracht in het uitrekken van de bout zitten. Hij kan dan te ver rekken of zelfs breken.',
        },
        {
          q: 'Een monteur draait een bout aan tot twee delen stevig op elkaar zitten, en legt zijn sleutel weg. Wat klemt de delen nu op elkaar?',
          options: [
            'Het aanhaalmoment op de sleutel',
            'De sterkteklasse op de kop van de bout',
            'De voorspanning van de uitgerekte bout',
            'De wrijving onder de kop van de bout',
          ],
          answer: 'De voorspanning van de uitgerekte bout',
          why: 'Door het aandraaien is de bout een klein beetje uitgerekt. Hij wil terug, als een veer, en trekt zo de delen tegen elkaar. Die kracht heet voorspanning. Het moment op de sleutel is weg zodra de monteur stopt.',
        },
        {
          q: 'Een monteur kan een bout nog een stuk strakker aandraaien. Toch zegt de instructie: stop ruim onder de vloeigrens. Waarom?',
          hint: 'Denk aan wat een bout moet blijven doen als de monteur al weg is, en wat de vloeigrens daarmee te maken heeft.',
          options: [
            'Anders past de moer niet meer op de draad',
            'Anders rekt hij blijvend en verliest klemkracht',
            'Anders wordt de sleutel te zwaar om te bedienen',
            'Anders is de klasse op de kop niet meer te lezen',
          ],
          answer: 'Anders rekt hij blijvend en verliest klemkracht',
          why: 'Tot de vloeigrens veert een bout terug, en die veer klemt de delen. Ga je eroverheen, dan blijft hij langer en klemt hij minder zeker. Je blijft er ruim onder, omdat de ene bout strakker uitvalt dan de andere.',
        },
        {
          q: 'Op een lijn worden elke dag duizenden bouten aangedraaid. Hoe zorg je dat dat goed blijft gaan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een veerring onder de moer leggen',
            'Een gekalibreerde sleutel gebruiken',
            'Af en toe nameten hoe vast een bout zit',
            'Een geoliede bout op het droge moment aandraaien',
          ],
          answers: ['Een gekalibreerde sleutel gebruiken', 'Af en toe nameten hoe vast een bout zit'],
          why: 'Een gekalibreerde sleutel geeft het moment dat je instelt. Nameten laat zien of de bouten in de praktijk ook zo vast zitten. Een veerring helpt niet tegen trillen, en een geoliede bout wordt op het droge moment te strak.',
        },
        {
          q: 'Een leverancier levert dezelfde bouten met een nieuwe zwarte coating in plaats van zink. De lijn houdt het oude moment aan. Wat is de beste eerste controle voor de engineer?',
          options: [
            'Welke voorspanning het oude moment nu geeft: de wrijving is anders',
            'Niets, zolang de sterkteklasse op de kop gelijk is',
            'Of de bouten er hetzelfde uitzien als de oude',
            'Of de schroefspindel meer stroom verbruikt dan eerst',
          ],
          answer: 'Welke voorspanning het oude moment nu geeft: de wrijving is anders',
          why: 'Een andere coating verandert de wrijving in de draad en onder de kop. Hetzelfde moment geeft dan een andere voorspanning, dus de nieuwe combinatie moet worden gecontroleerd voordat hij de lijn op gaat.',
        },
      ],
      practice: [
        {
          q: 'Je draait bouten vast met een momentsleutel, steeds op dezelfde stand. Toch klemt de ene bout harder dan de andere. Wat gebeurt er in elk van deze gevallen?',
          kind: 'match',
          pairs: [
            ['Er zit olie op de draad', 'De bout klemt harder dan bedoeld'],
            ['Er zit roest op de draad', 'De bout klemt meteen al te zwak'],
            ['De vlakken onder de bout worden later wat platter gedrukt', 'De bout klemt eerst goed, en langzaam steeds minder'],
            ['De delen schuiven steeds heen en weer', 'De moer draait zichzelf los'],
          ],
          why: 'Olie laat de draad glijden, dus er gaat meer kracht naar het klemmen. Roest doet het omgekeerde. Worden de vlakken platter, dan veert de bout een stukje terug. En schuiven de delen, dan verliest de draad steeds even zijn grip.',
        },
      ],
      situation: {
        scene: 'Je bent bij een fabrikant van landbouwmachines. Bij drie klanten zijn wielbouten losgeraakt. Het engineeringteam stelt voor het aanhaalmoment met 20% te verhogen.',
        ask: 'Wat vraag je voordat het moment omhoog gaat?',
        model: 'Welke voorspanning halen we nu echt, en op welke wrijvingstoestand is de momentspecificatie gebaseerd: droog, geolied, gecoat? Zit er verf onder de wielmoeren die in gebruik inzakt? En wat zeggen de audit- en spindeldata: zaten deze verbindingen echt op spec, of zijn er bouten gemist? Het moment verhogen op een verbinding die om een andere reden voorspanning mist, lost het niet op, en bij geoliede bouten kan het ze voorbij hun vloeigrens rekken.',
        rubric: [
          'Verlegt de vraag van aanhaalmoment naar voorspanning',
          'Vraagt naar de wrijvingstoestand en verf in de verbinding',
          'Vraagt om audit- of gereedschapsdata om te checken of verbindingen op spec zaten',
        ],
      },
      sayIt: 'Leg een teamleider assemblage in 60 seconden uit waarom aanhaalmoment niet hetzelfde is als klemkracht.',
      terms: [
        {
          term: 'Voorspanning',
          def: 'De spanning in een aangedraaide bout die de verbinding klemt; ook klemkracht genoemd.',
        },
        {
          term: 'Aanhaalmoment',
          def: 'Draaikracht op de sleutel, kracht × armlengte, in Nm.',
        },
        {
          term: 'Schroefspindel',
          def: 'Elektrisch aandraaigereedschap (nutrunner) dat moment en hoek per bout regelt en vastlegt.',
        },
        {
          term: 'Moment-hoek',
          def: 'Aandraaien tot een laag moment dat de delen net tegen elkaar trekt, daarna een vaste hoek verder draaien.',
        },
        {
          term: 'Losbreekmoment',
          def: 'Moment dat nodig is om een al aangedraaide bout te laten draaien; gebruikt bij audits.',
        },
        {
          term: 'Zetting',
          def: 'Verlies van voorspanning doordat ruwe vlakken of verf onder de kop platgedrukt worden.',
        },
      ],
    },
    {
      id: 'eng.joining.tightening',
      gist: 'Hoe indirecter de aandraaimethode, hoe groter de spreiding in voorspanning; de aanhaalfactor is de hoogste gedeeld door de laagste voorspanning.',
      title: 'Aandraaimethoden en de spreiding in voorspanning',
      pre: [
        {
          lintOk: 'De grofste methode, als ondergrens naast twee manieren om op moment aan te draaien; één makkelijke fout van de drie.',
          q: 'Hoe strak een bout klemt, hangt sterk af van de wrijving, en die verschilt per bout. Je wilt dat alle bouten ongeveer even hard klemmen. Welke manier van aandraaien werkt het best?',
          options: [
            'Tot de sleutel klikt bij een ingesteld moment',
            'Tot het display een ingesteld moment aangeeft',
            'Op gevoel, met een gewone ratel',
            'Over een vaste hoek, of tot de bout gaat rekken',
          ],
          answer: 'Over een vaste hoek, of tot de bout gaat rekken',
          why: 'Een sleutel die op moment stopt, meet vooral wrijving. Draai je over een vaste hoek of tot de bout begint te rekken, dan stuur je op het uitrekken zelf. Een betere momentsleutel meet preciezer, maar de wrijving blijft verschillen.',
        },
      ],
      parts: [
        {
          id: 'spread',
          title: 'Hoe indirecter, hoe meer spreiding',
          teach: [
            'Voorspanning, de klemkracht in de bout, meet je bijna nooit direct. Je stuurt op iets anders: het moment, de hoek, het vloeipunt of de rek van de bout. Hoe indirecter de maat, hoe groter de spreiding.\n\nVDI 2230, de Duitse richtlijn voor boutberekeningen, vangt die spreiding in één getal: de aanhaalfactor αA, de hoogste gedeeld door de laagste voorspanning die een methode kan geven. Aandraaien op moment, met gemeten wrijving: 1,4 tot 1,6, zo’n ±17 tot ±23%. Met geschatte wrijving: 1,6 tot 2,0.',
          ],
          why: [
            'Moment, hoek en rek zijn een afgeleide van de klemkracht, en wrijving en maat verschillen per bout. Hoe indirecter de maat, hoe meer die verschillen meetellen, en dat staat in één getal: de aanhaalfactor.',
          ],
          simpler: [
            'Hoeveel water je op het oog in een pan giet, verschilt steeds. Met een maatbeker verschilt het veel minder. Zo geeft een indirecte maat voor de voorspanning veel spreiding en een directe maat weinig.',
          ],
          pictures: [
            {
              id: 'eng.joining.tightening.factors',
              alt: 'Tabel met de aanhaalfactor per methode: moment met geschatte wrijving, moment met gemeten wrijving en moment-hoek.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'angle',
          title: 'Moment-hoek en hergebruik',
          teach: [
            'Moment-hoek, eerst een laag moment en dan een vaste hoek verder, haalt een aanhaalfactor van 1,2 tot 1,4. De hoek is een maat voor rek: bij een spoed van 1,5 mm schuift de moer bij een kwartslag 0,375 mm op. Die verdeelt zich over het rekken van de bout en het indrukken van de delen; wrijving telt nog maar voor een deel mee.\n\nVaak draait men zo tot voorbij de vloeigrens. Dat geeft een vlakke, voorspelbare voorspanning, maar zo’n bout mag je meestal niet hergebruiken. Denk aan cilinderkopbouten.',
          ],
          why: [
            'Een kwartslag schuift de moer een vast stuk op, en dat stuk rekt de bout en drukt de delen in. De hoek geeft dus de rek, en wrijving telt nog maar voor een deel mee.',
          ],
          simpler: [
            'Met een kurkentrekker draai je een vast aantal slagen en weet je hoe diep hij zit, wat de kurk ook doet. Zo geeft een vaste hoek de moer een vaste verplaatsing, dus een vaste rek van de bout, grotendeels ongeacht de wrijving.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'yield',
          title: 'Vloeigrens en rek meten',
          teach: [
            'Bij vloeigrensgestuurd aandraaien meet de schroefspindel moment en hoek tegelijk en stopt zodra de curve afbuigt: het teken dat de bout begint te vloeien. Ook een aanhaalfactor van 1,2 tot 1,4.\n\nHet nauwkeurigst is de boutrek zelf meten: een ultrasone meter stuurt geluid door de bout en meet hoeveel langer hij wordt. Dat is duur en traag, dus voor kritische verbindingen, en om een momentspecificatie te valideren.',
          ],
          why: [
            'Zolang staal veert, stijgt het moment evenredig met de hoek. Begint de bout te vloeien, dan buigt die lijn af, en dat is een vast punt in de rek dat niet van de wrijving afhangt.',
          ],
          simpler: [
            'Een gitaarsnaar wordt strakker en de toon stijgt als je aan de stemschroef draait. Stijgt de toon niet meer, hoever je ook draait, dan begint de snaar blijvend te vloeien. Een schroefspindel stopt op dat moment, want de curve van moment en hoek buigt af.',
          ],
          ask: ['r4'],
        },
        {
          id: 'why',
          title: 'Waarom spreiding een dikkere bout kost',
          model: { id: 'eng.joining.tightening.why', after: 0 },
          teach: [
            'Waarom dit telt: de ontwerper heeft de laagste voorspanning nodig om de verbinding dicht te houden, terwijl de bout de hoogste moet overleven. De hoogste is de aanhaalfactor maal de laagste. Een grove methode dwingt dus een dikkere of sterkere bout af.\n\nBij aandraaien op moment bepaalt de wrijvingscoëfficiënt µ het meest: hoe stroef draad en kop lopen. Vraag welke µ in de specificatie zit, en of de coating van de bouten die waarde echt geeft.',
          ],
          why: [
            'De ontwerper heeft de laagste voorspanning nodig voor de dichtheid, terwijl de bout de hoogste moet overleven. Hoe groter de spreiding, hoe verder die twee uit elkaar liggen en hoe sterker de bout moet zijn.',
          ],
          simpler: [
            'Een ladder moet de zwaarste klusser dragen, niet de gemiddelde. Weet je het gewicht van de klussers niet precies, dan koop je een stevigere ladder. Zo dwingt een grove aandraaimethode een sterkere bout af, omdat de hoogste voorspanning ver boven de laagste kan liggen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'flange',
          title: 'Flens met geschatte wrijving',
          example: {
            kind: 'faded',
            text: 'Een flens met bouten M12 in 10.9 heeft volgens de berekening minimaal 30 kN voorspanning per bout nodig om dicht te blijven. Neem aan dat de bout bij het aandraaien hoogstens 50 kN mag krijgen, een waarde uit dezelfde berekening.\n\nNu draait de lijn op moment met een wrijving uit een tabel: aanhaalfactor 1,8, dus de hoogste voorspanning is 1,8 × 30 = 54 kN. Het voorstel is de wrijving op de echte bouten en flenzen te meten: aanhaalfactor 1,4, wat 1,4 × 30 = 42 kN geeft.',
            ask: 'Welke optie houdt de bout onder de 50 kN, en wat betekent dat voor de keuze van de aanhaalmethode?',
            reveal: 'Geschat: 1,8 × 30 = 54 kN, boven de 50 kN. De bout kan overbelast raken, of de ontwerper moet naar een grotere bout. Gemeten: 1,4 × 30 = 42 kN, ruim eronder. Een wrijvingsmeting kost een paar dagen testen, en bespaart hier een boutmaat.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Zolang we op moment draaien met een geschatte mu, zit er een factor 1,8 tussen laag en hoog. Meet de wrijving op de echte bouten, dan kunnen we de M12 houden.”',
      recall: [
        {
          q: 'Een monteur draait honderd dezelfde bouten aan. De ene klemt harder dan de andere. De aanhaalfactor is de hoogste voorspanning gedeeld door de laagste. Hier is die 1,6. Wat betekent dat?',
          hint: 'Lees 1,6 als een verhouding tussen twee voorspanningen. Stel de laagste op 100.',
          options: [
            'De laagste is zestig procent hoger dan de hoogste',
            'De hoogste is zestien procent hoger dan de laagste',
            'De hoogste is zestig procent hoger dan de laagste',
            'De hoogste ligt zestig procent onder de laagste',
          ],
          answer: 'De hoogste is zestig procent hoger dan de laagste',
          why: 'Zet je de laagste voorspanning op 100, dan is de hoogste 160. De strakste bout klemt dus zestig procent harder dan de slapste, terwijl ze op dezelfde manier zijn aangedraaid. De verbinding moet het met allebei kunnen doen.',
        },
        {
          q: 'Bij moment-hoek aandraaien draai je eerst tot een laag moment en dan nog over een vaste hoek, bijvoorbeeld een kwartslag. Waarom zegt die hoek hoeveel de bout uitrekt?',
          options: [
            'De hoek meet hoe warm de draad door de wrijving wordt',
            'De moer schuift per graad een vast stuk op, en dat rekt de bout',
            'De hoek is een direct signaal van de wrijving in de draad',
            'De draad wordt fijner naarmate de hoek groter wordt',
          ],
          answer: 'De moer schuift per graad een vast stuk op, en dat rekt de bout',
          why: 'De moer loopt over de draad als over een helling: elke omwenteling schuift hij evenveel op. Dat stukje rekt de bout uit en drukt de delen een beetje in. Bij het moment gaat het meeste op aan wrijving; bij de hoek speelt die bijna geen rol.',
        },
        {
          q: 'Sommige bouten draai je zo hard aan dat ze blijvend uitrekken. Dat is zo bedoeld: ze klemmen dan heel gelijkmatig. Waarom mag je zo’n bout na het losmaken meestal niet opnieuw gebruiken?',
          hint: 'Denk aan een paperclip die je al eens hebt verbogen. Is die nog zoals nieuw?',
          options: [
            'De schroefdraad van de moer is door het aandraaien beschadigd',
            'De kop van de bout is te ver in het metaal gedrukt',
            'Het beschermlaagje is van de bout gesleten',
            'Hij is al langer geworden en kan nog maar weinig verder rekken',
          ],
          answer: 'Hij is al langer geworden en kan nog maar weinig verder rekken',
          why: 'Elke keer dat je zo’n bout uitrekt, blijft er minder rek over, net als bij een paperclip die je heen en weer buigt. Op een bepaald moment breekt hij bij het aandraaien of later in gebruik.',
        },
        {
          q: 'Twee dezelfde bouten worden met hetzelfde moment aangedraaid. Toch klemt de ene een stuk harder dan de andere. Waar ligt dat meestal aan?',
          options: [
            'De lengte van de sleutel waarmee je draait',
            'De wrijving in de draad en onder de kop',
            'De kleur van de coating op de bout',
            'De omgevingstemperatuur rond de bout',
          ],
          answer: 'De wrijving in de draad en onder de kop',
          why: 'Het grootste deel van het moment gaat op aan wrijving. Is de ene bout wat ruwer of droger, dan blijft er minder over om hem uit te rekken. Vraag dus altijd met welke wrijving de voorgeschreven waarde is berekend.',
        },
        {
          q: 'Je draait bouten aan met een momentsleutel. Omdat de wrijving per bout verschilt, klemt de ene veel harder dan de andere. Bij welke manieren is dat verschil kleiner? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De bouten vastslaan met een slagmoersleutel',
            'Licht aandraaien en dan een vaste hoek verder',
            'De bouten op gevoel vastdraaien',
            'Stoppen zodra de bout blijvend begint te rekken',
          ],
          answers: ['Licht aandraaien en dan een vaste hoek verder', 'Stoppen zodra de bout blijvend begint te rekken'],
          why: 'Een vaste hoek schuift de moer een vast stuk op, en dat rekt elke bout ongeveer evenveel. Stoppen bij het begin van blijvend rekken kijkt ook naar de bout zelf. Dit heet moment-hoek en vloeigrensgestuurd aandraaien.',
        },
        {
          q: 'Een kwaliteitsengineer ziet dat de voorspanning van een verbinding twee keer zo veel spreidt als het ontwerp aannam. Wat is het risico?',
          options: [
            'Sommige bouten te los, dus de verbinding opent; andere overbelast',
            'De te strak aangedraaide bouten tellen, de rest is goed',
            'Geen: de gemiddelde voorspanning klopt nog',
            'De bouten gaan langer mee doordat de last zich verdeelt',
          ],
          answer: 'Sommige bouten te los, dus de verbinding opent; andere overbelast',
          why: 'Een grote spreiding betekent dat sommige bouten ver onder het gemiddelde uitkomen en andere ver erboven. De lage laten de verbinding openen en de hoge kunnen de vloeigrens bereiken.',
        },
      ],
      practice: [
        {
          q: 'Een bout klemt pas goed als hij genoeg is uitgerekt. Er zijn vier manieren om daar te komen. Wat kenmerkt elke manier?',
          kind: 'match',
          pairs: [
            ['Momentsleutel, wrijving geschat', 'De grootste spreiding van de vier'],
            ['Moment-hoek', 'Kleinere spreiding, vaak voorbij de vloeigrens'],
            ['Vloeigrensgestuurd', 'Stopt zodra de bout begint mee te geven'],
            ['Rek meten met ultrasoon', 'Nauwkeurigst, maar duur en traag'],
          ],
          why: 'Hoe directer je het uitrekken meet, hoe kleiner het verschil tussen bouten. Een momentsleutel voelt vooral wrijving. Een hoek zegt al meer over de rek. Ultrasoon geluid meet de lengte van de bout zelf, maar dat kost per bout veel tijd.',
        },
      ],
      situation: {
        scene: 'Je zit in een overleg met de engineeringmanager van een maker van hydraulische cilinders. Flenzen lekken; hij wil overstappen van M12 naar M14.',
        ask: 'Wat vraag je eerst?',
        model: 'Met welke methode draaien we nu aan, en welke aanhaalfactor zit er in de berekening? Is de wrijving gemeten of uit een tabel? Bij een grote spreiding halen sommige bouten de minimale voorspanning niet, en een grotere bout lost dat duur op. Met gemeten wrijving of moment-hoek kan de factor misschien van 1,8 naar 1,4, en houden we de M12. Ik zou eerst de voorspanning op een paar lekkende flenzen laten meten.',
        rubric: [
          'Vraagt naar de aandraaimethode en de aanhaalfactor',
          'Vraagt of de wrijving gemeten of geschat is',
          'Stelt meten voor vóór een duurdere boutmaat',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom de aandraaimethode bepaalt hoe groot de bouten moeten zijn.',
      terms: [
        {
          term: 'VDI 2230',
          def: 'Duitse richtlijn voor het berekenen van boutverbindingen, stap voor stap van klemkracht tot vermoeiing.',
        },
        {
          term: 'Aanhaalfactor',
          def: 'αA: hoogste gedeeld door laagste voorspanning die een aandraaimethode geeft; 1,4 tot 1,6 op moment.',
        },
        {
          term: 'Vloeigrensgestuurd aandraaien',
          def: 'De spindel meet moment en hoek en stopt zodra de bout begint te vloeien.',
        },
        {
          term: 'Boutrek',
          def: 'Hoeveel langer de bout wordt bij het aandraaien; ultrasoon te meten, de directste maat voor voorspanning.',
        },
        {
          term: 'Wrijvingscoëfficiënt',
          def: 'µ: hoe stroef draad en kop lopen; bepaalt bij aandraaien op moment hoeveel voorspanning je krijgt.',
        },
      ],
    },
    {
      id: 'eng.joining.jointdesign',
      gist: 'Van een externe trekkracht krijgt de bout alleen het deel Φ; houd Φ laag en de restklemkracht boven nul tegen vermoeiing.',
      film: 'eng.joining.jointdesign',
      title: 'Boutverbindingen ontwerpen: verspanningsdriehoek en vermoeiing',
      pre: [
        {
          q: 'Een strak aangedraaide bout klemt twee delen op elkaar. Daarna trekt er van buiten 10 kN aan de verbinding. Hoeveel daarvan komt er extra in de bout?',
          options: [
            'De volle 10 kN extra in de bout',
            'Niets: de gespannen delen nemen de hele kracht op',
            'Een klein deel; de rest ontlast de delen',
            'De helft: 5 kN extra in de bout',
          ],
          answer: 'Een klein deel; de rest ontlast de delen',
          why: 'De delen zijn al stevig op elkaar geperst. Trekt er iets aan, dan laten ze vooral een deel van die druk los, en de bout merkt er weinig van. Dat werkt zolang de delen op elkaar blijven zitten.',
        },
      ],
      parts: [
        {
          id: 'springs',
          title: 'Twee veren in een verbinding',
          teach: [
            'Een voorgespannen verbinding is een systeem van twee veren: de bout wordt uitgerekt, de geklemde delen worden samengedrukt. De verspanningsdriehoek tekent dat: kracht tegen vervorming, met een steile lijn voor de stijve delen en een vlakkere lijn voor de slankere bout.\n\nKomt er van buiten een trekkracht bij, dan rekt de bout iets verder en ontspannen de delen iets. Hoeveel elk krijgt, hangt af van hun stijfheid.',
          ],
          why: [
            'De bout rekt uit en de delen worden ingedrukt: allebei veren, maar de delen zijn veel stijver. Een externe kracht verdeelt zich over die veren naar hun stijfheid.',
          ],
          simpler: [
            'Een lijmtang drukt stukken hout op elkaar: de beugel van de tang rekt een beetje uit, het hout wordt ingedrukt. Zowel de beugel als het hout gedraagt zich als een veer, en wat er extra bij komt, verdeelt zich daarover.',
          ],
          ask: ['r0'],
        },
        {
          id: 'phi',
          title: 'De krachtfactor Φ',
          teach: [
            'De krachtfactor Φ is het deel van de externe kracht dat extra in de bout komt: de stijfheid van de bout gedeeld door de som van beide stijfheden. Het deel (1 − Φ) haalt klemkracht weg tussen de delen.\n\nBij Φ = 0,2 en 10 kN trekkracht krijgt de bout er 2 kN bij, en daalt de klemkracht met 8 kN. Wat overblijft is de restklemkracht. Die moet boven nul blijven: gaan de delen open, dan ziet de bout de volle wisselende kracht.',
          ],
          why: [
            'Φ is de boutstijfheid gedeeld door de totale stijfheid, dus een slanke bout in stijve delen krijgt maar een klein deel van de externe kracht. De rest ontlast de delen en verlaagt de klemkracht.',
          ],
          simpler: [
            'Onder een zware kist staan een stugge en een zachte veer naast elkaar: de stugge draagt het meeste. Zo draagt de bout een klein deel van een extra kracht als hij zachter is dan de delen, en de rest haalt druk van de delen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fatigue',
          title: 'Vermoeiing in de eerste draadgang',
          teach: [
            'Bouten breken bijna altijd door vermoeiing: een wisselende belasting laat een scheurtje groeien in de eerste gedragen draadgang onder de moer. De draad verdraagt maar een kleine spanningsamplitude, de helft van de slag tussen hoogste en laagste spanning: een paar tientallen MPa, en die stijgt nauwelijks met de sterkteklasse.\n\nDaarom is een lage Φ goud waard. Een lange, slanke bout met een grote klemlengte, de dikte die hij samenklemt, rekt makkelijk mee: hij krijgt minder van de wisselende kracht en verliest minder voorspanning door zetting.',
          ],
          why: [
            'Bij elke wisseling van kracht groeit een scheurtje in de kerf van de eerste gedragen draadgang een stukje door. Een lagere amplitude laat de scheur veel langzamer groeien, en een stevigere klasse verandert dat bijna niet.',
          ],
          simpler: [
            'Vouw je een stuk karton steeds opnieuw heen en weer op dezelfde plek, dan scheurt het na een tijd in de vouw, ook al is het karton stevig. Een bout breekt zo bij wisselende kracht, en een kleinere uitslag laat hem veel langer leven.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'manager',
          title: 'Wat een manager weegt',
          teach: [
            'VDI 2230, de Duitse rekenrichtlijn, werkt dit stap voor stap uit: benodigde klemkracht, zetting, aanhaalfactor, krachtfactor, toelaatbare voorspanning en de vermoeiingscheck.\n\nWat een manager weegt: een betere aandraaimethode kost gereedschap en validatie, een grotere bout kost gewicht en ruimte, en een sterkere klasse helpt niet tegen vermoeiing. 12.9 kan na galvanisch verzinken bros worden door waterstof (hydrogen embrittlement). Vraag: welke restklemkracht hebben we nodig, en wat is de amplitude in de bout?',
          ],
          why: [
            'Elke maatregel verschuift iets anders: een betere methode kost gereedschap, een grotere bout gewicht en ruimte. Een sterkere klasse verhoogt de statische sterkte, maar de vermoeiingsgrens van de draad blijft vrijwel gelijk.',
          ],
          simpler: [
            'Wie voor een lange tocht een zwaardere slaapzak koopt, draagt meer gewicht in de rugzak. Zo kost elke verbetering van een bout iets: gereedschap, gewicht of ruimte. Een sterkere klasse helpt niet tegen vermoeiing en kan na verzinken zelfs bros worden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'mount',
          title: 'Een motorsteun die dicht blijft',
          film: true,
          example: {
            kind: 'faded',
            text: 'Een motorsteun hangt aan vier bouten M10 in 8.8. Per bout: minimale voorspanning 18,75 kN (25 kN min 25% spreiding), een trekkracht die steeds wisselt tussen 0 en 10 kN, en een krachtfactor Φ = 0,2. De spanningsdoorsnede is 58 mm². Neem aan dat de draad een spanningsamplitude van zo’n 50 MPa verdraagt.',
            ask: 'Blijft de verbinding dicht, en hoe groot is de spanningsamplitude in de bout?',
            reveal: 'Klemkrachtverlies bij 10 kN: (1 − 0,2) × 10 = 8 kN. Restklemkracht: 18,75 − 8 = 10,75 kN, dus de verbinding blijft dicht. De extra boutkracht wisselt tussen 0 en 0,2 × 10 = 2 kN: een amplitude van 1 kN, en 1.000 / 58 = 17 MPa. Ruim onder de 50 MPa. Zou de verbinding opengaan, dan ziet de bout de hele wisselende kracht en wordt de amplitude veel groter.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Zolang de verbinding dicht blijft, ziet de bout maar een vijfde van de wisselende last. Gaat hij open, dan breekt hij in de eerste draadgang.”',
      recall: [
        {
          q: 'Een grafiek zet kracht tegen vervorming voor een bout en de delen die hij klemt. De lijn van de delen loopt steiler dan die van de bout. Wat zegt dat over de stijfheid?',
          options: [
            'De bout is stijver dan de delen',
            'De bout krijgt meer voorspanning dan de delen',
            'De delen zijn stijver dan de bout',
            'De delen zijn zachter dan de bout',
          ],
          answer: 'De delen zijn stijver dan de bout',
          why: 'Een steile lijn betekent veel kracht voor weinig vervorming, dus een stijve veer. De delen zijn stijf en de bout rekt makkelijker mee.',
        },
        {
          q: 'Een bout klemt twee delen op elkaar. Trekt er van buiten iets aan, dan neemt de klemkracht tussen de delen af. Wat moet er met de overblijvende klemkracht gebeuren om vermoeiing te beperken?',
          options: [
            'Boven nul blijven, anders openen de delen',
            'Gelijk worden aan de externe trekkracht',
            'Nul worden, zodat de bout vrij kan rekken',
            'Zo klein mogelijk zijn om de bout te sparen',
          ],
          answer: 'Boven nul blijven, anders openen de delen',
          why: 'Zodra de delen openen, krijgt de bout de hele wisselende kracht in plaats van een klein deel. De amplitude springt omhoog en de vermoeiingsscheur groeit snel.',
        },
        {
          q: 'Bouten kunnen breken door een kracht die steeds wisselt, ook als die klein is. Dat heet vermoeiing. Een ontwerper kiest een lange, slanke bout in plaats van een korte, dikke. Waarom helpt dat?',
          options: [
            'Een slanke bout is sterker dan een dikke van gelijke klasse',
            'Een slanke bout veert mee en krijgt minder van de kracht',
            'Een slanke bout heeft meer draadgangen in de moer',
            'Een slanke bout is goedkoper te vervangen na een breuk',
          ],
          answer: 'Een slanke bout veert mee en krijgt minder van de kracht',
          why: 'Een lange, dunne bout rekt makkelijk mee, als een slappe veer. De stijve delen vangen dan het grootste deel van de wisselende kracht op. De bout voelt minder verandering en gaat langer mee.',
        },
        {
          q: 'Een bout in een trillende machine breekt na maanden door vermoeiing. Op welke plek breekt zo’n bout meestal?',
          options: [
            'Midden in de gladde schacht van de bout',
            'In het lichaam van de moer zelf',
            'Aan het uiteinde van de bout voorbij de moer',
            'In de eerste belaste draadgang onder de moer',
          ],
          answer: 'In de eerste belaste draadgang onder de moer',
          why: 'De eerste draadgang onder de moer draagt het grootste deel van de kracht, en de groef van de draad is een scherpe inkeping. Daar komen kracht en kerf samen, dus daar begint de scheur.',
        },
        {
          q: 'Een boutverbinding in een trillende machine klemt te zwak. In het overleg zeggen vier engineers iets over een mogelijke oplossing. Wie heeft gelijk? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Een sterkere boutklasse helpt ook tegen vermoeiing”',
            '“Beter aandraaien vraagt ander gereedschap en proeven”',
            '“Een grotere bout kost gewicht en ruimte”',
            '“Verzinken maakt een heel sterke bout nog sterker”',
          ],
          answers: [
            '“Beter aandraaien vraagt ander gereedschap en proeven”',
            '“Een grotere bout kost gewicht en ruimte”',
          ],
          why: 'Een betere aandraaimethode vraagt ander gereedschap en proeven, een grotere bout gewicht en ruimte. Een sterkere klasse helpt niet tegen vermoeiing, en een heel sterke bout van klasse 12.9 kan door verzinken juist bros worden: er komt waterstof in.',
        },
        {
          q: 'Om gewicht te besparen vervangt een ontwerper een lange, slanke bout door een korte, dikke van dezelfde klasse. De krachtfactor Φ is het deel van een kracht van buiten dat in de bout komt. Wat gebeurt er met Φ?',
          options: [
            'Φ stijgt: de bout krijgt meer van de wisselkracht te dragen',
            'Φ daalt, want een dikkere bout is veel sterker dan een slanke',
            'Φ blijft gelijk, want de klasse is gelijk',
            'Φ verandert als de voorspanning verandert',
          ],
          answer: 'Φ stijgt: de bout krijgt meer van de wisselkracht te dragen',
          why: 'Φ is de stijfheid van de bout gedeeld door de totale stijfheid. Een korte, dikke bout is stijver, dus Φ stijgt en de bout neemt een groter deel van de wisseling op, waardoor hij sneller vermoeit.',
        },
      ],
      practice: [
        {
          q: 'Deze begrippen gaan over een aangedraaide bout waar van buiten aan wordt getrokken. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Krachtfactor Φ', 'Het deel van de kracht van buiten dat extra in de bout komt'],
            ['Restklemkracht', 'Wat er van de klemkracht overblijft als er getrokken wordt'],
            ['Klemlengte', 'De dikte die de bout samenklemt'],
            ['Spanningsamplitude', 'De helft van de slag tussen hoogste en laagste spanning'],
          ],
          why: 'Trekt er iets aan de verbinding, dan krijgt de bout maar een klein deel erbij. De rest gaat van de klemkracht af. Blijft er klemkracht over, dan zitten de delen dicht. Bij een kracht die wisselt, bepaalt de slag in de bout hoe lang hij meegaat.',
        },
      ],
      situation: {
        scene: 'Bij een maker van trilzeven breken steeds bouten M16 in de bevestiging van de aandrijving. De onderhoudsmanager wil 12.9 bestellen in plaats van 10.9.',
        ask: 'Wat vraag je?',
        model: 'Waar breken ze: in de eerste draadgang? Dan is het vermoeiing, en een sterkere klasse helpt nauwelijks, want de draad verdraagt dan niet veel meer amplitude. Blijft de verbinding dicht onder de trilkracht, of gaat hij open? Welke voorspanning halen we echt, en hoe groot is de klemlengte? Een langere bout met hulzen of meer voorspanning met een betere methode verlaagt de amplitude. En verzinkte 12.9 kan bros worden. Laten we het volgens VDI 2230 narekenen.',
        rubric: [
          'Herkent vermoeiing en dat een sterkere klasse niet vanzelf helpt',
          'Vraagt naar restklemkracht en de echte voorspanning',
          'Noemt een ontwerpoplossing zoals een grotere klemlengte of een betere aandraaimethode',
        ],
      },
      sayIt: 'Leg een onderhoudsmanager in 60 seconden uit waarom een sterkere bout een vermoeiingsbreuk niet altijd oplost.',
      terms: [
        {
          term: 'Verspanningsdriehoek',
          def: 'Diagram van kracht tegen vervorming voor bout en geklemde delen; laat zien hoe een externe kracht zich verdeelt.',
        },
        {
          term: 'Krachtfactor',
          def: 'Φ: het deel van een externe kracht dat extra in de bout komt; boutstijfheid gedeeld door de som van beide stijfheden.',
        },
        {
          term: 'Restklemkracht',
          def: 'De klemkracht die tussen de delen overblijft onder de externe belasting; moet boven nul blijven.',
        },
        {
          term: 'Spanningsamplitude',
          def: 'De helft van het verschil tussen hoogste en laagste spanning bij een wisselende belasting; bepaalt de vermoeiing.',
        },
        {
          term: 'Klemlengte',
          def: 'De totale dikte die een bout samenklemt; hoe groter, hoe slanker en soepeler de bout.',
        },
      ],
    },
    {
      id: 'eng.joining.bonding',
      gist: 'Lijm is sterk op afschuiving en zwak op afpellen; kies de verbinding naar materialen, demontage en hoe je haar in productie controleert.',
      film: 'eng.joining.bonding',
      figure: 'eng.joining.rivet',
      title: 'Lijmen, klinken en clinchen',
      pre: [
        {
          q: 'Twee stalen platen kun je prima puntlassen. Bij een stalen en een aluminium plaat samen gaat het meestal mis. Waarom?',
          options: [
            'De zinklaag op het staal houdt de stroom tegen',
            'Aluminium is te zacht voor een laslens van staal',
            'Waar ze mengen, wordt de las bros als glas',
            'Aluminium geleidt slecht, dus het punt wordt niet warm',
          ],
          answer: 'Waar ze mengen, wordt de las bros als glas',
          why: 'Aluminium smelt rond 660 °C en staal pas rond 1.500 °C. Waar ze toch mengen, ontstaan kristallen van ijzer en aluminium, en die breken makkelijk. De stroom is het probleem niet: aluminium en zink geleiden juist goed.',
        },
      ],
      parts: [
        {
          id: 'glue',
          title: 'Constructielijm verdeelt de last',
          teach: [
            'Constructielijmen zijn dragende lijmen: epoxy’s, polyurethanen en acrylaten, families van kunststoflijm. Ze verbinden verschillende materialen, zoals aluminium aan staal, zonder warmte. Ze dichten ook af tegen water, dempen trillingen en verdelen de belasting over een vlak in plaats van een paar punten, wat helpt tegen vermoeiing: scheuren door belasting die miljoenen keren terugkomt.\n\nZe vragen schone, ontvette oppervlakken en tijd om uit te harden. In de carrosseriebouw hardt epoxy uit in de lakoven op zo’n 180 °C.',
          ],
          why: [
            'Een lijm hecht over het hele vlak, dus de kracht verdeelt zich over het oppervlak en niet op losse punten. Daardoor zijn er minder spanningspieken waar een vermoeiingsscheur kan beginnen.',
          ],
          simpler: [
            'Tegels op de vloer liggen met tegellijm over het hele vlak en dragen een zware kast, terwijl ze op losse punten zouden barsten. Een lijmnaad werkt zo: de last wordt over het hele vlak verdeeld, en dat spaart het materiaal bij trillen en slagen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'peel',
          title: 'Afschuiven is sterk, afpellen zwak',
          model: { id: 'eng.joining.bonding.peel', after: 0 },
          teach: [
            'Lijm is sterk op afschuiving en zwak op afpellen. Afschuiving: de delen schuiven langs elkaar en het hele lijmvlak draagt mee. Afpellen: één rand wordt opengetrokken, zoals je een sticker lostrekt, en de belasting zit op een dun lijntje.\n\nEn je kunt niet in een lijmnaad kijken. Daar gaat de discussie over: zit hij er, is hij uitgehard, hecht hij? Een goede vraag: hoe controleren we elke lijmnaad in productie?',
          ],
          why: [
            'Bij afschuiven werkt het hele lijmvlak tegelijk mee. Bij afpellen komt de hele kracht op een dun lijntje aan de rand, en daar bezwijkt de lijm als eerste.',
          ],
          simpler: [
            'Het foliedeksel van een yoghurtbeker zit rondom dicht, en schuiven doet niets. Til je een hoek op en trek je terug, dan komt het er makkelijk af, omdat alle kracht op een dun lijntje aan de rand zit. Lijm is zo: sterk bij schuiven, zwak bij afpellen.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'rivets',
          title: 'Klinknagels zonder gat',
          teach: [
            'Klinknagels. Blindklinknagels (popnagels) zet je vanaf één kant met een handtang. Zelfponsende klinknagels (SPR) worden door de bovenste plaat geperst en spreiden uit in de onderste, zonder voorgeboord gat: een standaardmethode voor aluminium carrosserieën.\n\nMassieve klinknagels zie je nog in de luchtvaart. De kwaliteit controleer je via de kophoogte, de kracht en slag (hoe ver het doorduwde) die het gereedschap vastlegde, en doorgezaagde proefverbindingen.',
          ],
          why: [
            'Een blindklinknagel spreidt aan de achterkant uit, dus je hoeft maar bij één kant te komen. Een zelfponsende nagel snijdt zelf door de bovenste plaat en haakt in de onderste, zonder boren of warmte.',
          ],
          simpler: [
            'Een splitpen duw je door een gat en dan buig je zijn poten uit elkaar, zodat hij blijft zitten. Een blindklinknagel doet dat aan de achterkant, en een zelfponsende nagel haakt zich zo in de onderste plaat zonder dat er een gat voor nodig is.',
          ],
          ask: ['r2'],
        },
        {
          id: 'clinch',
          title: 'Clinchen: een knoop in de plaat',
          teach: [
            'Clinchen: een stempel, een harde stalen pen, drukt de platen in een gevormde matrijs (een mal) eronder, tot een knoop die in elkaar haakt, zoals twee papieren bekertjes die je in elkaar drukt. Geen extra onderdeel, geen warmte, geen rook.\n\nGebruikt in ventilatiekanalen, huishoudelijke apparaten en autodeuren. Meestal zwakker dan een laspunt, maar goedkoop, snel en prima met gecoate of gelakte plaat.',
          ],
          why: [
            'De stempel perst beide platen in een matrijs, zodat het metaal zijdelings uitvloeit en een knoop vormt die in elkaar haakt. Er is geen extra onderdeel of warmte nodig, dus het is snel en goedkoop.',
          ],
          simpler: [
            'Een drukknoop klikt dicht doordat de stift in het gat haakt. Bij clinchen drukt een stempel de platen zo in elkaar dat ze in elkaar haken, zonder stift of klinknagel. Je ziet het aan de kleine ronde knoop aan de onderkant.',
          ],
          ask: ['r5'],
        },
        {
          id: 'choose',
          title: 'Hoe engineers kiezen',
          teach: [
            'Hoe engineers kiezen. Zelfde materiaal, staal, hoge sterkte, goedkoop: lassen. Gemengde materialen, stijfheid bij een crash, afdichting: lijm plus klinknagels, een hybride verbinding. Moet uit elkaar voor service: bouten.\n\nVragen die je stelt: moet het uit elkaar, welke materialen komen samen, is de belasting afpellen of afschuiving, en hoe controleren we de verbinding in productie?',
          ],
          why: [
            'Elke verbinding lost een ander probleem op: lassen voor sterkte, lijm voor afdichting en gemengde materialen, bouten voor demontage. Je kiest dus naar de eis die het zwaarst weegt, en combineert als er meer tegelijk gelden.',
          ],
          simpler: [
            'Een verhuisbedrijf bindt dozen dicht met touw, gebruikt schroeven voor een kast die weer uit elkaar moet en lijm voor een las die dicht moet blijven. Het kiest per klus wat het zwaarst weegt, net als een engineer bij een verbinding.',
          ],
          ask: ['r3'],
        },
        {
          id: 'tray',
          title: 'Een batterijbak voor een bus',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een batterijbak voor een elektrische bestelbus verbindt aluminium profielen (lange, door een matrijs geperste staven) met stalen dwarsliggers (de balken dwars door de bak). Lassen kan niet.\n\nHet ontwerp: 96 zelfponsende klinknagels om de 30 mm, plus een rups (een doorlopende streng) constructie-epoxy van 14 meter. De klinknagels houden de delen vast terwijl de lijm in de oven uithardt en vangen het afpellen aan de uiteinden van de rups op; de lijm draagt de afschuiving en houdt water buiten.\n\nIn productie checkt een camera elke rups op onderbrekingen, legt het klinkgereedschap kracht en slag van elke nagel vast, en wordt per ploeg één bak opengezaagd om kophoogte en lijmdekking te controleren.',
          },
          ask: ['r6', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Lijm is top op afschuiving, maar deze verbinding pelt open bij een crash, één rand trekt omhoog. Zet een klinknagel aan elk eind van de rups om het pellen te stoppen.”',
      recall: [
        {
          q: 'Een naamplaatje dat op een machinekap is gelijmd, komt steeds los: mensen pakken één uiteinde en trekken het van de kap. Een collega stelt een langer plaatje voor, even breed, voor meer lijmvlak. Wat verwacht je?',
          options: [
            'Veel sterker: door meer lijmvlak krijgt ieder stukje minder te dragen',
            'Amper sterker: de trek komt nog op een dun lijntje aan de rand terecht',
            'Veel sterker: het dunne lijntje aan de rand groeit met de lengte van het plaatje',
            'Amper sterker: lijm hecht maar weinig op metaal, hoe lang het plaatje ook is',
          ],
          answer: 'Amper sterker: de trek komt nog op een dun lijntje aan de rand terecht',
          why: 'Eén uiteinde lostrekken is afpellen: de belasting zit op een dun lijntje aan de rand die opengaat, dus extra lengte daarachter helpt nauwelijks. Een langer lijmvlak helpt vooral bij afschuiven, waar het hele vlak samen draagt.',
        },
        {
          q: 'Twee dunne metalen strips zijn met sterke lijm op elkaar geplakt. Je wilt ze met de hand weer los krijgen. Op welke manier heb je de meeste kans?',
          options: [
            'De strips langs elkaar schuiven',
            'De strips hard op elkaar drukken',
            'Eén strip aan het uiteinde omhoogbuigen',
            'De strips recht van elkaar trekken',
          ],
          answer: 'Eén strip aan het uiteinde omhoogbuigen',
          why: 'Buig je één rand omhoog, dan komt de kracht op een dun lijntje lijm, zoals bij plakband. Dat heet afpellen. Bij schuiven, drukken of recht trekken draagt het hele vlak mee, en dan houdt lijm veel meer. Een ontwerper zorgt dus dat niemand een rand kan opentrekken.',
        },
        {
          q: 'Autofabrieken verbinden aluminium platen vaak met zelfponsende klinknagels. Wat is het grootste voordeel boven puntlassen en gewone klinknagels?',
          hint: 'Vergelijk met puntlassen en met een gewone klinknagel. Wat doet elk van die twee met het aluminium?',
          options: [
            'Geen voorgeboord gat en geen warmte',
            'Klinknagels zijn aan de buitenkant onzichtbaar',
            'Ze zijn weer uit de plaat te halen',
            'Ze zijn te zetten met een gewone handtang',
          ],
          answer: 'Geen voorgeboord gat en geen warmte',
          why: 'Voor een gewone klinknagel boor je eerst een gat, en puntlassen van aluminium vraagt veel stroom en hitte. Een zelfponsende nagel drukt zichzelf in de platen. Dat gaat snel, en de hitte kan het aluminium niet verzwakken.',
        },
        {
          q: 'Je ontwerpt een machinekast en kunt de delen aan elkaar bouten, lassen of lijmen. In welk geval kies je voor bouten?',
          options: [
            'Als de verbinding vooral licht moet zijn',
            'Als de delen van hetzelfde soort staal zijn',
            'Als de verbinding ook moet afdichten',
            'Als de verbinding uit elkaar moet kunnen',
          ],
          answer: 'Als de verbinding uit elkaar moet kunnen',
          why: 'Een bout draai je los en later weer vast, bijvoorbeeld voor onderhoud. Een las of een lijmnaad moet je kapotmaken om erbij te komen. Moet de naad vooral licht zijn of afdichten, dan past lijm beter.',
        },
        {
          q: 'Een constructielijm verdeelt de belasting over een vlak in plaats van over losse punten. Wat is daarvan het gevolg voor vermoeiing?',
          options: [
            'Er zijn minder spanningspieken voor een scheur',
            'De lijm wordt door de belasting harder en brozer',
            'De belasting wordt groter omdat het vlak groter is',
            'Het vlak maakt de lijm gevoeliger voor trilling',
          ],
          answer: 'Er zijn minder spanningspieken voor een scheur',
          why: 'Een scheur begint op een plek met een piek in de spanning. Verdeelt de lijm de kracht over het vlak, dan zijn die pieken kleiner en duurt het veel langer voor er een scheur groeit.',
        },
        {
          q: 'Een fabriek maakt ventilatiekanalen van dunne, verzinkte plaat. Ze zet de delen vast door ze te clinchen: een stempel drukt de twee platen in een mal in elkaar. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Zo’n verbinding is sterker dan een laspunt',
            'Er zijn geen schroeven of klinknagels nodig',
            'Eerst boort iemand een gat door de platen',
            'De zinklaag verbrandt niet, want er komt geen hitte bij',
          ],
          answers: ['Er zijn geen schroeven of klinknagels nodig', 'De zinklaag verbrandt niet, want er komt geen hitte bij'],
          why: 'De platen haken in elkaar, zoals twee papieren bekertjes die je in elkaar drukt. Dat is goedkoop en snel. Meestal is het wel zwakker dan een laspunt. Voor een ventilatiekanaal is dat genoeg, voor een deel dat veel moet dragen vaak niet.',
        },
        {
          q: 'Twee beugels van hetzelfde hogesterktestaal moeten goedkoop worden verbonden en dragen een zware last. Ze hoeven nooit uit elkaar en hoeven niet af te dichten. Wat is de beste gebruikelijke keuze?',
          kind: 'best',
          options: [
            'Lassen: dat is sterk en kost weinig',
            'Lijm met klinknagels als hybride verbinding',
            'Bouten met een lage voorspanning in de verbinding',
            'De platen clinchen zonder las',
          ],
          answer: 'Lassen: dat is sterk en kost weinig',
          close: 'De platen clinchen zonder las',
          why: 'De verbinding wordt zwaar belast, en voor hetzelfde hogesterktestaal geeft lassen een sterke verbinding voor weinig geld. Clinchen kan nog minder kosten, maar draagt ook minder: dat wint bij dunne, gelakte plaat met een lage belasting. Lijm met nagels en bouten lossen problemen op die deze verbinding niet heeft.',
        },
      ],
      practice: [
        {
          q: 'Vier manieren om twee platen aan elkaar te zetten. Wat is er bijzonder aan elke manier?',
          kind: 'match',
          pairs: [
            ['Constructielijm', 'Houdt over het hele vlak en dicht ook af'],
            ['Zelfponsende klinknagel', 'Haakt in de onderste plaat zonder voorgeboord gat'],
            ['Clinchen', 'Een knoop die in elkaar haakt, zonder extra onderdeel'],
            ['Bouten', 'Kunnen voor service weer los'],
          ],
          why: 'Lijm werkt over het hele vlak, dus zij dicht ook af. De klinknagel en de clinch haken plaat in plaat, en de clinch doet dat zonder iets toe te voegen. Alleen een bout draai je weer los. Kies dus eerst wat de verbinding later moet kunnen.',
        },
      ],
      situation: {
        scene: 'Je bent bij een klant die machineframes maakt. Om gewicht te besparen wil het ontwerpteam een stalen beugel in aluminium uitvoeren en die “gewoon aan het stalen frame lassen, zoals altijd”.',
        ask: 'Wat vraag je?',
        model: 'Aluminium aan staal kun je niet op de normale manier lassen, dus welke verbindingsmethode plannen we: bouten, klinknagels, lijm of een combinatie? Moet de verbinding uit elkaar voor service, en krijgt hij afpel- of afschuifbelasting? En hoe controleren we de verbinding in productie? Die antwoorden kunnen de gewichtsbesparing en de kosten veranderen, dus beter dat we het nu weten.',
        rubric: [
          'Benoemt dat aluminium aan staal niet conventioneel te lassen is',
          'Vraagt naar service, soort belasting en inspectie',
          'Koppelt de keuze terug aan de businesscase',
        ],
      },
      sayIt: 'Leg een productmanager in 60 seconden uit wanneer engineers kiezen voor lijm, klinknagels of bouten in plaats van lassen.',
      terms: [
        {
          term: 'Constructielijm',
          def: 'Dragende lijm, sterk op afschuiving, zwak op afpellen.',
        },
        {
          term: 'Afschuiving',
          def: 'Belasting die twee gelijmde delen langs elkaar laat schuiven; het hele lijmvlak draagt mee.',
        },
        {
          term: 'Afpellen',
          def: 'Belasting die een verbinding vanaf één rand opentrekt, zodat een dun lijntje alles draagt.',
        },
        {
          term: 'Zelfponsende klinknagels',
          def: 'Klinknagels die door de bovenste plaat geperst worden en in de onderste uitspreiden, zonder gat.',
        },
        {
          term: 'Clinchen',
          def: 'Platen verbinden door ze in een matrijs te drukken tot een knoop die in elkaar haakt.',
        },
      ],
    },
    {
      id: 'eng.joining.adhesives',
      gist: 'Lijm hecht alleen op een schoon oppervlak, en bij een 2K-lijm moeten de delen binnen de open tijd op elkaar.',
      figure: 'eng.joining.rivet',
      title: 'Lijmen in productie: voorbehandelen, doseren, uitharden',
      pre: [
        {
          lintOk: 'Een slechte uitkomst wijten aan de test is een gewone reflex; het kale deel wijst op de hechting.',
          q: 'Een lijmverbinding breekt in de test. Op het ene deel zit alle lijm, het andere is kaal. Wat zegt dat?',
          options: [
            'De lijm was sterker dan het deel waarop hij zat',
            'De hechting faalde: vet of slechte voorbehandeling',
            'De testbelasting was lager dan de verbinding aankon',
            'De lijmlaag was dikker dan de datasheet toestaat',
          ],
          answer: 'De hechting faalde: vet of slechte voorbehandeling',
          why: 'Laat de lijm in zijn geheel los van één kant, dan zat het probleem in de hechting aan dat oppervlak, niet in de lijm zelf.',
        },
      ],
      parts: [
        {
          id: 'prep',
          title: 'Voorbehandelen: eerst schoon',
          teach: [
            'Lijm hecht alleen op een schoon oppervlak. Daarom begint lijmen met voorbehandeling: ontvetten met een reiniger, soms opruwen met schuurvlies of stralen, en bij kunststof of aluminium vaak een primer (een hechtlaag) of een plasmabehandeling.\n\nOlie van het persen of een vingerafdruk kan al genoeg zijn voor een slechte hechting. Vraag dus: wie raakt het lijmvlak aan tussen reinigen en lijmen, en hoe lang mag dat duren?',
          ],
          why: [
            'Een lijm hecht aan het oppervlak zelf, en een laagje olie of vuil zit ertussen als een glad papiertje. Daarom ontvet en ruw je op, en geeft een primer of plasma een oppervlak waar de lijm aan kan haken.',
          ],
          simpler: [
            'Behang blijft niet zitten op een vuile, vettige muur: je neemt de muur af voor je plakt en maakt hem soms een beetje ruw. Zo hecht lijm alleen aan een schoon oppervlak, en kan een vingerafdruk of een beetje olie al genoeg zijn om het te laten falen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'twok',
          title: 'Tweecomponentenlijm en de open tijd',
          teach: [
            'Tweecomponentenlijm (2K) bestaat uit hars en harder. Een statische menger, een buisje met schroefvormige elementen op de doseerkop (het mondstuk dat de lijm opbrengt), mengt ze vlak voor het opbrengen. Na het mengen loopt de klok: binnen de open tijd moeten de delen op elkaar, anders is de lijm al te dik om goed te hechten.\n\nStaat de lijn langer stil dan de open tijd, dan hardt de lijm in de menger uit. De doseerkop spuit dan eerst een stuk lijm weg (purge), of de menger gaat eruit.',
          ],
          why: [
            'Hars en harder reageren zodra ze gemengd zijn en de lijm wordt dikker tot hij uithardt. Wacht je langer dan de open tijd, dan hecht hij niet meer aan het tweede deel, en in de menger hardt hij vast.',
          ],
          simpler: [
            'Gips dat je met water hebt aangemaakt, kun je maar even verwerken voordat het hard wordt. Wacht je te lang, dan zit je emmer vol steen. Zo is een menger vol lijm na de open tijd niet meer te gebruiken en moet hij eerst worden doorgespoten of vervangen.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'bead',
          title: 'De rups doseren en bewaken',
          teach: [
            'Een robot legt de lijm als rups: een doorlopende streng met een vaste diameter. De hoeveelheid volgt uit diameter, lengte en dichtheid. Een camera naast de doseerkop checkt de rups op onderbrekingen en breedte, en per ploeg weegt iemand een proefrups.\n\nConstructieve eencomponentenlijm (1K) hardt meestal uit met warmte, in een oven of de lakoven. 2K-lijm hardt uit op kamertemperatuur, maar trager als het koud is: na een paar uur hanteerbaar, vaak pas na een dag op volle sterkte.',
          ],
          why: [
            'De hoeveelheid lijm volgt uit de doorsnede van de rups maal de lengte, en de doorsnede groeit snel met de diameter. Een camera ziet de vorm van de rups, maar niet wat erin zit, dus weeg je er ook een.',
          ],
          simpler: [
            'Een streep tandpasta op een tandenborstel is dikker of dunner, en de hoeveelheid pasta die je gebruikt hangt af van de dikte van de streep en hoe lang hij is. Een camera ziet of de streep doorloopt, maar alleen wegen zegt hoeveel erin zit.',
          ],
          ask: ['r6'],
        },
        {
          id: 'test',
          title: 'Controle achteraf en het breukvlak',
          teach: [
            'Controle achteraf: proefstukjes op afschuiving trekken volgens ISO 4587. Twee strips van 25 mm breed met 12,5 mm overlap worden uit elkaar getrokken tot ze breken; breukkracht gedeeld door het lijmvlak geeft de sterkte in MPa.\n\nKijk daarna naar het breukvlak. Cohesieve breuk, lijm op beide delen, betekent dat de lijm zelf brak: de hechting was goed. Adhesieve breuk (adhesive failure), één kale kant, betekent dat de hechting faalde: bijna altijd voorbehandeling of vervuiling.',
          ],
          why: [
            'Je trekt een proefstuk kapot en deelt de kracht door het lijmvlak, dus de sterkte is per mm². Daarna laat het breukvlak zien waar het brak: door de lijm zelf, of langs het oppervlak waar de hechting niet goed was.',
          ],
          simpler: [
            'Een koekje met jam breekt in de jam of de jam laat los van het koekje. Breekt hij in de jam, dan hield de jam goed vast aan het koekje. Laat de jam los, dan zat hij niet vast. Zo toont het breukvlak van een lijmnaad of de hechting of de lijm de zwakke plek was.',
          ],
          pictures: [
            {
              id: 'eng.joining.adhesives.fracture',
              alt: 'Tabel met twee breuktypen na een trekproef: cohesieve breuk met lijm op beide delen en adhesieve breuk met één kale kant.',
            },
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'door',
          title: 'Een deurrups die te licht is',
          example: {
            kind: 'worked',
            text: 'Een robot legt een rups constructie-epoxy van vier millimeter diameter en 3,2 meter per deur. Dat is zo’n 52 gram lijm per deur.\n\nDe ploegcontrole weegt een proefrups van dezelfde lengte: 44 gram. Dat is ongeveer vijftien procent te weinig. De oorzaak: het vat lijm stond in een koude hal, de lijm was stroperiger, en de pomp doseerde op een vaste druk.\n\nDe oplossing: het vat op temperatuur houden, en doseren op volume in plaats van op druk.',
          },
          ask: ['r0', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Kijk naar het breukvlak. Eén kant kaal? Dan is het de hechting, niet de lijm. Wie heeft dat vlak aangeraakt na het reinigen?”',
      recall: [
        {
          q: 'Een robot legt een ronde streep lijm (een rups) iets dikker dan voorgeschreven. Wat gebeurt er met de hoeveelheid lijm?',
          options: [
            'Die blijft gelijk, maar de streep wordt breder',
            'Die groeit evenveel procent als de dikte',
            'Die groeit in verhouding sterker dan de dikte',
            'Die daalt, want de streep wordt korter',
          ],
          answer: 'Die groeit in verhouding sterker dan de dikte',
          why: 'De doorsnede van een ronde rups groeit met het kwadraat van de diameter. Een iets dikkere rups bevat daarom veel meer lijm, en een iets dunnere veel minder.',
        },
        {
          q: 'Een lab trekt gelijmde strookjes kapot. Met lijm A hield een lijmvlak van 400 mm² het tot 4.000 newton. Met lijm B hield een vlak van 200 mm² het tot 3.000 newton. Welke lijm is sterker?',
          options: [
            'Lijm B, want die houdt meer per vierkante millimeter',
            'Lijm A, want die ging pas bij 4.000 newton kapot',
            'Lijm A, want een groter vlak maakt lijm sterker',
            'Dat weet je pas als je de dikte van de lijm kent',
          ],
          answer: 'Lijm B, want die houdt meer per vierkante millimeter',
          why: 'Lijm A houdt 10 newton per mm², lijm B 15. Een twee keer zo groot vlak houdt ongeveer twee keer zoveel, dus eerlijk vergelijken kan alleen per vierkante millimeter. De lijm zelf wordt door een groter vlak niet sterker, de verbinding wel. Dat is ook een manier om een zwakke verbinding te redden.',
        },
        {
          q: 'Een lijm bestaat uit twee delen die pas in de menger bij elkaar komen. Daarna blijft hij 20 minuten bruikbaar. De lijn heeft 40 minuten stilgestaan. Wat doe je voordat je weer begint?',
          options: [
            'Gewoon doorgaan, want de lijm in het vat is nog goed',
            'De robot sneller laten rijden om de tijd in te halen',
            'De menger leegspuiten of een nieuwe erop zetten',
            'De delen na het lijmen langer in de oven leggen',
          ],
          answer: 'De menger leegspuiten of een nieuwe erop zetten',
          why: 'In het vat zitten de twee delen nog apart, dus dat blijft goed. In de menger zijn ze al gemengd en worden ze hard. Die lijm lijkt soms nog zacht, maar hecht slecht. Spuit hem weg of zet een nieuwe menger op.',
        },
        {
          q: 'Twee gelijmde delen zijn kapotgetrokken. Op allebei de delen zit nog een laag lijm. Waar is het gebroken?',
          options: [
            'Midden in de lijm zelf',
            'Tussen de lijm en één deel',
            'In het metaal onder de lijm',
            'Op een plek zonder lijm',
          ],
          answer: 'Midden in de lijm zelf',
          why: 'De lijm hield aan beide kanten vast en scheurde zelf doormidden. Dat is goed nieuws: het oppervlak was schoon genoeg. Dit heet een cohesieve breuk. Is één kant kaal, dan liet de lijm daar los: een adhesieve breuk.',
        },
        {
          q: 'Je gaat delen lijmen die net uit de pers komen. Hoe maak je het lijmvlak goed klaar? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het lijmvlak met de vingers gladstrijken',
            'Ontvetten met een reiniger',
            'De olie van het persen laten zitten',
            'Een primer of plasma op kunststof of aluminium',
          ],
          answers: ['Ontvetten met een reiniger', 'Een primer of plasma op kunststof of aluminium'],
          why: 'Lijm plakt aan wat bovenop ligt. Ligt daar olie of vet van je vingers, dan laat de lijm samen met dat vet los. Kunststof en aluminium hechten uit zichzelf slecht, dus daar helpt een primer (een hechtlaagje) of plasma.',
        },
        {
          q: 'Sterke lijm voor constructies is er in twee soorten. 1K zit kant-en-klaar in één verpakking. 2K zit in twee aparte verpakkingen: hars en harder. Wanneer wordt elke soort hard?',
          options: [
            '1K na het toevoegen van een harder, 2K vanzelf',
            '1K in de warmte van een oven, 2K zodra het gemengd is',
            '1K als de verpakking opengaat, 2K onder uv-licht',
            '1K vanzelf op kamertemperatuur, 2K pas in een oven',
          ],
          answer: '1K in de warmte van een oven, 2K zodra het gemengd is',
          why: '1K moet op de plank zacht blijven en heeft dus een seintje nodig: warmte, bijvoorbeeld in de verfoven. Bij 2K is dat seintje het mengen zelf, dus daar telt de klok meteen. Kies 1K als er toch al een oven staat.',
        },
        {
          q: 'Een camera controleert elke streep lijm die de robot legt. Toch weeg je ook elke ploeg een proefstreep. Waarom?',
          options: [
            'De norm schrijft een weegschaal naast de camera voor',
            'De camera kan geen lijm zien omdat die doorzichtig is',
            'Wegen is goedkoper dan een camera onderhouden',
            'De camera ziet de vorm, maar niet hoeveel lijm erin zit',
          ],
          answer: 'De camera ziet de vorm, maar niet hoeveel lijm erin zit',
          why: 'Een camera meet de vorm van de rups aan de buitenkant. Een rups die dunner of luchtiger is dan voorgeschreven kan er normaal uitzien, en alleen het gewicht laat zien hoeveel erin zit.',
        },
      ],
      practice: [
        {
          q: 'Deze woorden hoor je bij het lijmen in de productie. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Cohesieve breuk', 'Lijm op beide delen: de hechting was goed'],
            ['Adhesieve breuk', 'Een kale kant: voorbehandeling of vuil'],
            ['Open tijd', 'De tijd waarin de delen op elkaar moeten'],
            ['Purge', 'Eerst een stuk lijm wegspuiten voor het doseren'],
          ],
          why: 'Na een test vertelt het breukvlak waar je moet zoeken. Is één kant kaal, dan hield de lijm daar niet, vaak door vet. Zit er aan beide kanten lijm, dan was het oppervlak goed. Tijdens het werk loopt de klok, en oude lijm spuit je weg.',
        },
      ],
      situation: {
        scene: 'Bij een maker van koelcellen laten lijmnaden in panelen los bij klanten. De kwaliteitsmanager wil een sterkere lijm kopen.',
        ask: 'Wat vraag je eerst?',
        model: 'Hoe zien de breukvlakken eruit: lijm op beide kanten of één kale kant? Is het adhesief, dan ligt het aan voorbehandeling of vervuiling, en helpt een sterkere lijm niets. Wie raakt de panelen aan tussen reinigen en lijmen, en hoe lang liggen ze? En klopt de hoeveelheid: wordt de rups gecontroleerd op onderbrekingen en gewicht? Pas als de breuk cohesief is, is de lijm zelf te zwak.',
        rubric: [
          'Vraagt naar het breukbeeld: cohesief of adhesief',
          'Zoekt de oorzaak eerst in voorbehandeling en vervuiling',
          'Vraagt naar de controle van de rups',
        ],
      },
      sayIt: 'Leg een kwaliteitsmanager in 60 seconden uit wat het breukvlak van een lijmverbinding je vertelt.',
      terms: [
        {
          term: 'Voorbehandeling',
          def: 'Het lijmvlak klaarmaken: ontvetten, opruwen, primer of plasma, zodat de lijm hecht.',
        },
        {
          term: 'Statische menger',
          def: 'Buisje met schroefvormige elementen dat hars en harder van een 2K-lijm vlak voor het opbrengen mengt.',
        },
        {
          term: 'Open tijd',
          def: 'De tijd na het mengen of opbrengen waarin de delen nog op elkaar moeten om goed te hechten.',
        },
        {
          term: 'Rups',
          def: 'Doorlopende streng lijm met een vaste diameter, door een robot of doseerkop gelegd. Bij lassen: de lijn lasmetaal.',
        },
        {
          term: 'Cohesieve breuk',
          def: 'Breuk door de lijm zelf, met lijm op beide delen: teken dat de hechting goed was.',
        },
      ],
    },
    {
      id: 'eng.joining.rivets',
      gist: 'Bewaak zelfponsende klinknagels en clinchpunten in serie met de kracht-wegcurve, clinchen ook met de bodemdikte; grijp in op een trend voordat de grens raakt.',
      film: 'eng.joining.rivets',
      figure: 'eng.joining.rivet',
      title: 'Klinken en clinchen in serie: procesbewaking',
      pre: [
        {
          q: 'Een machine perst klinknagels door twee platen zonder eerst een gat te boren. Je wilt van elke nagel weten of hij goed zit, zonder iets door te zagen. Waar kijk je naar?',
          options: [
            'Naar de kleur van de kop van de nagel',
            'Naar hoeveel nagels de machine vandaag heeft gezet',
            'Naar hoe lang de machine over de nagel deed',
            'Naar de kracht die de machine bij het persen meet',
          ],
          answer: 'Naar de kracht die de machine bij het persen meet',
          why: 'De machine meet tijdens het persen hoeveel kracht er nodig is bij elke stap. Een goede nagel geeft steeds hetzelfde verloop. Wijkt één nagel af, dan is de plaat te dik, de nagel fout of het gereedschap versleten.',
        },
      ],
      parts: [
        {
          id: 'blind',
          title: 'Blindklinknagels',
          teach: [
            'Een blindklinknagel is een holle nagel met een doorn (mandrel) erin. Je steekt hem door een voorgeboord gat en trekt de doorn terug: de achterkant stuikt op tot een kraag, en bij een vaste kracht breekt de doorn af. Ideaal als je maar bij één kant kunt, zoals bij kokerprofielen.\n\nDe kwaliteit hangt af van het gat, de maat en de braam (de scherpe boorrand), en van de klemdikte, de totale dikte van de platen: die moet binnen het bereik van de nagel vallen, anders zit hij los.',
          ],
          why: [
            'De doorn trekt de achterkant van de holle nagel tot een kraag en breekt bij een vaste kracht af. Past de plaatdikte niet in het bereik van de nagel, dan vormt de kraag niet goed en zit hij los.',
          ],
          simpler: [
            'Duw een leeg ballonnetje in een fles en blaas het op: het zwelt binnenin op en kan niet terug door de hals,. Een blindklinknagel laat zijn achterkant zwellen als je de doorn terugtrekt, zodat je alleen aan de voorkant hoeft te komen. Past de nagel niet bij de dikte, dan zit hij los.',
          ],
          ask: ['r2'],
        },
        {
          id: 'section',
          title: 'De macroslijp: drie maten',
          teach: [
            'Een zelfponsende klinknagel snijdt door de bovenste plaat en spreidt uit in de onderste, zonder die te doorboren. In een doorgezaagde en geëtste verbinding, een macroslijp (cross-section), beoordeel je drie maten. De kophoogte: hoe ver de kop boven of onder het plaatoppervlak ligt. De insluiting: hoe ver de uitgespreide poot in de onderste plaat haakt. En de restdikte van de onderste plaat onder de nagel.\n\nDe insluiting bepaalt vooral de sterkte; kophoogte en restdikte vooral de corrosie.',
          ],
          why: [
            'De uitgespreide poot haakt in de onderste plaat en houdt de platen vast, dus de insluiting bepaalt de sterkte. De kophoogte en de restdikte bepalen vooral of er water bij kan, dus de corrosie.',
          ],
          simpler: [
            'Haak je vingers in die van een vriend en trek: hoe verder ze overlappen, hoe moeilijker je ze uit elkaar trekt. De insluiting van een nagel werkt zo op de onderste plaat. De hoogte van de kop en de dikte eronder vertellen vooral of er water bij kan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'curve',
          title: 'De kracht-wegcurve bewaakt elke nagel',
          teach: [
            'Zagen kan maar een paar keer per ploeg. Daarom legt het gereedschap bij elke nagel de kracht-wegcurve vast: de perskracht tegen de afgelegde weg van de stempel. Een goede verbinding heeft een vaste vorm: snijden, uitspreiden in de matrijs (die), het gevormde aambeeld eronder, en een steile stijging aan het eind.\n\nDe besturing legt elke curve over een venster: een band rond de goede curves uit de validatie. Valt een curve erbuiten, dan stopt de cel of gaat het deel naar een herstelplek.',
          ],
          why: [
            'Elke fase van het zetten, snijden, uitspreiden en aandrukken, geeft een eigen stuk in de curve. Een fout in de plaat, de matrijs of de dikte vervormt dat stuk, dus een curve buiten het venster wijst op een slechte nagel.',
          ],
          simpler: [
            'Een hartmonitor in het ziekenhuis laat een vast patroon zien als het hart gezond klopt. Wijkt het patroon af, dan grijpt een verpleegkundige in. Zo legt de curve elke nagel over een venster, en gaat het deel naar herstel als de curve eruit valt.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'trend',
          title: 'Clinchen en de bodemdikte',
          teach: [
            'Clinchen bewaak je net zo. Daarnaast meet je de bodemdikte: hoe dun de knoop onderin is geperst, de standaardcontrole van een clinchpunt zonder het te breken.\n\nKruipt het gemiddelde langzaam weg, dan is dat meestal slijtage van stempel of matrijs, of een nieuwe partij plaat met een andere dikte of hardheid. Behandel die trend zoals een regelkaart in SPC: grijp in voordat hij de grens raakt, niet erna.',
          ],
          why: [
            'Stempel en matrijs slijten langzaam, dus de knoop wordt bij elk punt een beetje minder diep geperst. Het gemiddelde van de bodemdikte kruipt dan weg, en dat zie je voordat een punt buiten de grens valt.',
          ],
          simpler: [
            'Een schoenzool slijt langzaam: je merkt het aan de dikte en je vervangt hem voordat er een gat in komt. Zo meet je de bodemdikte van een clinchpunt, en je grijpt in op het langzame wegkruipen voordat de grens wordt geraakt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'tailgate',
          title: 'Een achterklep met stijgende kracht',
          film: true,
          example: {
            kind: 'faded',
            text: 'Een cel zet zelfponsende klinknagels in een aluminium achterklep. Het venster voor de eindkracht is 36 tot 44 kN, bepaald in de validatie. Sinds de laatste matrijswissel stijgt het gemiddelde met zo’n 0,4 kN per 1.000 nagels; nu staat het op 42,8 kN. De cel zet 3.000 nagels per ploeg.',
            ask: 'Na hoeveel nagels raakt het gemiddelde de bovengrens, en wat doe je nu al?',
            reveal: '(44 − 42,8) / 0,4 = 3, dus 3 × 1.000 = 3.000 nagels: binnen één ploeg. De losse curves spreiden rond het gemiddelde, dus de eerste afkeur komt nog eerder. Wat je nu doet: matrijs en stempel inspecteren, de plaatpartij en dikte checken, een macroslijp maken om kophoogte en insluiting te zien, en vastleggen na hoeveel nagels de matrijs gewisseld wordt.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “De curves kruipen naar de bovenkant van het venster. Voordat de cel gaat stoppen: maak een macroslijp en kijk naar die matrijs.”',
      recall: [
        {
          q: 'Bij clinchen (platen in elkaar persen) meet je hoe dik de bodem van elke verbinding is. Die maat verschuift langzaam, maar zit nog binnen de grens. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'Versleten stempel of matrijs, of andere plaat',
            'Slijtage van de klinknagel zelf',
            'De klemdikte van de blindklinknagels past niet goed',
            'Een verkeerde kleur van de coating op de plaat',
          ],
          answer: 'Versleten stempel of matrijs, of andere plaat',
          why: 'Een langzame trend wijst op iets dat langzaam verandert: slijtage van stempel of matrijs, of plaat met een andere dikte of hardheid. Een plotselinge sprong wijst eerder op een enkele fout.',
        },
        {
          q: 'Een zelfponsende klinknagel drukt zichzelf zonder voorgeboord gat in de platen. Je zaagt er een door om hem te keuren. Welke maat bepaalt vooral de sterkte?',
          options: [
            'Hoe ver de kop boven de bovenste plaat uitsteekt',
            'De dikte van de nagelkop',
            'Hoe ver de voet in de onderplaat haakt',
            'De lengte van de nagel voor het zetten',
          ],
          answer: 'Hoe ver de voet in de onderplaat haakt',
          why: 'De voet spreidt zich in de onderste plaat uit als een haak. Hoe verder die haak naar buiten steekt, hoe moeilijker je de platen uit elkaar trekt. Hoe de kop erbij zit, telt vooral voor roest en een vlak oppervlak.',
        },
        {
          q: 'Een blindklinknagel, die je vanaf één kant zet, zit na het zetten los. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'De pen in het midden is bij het zetten te ver teruggetrokken',
            'De nagel is vanaf de verkeerde kant gezet',
            'De nagel is te sterk voor de plaatdikte',
            'De nagel past niet bij de dikte, of het gat is te ruim',
          ],
          answer: 'De nagel past niet bij de dikte, of het gat is te ruim',
          why: 'Een blindklinknagel past bij een bepaalde dikte van de platen samen. Zijn ze dunner of dikker, of is het gat te ruim, dan vouwt de achterkant zich niet strak tegen de plaat. De nagel klemt dan niet.',
        },
        {
          q: 'Bij elke klinknagel meet het gereedschap hoe de kracht verloopt tijdens het persen. Eén meting valt buiten de toegestane grenzen. Wat hoort de besturing te doen?',
          options: [
            'De meting bewaren en het deel gewoon laten doorgaan',
            'Het deel tegenhouden: stoppen of naar herstel',
            'Automatisch de perskracht van de cel verhogen',
            'De volgende nagel in het deel overslaan',
          ],
          answer: 'Het deel tegenhouden: stoppen of naar herstel',
          why: 'De meting zegt dat het persen anders ging dan bij goede nagels in de proeven. Misschien haakt de nagel niet goed, en dat zie je van buiten niet. Daarom gaat het deel pas verder als iemand ernaar gekeken heeft.',
        },
        {
          q: 'Je wilt in de productie bewaken of zelfponsende klinknagels goed worden gezet. Wat hoort daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De kophoogte van de nagels met het oog schatten',
            'Per nagel vastleggen hoe de kracht verloopt bij het persen',
            'Eén nagel per ploeg doorzagen en verder niets',
            'Elke meting vergelijken met grenzen uit proeven vooraf',
          ],
          answers: [
            'Per nagel vastleggen hoe de kracht verloopt bij het persen',
            'Elke meting vergelijken met grenzen uit proeven vooraf',
          ],
          why: 'Het gereedschap legt per nagel de curve vast en de besturing toetst die aan een venster uit de validatie. Doorzagen kan maar een paar keer per ploeg en schatten op het oog bewijst niets. Alles doorzagen is als elke taart aansnijden om te zien of hij gaar is: je weet het zeker en je hebt niets meer te serveren.',
        },
        {
          q: 'Je zaagt een zelfponsende klinknagel door. De voet haakt goed in de onderplaat, maar de kop steekt ver uit en onder de nagel zit nog maar weinig plaat. Waar maak je je het meest zorgen over?',
          options: [
            'Dat er water bij kan en het gaat roesten, niet de sterkte',
            'Dat hij niet sterk is, want een uitstekende kop haakt niet vast',
            'Of de nagel de goede kleur heeft',
            'De cyclustijd van het gereedschap',
          ],
          answer: 'Dat er water bij kan en het gaat roesten, niet de sterkte',
          why: 'De insluiting bepaalt de sterkte, en die is hier goed. Een hoge kop en weinig restdikte bepalen vooral of er water bij kan, dus het risico is corrosie.',
        },
      ],
      practice: [
        {
          q: 'Je zaagt een klinknagel door om te zien of hij twee platen goed vasthoudt. Ook bekijk je een clinch: een knoop die zonder nagel in de platen is geperst. Wat vertelt elke maat?',
          kind: 'match',
          pairs: [
            ['Kophoogte', 'Of de kop netjes gelijk ligt met de plaat'],
            ['Insluiting', 'Hoe stevig de nagel in de onderste plaat haakt'],
            ['Restdikte', 'Hoeveel plaat er onder de nagel nog over is'],
            ['Bodemdikte', 'Hoe plat de knoop zonder nagel is geperst'],
          ],
          why: 'De insluiting zegt of de nagel vasthoudt. Kophoogte en restdikte zeggen vooral of er water bij kan. Bij een clinch meet je alleen hoe plat de knoop is geperst: te dik haakt niet goed, te dun kan scheuren.',
        },
      ],
      situation: {
        scene: 'Een toeleverancier van de auto-industrie zet zelfponsende klinknagels in batterijbakken. De procesengineer wil het venster verbreden, omdat de cel te vaak stopt.',
        ask: 'Wat vraag je?',
        model: 'Waarom vallen de curves erbuiten: één oorzaak, zoals een versleten matrijs of een nieuwe plaatpartij, of willekeurig? Zijn de stops echte foute verbindingen? Laten we een paar afgekeurde verbindingen doorzagen en kophoogte en insluiting meten. Zijn die goed, dan kan het venster misschien breder, maar alleen opnieuw gevalideerd met macroslijpen en afgestemd met de klant. Verbreden zonder bewijs verstopt het probleem.',
        rubric: [
          'Zoekt eerst de oorzaak van de stops',
          'Stelt macroslijpen voor om een wijziging te onderbouwen',
          'Noemt hervalidatie en afstemming met de klant',
        ],
      },
      sayIt: 'Leg een productieleider in 60 seconden uit wat een kracht-wegcurve bij klinken laat zien.',
      terms: [
        {
          term: 'Blindklinknagel',
          def: 'Holle nagel met een doorn die je vanaf één kant zet; de doorn breekt af bij een vaste kracht.',
        },
        {
          term: 'Kophoogte',
          def: 'Hoe ver de kop van een klinknagel boven of onder het plaatoppervlak ligt.',
        },
        {
          term: 'Insluiting',
          def: 'Hoe ver de uitgespreide poot van een zelfponsende klinknagel in de onderste plaat haakt; bepaalt vooral de sterkte.',
        },
        {
          term: 'Kracht-wegcurve',
          def: 'Perskracht tegen de weg van de stempel, bij elke nagel of elk clinchpunt vastgelegd en vergeleken met een venster.',
        },
        {
          term: 'Bodemdikte',
          def: 'De dikte van de clinchknoop onderin; de standaardcontrole van een clinchpunt zonder het te breken.',
        },
      ],
    },
    {
      id: 'eng.joining.choosejoint',
      gist: 'Twee verschillende metalen in een natte omgeving geven galvanische corrosie; kies de verbinding ook op demontage en kosten per jaar.',
      figure: 'eng.joining.rivet',
      title: 'Een verbindingsmethode kiezen: materialen, corrosie, demontage en kosten',
      pre: [
        {
          lintOk: 'Twee metalen in hetzelfde water: denken dat ze gelijk opgaan is het misverstand dat deze vraag test.',
          q: 'Twee metalen die elkaar in water raken, werken als een batterij. Een aluminium plaat zit met stalen bouten vast en wordt vaak nat. Aluminium is minder edel dan staal. Wat gebeurt er?',
          options: ['Het staal wordt sneller aangetast', 'Het aluminium wordt sneller aangetast', 'Allebei worden ze even snel aangetast', 'Ze worden langzamer aangetast dan los'],
          answer: 'Het aluminium wordt sneller aangetast',
          why: 'Het minst edele metaal lost langzaam op. Het aluminium geeft deeltjes af en beschermt zo het staal. Dat heet galvanische corrosie. Voorkom het door de metalen te scheiden met lijm of een laagje, of door de verbinding droog te houden.',
        },
      ],
      parts: [
        {
          id: 'multi',
          title: 'Als lassen afvalt',
          teach: [
            'Bij een multimateriaalontwerp, staal, aluminium, kunststof en koolstofvezel door elkaar, valt lassen vaak af. Dan blijven lijmen, klinken, clinchen, schroeven en bouten over, of combinaties daarvan.\n\nDe eerste vraag is altijd: welke materialen raken elkaar, en komt er vocht bij? Twee metalen die elkaar raken in een natte omgeving vormen een batterij. Het minst edele metaal, dat het makkelijkst corrodeert, lost op: galvanische corrosie.',
          ],
          why: [
            'Lassen smelt metaal tegen metaal, en dat lukt alleen bij verwante materialen. Staal, aluminium, kunststof en koolstofvezel smelten bij heel verschillende temperaturen of niet, dus verbind je ze zonder smelten.',
          ],
          simpler: [
            'Een houten klomp en een glazen vaas kun je niet aan elkaar smelten, maar wel lijmen of vastschroeven. Zo gaat het met staal naast koolstofvezel of kunststof: lassen lukt niet, dus kies je lijm, nagels of bouten, of een combinatie.',
          ],
          ask: ['r6'],
        },
        {
          id: 'galvanic',
          model: { id: 'eng.joining.choosejoint.galvanic', after: 0 },
          title: 'Galvanische corrosie',
          teach: [
            'De spanningsreeks rangschikt metalen van onedel naar edel. Aluminium staat onder staal, en staal onder roestvast staal en koolstofvezel. Hoe verder uit elkaar, hoe sterker de aantasting.\n\nOok de oppervlakken tellen: een kleine anode (het metaal dat oplost) tegen een grote kathode (het edelere metaal) is het slechtst. Een stalen nagel in een grote aluminium plaat valt mee; een aluminium nagel in een grote stalen plaat niet. Remedies: een isolerende lijmlaag ertussen, gecoate klinknagels, afdichten, en het ontwerp droog houden.',
          ],
          why: [
            'Twee verschillende metalen met vocht ertussen vormen een batterij: het onedelste lost op. Staat dat metaal klein tegen een groot edeler vlak, dan loopt alle stroom over weinig oppervlak en gaat het snel.',
          ],
          simpler: [
            'Een spijker en een koperen munt in een citroen maken samen een kleine batterij, en de spijker lost langzaam op. Zo gedraagt aluminium zich naast staal in een natte omgeving, en het gaat het snelst als het aluminium maar een klein stukje is.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'end',
          title: 'Demontage en recycling',
          teach: [
            'Demontage telt steeds zwaarder. De Europese richtlijn voor afgedankte auto’s (2000/53/EG) eist dat 95% van het gewicht hergebruikt of nuttig toegepast wordt, en 85% hergebruikt of gerecycled. Verlijmd aluminium en staal zijn lastig te scheiden en vervuilen elkaars schroot.\n\nEn voor service: wat moet een monteur los kunnen halen? Een vloeiboorschroef, een schroef die vanaf één kant zijn eigen gat en draad vormt, kan eruit. Een lijmnaad niet.',
          ],
          why: [
            'Verlijmde delen laten niet los, dus bij recycling moeten ze samen in de shredder en vervuilen metalen elkaars schroot. Een schroef die je terugdraait, laat de delen heel en zuiver scheiden.',
          ],
          simpler: [
            'Een kauwgompje onder een tafel laat zich niet meer schoon van het hout halen, terwijl je een gewone schroef met een schroevendraaier weghaalt. Zo moeten verlijmde delen aan het eind van de levensduur samen worden vermalen, en dat vervuilt het schroot.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'cost',
          title: 'Kosten per jaar',
          teach: [
            'Kosten: weeg per verbinding de investering, de cyclustijd, de verbruiksdelen en de controle. Een laspunt heeft geen verbruiksdeel; een klinknagel of schroef wel, en bij honderden per product en tienduizenden producten per jaar tikt dat aan.\n\nLijm geeft stijfheid en afdichting, maar vraagt een oven of wachttijd, ruimte en een rupscontrole. Een manager vraagt: welke materialen raken elkaar, wat moet los, wat kost het per jaar, en hoe controleren we het in serie?',
          ],
          why: [
            'Een klein bedrag per stuk wordt een groot bedrag als het in elk product zit en je veel producten per jaar maakt. Verbruiksdelen, cyclustijd en controle tellen dus mee naast de aanschaf.',
          ],
          simpler: [
            'Een kleine toeslag per bioscoopkaartje lijkt niets, maar bij een bioscoop met veel bezoekers loopt het in een jaar flink op. Zo telt het prijsje van een klinknagel mee, omdat er zoveel van worden gebruikt.',
          ],
          pictures: [
            {
              id: 'eng.joining.choosejoint.questions',
              alt: 'De vier vragen van een manager in een rij: welke materialen raken elkaar, wat moet los, wat kost het per jaar en hoe controleren we het in serie.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'floor',
          title: 'Een vloer van aluminium op staal',
          example: {
            kind: 'faded',
            text: 'Een maker van elektrische bestelbussen kiest de verbinding voor een nieuwe vloer van aluminium op staal. Neem aan: 400 verbindingspunten per vloer, 60.000 vloeren per jaar en deze prijzen. Optie A: zelfponsende klinknagels van € 0,06 per stuk. Optie B: vloeiboorschroeven van € 0,15 per stuk, te zetten vanaf één kant en los te halen voor reparatie. Dat is € 1,44 miljoen per jaar voor A en € 3,6 miljoen per jaar voor B, beide met een lijmlaag ertussen tegen corrosie.',
            ask: 'Is het verschil van zo’n € 2,2 miljoen per jaar het waard, en wat weeg je naast dat verschil?',
            reveal: 'A kost aan verbruiksdelen zo’n € 1,4 miljoen per jaar, B zo’n € 3,6 miljoen: een verschil van ruim € 2 miljoen per jaar. Daartegenover: B kan vanaf één kant, wat de opspanning eenvoudiger kan maken, en een schade is te repareren. Vraag ook naar cyclustijd per punt, investering en controle. Een gangbare keuze: A als basis, B alleen waar toegang of reparatie het echt vraagt.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Staal op aluminium zonder lijmlaag ertussen? Dan zit er na een paar winters corrosie in de vloer. En zet schroeven alleen waar je er maar van één kant bij kunt.”',
      recall: [
        {
          q: 'Een ontwerper kiest klinknagels van een paar cent. In één product gaan er honderden, en per jaar maak je tienduizenden producten. De robot is er al en de nagels worden met een steekproef gecontroleerd. Welke kosten onderschat hij het snelst?',
          options: [
            'De nagels zelf, over een heel jaar geteld',
            'De robot, verdeeld over de nagels',
            'De controle, omgerekend per nagel',
            'De ruimte die de voorraad nagels inneemt',
          ],
          answer: 'De nagels zelf, over een heel jaar geteld',
          why: 'Een paar cent, keer honderden nagels, keer tienduizenden producten wordt een groot bedrag, en dat komt elk jaar terug. Een laspunt heeft zo’n verbruiksdeel niet. De robot telt pas zwaar mee als je hem nog moet kopen; die is er hier al.',
        },
        {
          q: 'Raken aluminium en staal elkaar in water, dan lost het aluminium op. Hoe meer staal er tegenover staat, hoe sneller dat gaat. Welke verbinding op een natte plek buiten is het slechtst?',
          options: [
            'Een kleine stalen nagel in een grote aluminium plaat',
            'Twee aluminium platen die aan elkaar gelijmd zijn',
            'Twee stalen platen met een stalen bout erdoor',
            'Een kleine aluminium nagel in een grote stalen plaat',
          ],
          answer: 'Een kleine aluminium nagel in een grote stalen plaat',
          why: 'Al het staal trekt hier aan één klein stukje aluminium. De nagel is dus snel weg en de platen laten los. Andersom verdeelt de aantasting zich over een grote plaat en gaat het veel langzamer, al is ook dat niet ideaal.',
        },
        {
          q: 'Een autofabrikant lijmt aluminium delen op staal. Over vijftien jaar gaan die auto’s naar de sloop. Welk probleem krijgt de sloper met die delen?',
          options: [
            'Aluminium kan maar één keer worden gerecycled',
            'De twee metalen zijn lastig te scheiden',
            'De lijm wordt met de jaren giftig',
            'De lijm is dan vergaan en de delen vallen los',
          ],
          answer: 'De twee metalen zijn lastig te scheiden',
          why: 'Een smelterij wil aluminium bij aluminium en staal bij staal. Zitten ze aan elkaar gelijmd, dan komt het een bij het ander in de oven en wordt het metaal minder waard. De lijm is gemaakt om de hele levensduur te houden, dus losmaken kost veel tijd.',
        },
        {
          q: 'Een fabrikant wil dat een monteur de vloer van een busje later kan vervangen. De ontwerper stelt vier manieren voor om de vloer vast te zetten. Welke past niet bij die wens?',
          options: ['Bouten met moeren, dwars door de vloer', 'Schroeven die van één kant in de plaat gaan', 'Bouten in vaste schroefdraadbusjes', 'Een naad van sterke lijm over de hele rand'],
          answer: 'Een naad van sterke lijm over de hele rand',
          why: 'Een schroef of bout kun je terugdraaien en laat de delen heel. Een gelijmde naad is één vast geheel over het hele vlak en gaat niet los zonder schade.',
        },
        {
          q: 'Zit aluminium tegen staal en komt er water bij, dan wordt het aluminium snel aangevreten (galvanische corrosie). Wat helpt daartegen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De metalen zonder laag direct tegen elkaar drukken',
            'Een isolerende lijmlaag ertussen leggen',
            'Een aluminium nagel in een grote stalen plaat gebruiken',
            'Het ontwerp droog houden en afdichten',
          ],
          answers: ['Een isolerende lijmlaag ertussen leggen', 'Het ontwerp droog houden en afdichten'],
          why: 'Er zijn twee dingen nodig: contact tussen de metalen en vocht. Haal je er één weg, dan stopt het. Een kleine aluminium nagel in een grote stalen plaat is juist het slechtste geval: alle aantasting komt dan op dat kleine stukje terecht.',
        },
        {
          q: 'Een ontwerper voegt constructielijm toe aan een verbinding met klinknagels, voor meer stijfheid en een betere afdichting. Wat komt er in de fabriek bij, naast de lijm zelf?',
          options: [
            'Voorwarmen, spanningsarm gloeien en een controle van de naad',
            'Uitharden, extra vloerruimte en een controle van de rups',
            'Voorboren, ontbramen en een controle van de gaten',
            'Beschermgas, afzuiging en een controle van de punten',
          ],
          answer: 'Uitharden, extra vloerruimte en een controle van de rups',
          why: 'Lijm is pas sterk als hij is uitgehard. Dat vraagt een oven of wachttijd, en ruimte om de producten zo lang neer te zetten. Ook controleer je of de rups, de streep lijm, goed ligt. Voorboren hoort bij sommige nagels en schroeven, voorwarmen en beschermgas horen bij lassen.',
        },
        {
          q: 'In een autodeur komen staal, aluminium en kunststof tegen elkaar. Elders in dezelfde deur zitten puntlassen van staal op staal, en die houden het goed. Waarom laat de ontwerper de drie materialen niet aan elkaar lassen?',
          options: [
            'De warmte van het lassen trekt de deur krom',
            'De lassen scheuren door het dichtslaan',
            'De materialen smelten te verschillend',
            'De grote serie maakt het lassen te duur',
          ],
          answer: 'De materialen smelten te verschillend',
          why: 'Kunststof is al gesmolten ver voordat metaal warm genoeg is, en staal met aluminium geeft brosse verbindingen. Kromtrekken, dichtslaan of kosten kunnen elders een reden zijn, maar in deze deur houden de lassen van staal op staal het goed. Daar ligt het dus niet aan.',
        },
      ],
      practice: [
        {
          q: 'Je kiest voor vier producten hoe de delen aan elkaar komen. Elk product stelt een andere eis. Welke methode past bij welke eis?',
          kind: 'match',
          pairs: [
            ['Moet uit elkaar voor service', 'Bouten of vloeiboorschroeven'],
            ['Gemengde materialen met afdichting', 'Lijm plus klinknagels'],
            ['Zelfde staal, hoge sterkte, goedkoop', 'Lassen'],
            ['Snel, zonder warmte, op gecoate plaat', 'Clinchen'],
          ],
          why: 'Begin met wat de verbinding echt moet. Moet ze los kunnen, dan vallen lassen en lijm af. Aluminium op staal kun je niet goed lassen, dus dan worden het lijm en nagels. Bij gelijk staal is lassen goedkoop. En een coating blijft heel als er geen hitte bij komt.',
        },
      ],
      situation: {
        scene: 'In een projectoverleg bij een maker van elektrische bussen stelt de inkoper voor alle verbindingen in het aluminium dak te lijmen. “Lijm is het goedkoopst per meter.”',
        ask: 'Wat vraag je?',
        model: 'Wat moet er los voor service of schadeherstel, bijvoorbeeld een dakpaneel na een aanrijding? Raakt het aluminium ergens staal, en hoe isoleren we dat? Welke belasting: afschuiving, of ook afpellen aan de randen? En de kosten per jaar: lijm vraagt uithardtijd, ruimte en een rupscontrole. Misschien lijm plus klinknagels op de pelplekken, en schroeven waar het los moet. Laten we de opties per verbinding naast elkaar zetten.',
        rubric: [
          'Vraagt naar demontage en reparatie',
          'Noemt galvanische corrosie en de soort belasting',
          'Vergelijkt de totale kosten, niet alleen de prijs per meter',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom de goedkoopste verbinding per stuk niet de goedkoopste keuze hoeft te zijn.',
      terms: [
        {
          term: 'Multimateriaalontwerp',
          def: 'Een product waarin verschillende materialen, zoals staal, aluminium en kunststof, met elkaar verbonden worden.',
        },
        {
          term: 'Galvanische corrosie',
          def: 'Aantasting van het minst edele metaal als twee metalen elkaar raken in een natte omgeving.',
        },
        {
          term: 'Spanningsreeks',
          def: 'Rangorde van metalen van onedel naar edel; hoe verder uit elkaar, hoe sterker de galvanische corrosie.',
        },
        {
          term: 'Demontage',
          def: 'Een product uit elkaar halen voor service, reparatie of recycling.',
        },
        {
          term: 'Vloeiboorschroef',
          def: 'Schroef die vanaf één kant zijn eigen gat en draad vormt; los te draaien voor reparatie.',
        },
      ],
    },
    {
      id: 'eng.joining.weldcell',
      gist: 'Met twee stations laadt de operator terwijl de robot last, en dat helpt zolang het laden niet langer duurt dan het lassen.',
      film: 'eng.joining.weldcell',
      figure: 'eng.joining.cell',
      title: 'De lasrobotcel: wat erin staat en waarom',
      pre: [
        {
          q: 'Bij veel lasrobots staat een tafel met twee plekken voor een werkstuk. Waarom zijn dat er twee?',
          options: [
            'Voor twee verschillende lasprocessen op hetzelfde moment',
            'Omdat de machinenorm twee stations eist',
            'Als reserve voor het geval de robot stuk gaat',
            'Laden aan één kant terwijl de robot aan de andere last',
          ],
          answer: 'Laden aan één kant terwijl de robot aan de andere last',
          why: 'Terwijl de robot last, haalt de operator aan de andere kant het klare stuk weg en legt hij het volgende klaar. Daarna draait de tafel. Zo wacht de robot niet op de mens, en andersom ook bijna niet.',
        },
      ],
      parts: [
        {
          id: 'robot',
          title: 'De robot en zijn voeding',
          teach: [
            'Een lasrobotcel is een afgeschermde ruimte waarin een robot last. Het hart is een robotarm met zes assen (six-axis robot), met een MAG-toorts op de pols. Erachter staan de stroombron (power source) en het draadaanvoerapparaat (wire feeder), dat de draad van een haspel of vat naar de toorts duwt.\n\nDe robot volgt een programma: een reeks punten, met per las de instellingen, zoals draadsnelheid en lassnelheid.',
          ],
          why: [
            'Een robotarm met meerdere scharnieren brengt de toorts in elke stand bij de naad, terwijl de stroombron en het draadaanvoerapparaat stroom en draad leveren. Het programma legt de instellingen vast, dus elke las wordt hetzelfde gemaakt.',
          ],
          simpler: [
            'Je arm brengt je hand naar elk punt met schouder, elleboog en pols, en je kunt een geoefende beweging herhalen. Een robotarm doet dat met de lastoorts: de gewrichten brengen de toorts naar elke plek langs de naad, en het programma onthoudt de plekken.',
          ],
          ask: ['r6'],
        },
        {
          id: 'stations',
          title: 'Mal, positioner en stations',
          teach: [
            'Het werkstuk zit in een lasmal: een opspanmal met aanslagen en klemmen die alle delen op de juiste plek houdt. De mal staat vaak op een positioner: een draai- of kanteltafel die het werkstuk zo draait dat de robot zoveel mogelijk vlak kan lassen, de makkelijkste en snelste positie.\n\nVeel cellen hebben twee stations, of een draaitafel met twee kanten: de operator laadt de ene kant terwijl de robot op de andere last.',
          ],
          why: [
            'De robot last op de ene kant, terwijl de operator aan de andere kant het werkstuk uitneemt en een nieuw in de mal legt. Zo gaan laden en lassen tegelijk, en de cyclustijd is de langste van de twee.',
          ],
          simpler: [
            'Bij de kapper zit de volgende klant al klaar terwijl de kapper de vorige nog knipt. Zo verlies je geen tijd met wisselen. Een cel met twee kanten werkt zo: de robot last aan de ene kant en de operator laadt aan de andere, en de langste van die twee bepaalt het tempo.',
          ],
          ask: ['r0', 'r1', 'r3'],
        },
        {
          id: 'clean',
          title: 'Toortsreiniging en afzuiging',
          teach: [
            'Naast de robot staat een toortsreiniging: een station waar de robot om de paar stukken de spatten, vastgekoekte metaaldruppels, uit het gasmondstuk laat ruimen, er anti-spatvloeistof op laat spuiten en de draad op lengte laat knippen. Zonder die reiniging raakt de gasstroom verstoord, en krijg je porositeit: gasbelletjes in de las.\n\nLassen geeft rook en fel uv-licht. Afzuiging boven de cel of aan de toorts haalt de lasrook weg; lasgordijnen of dichte panelen houden het licht binnen.',
          ],
          why: [
            'Spatten blijven plakken in het gasmondstuk en verstoren de gasstroom, en dan komt lucht bij het smeltbad en ontstaan poriën. Een vast reinigingsstation haalt ze weg voordat dat gebeurt.',
          ],
          simpler: [
            'Een koffiezetapparaat verstopt als je het nooit ontkalkt, en dan loopt het water scheef en komt er geen goede koffie uit. Zo raakt een gasmondstuk vol spatten, en dan stroomt het gas niet goed meer. Een vast schoonmaakmoment voorkomt dat.',
          ],
          ask: ['r2'],
        },
        {
          id: 'safety',
          title: 'Hekken en lichtschermen',
          teach: [
            'Veiligheid: een hek rond de cel, deuren met een schakelaar die de robot stopt, en bij het laadstation een lichtscherm: een gordijn van onzichtbare lichtstralen. Breekt iemand een straal, dan stopt de beweging aan die kant.\n\nWat een consultant hier meet: hoeveel van de cyclustijd brandt de boog echt, hoe lang laadt de operator, en wacht de robot op de mens of de mens op de robot?',
          ],
          why: [
            'Een bewegende robot kan een mens ernstig raken, dus een hek en deurschakelaars stoppen de robot zodra iemand de cel in wil. Bij het laadstation breekt een lichtscherm de beweging aan die kant af.',
          ],
          simpler: [
            'Een liftdeur gaat niet dicht als er een been tussen zit, en de lift beweegt niet zolang de deur openstaat. Zo stopt een lasrobotcel zodra een deur opengaat of een lichtstraal wordt doorbroken, voordat iemand de robot kan raken.',
          ],
          ask: ['r4'],
        },
        {
          id: 'bed',
          title: 'Frames voor bedbodems',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een cel last frames voor bedbodems. De robot last 6 minuten per frame. De operator heeft 4 minuten nodig om een frame uit te nemen en een nieuw in te leggen. Het draaien van de tafel kost 0,3 minuten.\n\nMet één station wacht de robot tijdens het laden: 6 + 4 = 10 minuten per frame, dus 6 frames per uur. Met twee stations laadt de operator terwijl de robot last: 6 + 0,3 = 6,3 minuten per frame, en 60 / 6,3 = 9,5 frames per uur.\n\nDat is zo’n 59% meer output met dezelfde robot. Duurt het laden langer dan het lassen, dan wacht de robot op de operator en helpt een tweede station niet meer.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat operators zeggen: “Ik ben eerder klaar met laden dan hij met lassen. In die minuten pak ik de nabewerking van het vorige frame.”',
      recall: [
        {
          q: 'Een lasrobot heeft twee stations: de operator laadt aan de ene kant terwijl de robot aan de andere last. Daarna draait de tafel. Het lassen duurt langer dan het laden. Hoelang duurt één stuk?',
          options: [
            'De laadtijd min de lastijd van het werkstuk',
            'De lastijd plus de laadtijd van de operator',
            'De laadtijd van de operator zelf',
            'De lastijd plus het draaien van de tafel',
          ],
          answer: 'De lastijd plus het draaien van de tafel',
          why: 'Laden gebeurt tijdens het lassen, dus het kost geen extra tijd zolang het korter duurt. Alleen het draaien van de tafel komt bij de lastijd.',
        },
        {
          q: 'Een consultant ziet dat de boog maar een klein deel van de cyclustijd van een robotcel brandt. Wat zegt dat haar?',
          options: [
            'Een groot deel van de cyclus is wachten of bewegen, niet lassen',
            'De robot last te snel voor zijn draad',
            'Het beschermgas wordt verspild tussen de lassen',
            'De operator laadt de onderdelen te snel',
          ],
          answer: 'Een groot deel van de cyclus is wachten of bewegen, niet lassen',
          why: 'De cyclustijd bestaat uit lassen, laden, wachten en verplaatsen. Brandt de boog maar een klein deel daarvan, dan gaat de rest van de cyclus op aan stappen waarin de robot niet last.',
        },
        {
          q: 'Een lasrobot rijdt om de paar stukken even naar een vast station in zijn cel. Slaat hij dat een dag over, dan komen er gasbelletjes in de las. Wat gebeurt er op dat station?',
          hint: 'Gasbelletjes ontstaan als het beschermgas de las niet goed bedekt. Waar kan dat aan liggen?',
          options: [
            'De robot wordt opnieuw ingemeten',
            'Het mondstuk wordt schoongemaakt',
            'De lasrook wordt daar afgezogen',
            'De robot krijgt een nieuwe gasfles',
          ],
          answer: 'Het mondstuk wordt schoongemaakt',
          why: 'Bij het lassen spatten er druppels metaal in het mondstuk. Daardoor stroomt het beschermgas slecht, en komt er lucht bij de las. Op het station haalt een draaiende frees de spatten eruit. Een gasfles gaat veel langer mee dan een paar stukken, en rook afzuigen gebeurt tijdens het lassen zelf.',
        },
        {
          q: 'Naast een lasrobot staat een positioner. Het product zit daarop vast, en het heeft naden aan alle kanten. Waarvoor dient die positioner?',
          hint: 'Denk aan de naam: iets wordt in een positie gebracht. Wat, en waarom zou een lasser dat willen?',
          options: [
            'Het werkstuk draaien zodat de robot vlak last',
            'De robot naar de volgende cel verplaatsen',
            'De draad naar de toorts blijven duwen',
            'Het lichtscherm van het laadstation uitlijnen',
          ],
          answer: 'Het werkstuk draaien zodat de robot vlak last',
          why: 'Vlak lassen is het makkelijkst en snelst, want dan loopt het vloeibare metaal niet weg. De positioner draait elke naad naar die stand.',
        },
        {
          q: 'Bij een lasrobot legt de operator aan de ene kant delen in, terwijl de robot aan de andere kant last. Wat beschermt hem tegen de bewegende arm? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een collega die bij de noodknop blijft staan',
            'Een hek met deuren die de robot stoppen als ze opengaan',
            'Een gordijn tegen het felle licht van het lassen',
            'Een lichtscherm dat de beweging stopt als iemand erdoor reikt',
          ],
          answers: ['Een hek met deuren die de robot stoppen als ze opengaan', 'Een lichtscherm dat de beweging stopt als iemand erdoor reikt'],
          why: 'De cel moet uit zichzelf stoppen zodra er iemand te dichtbij komt. Vertrouwen op een collega met een knop is gevaarlijk: de arm is sneller dan zijn reactie. Een lasgordijn is wel nodig, maar beschermt de ogen en houdt geen robot tegen.',
        },
        {
          q: 'Een lasrobot heeft twee opspanplekken: terwijl hij op de ene last, laadt de operator de andere. De operator is altijd als eerste klaar. Welke wijziging is de beste om meer stuks per uur te maken?',
          options: [
            'De lastijd voor elk onderdeel korter maken',
            'Een snellere operator op de laadkant zetten',
            'Een derde station naast de cel bijplaatsen',
            'De tafel langzamer laten draaien om slijtage te sparen',
          ],
          answer: 'De lastijd voor elk onderdeel korter maken',
          why: 'De robot last langer dan de operator nodig heeft om te laden, dus de lastijd bepaalt het tempo. Alleen een kortere lastijd per onderdeel verhoogt de output; een snellere operator of een extra station geeft alleen meer wachttijd.',
        },
        {
          q: 'Een lasrobot hapert: de boog brandt steeds even weg, omdat de lasdraad met schokken uit de toorts komt. Welk onderdeel van de cel kijk je het eerst na?',
          options: [
            'De stroombron, die de boog voedt',
            'De toortsreiniging, die spatten weghaalt',
            'Het aanvoerapparaat, met de rollen',
            'De positioner, die het werkstuk draait',
          ],
          answer: 'Het aanvoerapparaat, met de rollen',
          why: 'Dit apparaat trekt de draad van de haspel en duwt hem met rollen door de slang naar de toorts. Zijn de rollen versleten of staan ze te los, dan slipt de draad. De stroombron levert alleen de stroom voor de boog.',
        },
      ],
      practice: [
        {
          q: 'Een robot last in een afgeschermde cel, en een mens legt er de delen in. Wat doet elk onderdeel van zo’n cel?',
          kind: 'match',
          pairs: [
            ['Draadaanvoerapparaat', 'Duwt de draad naar de toorts'],
            ['Positioner', 'Draait het werkstuk zodat de robot vlak last'],
            ['Toortsreiniging', 'Ruimt spatten en knipt de draad op lengte'],
            ['Lichtscherm', 'Stopt de beweging als een straal wordt doorbroken'],
          ],
          why: 'De eerste drie houden de las goed: de draad moet gelijkmatig komen, vlak lassen lukt het best, en een schoon mondstuk laat het gas door. Het lichtscherm is er voor de mens: stap je erin, dan staat de robot stil.',
        },
      ],
      situation: {
        scene: 'Je loopt een gemba-walk bij een maker van aanhangwagens. In een lasrobotcel met één station kijkt de operator toe terwijl de robot last, en staat de robot stil terwijl hij laadt.',
        ask: 'Wat vraag je, en wat stel je voor?',
        model: 'Hoe lang last de robot per stuk, en hoe lang duren laden en uitnemen? Als die in dezelfde orde liggen, kan een tweede station of een draaitafel de output flink verhogen, omdat laden en lassen dan tegelijk gebeuren. Kunnen we eerst een paar ploegen meten: boogtijd, laadtijd, wachttijd? En is er ruimte voor een veilig laadstation met een lichtscherm?',
        rubric: [
          'Vraagt naar las- en laadtijd per stuk',
          'Stelt laden tijdens het lassen voor, met een tweede station',
          'Wil eerst meten en noemt de veiligheid bij het laadstation',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit wat er in een lasrobotcel staat en waarom twee stations vaak lonen.',
      terms: [
        {
          term: 'Lasmal',
          def: 'Opspanmal met aanslagen en klemmen die alle delen van een laswerkstuk op de juiste plek houdt.',
        },
        {
          term: 'Positioner',
          def: 'Draai- of kanteltafel die het werkstuk zo draait dat de robot zoveel mogelijk vlak kan lassen.',
        },
        {
          term: 'Toortsreiniging',
          def: 'Station waar de robot het gasmondstuk laat schoonmaken, anti-spat laat spuiten en de draad laat knippen.',
        },
        {
          term: 'Afzuiging',
          def: 'Systeem dat lasrook bij de toorts of boven de cel weghaalt.',
        },
        {
          term: 'Lichtscherm',
          def: 'Gordijn van onzichtbare lichtstralen; wie het onderbreekt, stopt de robotbeweging aan die kant.',
        },
      ],
    },
    {
      id: 'eng.joining.fixturing',
      gist: 'Een robot last blind, dus de naad moet binnen zo\'n halve draaddiameter liggen; een goede mal is bijna altijd goedkoper dan naadzoeken.',
      film: 'eng.joining.fixturing',
      figure: 'eng.joining.cell',
      title: 'Lasmallen, hechten en lasvolgorde tegen vervorming',
      pre: [
        {
          q: 'Een robot last een hoeklas met draad van 1,2 mm. Hoe nauwkeurig moet de naad ongeveer op zijn plek liggen?',
          options: [
            'Op zo’n ±0,6 mm, een halve draaddiameter',
            'Op zo’n 5 mm, een vingertop',
            'Helemaal niet: de robot ziet de naad zelf',
            'Op 0,01 mm, zoals bij verspanen',
          ],
          answer: 'Op zo’n ±0,6 mm, een halve draaddiameter',
          why: 'Een vuistregel uit de robotlaspraktijk: binnen ongeveer een halve draaddiameter, anders mist de boog de naad. Sensoren vangen meer af.',
        },
      ],
      parts: [
        {
          id: 'tolerance',
          title: 'De naad op de juiste plek',
          teach: [
            'Een robot last blind: hij gaat naar de geprogrammeerde punten. Ligt de naad ernaast, dan mist de boog. Een vuistregel: de naad moet binnen zo’n halve draaddiameter liggen, bij draad van 1,2 mm dus ±0,6 mm.\n\nDaarom draait robotlassen om de mal en om maatvaste onderdelen. De lasmal heeft aanslagen die elk deel op één plek leggen, volgens het 3-2-1-principe (zes steunpunten die het deel helemaal vastleggen), en klemmen die het daar houden.',
          ],
          why: [
            'De boog is niet breder dan de draad, dus ligt de naad meer dan een halve draaddiameter ernaast, dan mist hij. Een robot corrigeert niet zelf, dus de mal moet de delen op hun plek leggen.',
          ],
          simpler: [
            'Wie met een stift een lijn volgt op de tast, haalt het niet als de lijn te ver naast de stift ligt. Een robot last zo blind: hij gaat naar een vast punt, dus moeten de onderdelen precies op hun plek liggen. Een mal legt elk deel vast.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'sensors',
          title: 'Naadzoeken kost tijd',
          teach: [
            'Wat de mal niet vangt, vangt de robot met sensoren. Naadzoeken: vóór het lassen tikt de draad, onder spanning, het werkstuk op een paar punten aan, en het programma schuift mee. Naadvolgen tijdens het lassen: de robot pendelt een beetje (weaving: heen en weer zwaaien) en leest aan de stroom of hij te dicht bij de ene of de andere wand zit.\n\nBeide kosten cyclustijd op elk stuk. Een goede mal en goede onderdelen zijn bijna altijd goedkoper.',
          ],
          why: [
            'Een sensor meet waar de naad echt ligt en corrigeert het programma, maar dat kost bij elk stuk tijd. Een mal die de delen goed legt, kost eenmalig geld en geen cyclustijd.',
          ],
          simpler: [
            'Een wandelaar die bij elke kruising de kaart bekijkt, loopt langzamer dan iemand die de route kent. Naadzoeken is die kaart: de robot controleert bij elk stuk eerst de naad, wat tijd kost. Een goede mal is de bekende route.',
          ],
          ask: ['r2'],
        },
        {
          id: 'tack',
          title: 'Hechten en lasvolgorde',
          teach: [
            'Lassen vervormt: het lasmetaal krimpt bij afkoelen en trekt de delen mee. Hechten zet de delen vooraf vast met korte lasjes. Die houden de spleet gelijk en weerstaan een deel van de krimp.\n\nDe lasvolgorde is de tweede knop: symmetrisch om het midden lassen, van het midden naar de vrije uiteinden, in korte stukken. Bij terugstaplassen (back-step welding) leg je korte stukken tegen de looprichting in. Het doel: de krimpkrachten elkaar zoveel mogelijk laten opheffen.',
          ],
          why: [
            'Lasmetaal krimpt bij afkoelen en trekt de delen mee. Hechten houdt de delen vast en gelijk, en een symmetrische volgorde laat de krimp aan beide kanten tegen elkaar werken.',
          ],
          simpler: [
            'Als je een laken opspant, trek je tegelijk aan tegenover elkaar liggende hoeken, zodat het niet scheef trekt. Zo las je symmetrisch om het midden, en de hechtlassen houden de hoeken eerst op hun plek.',
          ],
          ask: ['r4'],
        },
        {
          id: 'preset',
          title: 'Voorzetten',
          teach: [
            'Voorzetten is de derde knop: de delen vooraf scheef zetten, zodat de krimp ze recht trekt. Hoeveel, bepaal je met proefstukken; ook TWI noemt het vooraf lastig te voorspellen.\n\nVeel inklemmen heeft een prijs: het werkstuk blijft recht, maar de spanning blijft erin en kan later scheuren of vervormen bij het verspanen. Vraag bij vervorming: wat zegt de meting van de eerste stukken, en is de volgorde vastgelegd in het robotprogramma en de lasmethode?',
          ],
          why: [
            'Als de krimp de delen altijd dezelfde kant op trekt, zet je ze vooraf de andere kant op. Na het afkoelen trekt de krimp ze recht, en de juiste hoek vind je met proefstukken.',
          ],
          simpler: [
            'Een boogschutter richt iets boven het doel omdat de pijl onderweg zakt. Bij voorzetten zet je de delen bewust scheef, omdat de krimp ze weer recht trekt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'beam',
          title: 'Een ligger die te kort uitkomt',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een ligger van 2 meter is opgebouwd uit zeven delen, met zes stompe lassen ertussen. Elke las krimpt dwars op de naad, dus in de lengte van de ligger. De eerste stukken uit de mal zijn 3 mm te kort. De procesengineer rekent: 3 mm / 6 lassen = 0,5 mm krimp per las.\n\nDe oplossing: de mal en de zaaglengtes zo aanpassen dat de ligger vóór het lassen 3 mm langer is, en de lasvolgorde vastleggen, van het midden naar de uiteinden, zodat de krimp elke keer gelijk is.\n\nNa de aanpassing meet hij vijf liggers: allemaal binnen ±1 mm.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat lassers zeggen: “Als je aan één kant begint en doorlast, trekt hij krom. Eerst hechten, dan vanuit het midden naar buiten, om en om.”',
      recall: [
        {
          q: 'Een lasrobot heeft geen camera of sensor. Bij één onderdeel ligt de lasnaad een paar millimeter verschoven. Wat gebeurt er?',
          options: [
            'De boog volgt de naad omdat het metaal warm is',
            'De robot corrigeert de naad vanzelf met de lasdraad',
            'De boog mist de naad: de robot volgt vaste punten',
            'Het programma stopt omdat de stroom daalt',
          ],
          answer: 'De boog mist de naad: de robot volgt vaste punten',
          why: 'Een robot volgt de geprogrammeerde punten en ziet de naad niet, tenzij er een sensor is. Ligt de naad meer dan een halve draaddiameter ernaast, dan mist de boog.',
        },
        {
          q: 'Een operator klemt een deel in de lasmal, maar het ligt niet tegen de aanslag: een vast steunpunt. “Geeft niet,” zegt hij, “het zit muurvast.” De lasrobot heeft geen camera. Wat antwoord je?',
          hint: 'Stel dat het deel 3 mm verschoven ligt en goed vastzit. Waar last de robot dan?',
          options: [
            '“De klem houdt het vast, maar de aanslag bepaalt de plek”',
            '“Zet de klem strakker, dan schuift het deel vanzelf goed”',
            '“Klopt, de robot merkt zelf waar het deel ligt”',
            '“Klopt, de aanslag is er om het gewicht te dragen”',
          ],
          answer: '“De klem houdt het vast, maar de aanslag bepaalt de plek”',
          why: 'De robot rijdt naar vaste punten. Ligt het deel 3 mm verkeerd, dan last hij 3 mm naast de naad, hoe vast het ook zit. Leg het dus eerst tegen de aanslagen en klem het dan. Zes steunpunten leggen een deel helemaal vast: het 3-2-1-principe.',
        },
        {
          q: 'Een lasrobot kan bij elk stuk eerst de naad opzoeken door het met de draad aan te tikken (naadzoeken). Waarom maakt een engineer liever een betere mal, die elk stuk goed vasthoudt?',
          options: [
            'Naadzoeken werkt op rvs',
            'Naadzoeken heeft een eigen lasmethode nodig',
            'Een lasmal maakt de las zelf sterker en zuiverder',
            'Naadzoeken kost tijd per stuk; een mal eenmalig',
          ],
          answer: 'Naadzoeken kost tijd per stuk; een mal eenmalig',
          why: 'Elke zoekbeweging kost seconden, bij elk stuk opnieuw; de mal betaal je één keer.',
        },
        {
          q: 'Een engineer zet twee delen van een ligger expres een beetje scheef voordat ze aan elkaar gelast worden. Waarom doet hij dat?',
          options: [
            'De las vooraf verwarmen tot hij zacht is',
            'De krimp trekt de delen daarna recht',
            'Een hechtlas aan het begin van de naad plaatsen',
            'De robot vooraf laten programmeren',
          ],
          answer: 'De krimp trekt de delen daarna recht',
          why: 'Een las krimpt als hij afkoelt en trekt de delen mee. Zet je ze vooraf iets de andere kant op, dan trekt de krimp ze recht. Hoeveel scheef je nodig hebt, zoek je uit met een proefstuk.',
        },
        {
          q: 'Een lange ligger trekt krom doordat de lassen krimpen. Wat helpt om dat te beperken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Eerst één hele kant aflassen',
            'De delen vooraf met korte lasjes vastzetten',
            'De klemmen voor het lassen losmaken',
            'Van het midden naar de uiteinden lassen',
          ],
          answers: ['De delen vooraf met korte lasjes vastzetten', 'Van het midden naar de uiteinden lassen'],
          why: 'De korte lasjes (hechten) houden de delen op hun plek. Las je van het midden naar de uiteinden, dan kan de krimp naar twee kanten weg. Eerst één kant aflassen trekt de ligger naar die kant, en zonder klemmen kan hij vrij krom trekken.',
        },
        {
          q: 'Een bedrijf last lange liggers in één keer van het ene eind naar het andere, en elke ligger komt even krom uit. Wat is de beste wijziging?',
          kind: 'best',
          options: [
            'Eerst hechten, dan vanuit het midden naar buiten lassen',
            'Sneller lassen zodat de warmte minder tijd heeft om te verspreiden',
            'De hechtlassen weglaten zodat de ligger vrij kan bewegen',
            'De liggers achteraf rechtrekken met een pers',
          ],
          answer: 'Eerst hechten, dan vanuit het midden naar buiten lassen',
          close: 'Sneller lassen zodat de warmte minder tijd heeft om te verspreiden',
          why: 'Elke ligger wordt in één richting gelast en komt even krom uit: de krimp trekt steeds één kant op. Hechten en vanuit het midden lassen laat de krachten elkaar opheffen. Sneller lassen helpt ook tegen vervorming, en is de goede volgende stap als de volgorde al klopt. Achteraf richten bestrijdt alleen het symptoom.',
        },
      ],
      practice: [
        {
          q: 'Vier technieken die je bij het robotlassen van een naad tegenkomt. Wat doet elke?',
          kind: 'match',
          pairs: [
            ['Naadzoeken', 'Tikt vooraf met de draad het werkstuk aan'],
            ['Naadvolgen', 'Stuurt tijdens het lassen bij via de stroom'],
            ['Hechten', 'Zet de delen vooraf vast met korte lasjes'],
            ['Terugstaplassen', 'Legt korte stukken tegen de looprichting in'],
          ],
          why: 'Een robot ziet niets, dus hij tikt eerst aan om te weten waar de naad begint. Trekt de plaat tijdens het lassen weg, dan merkt hij dat aan de stroom. Hechten houdt de delen op hun plek, en terugstappen verdeelt de krimp.',
        },
      ],
      situation: {
        scene: 'Bij een maker van stalen trappen komen de trapbomen (de zijbalken) krom uit de lasrobot. De afdelingsleider wil ze na het lassen richten met een pers.',
        ask: 'Wat vraag je?',
        model: 'Richten kost elke keer tijd en kan de las belasten. Wat zegt de meting: is de vervorming elke keer hetzelfde? Dan kunnen we hem voorkomen. Is de lasvolgorde vastgelegd, en lassen we symmetrisch? Kan de mal de delen voorzetten, zodat de krimp ze recht trekt? Laten we op een paar stukken de volgorde aanpassen en meten, voordat we een pers kopen.',
        rubric: [
          'Wil eerst meten of de vervorming herhaalbaar is',
          'Noemt lasvolgorde en symmetrisch lassen',
          'Stelt voorzetten in de mal voor in plaats van achteraf richten',
        ],
      },
      sayIt: 'Leg een afdelingsleider in 60 seconden uit waarom een lasrobot een goede mal nodig heeft.',
      terms: [
        {
          term: 'Naadzoeken',
          def: 'De robot tikt vóór het lassen het werkstuk aan met de draad en schuift het programma mee.',
        },
        {
          term: 'Naadvolgen',
          def: 'De robot pendelt tijdens het lassen en stuurt bij op de stroom, zodat hij in de naad blijft.',
        },
        {
          term: 'Hechten',
          def: 'Delen vooraf vastzetten met korte lasjes, die de spleet houden en een deel van de krimp weerstaan. Bij lijm betekent hechten: blijven plakken.',
        },
        {
          term: 'Lasvolgorde',
          def: 'De vastgelegde volgorde en richting van de lassen, gekozen zodat de krimp elkaar zoveel mogelijk opheft.',
        },
        {
          term: 'Voorzetten',
          def: 'Delen vooraf scheef zetten, zodat de laskrimp ze recht trekt.',
        },
      ],
    },
    {
      id: 'eng.joining.arcon',
      gist: 'De bedrijfsfactor is boogbrandtijd gedeeld door betaalde tijd, en arbeid is bijna altijd de grootste post in de kosten per meter las.',
      figure: 'eng.joining.cell',
      title: 'Boogbrandtijd en de kosten van een meter las',
      pre: [
        {
          q: 'Een handlasser werkt 8 uur. Hoe lang brandt de boog daarvan meestal?',
          options: ['Bijna 8 uur', 'Zo’n 6 uur', 'Zo’n 1 tot 2,5 uur', 'Minder dan 10 minuten'],
          answer: 'Zo’n 1 tot 2,5 uur',
          why: 'Bij handlassen brandt de boog vaak maar 10 tot 30% van de tijd; de rest is voorbereiden, hechten, slijpen, wachten en lopen.',
        },
      ],
      parts: [
        {
          id: 'factor',
          title: 'De bedrijfsfactor',
          model: { id: 'eng.joining.arcon.factor', after: 0 },
          teach: [
            'De boogbrandtijd is de tijd dat de boog echt brandt. De rest van de dag gaat naar onderdelen pakken, hechten, slijpen, draad wisselen, wachten op de kraan en lopen. De bedrijfsfactor is de boogbrandtijd gedeeld door de betaalde tijd.\n\nBij handlassen ligt die vaak tussen 10 en 30%. Een robotcel in serie haalt veel meer; leveranciers noemen tot zo’n 90%. Verwar het niet met de inschakelduur: hoe lang een stroombron op een bepaalde stroom mag lassen, per 10 minuten, voordat hij moet afkoelen.',
          ],
          why: [
            'De boog brandt maar een deel van de dag, want voorbereiden, slijpen en wachten gebeuren zonder boog. De bedrijfsfactor is dat deel, dus een hoge factor betekent dat de betaalde tijd beter wordt benut.',
          ],
          simpler: [
            'Een taxichauffeur is acht uur aan het werk, maar rijdt maar een deel van die tijd met een klant. De rest gaat op aan wachten en rondrijden. De bedrijfsfactor is dat deel voor een lasser: hoe lang er echt een boog brandt.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'cost',
          title: 'De kosten per meter las',
          teach: [
            'De kosten per meter las bouw je op uit vier delen. Arbeid en machine: boogtijd per meter gedeeld door de bedrijfsfactor, maal het uurtarief. Draad: lasmetaal per meter gedeeld door het neersmeltrendement, het deel van de draad dat echt in de las komt, maal de prijs per kilo. Gas: liters per minuut maal minuten boogtijd. En stroom, meestal de kleinste post.\n\nArbeid is bijna altijd de grootste post. Een hogere bedrijfsfactor levert dus meer op dan goedkopere draad.',
          ],
          why: [
            'Elke post is een hoeveelheid maal een prijs: tijd maal uurtarief, kilo’s draad maal kiloprijs. Omdat een uur arbeid en machine veel meer kost dan een kilo draad, weegt de tijd per meter het zwaarst.',
          ],
          simpler: [
            'Een schoonmaakbedrijf geeft weinig uit aan zeep en doeken en het meest aan de uren van de schoonmakers. Zo zijn bij een meter las de draad en het gas klein, en weegt de tijd van de lasser en de machine het zwaarst.',
          ],
          pictures: [
            {
              id: 'eng.joining.arcon.costparts',
              alt: 'Tabel met de vier delen van de kosten per meter las: arbeid en machine, draad, gas en stroom, met waar ze uit zijn opgebouwd.',
            },
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'raise',
          title: 'De bedrijfsfactor verhogen',
          teach: [
            'Hoe verhoog je de bedrijfsfactor? Met dezelfde ideeën als in een lijn: onderdelen klaarleggen in een set (kitting), een positioner zodat de lasser niet om het werkstuk heen hoeft, draad uit een vat van honderden kilo’s in plaats van een haspel van 15 kg, en hechten in een aparte mal of door een collega.\n\nEn houd de las klein. Overlassen, groter lassen dan de tekening vraagt, kost extra tijd met het kwadraat van de keel.',
          ],
          why: [
            'Elke minuut die niet aan lassen wordt besteed, drukt de factor. Klaarleggen, positioneren en vaten in plaats van haspels halen die minuten weg, en een kleinere las kost minder boogtijd per meter.',
          ],
          simpler: [
            'Een timmerman die het materiaal en het gereedschap klaarlegt, werkt sneller dan een timmerman die steeds naar de auto loopt. Zo haal je bij lassen de tijd weg waarin de boog niet brandt, en dan stijgt het deel waarin de boog wel brandt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'measure',
          title: 'Meten om te verbeteren',
          teach: [
            'Meten is makkelijk geworden: moderne stroombronnen leggen per las de boogtijd, stroom en spanning vast, en een lasdatasysteem telt dat op per lasser, cel of ploeg. Dan zie je de bedrijfsfactor zwart op wit.\n\nGebruik dat getal om te verbeteren, niet om lassers af te rekenen: wie slijpt en voorbereidt, laat geen boog branden maar doet wel nodig werk. De goede vraag is: waar gaat de tijd heen die geen boogtijd is?',
          ],
          why: [
            'Een stroombron registreert van elke las boogtijd, stroom en spanning zonder dat iemand iets opschrijft. Die logs optellen per lasser, cel of ploeg maakt van de bedrijfsfactor een gemeten getal dat laat zien waar de minuten blijven.',
          ],
          simpler: [
            'Een stappenteller laat zien waar je tijd heen gaat, en je gebruikt hem om je tijd beter te gebruiken, niet om iemand te straffen. Zo gebruik je het getal van de bedrijfsfactor: om te zien waar de tijd blijft, niet om lassers af te rekenen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'hand',
          title: 'Hand of robot',
          example: {
            kind: 'faded',
            text: 'Een a5-hoeklas vraagt zo’n 196 gram lasmetaal per meter. De boog moet daarvoor zo’n 2,4 minuten per meter branden, met de hand en met de robot gelijk. Handlassen: bedrijfsfactor van 30% en een uurtarief van € 60. Robotcel: 70% en € 90 per uur voor robot en operator samen. Draad kost € 2,50 per kilo; het neersmeltrendement is 95%. Per meter komt dat neer op: met de hand 8 minuten betaalde tijd, € 8,00 arbeid en € 0,52 draad; robot 3,4 minuten, € 5,14 arbeid en € 0,52 draad.',
            ask: 'Wat is goedkoper per meter, welke post bepaalt het verschil, en wat gebeurt er met het voordeel van de robot als de bedrijfsfactor daalt?',
            reveal: 'Met de hand kost de arbeid € 8,00 per meter, met de robot € 5,14. Draad kost voor beide ongeveer € 0,52. De robot wint door de bedrijfsfactor, niet door sneller te lassen. Haalt hij maar 40%, dan kost hij € 9,00 per meter: duurder dan met de hand. Onder een bedrijfsfactor van zo’n 45% is de robot dus duurder.',
          },
          ask: ['r6', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “De robot last niet sneller dan Jan, maar hij staat niet te slijpen of te zoeken. Zakt hij onder de vijfenveertig procent boogtijd, dan is Jan goedkoper.”',
      recall: [
        {
          q: 'De bedrijfsfactor is het deel van de betaalde tijd dat de lasboog brandt. Een meter las vraagt een vaste brandtijd. Wat gebeurt er met de betaalde tijd per meter als de bedrijfsfactor stijgt?',
          options: [
            'Die blijft gelijk, want de brandtijd is vast',
            'Die stijgt, want de boog brandt langer per uur',
            'Die daalt, want je deelt door een grotere factor',
            'Die verdubbelt als de factor met de helft stijgt',
          ],
          answer: 'Die daalt, want je deelt door een grotere factor',
          why: 'Betaalde tijd is boogtijd gedeeld door de bedrijfsfactor. Bij dezelfde boogtijd en een grotere factor blijft er minder betaalde tijd per meter over.',
        },
        {
          q: 'Van elke kilo lasdraad kwam eerst 90 procent in de las terecht (het neersmeltrendement), nu nog 80 procent. Wat gebeurt er met de draadkosten per meter las?',
          options: [
            'Ze stijgen, want er is meer draad nodig',
            'Ze dalen, want er komt minder draad in de las',
            'Ze blijven gelijk, want de las is even groot',
            'Ze dalen, want de draad wordt goedkoper',
          ],
          answer: 'Ze stijgen, want er is meer draad nodig',
          why: 'Het rendement is het deel van de draad dat in de las komt. Komt er minder in, dan moet je meer draad inkopen voor dezelfde hoeveelheid lasmetaal.',
        },
        {
          q: 'Een lasbedrijf zoekt waar de laskosten per meter vandaan komen. Wat is meestal de grootste post in de kosten per meter las?',
          options: [
            'De draad per meter las',
            'Het beschermgas per meter',
            'De stroom van de stroombron',
            'Arbeid en machinetijd per meter',
          ],
          answer: 'Arbeid en machinetijd per meter',
          why: 'Een lasser wordt per uur betaald, maar de boog brandt maar een deel van dat uur. De rest is klaarleggen, meten en slijpen. Daar gaat het meeste geld heen. Goedkopere draad kopen scheelt dus weinig; de boog vaker laten branden scheelt veel.',
        },
        {
          q: 'Een lasapparaat wordt heet en moet af en toe afkoelen. Op het plaatje staat: 60% inschakelduur bij 300 ampère. Dat percentage geldt steeds voor een blok van tien minuten. Wat betekent dat?',
          hint: 'Wat begrenst een apparaat dat lang veel stroom levert?',
          options: [
            'De lasser hoort zestig procent van de dag te lassen',
            'Het apparaat kan op 300 A zes van de tien minuten lassen',
            'Het apparaat levert zestig procent van de 300 A',
            'Het apparaat schakelt na zestig minuten lassen uit',
          ],
          answer: 'Het apparaat kan op 300 A zes van de tien minuten lassen',
          why: '60% van tien minuten is zes minuten lassen en dan vier minuten afkoelen. Zet je de stroom lager, dan mag het langer. Het zegt iets over het apparaat en niets over hoe hard de lasser werkt.',
        },
        {
          q: 'De bedrijfsfactor is het deel van de betaalde tijd dat de boog van een lasser brandt. Wat maakt dat deel groter? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Draad uit een kleine haspel gebruiken',
            'Onderdelen klaarleggen in een set',
            'De las groter maken dan de tekening vraagt',
            'Een positioner gebruiken om het werkstuk te draaien',
          ],
          answers: [
            'Onderdelen klaarleggen in een set',
            'Een positioner gebruiken om het werkstuk te draaien',
          ],
          why: 'Klaarleggen en een positioner halen tijd weg waarin de boog niet brandt. Een kleine haspel kost juist meer draadwissels en een te grote las meer tijd.',
        },
        {
          q: 'Je meet welk deel van de werktijd de lasboog brandt (de bedrijfsfactor). Waarom gebruik je dat getal om het werk te verbeteren en niet om lassers op te beoordelen?',
          options: [
            'Slijpen en voorbereiden is nodig werk zonder boog',
            'De lasser kan de bedrijfsfactor zelf niet meten',
            'Een hoge bedrijfsfactor betekent een slechte las',
            'Het getal verandert niet als de lasser sneller werkt',
          ],
          answer: 'Slijpen en voorbereiden is nodig werk zonder boog',
          why: 'Een lasser die slijpt of voorbereidt, doet nodig werk maar laat geen boog branden. De goede vraag is waar de tijd heen gaat die geen boogtijd is.',
        },
        {
          q: 'Bij een lasrobot brandt de boog maar 40 procent van de tijd. De afdeling wil meer productie uit de robot halen. Wat is het beste voorstel?',
          kind: 'best',
          options: [
            'Eerst uitzoeken waar de overige tijd heen gaat',
            'De robot sneller laten lassen per stuk',
            'De robot door lassers met de hand vervangen',
            'Het uurtarief van de robotcel verlagen',
          ],
          answer: 'Eerst uitzoeken waar de overige tijd heen gaat',
          close: 'De robot sneller laten lassen per stuk',
          why: 'Bij veertig procent brandt de boog minder dan de helft van de tijd. De rest gaat op aan laden, wachten en wisselen, en daar verandert sneller lassen niets aan. Sneller lassen wordt de beste stap als de boog al bijna de hele tijd brandt.',
        },
      ],
      practice: [
        {
          q: 'Deze woorden gaan over lassen en wat het kost. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Bedrijfsfactor', 'Boogbrandtijd gedeeld door betaalde tijd'],
            ['Inschakelduur', 'Hoe lang een stroombron per cyclus mag lassen voor hij afkoelt'],
            ['Neersmeltrendement', 'Het deel van de draad dat in de las komt'],
            ['Overlassen', 'Een las groter maken dan de tekening vraagt'],
          ],
          why: 'Drie van de vier zeggen waar geld blijft: tijd zonder boog, draad die als spat verdwijnt en metaal dat niemand vroeg. De inschakelduur gaat over iets anders: hoe lang het apparaat het volhoudt voor het moet afkoelen.',
        },
      ],
      situation: {
        scene: 'De productiemanager van een machinebouwer wil een lasrobot kopen “omdat die twee keer zo snel last”. Hij laat een offerte zien die rekent met lassnelheid.',
        ask: 'Wat vraag je?',
        model: 'Hoe hoog is de bedrijfsfactor nu bij de handlassers, en wat halen we realistisch met de robot bij onze seriegroottes? De winst zit in boogtijd, niet in lassnelheid. Bij kleine series gaat veel tijd naar programmeren en mallen wisselen. Kunnen we eerst een paar weken boogtijd meten met de stroombronnen, en dan de kosten per meter voor hand en robot naast elkaar zetten?',
        rubric: [
          'Verlegt de vraag van lassnelheid naar bedrijfsfactor',
          'Noemt seriegrootte, programmeren en mallen wisselen',
          'Stelt meten en een kostenvergelijking per meter voor',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom boogbrandtijd meer zegt dan lassnelheid.',
      terms: [
        {
          term: 'Boogbrandtijd',
          def: 'De tijd dat de lasboog echt brandt.',
        },
        {
          term: 'Bedrijfsfactor',
          def: 'Boogbrandtijd gedeeld door de betaalde tijd; bij handlassen vaak 10 tot 30%.',
        },
        {
          term: 'Inschakelduur',
          def: 'Hoeveel minuten per 10 een stroombron op een bepaalde stroom mag lassen voordat hij moet afkoelen.',
        },
        {
          term: 'Neersmeltrendement',
          def: 'Het deel van de draad dat echt in de las komt; de rest is spatten en verlies.',
        },
        {
          term: 'Lasdatasysteem',
          def: 'Systeem dat per las boogtijd, stroom en spanning uit de stroombronnen verzamelt en optelt.',
        },
      ],
    },
    {
      id: 'eng.joining.weldsystem',
      gist: 'Een las is achteraf maar gedeeltelijk te controleren, dus eisen normen een beheerst proces, met een lascoördinator en een ISO 3834-niveau per uitvoeringsklasse.',
      figure: 'eng.joining.cell',
      title: 'Laskwaliteit als systeem: ISO 3834, EN 1090 en de IWE',
      pre: [
        {
          q: 'Zwaarder belast staalwerk vraagt een uitgebreider kwaliteitssysteem voor het lassen. ISO 3834 heeft daarvoor drie treden: deel 4 is licht, deel 3 gemiddeld, deel 2 zwaar. Een bedrijf bouwt gewone hallen, de op een na lichtste klasse van vier (EXC2). Welk deel past?',
          options: ['Deel 2: voor zwaar werk', 'Deel 3: de middelste trede', 'Deel 4: voor heel licht werk', 'Geen: dit werk is te licht'],
          answer: 'Deel 3: de middelste trede',
          why: 'Een gewone hal vraagt meer dan een schuurtje, maar minder dan een brug. EN 1090-2 koppelt daarom EXC1 aan deel 4, EXC2 aan deel 3 en de twee zwaarste klassen aan deel 2. Let op: een lager nummer is hier strenger.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Een beheerst proces',
          teach: [
            'Een las kun je achteraf maar gedeeltelijk controleren: ook NDO ziet niet alles. Daarom eisen de lasnormen dat het hele proces beheerst is. ISO 3834 beschrijft die kwaliteitseisen voor smeltlassen (lassen door te smelten, zoals MAG en TIG) in drie niveaus: deel 2 uitgebreid, deel 3 standaard, deel 4 elementair. Deel 5 noemt de normen die erbij horen.\n\nHet gaat om alles rond de las: contractbeoordeling, ontwerp, personeel, apparatuur en onderhoud, lasmethoden, opslag van toevoegmateriaal, inspectie, afwijkingen, kalibratie en traceerbaarheid.',
          ],
          why: [
            'Een las is achteraf maar deels te controleren, dus de kwaliteit moet uit het proces komen. De norm beschrijft daarom alles rond de las, van contract en personeel tot apparatuur, lasmethoden en traceerbaarheid.',
          ],
          simpler: [
            'Een bierbrouwer kan niet in elke fles kijken, dus let de brouwerij op de gist, de temperatuur en de schone tanks. Zo kan een las achteraf maar deels worden gecontroleerd, en daarom eisen normen dat het hele proces eromheen goed geregeld is.',
          ],
          ask: ['r3'],
        },
        {
          id: 'classes',
          title: 'Uitvoeringsklasse en ISO 3834',
          teach: [
            'In de staalbouw hangt het niveau aan de uitvoeringsklasse uit EN 1090-2, van EXC1 tot EXC4: hoe streng de eisen aan een constructie zijn. EXC1 vraagt ISO 3834 deel 4, EXC2 deel 3, EXC3 en EXC4 deel 2.\n\nEN 1090-1 regelt de CE-markering van dragende staalconstructies. Een aangewezen instantie certificeert de fabrieksproductiecontrole van de staalbouwer: zijn eigen systeem dat zorgt dat elk product aan de specificatie voldoet. Zonder dat certificaat geen CE-markering.',
          ],
          why: [
            'Een zwaarder belaste constructie vraagt strengere beheersing, dus een hogere uitvoeringsklasse koppelt aan een uitgebreider deel van ISO 3834. De CE-markering hangt aan een gecertificeerd systeem van fabrieksproductiecontrole.',
          ],
          simpler: [
            'Een zwemdiploma wordt zwaarder naarmate het water dieper is, en bij het diepste bad is het strengste diploma nodig. Zo vraagt een zwaarder belaste staalconstructie een hogere uitvoeringsklasse en een uitgebreider deel van de lasnorm.',
          ],
          pictures: [
            {
              id: 'eng.joining.weldsystem.classes',
              alt: 'Tabel met de uitvoeringsklasse en het deel van ISO 3834 dat erbij hoort: EXC1 deel 4, EXC2 deel 3, EXC3 en EXC4 deel 2.',
            },
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'coordinator',
          title: 'De lascoördinator',
          teach: [
            'De spil is de lascoördinator, de persoon die verantwoordelijk is voor alles wat met lassen te maken heeft. ISO 14731 kent drie niveaus van kennis: uitgebreid, specifiek en basis. In de praktijk horen daar de diploma’s van het IIW (International Institute of Welding) bij: IWE (International Welding Engineer), IWT (technoloog) en IWS (specialist).\n\nEN 1090-2 bepaalt per uitvoeringsklasse, staalsoort en plaatdikte welk niveau nodig is: hoe zwaarder de klasse en hoe dikker of sterker het staal, hoe hoger.',
          ],
          why: [
            'Lasmethoden, certificaten, inspectie en afwijkingen hangen van elkaar af, dus een gat in één breekt de keten. Eén persoon die ze allemaal kent ziet waar het breekt, en zwaardere klassen vragen meer van die kennis.',
          ],
          simpler: [
            'Een kapitein is verantwoordelijk voor alles aan boord, van de lading tot de bemanning, maar hoeft niet alles zelf te doen. Zo is een lascoördinator verantwoordelijk voor alles wat met lassen te maken heeft, op een niveau dat bij de klasse past.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'manager',
          title: 'Wat een hogere klasse kost',
          teach: [
            'Wat een manager weegt: een hogere klasse opent nieuwe markten, zoals bruggen en zwaar belaste constructies. Maar ze vraagt een uitgebreider systeem, een coördinator op hoger niveau, strengere kwaliteitsniveaus en meer NDO. Dat moet in elke offerte zitten.\n\nVragen die je stelt: in welke uitvoeringsklasse werken we, wie is de lascoördinator en op welk niveau, wanneer was de laatste audit, en worden lassercertificaten en lasmethoden actueel gehouden?',
          ],
          why: [
            'Elke stap omhoog in klasse zet meer eisen aan: een uitgebreider deel van ISO 3834, een hoger gekwalificeerde coördinator, strengere niveaus en meer NDO. Elke eis kost werk en uren, en een offerte moet die dekken.',
          ],
          simpler: [
            'Een aannemer die een grotere klus aanneemt, heeft meer vergunningen en betere mensen nodig en rekent dat in de offerte. Zo kost een hogere uitvoeringsklasse meer systeem en toezicht, en dat moet de klant in de prijs terugzien.',
          ],
          ask: ['r6'],
        },
        {
          id: 'bridge',
          title: 'Een loopbrug in EXC3',
          example: {
            kind: 'faded',
            text: 'Een staalbouwer met 14 lassers werkt in EXC2, met ISO 3834-3 en een lascoördinator op specifiek niveau. Een klant vraagt een loopbrug in EXC3. Elk lassercertificaat volgens ISO 9606-1 moet elke 6 maanden door de coördinator bevestigd worden.',
            ask: 'Wat verandert er in het systeem, en hoeveel bevestigingen tekent de coördinator per jaar?',
            reveal: 'Het systeem moet naar ISO 3834-2, met een nieuwe audit door de certificerende instantie. De lassen gaan in de regel naar kwaliteitsniveau B, met meer NDO. Voor dikke of sterke staalsoorten is een coördinator op uitgebreid niveau nodig, een IWE, in dienst of ingehuurd. Bevestigingen: 14 lassers × 2 per jaar = 28 handtekeningen, plus de certificaten die aan verlenging toe zijn. Reken dat mee in de offerte voor de brug.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “EXC3 is niet alleen een strengere tekening. Dat is 3834-2, een IWE achter de schermen en een auditor die je hele administratie doorloopt.”',
      recall: [
        {
          q: 'Bij een staalbouwer let de lascoördinator erop dat het lassen volgens de regels gaat. Er komen lassers bij. Waarom krijgt hij het daardoor drukker?',
          options: [
            'Hij moet hun certificaten regelmatig aftekenen',
            'Hij moet de moeilijke lassen zelf uitvoeren',
            'Voor meer lassers gelden strengere regels',
            'Hij moet de lassers in de ploeg opleiden',
          ],
          answer: 'Hij moet hun certificaten regelmatig aftekenen',
          why: 'Een lasser mag alleen lassen waar zijn certificaat voor geldt. De coördinator bevestigt met vaste tussenpozen dat elke lasser dat werk nog echt doet. Zonder die handtekening verloopt het certificaat. Zelf lassen of opleiden hoort niet bij zijn rol.',
        },
        {
          q: 'Een constructiebedrijf wil aan een stadion meebouwen en kiest een deel van ISO 3834, de norm voor laskwaliteit. Welk deel stelt de strengste eisen?',
          hint: 'Lees wat er achter elk deel staat, en ga niet af op het nummer.',
          options: [
            'Deel 4: elementair',
            'Deel 3: standaard',
            'Deel 2: uitgebreid',
            'Deel 5: normenlijst',
          ],
          answer: 'Deel 2: uitgebreid',
          why: 'Let op: het laagste nummer is het strengst. Deel 2 vraagt het meest, zoals onderzoek van materiaal en bewijs van elke stap. Het hoort bij zwaar werk zoals bruggen en stadions (EXC3 en EXC4). Deel 5 noemt alleen welke andere normen erbij horen.',
        },
        {
          q: 'Een staalbouwer verkoopt dragende balken in de EU. Met het CE-teken laat hij zien dat hij zijn balken steeds volgens dezelfde beheerste werkwijze maakt en controleert. Wat heeft hij daarvoor nodig?',
          options: [
            'Een klant die de tekeningen heeft goedgekeurd',
            'Een tekening waar de klasse van het werk op staat',
            'Een röntgenfoto van de lassen in die balken',
            'Een certificaat voor de controle in zijn fabriek',
          ],
          answer: 'Een certificaat voor de controle in zijn fabriek',
          why: 'Eén goede balk bewijst niet dat de volgende ook goed is. Daarom kijkt een aangewezen instantie van buiten naar de hele werkwijze in de fabriek. Die heet de fabrieksproductiecontrole. Zonder dat certificaat mag het CE-teken er niet op.',
        },
        {
          q: 'Een lasbedrijf wil zijn lassen pas onderzoeken als ze klaar zijn, met geluid en röntgen. De lasnormen vinden dat niet genoeg: ze eisen ook een getest recept en een gekeurde lasser. Waarom?',
          options: [
            'Omdat zo’n onderzoek de las een beetje zwakker maakt',
            'Omdat zo’n onderzoek fouten in de las kan missen',
            'Omdat afgekeurde lassen niet meer te repareren zijn',
            'Omdat een las pas na maanden te onderzoeken is',
          ],
          answer: 'Omdat zo’n onderzoek fouten in de las kan missen',
          why: 'Geluid en röntgen zien niet iedere plek die niet goed vastzit. Een goede uitslag bewijst dus niet dat de las goed is, en daarom moet ook elke stap vooraf kloppen. Een trekproef maakt een las wel kapot, maar geluid en röntgen laten hem heel. Repareren kan vaak nog.',
        },
        {
          q: 'Een staalbouwer moet iemand aanwijzen als lascoördinator. De directeur wil zijn beste lasser nemen. Wat klopt er over deze rol? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het moet de lasser zijn die het mooiste werk levert',
            'Deze persoon is verantwoordelijk voor alles rond het lassen in het bedrijf',
            'De kennis van een beginnende lasser is genoeg',
            'Hoeveel kennis nodig is, hangt af van het soort bouwwerk, het staal en de dikte',
          ],
          answers: [
            'Deze persoon is verantwoordelijk voor alles rond het lassen in het bedrijf',
            'Hoeveel kennis nodig is, hangt af van het soort bouwwerk, het staal en de dikte',
          ],
          why: 'De coördinator zorgt dat methode, lassers en controle kloppen. Daarvoor heb je kennis van lassen nodig, niet per se de vaste hand van de beste lasser. Hoe zwaarder het bouwwerk en hoe dikker of sterker het staal, hoe hoger het niveau dat gevraagd wordt.',
        },
        {
          q: 'Een staalbouwer wil een offerte maken voor een stadion. Hij weet dat daar strengere eisen gelden dan voor zijn loodsen, maar niet welke. Wat is de beste eerste stap?',
          options: [
            'Zijn lascoördinator voor een hoger diploma inschrijven',
            'Nagaan welke uitvoeringsklasse voor het stadion geldt',
            'Zijn lassers opnieuw laten keuren voor dikker staal',
            'Een ruime post voor extra lasonderzoek in de offerte zetten',
          ],
          answer: 'Nagaan welke uitvoeringsklasse voor het stadion geldt',
          why: 'De uitvoeringsklasse zegt hoe streng de eisen zijn. Daaruit volgt welk kwaliteitssysteem, welk niveau van de coördinator en hoeveel lasonderzoek nodig is. Een hoger diploma, een nieuwe keuring of een extra post kan daarna de goede stap zijn. Nu weet je nog niet of het nodig is.',
        },
        {
          q: 'Een staalbouwer maakt twee offertes voor evenveel staal: een loods en een tribune. Voor de tribune geldt een hogere uitvoeringsklasse, omdat een breuk daar erger is. Waarom kost die meer?',
          options: [
            'Er hoort meer kwaliteitswerk en lasonderzoek bij',
            'De staalprijs stijgt zodra de klasse hoger is',
            'Lassers vragen meer loon voor een hogere klasse',
            'De klant betaalt de keuring van de norm zelf',
          ],
          answer: 'Er hoort meer kwaliteitswerk en lasonderzoek bij',
          why: 'Bij een hogere klasse legt het bedrijf meer vast, heeft het een hoger opgeleide lascoördinator nodig en laat het meer lassen onderzoeken. Dat kost uren en geld, dus het hoort in de offerte.',
        },
      ],
      practice: [
        {
          q: 'EN 1090 deelt staalconstructies in klassen in, van EXC1 (licht) omhoog. ISO 3834 gaat over laskwaliteit in een bedrijf: hoe lager het deelnummer, hoe strenger. Wat hoort bij elke klasse, en wat vraagt het CE-teken?',
          kind: 'match',
          pairs: [
            ['EXC1', 'Deel 4: elementair'],
            ['EXC2', 'Deel 3: standaard'],
            ['EXC3', 'Deel 2: uitgebreid'],
            ['CE-markering', 'Een gecertificeerde fabrieksproductiecontrole'],
          ],
          why: 'Hoe erger de gevolgen van een breuk, hoe zwaarder de klasse, en hoe meer eisen aan het lassen. Het deelnummer loopt daarbij omlaag: deel 4 vraagt het minst, deel 2 het meest. Het CE-teken staat daar los van en gaat over de fabriek als geheel.',
        },
      ],
      situation: {
        scene: 'De directeur van een staalbouwer in EXC2 wil inschrijven op een brugproject in EXC3. “We lassen toch al goed, dat is gewoon wat meer controle.”',
        ask: 'Wat vraag je?',
        model: 'EXC3 vraagt meer van ons systeem: ISO 3834-2 in plaats van deel 3, met een nieuwe audit. Heeft onze lascoördinator het vereiste niveau voor deze staalsoort en diktes, of hebben we een IWE nodig? Kwaliteitsniveau B en meer NDO kosten lastijd en reparaties. Kunnen we de extra kosten en de doorlooptijd van de certificering naast de waarde van het project leggen voordat we inschrijven?',
        rubric: [
          'Noemt de overstap naar ISO 3834-2 en de audit',
          'Vraagt naar het niveau van de lascoördinator',
          'Zet de extra kosten naast de waarde van het project',
        ],
      },
      sayIt: 'Leg een directeur in 60 seconden uit wat ISO 3834 en EN 1090 van een lasbedrijf vragen.',
      terms: [
        {
          term: 'ISO 3834',
          def: 'Norm voor kwaliteitseisen bij smeltlassen, in niveaus: deel 2 uitgebreid, deel 3 standaard, deel 4 elementair.',
        },
        {
          term: 'CE-markering',
          def: 'Verklaring dat een product aan de Europese eisen voldoet; voor dragend staal via EN 1090-1.',
        },
        {
          term: 'Aangewezen instantie',
          def: 'Door de overheid erkende certificerende instelling die onder meer de fabrieksproductiecontrole keurt.',
        },
        {
          term: 'Fabrieksproductiecontrole',
          def: 'Het eigen systeem van een fabrikant dat zorgt dat elk product aan de specificatie voldoet; gecertificeerd voor CE-markering.',
        },
        {
          term: 'IWE',
          def: 'International Welding Engineer: IIW-diploma op het hoogste niveau van lascoördinatie.',
        },
      ],
    },
  ],
};
