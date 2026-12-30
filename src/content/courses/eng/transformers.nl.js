// eng.transformers (NL): Transformatoren en kabels, als 4 onderwerpen × 4 niveaus: de transformator (werking, netstation, verliezen, spanning), belasting en conditie (veroudering, belasten, DGA, health index), kabels (soorten, storingen, diagnose, belastbaarheid), aansluitingen en levering (aansluitproces, standaardisatie, inkoop, de vervangingsgolf).
export default {
  lessons: [
    // Onderwerp: De transformator
    {
      id: 'eng.transformers.principle',
      gist: 'Een transformator zet spanning om via de wikkelverhouding; het vermogen blijft bijna gelijk, dus bij lagere spanning loopt evenredig meer stroom.',
      figure: 'eng.transformers.load',
      film: 'eng.transformers.principle',
      title: 'Hoe een transformator werkt',
      pre: [
        {
          q: 'Een netbeheerder brengt stroom met 10.000 volt naar de wijk. Pas daar maakt een transformator er 400 volt van. Waarom niet de hele weg op 400 volt?',
          options: ['Bij hoge spanning gaat de stroom sneller, dus hij is eerder in de wijk', 'Bij hoge spanning maakt de transformator in de wijk extra vermogen', 'Bij 400 volt zou de kabel een veel dikkere isolatie nodig hebben', 'Bij hoge spanning is minder stroom nodig, dus kan de kabel dunner'],
          answer: 'Bij hoge spanning is minder stroom nodig, dus kan de kabel dunner',
          why: 'Vermogen is spanning maal stroom. Voor hetzelfde vermogen loopt er bij 10.000 volt zo’n 25 keer minder stroom dan bij 400 volt. Minder stroom geeft minder warmte, dus is een dunnere kabel genoeg. De transformator zelf maakt geen vermogen.',
        },
      ],
      parts: [
        {
          id: 'ratio',
          title: 'Wikkelingen en wikkelverhouding',
          film: true,
          teach: [
            'Een transformator zet de ene wisselspanning om in een andere. Hij heeft twee spoelen van draad, de wikkelingen (windings), van koper of aluminium, om een ijzeren kern. Wisselstroom in de eerste wikkeling maakt een wisselend magnetisch veld in de kern, dat een spanning opwekt in de tweede wikkeling.\n\nDe wikkelverhouding, het aantal windingen van de ene wikkeling gedeeld door dat van de andere, bepaalt de spanningsverhouding. Het vermogen blijft bijna gelijk, dus bij een 10 kV/400 V-transformator gaat de spanning 25 keer omlaag en de stroom 25 keer omhoog.',
          ],
          why: [
            'Een wisselend magnetisch veld wekt in elke winding evenveel spanning op. Meer windingen geven dus meer spanning. Er komt geen extra energie bij, dus wat je aan spanning wint, verlies je aan stroom.',
          ],
          simpler: [
            'Denk aan de versnellingen van een fiets. Trap je op een groot voorwiel en loopt de ketting naar een klein achterwiel, dan draait dat achterwiel snel maar heb je weinig kracht over. Andersom heb je veel kracht en draait het langzaam. Een transformator ruilt zo spanning tegen stroom.',
          ],
          ask: ['r1'],
        },
        {
          id: 'rating',
          title: 'Waarom kVA, en welke stroom',
          teach: [
            'Het vermogen van een transformator staat in kVA, kilovoltampère: spanning maal stroom. Een netstation (secondary substation), het kleine station dat het middenspanningsnet (MS, 10 kV) omzet naar 400 V laagspanning (LS) voor een paar straten, heeft meestal 250, 400 of 630 kVA. Een transformator van 150 kV naar 10 of 20 kV is tientallen MVA.\n\nHet vermogen blijft gelijk, dus lage spanning betekent grote stroom: 400 kVA is zo’n 577 A op 400 V maar 23 A op 10 kV. Daarom dikke LS-kabels.',
          ],
          why: [
            'De spanning verwarmt de kern en de stroom de wikkelingen. Daarom geeft de fabrikant spanning maal stroom op, in kVA, en niet in kW. Voor hetzelfde vermogen hoort bij lage spanning meer stroom, dus dikker koper.',
          ],
          simpler: [
            'Zie een waterleiding. Hetzelfde vermogen kan met hoge druk door een dun buisje, of met lage druk door een dikke pijp. Het netstation zet de druk omlaag voor de woonstraat. Daarom moeten de buizen daar, de laagspanningskabels, veel dikker zijn.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'losses',
          title: 'Verliezen die nooit stoppen',
          teach: [
            'De verliezen zijn klein, maar stoppen nooit. Nullastverliezen gaan verloren in de ijzeren kern zodra de transformator onder spanning staat, dag en nacht, ook als niemand stroom gebruikt. Belastingverliezen gaan verloren in de wikkelingen en groeien met het kwadraat van de belasting: bij halve last een kwart.\n\nEen nieuwe 630 kVA-transformator mag hoogstens 0,54 kW verliezen bij nullast en 4,6 kW bij vollast: een rendement (efficiency) van zo’n 99%. Over duizenden stations telt dat op, dus Europese ecodesign-regels begrenzen die verliezen.',
          ],
          why: [
            'In de kern keert het magnetische veld steeds om, en elke omkering kost wat energie. In het koper warmt de stroom de wikkelingen op, met het kwadraat van de stroom: dubbele stroom geeft viermaal zoveel warmte.',
          ],
          simpler: [
            'Zie een auto die bij het stoplicht stationair draait: de motor gebruikt brandstof terwijl je niet rijdt. Dat is het nullastverlies van de kern. Ga je rijden, dan komt er extra verbruik bij, en dat stijgt steeds sneller naarmate je harder rijdt, zoals de belastingverliezen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'nameplate',
          title: 'Olie, koeling en typeplaatje',
          teach: [
            'De meeste distributietransformatoren bevatten minerale olie, die isoleert en warmte afvoert. Koelklasse ONAN betekent oil natural, air natural: warme olie stijgt op, koelt af in de koelribben (fins) en zakt weer, zonder pompen of ventilatoren.\n\nTer plaatse hoor je een brom van 100 Hz, twee keer de netfrequentie. Code Dyn5 op het typeplaatje betekent: 10 kV-spoelen in driehoek (elk tussen twee fasen), 400 V-spoelen in ster (elk van een fase naar een gezamenlijke nul, dus 230 V). Zo is de wikkelverhouding per spoel 10.000 / 230 ≈ 43, niet 25.',
          ],
          why: [
            'Olie isoleert beter dan lucht en voert warmte af: warme olie is lichter, stijgt op, koelt af in de ribben en zakt weer. De brom ontstaat doordat het ijzer van de kern met het wisselende veld meetrilt.',
          ],
          whyMore: [
            'In een ster staat elke spoel over de spanning tussen fase en nul, 230 V. In een driehoek staat elke spoel over de spanning tussen twee fasen, 10 kV. Daarom wijkt de verhouding per spoel af van de verhouding tussen de lijnspanningen.',
          ],
          simpler: [
            'Zie een pan soep op een laag pitje: de warme soep stijgt in het midden, koelt aan de rand af en zakt weer, zonder dat je roert. De olie in een transformator doet dat zelf, en de ribben geven de warmte aan de lucht af. De brom is het ijzer dat meetrilt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'taps',
          title: 'De aftakschakelaar',
          teach: [
            'Een aftakschakelaar (tap changer) schakelt tussen aftakkingen, extra aansluitpunten op de wikkeling, om de verhouding te veranderen in stappen van meestal 2,5%, vaak over vijf standen. Bij een netstationtransformator mag dat alleen spanningsloos. Transformatoren in onderstations hebben een regelschakelaar die de MS-spanning automatisch regelt, onder belasting.\n\nTypische fouten: een aftakking die jaren verkeerd staat, oververhitting door overbelasting, vocht in de olie. Een scherpe vraag: “Op welke stand staat hij, en wanneer is dat voor het laatst gecontroleerd?”',
          ],
          why: [
            'Een extra aftakking verandert hoeveel windingen meedoen, dus de verhouding en de spanning. Tijdens het omschakelen mag de stroom niet stoppen of kortsluiten. Een kleine transformator schakelt daarom spanningsloos om, een grote gebruikt een dure schakelaar voor onder belasting.',
          ],
          simpler: [
            'Zie een riem met gaatjes: je kiest een ander gaatje en de maat verandert een klein stukje. Zo kiest de aftakschakelaar een ander punt op de wikkeling, en de spanning verandert een stapje. Bij een gewoon netstation moet daarvoor de stroom uit, bij een groot station gaat het terwijl alles doorloopt.',
          ],
          example: {
            kind: 'worked',
            text: 'Een netstation van 400 kVA in een straat vol zonnepanelen. Op zonnige dagen loopt de spanning aan het eind van de LS-kabels op tot 252 V, vlak bij de grens van 253 V (230 V + 10%), en vallen omvormers uit, de kastjes die de gelijkstroom van de panelen omzetten in wisselstroom. De aftakschakelaar staat in de middenstand.\n\nDe netbeheerder zet hem één stap, 2,5%, lager: de LS-spanning daalt zo’n 6 V (2,5% van 230 V), naar rond de 246 V aan het eind van de kabels. Daarvoor moet de transformator een paar minuten spanningsloos, dus alle klanten op het station krijgen een geplande korte onderbreking en vooraf een brief.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Zet die trafo één aftakking lager. Met al die panelen zit hij ’s zomers te hoog.”',
      recall: [
        {
          q: 'Een transformator maakt van 10.000 volt 400 volt: 25 keer zo weinig. Het vermogen blijft bijna gelijk. Wat gebeurt er met de stroom?',
          options: ['Aan de kant van 400 volt loopt zo’n 25 keer meer stroom', 'Aan beide kanten loopt evenveel stroom', 'Aan de kant van 10.000 volt loopt zo’n 25 keer meer stroom', 'Aan de kant van 400 volt loopt zo’n 625 keer meer stroom'],
          answer: 'Aan de kant van 400 volt loopt zo’n 25 keer meer stroom',
          hint: 'Vermogen is spanning maal stroom, en tussen de twee kanten gaat er bijna niets van verloren. Begin daar.',
          why: 'Vermogen is spanning maal stroom. Wordt de spanning 25 keer kleiner en blijft het vermogen gelijk, dan moet de stroom 25 keer groter worden. Daarom zitten er aan de kant van 400 volt veel dikkere koperen staven.',
        },
        {
          q: 'Een transformator maakt van 230 volt uit het stopcontact 23 volt. Iemand sluit er een accu van 12 volt op aan, die gelijkstroom geeft. Wat komt er aan de andere kant uit?',
          options: ['Niets, want de draden van beide kanten raken elkaar niet', 'Niets, want bij gelijkstroom staat het magneetveld stil', '1,2 volt, want de verhouding tussen de draden blijft gelijk', '1,2 volt, want het ijzer geeft de stroom van de accu door'],
          answer: 'Niets, want bij gelijkstroom staat het magneetveld stil',
          hint: 'Bedenk wat er in de kern moet gebeuren voordat de tweede wikkeling spanning krijgt.',
          why: 'Pas als het magneetveld verandert, komt er aan de andere kant spanning. Stroom uit het stopcontact gaat op en neer, een accu niet. De draden hoeven elkaar niet te raken. Doe dit niet na, het is gevaarlijk: de stroom kan hoog oplopen, en bij het losmaken kan een spanningspiek ontstaan.',
        },
        {
          q: 'Op een transformator staat “ONAN”: Oil Natural, Air Natural. Dat zegt hoe hij gekoeld wordt. Hoe raakt deze transformator zijn warmte kwijt?',
          hint: 'Er staat twee keer “natural”: één keer bij de olie, één keer bij de lucht.',
          options: ['Pompen duwen de olie rond en ventilatoren blazen lucht', 'Olie en lucht stromen vanzelf, zonder pomp of ventilator', 'Er zit geen olie in, de lucht koelt het koper direct', 'Een pomp duwt de olie rond, de lucht stroomt vanzelf'],
          answer: 'Olie en lucht stromen vanzelf, zonder pomp of ventilator',
          why: '“Natural” betekent hier: het gaat vanzelf. Warme olie stijgt op, koelt af langs de wand en zakt weer. Er is niets dat kan vastlopen, en daarom past dit goed bij een transformator waar bijna nooit iemand komt.',
        },
        {
          q: 'In de koperdraad van een transformator gaat energie verloren als warmte. Vandaag levert hij half zoveel stroom als hij aankan. Hoeveel gaat er in het koper verloren, vergeleken met vol gebruik?',
          options: ['Evenveel', 'De helft', 'Een kwart', 'Twee keer zoveel'],
          answer: 'Een kwart',
          why: 'Het verlies in het koper (het belastingverlies) groeit met de stroom maal zichzelf. De helft maal de helft is een kwart. Andersom werkt het ook: bij twee keer zoveel stroom is het verlies vier keer zo groot. Daarom wordt een drukke transformator zo snel heet.',
        },
        {
          q: 'Op het gegevensblad van een transformator staan vier woorden. Wat betekenen ze?',
          kind: 'match',
          pairs: [
            ['Dyn5', 'Hoe de koperdraden binnenin met elkaar verbonden zijn'],
            ['Nullastverlies', 'Energie die verloren gaat zolang hij aanstaat, ook zonder klanten'],
            ['Belastingverlies', 'Energie die extra verloren gaat als klanten stroom gebruiken'],
            ['Aftakschakelaar', 'Hiermee zet je de spanning een stapje hoger of lager'],
          ],
          why: '“Nullast” betekent dat niemand stroom gebruikt; toch blijft de ijzeren kern dan energie kosten. “Belasting” is het verbruik van klanten: hoe drukker, hoe meer warmte in het koper. Dyn5 is een code die moet kloppen als je twee transformatoren met elkaar verbindt.',
        },
        {
          q: 'In een netstation (transformatorhuisje) langs de straat maakt een transformator van 10.000 volt 400 volt voor de huizen. Wat klopt er over hem? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Aan de kant van 400 volt loopt veel meer stroom', 'Er komt bijna evenveel vermogen uit als erin gaat', '’s Nachts, zonder verbruik, verliest hij geen energie', 'Zijn kern is van massief koper, niet van ijzer', 'Hij bromt zachtjes, ook als er niets mis is'],
          answers: ['Aan de kant van 400 volt loopt veel meer stroom', 'Er komt bijna evenveel vermogen uit als erin gaat', 'Hij bromt zachtjes, ook als er niets mis is'],
          why: 'Lagere spanning bij hetzelfde vermogen betekent meer stroom. De kern is van ijzer, want dat geleidt het magneetveld goed. Dat veld gaat dag en nacht heen en weer. Daardoor bromt hij, en daardoor verliest hij ook ’s nachts wat energie. Die brom is vooral een toon van 100 hertz: twee keer de netfrequentie.',
        },
      ],
      practice: [
        {
          q: 'Aan het eind van een lange straat is de spanning op winteravonden te laag. De transformator kan een stand hoger (met de aftakschakelaar), maar moet daarvoor even uit. Wat doe je eerst?',
          options: ['Meten hoe laag het wordt, en dan de stap plannen en klanten waarschuwen', 'Vandaag nog een stand hoger zetten: het is zo gebeurd', 'Een grotere transformator plaatsen, want die geeft een hogere spanning', 'De klanten vragen om op winteravonden minder stroom te gebruiken'],
          answer: 'Meten hoe laag het wordt, en dan de stap plannen en klanten waarschuwen',
          why: 'Een stand hoger geldt ook in de zomer, als zonnepanelen de spanning al omhoog duwen. Zonder meting ruil je misschien het ene probleem voor het andere. En omdat de transformator uit moet, zitten al zijn klanten even zonder stroom. Dat kondig je aan.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een teamleider klaagt dat het omzetten van de aftakschakelaar van netstationtransformatoren “een heel planningsproces” kost, voor een klus van twee minuten.',
        ask: 'Wat vraag je om te begrijpen waarom?',
        model: 'Moet de transformator spanningsloos om de aftakking om te zetten? Zo ja, dan krijgt elke klant op het station een korte onderbreking. Die moet aangekondigd worden, en misschien moet je een deel van de belasting naar een ander station omschakelen. Dan is de echte vraag hoe we die klussen bundelen, bijvoorbeeld met ander gepland werk op hetzelfde station, en niet of de planning te traag is.',
        rubric: [
          'Vraagt of de transformator spanningsloos moet voor het omzetten',
          'Koppelt het aan onderbrekingen en aankondigingen voor klanten',
          'Stelt voor te bundelen met ander gepland werk',
        ],
      },
      sayIt: 'Leg een nieuw projectlid in 60 seconden uit wat een transformator doet en waarom zijn vermogen in kVA wordt opgegeven.',
      terms: [
        { term: 'Wikkelverhouding', def: 'Aantal windingen van de ene wikkeling gedeeld door dat van de andere; bepaalt de spanningsverhouding.' },
        { term: 'Nullastverliezen', def: 'IJzerverliezen die er zijn zodra de transformator onder spanning staat, ook zonder belasting.' },
        { term: 'Belastingverliezen', def: 'Koperverliezen die groeien met het kwadraat van de belasting.' },
        { term: 'ONAN', def: 'Oil natural, air natural: passieve koeling van een oliegevulde transformator.' },
        { term: 'Aftakschakelaar', def: 'Schakelaar die de wikkelverhouding in kleine stappen (meestal 2,5%) aanpast om de spanning te corrigeren; bij distributietransformatoren alleen spanningsloos.' },
        { term: 'Regelschakelaar', def: 'Aftakschakelaar op een onderstationtransformator die de spanning automatisch regelt, onder belasting.' },
      ],
    },
    {
      id: 'eng.transformers.station',
      gist: 'Een netstation bestaat uit MS-installatie, transformator en LS-rek, en je dimensioneert op de avondpiek met gelijktijdigheid, niet op de som van alle hoofdzekeringen.',
      title: 'Binnen in een netstation',
      pre: [
        {
          q: 'Een nieuwe wijk krijgt 180 huizen. Op de drukste avond gebruikt een huis gemiddeld 3 kVA. Je kunt kiezen uit vier maten transformator. Welke past het beste?',
          options: ['250 kVA', '630 kVA', '1.000 kVA', '400 kVA'],
          answer: '630 kVA',
          why: '180 keer 3 is 540 kVA. Een transformator van 400 is dan te klein. Die van 630 kan het aan en houdt wat ruimte over. Die van 1.000 kan het ook, maar je betaalt voor vermogen dat niemand gebruikt.',
        },
      ],
      parts: [
        {
          id: 'kiosk',
          title: 'Wat er in de kiosk zit',
          teach: [
            'Een netstation is het kleine gebouwtje of de kiosk waar de 10 kV-MS-ring wordt omgezet naar 400 V voor een paar straten. Erin zitten drie delen: de MS-installatie, meestal een RMU (ring main unit) met twee ringvelden en een transformatorveld; de transformator; en het LS-rek, het frame met een zekering voor elke uitgaande straatkabel.\n\nNederlandse netbeheerders hebben er tienduizenden, meestal van 400 of 630 kVA, en steeds vaker 1.000 kVA.',
            'Ter plaatse zie je een grijze kiosk met ventilatieroosters (louvres), die lucht doorlaten om de kiosk te koelen, en vaak een kastje dat de belasting meet: netstationmonitoring.',
          ],
          why: [
            'De RMU schakelt de MS-ring door en koppelt de transformator aan. Die zet de spanning om, en het LS-rek splitst de stroom in straatkabels met elk een eigen zekering, zodat een fout in één straat de andere niet raakt.',
            'Een transformator wordt warm en moet die warmte kwijt. Lucht die door de roosters stroomt, neemt haar mee naar buiten. Zijn de roosters dicht, dan blijft de warmte hangen en wordt het station steeds heter.',
          ],
          simpler: [
            'Zie een groepenkast in huis, maar dan voor een hele wijk. Aan de ene kant komt de stroom binnen via een hoofdschakelaar, in het midden staat de transformator die de spanning verlaagt, en aan de andere kant gaat de stroom via aparte zekeringen naar elke straat.',
            'Zie een kamer met een kachel: zet je ramen en deuren dicht, dan wordt het binnen steeds warmer, zet je een raam open, dan trekt de warme lucht weg. De roosters zijn de ramen van de kiosk. Het meetkastje laat zien hoe hard het station werkt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sizing',
          title: 'Dimensioneren op de avondpiek',
          teach: [
            'Dimensioneren begint bij de avondpiek, niet bij de som van alle hoofdzekeringen: woningen pieken niet tegelijk (gelijktijdigheid). Planners rekenen met een piek per woning na die correctie, zeg 1,5 tot 2 kVA voor een woning met cv-ketel, meer met een warmtepomp of elektrische auto.\n\n150 woningen van 2 kVA vragen 300 kVA: 400 kVA past. Met warmtepompen vraagt dezelfde straat bij 3,5 kVA al 525 kVA. Daarom krijgen standaardstations 630 kVA waar 400 zou volstaan.',
          ],
          why: [
            'Niet alle woningen pieken op hetzelfde moment: de een kookt, de ander is nog onderweg. Het station voelt alleen wat er op dat moment samen loopt, en dat ligt ver onder de som van alle hoofdzekeringen.',
          ],
          whyMore: [
            'Warmtepompen draaien bij kou in dezelfde straat tegelijk, en auto’s laden op dezelfde avonduren. Daardoor lopen de pieken meer gelijk op en wordt de piek per woning hoger.',
          ],
          simpler: [
            'Een kantine heeft stoelen voor een deel van het personeel, want niet iedereen zit op hetzelfde moment aan tafel. Je bouwt haar voor het drukste moment, niet voor alle medewerkers samen. Zo rekent een planner ook een wijk door: de avondpiek telt, niet alle hoofdzekeringen bij elkaar.',
          ],
          example: {
            kind: 'worked',
            text: 'Er komt een nieuwe straat van 220 woningen met warmtepompen en laadpalen. De planner rekent met zo’n 2,5 kVA per woning na gelijktijdigheid: 220 × 2,5 = 550 kVA. Een 400 kVA-transformator zou op koude avonden op zo’n 138% draaien; een 630 kVA-transformator op zo’n 87%, dus het wordt het standaardstation van 630 kVA.\n\nDe nominale LS-stroom is zo’n 909 A, verdeeld over zes straatkabels. Met uk = 4% is de kortsluitstroom bij het LS-rek zo’n 23 kA, dus rek en zekeringen worden daarop gecontroleerd.',
          },
          ask: ['r3', 'r0', 'c0'],
        },
        {
          id: 'impedance',
          title: 'Kortsluitspanning',
          teach: [
            'Op het typeplaatje staat de kortsluitspanning, uk (short-circuit impedance): de spanning, als deel van de nominale spanning, die vollaststroom door de transformator drijft als de LS-kant kortgesloten is. Gangbaar is 4% tot 630 kVA en 6% daarboven. Ze begrenst de kortsluitstroom aan de LS-kant op ruwweg de nominale stroom gedeeld door uk, dus bij 4% zo’n 25 keer de nominale stroom.\n\nEen 630 kVA-transformator met 4% geeft zo’n 23 kA op zijn klemmen, nog zonder kabelweerstand. Het LS-rek en de zekeringen moeten dat kunnen afschakelen.',
          ],
          why: [
            'De wikkelingen hebben zelf een impedantie, en bij een kortsluiting aan de LS-kant remt alleen die de stroom. Is 4% van de spanning genoeg voor de nominale stroom, dan geeft de volle spanning zo’n 25 keer die stroom.',
          ],
          simpler: [
            'Zie een trechter met een smalle hals: hoe snel je ook giet, er loopt maar zoveel doorheen als de hals toelaat. De eigen impedantie van de transformator is die hals. Is die ruim, dan loopt er bij een kortsluiting veel stroom, is die nauw, dan blijft het beperkt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'vector',
          title: 'Schakelgroep en parallel draaien',
          model: { id: 'eng.transformers.station.vector', after: 0 },
          teach: [
            'De schakelgroep (vector group), zoals Dyn5, zegt hoe de wikkelingen geschakeld zijn: D voor de MS-kant in driehoek, y voor de LS-kant in ster, n voor de uitgevoerde nul (neutral), 5 voor een faseverschuiving van 5 × 30° = 150°. Door die nul krijgt elke woning 230 V tussen fase en nul. Twee transformatoren kunnen alleen parallel als schakelgroep en verhouding gelijk zijn. Ook de kortsluitspanning moet dicht bij elkaar liggen, anders delen ze de last scheef.',
          ],
          why: [
            'Hoe de wikkelingen geschakeld zijn, bepaalt hoeveel de fase tussen MS en LS draait. Twee transformatoren op dezelfde rail met een andere fasedraaiing of verhouding hebben een spanningsverschil, dus er loopt stroom tussen hen, ook zonder belasting.',
          ],
          simpler: [
            'Zie roeiers die samen een boot voortbewegen. Roeien ze in de maat en even krachtig, dan werken ze samen. Loopt de een achter of is de ander veel sterker, dan werkt de een tegen de ander. Transformatoren die parallel draaien moeten dus in de maat lopen en passende kracht hebben.',
          ],
          ask: ['r2'],
        },
        {
          id: 'trouble',
          title: 'Typische fouten en scherpe vragen',
          teach: [
            'Typische fouten: een kiosk die ’s zomers te heet wordt omdat de roosters dichtzitten, een LS-zekering die op een koude avond doorslaat omdat het station te klein is, water in de kabelkelder. Experts zijn het oneens of je overal naar grotere transformatoren gaat, of naar meer, kleinere stations dicht bij de woningen: kortere LS-kabels geven minder spanningsval.\n\nEen scherpe vraag: “Wat was de piek van dit station afgelopen winter, als deel van zijn vermogen?”',
          ],
          why: [
            'Dichte roosters houden de warmte vast. Een zekering smelt door bij meer stroom dan waarvoor die is gemaakt, en die piek komt op koude avonden. Een lange LS-kabel verliest meer spanning, dus kleinere stations dichterbij helpen.',
          ],
          simpler: [
            'Zie een stekkerdoos waar te veel op zit aangesloten: de zekering slaat door als het te veel wordt. Een station is zo’n stekkerdoos voor een hele wijk, en op een koude avond hangt iedereen tegelijk aan. Zitten de roosters dicht, dan blijft ook de warmte hangen.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Zet er een 630 in, Dyn5, vier procent. Het LS-rek neemt zes kabels.”',
      recall: [
        {
          q: 'Een netstation (transformatorhuisje) langs de straat krijgt een transformator met 2,5 keer zoveel vermogen. De spanning naar de huizen blijft 400 volt. Wat betekent dat voor de kabels en zekeringen naar de huizen?',
          options: ['Er kan 2,5 keer meer stroom lopen, dus controleer of ze dat aankunnen', 'Niets, want die kabels hangen af van de kant met 10.000 volt', 'De spanning wordt 2,5 keer hoger, dus ze hebben dikkere isolatie nodig', 'Er loopt minder stroom, want het vermogen wordt over meer kabels verdeeld'],
          answer: 'Er kan 2,5 keer meer stroom lopen, dus controleer of ze dat aankunnen',
          hint: 'De spanning blijft 400 V. Vraag je af wat er dan anders moet zijn om meer vermogen door te laten.',
          why: 'Vermogen is spanning maal stroom. De spanning blijft gelijk, dus het extra vermogen komt als extra stroom. Een zekering of kabel die voor de oude transformator groot genoeg was, kan nu te klein zijn en te heet worden.',
        },
        {
          q: 'Een transformator wordt vervangen door een grotere van hetzelfde soort. Vlak erachter ontstaat kortsluiting. Hoeveel stroom loopt er dan, vergeleken met de oude transformator?',
          options: ['Evenveel, want de spanning blijft 400 volt', 'Minder, want een grotere heeft meer weerstand', 'Evenveel, want beide zijn van hetzelfde soort', 'Meer, want een grotere kan ook meer stroom leveren'],
          answer: 'Meer, want een grotere kan ook meer stroom leveren',
          why: 'Hoe groter de transformator, hoe meer stroom hij bij kortsluiting door de fout jaagt, als de uk (kortsluitspanning) gelijk is. Van 400 naar 630 kVA is dat ruim anderhalf keer zoveel. Controleer dus of de zekeringen en schakelaars die hogere stroom kunnen afbreken.',
        },
        {
          q: 'Op een transformator voor een woonwijk staat “Dyn5”. Dat is een code voor hoe hij binnenin is aangesloten. De letter n staat voor “nul”. Wat betekent die n voor de huizen?',
          options: ['De stroom naar hun meterkast loopt via een weerstand', 'Er gaat een nuldraad mee, zodat ze 230 volt krijgen', 'De spanning voor hun straat kan niet worden bijgesteld', 'De transformator heeft geen verbinding met hun straat'],
          answer: 'Er gaat een nuldraad mee, zodat ze 230 volt krijgen',
          why: 'In je stopcontact zitten een fase en een nul. Tussen die twee staat 230 volt. Tussen twee fasen staat 400 volt. Zonder nuldraad vanaf de transformator zou een gewoon apparaat dus de verkeerde spanning krijgen.',
        },
        {
          q: 'Een planner bepaalt hoe groot de transformator voor een nieuwe wijk moet zijn. Hij telt niet op wat ieder huis hoogstens mag gebruiken. Waarom niet?',
          options: ['Een huis gebruikt ook op de drukste avond minder dan 1 kVA', 'Wat een huis mag gebruiken, staat te hoog in de wet', 'Een transformator kan dagenlang het dubbele leveren', 'De huizen gebruiken niet op hetzelfde moment veel stroom'],
          answer: 'De huizen gebruiken niet op hetzelfde moment veel stroom',
          why: 'Als jij kookt, staat de buurman misschien net onder de douche en laadt niemand een auto. Op het drukste moment gebruikt de wijk dus veel minder dan alle maxima bij elkaar. Dat heet gelijktijdigheid. Reken je met de som, dan koop je een veel te grote transformator.',
        },
        {
          q: 'In een netstation (transformatorhuisje) langs de straat zitten vier onderdelen. Wat doet elk onderdeel?',
          kind: 'match',
          pairs: [
            ['Schakelinstallatie (RMU)', 'Schakelt de kabels van 10.000 volt aan en uit'],
            ['Transformator', 'Maakt van 10.000 volt 400 volt'],
            ['Rek met zekeringen (LS-rek)', 'Beveiligt de kabels naar de huizen, elk apart'],
            ['Luchtroosters', 'Laten de warmte naar buiten'],
          ],
          why: 'De stroom volgt deze weg: binnen via de schakelinstallatie, door de transformator, en via het rek naar de straten. Heeft één straat kortsluiting, dan valt zo die ene zekering uit en blijft de rest aan. De roosters zijn nodig omdat een transformator warm wordt.',
        },
        {
          q: 'Je loopt langs een netstation (transformatorhuisje) in een woonwijk. Wat wijst erop dat er iets niet in orde is? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De transformator bromt dag en nacht zacht en gelijkmatig', 'De luchtroosters zijn dichtgezet', 'Op koude avonden slaan er zekeringen door', 'Het is een grijs gebouwtje met luchtroosters in de deur'],
          answers: ['De luchtroosters zijn dichtgezet', 'Op koude avonden slaan er zekeringen door'],
          why: 'Zonder lucht kan de transformator zijn warmte niet kwijt en slijt hij sneller. Zekeringen die op koude avonden doorslaan, betekenen dat de straat meer stroom vraagt dan het station aankan. Brommen hoort erbij: dat doet het magneetveld.',
        },
      ],
      practice: [
        {
          q: 'Een nieuwe wijk heeft een transformator nodig. Hoe bepaal je hoe groot hij moet zijn? Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Schat hoeveel stroom één huis bijdraagt op de drukste avond',
            'Vermenigvuldig dat met het aantal huizen',
            'Leg de uitkomst naast de maten die er te koop zijn',
            'Kies een maat met wat ruimte, en controleer of de zekeringen die aankunnen',
          ],
          why: 'Je begint klein, bij één huis, en werkt naar de hele wijk toe. Pas als je dat getal hebt, kun je een maat kiezen. De zekeringen komen als laatste: een grotere transformator geeft bij kortsluiting ook meer stroom.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een gemeente vraagt waarom een nieuwe wijk van 220 woningen een station van 630 kVA krijgt, “terwijl jullie eigen vuistregel zegt dat 400 kVA genoeg is voor 200 woningen”.',
        ask: 'Hoe leg je het uit, en wat controleer je?',
        model: 'Die oude vuistregel gold voor woningen met gas. Met warmtepompen en laadpalen stijgt de piek per woning naar zo’n 2,5 kVA, dus 220 woningen komen op zo’n 550 kVA. Een 400 kVA-transformator zou op koude avonden ruim boven zijn vermogen draaien en snel verouderen. Ik controleer welke piek per woning de planner gebruikte, of die uit gemeten stations met warmtepompen komt, en of het standaardstation van 630 kVA op de kavel past.',
        rubric: [
          'Koppelt de grootte aan de piek per woning na gelijktijdigheid',
          'Legt uit dat warmtepompen en auto’s die piek verhogen',
          'Toetst de aanname aan gemeten data',
        ],
      },
      sayIt: 'Leg een gemeentelijk projectleider in 60 seconden uit wat er in een netstation zit en hoe de grootte gekozen wordt.',
      terms: [
        { term: 'Netstation', def: 'Het kleine station in de straat (wijktrafo) dat MS omzet naar 400/230 V voor de straatkabels.' },
        { term: 'Kortsluitspanning', def: 'uk: de spanning, als % van de nominale, die vollaststroom door een kortgesloten transformator drijft; meestal 4 tot 6%; begrenst de LS-kortsluitstroom.' },
        { term: 'Schakelgroep', def: 'Code zoals Dyn5 voor hoe de wikkelingen geschakeld zijn en de faseverschuiving tussen MS en LS.' },
        { term: 'LS-rek', def: 'Frame in het station met een zekering voor elke uitgaande LS-straatkabel.' },
      ],
    },
    {
      id: 'eng.transformers.losses',
      gist: 'Nullastverliezen lopen 8.760 uur per jaar, dus de totale kosten van een transformator, met verlieskapitalisatie, kunnen een duurdere, zuinigere kern rechtvaardigen.',
      title: 'Verliezen, Ecodesign en wat een verlies waard is',
      pre: [
        {
          q: 'Een transformator staat dag en nacht aan, maar levert meestal een kwart van wat hij aankan. Waar gaat over een heel jaar de meeste energie verloren?',
          options: ['In de schakelaar die de spanning van de transformator bijstelt', 'In de ijzeren kern van de transformator', 'In de ventilatoren die de transformator koelen', 'In het koper van de transformator'],
          answer: 'In de ijzeren kern van de transformator',
          why: 'De kern kost dag en nacht evenveel (nullastverlies). Het koper kost vooral energie als het druk is (belastingverlies): bij een kwart van de stroom nog maar een zestiende van het verlies op vol vermogen. In een rustige straat loont het dus om een zuinige kern te kopen.',
        },
      ],
      parts: [
        {
          id: 'balance',
          model: { id: 'eng.transformers.losses.balance', after: 0 },
          title: 'Nullast tegen belastingverlies',
          teach: [
            'Een transformator heeft twee soorten verlies. Nullastverliezen lopen 8.760 uur per jaar, wat de belasting ook is. Belastingverliezen groeien met het kwadraat van de belasting. Veel netstationtransformatoren draaien gemiddeld maar op 20 tot 35% van hun vermogen, dus over een jaar zijn de nullastverliezen vaak even groot als de belastingverliezen, of groter.\n\nHet rendement is maximaal waar beide gelijk zijn. Voor een Tier 2-transformator van 630 kVA is dat bij ruwweg een derde van zijn vermogen.',
          ],
          why: [
            'Het nullastverlies is vast en loopt het hele jaar, het belastingverlies groeit met het kwadraat van de last. Bij lage belasting is dat kwadraat klein, dus dan telt de kern zwaarder. Het rendement is het hoogst waar beide gelijk zijn.',
          ],
          simpler: [
            'Zie een sportschool met een vast abonnement dat je altijd betaalt, ook als je niet komt. Daarbovenop betaal je bij elk bezoek bij, en dat stijgt steeds sneller als je vaker gaat. Wie zelden komt, betaalt vooral het abonnement. Zo is het ook met de kern.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ecodesign',
          title: 'De Ecodesign-grenzen',
          teach: [
            'Omdat Europa miljoenen van deze transformatoren heeft, begrenst de EU hun verliezen. De Ecodesignverordening voor transformatoren, (EU) 548/2014, gewijzigd door 2019/1783, legde grenzen vast in twee stappen: Tier 1 vanaf juli 2015 en Tier 2 vanaf juli 2021.\n\nVoor een distributietransformator van 630 kVA tot 24 kV staat Tier 2 hoogstens 540 W nullast- en 4.600 W belastingverlies toe; Tier 1 stond 600 W en 6.500 W toe. De wijziging gaf uitzonderingen, bijvoorbeeld als een Tier 2-transformator niet redelijk in een bestaand station past.',
          ],
          why: [
            'Verlies loopt dag en nacht door, en bij miljoenen transformatoren wordt een klein verschil per stuk veel energie. Een wettelijke grens dwingt alle fabrikanten naar een betere kern en meer koper.',
          ],
          simpler: [
            'Zie het verbod op gloeilampen. Een enkele lamp verbruikt weinig meer, maar alle huizen samen veel. Daarom mocht er alleen nog verkocht worden wat zuiniger is. Zo werkt de EU ook bij transformatoren: een nieuwe mag niet meer verliezen dan de grens, en die grens werd later strenger.',
          ],
          ask: ['r3'],
        },
        {
          id: 'capital',
          title: 'Een prijs op verliezen zetten',
          teach: [
            'Inkopers gaan verder dan de wettelijke grens door elke kilowatt verlies een prijs te geven: verlieskapitalisatie (loss capitalisation). Aanbiedingen worden vergeleken op totale kosten = prijs + A × P0 + B × Pk, met A en B in euro per kW. A is de waarde vandaag van een kilowatt die het hele jaar, de hele levensduur verloren gaat. B is kleiner, omdat belastingverliezen alleen bij vollast volledig optreden: ruwweg A maal de gemiddelde belasting in het kwadraat.\n\nContante waarde is wat een bedrag in de toekomst vandaag waard is.',
          ],
          why: [
            'Een kilowatt verlies kost elk uur energie, tientallen jaren lang. Reken je dat nu om in een bedrag, A voor nullast en B voor belasting, dan vergelijk je een duurdere zuinige transformator eerlijk met een goedkope die later meer kost.',
          ],
          simpler: [
            'Zie het kopen van een cv-ketel: de goedkoopste kan elke winter meer gas gebruiken. Een slimme koper telt het gasverbruik van alle jaren mee en vergelijkt dan wat het totaal kost. A en B zijn de prijs die je op dat verlies zet.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'amorphous',
          title: 'Wat een bespaarde kilowatt waard is',
          teach: [
            'Met A rond €10.000 tot €14.000 per kW (energie van €0,06 tot €0,08 per kWh over 40 jaar tegen 4%) is 300 W minder nullastverlies €3.000 tot €4.000 waard: vaak meer dan de meerprijs van een betere kern.\n\nEen amorfe kern (amorphous core), van een dun glasachtig metaallint in plaats van korrelgeoriënteerd staal (grain-oriented steel), kan het nullastverlies meer dan halveren. Hij is duurder, zwaarder en iets luidruchtiger. Experts zijn het oneens over hoe ver onder Tier 2 het loont.',
          ],
          why: [
            'Korrelgeoriënteerd staal bestaat uit kristalkorrels, en het veld verliest energie bij het omkeren in elke korrel. Amorf metaal heeft geen korrels en is een dun lint, dus er gaat minder energie verloren bij elke omkering.',
          ],
          whyMore: [
            'Het lint is zo dun en bros dat het lastig te snijden en te stapelen is. Daarom is de kern groter, zwaarder en iets luidruchtiger.',
          ],
          simpler: [
            'Zie een verhuisdoos die je over een ruwe vloer schuift, tegenover een gladde vloer: op de ruwe vloer kost elke stap meer kracht. Een amorfe kern is de gladde vloer voor het magnetische veld, dus er gaat minder energie verloren. Het materiaal is wel brozer en duurder.',
          ],
          example: {
            kind: 'faded',
            text: 'Twee aanbiedingen voor een 630 kVA-transformator, allebei volgens Tier 2, allebei met 4,6 kW belastingverlies. Aanbieding X: €14.000, nullastverlies 0,54 kW (kern van korrelgeoriënteerd staal). Aanbieding Y: €16.500, nullastverlies 0,25 kW (amorfe kern). De netbeheerder rekent met A = €12.000 per kW en B = €2.000 per kW: dan komt X op totale kosten van zo’n €29.700 en Y op zo’n €28.700. Halveert de energieprijs, en dus A en B, dan komt X op zo’n €21.800 en Y op zo’n €22.600.',
            ask: 'Welke aanbieding kies je, en wat zegt die omslag over hoe je de keuze onderbouwt?',
            reveal: 'Nu wint Y met zo’n €1.000: de €2.500 meerprijs van de amorfe kern wordt terugverdiend door het lagere nullastverlies, dat elk uur van het jaar telt.\n\nBij de halve energieprijs wint X. De keuze hangt dus aan de energieprijs over de levensduur: leg vast op welke prijs A en B gebaseerd zijn, en toets de rangorde beide kanten op voordat je gunt.',
          },
          ask: ['r0'],
        },
        {
          id: 'tenders',
          title: 'Waar aanbestedingen misgaan',
          teach: [
            'Typische fouten: gunnen op aanschafprijs alleen, een A-waarde die niemand heeft bijgewerkt sinds energie goedkoop was, of B even hoog als A, waardoor belastingverliezen te zwaar tellen. De netbeheerder koopt de energie voor zijn eigen netverliezen in, en die kosten komen in de gereguleerde tarieven terecht.\n\nEen scherpe vraag: “Welke A en B gebruiken we, op welke energieprijs en gemiddelde belasting zijn ze gebaseerd, en wanneer hebben we ze voor het laatst gecontroleerd?”',
          ],
          why: [
            'De aanschafprijs ziet een koper meteen, de verliezen komen pas jaren later op de rekening. Tellen ze niet mee, dan wint de goedkoopste. Een verouderde A telt ze te licht, een B gelijk aan A te zwaar.',
          ],
          simpler: [
            'Zie een koelkast uit de uitverkoop: laag in prijs, maar wie de stroomrekening van de jaren erna vergeet, betaalt uiteindelijk meer. Zo gaat een aanbesteding ook mis als de verliezen niet meetellen, of als de prijs die je erop zet te oud is.',
          ],
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Op prijs wint de staalkern. Reken de verliezen mee met onze A en B en de amorfe komt goedkoper uit.”',
      recall: [
        {
          q: 'De ijzeren kern van een transformator verliest bijna 0,4 kW zolang hij aanstaat. Een jaar heeft 8.760 uur. Hoeveel energie kost die kern in een jaar?',
          options: ['Niets, als er geen klanten op de transformator zitten', 'Een paar honderd kWh, want de kern verliest vooral ’s avonds', 'Ruim 3.000 kWh, want het gaat dag en nacht door', 'Zo’n 1.700 kWh, want in de zomer staat de kern half stil'],
          answer: 'Ruim 3.000 kWh, want het gaat dag en nacht door',
          hint: 'Wanneer staat een transformator in de straat uit?',
          why: 'De kern trekt zich niets aan van hoeveel stroom klanten gebruiken. Dus telt elk uur mee: 8.760 keer bijna 0,4. Voor één transformator is dat te overzien, maar een netbeheerder heeft er tienduizenden.',
        },
        {
          q: 'In een straat komen veel warmtepompen. Door de transformator loopt nu twee keer zoveel stroom. Hij verliest energie in zijn ijzeren kern en in zijn koperdraad. Wat gebeurt er met die verliezen?',
          options: ['De kern blijft gelijk, het koper verliest vier keer zoveel', 'Kern en koper verliezen allebei twee keer zoveel', 'De kern verliest twee keer zoveel, het koper blijft gelijk', 'Kern en koper blijven gelijk, hij wordt wat warmer'],
          answer: 'De kern blijft gelijk, het koper verliest vier keer zoveel',
          why: 'De kern werkt door de spanning, en die verandert niet: dat is het nullastverlies. In het koper groeit het belastingverlies met de stroom maal zichzelf: twee keer twee is vier. Die warmte moet weg, en daarom is een drukkere straat zwaar voor een transformator.',
        },
        {
          lintOk: 'Ook een bedrag per kW en ook over de levensduur te rekenen; het gaat om verlies, niet om onderhoud.',
          q: 'Een inkoper vergelijkt twee transformatoren. De ene is goedkoper, maar verliest dag en nacht meer energie. Om eerlijk te vergelijken gebruikt hij een “A-waarde”, in euro per kW. Wat is dat?',
          hint: 'Hij wil één bedrag per transformator. Wat komt er nog bij de aankoopprijs?',
          options: ['Wat een transformator kost per kW vermogen', 'Wat 1 kW dag en nacht verlies kost over zijn hele leven', 'Wat het onderhoud per jaar kost per kW vermogen', 'Wat de boete is als hij te veel energie verliest'],
          answer: 'Wat 1 kW dag en nacht verlies kost over zijn hele leven',
          why: 'Een transformator gaat tientallen jaren mee, dus een klein verlies wordt een groot bedrag. De A-waarde maakt daar geld van, zodat je het bij de aankoopprijs kunt optellen. Soms is de duurdere dan toch de goedkoopste.',
        },
        {
          q: 'Een fabriek wil een nieuw type transformator verkopen in Nederland. Hij is goedkoop, maar verliest veel energie. Aan welke grens voor dat verlies moet hij voldoen?',
          options: ['Aan de grens die de netbeheerder zelf kiest', 'Aan de eerste, soepelere Europese eis (Tier 1)', 'Aan geen grens, maar een energielabel is verplicht', 'Aan de strengere Europese eis van 2021 (Tier 2)'],
          answer: 'Aan de strengere Europese eis van 2021 (Tier 2)',
          why: 'De EU maakte de eis in twee stappen strenger; “tier” betekent trede. Sinds juli 2021 geldt de tweede trede voor nieuwe transformatoren. Een netbeheerder mag wel méér eisen dan dat, maar niet minder.',
        },
        {
          q: 'Twee leveranciers bieden een transformator aan. Jij zoekt de goedkoopste over zijn hele leven, dus ook met de energie die hij verliest. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Controleer of beide aan de Europese grens voor verlies voldoen',
            'Reken uit wat het verlies over de hele levensduur kost',
            'Tel dat bedrag op bij de aankoopprijs',
            'Kies de aanbieding met het laagste totaal',
          ],
          why: 'Wat niet aan de wet voldoet, valt meteen af: daar hoef je niet aan te rekenen. Daarna maak je van het verlies een bedrag, want kW en euro’s kun je niet optellen. Pas het totaal laat zien wie echt goedkoper is.',
        },
        {
          q: 'Een collega vergelijkt offertes voor transformatoren. Hij wil meetellen wat hun energieverlies kost: in de kern (dag en nacht) en in het koper (als het druk is). Welke stappen zijn fout? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Toch kiezen op de laagste aankoopprijs', 'Het verlies van de kern rekenen over een heel jaar', 'Rekenen met een energieprijs van jaren geleden', 'Nagaan of de winnaar ook wint als energie duurder wordt', 'Verlies in het koper even zwaar tellen als in de kern'],
          answers: ['Toch kiezen op de laagste aankoopprijs', 'Rekenen met een energieprijs van jaren geleden', 'Verlies in het koper even zwaar tellen als in de kern'],
          why: 'De kern verliest elk uur energie (nullastverlies), het koper vooral in de drukke uren (belastingverlies). Tel je ze even zwaar, dan lijkt het koper te duur. Een oude prijs maakt verlies juist te goedkoop. En wie op aankoopprijs kiest, betaalt het verschil later tientallen jaren lang.',
        },
      ],
      practice: [
        {
          q: 'Een inkoper vergelijkt transformatoren die tientallen jaren meegaan. Hij telt mee wat hun energieverlies kost. Energie is dit jaar even goedkoop, dus wil hij met die lage prijs rekenen. Wat zeg je?',
          options: ['Reken met de gemiddelde prijs van de laatste jaren', 'Goed: dit is de enige prijs die je zeker weet', 'Reken met een verwachte, een hoge en een lage prijs', 'Reken met de hoogste prijs van de laatste jaren'],
          answer: 'Reken met een verwachte, een hoge en een lage prijs',
          why: 'Hij koopt voor tientallen jaren, en niemand kent de prijs van straks. Met een te lage prijs lijkt een onzuinige transformator goedkoop, en betaal je later. Eén prijs, ook een gemiddelde of een hoge, laat niet zien of zijn keuze omslaat. Wint dezelfde transformator bij een hoge én een lage prijs, dan zit je goed.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in de beoordeling van een aanbesteding voor een paar honderd distributietransformatoren per jaar. Inkoop wil op prijs gunnen, want “alle aanbiedingen halen Tier 2 toch”.',
        ask: 'Wat zeg je?',
        model: 'Tier 2 is de ondergrens, niet de vergelijking. Over 40 jaar kunnen de verliezen meer kosten dan de transformator zelf, dus we vergelijken prijs plus de gekapitaliseerde verliezen tegen onze A en B. Welke waarden gebruiken we, en zijn die gebaseerd op de energieprijs van nu en de echte gemiddelde belasting? Laten we de aanbiedingen op beide manieren rangschikken en kijken of de winnaar verandert.',
        rubric: [
          'Legt uit dat Tier 2 een minimum is, geen gelijkspel',
          'Stelt voor prijs plus gekapitaliseerde verliezen te vergelijken',
          'Controleert de aannames achter A en B en toetst de rangorde',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom de goedkoopste transformator vaak niet de goedkoopste is om te bezitten.',
      terms: [
        { term: 'Ecodesignverordening', def: 'EU-verordening 548/2014, gewijzigd door 2019/1783, die de nullast- en belastingverliezen van nieuwe transformatoren begrenst.' },
        { term: 'Tier 2', def: 'De strengere Ecodesign-verliesgrenzen, van kracht sinds juli 2021; voor 630 kVA hoogstens 540 W nullast- en 4.600 W belastingverlies.' },
        { term: 'Verlieskapitalisatie', def: 'Aanbiedingen vergelijken op prijs plus A × nullastverlies plus B × belastingverlies, met A en B in euro per kW.' },
        { term: 'Amorfe kern', def: 'Transformatorkern van dun glasachtig metaallint, met veel lagere nullastverliezen dan korrelgeoriënteerd staal.' },
      ],
    },
    {
      id: 'eng.transformers.voltage',
      gist: 'De spanning moet binnen 230 V ±10% blijven terwijl hij ’s winters zakt en ’s zomers stijgt; elk middel lost een ander deel op.',
      title: 'De spanning binnen de band houden',
      pre: [
        {
          q: 'Op een zonnige middag leveren veertig huizen in een lange straat stroom van hun zonnepanelen terug. Wat gebeurt er met de spanning bij het laatste huis van de straat?',
          options: ['Die daalt, net als op een winteravond', 'Die blijft in de hele straat gelijk, door de transformator', 'Die stijgt, want de stroom loopt nu de straat uit', 'Die springt snel heen en weer tussen te hoog en te laag'],
          answer: 'Die stijgt, want de stroom loopt nu de straat uit',
          why: 'Stroom loopt van een hoge naar een lage spanning. Wil de stroom de straat uit, dan moet de spanning bij de huizen dus hoger zijn dan bij de transformator. Het laatste huis zit het verst weg en krijgt de hoogste. Wordt het te veel, dan schakelen zonnepanelen zichzelf uit.',
        },
      ],
      parts: [
        {
          id: 'band',
          title: 'De band en de spanningsstijging',
          model: { id: 'eng.transformers.voltage.band', after: 0 },
          teach: [
            'De spanningsband is 230 V ±10%, dus 207 tot 253 V. Van de gemiddelden over tien minuten moet per week 95% daarin liggen, en boven 253 V mag nooit. Langs een LS-kabel verandert de spanning met stroom maal weerstand. Op een winteravond loopt de stroom naar de woningen en daalt de spanning naar het eind toe. Op een zonnige middag duwen omvormers stroom terug en stijgt de spanning: spanningsstijging.\n\nDaarom sturen distributietransformatoren iets meer dan 230 V uit, vaak zo’n 240 V bij nullast.',
          ],
          why: [
            'Een kabel heeft weerstand, dus stroom erdoor laat spanning wegvallen: loopt de stroom naar de woningen, dan zakt de spanning naar het eind. Duwen omvormers stroom terug, dan stijgt die juist. Het station begint daarom wat hoger.',
          ],
          simpler: [
            'Zie een lang verlengsnoer met een föhn aan het eind: de föhn blaast zwakker omdat het snoer onderweg spanning opeet. Zo zakt de spanning in een lange straat op een winteravond. Op een zonnige middag is het omgekeerd: de panelen duwen stroom terug en de spanning aan het eind stijgt.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'taps',
          title: 'Aftakstappen en regelbare units',
          teach: [
            'Een aftakschakelaar verschuift die instelling in stappen van 2,5%, zo’n 6 V. Als de daling in de winter en de stijging in de zomer allebei groot zijn, past één vaste stand soms niet meer: zet je hem lager voor de zomer, dan zakt de winteravond onder 207 V.\n\nEen regelbare distributietransformator (regulated distribution transformer) heeft een eigen regelschakelaar, vaak met elektronische of vacuümschakeling, en past de LS-spanning automatisch aan, meerdere keren per dag. Hij is duurder en heeft meer onderdelen die stuk kunnen. Nederlandse netbeheerders draaiden pilots en eerste series.',
          ],
          why: [
            'Een aftakking verschuift het niveau van het hele station. Winterdaling en zomerstijging liggen aan weerszijden van de band, dus een vaste stand schuift het ene probleem naar het andere. Een regelbare transformator past zich aan.',
          ],
          simpler: [
            'Zie de volumeknop van een radio in een keuken die de ene dag stil en de andere dag luidruchtig is. Een vaste stand is nooit goed: stel je de knop in voor de rustige dag, dan is het te zacht op de drukke dag. Een regelbare transformator draait zelf aan de knop.',
          ],
          ask: ['r1'],
        },
        {
          id: 'inverters',
          title: 'Wat omvormers kunnen doen',
          teach: [
            'Omvormers kunnen helpen. Met Q(U)-regeling neemt een omvormer blindvermogen op, het deel van de wisselstroom dat heen en weer pendelt zonder energie te leveren, als de spanning hoog wordt. Dat verlaagt de spanning via de reactantie (reactance) van het net.\n\nHet addertje: LS-kabels zijn vooral weerstand, dus blindvermogen helpt daar veel minder dan op MS-lijnen, en het geeft extra stroom en verliezen. Veel omvormers schakelen gewoon af als de spanning boven 253 V blijft, en de klant ziet dat als gemiste opbrengst.',
          ],
          why: [
            'Blindvermogen verschuift de spanning via de reactantie van de lijn, niet via de weerstand. Een LS-kabel is vooral weerstand, dus je heeft veel blindstroom nodig voor weinig effect, en die stroom veroorzaakt zelf extra verlies.',
          ],
          simpler: [
            'Zie een deur: duw je vlak bij het scharnier, dan beweegt de deur nauwelijks, duw je aan de rand, dan zwaait ze makkelijk open. Op middenspanningslijnen zit blindvermogen aan de rand van de deur. Op LS-kabels zit het bij het scharnier: het kost veel inspanning en doet weinig.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'remedies',
          title: 'Concurrerende oplossingen',
          teach: [
            'De oplossingen concurreren: een zwaardere of extra LS-kabel, een nieuw station dichter bij de woningen (kortere kabels), een regelbare transformator, omvormerinstellingen of batterijen. Elk lost een ander deel op. Kabelwerk verlaagt de weerstand; een nieuw station halveert de afstand; een regelbare transformator verschuift het hele niveau, maar lost geen groot verschil op tussen twee kabels op hetzelfde station.\n\nExperts zijn het oneens of regelbare transformatoren een goedkope brug zijn of een dure omweg vóór kabelwerk dat toch komt.',
          ],
          why: [
            'Elke oplossing grijpt op een ander punt in: de weerstand van de kabel, de afstand, het niveau van het station of de terugleverpiek. Een transformator schuift alles tegelijk, dus een kabel die zelf te hoog zit, blijft een kabelprobleem.',
          ],
          simpler: [
            'Zie een file in de stad. Een bredere weg is een zwaardere kabel, een nieuwe afrit bij de wijk is een nieuw station, en een verkeersregelaar die de hele stad tegelijk regelt is de regelbare transformator. Die helpt niet als maar een straat vol zit.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'field',
          title: 'Meet voordat je een aftakking verzet',
          model: { id: 'eng.transformers.voltage.tapfit', after: 'example' },
          teach: [
            'Typische fouten: een klacht over uitvallende omvormers beantwoord met een aftakwissel die in de winter te lage spanning geeft; alleen meten in het station, niet aan het verre eind; één fase vol panelen terwijl de andere leeg zijn.\n\nEen scherpe vraag: “Wat zijn de hoogste en laagste spanning aan het verre eind, gemeten over een heel jaar, en op welke fase?”',
          ],
          why: [
            'Aan het verre eind van de kabel zijn daling en stijging het grootst, en elke fase heeft een eigen belasting. Alleen een heel jaar meten per fase laat zien of een stand het probleem oplost of alleen verplaatst.',
          ],
          simpler: [
            'Zie een thermostaat in de woonkamer: die zegt niets over de koude slaapkamer achterin. Pas je de stand alleen aan op wat de woonkamer zegt, dan blijft de slaapkamer koud, of wordt een andere kamer te heet. Meet daarom aan het verre eind van de kabel, in alle seizoenen en per fase.',
          ],
          example: {
            kind: 'faded',
            text: 'Een station van 630 kVA voedt zes LS-kabels. De transformator stuurt 240 V uit, met de aftakking in de middenstand. Op een winteravond daalt de langste kabel 20 V naar zijn eind toe; op een zonnige junimiddag stijgt hij 14 V. De band is 207 tot 253 V; één aftakstap is zo’n 6 V. De netbeheerder verwacht dat de winterdaling op die kabel groeit naar 30 V zodra er warmtepompen komen.',
            ask: 'Lost één stap lager het zomerprobleem nu op, en werkt het nog als de warmtepompen er zijn?',
            reveal: 'Nu: in de zomer komt het kabeleinde op 254 V, net boven 253 V. Eén stap lager geeft zo’n 248 V in de zomer en 214 V in de winter: allebei binnen de band, dus ja, voorlopig.\n\nMet warmtepompen zakt de winterwaarde naar zo’n 204 V, onder 207 V, terwijl terugzetten het zomerprobleem terugbrengt. De vaste aftakking zit klem tussen beide grenzen. Echte opties: een zwaardere kabel of extra station voor die lange kabel, of een regelbare transformator als de andere kabels hetzelfde patroon hebben.',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Er is geen aftakking meer die in januari én juni werkt. Die kabel moet aangepakt worden, of het station krijgt een regelbare trafo.”',
      recall: [
        {
          q: 'Op een winteravond is de spanning aan het eind van een lange straat lager dan aan het begin. Er gaat onderweg spanning verloren in de kabel. Waarvan hangt af hoeveel?',
          options: ['Van het merk van de zonnepanelen en van de kabel', 'Van de grootte van de transformator en zijn aantal standen', 'Van de leeftijd van de kabel en zijn soort isolatie', 'Van hoeveel stroom er loopt en hoeveel weerstand de kabel heeft'],
          answer: 'Van hoeveel stroom er loopt en hoeveel weerstand de kabel heeft',
          hint: 'Denk aan water in een lange, dunne slang: waardoor komt er aan het eind nog maar een straaltje uit?',
          why: 'Hoe drukker de straat en hoe langer of dunner de kabel, hoe meer er onderweg verloren gaat. Daar kun je dus op twee manieren iets aan doen: minder stroom tegelijk door de kabel, of een dikkere of kortere kabel.',
        },
        {
          q: 'In een straat vol zonnepanelen is de spanning ’s zomers te hoog. Een monteur zet de aftakschakelaar van de transformator een stand lager. Die stand blijft het hele jaar zo staan. Wat is het risico?',
          options: ['Op zonnige middagen wordt de spanning nog hoger', 'Op winteravonden wordt de spanning aan het eind te laag', 'De transformator verliest zonder verbruik meer energie', 'De spanning in de drie fasen raakt uit de pas'],
          answer: 'Op winteravonden wordt de spanning aan het eind te laag',
          why: '’s Winters is het omgekeerd: warmtepompen en lampen trekken stroom, en de spanning zakt richting het eind van de straat. Begin je dan een stand lager, dan kan ze onder de grens van 207 volt komen. Kijk dus naar zomer én winter.',
        },
        {
          q: 'Zonnepanelen kunnen de spanning drukken met “blindvermogen”: stroom die heen en weer pendelt zonder energie te leveren. Op een kabel van 10.000 volt werkt dat goed, op een dunne kabel in de straat nauwelijks. Waarom?',
          options: ['Zulke stroom past niet door een dunne kabel, die wordt daar te heet van', 'Een dunne kabel heeft vooral weerstand, en daar helpt die stroom weinig tegen', 'Zonnepanelen kunnen zulke stroom in een straat niet maken', 'De regels verbieden zonnepanelen om zulke stroom in een straat te maken'],
          answer: 'Een dunne kabel heeft vooral weerstand, en daar helpt die stroom weinig tegen',
          why: 'Heen en weer pendelende stroom beïnvloedt de spanning via het magneetveld rond een kabel. Bij een dunne straatkabel is dat effect klein vergeleken met de weerstand. Je krijgt dan wel extra stroom en warmte in de kabel, maar de spanning zakt nauwelijks.',
        },
        {
          q: 'Een regelbare transformator in een wijkstation past de spanning vanzelf aan, voor alle straatkabels tegelijk. Welk probleem kan hij NIET in zijn eentje oplossen?',
          options: ['In de zomer is de spanning in de hele wijk te hoog', 'In de winter is de spanning in de hele wijk te laag', 'Op één lange kabel is de spanning te hoog, op een andere te laag', '’s Middags is de spanning in de wijk te hoog en ’s avonds te laag'],
          answer: 'Op één lange kabel is de spanning te hoog, op een andere te laag',
          why: 'Hij schuift de spanning van alle kabels samen omhoog of omlaag. Verlaag je haar voor de ene kabel, dan zakt ze op de andere nog verder. Een groot verschil tussen kabels vraagt een zwaardere kabel of een extra station.',
        },
        {
          q: 'Aan het eind van een lange straat klopt de spanning niet. Er zijn vier oplossingen. Wat doet elke oplossing?',
          kind: 'match',
          pairs: [
            ['Een dikkere kabel', 'Geeft de stroom minder weerstand op dezelfde afstand'],
            ['Een extra netstation dichterbij', 'Maakt de afstand korter die de stroom moet afleggen'],
            ['Een transformator die zichzelf bijstelt', 'Zet de spanning voor alle straten tegelijk hoger of lager'],
            ['Zonnepanelen die bijsturen (Q(U)-regeling)', 'Drukt de spanning een beetje als die te hoog wordt'],
          ],
          why: 'De eerste twee pakken het verlies onderweg aan: een beter pad of een korter pad. De derde verschuift alles tegelijk, dus hij helpt niet als de ene straat te hoog zit en de andere te laag. De vierde kost weinig, maar doet in een straat ook weinig.',
        },
        {
          q: 'Een kabel loopt vanaf een transformator langs een lange straat met huizen en zonnepanelen. Wat klopt er over de spanning in die straat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Op een zonnige middag is ze aan het eind het laagst', 'Op een winteravond is ze aan het eind het laagst', 'Zonnepanelen die terugleveren duwen haar omhoog', 'Ze mag 20% hoger of lager zijn dan 230 volt', 'De transformator begint op 230 volt, zonder marge'],
          answers: ['Op een winteravond is ze aan het eind het laagst', 'Zonnepanelen die terugleveren duwen haar omhoog'],
          why: '’s Winters loopt de stroom de straat in en gaat er onderweg spanning verloren. ’s Zomers loopt hij eruit en stijgt ze juist. De spanning mag 10% afwijken. Om ruimte te hebben voor het verlies onderweg begint een transformator iets hoger, op zo’n 240 volt.',
        },
        {
          q: 'In een straat schakelen zonnepanelen zichzelf uit, omdat de spanning te hoog is. Een monteur wil de transformator een stand (aftakking) lager zetten, voor het hele jaar. Wat moet je eerst meten?',
          options: ['De spanning aan het eind van de straat, een heel jaar lang', 'De spanning bij de transformator, op de zonnigste dag', 'De spanning aan het eind van de straat, op de zonnigste dag', 'De spanning bij de transformator, een heel jaar lang'],
          answer: 'De spanning aan het eind van de straat, een heel jaar lang',
          why: 'De nieuwe stand geldt ook op winteravonden, als de spanning juist laag is. Je wilt dus het hoogste én het laagste punt van het jaar weten, waar het het ergst is: aan het eind van de straat. Eén zonnige dag is genoeg om de klacht te begrijpen, maar niet om de stand te kiezen.',
        },
      ],
      practice: [
        {
          q: 'In een straat vol zonnepanelen wordt de spanning te hoog. Panelen kunnen die verlagen met “blindvermogen”. Op lange middenspanningslijnen werkt dat goed. Een collega wil het in deze straat ook aanzetten. Wat is de beste reactie?',
          kind: 'best',
          options: ['Laat eerst uitrekenen hoeveel het op deze kabel scheelt', 'Zet het aan, en kijk na één zomer of het genoeg hielp', 'Laat eerst uitrekenen hoeveel stroom de panelen leveren', 'Zet liever de transformator lager, voor het hele jaar'],
          answer: 'Laat eerst uitrekenen hoeveel het op deze kabel scheelt',
          close: 'Zet het aan, en kijk na één zomer of het genoeg hielp',
          why: 'Een straatkabel heeft vooral weerstand, en dan doet blindvermogen veel minder dan op een lange lijn. Reken dus eerst, anders is de spanning straks nog te hoog. Meteen aanzetten is goed als het om een klein beetje te veel gaat. Zet je de transformator het hele jaar lager, dan is de spanning ’s winters te laag.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Twaalf huishoudens in één straat klagen dat hun omvormers uitvallen op zonnige dagen. Een teamleider stelt voor de aftakking in het station lager te zetten, “zoals we vorig jaar elders deden”.',
        ask: 'Wat vraag je voordat de aftakking omgaat?',
        model: 'Wat weten we van de spanning aan het verre eind over een heel jaar, niet alleen op zonnige dagen? Zitten de winteravonden al dicht bij 207 V, dan verplaatst een lagere aftakking het probleem naar januari. Zijn de panelen over de drie fasen verdeeld, of zit één fase vol? En welke kabels op dit station hebben hetzelfde patroon: is het één lange kabel, dan moet die kabel aangepakt worden; zijn het ze allemaal, dan is een regelbare transformator misschien beter.',
        rubric: [
          'Vraagt om spanningsdata aan het verre eind over het hele jaar',
          'Checkt het winterdal voordat de aftakking lager gaat',
          'Kijkt naar de fasebalans en of één kabel of het hele station het probleem heeft',
        ],
      },
      sayIt: 'Leg een boze zonnepaneleneigenaar in 60 seconden uit waarom zijn omvormer uitvalt op zonnige dagen en wat de netbeheerder kan doen.',
      terms: [
        { term: 'Spanningsband', def: 'Het toegestane bereik bij de klant: 230 V ±10% op LS, dus 207 tot 253 V.' },
        { term: 'Spanningsstijging', def: 'De spanning aan het eind van een kabel komt boven die van het netstation doordat klanten terugleveren.' },
        { term: 'Regelbare distributietransformator', def: 'Distributietransformator met een eigen regelschakelaar die de LS-spanning automatisch bijstelt.' },
        { term: 'Blindvermogen', def: 'Vermogen dat heen en weer gaat om magnetische velden op te bouwen, in kvar; het doet geen werk maar belast de kabels.' },
        { term: 'Q(U)-regeling', def: 'Omvormerinstelling die meer blindvermogen opneemt naarmate de spanning stijgt, om die te drukken.' },
      ],
    },
    // Onderwerp: Belasting, veroudering en conditie
    {
      id: 'eng.transformers.ageing',
      gist: 'Warmte laat het papier verouderen: boven een hotspot van 98 °C verdubbelt het tempo ruwweg per 6 °C, dus kijk naar het hele belastingprofiel.',
      title: 'Belasting, temperatuur en veroudering',
      pre: [
        {
          lintOk: 'Schakelhandelingen tellen bij schakelaars, dus het lijkt ook hier te gelden; bij een transformator telt warmte.',
          q: 'Twee transformatoren zijn even oud. De ene is bijna versleten, de andere nog lang niet. Wat maakt meestal het verschil?',
          options: ['Hoe heet het papier om het koper is geworden', 'In welk jaar ze in gebruik zijn genomen', 'Hoe vaak ze aan en uit zijn gezet', 'Hoe lang geleden het laatste onderhoud was'],
          answer: 'Hoe heet het papier om het koper is geworden',
          why: 'Papier houdt de koperdraden uit elkaar. Warmte maakt dat papier langzaam bros, en dat gaat niet meer over. Een transformator die jarenlang heet was, kan dus versleten zijn terwijl een koele van dezelfde leeftijd nog goed is.',
        },
      ],
      parts: [
        {
          id: 'paper',
          model: { id: 'eng.transformers.ageing.paper', after: 0 },
          title: 'Papier, warmte en de hotspot',
          teach: [
            'In een transformator zijn de wikkelingen omwikkeld met papier dat in olie gedrenkt is. Dat papier is de isolatie (insulation), de laag die de stroom in het koper houdt. Warmte breekt het langzaam af, en je kunt het niet vervangen zonder de wikkelingen opnieuw te maken.\n\nDe hotspottemperatuur, de temperatuur op het heetste punt van de wikkeling, bepaalt het tempo. Standaardpapier is ontworpen voor een hotspot van 98 °C. Als vuistregel uit IEC 60076-7 verdubbelt elke 6 °C daarboven ruwweg de verouderingssnelheid. Hittebestendiger papier (thermally upgraded) kan 110 °C aan.',
          ],
          why: [
            'Warmte breekt de lange celluloseketens in het papier stukje bij beetje af, en gebroken ketens maken het papier bros. Chemische reacties lopen sneller als het heter is, daarom stijgt het tempo steeds scherper met de temperatuur.',
          ],
          simpler: [
            'Zie een stuk fruit dat in de zon ligt: hoe warmer de plek, hoe sneller het bruin en zacht wordt, en terugdraaien kan niet. Het papier rond de koperwikkelingen werkt zo: hoe heter het heetste punt, hoe sneller het afbreekt, en nieuw papier erin leggen kan niet zonder de wikkelingen te herbouwen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'inertia',
          title: 'Thermische traagheid en het belastingprofiel',
          model: { id: 'eng.transformers.ageing.inertia', after: 0 },
          teach: [
            'Daarom kan een koel draaiende transformator 40 tot 60 jaar meegaan, terwijl een die jarenlang te warm draait tientallen jaren kan verliezen.\n\nThermische traagheid helpt: olie en staal warmen langzaam op, met een tijdconstante van zo’n drie uur. Een avondpiek van een uur op 120% doet dus weinig kwaad, weken op 120% heel veel. Engineers kijken daarom naar het belastingprofiel, de belasting uur voor uur over een dag en een jaar, niet alleen naar de piek.',
          ],
          why: [
            'Olie en staal hebben veel massa en nemen warmte langzaam op, dus de temperatuur volgt de belasting met uren vertraging. Een korte piek is voorbij voor het papier echt heet is, een lange piek niet.',
          ],
          simpler: [
            'Zie een zwembad in de zomer: een warme middag verandert de watertemperatuur nauwelijks, pas weken warm weer doen dat wel. Zo is het ook met een transformator: korte pieken warmen olie en staal niet op, lange pieken wel. Daarom kijkt een engineer naar het verloop over de tijd.',
          ],
          ask: ['r2'],
        },
        {
          id: 'profile',
          title: 'Nieuwe belasting, warmere stations',
          teach: [
            'Warmtepompen, elektrische auto’s en zonnepanelen veranderen dat profiel. Veel netstations draaien nu warmer en langer dan waar ze voor ontworpen zijn: op winteravonden en op zonnige zomermiddagen.\n\nExperts zijn het oneens over hoe ver je ze kunt belasten. Sommige netbeheerders accepteren regelmatige overbelasting om tijd te kopen tot het net verzwaard is; anderen waarschuwen dat dit de restlevensduur van duizenden transformatoren tegelijk opeet, zodat de storingen later in een golf komen.',
          ],
          why: [
            'Een warmtepomp draait bij kou in alle huizen tegelijk, en zonnepanelen leveren tegelijk terug. Daardoor stapelen de pieken zich op hetzelfde moment en blijft de transformator langer en vaker heet.',
          ],
          whyMore: [
            'Veel netstations zijn in dezelfde jaren gebouwd en verouderen dus in hetzelfde tempo. Draaien ze nu allemaal warmer, dan komen ze ook in dezelfde jaren aan hun einde: de golf aan storingen waarvoor sommigen waarschuwen.',
          ],
          simpler: [
            'Zie een brug die is gebouwd voor gewoon verkeer, terwijl er nu steeds zwaardere vrachtwagens overheen rijden. De brug houdt het nog, maar de slijtage gaat sneller. Zo werken nieuwe warmtepompen, laadpalen en zonnepanelen op een transformator in een netstation.',
          ],
          ask: ['r4'],
        },
        {
          id: 'oil',
          title: 'De olie als gezondheidscheck',
          teach: [
            'Bij grote transformatoren in onderstations is de olie een gezondheidscheck. Gas-in-olie-analyse, DGA (dissolved gas analysis), meet de gassen die in een oliemonster zijn opgelost.\n\nWaterstof wijst op partiële ontlading: kleine vonkjes in de isolatie die er nog niet doorheen slaan. Acetyleen wijst op vlambogen (arcing), etheen op oververhitting, en koolmonoxide op papier dat afbreekt. De trend in de tijd zegt meer dan één waarde. Grote transformatoren hebben vaak een online DGA-monitor die om de paar uur meet.',
          ],
          why: [
            'Fouten in een transformator verhitten of ontladen de olie en het papier, en dat breekt ze af tot gassen die in de olie oplossen. Elk soort fout geeft een eigen mengsel. De trend laat zien of het erger wordt.',
          ],
          simpler: [
            'Zie een keuken waar iets aanbrandt: aan de geur herken je of het toast, vet of een pan is, nog voor er vlammen zijn. Zo ruikt een engineer aan de olie: elk gas is de geur van een ander soort fout, en een geur die sterker wordt is een slecht teken.',
          ],
          example: {
            kind: 'worked',
            text: 'Een 150/10 kV-transformator van 40 MVA laat in de oliemonsters per kwartaal een stijgend acetyleengehalte zien: van 0 naar 3 naar 9 ppm (deeltjes per miljoen) in een jaar. Acetyleen betekent vlambogen binnenin.\n\nDe assetmanager laat meteen en daarna elke week bemonsteren, plaatst een online monitor en laat de regelschakelaar inspecteren: die schakelt onder belasting, en een lek van zijn eigen oliecompartiment naar de hoofdtank is een bekende bron. Het onderhoud komt binnen zes weken, maar stijgt het gas eerder door, dan gaat de transformator meteen uit. Zonder DGA was het eerste signaal misschien een storing geweest die het hele onderstation platlegt.',
          },
          ask: ['r1', 'r5'],
        },
        {
          id: 'sealed',
          title: 'Gesloten units en wat je vraagt',
          teach: [
            'Netstationtransformatoren zijn anders: er zijn er tienduizenden, meestal hermetisch gesloten (luchtdicht dicht, zonder makkelijke plek om olie af te tappen), dus ze worden zelden bemonsterd. Netbeheerders bepalen wat vervangen moet worden aan de hand van leeftijd, gemeten belasting en storingsdata. Slimme meters en netstationmonitoring geven nu veel betere belastingdata dan een paar jaar geleden.\n\nTypische fout: een vervangingslijst alleen op leeftijd. Een scherpe vraag: “Hoeveel uur per jaar draaide deze transformator boven zijn vermogen?”',
          ],
          why: [
            'Een gesloten tank heeft geen kraan voor een oliemonster, en bij tienduizenden stations is bemonsteren te duur. Dus schat de netbeheerder de conditie uit wat al bekend is: leeftijd, gemeten belasting en eerdere storingen.',
          ],
          simpler: [
            'Een huisarts met een heel dorp als patiënten kan niet bij iedereen bloed prikken. Dus kijkt de arts naar leeftijd, levensstijl en vorige ziekten om te beslissen wie eerst gecontroleerd wordt. Zo bepaalt een netbeheerder ook welke gesloten transformator eerst vervangen wordt.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “De DGA laat acetyleen oplopen. Dat zijn vlambogen; we moeten erin voordat hij het begeeft.”',
      recall: [
        {
          q: 'Een transformator levert veel stroom. De thermometer in zijn olie staat ruim onder de grens. “Dus het papier om het koper slijt langzaam”, zegt een collega. Wat antwoord je?',
          options: ['Klopt: het papier ligt in de olie, dus het is even warm', 'Klopt: op een koele dag blijft het koper zo koel als de buitenkant', 'Klopt niet: het koper is heter dan de olie, en daar zit het papier', 'Klopt niet: het papier slijt door trillen, ook in koele olie'],
          answer: 'Klopt niet: het koper is heter dan de olie, en daar zit het papier',
          hint: 'Bedenk waar het papier zit en wat de meter meet.',
          why: 'De warmte ontstaat in het koper en gaat pas daarna naar de olie. Vlak bij het koper is het dus het heetst, en precies daar zit het papier. De thermometer in de olie ziet dat niet. Vraag dus hoe heet het heetste punt is, de hotspot.',
        },
        {
          q: 'In een transformator slaat stroom over: een vlamboog (een vonk die blijft staan). Door de hitte ontstaat er gas in de olie. Een laborant kan dat meten. Welk gas verraadt zo’n vlamboog?',
          options: ['Kooldioxide', 'Zuurstof', 'Stikstof', 'Acetyleen'],
          answer: 'Acetyleen',
          why: 'Acetyleen ontstaat pas bij extreme hitte, zoals in een vlamboog. Zo weet je dat er binnenin iets mis is zonder de transformator open te maken. De andere drie gassen zitten ook in gewone lucht en zeggen dus niets over een vlamboog.',
        },
        {
          q: 'Een transformator levert 20% meer dan waarvoor hij gebouwd is. Eén uur is dat meestal niet erg, weken achter elkaar wel. Waarom?',
          options: ['De olie koelt sneller bij een korte piek', 'Hij warmt langzaam op: dat duurt uren', 'Een korte piek valt meestal in de koele nacht', 'Een schakelaar vangt een uur lang de extra stroom op'],
          answer: 'Hij warmt langzaam op: dat duurt uren',
          why: 'Er zit veel olie en staal in, en dat wordt niet zomaar warm. Na een uur is hij nog lang niet op zijn heetst. Vergelijk het met een sprint: tien seconden houd je vol, een hele wedstrijd niet.',
        },
        {
          q: 'Van grote transformatoren laat een netbeheerder regelmatig de olie onderzoeken. Van de kleine in de straat bijna nooit. Waarom?',
          options: ['De olie in kleine transformatoren veroudert niet', 'De toezichthouder verbiedt het bij kleine transformatoren', 'Er zijn er tienduizenden, en de meeste zitten helemaal dicht', 'In kleine transformatoren zit geen olie maar lucht'],
          answer: 'Er zijn er tienduizenden, en de meeste zitten helemaal dicht',
          why: 'Tienduizenden keer langsgaan en een dichte bak openen kost meer dan het oplevert. Hun olie veroudert wel gewoon. Daarom let de netbeheerder bij kleine transformatoren op andere dingen: leeftijd, drukte en welke types vaak stukgaan.',
        },
        {
          q: 'Een transformator staat al dertig jaar in dezelfde straat. Hij wordt nu vaker en langer warm dan vroeger. Waardoor kan dat komen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De olie en het staal erin warmen langzaam op', 'De huizen kregen een warmtepomp, die op koude avonden draait', 'Er liggen zonnepanelen die op zonnige middagen veel terugleveren', 'Er laden ’s avonds elektrische auto’s in de straat', 'Er is een grotere transformator in het netstation gezet'],
          answers: ['De huizen kregen een warmtepomp, die op koude avonden draait', 'Er liggen zonnepanelen die op zonnige middagen veel terugleveren', 'Er laden ’s avonds elektrische auto’s in de straat'],
          why: 'Alles wat extra stroom door de transformator stuurt, maakt hem warmer, ook als die stroom de andere kant op gaat, zoals bij zonnepanelen. Dat olie en staal traag opwarmen helpt juist. En een grotere transformator heeft het rustiger en blijft koeler.',
        },
        {
          q: 'Een engineer legt uit waarom de ene transformator sneller slijt dan de andere. Waar gaat elk woord over?',
          kind: 'match',
          pairs: [
            ['Isolatiepapier', 'Het deel om het koper dat door warmte slijt'],
            ['Hotspot', 'De heetste plek binnenin, die bepaalt hoe snel dat gaat'],
            ['Trage opwarming', 'De reden dat een korte piek weinig kwaad doet'],
            ['Belastingprofiel', 'Hoeveel stroom hij levert, uur voor uur'],
          ],
          why: 'Alles draait om dat papier: is het op, dan is de transformator op. Hoe heet het wordt, hangt af van hoeveel stroom hij levert en hoe lang. Daarom kijkt een engineer naar de hele dag, en niet naar de hoogste piek.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder wil weten welke van zijn 30.000 kleine transformatoren het eerst vervangen moeten worden. Hij weet hoe oud ze zijn en hoeveel stroom ze leveren. Hoe sorteert hij ze het beste?',
          kind: 'best',
          options: ['Op leeftijd, uren boven het vermogen en storingen per type', 'Op leeftijd, want de oudste transformator gaat het eerst stuk', 'Op roest en lekken die je van buiten kunt zien', 'Op het aantal slimme meters dat erop is aangesloten'],
          answer: 'Op leeftijd, uren boven het vermogen en storingen per type',
          close: 'Op leeftijd, want de oudste transformator gaat het eerst stuk',
          why: 'Een jonge transformator die vaak te heet werd, kan er slechter aan toe zijn dan een oude die het rustig had. Hier is gemeten hoe zwaar ze werken, dus gebruik dat. Alleen op leeftijd sorteren is goed als je geen metingen en geen storingscijfers hebt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over het vervangen van netstationtransformatoren. Het plan is alles ouder dan 45 jaar te vervangen. Een engineer zegt: “Sommige van 30 jaar zijn er slechter aan toe.”',
        ask: 'Wat vraag je?',
        model: 'Welke data hebben we per transformator naast de leeftijd: belastingmetingen, hoe vaak hij boven zijn vermogen draaide, storingshistorie? Veroudering hangt af van temperatuur, dus een zwaar belaste van 30 jaar kan dichter bij het einde zitten dan een licht belaste van 45. Kunnen we de lijst rangschikken op belasting en conditie, niet alleen op leeftijd?',
        rubric: [
          'Zet vraagtekens bij leeftijd als enige criterium',
          'Koppelt veroudering aan belasting en temperatuur',
          'Stelt voor te rangschikken op belasting- en conditiedata',
        ],
      },
      sayIt: 'Leg een assetmanager uit een andere sector in 60 seconden uit waardoor een transformator veroudert en hoe je dat kunt zien.',
      terms: [
        { term: 'Hotspottemperatuur', def: 'Temperatuur op het heetste punt van de wikkeling, die de verouderingssnelheid bepaalt; ontwerpwaarde 98 °C voor standaardpapier.' },
        { term: 'Thermische traagheid', def: 'Een transformator warmt langzaam op en koelt langzaam af, over uren, dus korte pieken doen weinig kwaad.' },
        { term: 'Belastingprofiel', def: 'Het vermogen door de tijd, meestal per kwartier, met basislast en pieken.' },
        { term: 'DGA', def: 'Gas-in-olie-analyse: gassen in de olie die interne fouten verraden.' },
        { term: 'Partiële ontlading', def: 'Kleine vonkjes in isolatie die er nog niet doorheen slaan; een vroeg teken van schade.' },
      ],
    },
    {
      id: 'eng.transformers.loading',
      gist: 'Boven het typeplaatvermogen belasten kan binnen de grenzen van IEC 60076-7, als je temperatuur en levensduurverbruik bijhoudt; de koele nacht betaalt de hete avond.',
      title: 'Hoe ver kun je een transformator belasten?',
      pre: [
        {
          q: 'Op een transformator staat hoeveel hij kan leveren: zijn vermogen. Op een koude avond levert hij twee uur lang 20% meer, de rest van de dag veel minder. Mag dat?',
          options: ['Ja, als hij binnenin niet te heet wordt', 'Nee, boven het vermogen mag niet, ook niet kort', 'Ja, zolang de olie maar vers is', 'Ja, als hij jonger is dan tien jaar'],
          answer: 'Ja, als hij binnenin niet te heet wordt',
          why: 'Een transformator gaat stuk van hitte, niet van een getal op een typeplaat. Op een koude avond raakt hij zijn warmte goed kwijt, en in twee uur warmt hij maar half op. De internationale richtlijn staat dit toe, zolang je de temperatuur in de gaten houdt.',
        },
      ],
      parts: [
        {
          id: 'rating',
          title: 'Vermogen en de belastingsgids',
          teach: [
            'Het vermogen op het typeplaatje is een continue belasting bij een referentietemperatuur van de omgeving, voor IEC-transformatoren gemiddeld 20 °C, waarbij de hotspot 98 °C haalt. Echte belasting is nooit continu: ze volgt het belastingprofiel, en de lucht is vaak kouder.\n\nDe belastingsgids (loading guide), IEC 60076-7, laat je boven het vermogen gaan zolang je temperatuur en veroudering bijhoudt. Een koude winteravond is het makkelijke geval: koude lucht koelt goed, precies als de warmtepomppiek komt.',
          ],
          why: [
            'Het typeplaatvermogen is de stroom waarbij de wikkeling bij een standaard omgevingstemperatuur precies de ontwerptemperatuur haalt. Koudere lucht voert meer warmte af, dus er is ruimte om meer te belasten. Echte belasting is ook zelden de hele dag continu.',
          ],
          simpler: [
            'Het typeplaatje is als het tempo waarop een hardloper de hele dag kan blijven lopen bij een standaard temperatuur. Is het koud, dan kan het tempo een tijd hoger, want het lichaam raakt de warmte makkelijker kwijt. Een transformator draait bovendien zelden de hele dag op volle kracht.',
          ],
          ask: ['r5'],
        },
        {
          id: 'rate',
          title: 'De relatieve verouderingssnelheid',
          teach: [
            'De gids werkt met de relatieve verouderingssnelheid (relative ageing rate): 1 bij een hotspot van 98 °C, verdubbeld per 6 °C warmer en gehalveerd per 6 °C kouder. Tel snelheid × uren op over een dag en je krijgt het levensduurverbruik (loss of life) in “normale uren”.\n\nEen dag met een hete avond en een lange koele nacht kan minder dan 24 normale uren verbruiken: de hete avond wordt betaald door de koele nacht. Een dag die lang heet blijft, verbruikt meer dan 24.',
          ],
          why: [
            'Papier verslijt sneller naarmate het heter is: elke 6 °C erbij verdubbelt het tempo, elke 6 °C eronder halveert het. Daarom tel je tempo maal tijd per periode op, zodat een koele nacht een hete avond kan goedmaken.',
          ],
          simpler: [
            'Zie het dagbudget van een huishouden: een dure avond is te betalen als de rest van de dag zuinig is. Zo telt de netbeheerder de veroudering over alle uren bij elkaar op. De hete avond kost veel, de koele nacht bijna niets, en het totaal bepaalt of de dag te zwaar was.',
          ],
          example: {
            kind: 'worked',
            text: 'Een station van 400 kVA voedt een straat waar warmtepompen zijn gekomen. De monitoring laat op koude avonden 4 uur per dag een hotspot van 110 °C zien en 20 uur rond 80 °C.\n\nBij 110 °C veroudert de transformator ongeveer vier keer zo snel als bij 98 °C; bij 80 °C ongeveer een achtste. Samen is dat ruim 18 normale uren levensduur voor die dag, onder de 24. De hotspot blijft onder 120 °C, dus de planner laat de transformator staan en zet het station op de lijst voor een transformator van 630 kVA over twee jaar.',
          },
          ask: ['r0'],
        },
        {
          id: 'limits',
          title: 'Grenzen naast veroudering',
          teach: [
            'Er zijn grenzen naast veroudering. Voor distributietransformatoren geeft de gids bij normale cyclische belasting (normal cyclic loading) hoogstens 1,5 keer de nominale stroom, een hotspot van 120 °C en een topolietemperatuur (top-oil temperature), de temperatuur van de olie bovenin de tank, van 105 °C. Bij noodbelasting (emergency loading), na een storing elders, mag het tijdelijk tot 1,8 keer de nominale stroom en een hotspot van 140 °C.\n\nBoven zo’n 140 °C kunnen er gasbellen ontstaan in papier en olie, die meteen een doorslag kunnen geven.',
          ],
          why: [
            'Bij hoge temperatuur gebeurt meer dan langzaam verouderen. Vanaf ongeveer 140 °C komt vocht in het papier vrij als gasbellen, die de isolatie meteen kunnen laten doorslaan. Daarom ligt er een grens op hotspot, topolie en stroom.',
          ],
          simpler: [
            'Zie een snelkookpan: langzaam stoven kan lang, maar boven een bepaalde temperatuur kan de stoom plotseling de pan laten ontsnappen. Daarom zit er een grens aan de temperatuur, ook als het eten er nog niet onder lijdt. Zo ook boven een bepaalde hotspot: er ontstaan bellen die direct schade doen.',
          ],
          ask: ['r1', 'r3', 'r4'],
        },
        {
          id: 'data',
          title: 'De data die je nodig hebt',
          teach: [
            'Daarvoor heb je data nodig: de belasting per kwartier, de omgevingstemperatuur, liefst de topolietemperatuur. Netstationmonitoring en slimme meters leveren dat nu voor veel netstations. Een thermisch model rekent belasting om naar hotspot en veroudering.\n\nExperts zijn het oneens over marges: hoe zeker zijn we van de gemeten belasting, van de koeling van een kiosk in een hete zomer, van de echte staat van 40 jaar oud papier?',
          ],
          why: [
            'Een thermisch model rekent uit hoe warm olie en wikkeling worden: de belasting stopt er warmte in, de omgeving voert die af. Zonder belasting per kwartier en buitentemperatuur valt er niets uit te rekenen, en de topolie controleert het model.',
          ],
          simpler: [
            'Zie een weerbericht: zonder temperatuur, wind en luchtdruk kan niemand voorspellen wat het weer wordt. Zo heeft een model voor de temperatuur van een transformator de belasting en de buitentemperatuur nodig, plus een meting van de olie om te controleren of het model klopt.',
          ],
          ask: ['r6'],
        },
        {
          id: 'traps',
          title: 'Typische fouten',
          teach: [
            'Typische fouten: een station alleen op zijn piek beoordelen; het vermogen bij 20 °C gebruiken op een zomerdag van 32 °C in een kiosk in de zon; vergeten dat een lange zonnepiek in warme lucht zwaarder is dan een korte winterpiek.\n\nEen scherpe vraag: “Hoeveel uur zat de hotspot vorig jaar boven 98 °C, en hoeveel levensduur kostte dat?”',
          ],
          why: [
            'Een piek zegt niet hoe lang het heet bleef. Warme buitenlucht en een kiosk in de zon voeren minder warmte af dan de omgeving van het typeplaatje. Daarom telt de combinatie van hoogte, duur en luchttemperatuur.',
          ],
          simpler: [
            'Zie een kop koffie: in een koude kamer is de koffie binnen minuten afgekoeld, in een warme kamer blijft ze veel langer heet. Dezelfde belasting verwarmt een transformator dus niet steeds even sterk: het hangt af van de lucht eromheen en van hoe lang de belasting duurt.',
          ],
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Hij piekt op 115%, maar alleen drie uur op koude avonden. Qua veroudering prima; let op bij een hittegolf.”',
      recall: [
        {
          q: 'Hoe heter een transformator, hoe sneller hij slijt. Vandaag was hij vijf uur heel heet en negentien uur koel. Hoe bereken je hoeveel hij vandaag is gesleten?',
          options: ['Meet om twaalf uur hoe warm de olie is, en reken daarmee', 'Reken 24 uur lang met het heetste moment van de dag', 'Neem de gemiddelde temperatuur van de dag, en reken daarmee', 'Reken de hete en de koele uren apart, en tel de slijtage op'],
          answer: 'Reken de hete en de koele uren apart, en tel de slijtage op',
          hint: 'Een heet uur en een koel uur slijten niet even hard. Kun je ze dan op één hoop gooien?',
          why: 'Elke 6 graden erbij gaat de slijtage twee keer zo snel. Vijf hete uren kunnen dus meer kosten dan de negentien koele samen. Een gemiddelde verstopt dat, en rekenen met het heetste moment maakt het veel te erg.',
        },
        {
          q: 'Een richtlijn zegt hoe zwaar je een transformator elke dag een paar uur mag belasten. Hij mag binnenin niet te heet worden. Waarvoor stelt de richtlijn nog meer een grens?',
          options: ['Voor niets: blijft hij binnenin koel, dan mag de rest', 'Voor zijn leeftijd, en hoe vaak zijn spanning is bijgesteld', 'Voor hoeveel stroom er loopt, en hoe heet de olie wordt', 'Voor de temperatuur buiten, en hoe vochtig de lucht is'],
          answer: 'Voor hoeveel stroom er loopt, en hoe heet de olie wordt',
          hint: 'De heetste plek kun je moeilijk meten. Wat kun je makkelijker in de gaten houden?',
          why: 'De heetste plek (de hotspot) zie je niet, maar de stroom en de olie kun je meten. Voor een dagelijkse piek is de grens 1,5 keer de normale stroom en 105 graden voor de olie bovenin. In een noodgeval mag het even hoger.',
        },
        {
          lintOk: 'Zonnepanelen leveren gelijkstroom, dus dit klinkt technisch; de omvormer maakt er wisselstroom van.',
          q: 'Een transformator heeft twee pieken die even hoog zijn: een lange op hete zomermiddagen door zonnepanelen, en een korte op winteravonden. Waarom is de zomerpiek zwaarder voor hem?',
          options: ['Zonnepanelen geven gelijkstroom, en die verwarmt het koper meer', 'De lucht is warm, en de olie heeft de tijd om op te warmen', 'Hij staat ’s zomers in een lagere stand, en dat kost meer energie', 'De lucht is ’s zomers vochtig, en dat tast zijn papier sneller aan'],
          answer: 'De lucht is warm, en de olie heeft de tijd om op te warmen',
          why: 'Hij moet zijn warmte kwijt aan de buitenlucht, en die is ’s zomers al warm. Bovendien schijnt de zon urenlang, zodat de olie helemaal op temperatuur komt. Een korte piek in de vrieskou is voorbij voordat hij echt heet is.',
        },
        {
          lintOk: 'Een regelschakelaar die vastloopt door hitte is een geloofwaardige schade; de les noemt gasbellen in de isolatie.',
          q: 'Door een storing krijgt een transformator veel te veel te verwerken. Binnenin wordt het heter dan 140 °C. Waarom is dat gevaarlijk, ook als het maar kort duurt?',
          options: ['De olie wordt dik en stroomt niet meer rond', 'De schakelaar die de spanning bijstelt, loopt vast', 'De ijzeren kern verliest voorgoed meer energie', 'Er komen gasbellen, en daar slaat de stroom doorheen'],
          answer: 'Er komen gasbellen, en daar slaat de stroom doorheen',
          why: 'In het papier zit altijd wat vocht. Bij die hitte wordt het gas, en een gasbel houdt spanning veel slechter tegen dan olie. Er kan dus meteen kortsluiting ontstaan. Dat is iets anders dan slijtage, want die gaat langzaam.',
        },
        {
          q: 'Er zijn grenzen aan hoe heet een transformator binnenin mag worden en hoeveel stroom hij mag leveren. Wat betekent elke waarde?',
          kind: 'match',
          pairs: [
            ['98 °C binnenin', 'Hiervoor is hij gebouwd, dag en nacht'],
            ['120 °C binnenin', 'De grens voor een dagelijkse piek van een paar uur'],
            ['1,8 keer de normale stroom', 'De grens in een noodgeval dat langer duurt'],
            ['140 °C binnenin', 'Direct gevaar: er kunnen gasbellen in de olie komen'],
          ],
          why: 'Zie het als een toerenteller: tot 98 graden op de heetste plek (de hotspot) is het groene deel. Tot 120 mag, maar het kost levensduur. In een noodgeval, als een buurstation uitvalt, mag er tijdelijk meer stroom door. Bij 140 kan er meteen kortsluiting komen.',
        },
        {
          q: 'Op een transformator staat 400 kVA. Wat klopt er over dat getal? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Zoveel mag hij dag en nacht leveren bij een normale temperatuur', 'Op een koude avond kan hij er wel even boven', 'Komt hij erboven, dan gaat hij meteen stuk', 'Erboven mag, als je bijhoudt hoe heet hij wordt', 'Het houdt al rekening met lange hete zomermiddagen'],
          answers: ['Zoveel mag hij dag en nacht leveren bij een normale temperatuur', 'Op een koude avond kan hij er wel even boven', 'Erboven mag, als je bijhoudt hoe heet hij wordt'],
          why: 'Het getal gaat uit van een vaste belasting bij een normale buitentemperatuur. In het echt is het soms kouder en soms warmer. Bij vorst kan hij dus meer, in een hittegolf minder. Er te lang boven kost levensduur, maar hij knapt niet ineens.',
        },
        {
          q: 'Een netbeheerder wil berekenen hoe heet een transformator binnenin wordt. Er zit geen thermometer op de heetste plek (de hotspot). Welke gegevens heeft hij nodig?',
          options: ['Hoeveel stroom hij elk kwartier levert, en hoe warm de lucht is', 'Wat hij heeft gekost, en in welk jaar hij is gebouwd', 'Hoeveel klanten erop zitten, en hoe groot hun zekeringen zijn', 'Hoe hij binnenin is aangesloten, en wat er op zijn typeplaat staat'],
          answer: 'Hoeveel stroom hij elk kwartier levert, en hoe warm de lucht is',
          why: 'De stroom maakt de warmte, en de buitenlucht bepaalt hoe goed die weg kan. Per kwartier, want een korte piek warmt de olie nauwelijks op en een lange wel. Meet je ook de olie, dan wordt de berekening nauwkeuriger.',
        },
      ],
      practice: [
        {
          q: 'Een transformator levert op koude avonden 25% meer dan waarvoor hij gebouwd is. Een planner wil hem meteen vervangen. Wat is de beste eerste vraag?',
          kind: 'best',
          options: ['Hoe oud is de transformator, en wanneer is hij nagekeken?', 'Welke grotere transformator is snel leverbaar, en wat kost die?', 'Kan zijn spanning een stand hoger, zodat de stroom daalt?', 'Hoe lang duurt die piek, en hoe heet wordt hij dan binnenin?'],
          answer: 'Hoe lang duurt die piek, en hoe heet wordt hij dan binnenin?',
          close: 'Hoe oud is de transformator, en wanneer is hij nagekeken?',
          why: 'Een korte piek op een koude avond kan hij prima aan. Pas als hij lang duurt en het binnenin te heet wordt, is er haast. De leeftijd is een goede tweede vraag: doet de piek kwaad, dan gaat een oude voor. Een andere stand verandert de spanning, niet de drukte.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een planner zegt dat 300 netstations in een regio “overbelast” zijn omdat hun winterpiek boven 100% van het vermogen komt, en wil ze binnen drie jaar allemaal vervangen.',
        ask: 'Wat vraag je?',
        model: 'Overbelast volgens welke maat? Een piek boven 100% gedurende een paar koude uren kan binnen de belastingsgids vallen. Kunnen we per station uit de monitoringdata en de buitentemperatuur de uren met een hotspot boven 98 °C, het dagelijkse levensduurverbruik en de hoogste hotspot berekenen? Dan vervangen we eerst de stations die echt snel verouderen of de grenzen raken, en houden we de rest in de gaten.',
        rubric: [
          'Zet vraagtekens bij een piek boven 100% als enige criterium',
          'Vraagt om hotspot-uren en levensduurverbruik uit echte data',
          'Stelt voor te rangschikken op veroudering en grenzen, niet op piek',
        ],
      },
      sayIt: 'Leg een manager in 60 seconden uit waarom een transformator op 115% niet altijd overbelast is.',
      terms: [
        { term: 'Relatieve verouderingssnelheid', def: 'Verouderingstempo vergeleken met een hotspot van 98 °C: daar 1, verdubbeld per 6 °C warmer.' },
        { term: 'Levensduurverbruik', def: 'De veroudering in een periode, in normale uren: de som van verouderingssnelheid × uren.' },
        { term: 'Normale cyclische belasting', def: 'Een dagelijkse belastingcyclus die boven het vermogen mag komen zolang dagelijkse veroudering en grenzen (hotspot 120 °C) gehaald worden.' },
        { term: 'Noodbelasting', def: 'Belasting boven de normale grenzen na een storing elders, tijdelijk, met snellere veroudering op de koop toe.' },
        { term: 'Topolietemperatuur', def: 'Temperatuur van de olie bovenin de tank; makkelijker te meten dan de hotspot.' },
      ],
    },
    {
      id: 'eng.transformers.dga',
      gist: 'Sleutelgassen wijzen op bepaalde soorten fout, maar één waarde zegt weinig: kijk naar niveaus, verhoudingen en toenamesnelheid.',
      title: 'De olie lezen: DGA en papiertests',
      pre: [
        {
          q: 'Hitte in een transformator maakt gas in de olie. Een vonk geeft acetyleen, een hete plek etheen. Verhit papier om de draden geeft koolmonoxide. Een lab vindt veel etheen, wat koolmonoxide en bijna geen acetyleen. Waar zoek je?',
          options: ['Bij een schakelaar, want die geeft een vonk bij het omzetten', 'Bij een lek waardoor er vocht in de olie komt', 'Bij de koeling, want de olie is overal te warm', 'Bij een slecht contact, vlak bij de draden'],
          answer: 'Bij een slecht contact, vlak bij de draden',
          why: 'Etheen wijst op één plek die veel te heet wordt, en koolmonoxide zegt dat daar papier in de buurt zit. Zonder acetyleen is een vonk niet waarschijnlijk. Is de olie overal wat te warm, dan wordt het niet heet genoeg voor veel etheen. Eén gas zegt dus weinig, de combinatie wijst de plek aan.',
        },
      ],
      parts: [
        {
          id: 'gases',
          title: 'Sleutelgassen en drie controles',
          teach: [
            'Een sleutelgas (key gas) is het gas dat op één soort fout wijst: waterstof op partiële ontlading, methaan en ethaan op oververhitting bij lage temperatuur, etheen op hetere oververhitting, acetyleen op vlambogen, koolmonoxide en kooldioxide op verhit papier.\n\nEén waarde zegt weinig. IEC 60599 en IEEE C57.104 kijken naar drie dingen: niveaus tegenover typische waarden voor dat type transformator, verhoudingen tussen gassen, en de toenamesnelheid (rate of change), hoe snel een gas groeit tussen monsters.',
          ],
          why: [
            'Elke fout verhit of ontlaadt de olie bij een andere temperatuur, en elke temperatuur breekt de oliemoleculen tot andere gassen af: ontlading geeft vooral waterstof, hitte etheen, een vlamboog acetyleen. Het gasmengsel is zo een vingerafdruk van de fout.',
          ],
          simpler: [
            'Zie een spoorzoeker in het bos: elk dier laat een ander spoor achter, en een enkele voetafdruk zegt weinig. Het gaat om de reeks sporen en hoe vers ze zijn: dat vertelt welk dier er loopt en of het dichterbij komt. Zo lees je ook de gassen in de olie.',
          ],
          ask: ['r4'],
        },
        {
          id: 'duval',
          model: { id: 'eng.transformers.dga.duval', after: 0 },
          title: 'De Duvaldriehoek',
          teach: [
            'De Duvaldriehoek (Duval triangle) is de bekendste verhoudingsmethode. Neem methaan, etheen en acetyleen, druk elk uit als deel van hun som, en zet het punt in een driehoek met zones: PD (partiële ontlading), D1 en D2 (vlambogen met lage en hoge energie), T1, T2 en T3 (oververhitting onder 300 °C, 300 tot 700 °C, boven 700 °C) en DT (een mengvorm).\n\nVoorbeeld: 300, 190 en 10 ppm geven 60%, 38% en 2%: weinig acetyleen, een middelgroot aandeel etheen: zone T2, oververhitting van 300 tot 700 °C.',
          ],
          why: [
            'De verhouding tussen methaan, etheen en acetyleen verandert met de temperatuur van de fout: bij lage hitte komt vooral methaan vrij, bij hogere meer etheen, bij een vlamboog acetyleen. Het punt landt zo in de passende zone.',
          ],
          simpler: [
            'Zie het mengen van verf uit verschillende potjes: aan de kleur zie je hoeveel van elk erin zit, ongeacht hoeveel verf er is. De driehoek doet hetzelfde met de gassen. Niet de hoeveelheid maar het aandeel bepaalt het punt, en dus de zone van de fout.',
          ],
          ask: ['r0'],
        },
        {
          id: 'paper',
          title: 'Furanen en het papier',
          teach: [
            'Over het papier vertelt de olie minder, en papier kun je niet bemonsteren zonder de transformator te openen. Furaananalyse (furan analysis) meet furanen, stoffen die alleen ontstaan als papier afbreekt. Ze hangen samen met de polymerisatiegraad (degree of polymerisation, DP), de lengte van de cellulose­ketens: zo’n 1.000 tot 1.200 voor nieuw papier, rond 200 tegen het einde, als het papier bros wordt en kan scheuren onder de krachten van een kortsluiting.\n\nVocht in het papier versnelt de veroudering een paar keer en verlaagt de doorslagsterkte.',
          ],
          why: [
            'Als de celluloseketens in het papier breken, komen furanen vrij in de olie. Hoe meer furanen, hoe korter de ketens, en korte ketens zijn zwak. Zo is de olie een venster op het papier, dat zelf niet te bemonsteren is.',
          ],
          simpler: [
            'Zie een touw dat gedraaid is van lange vezels: hoe meer vezels breken, hoe zwakker het wordt, en de kleine stukjes blijven in de omgeving achter. Furanen zijn die stukjes in de olie: ze laten zien hoe kort de vezels van het papier geworden zijn.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'practice',
          title: 'Bemonsteren in de praktijk',
          teach: [
            'In de praktijk worden grote transformatoren een of twee keer per jaar bemonsterd, met online monitors op kritieke exemplaren. Het labrapport geeft niveaus; de assetengineer leest trends samen met de historie, de belasting en recente gebeurtenissen, zoals een kortsluiting vlakbij of onderhoud aan de regelschakelaar.\n\nEen bekende valkuil: een regelschakelaar waarvan de eigen olie naar de hoofdtank lekt, zodat normale schakelgassen op een interne vlamboog lijken.',
          ],
          why: [
            'Een gasniveau is de optelsom van wat er al was. Wat nu gebeurt zie je aan de verandering tussen monsters. Een lekkende regelschakelaar of een kortsluiting vlakbij geeft gassen die op een fout lijken, zonder dat papier of wikkeling stukgaat.',
          ],
          simpler: [
            'Zie de weegschaal in de badkamer: een getal zegt niet of je aankomt, pas het verloop in de tijd zegt dat. Zo zegt een gasniveau weinig, en de verandering tussen monsters veel. Kijk ook wat er vlak ervoor is gebeurd, want dat kan het getal verklaren.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'debate',
          title: 'Grenswaarden en scherpe vragen',
          teach: [
            'Experts zijn het oneens over grenswaarden: de IEEE- en IEC-waarden zijn algemeen, en netbeheerders met grote bestanden zetten hun eigen grenzen uit statistiek. Een ander debat: wanneer rechtvaardigt een stijgend gas het uit bedrijf nemen van een 150/10 kV-transformator, met al het schakelwerk en risico dat dat meebrengt?\n\nEen scherpe vraag: “Is dit een hoog niveau of een snelle stijging? Wat veranderde er tussen de laatste twee monsters?”',
          ],
          why: [
            'Een grenswaarde is een gemiddelde over veel transformatoren, maar elk exemplaar heeft een eigen normaal niveau. Een hoog niveau kan stabiel zijn, een laag niveau dat snel stijgt kan een actieve fout zijn. Uitschakelen kost schakelwerk en risico.',
          ],
          simpler: [
            'Zie een waakhond: een hond die bij elk geluid blaft is niet meer te horen, maar een hond die nooit blaft is nutteloos. Vraag je dus af: blaft die al lang zo vaak, of pas sinds vandaag? Pas daarna besluit je of een grote transformator uit bedrijf moet.',
          ],
          example: {
            kind: 'faded',
            text: 'Een 150/20 kV-transformator van 63 MVA, 35 jaar oud. De laatste twee monsters, zes maanden uit elkaar: methaan 80 → 120 ppm, etheen 150 → 260 ppm, acetyleen 15 → 20 ppm, koolmonoxide 400 → 450 ppm. De belasting was normaal. Furanen zijn gematigd, passend bij een DP van zo’n 500. In de Duvaldriehoek is het laatste monster 30% methaan, 65% etheen en 5% acetyleen.',
            ask: 'Op welk soort fout wijst de driehoek, hoe dringend is het, en wat doe je nu?',
            reveal: 'Vooral etheen en weinig acetyleen: de hete thermische zone T3, waarschijnlijk een slecht contact, een hete verbinding of circulerende stroom in de kern, geen vlamboog. Etheen groeide van 150 naar 260 ppm in zes maanden: een echte trend.\n\nKoolmonoxide bewoog nauwelijks, dus het papier doet nog niet duidelijk mee. Volgende stappen: maandelijks bemonsteren of een online monitor plaatsen, verbindingen en doorvoeringen (bushings) met thermografie controleren, een inspectie plannen in het volgende onderhoudsvenster, en noodbelasting intussen beperken.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is T3 in de driehoek: heet metaal, geen vlamboog. Etheen zeventig procent omhoog in zes maanden, dus we bemonsteren nu maandelijks.”',
      recall: [
        {
          q: 'Een lab vergelijkt drie gassen uit de olie van een transformator. Van elke 100 delen zijn er 88 methaan (van matige hitte) en 12 etheen (van grote hitte). Er is bijna geen acetyleen (van vonken en vlambogen). Wat is er binnenin mis?',
          options: ['Er springen vonken over bij een los contact', 'Er staat een vlamboog tussen de draden', 'Er wordt iets te warm, maar onder de 300 °C', 'Er wordt iets gloeiend heet, boven de 700 °C'],
          answer: 'Er wordt iets te warm, maar onder de 300 °C',
          why: 'Je kijkt welk gas het grootste deel is. Hier is dat het gas van matige hitte, dus zoek je een plek die te warm wordt. Boven 700 graden zou etheen het grootste deel zijn. Bij vonken of een vlamboog zou je veel meer acetyleen vinden. De methode heet de Duvaldriehoek.',
        },
        {
          q: 'Acetyleen in de olie van een transformator wijst op vonken. In twee maanden steeg het van 2 naar 8 ppm (deeltjes per miljoen). Het alarm gaat pas bij een hogere waarde af. Wat doe je?',
          options: ['Binnen een paar dagen opnieuw laten meten, en de oorzaak zoeken', 'Over drie maanden weer meten, want de waarde is nog laag', 'De olie laten zuiveren, dan is het acetyleen er weer uit', 'Het alarm lager zetten, zodat je het de volgende keer hoort'],
          answer: 'Binnen een paar dagen opnieuw laten meten, en de oorzaak zoeken',
          hint: 'Eén meting is een foto, twee metingen zijn een film. Wat zie je in deze film?',
          why: 'Staat het gas al jaren op 2, dan is er niets aan de hand. Springt het in twee maanden naar 8, dan vonkt er nu iets, en drie maanden wachten is gevaarlijk. Zuiver je de olie, dan verdwijnt het bewijs, niet de vonk. Een lager alarm is nuttig, maar pas daarna.',
        },
        {
          q: 'Een transformator is 35 jaar oud. De eigenaar wil weten hoe lang hij nog meekan. Een lab zoekt in de olie naar furanen. Wat verraden die stoffen?',
          options: ['Hoe ver het papier om het koper is afgebroken', 'Of er nu een vlamboog in de transformator staat', 'Hoeveel water de olie nog kan opnemen', 'Bij welke temperatuur de olie in brand vliegt'],
          answer: 'Hoe ver het papier om het koper is afgebroken',
          why: 'Het papier bepaalt hoe oud een transformator kan worden, maar je kunt er niet bij zonder hem open te maken. Furanen ontstaan als papier uit elkaar valt, en ze komen in de olie terecht. Zo lees je de staat van het papier uit een flesje olie. Een vlamboog verraadt een ander stofje: acetyleen.',
        },
        {
          q: 'Een netbeheerder laat de olie van een transformator elk jaar onderzoeken op gassen die op een fout kunnen wijzen. Waarom zegt een stijging tussen twee monsters vaak meer dan één hoge waarde?',
          options: ['Labs verwisselen vaak monsters van verschillende transformatoren', 'Gasniveaus dalen vanzelf na het bemonsteren', 'Een snelle stijging wijst op een fout die nu actief is', 'De norm IEC 60599 verbiedt het gebruik van één monster'],
          answer: 'Een snelle stijging wijst op een fout die nu actief is',
          why: 'De ene transformator heeft van zichzelf meer gas in de olie dan de andere, soms van een oude, gestopte fout. Eén hoge waarde kan dus onschuldig zijn. Komt er snel gas bij, dan gebeurt er nu iets.',
        },
        {
          q: 'Gaat er in een transformator iets mis, dan ontstaat er gas in de olie. Welk gas er zit, zegt wat er misgaat. Wat hoort bij wat?',
          kind: 'match',
          pairs: [
            ['Waterstof', 'Kleine vonkjes in de isolatie (partiële ontladingen)'],
            ['Methaan en ethaan', 'Er wordt iets een beetje te warm'],
            ['Etheen', 'Er wordt iets veel te heet'],
            ['Koolmonoxide en kooldioxide', 'Er wordt papier verhit'],
          ],
          why: 'Hoe heter het wordt, hoe zwaarder de olie uit elkaar valt: eerst methaan en ethaan, daarna etheen. In papier zit zuurstof en koolstof, dus daar komen koolmonoxide en kooldioxide uit. Een vijfde gas, acetyleen, hoort bij een vlamboog, een vonk die blijft staan.',
        },
        {
          q: 'In de olie van een transformator zit meer gas dan vorig jaar. Dat kan op een fout wijzen. Zet de stappen op een verstandige volgorde.',
          kind: 'order',
          items: [
            'Vergelijk de meting met wat normaal is en met eerdere jaren',
            'Zoek op welk soort fout bij deze gassen past',
            'Ga na of een gebeurtenis die fout kan verklaren, zoals een kortsluiting',
            'Beslis of je vaker meet of hem van binnen gaat bekijken',
          ],
          why: 'Eerst weten of er wel iets aan de hand is, dan pas wat het is. Een kortsluiting vlakbij kan een eenmalige stijging verklaren, en dan is openmaken zonde. Beslis je te vroeg, dan maak je een transformator open waar niets mis mee is.',
        },
      ],
      practice: [
        {
          q: 'Een transformator is 40 jaar oud. Het gas in de olie is normaal. Een andere test geeft het papier om het koper een DP-waarde van 250. Nieuw papier heeft meer dan 1.000, bij 200 is het op. Wat concludeer je?',
          options: ['Gewoon blijven meten: zonder extra gas is er niets aan de hand', 'Het papier is bijna op: plan een nieuwe, en belast hem licht', 'Vertrouw op het gas: een test van het papier zegt weinig', 'De olie drogen: dan wordt het papier vanzelf weer sterk'],
          answer: 'Het papier is bijna op: plan een nieuwe, en belast hem licht',
          why: 'Gas verraadt een fout die nu bezig is, zoals een vlamboog. Versleten papier geeft vaak geen alarm, maar een stevige kortsluiting overleeft hij dan misschien niet. Papier wordt niet meer sterk. Een nieuwe laat lang op zich wachten, dus begin op tijd. DP (polymerisatiegraad) zegt hoe lang de vezels nog zijn.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Het lab markeert een 150/10 kV-transformator als “actie vereist” omdat waterstof boven de typische waarde zit. De assetengineer wil volgende week een spoeduitschakeling; de bedrijfsvoering zegt dat 20.000 klanten dan twee dagen op één voeding zitten.',
        ask: 'Wat vraag je voordat er besloten wordt?',
        model: 'Is waterstof hoog, of stijgt het? Wat laten eerdere monsters en de andere gassen zien: waterstof alleen, met weinig anders, wijst op partiële ontlading of zelfs op gasvorming door de olie zelf (stray gassing), niet op een dringende vlamboog. Kunnen we nu een tweede monster nemen, op een lek van de regelschakelaar controleren en een online monitor plaatsen? Stijgt het snel, dan plannen we de uitschakeling; is het stabiel, dan wachten we op een gepland venster met minder risico.',
        rubric: [
          'Vraagt naar de trend en de andere gassen, niet één niveau',
          'Denkt aan verklaringen als stray gassing of een lekkende regelschakelaar',
          'Weegt het risico van uitschakelen af tegen het conditierisico, met een snel tweede monster',
        ],
      },
      sayIt: 'Leg een manager bedrijfsvoering in 60 seconden uit wat DGA wel en niet vertelt over een transformator.',
      terms: [
        { term: 'Sleutelgas', def: 'Het gas dat op één soort interne fout wijst, zoals acetyleen op vlambogen.' },
        { term: 'Toenamesnelheid', def: 'Hoe snel een gas groeit tussen monsters, in ppm per maand of jaar; zegt vaak meer dan het niveau.' },
        { term: 'Duvaldriehoek', def: 'Diagnosemethode die de aandelen methaan, etheen en acetyleen in een driehoek met foutzones zet.' },
        { term: 'Furaananalyse', def: 'Olietest op stoffen die alleen ontstaan als papier afbreekt; een venster op de staat van het papier.' },
        { term: 'Polymerisatiegraad', def: 'DP: de lengte van de celluloseketens in papier; zo’n 1.000 tot 1.200 nieuw, rond 200 aan het einde van de levensduur.' },
      ],
    },
    {
      id: 'eng.transformers.health',
      gist: 'Een health index zegt welke transformatoren waarschijnlijk het eerst falen, maar zonder kalibratie is hij een mening met decimalen.',
      title: 'Het hele bestand: health index en vervangingskeuzes',
      pre: [
        {
          q: 'Een netbeheerder heeft 12.000 transformatoren in woonwijken. Elk jaar gaan er zo’n 60 stuk. Hoe groot is de kans dat een willekeurige transformator dit jaar stukgaat?',
          options: ['0,05%: 1 op de 2.000', '0,5%: 1 op de 200', '5%: 1 op de 20', '20%: 1 op de 5'],
          answer: '0,5%: 1 op de 200',
          why: '60 van de 12.000 is 1 op de 200, dus 0,5%. Dat lijkt niets, maar het is meer dan één storing per week. Dit gemiddelde is ook een meetlat: gaat één type veel vaker stuk, dan weet je waar je moet kijken.',
        },
      ],
      parts: [
        {
          id: 'index',
          title: 'Wat een health index doet',
          model: { id: 'eng.transformers.health.index', after: 0 },
          teach: [
            'Bij een bestand van duizenden netstationtransformatoren kan niemand elke transformator testen. Een health index, een score voor de conditie, combineert wat je wel weet: leeftijd, gemeten belasting en levensduurverbruik, type en fabrikant, inspectiebevindingen zoals lekkage en roest, en de storingshistorie van hetzelfde type.\n\nHij beantwoordt één vraag: welke transformatoren falen waarschijnlijk het eerst? Het gevolg, hoeveel klanten of welk ziekenhuis, is een aparte invoer; samen geven ze het risico.',
          ],
          why: [
            'Je kunt niet elke transformator testen, maar leeftijd, belasting, type en inspecties zijn van allemaal bekend, en elk zegt iets over hoe snel een zwak punt groeit. Samen gewogen geven ze een rangorde van wie waarschijnlijk het eerst faalt.',
          ],
          simpler: [
            'Zie een verhuurder met te veel woningen om te inspecteren. De verhuurder kijkt naar de leeftijd van het gebouw, het aantal klachten en de bekende gebreken van dat bouwtype, en knapt de woningen met de meeste kans op problemen eerst op. Een health index doet dat voor transformatoren: een rangorde van wie waarschijnlijk het eerst problemen krijgt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'score',
          title: 'Scoren en kalibreren',
          teach: [
            'Een eenvoudige index geeft elke invoer een score en een gewicht. Leeftijd 8 van 10, belasting 6 en conditie 3, gewogen met 40%, 30% en 30%, geven een score van zo’n 6.\n\nDat getal betekent niets tot je het kalibreert: kijk aan de hand van echte storingen of transformatoren met een hoge score echt vaker faalden. Kalibratie maakt van een score een faalkans per jaar. Zonder kalibratie is een index een mening met decimalen.',
          ],
          why: [
            'Een score met gewichten is een afspraak over hoe zwaar elke invoer telt, geen meting. Pas als je ziet hoe vaak transformatoren met een hoge score echt uitvielen, weet je of de gewichten kloppen.',
          ],
          simpler: [
            'Zie het eindcijfer op school: toetsen tellen zwaarder dan huiswerk, volgens afgesproken gewichten. Dat cijfer zegt pas iets als blijkt dat leerlingen met een hoog cijfer later ook echt slagen. Zo moet je de index toetsen aan echte storingen.',
          ],
          ask: ['r2', 'r1'],
        },
        {
          id: 'methods',
          title: 'CNAIM, NTA 8120 en Nestor',
          teach: [
            'In Groot-Brittannië gebruiken alle distributienetbeheerders CNAIM, een gezamenlijke methode die de toezichthouder Ofgem vaststelt, om per asset gezondheid, faalkans en risico in geld te berekenen. Nederlandse netbeheerders hebben elk hun eigen methoden binnen hun assetmanagementsysteem onder NTA 8120, de Nederlandse norm voor assetmanagement van netbeheerders.\n\nDe Nederlandse storingsregistratie Nestor, die de netbeheerders samen bijhouden, geeft storingscijfers over het hele bestand om tegen te kalibreren.',
          ],
          why: [
            'Een methode legt vast hoe je conditie, faalkans en gevolg tot risico vertaalt, zodat iedereen dezelfde taal spreekt. Zonder gezamenlijke storingsdata kan niemand zijn scores toetsen, dus een landelijke registratie levert het bewijs.',
          ],
          simpler: [
            'Zie een maatsysteem: als iedereen in hetzelfde stelsel meet, kun je resultaten vergelijken. Een gezamenlijke methode doet dat voor de gezondheid van assets, en een gedeelde storingsregistratie is de meetlat waartegen je je scores houdt.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'choices',
          title: 'Verder dan vervangen of laten staan',
          teach: [
            'De index stuurt keuzes die verder gaan dan vervangen of laten staan. Omwisselen (swap): een zwaar en een licht belaste transformator tussen twee stations verwisselen, zodat de oude een rustig leven krijgt. Opwaarderen bij verzwaring: waar een straat toch capaciteit nodig heeft, eerst de oudste vervangen. Reviseren (refurbishment), dus opknappen: olie drogen of regenereren, pakkingen (gaskets) vervangen.\n\nBij hermetische distributietransformatoren is reviseren zeldzaam; bij grote onderstationtransformatoren kan het jaren toevoegen.',
          ],
          why: [
            'De index laat zien welke transformator hard werkt en welke rustig, dus je kunt belasting verschuiven: een oude in een rustig station verslijt langzamer. Waar toch capaciteit nodig is, lost vervangen beide op.',
          ],
          simpler: [
            'Zie schoenen: wie steeds dezelfde draagt, slijt ze snel, wie ze afwisselt laat de oudste minder lopen. Zo kun je een oude transformator naar een rustig station verplaatsen. En waar toch al iets gebouwd moet worden, vervang je de oudste meteen.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'data',
          title: 'Discussies over data en fouten',
          teach: [
            'Experts zijn het oneens over data: veel transformatoren hebben geen belastingdata van vóór de slimme meter, inspecties staan in vrije tekst, en storingsoorzaken worden wisselend gecodeerd. Een gedetailleerde index op slechte data geeft schijnprecisie.\n\nTypische fout: een mooi dashboard dat op leeftijd rangschikt, met extra stappen. Een scherpe vraag: “Als we leeftijd uit de index halen, voorspelt de rangorde dan nog de storingen van vorig jaar?”',
          ],
          why: [
            'Een index rekent met wat in het dossier staat. Zijn de gegevens geschat, vrije tekst of verschillend gecodeerd, dan dragen de decimalen geen informatie. Een gedetailleerde score op slechte data ziet er nauwkeurig uit zonder het te zijn.',
          ],
          simpler: [
            'Zie een foto die je digitaal sterk vergroot: er verschijnen meer pixels, maar er komt geen detail bij. Een index met veel decimalen op slechte data doet net zo: het ziet er scherp uit zonder dat het meer weet.',
          ],
          example: {
            kind: 'faded',
            text: 'Het budget laat dit jaar 150 vervangingen toe uit een bestand van 12.000. De index geeft 400 transformatoren met een score boven 7. Daarvan staan er 120 in straten die binnen drie jaar toch verzwaard moeten worden; 90 zijn licht belaste exemplaren van een type met een bekend pakkingprobleem; de rest is oud maar licht belast, met schone inspecties.',
            ask: 'Hoe vul je de 150 plekken, en wat controleer je eerst aan de index?',
            reveal: 'Eerst de kalibratie: faalden transformatoren boven 7 de afgelopen vijf jaar echt vaker? Zo ja, begin met de 120 in verzwaringsstraten, vervangen door grotere, zodat capaciteit en conditie in één keer opgelost zijn. De 90 met het pakkingprobleem vragen misschien een goedkopere oplossing: een pakkingcampagne, geen nieuwe transformatoren.\n\nDan blijven 30 plekken over voor de oude transformatoren met het hoogste risico, gerangschikt op gevolg, zoals die voor zorginstellingen. De oude, licht belaste, schone kunnen wachten: leeftijd alleen is zwak bewijs.',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “De index zegt: vervang er 400. De helft is gewoon oud. Laat me de oude zien die heet draaien en een historie hebben.”',
      recall: [
        {
          q: 'Een netbeheerder geeft elke transformator een score voor zijn conditie: de health index. Een collega denkt dat de score eigenlijk alleen de leeftijd laat zien. Hoe ga je dat na?',
          options: ['Meer invoer toevoegen tot de scores gelijkmatig over de schaal verdeeld zijn', 'Leeftijd weglaten en kijken of de ranglijst de storingen van vorig jaar nog voorspelt', 'De fabrikant vragen de score van de transformatoren in het park te bevestigen', 'Nagaan of de gewichten van de invoer in het rekenblad samen 100% zijn'],
          answer: 'Leeftijd weglaten en kijken of de ranglijst de storingen van vorig jaar nog voorspelt',
          why: 'Klopt de ranglijst zonder leeftijd nog met de echte storingen, dan zeggen de andere gegevens ook iets. Zakt hij in elkaar, dan heeft je collega gelijk en kun je net zo goed op leeftijd sorteren.',
        },
        {
          q: 'Twee transformatoren zijn even slecht en gaan even waarschijnlijk binnenkort stuk. De oudste voedt 2.000 huizen, maar een buurstation kan die overnemen. De andere is tien jaar jonger en voedt 300 huizen, zonder reserve. Je kunt er nu één vervangen. Welke?',
          options: ['Dat maakt niet uit, want ze zijn even slecht', 'De oudste, want daar hangen de meeste huizen aan', 'De oudste, want die is al langer afgeschreven', 'De jongste, want daar vangt niets de uitval op'],
          answer: 'De jongste, want daar vangt niets de uitval op',
          hint: 'De scores zijn gelijk. Kijk naar wat er verschilt tussen de twee plekken.',
          why: 'De kans op uitval is gelijk, dus het gevolg beslist. Valt de oudste uit, dan neemt het buurstation de 2.000 huizen over. Valt de jongste uit, dan zitten 300 huizen zonder stroom tot hij vervangen is. Risico is kans maal gevolg, en bij het gevolg telt ook of er reserve is.',
        },
        {
          q: 'Een netbeheerder geeft elke transformator een score van 0 tot 100 voor zijn conditie. Hoger is slechter. Hij wil weten hoe groot de kans is dat een transformator met score 80 dit jaar kapotgaat. Hoe komt hij daarachter?',
          options: ['De score delen door 100, dus 80 wordt een kans van 80%', 'De gewichten in de score laten nakijken door monteurs', 'Tellen hoeveel met zo’n score er echt kapotgingen', 'De conditie van meer transformatoren laten meten'],
          answer: 'Tellen hoeveel met zo’n score er echt kapotgingen',
          why: 'Het aandeel met score 80 dat de afgelopen jaren echt kapotging, is de kans. Dit heet kalibreren. Zonder die vergelijking weet je alleen dat 80 slechter is dan 60, niet hoeveel. Betere gewichten of meer metingen maken de volgorde beter, maar geven nog geen kans.',
        },
        {
          q: 'Een oude transformator wordt elke avond heet, en van hitte slijt hij. Een jongere van dezelfde maat, in een andere straat, heeft het rustig. Een nieuwe kopen duurt een jaar. Wat kun je nu al doen?',
          hint: 'De twee verschillen in leeftijd en in hoe zwaar ze belast zijn. Hoe zou je dat verschil kunnen benutten?',
          options: ['Ze door één grotere transformator vervangen', 'De oude terugverkopen aan de fabriek', 'Beide straten op één transformator zetten', 'De twee van plaats laten ruilen'],
          answer: 'De twee van plaats laten ruilen',
          why: 'De oude krijgt dan het rustige werk, blijft koel en slijt bijna niet meer. De jongere is sterk genoeg voor de drukke straat. Zo koop je tijd zonder iets nieuws te kopen. Het kost wel twee keer werk en in beide straten even geen stroom.',
        },
        {
          q: 'Een netbeheerder schrijft op welke transformatoren hij gaat vervangen en waarom. In zijn plan staan vier namen. Wat is wat?',
          kind: 'match',
          pairs: [
            ['Health index', 'Een cijfer voor hoe slecht een transformator eraan toe is'],
            ['CNAIM', 'Een Britse rekenmethode voor de staat en het risico van netonderdelen'],
            ['NTA 8120', 'Nederlandse afspraken over hoe je een stroomnet beheert'],
            ['Nestor', 'Een lijst van storingen bij de Nederlandse netbeheerders'],
          ],
          why: 'Het cijfer zegt welke transformator er slecht aan toe is. De Britse methode en de Nederlandse afspraken zeggen hoe je dat netjes aanpakt. Of het cijfer klopt, zie je pas als je het naast echte storingen legt, en die staan in Nestor.',
        },
        {
          q: 'Een netbeheerder weet welke transformatoren er het slechtst aan toe zijn. Hij kan ze niet allemaal vervangen. Wat kan hij nog meer slim doen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Bij een slecht cijfer meteen bestellen, zonder na te gaan of het cijfer klopt', 'Een drukke en een rustige transformator van plaats laten ruilen', 'Bij het cijfer niet meer meetellen hoe druk een transformator is', 'De oudste vervangen waar de straat toch al open moet', 'Een grote laten opknappen: olie drogen en lekken dichten'],
          answers: ['Een drukke en een rustige transformator van plaats laten ruilen', 'De oudste vervangen waar de straat toch al open moet', 'Een grote laten opknappen: olie drogen en lekken dichten'],
          why: 'Ruilen en opknappen geven een transformator extra jaren. Vervangen waar de straat toch open moet, scheelt een keer graven. Bestellen op een cijfer dat niemand heeft getoetst, is gokken. En drukte weglaten maakt het cijfer slechter, want juist daarvan wordt hij heet.',
        },
        {
          q: 'Twee transformatoren krijgen een cijfer voor hun conditie, de health index; hoger is slechter. A krijgt 7,31 en B 7,28. Bij allebei ontbreken oude belastinggegevens. Er is geld om er één te vervangen. Wat zeg je?',
          options: ['Dit verschil zegt niets: het cijfer is preciezer dan de gegevens', 'A gaat voor: het verschil is klein, maar A is slechter', 'A gaat voor, als het cijfer op drie decimalen ook hoger is', 'Geen van beide vervangen tot de gegevens compleet zijn'],
          answer: 'Dit verschil zegt niets: het cijfer is preciezer dan de gegevens',
          why: 'Twee decimalen wekken vertrouwen, maar met ontbrekende gegevens is 0,03 verschil ruis. Dat heet schijnprecisie. Beide vallen in dezelfde grove klasse, dus kies op iets anders, zoals wie er zonder stroom komt. Wachten op volledige gegevens kan jaren duren.',
        },
      ],
      practice: [
        {
          q: 'Een netbeheerder geeft transformatoren een cijfer voor hun conditie. Hij wil toetsen of slechte cijfers echt vaker stukgaan, maar bij hem zijn dat er per type maar een paar per jaar. Welke gegevens neemt hij er het beste bij?',
          kind: 'best',
          options: ['De Britse methode, met de Britse getallen erbij', 'De leeftijd, en die zwaarder laten meetellen', 'De cijfers van de fabrikant, uit zijn eigen tests', 'De storingen van alle Nederlandse netbeheerders samen'],
          answer: 'De storingen van alle Nederlandse netbeheerders samen',
          close: 'De Britse methode, met de Britse getallen erbij',
          why: 'Een paar storingen kunnen toeval zijn. Samen hebben de netbeheerders er genoeg, in hetzelfde soort net. De Britse methode is goed om een cijfer mee op te zetten als je er nog geen hebt, maar hun getallen komen uit een ander net. Leeftijd zwaarder tellen toetst niets.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een adviseur presenteert een nieuwe health index voor 30.000 netstations, met een kleur per station. Het bestuur is onder de indruk. De index gebruikt 14 invoerwaarden, de meeste geschat.',
        ask: 'Wat vraag je?',
        model: 'Hoe is hij gekalibreerd: voorspelt de rangorde de storingen van de afgelopen vijf jaar beter dan leeftijd alleen? Welke van de 14 invoerwaarden zijn gemeten en welke geschat, en hoeveel verschuift de rangorde als de schattingen fout zijn? En hoe verandert de index onze besluiten: welke vervangingen, omwisselingen of campagnes zouden we anders doen dan nu?',
        rubric: [
          'Vraagt naar kalibratie tegen eerdere storingen en tegen leeftijd alleen',
          'Scheidt gemeten van geschatte invoer en toetst de gevoeligheid',
          'Koppelt de index aan concrete besluiten',
        ],
      },
      sayIt: 'Leg een bestuurslid in 60 seconden uit waar een health index goed voor is en hoe hij kan misleiden.',
      terms: [
        { term: 'Health index', def: 'Een score van de conditie van een asset uit leeftijd, inspecties, tests en historie, waarmee je de kans op falen schat.' },
        { term: 'CNAIM', def: 'Common Network Asset Indices Methodology: de gezamenlijke Britse methode van de toezichthouder voor assetgezondheid en risico.' },
        { term: 'Kalibratie', def: 'Scores toetsen aan echte storingen, zodat een score een faalkans wordt.' },
        { term: 'Omwisselen', def: 'Twee transformatoren tussen stations verwisselen, zodat de oudste de lichtste belasting krijgt.' },
      ],
    },
    // Onderwerp: Kabels en kabelstoringen
    {
      id: 'eng.transformers.cables',
      gist: 'In Nederland loopt bijna alle MS- en LS-stroom ondergronds, bij MS vooral door GPLK of XLPE, en de handgemaakte moffen zijn het zwakke punt.',
      title: 'MS- en LS-kabels',
      pre: [
        {
          q: 'Onder de straten liggen kilometers stroomkabel. Soms gaat er een stuk zonder dat iemand erin graaft. Waar zit de fout dan meestal?',
          options: ['Midden in een stuk kabel', 'In de koperen draad van de kabel', 'Waar twee stukken kabel aan elkaar zitten', 'Waar de kabel het netstation in gaat'],
          answer: 'Waar twee stukken kabel aan elkaar zitten',
          why: 'Een kabel komt uit de fabriek, maar zo’n verbinding maakt een monteur met de hand, in een kuil langs de weg. Een beetje vocht, een klein foutje of zakkende grond, en hij gaat jaren later stuk. Vaktaal voor zo’n verbinding is een mof.',
        },
      ],
      parts: [
        {
          id: 'families',
          title: 'GPLK- en XLPE-kabels',
          model: { id: 'eng.transformers.cables.families', after: 0 },
          teach: [
            'In Nederland loopt bijna alle MS- en LS-stroom door ondergrondse kabels. Twee families MS-kabels domineren. De oudere is GPLK: gepantserde papier-loodkabel, met in olie gedrenkt papier rond de geleiders, een loodmantel tegen vocht en een stalen pantser tegen beschadiging. Veel daarvan ligt al 40 tot 60 jaar in de grond en werkt nog prima.\n\nSinds de jaren tachtig en negentig zijn nieuwe kabels meestal XLPE, in het Nederlands ook VPE: vernet polyetheen, een taaie kunststof isolatie die lichter en droog is en makkelijker te verwerken.',
          ],
          why: [
            'Papier in olie isoleert goed, maar alleen zolang het droog en afgesloten blijft, dus heeft het een loodmantel en stalen pantser nodig. Kunststof neemt geen vocht op, daarom kan die kabel lichter en makkelijker.',
          ],
          simpler: [
            'Zie een houten en een plastic emmer: hout moet je goed afdichten, anders trekt het water erin, plastic heeft dat niet nodig en is lichter. De oude kabel is de houten emmer, met een loodmantel als afdichting. De nieuwe kabel is de plastic emmer.',
          ],
          ask: ['r4', 'r1'],
        },
        {
          id: 'joints',
          title: 'Haspels, moffen en eindsluitingen',
          teach: [
            'LS-kabels gingen dezelfde kant op: oude netten hebben papiergeïsoleerde kabels, nieuwere kunststof isolatie met aluminium geleiders.\n\nKabel komt op haspels (drums) van een paar honderd meter tot zo’n kilometer, dus een langer tracé (route) heeft moffen nodig. Een mof is een met de hand gemaakte verbinding tussen twee kabellengtes. Aan elk eind verbindt een eindsluiting de kabel met de schakelinstallatie (switchgear), de schakelaars in het station, of de transformator, en beheerst die het elektrische veld waar de kabelisolatie ophoudt.',
          ],
          why: [
            'Een haspel kan maar een beperkte lengte kabel dragen, dus een lang tracé bestaat uit stukken die in de sleuf aan elkaar komen. Waar de isolatie ophoudt, bundelt het elektrische veld zich, en een mof of eindsluiting spreidt dat weer.',
          ],
          simpler: [
            'Zie een lange treinrail die uit stukken bestaat: bij elke las is de zorg het grootst, want daar kan een knik of spleet de trein laten schokken. Zo is een mof de las in een kabel: handwerk op de plek zelf. Aan de uiteinden maakt een eindsluiting de overgang naar het station.',
          ],
          example: {
            kind: 'worked',
            text: 'Een nieuwe 10 kV-aansluiting vraagt een kabeltracé van 2,4 km. De kabel komt op haspels van 600 m, dus er zijn 4 lengtes en 3 moffen nodig, plus aan elk eind een eindsluiting. Aan de oude kant komt de nieuwe XLPE-kabel op een bestaande GPLK-kabel, dus één van die moffen is een overgangsmof.\n\nDe werkvoorbereider plant een monteur met een geldig certificaat voor overgangsmoffen en een droge, overdekte sleuf, want een vochtige overgangsmof is een klassieke storing een paar jaar later.',
          },
          ask: ['r0'],
        },
        {
          id: 'weak',
          title: 'Waarom moffen het zwakke punt zijn',
          teach: [
            'Moffen zijn het zwakke punt. Ze worden met de hand gemaakt, in een sleuf, vaak in de regen. Slordig werk, vocht en verzakking van de grond die aan de kabel trekt geven allemaal storingen, soms jaren later.\n\nEen overgangsmof, tussen oude papierkabel en nieuwe XLPE, is extra gevoelig, omdat in olie gedrenkt papier en droge kunststof andere materialen vragen. Een goede MS-mof is uren werk voor een opgeleide monteur.',
          ],
          why: [
            'Een kabel komt uit de fabriek, onder gecontroleerde omstandigheden. Een mof wordt met de hand gemaakt in een sleuf, waar vocht, vuil en haast meespelen. Een vochtige plek of scherpe rand wordt een zwak punt dat jaren later doorslaat.',
          ],
          simpler: [
            'Zie brood: de bakker maakt in de fabriek steeds dezelfde broden onder dezelfde omstandigheden, maar thuis gaat het bakken met de hand en hangt het af van weer en haast. Een kabel komt uit de fabriek, de mof wordt thuis gebakken.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'causes',
          title: 'Andere oorzaken van storingen',
          teach: [
            'Andere oorzaken: graafschade is de meest voorkomende externe oorzaak. Overbelasting maakt een kabel warm en versnelt de veroudering. Vroege XLPE-kabels kunnen last hebben van water treeing: piepkleine boomvormige kanaaltjes die in de isolatie groeien waar vocht binnenkomt, tot die doorslaat.\n\nTer plaatse zie je een tentje boven de sleuf, een monteur die krimpkousen, kunststof hulzen die strak om de mof krimpen, verwarmt met een brander, en vaak een meetwagen die de kabel test voordat hij weer in bedrijf gaat.',
          ],
          why: [
            'Een kabel wordt warm van de stroom, en warmte laat isolatie sneller verouderen. Waar vocht in kunststof komt, groeien onder het elektrische veld fijne kanaaltjes die uiteindelijk doorslaan. Graven raakt de kabel van buitenaf.',
          ],
          simpler: [
            'Zie een trui die te heet is gewassen en daarna in de regen heeft gehangen: de wol slijt en krijgt gaten. Zo verslijt een kabel van warmte en vocht. Een graafmachine is als een schaar die er plotseling doorheen knipt.',
          ],
          ask: ['r5', 'r2'],
        },
        {
          id: 'debate',
          title: 'Eerder vervangen of laten liggen',
          teach: [
            'Experts zijn het oneens over vervangen: oude GPLK-tracés vervangen voordat ze falen, of laten liggen tot de storingsdata iets anders zeggen? Sommige netbeheerders meten partiële ontlading, kleine vonkjes in de isolatie, op kabels om te beslissen.\n\nTypische fout: een mof gemaakt in een natte sleuf onder tijdsdruk. Een scherpe vraag: “Wie heeft de moffen gemaakt die faalden, onder welke omstandigheden, en leggen we dat vast?”',
          ],
          why: [
            'Een oude kabel die jaren zonder storing ligt, heeft isolatie die nog goed genoeg is, maar kan toch een zwakke mof hebben. Vervangen kost graafwerk en onderbreking, laten liggen kost kans op storing. Metingen helpen kiezen.',
          ],
          simpler: [
            'Zie het dak van een oud huis: je kunt het vervangen voor het lekt, wat veel geld kost terwijl het misschien nog lang meegaat, of wachten tot het lekt en schade krijgen. Een meting is als op zolder kijken waar het vochtig wordt.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Daar gaat het van GPLK naar XLPE, dus je hebt een overgangsmof nodig. Zorg dat iemand die bevoegd is hem maakt.”',
      recall: [
        {
          q: 'Voor een lange route komen er drie haspels met stroomkabel. In de grond moet het één kabel worden, van station naar station. Een mof verbindt twee stukken. Wat moeten de monteurs maken?',
          options: ['Eén mof, bij de eerste haspel, en verder niets', 'Drie moffen, en niets aan de uiteinden', 'Geen moffen, want het blijft één lang stuk', 'Twee moffen, en een eindsluiting aan beide kanten'],
          answer: 'Twee moffen, en een eindsluiting aan beide kanten',
          hint: 'Teken drie streepjes achter elkaar en tel de plekken ertussen.',
          why: 'Drie stukken achter elkaar hebben twee naden, net als drie treinwagons twee koppelingen. En aan beide uiteinden moet de kabel op een kast worden aangesloten, met een eindsluiting. Minder en langere stukken betekent dus minder zwakke plekken.',
        },
        {
          q: 'Monteurs graven een stroomkabel van 50 jaar oud op. Om de koperdraden zit papier met olie, en daaromheen een laag lood. Waar is dat lood voor?',
          options: ['Het houdt vocht weg bij het papier om de draden', 'Het beschermt de kabel tegen een graafmachine', 'Het voert stroom mee, net als de koperdraden', 'Het voorkomt dat de olie in de winter bevriest'],
          answer: 'Het houdt vocht weg bij het papier om de draden',
          hint: 'Bedenk waar de kabel tientallen jaren ligt, en waar het papier binnenin niet tegen kan.',
          why: 'Papier met olie houdt de spanning prima tegen, maar alleen als het droog blijft. Lood laat geen water door. Is het gescheurd, dan trekt er vocht in het papier en volgt er vroeg of laat kortsluiting. Tegen klappen zit er nog staal omheen.',
        },
        {
          lintOk: 'Bliksem is een bekende oorzaak van storingen; bij kabels in de grond wint graafwerk ruim.',
          q: 'Een stroomkabel onder de grond raakt van buitenaf beschadigd. Wat is daarvan meestal de oorzaak?',
          options: ['Een blikseminslag in de buurt van de kabel', 'Vorst die in de winter de grond optilt', 'Ratten die door de kabel heen knagen', 'Een graafmachine die de kabel raakt'],
          answer: 'Een graafmachine die de kabel raakt',
          why: 'Wie graaft, ziet de kabel pas als het te laat is. Daarom moet een aannemer vooraf kaarten opvragen van wat er in de grond ligt. Toch blijft graven de grootste oorzaak van buitenaf. Voorzichtig graven levert dus meer op dan sterkere kabels.',
        },
        {
          q: 'Een overgangsmof is een verbinding tussen twee stukken kabel die in de grond ligt. Waarom gaat zo’n mof vaker kapot dan een gewone?',
          hint: 'Vraag je af wat deze mof lastiger te monteren maakt dan een gewone. Het woord overgang helpt je.',
          options: ['Hij voert meer stroom dan de andere moffen in hetzelfde tracé', 'Hij verbindt een oude papierkabel met een nieuwe kunststofkabel', 'Hij zit vooral in oude laagspanningsnetten onder de stoep', 'Hij wordt in een fabriek gemaakt en niet in de sleuf'],
          answer: 'Hij verbindt een oude papierkabel met een nieuwe kunststofkabel',
          why: 'Papier met olie en droge kunststof vragen elk hun eigen materiaal en aanpak, en die moeten in één mof samenkomen. Dat vraagt extra vakmanschap, in een sleuf, met de hand. Een klein foutje wordt later een storing.',
        },
        {
          q: 'Een monteur praat over stroomkabels en gebruikt vier vakwoorden. Wat bedoelt hij ermee?',
          kind: 'match',
          pairs: [
            ['GPLK', 'Een oude kabel, met papier, olie en lood'],
            ['XLPE', 'Een nieuwere kabel, met kunststof om het koper'],
            ['Mof', 'De verbinding tussen twee stukken kabel'],
            ['Eindsluiting', 'Het uiteinde, waar de kabel op een kast wordt aangesloten'],
          ],
          why: 'De eerste twee zeggen waar de isolatie van gemaakt is. Dat is belangrijk als er iets stukgaat: een papierkabel vraagt andere materialen en andere handen. De laatste twee zijn plekken waar met de hand gewerkt is, en daar gaat het vaker mis.',
        },
        {
          q: 'Een stroomkabel in de grond is stukgegaan. Welke van deze dingen kunnen de oorzaak zijn? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Iemand raakte de kabel bij het graven', 'Een mof (kabelverbinding) werd met haast gemaakt, in een natte kuil', 'Bij het maken van een mof stond er een tentje over de kuil', 'Er liep lang te veel stroom door, waardoor hij heet werd', 'Vocht drong in de kunststof van een oudere kabel'],
          answers: ['Iemand raakte de kabel bij het graven', 'Een mof (kabelverbinding) werd met haast gemaakt, in een natte kuil', 'Er liep lang te veel stroom door, waardoor hij heet werd', 'Vocht drong in de kunststof van een oudere kabel'],
          why: 'Vocht en hitte zijn de grote vijanden van isolatie: ze tasten haar langzaam aan, tot de spanning erdoorheen slaat. Een tentje houdt de kuil juist droog. Graafschade is anders: die merk je vaak meteen.',
        },
        {
          q: 'Monteurs maken moffen (verbindingen tussen stroomkabels) met de hand, buiten in een kuil. Eentje is na drie jaar al stukgegaan. Je wilt voorkomen dat het vaker gebeurt. Wat vraag je?',
          options: ['Wie maakte hem, hoe was het weer, en leggen we dat vast?', 'Welke leverancier maakte de kabel, en wat kostte die?', 'Hoeveel klanten zaten zonder stroom, en hoe lang?', 'Hoe oud was de kabel aan beide kanten van de mof?'],
          answer: 'Wie maakte hem, hoe was het weer, en leggen we dat vast?',
          why: 'Een mof hoort tientallen jaren mee te gaan, dus er ging waarschijnlijk iets mis bij het maken. Weet je wie, waar en met welk weer, dan kun je andere moffen uit die week opzoeken. Staat het nergens, dan leer je er niets van.',
        },
      ],
      practice: [
        {
          q: 'Een monteur maakt in de regen een mof (verbinding) tussen twee stroomkabels. Hij wil het afmaken, want morgen moet zijn ploeg ergens anders zijn. Wat zeg je?',
          options: ['Ga door, maar test de mof daarna extra lang', 'Stop, zet er een tent over en maak de kuil eerst droog', 'Ga door: met de hoes eromheen is de verbinding straks waterdicht', 'Laat een andere monteur het in de regen afmaken'],
          answer: 'Stop, zet er een tent over en maak de kuil eerst droog',
          why: 'Water dat nu meekomt, zit straks ín de hoes en kan er niet meer uit. Een test vandaag ziet dat meestal niet, en over een paar jaar gaat het stuk. Dan moet de straat weer open. Een dag vertraging is goedkoper.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. De storingsdata laten zien dat MS-moffen van de afgelopen drie jaar vaker falen dan oudere. Een manager wil van moffenleverancier wisselen.',
        ask: 'Wat vraag je voordat er gewisseld wordt?',
        model: 'Clusteren de storingen per leverancier, of per ploeg, type mof en omstandigheden? Als er in dezelfde periode veel nieuwe monteurs zijn bijgekomen, of als er onder meer tijdsdruk wordt gewerkt, helpt een andere leverancier niks. Kunnen we de gefaalde moffen uitsplitsen naar type, ploeg, weer en leeftijd, en een paar van die moffen zelf bekijken?',
        rubric: [
          'Vraagt of de oorzaak bij het product, het vakmanschap of de omstandigheden ligt',
          'Denkt aan veranderingen in ploegen en tijdsdruk',
          'Stelt voor de storingsdata en de gefaalde moffen te analyseren',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit waarom moffen het zwakke punt zijn in een kabelnet.',
      terms: [
        { term: 'GPLK', def: 'Gepantserde papier-loodkabel: de oudere MS-kabel met in olie gedrenkt papier, loodmantel en stalen pantser.' },
        { term: 'XLPE', def: 'Vernet polyetheen (ook VPE), de moderne kunststof kabelisolatie.' },
        { term: 'Mof', def: 'Verbinding tussen twee kabellengtes, met de hand gemaakt in het veld.' },
        { term: 'Overgangsmof', def: 'Mof tussen een papiergeïsoleerde kabel en een XLPE-kabel; extra gevoelig.' },
        { term: 'Eindsluiting', def: 'Afsluiting die een kabel verbindt met een installatie of transformator.' },
        { term: 'Water treeing', def: 'Piepkleine boomvormige kanaaltjes die in vochtige XLPE-isolatie groeien tot die faalt.' },
      ],
    },
    {
      id: 'eng.transformers.faults',
      gist: 'Bij een kabelfout herstel je eerst de stroom voor de rest door het defecte stuk vrij te schakelen; pas daarna zoek je de precieze plek.',
      title: 'Kabelstoringen en herstel',
      pre: [
        {
          lintOk: 'Aggregaten zijn wat mensen bij een grote storing zien staan; omschakelen brengt de meesten eerder terug.',
          q: 'Een stroomkabel gaat stuk en 2.000 klanten zitten in het donker. De meesten kunnen ook stroom krijgen vanaf een andere kant. Wat helpt hen het snelst?',
          options: ['Omschakelen naar die andere kant', 'De kapotte plek in de kabel repareren', 'Aggregaten neerzetten in hun straten', 'Eerst uitgraven waar de kabel precies stuk is, dan omschakelen'],
          answer: 'Omschakelen naar die andere kant',
          why: 'Omschakelen is een kwestie van een paar schakelaars: dat kost minuten tot een paar uur. Zoeken, graven en repareren duurt veel langer. Je hoeft ook niet te weten waar de kabel precies stuk is, als je maar weet in welk stuk.',
        },
      ],
      parts: [
        {
          id: 'rings',
          title: 'Ringen en het openpunt',
          teach: [
            'Het MS-net is in ringen aangelegd. Elke streng, een uitgaande MS-kabel vanuit het onderstation, loopt langs een rij netstations, vaak 10 tot 20, en weer terug. Ergens in de ring zit een normaal openpunt: een schakelaar die open blijft staan, zodat elke helft van één kant gevoed wordt.\n\nAls een kabel uitvalt, schakelt de vermogensschakelaar (circuit breaker) in het onderstation, de schakelaar die een kortsluiting kan onderbreken, de streng af, en iedereen op die helft zit zonder stroom. Het bedrijfsvoeringscentrum (control room) ziet het meteen.',
          ],
          why: [
            'Een ring geeft elk station een omweg. Met een openpunt komt de stroom steeds van één kant, zodat een fout makkelijk te vinden is. Valt een kabel uit, dan schakelt de schakelaar de streng af, tot het openpunt dicht gaat.',
          ],
          simpler: [
            'Zie een ringweg om een stad met een slagboom die op een punt dicht is. Elk deel is vanaf zijn eigen kant bereikbaar. Gaat er een stuk dicht door een ongeluk, dan gaat de slagboom open en komt iedereen vanaf de andere kant de stad in.',
          ],
          ask: ['r6'],
        },
        {
          id: 'switch',
          title: 'Het stuk vinden, de levering herstellen',
          teach: [
            'Monteurs rijden naar de stations en lezen kortsluitverklikkers af, kastjes die laten zien of er foutstroom langs is gekomen. De fout zit tussen de laatste verklikker die hem zag en de eerste die niks zag.\n\nZe openen de schakelaars aan beide kanten van dat stuk. Dan gaat de vermogensschakelaar in het onderstation weer in voor de stations vóór de fout, en het normaal openpunt dicht voor de stations erachter. De meeste klanten hebben binnen één à twee uur weer stroom.',
          ],
          why: [
            'Een kortsluitverklikker springt om bij foutstroom. De fout zit tussen de laatste die sprong en de volgende die niet sprong. Is dat stuk vrijgeschakeld, dan voedt het onderstation het deel ervoor en de andere kant het deel erachter.',
          ],
          simpler: [
            'Zie een rij dominostenen die omvalt tot waar iets de rij stopt. De laatste steen die omviel en de steen daarna die bleef staan wijzen het stuk aan waar het misging. Haal je dat stuk weg en sluit je de rij van de andere kant aan, dan is de rest vrij.',
          ],
          example: {
            kind: 'worked',
            text: 'Om 14:10 valt een 10 kV-streng uit: 1.800 klanten zonder stroom. Om 14:40 zijn monteurs bij station 4 en 5; de kortsluitverklikkers laten zien dat de foutstroom wel langs station 4 ging, maar niet langs station 5. Ze openen de schakelaars tussen 4 en 5, sluiten het openpunt en het bedrijfsvoeringscentrum schakelt de streng in het onderstation weer in: om 15:30 heeft iedereen weer stroom.\n\nDe reflectiemeter zet de fout op 320 m van station 4. De stootgenerator vindt hem onder een net bestrate oprit: graafschade van vorige week. Een ploeg repareert hem de volgende dag met twee moffen; om 17:00 is de ring weer compleet.',
          },
          ask: ['r4'],
        },
        {
          id: 'locate',
          title: 'De exacte plek vinden',
          model: { id: 'eng.transformers.faults.locate', after: 0 },
          teach: [
            'Dan de precieze plek. Eerst de voorlokalisatie: een reflectiemeter, ook echometer genoemd, stuurt een puls de kabel in en meet hoe lang de echo van de fout erover doet. In een gewone MS-kabel gaat de puls zo’n 160 m per microseconde; de echotijd is heen en terug, dus die deel je door twee.\n\nDan het nalokaliseren (pinpointing): een stootgenerator stuurt hoogspanningspulsen die de fout met een klap laten doorslaan: er springt een vonk over. Een monteur loopt het tracé af met een bodemmicrofoon om hem te vinden.',
          ],
          why: [
            'Een puls die een fout raakt, kaatst terug als een echo. De afstand volgt uit echotijd en snelheid, gedeeld door twee omdat de puls heen en terug gaat. Een klap laat de fout doorslaan, zodat je die hoort.',
          ],
          simpler: [
            'Roep in een tunnel en let op hoe lang het duurt voor je de echo hoort: hoe langer, hoe verder de muur. De reflectiemeter doet dat met een puls in de kabel. De stootgenerator laat de fout daarna met een klap doorslaan, zodat je ter plekke hoort waar het is.',
          ],
          ask: ['r0', 'r1', 'r5'],
        },
        {
          id: 'repair',
          title: 'Herstel en het risico erna',
          teach: [
            'Herstel: een gat graven, het beschadigde stuk eruit, een nieuw stuk kabel met twee moffen erin, testen en terugschakelen. Dat is vaak een volle werkdag of meer, afhankelijk van de plek, vergunningen en diepte.\n\nIn de tussentijd draait de ring zonder reserve, dus een tweede storing geeft een langere onderbreking. LS-storingen zijn anders: vaak slaat een zekering (fuse) in het station door, een smeltveiligheid die bij te veel stroom doorbrandt, of brandt een LS-kabel door.',
          ],
          why: [
            'Het kapotte stuk moet eruit, en een nieuw stuk past er alleen met moffen aan beide uiteinden. Dat is graafwerk, dus het duurt een dag of meer. Zolang het duurt, ontbreekt de reserve die het openpunt gaf.',
          ],
          simpler: [
            'Zie een gebarsten tegel in een lange tegelvloer: je breekt de tegel eruit en legt er een nieuwe in, met aandacht voor de randen. Zolang het werk duurt, loopt iedereen om het gat heen. Valt er in die tijd nog een tegel weg, dan is er geen omweg meer.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'digging',
          title: 'Graafschade en KLIC',
          teach: [
            'Graafschade is een groot deel van alle storingen. Vóór mechanisch graven verplicht de wet een KLIC-melding: de grondroerder (excavator) vraagt bij het Kadaster de kaarten op van alle kabels en leidingen in het gebied. Toch worden er dagelijks kabels geraakt, omdat kaarten niet kloppen of niemand eerst met de hand een proefsleuf graaft.\n\nEen scherpe vraag na een storing: “Hoeveel van die minuten gingen naar zoeken, en hoeveel naar rijden?”',
          ],
          why: [
            'Graafmachines raken kabels omdat ze niet zien wat onder de grond ligt: ze hebben alleen de kaart, en die kan fout zijn. Een proefsleuf met de hand laat de kabel zien voordat de bak ernaast komt.',
          ],
          simpler: [
            'Zie iemand die een spijker in de muur wil slaan zonder te weten waar de leidingen lopen. Een kaartje of detector helpt, maar pas als je voorzichtig begint te boren, weet je het zeker. Zo werkt ook de kaart voor graafmachines: handig, maar niet altijd juist.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “De klanten zijn terug, het defecte stuk is vrijgeschakeld. Morgen gaan we stoten en maken we hem.”',
      recall: [
        {
          q: 'Een monteur stuurt met een reflectiemeter een puls door een kapotte kabel. Bij de breuk kaatst die terug. Hij weet hoe snel de puls gaat en na hoeveel tijd de echo komt. Waarom deelt hij zijn uitkomst door twee?',
          options: ['De puls gaat door moffen maar half zo snel', 'De puls is door de kabel heen én terug gegaan', 'De echo komt van het andere eind van de kabel', 'De puls gaat op de terugweg twee keer zo snel'],
          answer: 'De puls is door de kabel heen én terug gegaan',
          hint: 'Bedenk welke weg de puls heeft afgelegd als de echo aankomt.',
          why: 'Net als bij je echo tegen een bergwand: je stem gaat erheen en komt terug, dus de wand is half zo ver als de tijd doet denken. Vergeet je dat, dan graaf je twee keer zo ver weg als nodig.',
        },
        {
          q: 'Monteurs weten dat een kabel zo’n 800 meter verderop stuk is, maar nog niet op welke stoeptegel ze moeten graven. Ze gebruiken een stootgenerator. Wat doet die?',
          hint: 'Je hebt een afstand. Hoe vind je nu boven de grond de precieze plek?',
          options: ['Hij zet de klanten over op een andere kabel', 'Hij meet hoe lang de kabel in totaal is', 'Hij laat het knallen op de kapotte plek', 'Hij verlaagt de spanning tot de kabel het weer doet'],
          answer: 'Hij laat het knallen op de kapotte plek',
          why: 'Het apparaat stuurt stoten met hoge spanning de kabel in. Op de kapotte plek slaat een vonk over, en die klap hoor je met een microfoon op de grond. Zo weet je waar je moet graven, en hoeft niet de hele stoep open.',
        },
        {
          q: 'In een ring van stations is een kabel stukgegaan. De klanten hebben weer stroom, van de andere kant van de ring. De kabel is nog niet gerepareerd. Waarom is het nu een riskante tijd?',
          options: ['Bij een tweede storing is er geen andere kant meer over', 'Klanten krijgen van de andere kant een te hoge spanning', 'Het kapotte stuk wordt warm terwijl het open ligt', 'Het kapotte stuk blijft onder spanning tot de ploeg er is'],
          answer: 'Bij een tweede storing is er geen andere kant meer over',
          why: 'Een ring kan van twee kanten stroom krijgen, en één kant is nu weg. Gaat er nog iets stuk, dan zitten klanten zonder stroom tot de reparatie klaar is. Daarom wil je niet te lang wachten met repareren.',
        },
        {
          q: 'Een aannemer gaat met een graafmachine een geul graven. Wat moet hij in Nederland eerst doen?',
          options: ['Een vergunning vragen aan de landelijke netbeheerder', 'De energieleverancier van de klant bellen', 'De stroomkabels in de buurt laten uitschakelen', 'Kaarten opvragen van de kabels en leidingen daar'],
          answer: 'Kaarten opvragen van de kabels en leidingen daar',
          why: 'Zo ziet hij waar stroom, gas en water liggen en raakt hij niets. De aanvraag heet een KLIC-melding, en die is wettelijk verplicht. Een vergunning vertelt je niet waar iets ligt, en een hele buurt uitschakelen is niet nodig.',
        },
        {
          q: 'Een stroomkabel onder de straat gaat stuk. Wat gebeurt er, van het uitvallen tot de reparatie? Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'De beveiliging schakelt de kabel uit, en de controlekamer ziet dat',
            'Monteurs zoeken tussen welke twee netstations de fout zit',
            'Ze maken dat stuk los, en de rest krijgt weer stroom',
            'Met meetapparatuur vinden ze de precieze plek',
            'Ze graven, halen het kapotte stuk eruit en zetten er nieuwe kabel in',
          ],
          why: 'De klanten gaan voor de kabel. Weet je tussen welke twee netstations (transformatorhuisjes) het zit, dan kun je de rest al aanzetten. Pas daarna neem je de tijd om de plek te zoeken en te graven. Andersom zou iedereen uren langer in het donker zitten.',
        },
        {
          q: 'Een stroomkabel is kapot en monteurs gaan zoeken. Wat doet elk apparaat?',
          kind: 'match',
          pairs: [
            ['Vermogensschakelaar', 'Schakelt de kabel uit zodra er kortsluiting is'],
            ['Kortsluitverklikker', 'Onthoudt of er een kortsluitstroom langskwam'],
            ['Reflectiemeter', 'Meet hoe ver de kapotte plek ongeveer is'],
            ['Bodemmicrofoon', 'Hoort boven de grond waar de kapotte plek zit'],
          ],
          why: 'Ze werken van grof naar fijn. De schakelaar maakt het veilig, de verklikkers wijzen het stuk aan, de reflectiemeter geeft een afstand en de microfoon de plek om te graven. Voor die laatste moet een ander apparaat de fout laten knallen.',
        },
        {
          q: 'Een stroomkabel loopt in een ring langs de netstations (transformatorhuisjes) van een wijk. Op één punt, het openpunt, staat de ring altijd open, zodat elke helft van één kant stroom krijgt. Wat heb je daaraan bij een storing?',
          hint: 'Zie de ring als een lus die op één plek open staat. Wanneer zou het helpen die opening te verplaatsen?',
          options: ['Je ziet aan het openpunt waar in de kabel de fout zit', 'Er kan door de andere helft twee keer zoveel stroom', 'Je sluit het, en de stroom komt dan van de andere kant', 'De klanten krijgen zolang een hogere spanning'],
          answer: 'Je sluit het, en de stroom komt dan van de andere kant',
          why: 'Dankzij de opening valt bij een storing maar één helft uit. Eerst maken monteurs het kapotte stuk los. Dan sluiten ze het openpunt, en de stroom komt van de andere kant bij het deel dat nog goed is. Repareren kan daarna.',
        },
      ],
      practice: [
        {
          q: 'Een stroomkabel is al drie dagen kapot. De klanten krijgen zolang stroom van de andere kant, maar een reserve is er nu niet. De reparatie wacht op een vergunning. Wat doe je?',
          options: ['Rustig wachten, want de klanten hebben weer stroom', 'De kapotte kabel weer inschakelen, zodat er reserve is', 'De reparatie laten voorgaan, en ander werk aan die kabels uitstellen', 'De klanten een brief sturen dat de stroom weer kan uitvallen'],
          answer: 'De reparatie laten voorgaan, en ander werk aan die kabels uitstellen',
          why: 'Gaat er nu nog iets stuk, dan is er geen andere kant meer en duurt het donker lang. Dus wil je snel repareren en tot die tijd niets riskeren. De kapotte kabel inschakelen geeft meteen weer kortsluiting, en dat is gevaarlijk.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder in een project over storingsduur. In de ene regio duurt het gemiddeld 95 minuten om klanten terug te schakelen; in een andere 40 minuten. De manager van de trage regio zegt: “Ons gebied is groter.”',
        ask: 'Wat vraag je?',
        model: 'Laten we die 95 minuten opknippen in stappen: tijd tot de melding, tot het uitsturen, reistijd, het defecte stuk vinden, schakelen. Waar zit het verschil met de andere regio? Als reistijd het grootste deel is, helpen schakelen op afstand of kortsluitverklikkers in belangrijke netstations misschien meer dan extra ploegen. Duurt het vinden van het stuk lang, dan ontbreken er misschien verklikkers.',
        rubric: [
          'Knipt de hersteltijd op in stappen',
          'Vergelijkt de stappen tussen de regio’s',
          'Koppelt de grootste stap aan een concrete oplossing zoals schakelen op afstand of verklikkers',
        ],
      },
      sayIt: 'Leg een manager klantenservice in 60 seconden uit wat er gebeurt tussen een storing in een MS-kabel en de reparatie.',
      terms: [
        { term: 'Streng', def: 'Eén uitgaande MS-kabelroute vanuit een onderstation, met de MS-stations erop.' },
        { term: 'Normaal openpunt', def: 'De schakelaar in een MS-ring die openstaat; je sluit hem om een deel van de andere kant te voeden.' },
        { term: 'Kortsluitverklikker', def: 'Indicator die laat zien of meldt dat er foutstroom langs is gekomen.' },
        { term: 'Reflectiemeter', def: 'Meetapparaat (ook echometer) dat een puls de kabel in stuurt en de echo van de fout timet.' },
        { term: 'Stootgenerator', def: 'Apparaat dat de fout laat doorslaan zodat je hem precies kunt vinden.' },
        { term: 'KLIC-melding', def: 'Verplichte melding voor je gaat graven, om de ligging van kabels en leidingen op te vragen.' },
      ],
    },
    {
      id: 'eng.transformers.diagnostics',
      gist: 'Partiële ontlading verraadt zwakke plekken vaak maanden tot jaren voor een doorslag; PD vindt losse zwakke plekken, tan delta beoordeelt de hele kabel.',
      title: 'Kabels testen voordat ze falen',
      pre: [
        {
          q: 'Een netbeheerder wil weten welke oude stroomkabels bijna stukgaan, zonder ze op te graven. Wat geeft de beste aanwijzing?',
          options: ['Boven de grond langs de kabels lopen en kijken', 'In de administratie opzoeken hoe oud de kabels zijn', 'Meten hoe goed het koper de stroom geleidt', 'Meten of er kleine vonkjes in de isolatie springen'],
          answer: 'Meten of er kleine vonkjes in de isolatie springen',
          why: 'Een kabel gaat meestal stuk doordat de isolatie het begeeft, niet het koper. Lang voordat ze doorslaat, springen er al vonkjes in zwakke plekken: partiële ontladingen (PD). Het is het kraken van ijs voordat het breekt. Leeftijd zegt weinig: sommige oude kabels zijn nog prima.',
        },
      ],
      parts: [
        {
          id: 'pd',
          title: 'Partiële ontlading en offline tests',
          teach: [
            'Kabelstoringen zijn duur: uren onderbreking, een gat, twee moffen. Daarom zoeken netbeheerders de zwakke plekken liever vooraf. Het belangrijkste signaal is partiële ontlading (PD), de kleine vonkjes in de isolatie: ze verraden holtes, vocht of een slecht gemaakte mof, vaak maanden tot jaren vóór een doorslag.\n\nOffline tests koppelen de kabel los en zetten er spanning op vanuit een meetwagen. Een VLF-test gebruikt een zeer lage frequentie, 0,1 Hz, zodat een kleine testset een lange kabel aankan; gedempte wisselspanning (damped AC) is een alternatief.',
          ],
          why: [
            'In een holte of vochtige plek in de isolatie springen bij spanning kleine vonkjes over, zonder door te slaan. Elke vonk slijt de omgeving een beetje, dus het groeit tot een doorslag. Je kunt ze meten voordat het zover is.',
          ],
          simpler: [
            'Zie ijs op een sloot dat kraakt voordat het breekt. Partiële ontlading is dat kraken van de isolatie: het zegt dat er ergens een zwak plekje is, lang voor het stuk gaat. Je hoeft de kabel niet op te graven om het te horen, je moet er alleen naar luisteren.',
          ],
          ask: ['r4'],
        },
        {
          id: 'tandelta',
          title: 'Tan delta: de hele isolatie',
          teach: [
            'Tan delta, gemeten tijdens zo’n test, laat de diëlektrische verliezen van de hele isolatie zien: een hoge of stijgende waarde wijst op vocht of water treeing verspreid over de kabel, niet op één slechte plek. PD-metingen vinden en lokaliseren losse zwakke plekken; tan delta beoordeelt de kabel als geheel.\n\nOffline tests vragen een onderbreking en een ploeg, en een test op verhoogde spanning kan een zwakke mof over de rand duwen. Experts zijn het oneens over hoe hard je oude GPLK moet testen.',
          ],
          why: [
            'Goede isolatie geleidt bijna geen stroom en wordt nauwelijks warm. Is ze nat of aangetast, dan lekt er stroom en gaat energie verloren als warmte. Tan delta meet dat verlies over de hele lengte.',
          ],
          simpler: [
            'Zie een regenjas: een nieuwe houdt het water tegen, een versleten jas laat overal een beetje water door. Tan delta meet dat lekken van de hele jas, niet van een enkel gaatje. Een enkel gaatje vind je met een andere meting.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'online',
          title: 'Online PD-monitoring',
          model: { id: 'eng.transformers.diagnostics.online', after: 0 },
          teach: [
            'Online PD-monitoring luistert terwijl de kabel in bedrijf is. Smart Cable Guard, ontwikkeld door KEMA (nu DNV) en gebruikt door Nederlandse netbeheerders, zet een sensor aan elk eind van een kabelverbinding. Een ontlading stuurt een puls beide kanten op; uit het verschil in aankomsttijd berekent het systeem waar hij begon.\n\nKomt de puls eerst aan bij eind A, met een tijdsverschil Δt, dan ligt de bron op (L − v × Δt) / 2 van eind A; L is de kabellengte, v zo’n 160 m per microseconde.',
          ],
          why: [
            'Een ontlading stuurt een puls beide kanten op, met een vaste snelheid. Komt de puls bij het ene eind eerder aan dan bij het andere, dan zit de bron dichter bij dat eind, en het tijdverschil zegt hoeveel dichter.',
          ],
          simpler: [
            'Zie een lange gang met een luisteraar aan elk eind. Valt er ergens een bord op de grond, dan hoort de luisteraar die er het dichtst bij staat de klap eerder. Uit het tijdverschil reken je uit waar het bord viel. Zo vindt de monitor de bron.',
          ],
          example: {
            kind: 'faded',
            text: 'Smart Cable Guard op een 10 kV-kabel van 1.800 m tussen station A en B meldt PD-clusters die drie weken lang groeien. Pulsen komen 3 microseconden eerder bij A aan dan bij B, en het systeem plaatst de bron op zo’n 660 m van A. De GIS-kaart toont een mof op 650 m van A, gemaakt in 2008, van een type met vijf eerdere storingen in de regio.',
            ask: 'Wat maak je van deze melding, en wat doe je?',
            reveal: 'De bron ligt zo’n 10 m van de mof uit 2008, binnen de nauwkeurigheid van het systeem. Een groeiend PD-cluster bij een mof van een type met storingshistorie is een sterk signaal.\n\nPlan binnen weken een graafklus en een nieuwe mof, met het stuk omgeschakeld naar de andere kant van de ring, en zoek uit waar dit moftype nog meer ligt voor een campagne.',
          },
          ask: ['r0'],
        },
        {
          id: 'rates',
          title: 'Storingsfrequentie en moftypes',
          teach: [
            'Metingen en de storingsregistratie samen geven de storingsfrequentie: storingen per 100 km kabel per jaar, per kabeltype, moftype en leeftijd. Moffen domineren meestal. Sommige moftypes uit bepaalde jaren duiken steeds weer op: een typeprobleem, dat je als campagne aanpakt, niet één voor één.\n\nVoor een offline test geeft eerst de installatieverantwoordelijke (IV) toestemming. Pas als de kabel spanningsloos en geaard is, koppelt de ploeg hem los van de RMU. Vlak voordat de testspanning erop gaat, belt ze het bedrijfsvoeringscentrum.',
          ],
          why: [
            'Tellen per 100 km per jaar maakt kabeltypes en netten van verschillende lengte vergelijkbaar. Uitsplitsen naar moftype toont welk type steeds faalt. Een terugkerend moftype wijst op een ontwerp- of montagefout, en die pak je bij alle stuks tegelijk aan.',
          ],
          simpler: [
            'Zie de terugroepactie van een speelgoedfabrikant: als hetzelfde onderdeel uit een bepaald jaar steeds kapotgaat, roept de fabrikant al het speelgoed met dat onderdeel terug, in plaats van elk exemplaar apart te repareren. Zo pak je een moftype met een fout aan als campagne.',
          ],
          ask: ['r1', 'r5', 'c0'],
        },
        {
          id: 'traps',
          title: 'Typische fouten',
          teach: [
            'Typische fouten: één keer PD meten en het archiveren, zonder trend; een waarschuwingsplek die niemand opgraaft om te controleren; hele tracés vervangen terwijl één moftype het probleem is.\n\nEen scherpe vraag: “Van de PD-waarschuwingen die we vorig jaar opvolgden, hoeveel lieten echte schade zien toen we groeven?”',
          ],
          why: [
            'Een enkele PD-meting zegt niet of het groeit. Pas de trend laat zien hoe snel het zwakke punt erger wordt. Een waarschuwing die niemand opgraaft, laat nooit zien of de meting klopte, dus je leert niet welke waarschuwingen echt zijn.',
          ],
          simpler: [
            'Zie een rookmelder die piept. Haal je de batterij eruit zonder te kijken, dan leer je nooit of er echt brand was. Zo blijft een PD-waarschuwing die niemand opgraaft een gok: je weet niet of het alarm klopte.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “De monitor zet de PD op 660 meter. Op 650 zit een mof uit 2008. Dat is onze kandidaat; die halen we eruit voordat hij gaat.”',
      recall: [
        {
          q: 'Aan beide uiteinden van een stroomkabel hangt een sensor die kleine vonkjes in de isolatie hoort (partiële ontladingen). Een vonkje komt bij eind A eerder aan dan bij eind B. Waar in de kabel zit het?',
          options: ['Dichter bij B, want daar komt het als laatste aan', 'Dichter bij A, want daar hoeft het minder ver', 'In het midden, want het verschil is een meetfout', 'Nergens, want zulke pulsen komen van een schakelaar'],
          answer: 'Dichter bij A, want daar hoeft het minder ver',
          why: 'Een vonkje stuurt een puls naar beide kanten, even snel. Wie hem het eerst hoort, zit er het dichtst bij. Uit het tijdverschil rekent het systeem uit hoeveel meter het is. Zo weet een ploeg waar ze moet graven voordat de kabel uitvalt.',
        },
        {
          q: 'Een netbeheerder zegt niet: “We hadden 90 kabelstoringen.” Hij rekent uit hoeveel het er per 100 kilometer kabel per jaar waren. Waarom?',
          options: ['De toezichthouder heeft die 100 kilometer voorgeschreven', 'Een haspel met kabel is meestal 100 kilometer lang', 'Zo kun je een lang en een kort net eerlijk vergelijken', 'Zo weet je bij welk station een storing hoort'],
          answer: 'Zo kun je een lang en een kort net eerlijk vergelijken',
          hint: 'Tien storingen: is dat veel? Wat moet je dan nog weten?',
          why: '90 storingen is veel in een klein net en weinig in een groot net. Per 100 kilometer kun je ze naast elkaar leggen. Doe je dat ook per soort kabel en mof, dan zie je welke soort vaker stukgaat dan de rest.',
        },
        {
          q: 'Een ploeg meet hoeveel energie er in de isolatie van een oude kabel weglekt, over de hele lengte samen. Dat is veel meer dan normaal. Waar wijst dat op?',
          hint: 'Vergelijk een oude regenjas die overal een beetje doorlaat met een jas met één gaatje.',
          options: ['Er zit één slechte mof in de kabel', 'De isolatie is over grote stukken nat', 'Het uiteinde van de kabel zit slecht vast op de kast', 'Er gaat te veel energie door het koper'],
          answer: 'De isolatie is over grote stukken nat',
          why: 'Goede isolatie lekt bijna niets. De meting geeft één getal voor de hele kabel, dus één slechte plek valt daarin weg. Een hoog getal betekent dat het overal een beetje mis is. De meting heet tan delta. Losse plekken zoek je op een andere manier.',
        },
        {
          lintOk: 'Verwart de twee kabelsoorten: de test werkt ook op papier, het bezwaar is de extra belasting.',
          q: 'Een netbeheerder wil een oude stroomkabel testen door er meer spanning op te zetten dan normaal. Een collega is tegen. Wat is zijn beste argument?',
          options: ['De test kan een zwakke mof slopen die nu nog werkt', 'De test droogt de kabel, zodat hij beter lijkt dan hij is', 'De test werkt bij kunststof, maar niet bij papier met olie', 'De test duurt langer dan de reparatie van een storing'],
          answer: 'De test kan een zwakke mof slopen die nu nog werkt',
          why: 'Extra spanning is extra zwaar voor de isolatie. Een mof (kabelverbinding) die nog jaren had kunnen meegaan, kan het nu begeven. Voorstanders draaien het om: dan liever tijdens een test, met een ploeg erbij, dan op een avond met klanten in het donker.',
        },
        {
          q: 'Je wilt weten hoe goed een oude stroomkabel nog is. Er zijn vier soorten metingen. Wat doet elke meting?',
          kind: 'match',
          pairs: [
            ['Partiële ontladingen meten (PD-test)', 'Wijst losse zwakke plekken aan'],
            ['Tan delta', 'Geeft één oordeel over de isolatie van de hele kabel'],
            ['VLF-test', 'Zet spanning op een lange kabel met een klein apparaat'],
            ['Online meten', 'Luistert terwijl de kabel gewoon stroom levert'],
          ],
          why: 'Kies wat past bij je vraag. Wil je weten wáár je moet graven, meet dan partiële ontladingen (kleine vonkjes). Wil je weten of de hele kabel weg moet, dan past tan delta. Voor de meeste tests moet de kabel uit; online meten kan zonder dat iemand stroom mist.',
        },
        {
          q: 'Een stroomkabel is uitgeschakeld en geaard. Een meetploeg gaat hem testen met hoge spanning. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Vraag toestemming aan wie de leiding heeft over de installatie',
            'Maak de kabel los van de schakelinstallatie',
            'Meld de controlekamer dat er zo testspanning op de kabel komt',
            'Haal de aarding van de kabel en zet de testspanning erop',
            'Lees af hoe goed de isolatie nog is',
          ],
          why: 'Zonder toestemming begint er niets. De melding komt vlak voor de spanning. De aarding gaat er pas af als er niemand meer bij de uiteinden van de kabel is. Na de test houdt een kabel nog lading vast: hij wordt eerst ontladen en weer geaard voordat iemand hem aanraakt.',
        },
        {
          q: 'Kleine vonkjes in een oude stroomkabel (partiële ontladingen) zijn een vroeg teken van schade. Een netbeheerder meet ze. Wat is een fout die daarbij vaak wordt gemaakt?',
          options: ['Eén keer meten en de uitslag opbergen', 'Meten terwijl de kabel stroom levert', 'Na een waarschuwing graven om te kijken', 'Een slecht soort mof overal vervangen'],
          answer: 'Eén keer meten en de uitslag opbergen',
          why: 'Eén meting zegt alleen hoe het vandaag is. Meet je vaker, dan zie je of het erger wordt en hoe snel, en dan kun je op tijd ingrijpen. Graven na een waarschuwing is juist goed: zo leer je welke waarschuwingen kloppen.',
        },
      ],
      practice: [
        {
          q: 'Eén soort mof (kabelverbinding) uit 2005 tot 2009 gaat drie keer zo vaak stuk als andere. Er liggen er nog honderden, en er is niet genoeg geld om dit jaar alles te doen. Wat is de beste aanpak?',
          kind: 'best',
          options: ['Een mof vervangen zodra hij stukgaat, met reserve op voorraad', 'Nagaan waar ze liggen, en de drukste plekken het eerst doen', 'Eerst laten onderzoeken waarom juist deze soort zo zwak is', 'De kabels uit die jaren vervangen, met de oudste als eerste'],
          answer: 'Nagaan waar ze liggen, en de drukste plekken het eerst doen',
          close: 'Een mof vervangen zodra hij stukgaat, met reserve op voorraad',
          why: 'Je weet al genoeg: er gaan er meer stuk. Met een plan kies je zelf wanneer, en begin je waar veel klanten eraan hangen. Onderzoek maakt de moffen in de grond niet sterker. Vervangen als hij stukgaat is goed bij een soort die niet vaker stukgaat dan andere.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een leverancier van kabeldiagnose biedt aan alle 3.000 km oude GPLK-kabel in de regio in vijf jaar te testen, voor €15 miljoen. De assetmanager vraagt of dat het waard is.',
        ask: 'Wat vraag je?',
        model: 'Wat gaan we met de uitkomsten doen: hoeveel waarschuwingen verwachten we, en hebben we ploegen om erop te reageren? Wat vonden eerdere tests toen we groeven: echte schade of loos alarm? Waar komen onze storingen echt vandaan, bepaalde moftypes of de kabel zelf? Kunnen we beginnen met de stukken met de meeste klanten en de slechtste storingsfrequentie, en de uitkomst vergelijken met niet-geteste stukken voordat we opschalen?',
        rubric: [
          'Vraagt welke besluiten volgen en of er capaciteit is om te handelen',
          'Vraagt naar de resultaten van eerdere tests',
          'Stelt een gerichte start voor op basis van storingsdata en gevolg',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit hoe netbeheerders zwakke plekken in kabels vinden voordat ze falen.',
      terms: [
        { term: 'VLF-test', def: 'Offline kabeltest op zeer lage frequentie (0,1 Hz), zodat een kleine testset een lange kabel aankan.' },
        { term: 'Tan delta', def: 'Maat voor de diëlektrische verliezen van de kabelisolatie als geheel; hoog betekent nat of aangetast.' },
        { term: 'Online PD-monitoring', def: 'Partiële ontlading meten terwijl de kabel in bedrijf is, met sensoren die de bron lokaliseren.' },
        { term: 'Storingsfrequentie', def: 'Storingen per 100 km kabel per jaar, per kabeltype, moftype of leeftijd.' },
      ],
    },
    {
      id: 'eng.transformers.rating',
      gist: 'De belastbaarheid van een kabel is geen eigenschap van de kabel alleen: ze hangt af van diepte, grond, naburige kabels en belastingpatroon.',
      title: 'Hoeveel stroom een kabel aankan',
      pre: [
        {
          q: 'Twee dezelfde stroomkabels voeren evenveel stroom. De ene ligt alleen in natte klei, de andere in droog zand naast drie andere drukke kabels. Welke wordt warmer?',
          options: ['Die in de klei, want water houdt de warmte vast', 'Allebei even warm, want de stroom is gelijk', 'Die in het droge zand, naast de andere kabels', 'Die in de klei, want klei sluit de kabel af'],
          answer: 'Die in het droge zand, naast de andere kabels',
          why: 'Beide maken evenveel warmte, maar ze raken die niet even goed kwijt. Droog zand werkt als een deken, natte klei voert warmte af. En de kabels ernaast zijn zelf ook warm. Dezelfde kabel kan op de ene plek dus meer aan dan op de andere.',
        },
      ],
      parts: [
        {
          id: 'rating',
          title: 'Belastbaarheid is meer dan de kabel',
          teach: [
            'De stroombelastbaarheid (current rating) van een kabel is de stroom die hij continu kan voeren zonder dat de geleider te heet wordt: 90 °C voor XLPE, lager voor GPLK, ruwweg 65 °C afhankelijk van de uitvoering. De warmte uit de geleider, I²R, moet via de isolatie en de grond naar het oppervlak.\n\nDe belastbaarheid is dus geen eigenschap van de kabel alleen. Ze hangt af van diepte, grond, naburige kabels en het belastingpatroon. IEC 60287 geeft de berekening; netbeheerders gebruiken tabellen die daarop gebaseerd zijn.',
          ],
          why: [
            'De warmte ontstaat in de geleider en moet door isolatie en grond naar het oppervlak. De stroom waarbij de geleider net 90 °C haalt, hangt dus af van hoe goed die weg warmte afvoert, en dat verschilt per plek.',
          ],
          simpler: [
            'Zie een slaapzak: hoe warm je het krijgt hangt niet alleen van je lichaam af, maar ook van de slaapzak en de ondergrond, een matje of koude grond. Zo hangt de stroom die een kabel aankan af van wat er om de kabel heen zit.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'square',
          title: 'Temperatuurstijging en grond',
          teach: [
            'De temperatuurstijging groeit met het kwadraat van de stroom. Haalt een kabel 90 °C bij zijn belastbaarheid met de grond op 15 °C, dan is de stijging 75 K; bij 80% van de stroom is de stijging nog maar 64% daarvan, zo’n 48 K.\n\nDe grond is meestal de grootste thermische weerstand. De thermische bodemweerstand (soil thermal resistivity), hoe slecht de grond warmte geleidt, wordt vaak op zo’n 1 K·m/W gezet voor vochtige grond; droog zand kan 2,5 of meer halen.',
          ],
          why: [
            'De warmte in de geleider is stroom in het kwadraat maal weerstand. Dubbele stroom geeft viermaal zoveel warmte, en dus ook viermaal zoveel temperatuurstijging boven de grond. Een iets lagere stroom geeft al flink minder temperatuur.',
          ],
          simpler: [
            'Zie een luidspreker: het vermogen dat de luidspreker opneemt groeit met het kwadraat van de signaalsterkte, dus het signaal een beetje zachter zetten haalt al veel vermogen weg. Zo geldt het ook voor de stroom: iets minder stroom geeft veel minder warmte in de kabel, en dus een veel lagere temperatuur.',
          ],
          ask: ['r1'],
        },
        {
          id: 'drying',
          title: 'Uitdroging en reductiefactoren',
          model: { id: 'eng.transformers.rating.drying', after: 0 },
          teach: [
            'Hete kabels duwen vocht van zich af: uitdroging (drying out). De grond rond de kabel wordt droger, geleidt warmte slechter, en de kabel wordt nog heter. Daarom rekenen ontwerpen met een slechtere bodemwaarde vlak bij de kabel.\n\nAls de grond overheerst, schaalt de belastbaarheid ruwweg met de wortel uit 1 / bodemweerstand: van 1,0 naar 1,5 K·m/W kost zo’n 18%. Elke kruising met een andere kabel of een warmteleiding, of een stuk dat dieper ligt, krijgt een reductiefactor (derating factor).',
          ],
          why: [
            'Warmte duwt het vocht uit de grond bij de kabel weg, en droge grond geleidt slechter. De kabel wordt heter bij dezelfde stroom, en dat droogt de grond verder uit. Daarom rekent een ontwerp met een slechtere waarde.',
          ],
          simpler: [
            'Zie een warme kruik in een natte handdoek: het vocht voert de warmte weg. Droogt de handdoek op, dan blijft de warmte in de kruik zitten. Zo droogt de grond rond een hete kabel uit, en wordt het alleen maar heter.',
          ],
          example: {
            kind: 'faded',
            text: 'Een 10 kV-XLPE-kabel heeft in de standaardtabel een belastbaarheid van 300 A, uitgaande van grond met 1,0 K·m/W. Over 120 m loopt hij door een droog zanddijkje naast een stadsverwarmingsleiding; bodemonderzoek vindt daar zo’n 1,5 K·m/W, en de warmteleiding geeft een reductiefactor van 0,9. Op dat stuk brengt de drogere grond de tabelwaarde terug naar zo’n 245 A, en de warmteleiding daarbovenop naar zo’n 220 A. Een klant vraagt 30 A extra op deze streng, die al piekt op 230 A.',
            ask: 'Kan die 30 A erbij, en wat stel je voor?',
            reveal: 'Die zwakste 120 m bepalen de belastbaarheid op zo’n 220 A, terwijl de streng al op 230 A piekt: hij wordt bij de piek misschien al te warm.\n\nDus geen 30 A extra zonder maatregel. Opties: betere aanvulgrond of een nieuw stuk kabel op dat traject, een DTS-glasvezel om te kijken of de aannames te somber zijn, of een non-firm aanbod aan de klant.',
          },
          ask: ['r2', 'r4'],
        },
        {
          id: 'dynamic',
          title: 'Dynamische belastbaarheid en DTS',
          teach: [
            'Een kabel warmt ook langzaam op en koelt langzaam af, net als een transformator, dus korte pieken kunnen. Dynamische belastbaarheid (dynamic rating) gebruikt echte belasting en temperatuur om meestal meer toe te staan dan de vaste tabelwaarde. DTS, distributed temperature sensing, stuurt laserlicht door een glasvezel die met de kabel meeloopt en meet de temperatuur elke meter.\n\nExperts zijn het oneens: dynamische belastbaarheid koopt goedkoop capaciteit waar congestie knelt, maar vraagt monitoring, vertrouwen in modellen en een bedrijfsvoering die ingrijpt als grenzen naderen.',
          ],
          why: [
            'De tabelwaarde gaat uit van een slechte maar vaste situatie. Een kabel warmt langzaam op, dus een korte piek of een koele dag laat ruimte over. Met temperatuurmetingen langs de kabel zie je hoeveel ruimte dat is.',
          ],
          simpler: [
            'Zie de houdbaarheidsdatum op een pak melk: die gaat uit van gewone bewaring. Koel bewaard blijft de melk langer goed, in de zon laat de melk sneller zuur worden. Dynamische belastbaarheid kijkt naar hoe de kabel echt ligt, niet alleen naar de opgedrukte datum.',
          ],
          ask: ['r3'],
        },
        {
          id: 'weak',
          title: 'De zwakste meter',
          teach: [
            'Typische fouten: een kabel die 30 jaar goed ging, faalt nadat er een stadsverwarmingsleiding naast is gelegd; een kruising die niemand heeft doorgerekend; een tracé onder nieuw asfalt waar de grond uitdroogt. De zwakste meter bepaalt de belastbaarheid van het hele tracé.\n\nEen scherpe vraag: “Waar op dit tracé zit het hete punt, en is dat gemeten of aangenomen?”',
          ],
          why: [
            'Elke meter van het tracé voert dezelfde stroom, maar niet elke meter voert de warmte even goed af. De plek met de slechtste afvoer wordt het eerst te heet, en die plek bepaalt de grens voor het hele tracé.',
          ],
          simpler: [
            'Zie een wandelgroep die samen blijft: het tempo wordt bepaald door de langzaamste, ook als de rest veel sneller kan. Zo bepaalt het slechtst gekoelde stuk van een kabeltracé hoeveel stroom het hele tracé aankan.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De tabel zegt 300 ampère, maar dat stuk bij de warmteleiding is de echte grens. Leg er een glasvezel bij, of vervang die 120 meter.”',
      recall: [
        {
          q: 'Een stroomkabel mag niet te heet worden. Hoe beter hij zijn warmte aan de grond kwijt kan, hoe meer stroom hij aankan. Wat helpt hem daarbij?',
          options: ['Dat hij dieper in de grond ligt', 'Dat er een warmteleiding naast ligt', 'Dat de grond eromheen is uitgedroogd', 'Dat de grond eromheen vochtig is'],
          answer: 'Dat de grond eromheen vochtig is',
          why: 'Vochtige grond voert warmte veel beter af dan droog zand. De andere drie maken het juist erger: een warme buurman, een dikkere laag grond erboven, of droge grond die als een deken werkt.',
        },
        {
          q: 'Hoe meer stroom, hoe warmer een kabel wordt. Een kabel voert 70% van de stroom die hij aankan. Hoeveel warmer dan de grond wordt hij, vergeleken met vol gebruik?',
          options: ['Ongeveer 30% daarvan, want de grond neemt de rest op', 'Ongeveer 70% daarvan, want het gaat gelijk op met de stroom', 'Ongeveer de helft daarvan, want 0,7 keer 0,7 is bijna 0,5', 'Even veel, want de grond bepaalt hoe warm de kabel wordt'],
          answer: 'Ongeveer de helft daarvan, want 0,7 keer 0,7 is bijna 0,5',
          hint: 'Het koper wordt warm van de stroom maal zichzelf.',
          why: 'Warmte in koper groeit met de stroom maal zichzelf. Een beetje minder stroom scheelt dus veel warmte. Daarom helpt het zo goed om een drukke kabel op piekuren iets te ontlasten: 30% eraf, en de opwarming is gehalveerd.',
        },
        {
          q: 'Een drukke stroomkabel ligt in zand. Na een lange droge zomer is vooral de grond vlak om de kabel uitgedroogd, meer dan verderop. Hoe komt dat?',
          hint: 'Het droogt vooral vlak om de kabel uit. Wat is daar anders dan verderop in het zand?',
          options: ['Er lekt vocht uit de grond de kabel in', 'De warme kabel jaagt het vocht bij zich weg', 'Het water liep weg toen de grond werd dichtgegooid', 'Olie uit een oude kabel ernaast verdringt het water'],
          answer: 'De warme kabel jaagt het vocht bij zich weg',
          why: 'Net als een natte handdoek op een radiator: waar het warm is, verdwijnt het vocht. Droog zand voert warmte slechter af, dus de kabel wordt nog heter en droogt de grond verder uit. Zo kan een kabel zichzelf in de problemen brengen.',
        },
        {
          lintOk: 'Meten en beveiligen worden vaak verward: DTS meet de temperatuur en schakelt zelf niets.',
          q: 'Naast een drukke stroomkabel legt een netbeheerder een glasvezel die meter voor meter de temperatuur meet. Waarom is één thermometer niet genoeg?',
          hint: 'Eén plek bepaalt wat de hele kabel aankan. Hoe vind je die?',
          options: ['Je weet vooraf niet waar de kabel het heetst wordt', 'Eén thermometer hoort geen partiële ontladingen', 'Eén thermometer kan de kabel niet zelf uitschakelen', 'Eén thermometer is geen reserve als de kabel stukgaat'],
          answer: 'Je weet vooraf niet waar de kabel het heetst wordt',
          why: 'De heetste plek (de hotspot) bepaalt hoeveel stroom er door de hele kabel mag. Die plek kan een droog stuk zand zijn, of een kruising met een andere kabel. Meet je op de verkeerde plek, dan denk je dat alles goed is. Zo’n meetsysteem heet DTS.',
        },
        {
          q: 'Je wilt weten hoeveel stroom er door een kabel in de grond mag. Wat betekent elk van deze dingen daarvoor?',
          kind: 'match',
          pairs: [
            ['Droog zand', 'Houdt warmte vast, dus er mag minder stroom door'],
            ['Vochtige grond', 'Voert warmte af, dus er mag meer stroom door'],
            ['Een warme buis of kabel ernaast', 'Geeft zelf warmte, dus je rekent er iets af'],
            ['Een glasvezel die de temperatuur meet (DTS)', 'Verandert niets, maar laat zien hoe heet het echt is'],
          ],
          why: 'Het draait om warmte: hoe slechter de kabel haar kwijtraakt, hoe minder stroom er door mag. Een tabel gaat uit van aannames over de grond. Met een meting weet je of die kloppen, en soms blijkt er meer te kunnen.',
        },
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Een stroomkabel is net een ketting: de ___ meter bepaalt hoeveel stroom er door de hele kabel mag.',
          accept: ['zwakste'],
          choices: ['zwakste', 'oudste', 'nieuwste', 'langste'],
          why: 'De stroom is overal in de kabel gelijk, maar de warmte niet. Eén droog stuk, een kruising of een warme buis ernaast is genoeg: daar wordt het koper het eerst te heet. De rest van de kabel had dan nog best meer aangekund.',
        },
      ],
      practice: [
        {
          q: 'In een tabel staat dat een kabel 300 ampère aankan. Een klant wil hem op een nieuwe plek laten leggen en vraagt of 300 daar ook kan. Wat is het beste antwoord?',
          kind: 'best',
          options: ['Ja, zolang het koper niet heter wordt dan 90 °C', 'Ja, want de tabel gaat al uit van de slechtste grond', 'Dat hangt af van de lengte, de spanning en het aantal klanten', 'Dat hangt af van de grond, de diepte en andere kabels daar'],
          answer: 'Dat hangt af van de grond, de diepte en andere kabels daar',
          close: 'Ja, zolang het koper niet heter wordt dan 90 °C',
          why: 'Een kabel moet zijn warmte kwijt aan de grond. De tabel gaat uit van een bepaalde grond en diepte. Ligt hij straks in droog zand of naast andere kabels, dan is 300 te veel. De grens van 90 graden klopt, maar zegt niet of deze plek die bij 300 ampère haalt.',
        },
      ],
      situation: {
        scene: 'Je zit in een congestieteam bij een regionale netbeheerder. Een engineer stelt voor dynamische belastbaarheid met DTS toe te passen op tien MS-kabeltracés met congestie, om 10 tot 15% capaciteit vrij te spelen, in plaats van nieuwe kabels te leggen die vier jaar kosten.',
        ask: 'Wat vraag je?',
        model: 'Waar zit op elk tracé het hete punt, en is dat gemeten of aangenomen? Hoeveel capaciteit speelt DTS in de praktijk vrij, ’s zomers en ’s winters? Wie in het bedrijfsvoeringscentrum grijpt in als een kabel zijn grens nadert, en hoe: omschakelen, of flexibele klanten terugregelen? En vertraagt dit de nieuwe kabels, of overbrugt het de vier jaar tot ze er zijn?',
        rubric: [
          'Vraagt naar de hete punten en de basis van de belastbaarheid',
          'Vraagt wie op de metingen ingrijpt en hoe',
          'Ziet dynamische belastbaarheid als brug, niet als vervanging van verzwaring',
        ],
      },
      sayIt: 'Leg een congestiemanager in 60 seconden uit waarom dezelfde kabel op de ene plek meer stroom aankan dan op de andere.',
      terms: [
        { term: 'Stroombelastbaarheid', def: 'De stroom die een kabel continu kan voeren zonder dat de geleider te heet wordt; hangt af van grond, diepte en buren.' },
        { term: 'Thermische bodemweerstand', def: 'Hoe slecht de grond warmte geleidt, in K·m/W; zo’n 1 voor vochtige grond, 2,5 of meer voor droog zand.' },
        { term: 'Uitdroging', def: 'Een hete kabel die vocht uit de grond eromheen duwt, zodat de grond meer isoleert en de kabel heter wordt.' },
        { term: 'Reductiefactor', def: 'Factor onder 1 op de belastbaarheid voor warmte van kruisingen, naburige kabels of extra diepte.' },
        { term: 'Dynamische belastbaarheid', def: 'Belasting toestaan op basis van echte temperatuur- en belastingdata in plaats van een vaste tabelwaarde.' },
        { term: 'DTS', def: 'Distributed temperature sensing: een glasvezel langs de kabel die elke meter de temperatuur meet.' },
      ],
    },
    // Onderwerp: Aansluitingen, standaarden en levering
    {
      id: 'eng.transformers.connections',
      gist: 'Een nieuwe aansluiting kent vijf stappen en de doorlooptijd is vooral wachten, niet het werk zelf, vaak maar één of twee dagen op locatie.',
      title: 'Wat een nieuwe aansluiting vraagt',
      pre: [
        {
          q: 'Een bedrijf vraagt een nieuwe stroomaansluiting en wacht maandenlang. Welk deel van het werk duurt meestal het langst?',
          options: ['De straat openmaken en de kabel leggen', 'De aanvraag lezen en de papieren controleren', 'De vergunningen en het materiaal regelen', 'De meter plaatsen, testen en aanzetten'],
          answer: 'De vergunningen en het materiaal regelen',
          why: 'De ploeg op straat is vaak na een paar dagen klaar. Maar voordat ze mag beginnen, moeten gemeente, leverancier en planning rond zijn, en die wachten op elkaar. Wie sneller wil aansluiten, moet dus niet bij de schep beginnen.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Vijf stappen naar een aansluiting',
          teach: [
            'Een nieuwe aansluiting gaat door vijf stappen. Aanvraag: de klant vraagt aan, voor kleine aansluitingen meestal online. Capaciteitscheck: de netbeheerder kijkt of er ruimte is in het net; in congestiegebieden, waar het net vol zit, kan de aanvraag in een wachtrij komen.\n\nOntwerp: het tracé, de kabel, en of er een nieuw netstation of een MS-aansluiting nodig is. Werkvoorbereiding: vergunningen, KLIC, materiaal, ploegplanning. Uitvoering: graven, kabel leggen, moffen, aansluiten, meter, en in bedrijf nemen.',
          ],
          why: [
            'Elke stap beantwoordt een vraag die de volgende nodig heeft: kan het net het aan, hoe leg je de kabel, mag je graven, is er materiaal. Een stap overslaan geeft fouten die later in het werk duur zijn.',
          ],
          simpler: [
            'Zie een verbouwing: je vraagt het aan, dan check je of het mag, dan tekent een architect, dan regel je vergunning en materiaal, en pas daarna komt de aannemer. Elke stap geeft de volgende iets wat die nodig heeft.',
          ],
          ask: ['r4'],
        },
        {
          id: 'size',
          title: 'De grootte bepaalt de route',
          teach: [
            'De grootte bepaalt de route. Kleinverbruik, aansluitingen tot 3 × 80 A (drie fasen van 80 A, zo’n 55 kVA), komt op de LS-kabel in de straat. Grotere aansluitingen krijgen een zware LS-kabel rechtstreeks uit het netstation.\n\nBoven ruwweg een paar honderd kVA krijgt de klant meestal een MS-aansluiting met een MS-ruimte: een ruimte in of naast het gebouw van de klant met de MS-installatie (switchgear) van de netbeheerder. Dat vraagt veel meer ontwerp en afstemming.',
          ],
          why: [
            'Hoe meer stroom een klant vraagt, hoe dikker de kabel moet zijn, en een LS-kabel in de straat deelt zijn capaciteit met alle buren. Grote klanten krijgen daarom een eigen zware kabel, de grootste een MS-aansluiting met een eigen ruimte.',
          ],
          simpler: [
            'Zie een parkeerterrein: een gewone auto rijdt via de straat naar de poort, maar een grote bus heeft een eigen brede toegangsweg nodig, en een vrachtwagenbedrijf een eigen oprit met een loods. Zo past de aansluiting bij de grootte van de klant.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'wait',
          title: 'Waar de doorlooptijd blijft',
          teach: [
            'Het werk zelf is kort, vaak één of twee dagen op locatie. De doorlooptijd, de kalendertijd van aanvraag tot werkende aansluiting, is vooral wachten: op de capaciteitscheck, een graafvergunning van de gemeente, materiaal of een vrije ploeg. Herstelwerk, als het ontwerp niet klopt met de straat, kost weken extra.\n\nIn de werkvoorbereiding zit vaak een groot deel van die doorlooptijd. Eén ontbrekende vergunning of een transformator die niet op voorraad is, en het werk ligt stil.',
          ],
          why: [
            'Het werk in de straat is kort, maar eromheen hangt alles af van anderen: de gemeente beslist over de vergunning, de leverancier over het materiaal, de planner over de ploeg. Elke afhankelijkheid is een plek waar de aanvraag stilligt.',
          ],
          simpler: [
            'Zie een pakket dat je bestelt: het inpakken en bezorgen kost weinig tijd, maar het pakket wacht vooral op het magazijn, de bezorger en een vrije plek in de route. Zo is het ook met een aansluiting: de ploeg doet het werk snel, het wachten zit eromheen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een supermarkt vraagt een aansluiting van 3 × 250 A aan. Aanvraag behandelen: 2 weken. Capaciteitscheck: 1 week, er is ruimte in het netstation.\n\nOntwerp: 3 weken, een nieuwe LS-kabel van 180 m vanaf het netstation. Werkvoorbereiding: 8 weken, vooral de gemeentelijke vergunning om onder een fietspad door te graven.\n\nUitvoering: ingepland over 4 weken, 2 dagen op locatie. Totaal: 2 + 1 + 3 + 8 + 4 = 18 weken, voor 2 dagen werk in de straat. De vergunning tijdens het ontwerp aanvragen had tot 3 weken gescheeld.',
          },
          ask: ['r0'],
        },
        {
          id: 'terms',
          title: 'Aansluittermijnen',
          teach: [
            'De aansluittermijn is de tijd die de netbeheerder heeft om te leveren. De vaste wettelijke termijn van 18 weken is in februari 2025 geschrapt; ook de Energiewet, die op 1 januari 2026 de Elektriciteitswet 1998 verving, vraagt alleen een “redelijke termijn”, en bij congestie mag het langer duren.\n\nVoor grote aansluitingen gelden sinds 1 januari 2025 termijnen van de ACM, nu in de Systeemcode elektriciteit (tot 21 februari 2026 de Netcode): 26 weken voor eenvoudige klussen, 52 voor middelzware, plus een begrensde regionale wachttijd; complexe krijgen maatwerk.',
          ],
          why: [
            'Een termijn is een afspraak over wanneer de netbeheerder klaar moet zijn. Is het net vol, dan is een vaste termijn niet te halen, dus vraagt de wet een redelijke termijn. Grote aansluitingen krijgen termijnen die bij hun zwaarte passen.',
          ],
          simpler: [
            'Zie een druk restaurant: de eigenaar kan niet beloven dat elke tafel op een vast moment vrij is. Een gezin met een kind krijgt snel een tafel, een groot gezelschap een lange reservering. Zo past de termijn bij de grootte van de aansluiting en de drukte.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'improve',
          title: 'Wat je eerst verbetert',
          teach: [
            'Daarom is de werkvoorbereiding een logisch verbeterdoel: standaardpakketten, vergunningen aanvragen tijdens het ontwerp, en de locatie checken voordat de ploeg komt.\n\nTypische fouten: een ontwerp op oude kaarten, een vergunning die pas wordt aangevraagd als al het andere klaar is, een ploeg die het tracé geblokkeerd vindt. Een scherpe vraag: “Van alle weken die deze aansluiting duurde, in hoeveel werkte er echt iemand aan?”',
          ],
          why: [
            'De werkvoorbereiding neemt een groot deel van de wachttijd in, dus daar levert verbeteren het meeste op. Standaardpakketten schrappen ontwerpwerk, een vergunning parallel aan het ontwerp laat de wachttijd meelopen, en een controle op locatie voorkomt een tocht voor niets.',
          ],
          simpler: [
            'Zie het plannen van een reis: vraag je het visum en de vlucht tegelijk aan, dan loopt het wachten naast elkaar, in plaats van na elkaar. En stuur je niemand weg zonder te checken of de weg open is, dan voorkom je een reis voor niets.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “De ploeg staat er twee dagen. Het gaat om de achttien weken eromheen.”',
      recall: [
        {
          q: 'Een planner wil een week winnen. Hij neemt de tekening voor de kabel van de straat ernaast over, zonder eerst te gaan kijken. Wat gebeurt er waarschijnlijk met de totale tijd?',
          options: ['Korter: de tekening is klaar, en de ploeg lost verrassingen zelf op', 'Korter: blijkt de tekening fout, dan is er zo een nieuwe gemaakt', 'Langer: ligt er iets in de weg, dan moet de tekening over', 'Langer: de netbeheerder moet nog een keer kijken of er ruimte op het net is'],
          answer: 'Langer: ligt er iets in de weg, dan moet de tekening over',
          hint: 'Wanneer komt de planner erachter waarin deze straat afwijkt, en wat gebeurt er dan?',
          why: 'Elke straat is anders: een boom, een riool, een andere stoep. Ontdekt de ploeg dat pas bij het graven, dan volgen een nieuwe tekening, misschien een nieuwe vergunning en een nieuwe plek in de planning. Dat kost weken. Een uurtje kijken voorkomt het.',
        },
        {
          lintOk: 'TenneT is de naam die iedereen kent; kleine aansluitingen hangen aan het lokale net.',
          q: 'Een nieuw huis krijgt stroom. Er komt een gewone, kleine aansluiting. Waarop sluiten de monteurs het huis meestal aan?',
          options: ['Op de kabel van 10.000 volt in de wijk', 'Op de stroomkabel in de straat voor de deur', 'Op een eigen kleine transformator bij het huis', 'Op het hoogspanningsnet van de masten'],
          answer: 'Op de stroomkabel in de straat voor de deur',
          why: 'In bijna elke straat ligt al een kabel met 400 volt, en daar kan een huis meestal wel bij. Een eigen transformator of een plek op 10.000 volt is duur, en pas nodig als iemand veel meer stroom vraagt.',
        },
        {
          lintOk: 'Toetst of je grootte aan spanningsniveau koppelt; dit is het ene uiterste, het 150 kV-net het andere.',
          q: 'Een nieuwe fabriek vraagt net zoveel stroom als een hele woonwijk. Wat voor aansluiting krijgt ze meestal?',
          options: ['Een gewone huisaansluiting, maar met een zwaardere meter', 'Een paar gewone aansluitingen naast elkaar', 'Een eigen lijn naar het landelijke hoogspanningsnet', 'Een kabel van 10.000 volt en een eigen transformator'],
          answer: 'Een kabel van 10.000 volt en een eigen transformator',
          why: 'Zoveel vermogen op 400 volt geeft een enorme stroom, en daarvoor zijn de kabels in de straat te dun. Op 10.000 volt is de stroom 25 keer kleiner. De fabriek maakt er op haar eigen terrein weer 400 volt van.',
        },
        {
          q: 'Bedrijven wachten maanden op een stroomaansluiting, terwijl het graven maar een paar dagen duurt. Wat verkort het wachten meestal het meest?',
          options: ['Vergunningen al aanvragen terwijl er nog getekend wordt', 'Meer ploegen aannemen die graven en kabels leggen', 'Een dikkere kabel leggen dan er nodig is', 'De bedrijven om een latere datum vragen'],
          answer: 'Vergunningen al aanvragen terwijl er nog getekend wordt',
          why: 'De meeste tijd zit in wachten, en vaak is dat op een vergunning. Doe je twee dingen tegelijk in plaats van na elkaar, dan win je weken. Meer ploegen helpen pas als er werk klaarligt. En een latere datum afspreken maakt niets sneller.',
        },
        {
          q: 'Een bedrijf wil een nieuwe aansluiting op het stroomnet. Wat gebeurt er achtereenvolgens? Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Het bedrijf doet een aanvraag',
            'De netbeheerder kijkt of er ruimte is op het net',
            'Een ontwerper tekent de aansluiting',
            'Vergunningen, materiaal en planning worden geregeld',
            'De ploeg graaft en sluit aan',
          ],
          why: 'Eerst kijkt de netbeheerder of het net de gevraagde stroom aankan; anders ontwerp je iets dat niet mag worden aangesloten. Het ontwerp bepaalt welke vergunningen en materialen nodig zijn, en pas als die er zijn kan de ploeg beginnen.',
        },
        {
          q: 'Een bedrijf wacht op een grote nieuwe stroomaansluiting. In de brief van de netbeheerder staan deze woorden en getallen. Wat betekenen ze?',
          kind: 'match',
          pairs: [
            ['Aansluittermijn', 'Hoe lang de netbeheerder erover mag doen'],
            ['Doorlooptijd', 'Hoe lang het echt duurt, van aanvraag tot stroom'],
            ['26 weken', 'De termijn voor een grote, eenvoudige aansluiting'],
            ['52 weken', 'De termijn voor een grote, lastigere aansluiting'],
          ],
          why: 'De termijn is een regel, de doorlooptijd is de werkelijkheid. Is het net vol, dan kan er nog een begrensde wachttijd bij komen. Vraag als klant dus naar allebei: wat moet, en wat verwachten jullie echt?',
        },
      ],
      practice: [
        {
          q: 'Een bakker wacht op een gewone, kleine stroomaansluiting. “Volgens de wet moet het binnen 18 weken”, zegt hij. Wat is het beste antwoord?',
          options: ['Klopt: voor een kleine aansluiting geldt dat nog', 'Dat gold tot 2025; nu moet het binnen een redelijke tijd', 'Klopt: 18 weken geldt voor kleine en grote aansluitingen', 'Klopt niet: er is voor netbeheerders geen termijn meer'],
          answer: 'Dat gold tot 2025; nu moet het binnen een redelijke tijd',
          why: 'De vaste 18 weken is in februari 2025 uit de wet gehaald. De netbeheerder moet nog wel binnen een redelijke tijd leveren, dus de bakker staat niet met lege handen. Voor grote aansluitingen gelden aparte termijnen, van 26 en 52 weken.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder. Een manager wil de doorlooptijd van aansluitingen verkorten en stelt voor 20 extra monteurs aan te nemen.',
        ask: 'Wat vraag je?',
        model: 'Waar zit de doorlooptijd eigenlijk? Als een aansluiting 20 weken duurt en de ploeg twee dagen op locatie staat, verkorten extra monteurs alleen het wachten op een ploeg. Kunnen we 30 recente klussen nemen en per stap de weken in kaart brengen: aanvraag, capaciteitscheck, ontwerp, werkvoorbereiding, uitvoering? Dan weten we of de bottleneck in het veld zit of op kantoor.',
        rubric: [
          'Zet de tijd op locatie naast de totale doorlooptijd',
          'Stelt voor de weken per stap in kaart te brengen op echte klussen',
          'Checkt of de bottleneck veldcapaciteit of voorbereiding is',
        ],
      },
      sayIt: 'Leg een zakelijke klant in 60 seconden uit waarom zijn aansluiting maanden duurt terwijl het werk twee dagen is.',
      terms: [
        { term: 'Capaciteitscheck', def: 'Toets of het net ruimte heeft voor een nieuwe aansluiting; in congestiegebieden kan de aanvraag wachten.' },
        { term: 'Werkvoorbereiding', def: 'Vergunningen, kaarten, materiaal en planning vóór de uitvoering.' },
        { term: 'Doorlooptijd', def: 'Kalendertijd van aanvraag tot werkende aansluiting, inclusief wachten.' },
        { term: 'Aansluittermijn', def: 'De tijd die een netbeheerder heeft om een aansluiting te leveren: wettelijk een “redelijke termijn”; de vaste 18 weken is in 2025 geschrapt.' },
        { term: 'Kleinverbruik', def: 'Aansluitingen tot 3 × 80 A, op de LS-kabel in de straat.' },
        { term: 'MS-ruimte', def: 'Een ruimte met MS-apparatuur, vaak in een gebouw of bij een grote klant.' },
      ],
    },
    {
      id: 'eng.transformers.standard',
      gist: 'Netbeheerders standaardiseren stations, aansluitingen en inkoop om met minder engineering meer klussen te doen; de prijs is soms overdimensionering.',
      title: 'Standaardisatie',
      pre: [
        {
          q: 'Een netbeheerder liet elk netstation (transformatorhuisje) apart ontwerpen. Nu kiest hij uit een paar vaste types. Wat levert hem dat meestal het meeste op?',
          options: ['Hij kan sneller tekenen, inkopen en bouwen', 'Een station past beter bij de plek waar het komt', 'Er zijn minder klanten die een station nodig hebben', 'De transformatoren blijven koeler en gaan langer mee'],
          answer: 'Hij kan sneller tekenen, inkopen en bouwen',
          why: 'Het denkwerk is één keer gedaan. De fabriek kan een hele serie maken, en de ploeg weet na een paar keer precies wat ze moet doen. Bij de plek past zo’n vast type juist iets minder goed. Dat is de prijs die je betaalt.',
        },
      ],
      parts: [
        {
          id: 'catalogue',
          title: 'Catalogus in plaats van ontwerp',
          teach: [
            'Met meer werk dan mensen gaan netbeheerders als Enexis, Liander en Stedin standaardiseren. Een standaard netstation is een prefab kiosk, een kleine behuizing van beton of staal, met een vaste MS-installatie, een transformator van 400 of 630 kVA en een standaard LS-rek, het frame met de zekeringen voor de straatkabels.\n\nIn plaats van elk station te ontwerpen kiest de ontwerper een type uit een catalogus.',
          ],
          why: [
            'Een ontwerp op maat vraagt elke keer uren tekenen en rekenen, ook als het resultaat bijna hetzelfde is. Een catalogus laat dat werk eenmalig doen en daarna kiezen, dus ontwerpuren, afstemming en fouten per station vallen weg.',
          ],
          simpler: [
            'Zie confectiekleding tegenover een pak op maat: de maat laten maken kost uren per stuk, een maat uit het rek past de meesten goed en is direct klaar. Een standaardstation is zo’n maat uit het rek.',
          ],
          ask: ['r6'],
        },
        {
          id: 'sizes',
          title: 'Standaardaansluitingen',
          teach: [
            'Ook aansluitingen zijn gestandaardiseerd: een vaste set groottes voor kleine aansluitingen (3 × 25 A, 3 × 35 A, tot 3 × 80 A) en standaardontwerpen voor MS-klantaansluitingen.\n\nHoe meer klussen een standaard volgen, hoe minder engineering elke klus vraagt en hoe minder verrassingen er op locatie zijn. Monteurs leren één manier van werken, en reservedelen passen overal.',
          ],
          why: [
            'Komen alle aansluitingen uit dezelfde set groottes, dan hoeft de monteur niet bij elke klus uit te zoeken wat er ligt, en past hetzelfde materiaal overal. Dat scheelt verrassingen en soorten onderdelen in het magazijn.',
          ],
          simpler: [
            'Zie een bouwpakket van een meubelwinkel: telkens dezelfde schroeven en dezelfde handleiding, dus wie het al gebouwd heeft, bouwt het volgende sneller, en er gaat minder snel iets mis. Zo werken standaardaansluitingen voor monteurs.',
          ],
          ask: ['r5'],
        },
        {
          id: 'buying',
          title: 'Raamovereenkomsten en series',
          teach: [
            'De inkoop verandert mee. Netbeheerders sluiten een raamovereenkomst: een contract voor meerdere jaren met vaste specificaties en prijzen, waaronder ze volumes afroepen als dat nodig is.\n\nNetbeheerders stemmen ook onderling specificaties af, zodat leveranciers kunnen overstappen op serieproductie: hetzelfde product in grote series maken. Dat verkort de levertijd (delivery time) en scheelt fouten. Sinds zo’n 2021 lopen levertijden van transformatoren vaak op tot een jaar of meer, dus voorspelbare volumes tellen.',
          ],
          why: [
            'Een leverancier investeert pas in een productielijn als het volume zeker is. Een raamovereenkomst geeft die zekerheid over jaren, en gelijke specificaties maken serieproductie mogelijk, wat de levertijd verkort.',
          ],
          simpler: [
            'Zie een kweker die weet dat een supermarkt het hele seizoen zijn aardbeien afneemt: die durft extra grond te huren en meer te telen. Zo geeft een raamovereenkomst een fabriek de zekerheid om in serie te maken.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'cost',
          title: 'De prijs van een standaard',
          teach: [
            'De prijs is overdimensionering: een standaard is op een bepaalde plek soms groter of duurder dan een ontwerp op maat, bijvoorbeeld 630 kVA waar vandaag 400 genoeg is. Over honderden klussen is dat meestal de moeite waard, en de extra ruimte wordt vaak gebruikt zodra warmtepompen en auto’s komen.\n\nExperts zijn het oneens over hoe weinig types genoeg is: te weinig en je overdimensioneert overal, te veel en de standaard is geen standaard meer.',
          ],
          why: [
            'Een standaard is gemaakt voor de meeste gevallen, dus in sommige gevallen is de maat te groot. Dat vermogen ligt dan ongebruikt, maar bij honderden klussen kost het minder dan maatwerk, en warmtepompen vullen de ruimte later.',
          ],
          simpler: [
            'Zie een woning uit een vaste bouwserie: voor het ene gezin is de keuken wat groot, maar de bouwer kan alle huizen goedkoop en snel neerzetten, en een gezin dat groeit is blij met de ruimte.',
          ],
          example: {
            kind: 'worked',
            text: 'Een netbeheerder bouwt 300 nieuwe netstations per jaar. Een ontwerp op maat kost zo’n 40 engineeringuren; met een standaardtype kost kiezen en aanpassen zo’n 8 uur. De besparing is zo’n 9.600 uur per jaar, ruwweg zes fulltime ontwerpers.\n\nStandaardtransformatoren die per jaar besteld worden, komen ook sneller binnen. De keerzijde: op sommige plekken komt een standaardstation van 630 kVA waar 400 kVA genoeg was geweest, maar dat laat ook ruimte voor toekomstige warmtepompen en auto’s.',
          },
          ask: ['r1', 'r0'],
        },
        {
          id: 'discipline',
          title: 'Discipline en uitzonderingen',
          teach: [
            'Het lastige is discipline. Elke uitzondering (“dit geval is bijzonder”) brengt ontwerpuren en voorraadproblemen terug. Een goede standaard heeft een uitzonderingsproces: een vaste manier om een afwijking aan te vragen, goed te keuren en vast te leggen, met de reden erbij.\n\nEen scherpe vraag: “Welk deel van de klussen van vorig jaar volgde de standaard zonder aanpassingen?”',
          ],
          why: [
            'Elke uitzondering brengt maatwerk terug: nieuwe tekeningen, een ander onderdeel in het magazijn, een monteur die iets nieuws moet leren. Met veel uitzonderingen is de standaard geen standaard meer. Een proces dat ze registreert houdt ze schaars.',
          ],
          simpler: [
            'Zie een bibliotheekregel dat boeken op tijd terug moeten: mag iedereen met een reden een boek langer houden, dan geldt de regel al snel voor niemand meer. Zo houdt een uitzonderingsproces de standaard overeind: je vraagt aan met een reden en het wordt vastgelegd.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Zet er gewoon een standaard 630 neer. Bouwt sneller, en over vijf jaar heb je hem toch nodig.”',
      recall: [
        {
          q: 'Een nieuw bedrijventerrein krijgt een standaard netstation (transformatorhuisje). Het is groter dan nu nodig is, maar de bedrijven willen van gas en diesel af. “Zonde van het geld”, zegt een collega. Wat antwoord je?',
          options: ['Klopt: het goedkoopste station per plek is samen ook het goedkoopst', 'Klopt: ruimte die nu leegstaat, verdien je later niet meer terug', 'Klopt niet: je bespaart tekenwerk, en die ruimte raakt misschien nog vol', 'Klopt niet: een grotere transformator verliest zonder klanten minder energie'],
          answer: 'Klopt niet: je bespaart tekenwerk, en die ruimte raakt misschien nog vol',
          hint: 'Bedenk waar het werk aan een stationsontwerp in gaat zitten.',
          why: 'Eén keer tekenen en vaak herhalen scheelt bij elk volgend station. Dat weegt meestal op tegen wat extra ruimte op één plek. En gaan de bedrijven elektrisch rijden en verwarmen, dan is een klein station zo weer te klein.',
        },
        {
          q: 'Een netbeheerder bouwt overal hetzelfde netstation (transformatorhuisje), in plaats van elk station apart te ontwerpen. Dat gaat sneller. Wat is het grootste nadeel?',
          options: ['Het onderhoud wordt er duurder door', 'Op sommige plekken is het groter dan nodig', 'Er zijn meer ontwerpuren per station nodig', 'Een station kan minder klanten van stroom voorzien'],
          answer: 'Op sommige plekken is het groter dan nodig',
          why: 'Eén maat past nooit overal precies. In een rustige straat betaal je dus voor ruimte die niemand gebruikt. Meestal is dat het waard, omdat je tekenwerk en tijd bespaart. Onderhoud wordt juist makkelijker: overal dezelfde onderdelen.',
        },
        {
          q: 'Een netbeheerder koopt transformatoren volgens een lijst met eisen, de specificatie. Waarom spreekt hij met andere netbeheerders af om dezelfde lijst te gebruiken?',
          options: ['Omdat de wet één leverancier verplicht stelt', 'Omdat de toezichthouder gelijke specificaties voorschrijft', 'Zodat leveranciers in grote series en sneller kunnen maken', 'Zodat ze monteurs en busjes kunnen delen'],
          answer: 'Zodat leveranciers in grote series en sneller kunnen maken',
          why: 'Vraagt iedereen hetzelfde, dan maakt een fabriek één type in grote aantallen in plaats van voor elke klant iets anders. Dat gaat sneller en de vraag is beter te voorspellen. Niemand verplicht het: het is in ieders voordeel.',
        },
        {
          q: 'Een netbeheerder bouwt met een paar standaardstations. Na twee jaar is toch bijna elk station weer anders. Wat is daarvan meestal de oorzaak?',
          options: ['De catalogus heeft te weinig types om uit te kiezen', 'De leveranciers wijzigen hun product zonder bericht', 'Slecht weer vertraagt het bouwen op locatie', 'Er worden veel uitzonderingen gemaakt, zonder proces'],
          answer: 'Er worden veel uitzonderingen gemaakt, zonder proces',
          why: 'Elke uitzondering lijkt op zichzelf redelijk, maar vraagt een eigen ontwerp en eigen onderdelen. Moet je een afwijking aanvragen met een reden, dan blijft het bij de gevallen waar het echt niet anders kan.',
        },
        {
          q: 'Een netbeheerder gaat overal dezelfde netstations (transformatorhuisjes) bouwen. In het plan staan vier woorden. Wat betekenen ze?',
          kind: 'match',
          pairs: [
            ['Prefab station', 'Komt kant-en-klaar uit de fabriek'],
            ['Raamovereenkomst', 'Een contract voor jaren, met vaste eisen en prijzen'],
            ['Serieproductie', 'Steeds hetzelfde maken, in grote aantallen'],
            ['Uitzonderingsproces', 'Zo vraag je aan om van de standaard af te wijken'],
          ],
          why: 'Ze houden elkaar overeind. Met een contract voor jaren durft een fabriek een hele serie te maken. En zonder regel voor uitzonderingen wil iedereen toch weer iets anders, en dan is er geen serie meer.',
        },
        {
          q: 'Een netbeheerder bouwt overal hetzelfde type netstation in plaats van elk station apart te ontwerpen. Wat levert dat op? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Minder tekenwerk per klus', 'Minder verrassingen op locatie', 'Een proces voor uitzonderingen is niet meer nodig', 'Monteurs die één manier van werken leren', 'Reservedelen die op veel plekken passen'],
          answers: ['Minder tekenwerk per klus', 'Minder verrassingen op locatie', 'Monteurs die één manier van werken leren', 'Reservedelen die op veel plekken passen'],
          why: 'Wat je één keer hebt uitgezocht, hoef je bij de volgende klus niet opnieuw te doen: tekenen, leren en onderdelen op voorraad leggen. Toch past het type niet op elke plek, dus een proces voor uitzonderingen blijft nodig.',
        },
        {
          q: 'Een ontwerper tekende elk nieuw netstation zelf. Nu heeft zijn bedrijf een standaard voor netstations. Hoe begint hij voortaan aan een nieuw station?',
          options: ['Hij kopieert het dichtstbijzijnde bestaande station op de kaart', 'Hij ontwerpt het station zelf, maar met een standaardkabel', 'Hij bestelt eerst de transformator en ontwerpt daarna', 'Hij kiest een type uit de catalogus en past het aan de plek aan'],
          answer: 'Hij kiest een type uit de catalogus en past het aan de plek aan',
          why: 'Een station tekenen kost veel meer tijd dan er een kiezen en aan de plek aanpassen. Het denkwerk zit al in de catalogus. Een bestaand station kopiëren lijkt hetzelfde, maar dan neem je ook de eigenaardigheden van die plek mee.',
        },
      ],
      practice: [
        {
          q: 'Een projectleider moet een netstation (transformatorhuisje) kwijt op een heel krappe plek in de binnenstad. Het standaardtype past er slecht. Hij vraagt om een kleiner model. Wat doe je?',
          options: ['Goedkeuren: in een binnenstad geldt de standaard niet', 'Weigeren: van een standaard wijk je niet af', 'Hem een uitzondering laten aanvragen, met de reden erbij', 'De monteurs ter plekke zelf iets laten bedenken'],
          answer: 'Hem een uitzondering laten aanvragen, met de reden erbij',
          why: 'Soms kan het echt niet anders, en dan is een uitzondering goed. Maar leg vast waarom. Zie je na een jaar dat tien binnensteden hetzelfde vroegen, dan hoort er misschien een klein standaardtype bij. Zonder die aanvragen merk je dat nooit.',
        },
      ],
      situation: {
        scene: 'Je bent bij een regionale netbeheerder in een project om MS-klantaansluitingen te standaardiseren. Ontwerpers zeggen: “Elke klant is anders, een standaard werkt niet.”',
        ask: 'Hoe reageer je?',
        model: 'Laten we naar de laatste 50 MS-aansluitingen kijken: hoeveel waren echt anders, en hoeveel waren varianten van drie of vier types? Als 80% in een paar standaarden past, ontwerpen we die één keer en gebruiken we de tijd van de ontwerpers voor de 20% die echt bijzonder is. Kunnen we een eenvoudig uitzonderingsproces opzetten, zodat “deze is anders” een keuze met een reden wordt?',
        rubric: [
          'Toetst de bewering met data van recente klussen',
          'Richt de standaard op het grootste deel van de gevallen',
          'Stelt een helder uitzonderingsproces voor',
        ],
      },
      sayIt: 'Leg een ontwerper in 60 seconden uit waarom standaardiseren tijd bespaart, ook al is niet elke standaard perfect voor elk geval.',
      terms: [
        { term: 'Standaard netstation', def: 'Een prefab type netstation met vaste MS-installatie, transformatorgrootte en LS-rek, gekozen uit een catalogus.' },
        { term: 'Raamovereenkomst', def: 'Contract voor meerdere jaren met vaste specificaties en prijzen, waaronder volumes worden afgeroepen.' },
        { term: 'Serieproductie', def: 'Hetzelfde product in grote series maken, wat de levertijd van leveranciers verkort.' },
        { term: 'Overdimensionering', def: 'Meer capaciteit plaatsen dan een plek vandaag nodig heeft: de prijs van een standaard.' },
        { term: 'Uitzonderingsproces', def: 'Een vaste manier om afwijkingen van de standaard aan te vragen, goed te keuren en vast te leggen.' },
      ],
    },
    {
      id: 'eng.transformers.procurement',
      gist: 'Netbeheerders als Enexis wegen bij transformatorinkoop meer dan prijs, onder meer verliezen, leveringsketen en total cost of ownership, en spreiden leverrisico over meerdere leveranciers.',
      title: 'Transformatoren inkopen: specificatie, aanbesteding en levering',
      pre: [
        {
          q: 'Een netbeheerder heeft 2.700 transformatoren per jaar nodig. Hij koopt ze bij vijf fabrieken in verschillende landen, niet alleen bij de goedkoopste. Wat is de belangrijkste reden?',
          options: ['De EU verbiedt het om bij één fabriek te kopen', 'Met vijf fabrieken gaat de prijs vanzelf omlaag', 'Eén fabriek kan niet genoeg types transformatoren maken', 'Heeft één fabriek pech, dan leveren de andere nog'],
          answer: 'Heeft één fabriek pech, dan leveren de andere nog',
          why: 'Een brand of staking bij je enige leverancier legt meteen al je projecten stil. Vijf fabrieken zijn meer werk en misschien iets duurder, maar je hebt altijd iets om mee te bouwen. Enexis koos hier in 2026 voor, met die reden.',
        },
      ],
      parts: [
        {
          id: 'spec',
          title: 'Specificatie en Europese aanbesteding',
          teach: [
            'Netbeheerders kopen distributietransformatoren per duizend in; Enexis alleen verwacht er zo’n 2.700 per jaar bij te plaatsen. Het begint met een technische specificatie: vermogens, spanningen, verliezen, geluid, tank, olie, tests en documenten, vaak afgestemd tussen Nederlandse netbeheerders zodat leveranciers in serie kunnen bouwen.\n\nNetbeheerders vallen onder de speciale sectoren, dus inkoop boven de Europese drempel gaat via een Europese aanbesteding (tender) onder de Speciale-sectorenrichtlijn (Utilities Directive, 2014/25/EU), in Nederland uitgewerkt in de Aanbestedingswet 2012.',
          ],
          why: [
            'Een gezamenlijke specificatie maakt transformatoren van verschillende netbeheerders gelijk, dus een fabriek kan er duizenden van hetzelfde type bouwen. Een Europese aanbesteding houdt de keuze eerlijk: elke leverancier krijgt dezelfde kans.',
          ],
          simpler: [
            'Zie buren die samen bestellen bij een groothandel: wie dezelfde artikelen kiest, krijgt een betere prijs en de leverancier hoeft geen verschillende soorten in te slaan. De regels van een openbare inkoop zorgen dat alle groothandels dezelfde kans krijgen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'criteria',
          title: 'Gunningscriteria en multi-sourcing',
          teach: [
            'De gunningscriteria gaan verder dan prijs. In zijn aanbesteding van 2026 woog Enexis energieverliezen, duurzaamheid en materiaalgebruik, de leveringsketen (supply chain), beheersing en traceerbaarheid, en total cost of ownership. Van 17 partijen die zich meldden, koos het vijf leveranciers in verschillende landen: multi-sourcing, om het risico van late of mislukte leveringen te spreiden.\n\nDe verliezen worden geprijsd met A- en B-waarden, de prijs per kW verlies; materialen en recyclebaarheid zijn een nieuwer criterium.',
          ],
          why: [
            'Een transformator staat tientallen jaren in het net, dus verliezen en storingen zitten niet in de prijs, en de levertijd bepaalt of een project doorgaat. Daarom weegt een koper meer dan prijs en spreidt het leverrisico over meer fabrieken.',
          ],
          simpler: [
            'Zie het organiseren van een groot feest met eten: bestel je alles bij de goedkoopste cateraar en die valt uit, dan zit je zonder eten. Bestel je bij meerdere cateraars, dan kost het wat meer, maar een uitvaller laat het feest niet instorten.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'fat',
          title: 'Fabriekstests en de FAT',
          teach: [
            'Vóór levering doorloopt elke transformator in de fabriek de routinetests van IEC 60076-1: wikkelweerstand, verhouding en schakelgroep, kortsluitspanning en belastingverliezen, nullastverliezen en -stroom, en diëlektrische tests. Bij een fabrieksacceptatietest (factory acceptance test, FAT) is de koper bij zulke tests, voor een eerste exemplaar of een steekproef. Typetests, zoals de opwarmproef, gebeuren één keer per ontwerp.\n\nGemeten verliezen boven de gegarandeerde waarden kunnen een boete opleveren, of afkeur als de Ecodesigngrenzen niet gehaald worden.',
          ],
          why: [
            'Een fout in een transformator is na levering duur om te vinden en te herstellen. Bij een test in de fabriek zie je zelf dat de gemeten verliezen, verhouding en schakelgroep kloppen, voordat de transformator vertrekt.',
          ],
          simpler: [
            'Zie het laten maken van een bank op maat: je gaat naar het atelier om op de bank te zitten voordat die wordt bezorgd, want na levering is een fout moeilijk te herstellen. Een FAT is dat bezoek aan de fabriek.',
          ],
          ask: ['r5'],
        },
        {
          id: 'delivery',
          title: 'Levertijden',
          teach: [
            'De levertijd, van bestelling tot transformator op locatie, liep na 2021 hard op: op het hoogtepunt in 2023–2024 vaak een jaar of meer voor distributietransformatoren, en twee tot vier jaar voor grote vermogenstransformatoren. Elektrisch staal, koper en testcapaciteit waren de knelpunten. De cijfers verschuiven elk jaar, dus vraag het leveranciers, niet oude rapporten.\n\nHet werkt als de levertijd van een reservedeel: hoe langer die is, hoe meer transformatoren er in de pijplijn zitten en hoe eerder je moet bestellen.',
          ],
          why: [
            'Een fabriek bouwt in een vast tempo en heeft een volle orderportefeuille, dus een nieuwe bestelling schuift achter de rest. Stijgt de vraag of zijn grondstoffen schaars, dan wordt de rij langer.',
          ],
          simpler: [
            'Zie een wachtrij bij een attractie in een pretpark: de attractie draait steeds even snel, dus hoe meer mensen er al staan, hoe langer jij wacht. Een fabriek werkt zo ook: een lange rij bestellingen betekent een lange levertijd, en wie later bestelt, staat achteraan.',
          ],
          example: {
            kind: 'faded',
            text: 'Een netbeheerder plaatst zo’n 50 distributietransformatoren per week. De bevestigde levertijd is 52 weken. Eén van zijn vier leveranciers, die normaal een kwart van het volume levert, meldt dat zijn fabriek na een brand 10 weken niets levert. Het magazijn heeft 300 transformatoren. Om bij te blijven staan er steeds zo’n 2.600 in bestelling, 52 weken verbruik; het gat door de brand is zo’n 125 stuks.',
            ask: 'Is de voorraad genoeg, en wat kan de netbeheerder doen?',
            reveal: 'De 300 op voorraad dekken het gat van zo’n 125, maar laten weinig over voor storingen. Opties: extra afroepen bij de andere drie leveranciers onder hun raamovereenkomsten, niet-dringende vervangingen uitstellen ten gunste van nieuwe aansluitingen, en transformatoren tussen regio’s poolen. Toets daarna of vier leveranciers en 300 stuks genoeg buffer zijn.',
          },
          ask: ['r0', 'r4'],
        },
        {
          id: 'prices',
          title: 'Prijsclausules en fouten',
          teach: [
            'Ook prijsclausules tellen: koper- en staalprijzen bewegen, dus contracten indexeren ze vaak. Experts zijn het oneens: één groot contract voor een lage prijs, of meerdere kleinere voor weerbaarheid.\n\nTypische fouten: een specificatie die per regio net anders is, wat serieproductie doodt; geen capaciteit gereserveerd bij de leverancier; een FAT overgeslagen onder tijdsdruk. Een scherpe vraag: “Hoeveel transformatoren staan er nu in bestelling, en wat zijn hun bevestigde leverdata?”',
          ],
          why: [
            'Een contract van jaren loopt langer dan koper- en staalprijzen stabiel blijven. Een indexclausule laat de prijs meebewegen, zodat de leverancier geen grote marge rekent. Een specificatie die per regio verschilt, haalt het voordeel van series weg.',
          ],
          simpler: [
            'Zie een energiecontract: een vast tarief voor jaren betekent dat de leverancier een veiligheidsmarge rekent voor prijsstijgingen. Een tarief dat met de marktprijs meebeweegt is eerlijker voor koper en leverancier. Zo werkt een indexclausule voor koper en staal.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Het ontwerp is klaar, de ploeg is geboekt, en de transformator komt over 40 weken. We hadden hem vorig voorjaar moeten afroepen.”',
      recall: [
        {
          q: 'Een netbeheerder gebruikt elke week evenveel transformatoren. De fabriek levert voortaan pas na 52 weken in plaats van na 30. Hoeveel transformatoren moet hij in bestelling hebben staan?',
          options: ['Minder, want met meer tijd kan de fabriek beter plannen', 'Evenveel, want hij gebruikt er per week niet meer', 'Meer, in dezelfde verhouding als de langere levertijd', 'Veel meer: twee keer zo lang is vier keer zoveel'],
          answer: 'Meer, in dezelfde verhouding als de langere levertijd',
          hint: 'Denk aan vrachtwagens onderweg: je hebt er per week evenveel nodig, maar elke wagen rijdt langer.',
          why: 'Gebruik je er 10 per week, dan moeten er bij 30 weken 300 onderweg zijn, en bij 52 weken 520. Doe je dat niet, dan sta je straks een paar maanden zonder. Je moet dus nu al bestellen voor klussen van volgend jaar.',
        },
        {
          q: 'Een aanbesteding beoordeelt aanbiedingen op prijs, energieverlies, materiaalgebruik en leverbetrouwbaarheid. Waarom niet op prijs alleen?',
          options: ['Over tientallen jaren kosten verliezen en storingen meer', 'De Europese wet verbiedt een aanbesteding op basis van prijs', 'Leveranciers zouden dan toch dezelfde prijs bieden', 'De laagste prijs komt van een leverancier die niet kan leveren'],
          answer: 'Over tientallen jaren kosten verliezen en storingen meer',
          hint: 'Denk aan hoe lang een transformator in het net blijft.',
          why: 'Een transformator blijft tientallen jaren in het net, dus zijn verliezen en storingen kosten meer dan een verschil in aanschafprijs, en de levertijd bepaalt of een project doorgaat. Daarom gaan gunningscriteria verder dan prijs.',
        },
        {
          lintOk: 'De bekendste aanbestedingsrichtlijn, maar voor gewone overheidsopdrachten; netbeheerders vallen onder de speciale sectoren.',
          q: 'Een netbeheerder wil voor miljoenen aan transformatoren kopen. Welke Europese regels zeggen hoe hij dat moet aanpakken?',
          options: ['De aparte regels voor nutsbedrijven, zoals netbeheerders', 'De regels over hoeveel energie een transformator mag verliezen', 'Geen: een netbeheerder mag zelf weten bij wie hij koopt', 'De regels voor gemeenten, provincies en ministeries'],
          answer: 'De aparte regels voor nutsbedrijven, zoals netbeheerders',
          why: 'Klanten kunnen niet naar een andere netbeheerder, dus moet hij open laten zien hoe hij inkoopt. Boven een bepaald bedrag mag elke Europese fabriek meedingen. De regels over energieverlies gaan over het apparaat zelf, niet over het kopen.',
        },
        {
          q: 'Een netbeheerder sluit een contract voor jaren om transformatoren te kopen. De prijs beweegt mee met die van koper en staal. Waarom spreken ze dat af?',
          options: ['De wet verbiedt een vaste prijs voor metalen', 'Metaalprijzen kunnen in die jaren sterk veranderen', 'Het maakt de transformatoren zuiniger in gebruik', 'De leverancier moet dan sneller leveren'],
          answer: 'Metaalprijzen kunnen in die jaren sterk veranderen',
          why: 'Bij een vaste prijs draagt de leverancier al het risico, en daarvoor rekent hij vooraf een flinke marge. Beweegt de prijs mee (indexeren), dan hoeft dat niet. De koper betaalt dan soms meer, soms minder.',
        },
        {
          q: 'Een netbeheerder koopt een grote serie transformatoren. Hoe gaat dat? Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Met andere netbeheerders opschrijven waaraan ze moeten voldoen',
            'Fabrieken laten bieden en de beste aanbiedingen kiezen',
            'Een contract voor jaren sluiten en de eerste serie bestellen',
            'In de fabriek kijken of de transformatoren de test doorstaan',
            'De transformatoren naar de bouwplaats brengen',
          ],
          why: 'Zonder lijst met eisen weet een fabriek niet waarop ze moet bieden. En testen doe je in de fabriek, niet op straat: is er iets mis, dan staat hij nog naast de mensen die het kunnen oplossen.',
        },
        {
          q: 'Je koopt een serie transformatoren, en de fabriek test ze. Wat betekent elk begrip?',
          kind: 'match',
          pairs: [
            ['Routinetest', 'Een korte test van elke transformator die de fabriek uit gaat'],
            ['Typetest', 'Een zware test, één keer per nieuw ontwerp'],
            ['FAT', 'Jij kijkt in de fabriek mee terwijl ze testen'],
            ['Meer verlies dan beloofd', 'De fabriek betaalt een boete, of jij keurt hem af'],
          ],
          why: 'Een zware test duurt lang en is duur, dus die doe je niet bij alle duizend. Fouten in één exemplaar vind je met de korte test. FAT staat voor Factory Acceptance Test: je ziet problemen voordat de transformator bij jou staat.',
        },
      ],
      practice: [
        {
          q: 'Zonder transformatoren kan een netbeheerder geen klanten aansluiten. Eén fabriek is 8% goedkoper dan de rest en kan alles leveren. De levertijd is ruim een jaar. Wat is de beste keuze?',
          kind: 'best',
          options: ['Bij meer fabrieken kopen, ook als dat iets duurder is', 'De goedkoopste nemen, met een hoge boete bij te laat leveren', 'De goedkoopste fabriek nemen, want 8% scheelt miljoenen', 'De fabrieken opnieuw laten bieden, tot de prijzen dichter bij elkaar liggen'],
          answer: 'Bij meer fabrieken kopen, ook als dat iets duurder is',
          close: 'De goedkoopste nemen, met een hoge boete bij te laat leveren',
          why: 'Valt die ene fabriek uit, dan wacht je weer een jaar en staan honderden klanten stil. Een boete geeft geld, maar geen transformatoren. De goedkoopste met een boete is goed bij spullen die een ander binnen een paar weken kan leveren.',
        },
      ],
      situation: {
        scene: 'Je zit in een stuurgroep bij een regionale netbeheerder. Aansluitprojecten lopen vast omdat transformatoren te laat komen. Een manager stelt voor alle bestellingen naar de ene leverancier te verplaatsen die nu de kortste levertijd opgeeft.',
        ask: 'Wat zeg je?',
        model: 'De kortste offerte van vandaag houdt misschien geen stand als al ons volume daarheen gaat, en één leverancier zet elk project op het spel als die fabriek een probleem heeft. Kunnen we per leverancier bevestigde en echte leverdata vergelijken, onze pijplijn naast onze weekbehoefte zetten, en kijken of we vroeg genoeg bestellen? Extra afroepen bij de beste leveranciers binnen onze raamovereenkomsten en een gedeelde buffer helpen misschien meer dan alles in één mand.',
        rubric: [
          'Wijst op het risico van één leverancier',
          'Vraagt naar leverbetrouwbaarheid en pijplijn tegenover behoefte',
          'Stelt eerder bestellen, afroepen en een buffer voor',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit waarom een transformator een jaar onderweg kan zijn en wat de netbeheerder eraan doet.',
      terms: [
        { term: 'Technische specificatie', def: 'Het document van de koper met vermogens, verliezen, tests en andere eisen waaraan elke aanbieding moet voldoen.' },
        { term: 'Speciale-sectorenrichtlijn', def: 'EU-richtlijn 2014/25/EU voor inkoop door nutsbedrijven zoals netbeheerders; boven een drempel is een Europese aanbesteding verplicht.' },
        { term: 'Fabrieksacceptatietest', def: 'FAT: de koper woont vóór levering tests in de fabriek bij.' },
        { term: 'Multi-sourcing', def: 'Hetzelfde product bij meerdere leveranciers kopen om het leverrisico te spreiden.' },
        { term: 'Levertijd', def: 'De tijd van bestellen tot de onderdelen er zijn; een langere levertijd vraagt meer voorraad.' },
      ],
    },
    {
      id: 'eng.transformers.wave',
      gist: 'Vervangingsgolf en uitbreiding komen tegelijk; spreid het werk op risico in plaats van alleen leeftijd, en bundel waar één klus beide oplost.',
      title: 'De vervangingsgolf en de uitbreiding',
      pre: [
        {
          q: 'Veel netstations (transformatorhuisjes) in Nederland zijn in de jaren zestig en zeventig gebouwd. Waarom maakt dat het plannen nu zo lastig?',
          options: ['Hun vergunningen lopen in dezelfde jaren af', 'Ze zijn in dezelfde jaren aan vervanging toe', 'Er zit geen olie in hun transformatoren', 'Ze zijn gebouwd voor een andere spanning'],
          answer: 'Ze zijn in dezelfde jaren aan vervanging toe',
          why: 'Eén oud station vervangen is geen probleem, duizenden tegelijk wel. En dat komt boven op het werk voor warmtepompen, laadpalen en nieuwe wijken, met dezelfde monteurs. Daarom begint een netbeheerder liever te vroeg dan te laat.',
        },
      ],
      parts: [
        {
          id: 'waves',
          model: { id: 'eng.transformers.wave.waves', after: 0 },
          title: 'Twee golven tegelijk',
          teach: [
            'Nederlandse netbeheerders hebben twee golven tegelijk. De vervangingsgolf (replacement wave): veel van het net is in de jaren zestig en zeventig gebouwd, dus de leeftijdsopbouw (age profile), hoeveel assets er per jaar geplaatst zijn, heeft een grote bult die nu 50 tot 60 jaar oud is. En de uitbreiding: de gezamenlijke Integrale Infrastructuurverkenning van de netbeheerders uit 2023 (II3050) schatte dat er tot 2050 zo’n 50.000 nieuwe transformatorstations en 100.000 km kabel nodig zijn, afhankelijk van het scenario.\n\nBeide trekken aan dezelfde mensen, transformatoren en ruimte in de straat.',
          ],
          why: [
            'Wat in dezelfde jaren is gebouwd, veroudert in dezelfde jaren, dus de leeftijdsopbouw heeft een bult en veel stations komen tegelijk aan hun einde. Daarbovenop komt de uitbreiding, en beide vragen dezelfde ploegen en transformatoren.',
          ],
          simpler: [
            'Zie een stad waar alle straatlantaarns in dezelfde jaren zijn geplaatst: ze gaan ook in dezelfde jaren stuk. Dan is er plotseling veel werk voor de monteurs, terwijl er ook nieuwe wijken met lantaarns bijkomen. Netbeheerders krijgen die golven tegelijk.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bundling',
          title: 'Bundelen en hergebruik',
          teach: [
            'Alleen op leeftijd vervangen zou duizenden stations in dezelfde paar jaar betekenen. Health index en belastingdata spreiden het werk op risico. De grootste hefboom is bundelen: waar een straat toch verzwaard moet worden, vervang je het oudste station door een groter standaardstation, zodat één klus beide oplost.\n\nHet werkt ook andersom: een transformator die bij opwaarderen weggaat en nog gezond is, kan elders opnieuw dienen, en dat kan tot een jaar levertijd schelen.',
          ],
          why: [
            'Eenmaal graven en de stroom eenmaal uitschakelen is goedkoper dan tweemaal. Waar een straat toch verzwaard moet worden, kost een groter station in plaats van het oude weinig extra, en het oude station hoeft niet los vervangen.',
          ],
          simpler: [
            'Zie een straat die toch al open moet voor nieuwe riolering: dan leg je meteen ook nieuwe kabels, in plaats van de straat later nog eens open te breken. Zo benut bundelen werk dat toch al gebeurt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een netbeheerder heeft 40.000 netstations. Hij wil er zo’n 600 per jaar op conditie vervangen, en moet zo’n 1.800 nieuwe of opgewaardeerde stations per jaar bouwen voor verzwaring en nieuwe aansluitingen. Eén ploeg bouwt of vervangt zo’n drie stations per week, over 46 werkweken. Samen zijn dat zo’n 2.400 klussen per jaar; één ploeg doet er zo’n 138, dus het plan vraagt ruwweg 18 ploegen. Uit een studie blijkt dat 30% van de te vervangen stations in straten staat die binnen vijf jaar ook verzwaard moeten worden.',
            ask: 'Wat levert bundelen op, en wat is de moeilijkere vraag achter dit plan?',
            reveal: 'Bundelen: 30% van de 600 vervangingen, zo’n 180, kan mee in verzwaringsklussen. Dat schrapt zo’n 180 klussen, ruim één ploeg, en die straten krijgen één keer een groter station in plaats van twee keer werk. De moeilijkere vraag is of die 18 ploegen er wel zijn, dus standaardontwerpen en opleiden tellen net zo zwaar als het budget.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'capacity',
          title: 'Capaciteit is de echte grens',
          teach: [
            'Capaciteit is de echte grens: ploegen, engineers, vergunningen en schakelmomenten, niet alleen geld. De toezichthouder ACM heeft gewaarschuwd dat netbeheerders niet alle geplande investeringen op tijd zullen uitvoeren.\n\nNetbeheerders antwoorden met standaardstations en -aansluitingen, raamovereenkomsten, prefab en modulaire bouw, eigen monteurs opleiden, en digitaal plannen. Maatschappelijk prioriteren zijn aparte regels over welke aansluitaanvragen voorgaan.',
          ],
          why: [
            'Geld koopt geen monteurs, engineers of vergunningen. Die komen uit een beperkte groep mensen en uit procedures die tijd kosten, dus het tempo ligt vast door wat die groep kan. Standaard, prefab en opleiden vergroten die capaciteit.',
          ],
          simpler: [
            'Zie een veerboot: hoeveel passagiers er kunnen oversteken, hangt af van het aantal schepen en de kade, niet van hoeveel geld je hebt. Meer geld helpt pas als er ook meer schepen en kades komen.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'materials',
          title: 'Ester en revisie',
          teach: [
            'Ook materiaalkeuzes veranderen. Natuurlijke ester, een transformatorvloeistof van plantaardige olie, is biologisch afbreekbaar en heeft een brandpunt (fire point) boven 300 °C, dus veiliger bij gebouwen, en papier in ester veroudert langzamer. Het is duurder en gedraagt zich anders in de kou.\n\nReviseren van een grote onderstationtransformator, drogen, nieuwe pakkingen en oliebehandeling, kan tien jaar of meer toevoegen als het papier nog goed is (check de DP); bij hermetische distributietransformatoren loont het zelden.',
          ],
          why: [
            'Natuurlijke ester neemt vocht uit het papier op zonder zijn isolerend vermogen te verliezen, dus het papier veroudert langzamer. Het brandpunt ligt hoog, dus de olie vat niet snel vlam, en plantaardige olie breekt in de bodem af.',
          ],
          simpler: [
            'Zie het verschil tussen bakolie die al bij lage temperatuur gaat roken en bakolie die veel heter kan worden zonder te branden. Natuurlijke ester lijkt op de olie die heter kan worden: veiliger naast een gebouw en milder voor de bodem als er iets lekt. Het is wel duurder en stroperiger in de kou.',
          ],
          ask: ['r3'],
        },
        {
          id: 'speed',
          title: 'Snelheid tegen kwaliteit',
          teach: [
            'Experts zijn het oneens over snelheid tegenover kwaliteit: snel bouwen met minder ervaren ploegen kan de mof- en stationsstoringen van 2040 opleveren. Een ander debat: bouwen vóór de vraag uit, of wachten op vaste aanvragen en nieuwe congestie riskeren.\n\nEen scherpe vraag: “Welk deel van de vervangingen van volgend jaar is gebundeld met verzwaring, en wat zegt dat getal over onze planning?”',
          ],
          why: [
            'Snel bouwen vraagt meer ploegen en dus minder ervaren mensen, en fouten in een mof of station verschijnen pas jaren later. Wie wacht op vaste aanvragen, bouwt te laat. Elke keuze ruilt het ene risico voor het andere.',
          ],
          simpler: [
            'Zie een heg die je haastig knipt: het gaat snel, maar de scheve stukken zie je pas als de heg gegroeid is. Wacht je met knippen tot er klachten zijn, dan ben je te laat. Zo moet je afwegen tussen haast en zorgvuldigheid.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Vervang dat station uit 1972 niet één op één. De straat moet over drie jaar verzwaard worden; zet er nu die 630 in.”',
      recall: [
        {
          q: 'Een netbeheerder heeft duizenden netstations (transformatorhuisjes). Verreweg de meeste komen uit de jaren zestig en zeventig. Een manager wil elk jaar evenveel stations vervangen. Waarom is dat waarschijnlijk niet genoeg?',
          options: ['De wet eist dat een station na 50 jaar vervangen is', 'Stations uit die tijd zijn sterker en gaan langer mee dan andere', 'Er komen jaren waarin er veel tegelijk versleten zijn', 'Nieuwe stations slijten sneller, dus het zijn er dan te weinig'],
          answer: 'Er komen jaren waarin er veel tegelijk versleten zijn',
          hint: 'Kijk naar hoeveel assets er per jaar geplaatst zijn.',
          why: 'Elk jaar evenveel werkt als er ook elk jaar evenveel gebouwd zijn. Maar toen werden er in korte tijd heel veel neergezet. Die zijn straks ook in korte tijd op. Je moet dus nu al vaart maken, voordat de drukte begint.',
        },
        {
          q: 'Een netbeheerder wil zijn oude net vervangen en ook uitbreiden. Het geld is er. Wat houdt hem in de praktijk meestal het meest tegen?',
          options: ['Hij heeft geen vaste ontwerpen om mee te werken', 'Zijn transformatoren slijten te langzaam', 'De toezichthouder keurt zijn plannen niet goed', 'Hij heeft te weinig mensen en vergunningen'],
          answer: 'Hij heeft te weinig mensen en vergunningen',
          why: 'Met geld koop je nog geen ervaren monteur, en een vergunning kost tijd. Ook kan een kabel alleen uit op momenten dat klanten het kunnen missen. Daarom helpt alles wat mensen tijd bespaart, zoals vaste ontwerpen en klussen samen doen.',
        },
        {
          q: 'Een netbeheerder vervangt oude netstations (transformatorhuisjes). Bij elke klus gaat de straat open en de stroom eraf. Door welke aanpak hoeft dat het minst vaak?',
          hint: 'Wanneer ligt een straat toch al open?',
          options: ['Transformatoren met tien tegelijk bestellen', 'Het station meenemen als er toch een dikkere kabel komt', 'Stations van dezelfde leeftijd in één jaar vervangen', 'De klanten verdelen over stations in een andere straat'],
          answer: 'Het station meenemen als er toch een dikkere kabel komt',
          why: 'Eén keer graven, één keer geen stroom, één vergunning. De buurt heeft één keer last en de ploeg hoeft niet terug te komen. Vaktaal hiervoor is bundelen. Stations van dezelfde leeftijd staan juist door de hele stad, dus dat scheelt geen straat.',
        },
        {
          q: 'Er komt een transformator in de kelder van een flat. De netbeheerder vult hem met plantaardige olie, niet met gewone minerale olie. Waarom?',
          hint: 'Kijk waar deze transformator staat. Welke risico’s wegen daar zwaarder dan in een weiland ver van gebouwen?',
          options: ['Die vat minder snel vlam, en breekt af als hij lekt', 'Die kost minder dan minerale olie, en is sneller te krijgen', 'Die olie blijft dunner in de kou, en stroomt dan beter', 'Die dempt het geluid van de transformator voor de bewoners'],
          answer: 'Die vat minder snel vlam, en breekt af als hij lekt',
          why: 'Boven een kelder wonen mensen, dus telt brand het zwaarst. Plantaardige olie heeft een brandpunt boven 300 °C. En komt er toch een lek, dan is de schade voor de grond kleiner. Ze is wel duurder en gedraagt zich anders in de kou. In vaktaal heet ze natuurlijke ester.',
        },
        {
          q: 'Een netbeheerder moet in korte tijd veel netstations (transformatorhuisjes) bouwen, met te weinig mensen. Waarmee helpt elke maatregel het meest?',
          kind: 'match',
          pairs: [
            ['Eén vast type station kiezen', 'Minder tekenwerk per klus'],
            ['Een contract voor jaren sluiten', 'De fabriek weet hoeveel ze moet maken'],
            ['Stations kant-en-klaar laten maken', 'Minder werk op straat'],
            ['Zelf monteurs opleiden', 'Meer ploegen aan het werk'],
          ],
          why: 'Geen van de vier is genoeg: neem je er één knelpunt weg, dan wacht je op het volgende. Snel tekenen helpt niet als de fabriek niet levert, en levering helpt niet als er geen ploeg is.',
        },
        {
          q: 'Een netbeheerder kan nu snel veel stations bouwen, of wachten tot klanten een contract tekenen. De directie wil de risico’s van allebei horen. Wat vertel je haar? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Haastwerk door nieuwe ploegen kan later storingen geven', 'Klussen samen doen maakt vergunningen overbodig', 'Bouw je nu veel tegelijk, dan is de vervanging later vanzelf gespreid', 'Wie te lang wacht, krijgt een vol net en moet klanten weigeren', 'Met vaste ontwerpen kan een nieuwe ploeg meteen zelfstandig werken'],
          answers: ['Haastwerk door nieuwe ploegen kan later storingen geven', 'Wie te lang wacht, krijgt een vol net en moet klanten weigeren'],
          why: 'Een mof (kabelverbinding) die een onervaren ploeg haastig maakt, kan na een paar jaar stukgaan, ook bij een vast ontwerp. Wachten is ook niet veilig: bouwen duurt jaren, dus wie te laat begint, moet klanten weigeren. Wat je tegelijk bouwt, wordt tegelijk oud. En samen klussen doen scheelt graafwerk, geen toestemming.',
        },
      ],
      practice: [
        {
          q: 'Een transformator van tien jaar oud is te klein geworden voor zijn straat. Er is niets mis mee. In het magazijn liggen al genoeg reserves van deze maat. Wat doe je er het beste mee?',
          kind: 'best',
          options: ['Bewaren als reserve, voor als er een andere stukgaat', 'Weggooien, want hij is al tien jaar oud', 'Aan de fabriek terugverkopen als nieuwe transformator', 'Laten keuren, en plaatsen waar hij wel groot genoeg is'],
          answer: 'Laten keuren, en plaatsen waar hij wel groot genoeg is',
          close: 'Bewaren als reserve, voor als er een andere stukgaat',
          why: 'Hij kan nog tientallen jaren mee, en een nieuwe laat tot een jaar op zich wachten. In een rustige straat is hij dus meteen nuttig. Bewaren is goed als er te weinig reserves zijn, maar hier ligt hij dan maar stof te vangen.',
        },
      ],
      situation: {
        scene: 'Je zit op de planningsafdeling van een regionale netbeheerder. Het vervangingsplan noemt 3.000 stations voor de komende vijf jaar, gekozen op leeftijd. Het verzwaringsplan, van een ander team, noemt 6.000 stations. Niemand heeft de twee lijsten naast elkaar gelegd.',
        ask: 'Wat stel je voor?',
        model: 'Laten we de twee lijsten over elkaar leggen: waar een station op allebei staat, vervangt één klus met een groter standaardstation er twee. Rangschik daarna de overige vervangingen op conditie en belasting, niet alleen op leeftijd, en toets het totaal aan de ploegen en de transformatorpijplijn die we echt hebben. Kan één planner vanaf nu eigenaar zijn van beide lijsten?',
        rubric: [
          'Stelt voor vervangings- en verzwaringslijst over elkaar te leggen',
          'Rangschikt de overige vervangingen op conditie en belasting',
          'Toetst het plan aan ploegen en levering, met één eigenaar',
        ],
      },
      sayIt: 'Leg een nieuw bestuurslid in 60 seconden uit waarom Nederlandse netbeheerders tegelijk moeten vervangen en uitbreiden, en wat dat haalbaar maakt.',
      terms: [
        { term: 'Vervangingsgolf', def: 'Veel assets die in dezelfde jaren het einde van hun levensduur bereiken, omdat ze in dezelfde periode zijn gebouwd.' },
        { term: 'Leeftijdsopbouw', def: 'Hoeveel assets er in elk jaar geplaatst zijn; de bulten laten toekomstige vervangingspieken zien.' },
        { term: 'Bundelen', def: 'Meerdere klussen in één straat of onderbreking combineren, zodat je één keer graaft en schakelt.' },
        { term: 'Natuurlijke ester', def: 'Biologisch afbreekbare transformatorvloeistof van plantaardige olie, met een brandpunt boven 300 °C.' },
        { term: 'Reviseren', def: 'Een transformator grondig opknappen, zoals drogen, nieuwe pakkingen en oliebehandeling, om zijn leven te verlengen.' },
      ],
    },
  ],
};
