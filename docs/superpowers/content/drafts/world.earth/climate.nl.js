// world.earth (NL), onderwerp climate: Klimaat. Vier niveaus als microlessen. Concept; bronnen in README-climate.md.
export default {
  lessons: [
    {
      id: 'world.earth.zones',
      gist: 'De hoek van de zon, de schuine aardas, de zee en stijgende of dalende lucht bepalen samen welk klimaat ergens heerst.',
      title: 'Waarom het daar zo warm is',
      pre: [
        {
          q: 'Raad eens: de aarde draait in een licht ovale baan om de zon. In welke maand staat ze het dichtst bij de zon?',
          hint: 'Laat je gevoel over zomer en winter niet te snel beslissen.',
          options: ['In maart', 'In juni', 'In januari', 'In september'],
          answer: 'In januari',
          why: 'Volgens NASA is de aarde in januari het dichtst bij de zon, midden in onze winter. De afstand kan de seizoenen dus niet verklaren.',
        },
      ],
      parts: [
        {
          id: 'sun',
          title: 'De hoek van de zon',
          teach: [
            'Bij de evenaar staat de zon midden op de dag hoog aan de hemel. Haar stralen komen bijna recht naar beneden.\n\nVer naar het noorden of zuiden komen ze schuin binnen. Dezelfde bundel zonlicht wordt dan over een groter stuk grond uitgesmeerd. Elke vierkante meter krijgt minder.\n\nDaarom is het bij de evenaar warm en bij de polen koud.',
          ],
          why: ['De aarde is een bol. Daardoor treft zonlicht de grond niet overal onder dezelfde hoek.'],
          simpler: [
            'Schijn met een zaklamp recht op tafel: een kleine felle vlek. Houd hem schuin: de vlek wordt groot en zwak. Het licht is hetzelfde.',
          ],
          ask: ['r0'],
        },
        {
          id: 'seasons',
          title: 'Vier seizoenen',
          teach: [
            'De as waar de aarde om draait, staat schuin. Een half jaar helt het noorden naar de zon toe, een half jaar ervan af.\n\nHelt jouw helft naar de zon, dan staat die hoger en schijnt ze langer: zomer. Aan de andere kant van de evenaar is het dan winter.\n\nDe afstand tot de zon doet weinig. In januari zijn we er het dichtst bij.',
          ],
          why: ['De schuine stand verandert zowel de hoek van het licht als de lengte van de dag.'],
          simpler: [
            'Zet een scheve tol naast een lamp en loop eromheen. Soms kijkt de bovenkant naar de lamp, soms de onderkant.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sea',
          title: 'De zee als buffer',
          teach: [
            'Water warmt traag op en koelt traag af. De zee roert zijn warmte naar beneden en bewaart er veel meer van dan land.\n\nAan zee zijn de zomers daarom koeler en de winters zachter: een zeeklimaat. Diep in een groot werelddeel is het verschil veel groter: een landklimaat.\n\nNederland zit ongeveer halverwege. Het is hier gemiddeld pas eind juli, begin augustus het warmst, weken na de langste dag.',
          ],
          why: ['De zee geeft in de winter de warmte terug die ze in de zomer heeft opgenomen.'],
          simpler: [
            'Een pan water op het vuur wordt langzaam warm en blijft lang warm. Een lege pan is meteen heet en meteen weer koud.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'belts',
          title: 'Regenwoud en woestijn',
          teach: [
            'Boven de evenaar stijgt warme, vochtige lucht op. Ze koelt af en het regent hard: daar groeit regenwoud.\n\nDie lucht stroomt hoog in de atmosfeer naar het noorden en zuiden en zakt rond de 30ste breedtegraad weer omlaag. Dalende lucht wordt warmer, en dan vormen zich weinig wolken.\n\nDaarom liggen er op die hoogte grote woestijnen, zoals de Sahara.',
          ],
          why: ['Stijgende lucht koelt af en verliest water als regen. Wat daarna elders daalt, is droog.'],
          simpler: [
            'Denk aan een rondje: omhoog bij de evenaar met een emmer water die leegloopt, en verderop met een lege emmer weer omlaag.',
          ],
          ask: ['r3'],
        },
        {
          id: 'monsoon',
          title: 'De moesson',
          teach: [
            'Een moesson is wind die per seizoen van richting wisselt. Het bekendste voorbeeld is India.\n\nIn het voorjaar wordt het land daar veel heter dan de zee. Boven het land stijgt de lucht op, en vochtige lucht van de Indische Oceaan stroomt naar binnen. Van juni tot september regent het dan hard.\n\nIn delen van India valt zo tot 90 procent van alle regen van het jaar.',
          ],
          why: ['Land warmt sneller op dan water. Dat verschil zet de lucht in beweging.'],
          simpler: [
            'Op een hete stranddag komt er ’s middags wind van zee. De moesson is zoiets, maar dan maandenlang en over een heel land.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'groups',
          title: 'Vijf soorten klimaat',
          teach: [
            'Een klimaatzone is een gebied met ongeveer hetzelfde soort klimaat. De bekendste indeling begon in 1884 bij Wladimir Köppen. Hij keek naar welke planten ergens groeien.\n\nEr zijn vijf hoofdgroepen: tropisch, droog, gematigd, continentaal (koude winters) en polair.\n\nNederland valt in de gematigde groep, met regen in elk seizoen.',
          ],
          why: ['Planten reageren op warmte en water samen. Ze verraden dus welk klimaat ergens heerst.'],
          simpler: [
            'Zie het als vijf grote laden. Elke plek op aarde gaat in de la die het best past bij de warmte en de regen daar.',
          ],
          ask: ['r5', 'c2'],
          example: {
            kind: 'worked',
            text: 'Een klant opent een vestiging in een havenstad in Marokko. Zo schat je het klimaat.\n\nStap 1: breedtegraad. Ongeveer 30 tot 35 graden noord, dus veel zon.\nStap 2: lucht. Daar daalt vaak lucht, dus de zomers zijn droog.\nStap 3: zee. Aan de oceaan, dus minder extreem dan in het binnenland.\nStap 4: vraag na. “Hebben jullie in de zomer genoeg water?”',
          },
        },
      ],
      said: 'Wat je hoort: “Zomer is als de aarde dicht bij de zon staat.” Nu weet jij beter.',
      recall: [
        {
          q: 'Je bent op vakantie vlak bij de evenaar. Een vriend thuis vraagt waarom de zon daar zoveel harder brandt dan in Noorwegen. Wat leg je uit?',
          hint: 'Denk aan een zaklamp die je recht of schuin op tafel richt.',
          options: [
            'De evenaar ligt een flink stuk dichter bij de zon',
            'De zon staat er hoger, dus valt haar warmte geconcentreerder',
            'De zomerdagen duren er veel langer dan in Noorwegen',
            'De lucht is er dunner en houdt daardoor minder zon tegen',
          ],
          answer: 'De zon staat er hoger, dus valt haar warmte geconcentreerder',
          lintOk: 'offtopic: veelgehoorde verklaringen',
          why: 'Hoe steiler het licht invalt, hoe meer warmte elke vierkante meter krijgt. Het verschil in afstand tot de zon is veel te klein om iets uit te maken.',
        },
        {
          q: 'Een neef in Australië viert kerst op het strand, terwijl jij in de kou zit. De aarde is in die weken juist vlak bij de zon. Waarom heeft hij zomer?',
          hint: 'Wat is er in december anders aan zijn helft van de aarde dan aan de jouwe?',
          options: [
            'Australië komt dan veel dichter bij de zon dan Nederland',
            'De aarde draait in december sneller op het zuidelijk halfrond',
            'Australië is vooral land, en land bewaart de warmte lang',
            'Zijn helft van de aarde helt dan duidelijk naar de zon',
          ],
          answer: 'Zijn helft van de aarde helt dan duidelijk naar de zon',
          lintOk: 'offtopic: veelgehoorde vergissingen',
          why: 'De aardas staat schuin. In december helt het zuidelijk halfrond naar de zon: daar staat die hoger en zijn de dagen langer. Bij jou is het dan precies andersom.',
        },
        {
          q: 'Eind juni zijn de dagen op hun langst. Toch is het in Nederland gemiddeld pas eind juli op zijn warmst. Waardoor komt die vertraging?',
          hint: 'Denk aan hoe lang een grote pan water nodig heeft.',
          options: [
            'Vooral de zee warmt traag op en loopt achter op de zon',
            'De aarde staat eind juli het dichtst bij de zon',
            'In juni houden meestal dikke wolken de meeste zon tegen',
            'De zon staat eind juli hoger aan de hemel dan eind juni',
          ],
          answer: 'Vooral de zee warmt traag op en loopt achter op de zon',
          lintOk: 'offtopic: aannemelijke misvattingen',
          why: 'Na de langste dag komt er nog steeds meer warmte binnen dan er weggaat. Vooral de zee warmt traag op, dus de piek komt weken later.',
        },
        {
          q: 'Je klant zoekt voor een zonnepark een streek met weinig wolken. Een collega wijst naar de band rond de 30ste breedtegraad. Waarom is dat een logische keus?',
          hint: 'Kijk wat de lucht daar doet: omhoog of omlaag?',
          options: [
            'De lucht stijgt er vaak, dus wolken waaien snel weg',
            'De zon staat er het hoogst, dus wolken verdampen meteen',
            'De lucht daalt er, en dan vormen zich weinig wolken',
            'Er ligt weinig zee, en regen ontstaat vooral boven zee',
          ],
          answer: 'De lucht daalt er, en dan vormen zich weinig wolken',
          lintOk: 'offtopic: aannemelijke misvattingen',
          why: 'Rond die breedte daalt lucht die eerder bij de evenaar haar water is kwijtgeraakt. Dalende lucht warmt op en vormt weinig wolken.',
        },
        {
          q: 'Een leverancier in India zegt dat vanaf juni de wegen vaak onder water staan en zijn levering later komt. Wat brengt daar dan al die regen?',
          hint: 'Vergelijk hoe snel land en zee warm worden.',
          options: [
            'Smeltende sneeuw uit de bergen verdampt en valt weer neer',
            'Het hete land trekt vochtige lucht van de oceaan aan',
            'Koude lucht uit Siberië botst er op warme lucht van zee',
            'De aarde staat dan dichter bij de zon, dus verdampt er meer',
          ],
          answer: 'Het hete land trekt vochtige lucht van de oceaan aan',
          lintOk: 'offtopic: aannemelijke misvattingen',
          why: 'Het land is in het voorjaar heter geworden dan de zee. De lucht erboven stijgt en vochtige zeelucht stroomt naar binnen: de moesson.',
        },
        {
          q: 'Wladimir Köppen maakte de bekendste indeling van de wereld in klimaten. Waaraan las hij vooral af waar het ene klimaat ophoudt en het andere begint?',
          hint: 'Denk aan wat een reiziger in 1884 zonder meetinstrumenten al kon zien.',
          options: [
            'Aan welke planten er van nature groeien',
            'Aan de afstand tot de dichtstbijzijnde zee',
            'Aan de breedtegraad waarop een plek ligt',
            'Aan de warmste dag die er ooit gemeten is',
          ],
          answer: 'Aan welke planten er van nature groeien',
          lintOk: 'offtopic: andere maatstaven',
          why: 'Hij ging uit van de plantengroei: planten reageren op warmte en water samen. De grenzen zijn later vastgelegd in temperatuur en neerslag.',
        },
      ],
      practice: [
        {
          q: 'Een collega vraagt hoe de zomermoesson in India op gang komt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          hint: 'Begin bij de zon en kijk steeds wat het volgende mogelijk maakt.',
          items: [
            'De zon verhit het land sneller dan de zee',
            'Boven het hete land stijgt de lucht op',
            'Vochtige zeelucht stroomt naar die plek toe',
            'Die lucht stijgt, koelt af en laat regen vallen',
          ],
          why: 'De zon verhit het land, de lucht stijgt, zeelucht vult de plek op en die regent boven land uit.',
        },
        {
          q: 'Een vriendin wil verhuizen naar een plek met zachte winters en zomers die niet te heet zijn. Waar let ze op? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Vraag je bij elk kenmerk af: maakt het de verschillen door het jaar groter of kleiner?',
          options: [
            'De plek ligt aan een oceaan',
            'De plek ligt midden in een groot werelddeel',
            'De wind komt er meestal van zee',
            'De plek ligt laag, vlak bij de evenaar',
          ],
          lintOk: 'offtopic: aannemelijke kenmerken',
          answers: ['De plek ligt aan een oceaan', 'De wind komt er meestal van zee'],
          why: 'De zee dempt hitte en kou, vooral als de wind daarvandaan komt. Ver van zee zijn de verschillen groot, en laag bij de evenaar is het het hele jaar warm.',
        },
        {
          q: 'Je helpt een kind met aardrijkskunde. Welke verklaring hoort bij welk weer?',
          kind: 'match',
          hint: 'Kijk per geval wat de lucht doet en of er zee in de buurt is.',
          pairs: [
            ['Regenwoud bij de evenaar', 'Warme lucht stijgt er op en koelt af'],
            ['Woestijn rond 30 graden', 'Lucht daalt er en vormt weinig wolken'],
            ['Zomerregen in India', 'Heet land trekt lucht van de oceaan aan'],
            ['Bittere winters in Siberië', 'Geen zee dichtbij die warmte teruggeeft'],
          ],
          why: 'Stijgende lucht geeft regen, dalende lucht droogte. Het hete land trekt de moesson aan, en ver van zee ontbreekt de buffer tegen kou.',
        },
      ],
      situation: {
        scene: 'Bij de koffie zegt een collega: “Het is nu winter omdat we ver van de zon staan.”',
        ask: 'Hoe leg je in een paar zinnen uit hoe het wel zit, zonder hem voor gek te zetten?',
        model: 'Dat denken veel mensen, maar in januari staan we juist het dichtst bij de zon. Het komt door de schuine aardas. Nu helt ons deel van de zon af, dus staat die laag en zijn de dagen kort. In Australië is het nu zomer.',
        rubric: ['Noemt de schuine aardas', 'Zegt dat afstand weinig uitmaakt', 'Blijft vriendelijk'],
      },
      sayIt: 'Wist je dat we in januari het dichtst bij de zon staan?',
      terms: [
        { term: 'Zeeklimaat', def: 'Een klimaat met zachte winters en koele zomers, omdat de zee dichtbij is.' },
        { term: 'Moesson', def: 'Wind die per seizoen draait en in de zomer veel regen kan brengen.' },
        { term: 'Klimaatzone', def: 'Een gebied met ongeveer hetzelfde soort klimaat.' },
      ],
    },
    {
      id: 'world.earth.greenhouse',
      gist: 'Een paar gassen houden warmte vast, en zolang er meer CO2 bij komt dan eraf gaat, stijgt het peil.',
      title: 'De deken om de aarde',
      pre: [
        {
          q: 'Raad eens: welk deel van de lucht om ons heen is CO2?',
          hint: 'Het meeste van de lucht is stikstof en zuurstof.',
          options: ['Ongeveer 0,04 procent', 'Ongeveer 1 procent', 'Ongeveer 4 procent', 'Ongeveer 20 procent'],
          answer: 'Ongeveer 0,04 procent',
          lintOk: 'offtopic: vier schattingen',
          why: 'In 2025 zaten er gemiddeld 427 deeltjes CO2 in elk miljoen deeltjes lucht (WMO). Dat is ongeveer 0,04 procent.',
        },
      ],
      parts: [
        {
          id: 'trap',
          title: 'Warmte die blijft hangen',
          teach: [
            'Zonlicht gaat grotendeels door de lucht heen en verwarmt de grond. De warme grond straalt die warmte weer uit, als onzichtbare warmtestraling.\n\nEen paar gassen in de lucht vangen die op en sturen een deel terug. Dat heet het broeikaseffect.\n\nHet is van nature al nodig. Zonder zou het aan de grond gemiddeld rond 18 graden vriezen, in plaats van ongeveer 15 graden boven nul.',
          ],
          why: [
            'Zonlicht en warmtestraling gedragen zich anders: het ene gaat erdoor, het andere wordt deels tegengehouden.',
          ],
          simpler: [
            'Een dekbed maakt zelf geen warmte. Het zorgt dat jouw warmte minder snel wegloopt. Daardoor lig je er warm onder.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'gases',
          title: 'Welke gassen',
          teach: [
            'Stikstof en zuurstof, bijna de hele lucht, laten warmtestraling gewoon door.\n\nDe gassen die haar vangen, heten broeikasgassen. De belangrijkste natuurlijke is waterdamp. Daarna komen CO2 en methaan.\n\nWaterdamp versterkt de rest: warmere lucht kan meer damp bevatten, en die houdt weer meer warmte vast. Die damp regent snel uit. CO2 blijft veel langer in de lucht.',
          ],
          why: [
            'Alleen moleculen met een bepaalde bouw kunnen warmtestraling opvangen. Daarom telt zelfs een heel klein aandeel.',
          ],
          simpler: [
            'In een glas water maakt één druppel inkt al alles donker. Niet de hoeveelheid telt, maar wat de stof met licht doet.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'more',
          title: 'Meer deken, meer warmte',
          teach: [
            'Warmte ontsnapt pas echt naar de ruimte vanaf een hoogte waar weinig broeikasgas meer boven zit.\n\nKomt er CO2 bij, dan schuift die hoogte op. Daar is het kouder, en een koude laag straalt minder warmte weg. Er komt evenveel zon binnen, maar er gaat minder uit. De aarde warmt op tot het weer klopt.\n\nIn 2025 zat er ongeveer anderhalf keer zoveel CO2 in de lucht als rond 1750.',
          ],
          why: ['Zolang er meer warmte binnenkomt dan eruit gaat, blijft de temperatuur oplopen.'],
          simpler: [
            'Doe een extra trui aan. Je lichaam maakt niet meer warmte, maar je krijgt het warmer omdat er minder wegloopt. De aarde doet iets soortgelijks.',
          ],
          ask: ['r2'],
        },
        {
          id: 'sources',
          title: 'Waar het vandaan komt',
          teach: [
            'CO2 komt vooral vrij bij het verbranden van kolen, olie en gas, en bij het kappen van bos.\n\nTel je alle broeikasgassen mee, dan was in 2019 de verdeling ongeveer: stroom en warmte maken 34 procent, industrie 24, landbouw en bos 22, vervoer 15 en gebouwen 6.',
            'Let op hoe er geteld is. Bij die 6 procent voor gebouwen tellen alleen brandstoffen die je in het gebouw zelf verbrandt, zoals gas voor de cv.\n\nReken je de stroom die gebouwen gebruiken mee bij de gebouwen, dan is het 16 procent. De uitstoot is dezelfde, alleen op een andere regel gezet.',
          ],
          why: [
            'Energie zit onder bijna alles wat we doen, en die komt nog grotendeels uit verbranding.',
            'Een centrale stoot uit, maar de klant gebruikt de stroom. Je kunt de uitstoot bij beide boeken.',
          ],
          simpler: [
            'Zie het als een taart van alle uitstoot. Het grootste stuk gaat naar stroom en warmte, het kleinste naar de gebouwen zelf.',
            'Het is als kosten op een afdeling boeken: het totaal verandert niet, de verdeling wel. Vraag dus eerst welke regel.',
          ],
          ask: ['r3', 'r5'],
          example: {
            kind: 'worked',
            text: 'Een klant zegt: “Wij stoten weinig uit, we hebben nauwelijks schoorstenen.” Zo kijk je mee.\n\nStap 1: wat wordt op het terrein verbrand? Gas voor de ovens.\nStap 2: welke stroom wordt gekocht? Die wordt elders gemaakt.\nStap 3: wat koopt het bedrijf in? Staal brengt uitstoot mee.\nStap 4: vraag na: “Wat tellen jullie mee in dat cijfer?”',
          },
        },
        {
          id: 'bath',
          title: 'Het bad dat volloopt',
          teach: [
            'Van de CO2 die mensen uitstoten, blijft ongeveer de helft in de lucht. De rest nemen zee en land op: tussen 2015 en 2024 ongeveer 29 en 21 procent.\n\nDenk aan een bad. De kraan is de uitstoot, het putje is wat zee en planten opnemen. Zolang de kraan harder loopt dan het putje, stijgt het water. Ook als de kraan niet verder opengaat.',
          ],
          why: ['De hoeveelheid in de lucht is een voorraad. De uitstoot is wat er per jaar in stroomt.'],
          simpler: [
            'Op de werkvloer ken je het: komt er elk uur meer binnen dan je afhandelt, dan groeit de stapel, ook bij een gelijk tempo.',
          ],
          ask: ['r4', 'c2'],
        },
      ],
      said: 'Wat je hoort: “CO2 is maar 0,04 procent, dat kan toch niks doen.”',
      recall: [
        {
          q: 'Een collega zegt: “Het broeikaseffect is iets wat de mens heeft gemaakt. Zonder ons zou het niet bestaan.” Hoe zit het?',
          hint: 'Vraag je af hoe warm het was voordat er fabrieken waren.',
          options: [
            'Het klopt: zonder fabrieken hield de lucht geen warmte vast',
            'Het is natuurlijk, dus mensen kunnen het niet sterker maken',
            'Het bestaat van nature, en de mens maakt het sterker',
            'Het ontstond toen er een gat in de ozonlaag kwam',
          ],
          answer: 'Het bestaat van nature, en de mens maakt het sterker',
          lintOk: 'offtopic: bekende misvattingen',
          why: 'Waterdamp en CO2 zaten al in de lucht en houden de aarde leefbaar. Door extra CO2 en andere gassen maakt de mens dat effect sterker.',
        },
        {
          q: 'De lucht is bijna helemaal stikstof en zuurstof. Waarom kan een heel klein beetje CO2 dan toch veel uitmaken voor de temperatuur?',
          hint: 'Wat doen de drie gassen met warmte die van de grond komt?',
          options: [
            'CO2 vangt warmtestraling op, de andere twee laten die door',
            'CO2 is zwaarder en ligt als een laag vlak boven de grond',
            'CO2 houdt zonlicht tegen voordat het de grond raakt',
            'CO2 reageert met zuurstof en daarbij komt warmte vrij',
          ],
          answer: 'CO2 vangt warmtestraling op, de andere twee laten die door',
          lintOk: 'offtopic: aannemelijke misvattingen',
          why: 'Stikstof en zuurstof laten warmtestraling door. CO2 vangt haar wel op, dus een klein aandeel heeft groot effect.',
        },
        {
          q: 'Er komt extra CO2 in de lucht. De zon schijnt even sterk als eerst. Waardoor wordt de aarde dan warmer?',
          hint: 'Kijk naar wat eruit gaat, niet naar wat erin komt.',
          options: [
            'Er dringt meer zonlicht door, dus de grond neemt meer op',
            'De CO2 maakt zelf warmte, een beetje zoals een kachel',
            'De ozonlaag wordt dunner, waardoor de zon feller brandt',
            'Er lekt tijdelijk minder warmte weg naar de ruimte',
          ],
          answer: 'Er lekt tijdelijk minder warmte weg naar de ruimte',
          lintOk: 'offtopic: aannemelijke misvattingen',
          why: 'De warmte ontsnapt dan vanaf een hogere, koudere laag, en die straalt minder weg. Er gaat minder uit dan erin komt, tot de aarde warmer is.',
        },
        {
          q: 'Je klant vraagt waar wereldwijd de meeste broeikasgassen vrijkomen, geteld op de plek waar ze de lucht in gaan. Wat noem je?',
          hint: 'Waar draait bijna al het andere op?',
          options: [
            'Auto’s, vrachtwagens, vliegtuigen en schepen',
            'Het maken van stroom en warmte',
            'Landbouw en het kappen van bossen',
            'Het verbranden van brandstof in gebouwen',
          ],
          answer: 'Het maken van stroom en warmte',
          lintOk: 'offtopic: de andere sectoren',
          why: 'Stroom en warmte maken was in 2019 goed voor ongeveer 34 procent, meer dan industrie (24), landbouw en bos (22) en vervoer (15).',
        },
        {
          q: 'Een manager zegt: “We stoten wereldwijd dit jaar evenveel uit als vorig jaar, dus de hoeveelheid CO2 in de lucht blijft nu gelijk.” Wat zeg je?',
          hint: 'Denk aan het bad: wat doet de kraan en wat doet het putje?',
          options: [
            'Klopt, want evenveel uitstoot geeft evenveel CO2 in de lucht',
            'Het daalt juist, want de zee en de bossen nemen CO2 op',
            'Het stijgt door, want elk jaar komt er weer een deel bij',
            'Klopt, zolang de bossen op de wereld even groot blijven',
          ],
          answer: 'Het stijgt door, want elk jaar komt er weer een deel bij',
          lintOk: 'offtopic: aannemelijke misvattingen',
          why: 'Ongeveer de helft van elke jaaruitstoot blijft in de lucht. Bij gelijke uitstoot komt er dus elk jaar weer een portie bij.',
        },
        {
          q: 'In de ene tabel veroorzaken gebouwen 6 procent van de uitstoot, in de andere 16. Ze gaan over hetzelfde jaar en kloppen allebei. Hoe kan dat?',
          hint: 'Wat gebruikt een gebouw dat ergens anders wordt gemaakt?',
          options: [
            'De tweede telt ook het bouwen van de gebouwen mee',
            'De tweede is gemeten in een strenge wintermaand',
            'De eerste is geschat en de tweede echt gemeten',
            'De tweede telt hun stroomgebruik bij de gebouwen',
          ],
          answer: 'De tweede telt hun stroomgebruik bij de gebouwen',
          lintOk: 'offtopic: andere verklaringen',
          why: 'De tweede tabel zet de uitstoot van de stroom die gebouwen gebruiken bij de gebouwen. De eerste zet die bij de centrales. Vraag dus altijd hoe er geteld is.',
        },
      ],
      practice: [
        {
          q: 'Leg een neefje uit hoe de lucht de aarde warm houdt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          hint: 'Volg de warmte vanaf de zon.',
          items: [
            'Zonlicht gaat door de lucht en raakt de grond',
            'De grond wordt warm en straalt warmte uit',
            'Broeikasgassen vangen die straling op',
            'Ze sturen een deel van de warmte terug omlaag',
          ],
          why: 'Zonlicht verwarmt de grond, de grond straalt warmte uit, gassen vangen die en een deel komt terug.',
        },
        {
          q: 'Bij een quiz is de vraag welke gassen warmtestraling vasthouden. Welke noem je? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'De twee gassen waar de lucht vooral uit bestaat, doen iets anders dan de rest.',
          options: ['Stikstof', 'Waterdamp', 'CO2', 'Zuurstof', 'Methaan'],
          answers: ['Waterdamp', 'CO2', 'Methaan'],
          lintOk: 'offtopic: namen van gassen',
          why: 'Waterdamp, CO2 en methaan vangen warmtestraling. Stikstof en zuurstof laten haar door.',
        },
        {
          q: 'Je legt de CO2 in de lucht uit met een bad dat volloopt. Wat staat waarvoor?',
          kind: 'match',
          hint: 'Wat stroomt erin, wat blijft staan en wat loopt weg?',
          pairs: [
            ['De kraan', 'De uitstoot die er elk jaar bij komt'],
            ['Het water in het bad', 'De CO2 die nu in de lucht zit'],
            ['Het putje', 'Zee en planten die CO2 opnemen'],
          ],
          why: 'De uitstoot is de kraan, de lucht is het bad en zee en planten zijn het putje.',
        },
      ],
      situation: {
        scene: 'Een monteur zegt in de kantine: “CO2 is maar 0,04 procent van de lucht. Dat kan toch niks doen?”',
        ask: 'Wat antwoord je in een paar gewone zinnen?',
        model: 'Snap dat het weinig klinkt. Maar bijna de rest van de lucht, stikstof en zuurstof, laat warmte gewoon door. CO2 vangt die wel op. En er zit nu ongeveer anderhalf keer zoveel in als rond 1750.',
        rubric: ['Neemt de vraag serieus', 'Zegt dat stikstof en zuurstof warmte doorlaten', 'Noemt dat CO2 warmte opvangt'],
      },
      sayIt: 'Het gaat niet om hoeveel er is, maar om wat het met warmte doet.',
      terms: [
        { term: 'Broeikasgas', def: 'Een gas dat warmtestraling opvangt, zoals waterdamp, CO2 en methaan.' },
        { term: 'Warmtestraling', def: 'Onzichtbare straling die een warm voorwerp uitzendt.' },
        { term: 'Uitstoot', def: 'De gassen die bij bijvoorbeeld verbranding in de lucht komen.' },
      ],
    },
    {
      id: 'world.earth.delta',
      gist: 'Ijs, zee en rivieren maakten de delta, ontwateren liet hem zakken, en tegen een hogere zee zijn er meer keuzes dan alleen een hogere dijk.',
      title: 'Een land op slappe grond',
      pre: [
        {
          q: 'Raad eens: welk deel van het land van Nederland ligt onder NAP, ongeveer het gemiddelde zeeniveau?',
          hint: 'Denk ook aan Limburg, de Veluwe en de rest van het oosten.',
          options: ['Ongeveer een tiende', 'Ongeveer de helft', 'Ongeveer driekwart', 'Ongeveer een kwart'],
          answer: 'Ongeveer een kwart',
          lintOk: 'offtopic: vier schattingen',
          why: 'Volgens het Planbureau voor de Leefomgeving ligt 26 procent onder NAP. Het gebied dat kan overstromen is groter, 59 procent, doordat ook rivieren buiten hun oevers kunnen treden.',
        },
      ],
      parts: [
        {
          id: 'ice',
          title: 'IJs, zee en rivieren',
          teach: [
            'Zo’n 150.000 jaar geleden lag er een dikke ijskap over de noordelijke helft van Nederland. Het ijs duwde bevroren zand en grind voor zich uit, tot meer dan 100 meter hoog.\n\nDie bulten heten stuwwallen. De Utrechtse Heuvelrug en een deel van de Veluwe zijn zo ontstaan.',
            'Na de laatste ijstijd smolt er veel ijs en steeg de zee. In het westen kwam het grondwater omhoog en groeide er veen: een dikke, natte laag halfvergane planten.\n\nDe zee legde er klei overheen. Langs de kust ontstonden strandwallen en duinen. Rivieren brachten zand en klei.',
          ],
          why: [
            'IJs dat vooruit schuift, werkt als een bulldozer op bevroren grond.',
            'Water, wind en ijs verplaatsen materiaal. Wat ergens blijft liggen, bepaalt later waar je kunt bouwen.',
          ],
          simpler: [
            'Schuif met je hand een tafelkleed op: er ontstaan plooien. Zo duwde het ijs de grond in ruggen omhoog. Die ruggen liggen er nog.',
            'Zie het als lagen in een lasagne: veen, klei en zand op elkaar, elk door iets anders neergelegd. Onder je voeten ligt geschiedenis.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'soft',
          title: 'Het land zakt',
          teach: [
            'Om op veen te boeren, verlaagt men het waterpeil. Droog veen klinkt in en verteert, omdat er lucht bij komt. Het land zakt en er komt CO2 vrij.\n\nDan staat het water weer te hoog en gaat het peil opnieuw omlaag.\n\nEen polder is land met een dijk eromheen waar pompen het waterpeil regelen. Daar zakt de bodem terwijl de zee stijgt.',
          ],
          why: ['Veen bestaat uit plantenresten die alleen onder water bewaard blijven.'],
          simpler: [
            'Een natte spons die uitdroogt, wordt kleiner. Bij veen verdwijnt er ook nog een stukje van de spons zelf. Dat komt niet terug.',
          ],
          ask: ['r1', 'c2'],
        },
        {
          id: 'rise',
          title: 'De zee stijgt',
          teach: [
            'Wereldwijd staat de zee ongeveer 20 centimeter hoger dan rond 1900. Warmer water zet uit en landijs smelt.\n\nVoor onze kust rekent het KNMI voor 2100, vergeleken met rond het jaar 2000, met 26 tot 73 centimeter bij lage uitstoot en 59 tot 124 bij hoge. Smelt Antarctica onverwacht snel, dan is zelfs 2,5 meter mogelijk. Dat is niet de verwachting, wel een risico.',
          ],
          why: ['De marge komt van twee vragen: hoeveel stoten we nog uit, en hoe reageert het ijs.'],
          simpler: [
            'Zoals bij een planning: een beste en een slechtste geval, plus een klein risico dat alles veel erger uitpakt. Je houdt met allebei rekening.',
          ],
          ask: ['r2'],
        },
        {
          id: 'hold',
          title: 'Het water buiten houden',
          teach: [
            'Aan zee zijn duinen de dijk. Stroming neemt steeds zand mee, dus Rijkswaterstaat brengt gemiddeld 10 miljoen kubieke meter per jaar terug: zandsuppletie.\n\nBij de Oosterschelde was een dichte dam gepland. Voor natuur en visserij werd het een kering met schuiven (1986), die alleen bij hoog water dichtgaat. De Maeslantkering (1997) sluit de weg naar Rotterdam af met twee enorme deuren.',
          ],
          why: ['Een open kering kost meer moeite, maar houdt eb, vloed en zout water in stand.'],
          simpler: [
            'Een deur in plaats van een muur: normaal kun je erdoor, bij gevaar doe je hem dicht. Zo werkt een kering met schuiven.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'choose',
          title: 'Beschermen of meebewegen',
          teach: [
            'Grofweg zijn er twee richtingen. Beschermen: hogere dijken, meer zand, grotere pompen. Meebewegen: hoger of drijvend bouwen, water meer ruimte geven, of sommige functies op den duur verplaatsen.\n\nBeschermen houdt bestaande steden bruikbaar, maar kost ruimte, geld en onderhoud. Meebewegen beperkt de schade als het misgaat, maar vraagt dat mensen en bedrijven anders gaan wonen en werken.',
            'Een groot onderzoek van de overheid (2026) concludeert: de huidige aanpak kan technisch tot 3 meter zeestijging aan, waarschijnlijk tot 5. Dat gaat niet vanzelf.\n\nZoet water wordt eerder een probleem. Zout dringt verder het land in. Al bij een halve meter is twee keer zoveel zoet water nodig om de polders schoon te spoelen.',
          ],
          why: [
            'Wie wat wint en betaalt, verschilt per gebied. Daarom is het ook een politieke keuze.',
            'Een dijk houdt de golven tegen, maar zout water sijpelt onder de grond door en komt via riviermondingen binnen.',
          ],
          simpler: [
            'Je kunt een lek dak dichten of de meubels hoger zetten. Vaak doe je van allebei iets. Het een houdt water tegen, het ander beperkt schade.',
            'Je voordeur kan dicht zijn terwijl het vocht toch door de vloer komt. Zo doet zout water dat ook achter een dijk.',
          ],
          ask: ['r4', 'r5'],
          example: {
            kind: 'faded',
            text: 'Een klant wil een nieuwe fabriek bouwen in een lage polder. Het gebouw moet veertig jaar mee.\n\nStap 1: hoe diep ligt het terrein, en zakt de bodem?\nStap 2: welke zee- en rivierstanden horen bij die veertig jaar?',
            ask: 'Wat kijk je nog na, naast de dijk?',
            reveal: 'Of het bedrijf zoet water nodig heeft en waar dat vandaan komt. En wat er gebeurt als er toch water komt: staan de machines en de stroomkast hoog genoeg?',
          },
        },
      ],
      said: 'Wat je hoort: “We zijn Nederlanders, we bouwen gewoon een hogere dijk.”',
      recall: [
        {
          q: 'Je fietst door vlak land en komt dan bij de Utrechtse Heuvelrug: hoge bulten van zand en grind. Hoe zijn die ontstaan?',
          hint: 'Iets groots en zwaars kwam uit het noorden.',
          options: [
            'De wind blies duinzand van de kust ver het land in',
            'Landijs duwde de bevroren grond voor zich uit omhoog',
            'De Rijn legde ze neer bij eeuwen van overstromingen',
            'Aardbevingen drukten de ondergrond daar omhoog',
          ],
          answer: 'Landijs duwde de bevroren grond voor zich uit omhoog',
          lintOk: 'offtopic: andere krachten',
          why: 'Het landijs van een vroegere ijstijd duwde bevroren zand en grind voor zich uit omhoog. Zulke ruggen heten stuwwallen.',
        },
        {
          q: 'Een boer op veengrond wil het waterpeil verlagen, zodat zijn zware trekker niet meer wegzakt. Wat is op de lange duur het gevolg?',
          hint: 'Wat gebeurt er met plantenresten die lucht krijgen?',
          options: [
            'De grond wordt stevig en blijft daarna op dezelfde hoogte',
            'Het veen groeit sneller aan doordat er lucht bij kan',
            'De grond komt omhoog, want droog veen is luchtiger',
            'De grond zakt en na een tijd is hij weer te nat',
          ],
          answer: 'De grond zakt en na een tijd is hij weer te nat',
          lintOk: 'offtopic: aannemelijke misvattingen',
          why: 'Drooggelegd veen klinkt in en verteert. De grond zakt, het water staat na een tijd weer hoog en het peil moet opnieuw omlaag.',
        },
        {
          q: 'Je klant zegt: “In 2100 staat de zee hier 26 centimeter hoger.” Dat getal is de ondergrens bij lage uitstoot. Wat zet je ernaast?',
          hint: 'Een scenario geeft een marge, en er zijn er meer dan een.',
          options: [
            'Reken op het midden van alles, ongeveer 75 centimeter',
            'Reken op 124 centimeter, want dat wordt het in Nederland',
            'Het kan ruim een meter worden, afhankelijk van uitstoot',
            'Onze dijken houden die 26 centimeter gemakkelijk tegen',
          ],
          answer: 'Het kan ruim een meter worden, afhankelijk van uitstoot',
          lintOk: 'offtopic: aannemelijke reacties',
          why: 'Het KNMI geeft 26 tot 73 centimeter bij lage en 59 tot 124 bij hoge uitstoot. Wie alleen het laagste getal noemt, plant te krap.',
        },
        {
          q: 'Voor de Oosterschelde was eerst een dichte dam gepland. Er kwam een kering met schuiven die meestal openstaan. Waarom die dure oplossing?',
          hint: 'Wie leeft er van of in dat water?',
          options: [
            'Zo blijven eb, vloed en vis in de zeearm bestaan',
            'Zo kunnen de grootste zeeschepen naar Rotterdam varen',
            'Een open kering houdt veel hoger water tegen dan een dam',
            'Zo hoeft niemand bij storm nog iets te bedienen',
          ],
          answer: 'Zo blijven eb, vloed en vis in de zeearm bestaan',
          lintOk: 'offtopic: andere redenen',
          why: 'Met open schuiven blijven eb, vloed en zout water bestaan, en daarmee de natuur en de visserij. Bij hoge stormvloed gaat de kering dicht.',
        },
        {
          q: 'Een gemeente wil in een diepe polder duizenden huizen bouwen die vijftig jaar of langer mee moeten. De dijk voldoet nu. Wat is het beste eerste advies?',
          kind: 'best',
          hint: 'Kijk naar de levensduur van de huizen, en naar wat je later nog kunt veranderen.',
          options: [
            'Eerst wachten tot de zeespiegel van 2100 zeker is',
            'Nu al ruimte voor de dijk en hogere vloeren regelen',
            'Het plan schrappen en op hoge grond gaan bouwen',
            'Bouwen zoals gewoonlijk, want de dijk voldoet nu',
          ],
          answer: 'Nu al ruimte voor de dijk en hogere vloeren regelen',
          close: 'Het plan schrappen en op hoge grond gaan bouwen',
          lintOk: 'offtopic: aannemelijke adviezen',
          why: 'Ruimte voor een bredere dijk en hogere vloeren kun je nu goedkoop regelen en later bijna niet. Alleen op hoge grond bouwen is sterk als daar echt plek is, maar die is schaars.',
        },
        {
          q: 'Stel dat de zee een halve meter stijgt en de dijken dat aankunnen. Een tuinder in het westen vraagt wat hij dan vooral gaat merken. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'De golven zijn tegengehouden. Wat komt er nog wel langs een dijk?',
          options: [
            'Zijn kas loopt gevaar doordat de stranden wegslaan',
            'Zijn weg is vaak dicht doordat keringen vaker sluiten',
            'De lasten voor het wegpompen van water gaan omhoog',
            'Goed zoet water wordt schaarser doordat zout oprukt',
          ],
          answer: 'Goed zoet water wordt schaarser doordat zout oprukt',
          close: 'De lasten voor het wegpompen van water gaan omhoog',
          lintOk: 'offtopic: aannemelijke gevolgen',
          why: 'Zout water dringt verder binnen, en er is dan twee keer zoveel zoet water nodig om te spoelen. Meer pompen gaat hij ook betalen, maar gebrek aan goed water raakt zijn planten direct.',
        },
      ],
      practice: [
        {
          q: 'Een bezoeker vraagt hoe jullie land droog blijft. Wat doet elk onderdeel?',
          kind: 'match',
          hint: 'Kijk per onderdeel waar het ligt: kust, zeearm, rivier of polder.',
          pairs: [
            ['Zandsuppletie', 'Houdt strand en duinen breed genoeg'],
            ['Oosterscheldekering', 'Laat het tij door en sluit bij storm'],
            ['Maeslantkering', 'Sluit de vaarweg naar Rotterdam af'],
            ['Gemaal', 'Pompt water uit een polder'],
          ],
          why: 'Zand houdt de kust breed, de twee keringen sluiten alleen bij hoog water en pompen halen weg wat niet vanzelf wegloopt.',
        },
        {
          q: 'Hoe kwam het westen van Nederland aan zijn zakkende veenland? Zet het van vroeger naar later.',
          kind: 'order',
          hint: 'Begin na de laatste ijstijd. Wat moest er eerst zijn voor het volgende?',
          items: [
            'IJs smelt en de zee gaat stijgen',
            'Daardoor komt het grondwater hoger te staan',
            'In het natte land groeit een dik pak veen',
            'Mensen leggen het droog en het veen zakt',
          ],
          why: 'De zee steeg, daardoor kwam het grondwater hoog en groeide er veen. Mensen legden het later droog, en toen ging het zakken.',
        },
        {
          q: 'Waardoor kan het gevaar van water in een polder op veen met de jaren groter worden? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kijk naar beide kanten van de dijk.',
          options: [
            'De bodem in de polder zakt',
            'De dijk wordt breder gemaakt',
            'De zee buiten komt hoger te staan',
            'Er komt zand bij op het strand',
            'Natte winters brengen meer rivierwater',
          ],
          answers: ['De bodem in de polder zakt', 'De zee buiten komt hoger te staan', 'Natte winters brengen meer rivierwater'],
          lintOk: 'offtopic: maatregelen als afleiders',
          why: 'Een hogere zee, meer rivierwater in natte winters en een zakkende bodem vergroten het verschil. Een sterkere dijk en zand op de kust verkleinen het gevaar.',
        },
      ],
      situation: {
        scene: 'Een buitenlandse klant zegt: “Jullie zijn toch klaar met de Deltawerken? Dan is de zee geen probleem.”',
        ask: 'Hoe nuanceer je dat in een paar zinnen, zonder somber te doen?',
        model: 'De bescherming is sterk en kan nog veel aan, maar af is het nooit. Er gaat elk jaar zand naar de kust, de bodem zakt op veel plekken en zout water wordt een probleem. Daar moeten keuzes in gemaakt worden.',
        rubric: [
          'Zegt dat de bescherming sterk is',
          'Noemt iets dat doorgaat: zand, zakken of zout',
          'Doet geen voorspelling als zekerheid',
        ],
      },
      sayIt: 'De dijk is het ene probleem, zoet water het andere.',
      terms: [
        { term: 'NAP', def: 'Normaal Amsterdams Peil, het nulpunt voor hoogtes, ongeveer het gemiddelde zeeniveau.' },
        { term: 'Polder', def: 'Land met een dijk eromheen waar het waterpeil wordt geregeld.' },
        { term: 'Zandsuppletie', def: 'Zand aanbrengen voor of op het strand om de kust op peil te houden.' },
        { term: 'Stormvloedkering', def: 'Een waterkering die openstaat en bij hoog water dichtgaat.' },
      ],
    },
    {
      id: 'world.earth.outlook',
      gist: 'Lees bij een klimaatcijfer voor welk gebied, welk jaar en welk scenario het geldt, en houd meting, verwachting en keuze uit elkaar.',
      title: 'Een klimaatcijfer lezen',
      pre: [
        {
          q: 'Raad eens: het klimaatpanel van de VN, het IPCC, brengt dikke rapporten uit. Wat doen de wetenschappers daarvoor vooral?',
          hint: 'Er bestaat al heel veel onderzoek over het klimaat.',
          options: [
            'Zelf meten met eigen weerstations',
            'Bestaand onderzoek lezen en samenvatten',
            'Proeven doen in een instituut van de VN',
            'De mening van regeringen verzamelen',
          ],
          answer: 'Bestaand onderzoek lezen en samenvatten',
          lintOk: 'offtopic: vier soorten werk',
          why: 'Het IPCC doet geen eigen metingen voor zijn rapporten. Teams van wetenschappers lezen en wegen bestaand onderzoek en vatten het samen.',
        },
      ],
      parts: [
        {
          id: 'panel',
          title: 'Wie schrijft het rapport',
          teach: [
            'Het IPCC is het klimaatpanel van de VN, met bijna 200 landen. Om de vijf tot zes jaar maakt het een reeks grote rapporten.\n\nWetenschappers schrijven ze. Daarna keuren vertegenwoordigers van de regeringen de korte samenvatting regel voor regel goed. De hoofdauteurs zitten erbij en bewaken dat de tekst klopt met het onderzoek eronder.',
          ],
          why: ['Zo staan regeringen achter de tekst, zonder dat ze het onderzoek zelf schrijven.'],
          simpler: [
            'Zie het als een auditrapport: deskundigen schrijven het, de directie bespreekt de samenvatting zin voor zin, de bevindingen blijven van de auditor.',
          ],
          ask: ['r0'],
        },
        {
          id: 'words',
          title: 'Hoe zeker is zeker',
          teach: [
            'De rapporten gebruiken vaste woorden voor zekerheid. ‘Waarschijnlijk’ betekent een kans van minstens 66 procent. ‘Zeer waarschijnlijk’ betekent minstens 90 procent.\n\nEen voorbeeld: verdubbelt de CO2 in de lucht, dan wordt het op den duur waarschijnlijk 2,5 tot 4 graden warmer, met 3 als beste schatting. De marge hoort bij het antwoord.',
          ],
          why: ['Vaste woorden voorkomen dat iedereen zijn eigen gevoel bij ‘waarschijnlijk’ invult.'],
          simpler: [
            'Zoals kleuren op een dashboard: je spreekt vooraf af wat oranje betekent, zodat niemand hoeft te gokken. Zo werken die woorden ook.',
          ],
          ask: ['r1'],
        },
        {
          id: 'scenario',
          title: 'Scenario is geen voorspelling',
          teach: [
            'Niemand weet hoeveel de wereld nog gaat uitstoten. Daarom rekent men met scenario’s: als de uitstoot zo loopt, dan dit.\n\nHet KNMI heeft er voor Nederland vier: lage of hoge uitstoot, elk in een nattere en een drogere variant. Wereldwijd horen daar in 2100 ongeveer 1,7 en 4,9 graden opwarming bij.\n\nZe krijgen geen kans toegekend. Ze geven de randen aan.',
          ],
          why: ['De toekomstige uitstoot hangt af van keuzes die nog niet gemaakt zijn.'],
          simpler: [
            'Bij een begroting reken je een zuinig en een duur geval door. Geen van beide is een belofte. Zo lees je ook een scenario.',
          ],
          ask: ['r2'],
        },
        {
          id: 'read',
          title: 'Vier vragen bij een cijfer',
          teach: [
            'Vraag bij elk klimaatcijfer: welk gebied, welke periode, vergeleken met wanneer en bij welk scenario?\n\nVolgens het KNMI was de aarde in 2023 ongeveer 1,1 graad warmer dan eind 19e eeuw, en Nederland al 2,3 graden. Land warmt sneller op dan zee.\n\nEén los jaar kan hoger uitvallen: 2024 was het warmst gemeten jaar, ongeveer 1,55 graad.',
          ],
          why: ['Het wereldgemiddelde telt de oceanen mee, en die warmen trager op dan land.'],
          simpler: [
            'Zoals bij uitvalcijfers: die van één lijn in één week is iets anders dan die van de hele fabriek over een jaar. Allebei kunnen kloppen.',
          ],
          ask: ['r3', 'c1'],
          example: {
            kind: 'faded',
            text: 'Een krantenkop: “De zee stijgt 1,24 meter.” Zo lees je die.\n\nStap 1: welk gebied? De Nederlandse kust.\nStap 2: welk jaar? 2100, vergeleken met rond 2000.',
            ask: 'Wat ontbreekt er nog in die kop?',
            reveal: 'Het scenario en de marge. 1,24 meter is de bovenkant bij hoge uitstoot. Bij lage uitstoot is het 26 tot 73 centimeter.',
          },
        },
        {
          id: 'sort',
          title: 'Meten, verwachten, kiezen',
          teach: [
            'Houd drie soorten uitspraken uit elkaar.\n\nGemeten: er zit ongeveer anderhalf keer zoveel CO2 in de lucht als rond 1750.\nVerwacht, met marge: hoeveel de zee in 2100 hoger staat.\nKeuze: hoe snel je de uitstoot verlaagt, met welke techniek en wie betaalt.\n\nWetenschap kan zeggen wat een keuze waarschijnlijk doet. Welke je moet maken, hangt ook af van wat mensen belangrijk vinden.',
          ],
          why: ['Ruzie ontstaat vaak doordat een keuze als feit wordt gebracht, of een meting als mening.'],
          simpler: [
            'De thermometer zegt dat je koorts hebt. Of je thuisblijft, beslis je zelf, met dat cijfer erbij. Meten en kiezen zijn twee stappen.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'talk',
          title: 'Praten met een twijfelaar',
          teach: [
            'Vraag eerst waar iemand precies aan twijfelt: aan de meting, de oorzaak, de verwachting of het beleid? Elk vraagt een ander antwoord.\n\nGeef toe wat klopt. Het klimaat veranderde vroeger ook. Volgens het KNMI is de opwarming nu wel de snelste in zeker 2000 jaar.\n\nWie twijfelt aan een maatregel, twijfelt niet per se aan de metingen.',
          ],
          why: ['Wie eerst gehoord wordt, luistert beter dan wie meteen verbeterd wordt.'],
          simpler: [
            'Net als bij weerstand op de werkvloer: eerst vragen wat er dwarszit, dan pas uitleggen. Anders praat je langs elkaar heen.',
          ],
          ask: ['r5', 'c2'],
        },
      ],
      said: 'Wat je hoort: “Ze voorspellen al jaren van alles, en elk rapport zegt weer wat anders.”',
      recall: [
        {
          q: 'Je klant zegt: “Regeringen keuren de samenvatting van het IPCC goed, dus politici hebben de wetenschap geschreven.” Wat klopt er wel?',
          hint: 'Schrijven en goedkeuren zijn twee verschillende handelingen.',
          options: [
            'Ambtenaren schrijven en wetenschappers controleren de cijfers',
            'Regeringen zien de tekst pas als het rapport al uit is',
            'Elk land maakt een eigen samenvatting van het rapport',
            'Wetenschappers schrijven, regeringen keuren de samenvatting',
          ],
          answer: 'Wetenschappers schrijven, regeringen keuren de samenvatting',
          lintOk: 'offtopic: andere werkwijzen',
          why: 'Wetenschappers schrijven de rapporten. Regeringen bespreken de samenvatting regel voor regel, met de hoofdauteurs erbij om te bewaken dat die bij het onderzoek blijft.',
        },
        {
          q: 'In een rapport staat bij de ene uitkomst “waarschijnlijk” en bij de andere “zeer waarschijnlijk”. Je manager vindt dat hetzelfde. Wat leg je uit?',
          hint: 'In deze rapporten hebben zulke woorden een afgesproken betekenis.',
          options: [
            'Het tweede is zekerder: minstens 90 tegen 66 procent',
            'Het eerste is 51 procent, het tweede volledig zeker',
            'Het tweede gebeurt eerder, de zekerheid is dezelfde',
            'Het tweede heeft ergere gevolgen dan het eerste',
          ],
          answer: 'Het tweede is zekerder: minstens 90 tegen 66 procent',
          lintOk: 'offtopic: aannemelijke lezingen',
          why: '“Waarschijnlijk” is een kans van minstens 66 procent, “zeer waarschijnlijk” minstens 90. Het tweede is dus duidelijk steviger.',
        },
        {
          q: 'Een directeur zegt: “Het KNMI voorspelt 4,9 graden opwarming in 2100.” Dat getal komt uit het scenario met hoge uitstoot. Hoe verbeter je hem?',
          hint: 'Wat moet er eerst gebeuren voordat dat getal uitkomt?',
          options: [
            'Het is het gemiddelde van de vier scenario’s samen',
            'Het geldt voor Nederland, de wereld blijft veel lager',
            'Het geldt als de uitstoot nog lang blijft stijgen',
            'Het is de meest waarschijnlijke uitkomst van de vier',
          ],
          answer: 'Het geldt als de uitstoot nog lang blijft stijgen',
          lintOk: 'offtopic: aannemelijke lezingen',
          why: 'Het is een “als, dan”: dit hoort bij een uitstoot die nog lang flink stijgt. Er is ook een laag scenario met ongeveer 1,7 graden. Geen van beide heeft een kans gekregen.',
        },
        {
          q: 'Je leest twee cijfers van het KNMI uit hetzelfde jaar over de opwarming tot dan: 1,1 graad en 2,3 graden. Hoe kunnen ze allebei kloppen?',
          hint: 'Stel bij elk cijfer de eerste van de vier vragen.',
          options: [
            'Het ene telt de zomers, het andere het hele jaar',
            'Het ene is de wereld, het andere alleen Nederland',
            'Het ene is gemeten, het andere verwacht voor 2100',
            'Het ene meet de lucht, het andere het zeewater',
          ],
          answer: 'Het ene is de wereld, het andere alleen Nederland',
          lintOk: 'offtopic: aannemelijke verklaringen',
          why: '1,1 graad is het wereldgemiddelde en 2,3 geldt voor Nederland. Land warmt sneller op dan de oceanen, die in het wereldgemiddelde meetellen.',
        },
        {
          q: 'Aan de lunch zegt iemand: “De wetenschap zegt dat we kerncentrales moeten bouwen.” Wat is de beste reactie?',
          kind: 'best',
          hint: 'Is het een meting, een verwachting of iets anders?',
          options: [
            '“Klopt, dat volgt rechtstreeks uit de CO2-metingen.”',
            '“Er zijn ook andere wegen, zoals wind, zon en besparen.”',
            '“Nee, volgens de wetenschap zijn wind en zon genoeg.”',
            '“Onderzoek helpt, maar kiezen blijft een afweging.”',
          ],
          answer: '“Onderzoek helpt, maar kiezen blijft een afweging.”',
          close: '“Er zijn ook andere wegen, zoals wind, zon en besparen.”',
          lintOk: 'offtopic: aannemelijke reacties',
          why: 'Onderzoek kan zeggen wat kernstroom doet met uitstoot, kosten en tijd. Of je ervoor kiest, is een afweging. Andere wegen noemen klopt ook, maar laat de verwarring over wie beslist staan.',
        },
        {
          q: 'Een kennis zegt: “Het klimaat veranderde vroeger ook al, dus dit is niks nieuws.” Je wilt dat het een gesprek blijft. Wat is het beste eerste antwoord?',
          kind: 'best',
          hint: 'Wat weet je nog niet over zijn twijfel?',
          options: [
            '“Klopt, maar volgens het KNMI gaat het nu veel sneller.”',
            '“Nee hoor, vroeger bleef het klimaat steeds hetzelfde.”',
            '“Dat klopt. Waarom denk je dat het nu net zo gaat?”',
            '“Lees eerst het rapport van het klimaatpanel maar eens.”',
          ],
          answer: '“Dat klopt. Waarom denk je dat het nu net zo gaat?”',
          close: '“Klopt, maar volgens het KNMI gaat het nu veel sneller.”',
          lintOk: 'offtopic: aannemelijke antwoorden',
          why: 'Je geeft toe wat klopt en hoort wat hem zou overtuigen. Meteen over de snelheid beginnen klopt ook, en past als hij daarnaar vraagt.',
        },
      ],
      practice: [
        {
          q: 'In een discussie vliegen drie uitspraken over tafel. Wat voor soort uitspraak is elk?',
          kind: 'match',
          hint: 'Kun je het aflezen, moet je het doorrekenen, of moet iemand het willen?',
          pairs: [
            ['“Er zit nu veel meer CO2 in de lucht dan vroeger.”', 'Een meting'],
            ['“In 2100 staat de zee zoveel hoger.”', 'Een verwachting met marge'],
            ['“De industrie moet de hogere dijken betalen.”', 'Een keuze'],
          ],
          why: 'CO2 in de lucht is te meten, de zee van 2100 is een verwachting met marge, en wie betaalt is een keuze.',
        },
        {
          q: 'Je leest: “Door klimaatverandering verdwijnt deze streek onder water.” Welke vragen maken die bewering controleerbaar? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Welke vragen veranderen de uitkomst, en welke gaan over de boodschapper?',
          options: [
            'In welk jaar zou dat gebeuren?',
            'Op welke partij stemt de schrijver?',
            'Bij welke uitstoot hoort dit?',
            'Zijn dijken en zand meegerekend?',
            'Hoe vaak is het bericht gedeeld?',
          ],
          answers: ['In welk jaar zou dat gebeuren?', 'Bij welke uitstoot hoort dit?', 'Zijn dijken en zand meegerekend?'],
          lintOk: 'offtopic: vragen over de boodschapper',
          why: 'Jaar, scenario en bescherming bepalen of de bewering kan kloppen. Wie het schreef of hoe vaak het is gedeeld, zegt niets over het water.',
        },
        {
          q: 'Een klant zegt aan tafel: “Ik geloof dat hele klimaatverhaal niet zo.” Zet je aanpak in de goede volgorde.',
          kind: 'order',
          hint: 'Elke stap gebruikt wat de vorige oplevert.',
          items: [
            'Vraag waar hij precies aan twijfelt',
            'Bepaal of dat een meting, verwachting of keuze is',
            'Geef een antwoord dat bij die soort past',
            'Vraag wat er na dat antwoord nog wringt',
          ],
          why: 'Eerst hoor je waar de twijfel zit, dan weet je wat voor soort het is, dan pas kun je gericht antwoorden en nagaan of het helpt.',
        },
      ],
      situation: {
        scene: 'Een directeur zegt tijdens het eten: “Die klimaatrapporten zijn toch gewoon politiek?”',
        ask: 'Hoe reageer je rustig, zonder te preken?',
        model: 'Daar zit iets in: regeringen keuren de samenvatting goed. Maar wetenschappers schrijven de rapporten. Wat je met de uitkomsten doet, is wel politiek. Waar twijfel jij vooral aan, de cijfers of de maatregelen?',
        rubric: ['Geeft toe wat klopt', 'Scheidt onderzoek en beleidskeuze', 'Eindigt met een echte vraag'],
      },
      sayIt: 'Voor welk gebied, welk jaar en welk scenario is dat?',
      terms: [
        { term: 'IPCC', def: 'Het klimaatpanel van de VN, dat bestaand onderzoek samenvat.' },
        { term: 'Scenario', def: 'Een doorgerekend ‘als dit gebeurt, dan dat’, zonder kans erbij.' },
        { term: 'Bandbreedte', def: 'De marge van laag tot hoog waarbinnen een uitkomst wordt verwacht.' },
      ],
    },
  ],
};
