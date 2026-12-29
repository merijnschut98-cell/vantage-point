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
            'Boven de evenaar stijgt warme, vochtige lucht op. Ze koelt af en het regent hard: daar groeit regenwoud.\n\nDie lucht stroomt hoog in de atmosfeer naar het noorden en zuiden en zakt rond de 30ste breedtegraad weer omlaag. Dalende lucht wordt warmer, en dan vormen zich weinig wolken.\n\nDaarom liggen er rond die breedtegraad grote woestijnen, zoals de Sahara.',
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
      said: 'Wat je hoort: “Zomer is als de aarde dicht bij de zon staat.”',
      recall: [
        {
          q: 'Je bent op vakantie vlak bij de evenaar. Een vriend thuis vraagt waarom de zon daar zoveel harder brandt dan in Noorwegen. Wat leg je uit?',
          hint: 'Denk aan een zaklamp die je recht of schuin op tafel richt.',
          options: [
            'De evenaar ligt een flink stuk dichter bij de zon',
            'De zon staat er hoger, dus haar warmte valt op minder grond',
            'De zomerdagen duren er veel langer dan in Noorwegen',
            'De lucht is er dunner en houdt daardoor minder zon tegen',
          ],
          answer: 'De zon staat er hoger, dus haar warmte valt op minder grond',
          lintOk: 'offtopic: veelgehoorde verklaringen',
          why: 'Bij een hoge zon komt het licht bijna recht naar beneden. Dezelfde bundel verwarmt dan een kleiner stuk grond, dus elke vierkante meter krijgt meer. Het verschil in afstand is veel te klein om iets uit te maken.',
        },
        {
          q: 'Een neef in Australië viert kerst op het strand, terwijl jij in de kou zit. De aarde is in die weken juist vlak bij de zon. Waarom heeft hij dan zomer en jij winter?',
          hint: 'Wat is er in december anders aan zijn helft van de aarde dan aan de jouwe?',
          options: [
            'Australië komt dan veel dichter bij de zon dan Nederland',
            'De aarde draait in december sneller op het zuidelijk halfrond',
            'Australië is vooral land, en land bewaart de warmte lang',
            'Zijn helft van de aarde helt in die weken naar de zon toe',
          ],
          answer: 'Zijn helft van de aarde helt in die weken naar de zon toe',
          lintOk: 'offtopic: veelgehoorde vergissingen',
          why: 'De aardas staat schuin. In december helt het zuiden naar de zon: daar staat die hoger en zijn de dagen langer. Bij jou is het dan precies andersom.',
        },
        {
          q: 'Eind juni zijn de dagen op hun langst. Toch is het in Nederland gemiddeld pas eind juli op zijn warmst. Waardoor komt die vertraging?',
          hint: 'Denk aan hoe lang een grote pan water nodig heeft.',
          options: [
            'Vooral de zee heeft weken nodig om warm te worden',
            'De aarde staat eind juli het dichtst bij de zon',
            'In juni houden meestal dikke wolken de meeste zon tegen',
            'De zon staat eind juli hoger aan de hemel dan eind juni',
          ],
          answer: 'Vooral de zee heeft weken nodig om warm te worden',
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
          why: 'Rond die breedte daalt lucht die eerder bij de evenaar haar water is kwijtgeraakt. Dalende lucht warmt op en vormt weinig wolken. De grootste woestijn is trouwens niet de Sahara maar Antarctica: een woestijn draait om weinig neerslag, niet om hitte.',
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
          q: 'Een vriendin wil naar het buitenland verhuizen. Ze zoekt zachte winters en zomers die niet te heet zijn. Alle plekken op haar lijstje liggen op dezelfde breedtegraad. Wat pleit voor een plek? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Wat maakt het verschil tussen zomer en winter kleiner, en wat groter?',
          options: [
            'Er ligt een oceaan vlakbij',
            'De grond eromheen warmt snel op',
            'De wind waait er meestal van zee',
            'De plek ligt ver van de kust',
          ],
          answers: [
            'Er ligt een oceaan vlakbij',
            'De wind waait er meestal van zee',
          ],
          lintOk: 'offtopic: aannemelijke kenmerken',
          why: 'Zeewater warmt traag op en koelt traag af. Wind van zee brengt dat mee: koelte in de zomer, warmte in de winter. Grond die snel opwarmt, koelt ook snel af, dus ver van de kust zijn de verschillen groot.',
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
          why: 'In 2025 zaten er gemiddeld 427 deeltjes CO2 in elk miljoen deeltjes lucht, volgens de weerorganisatie van de VN (WMO). Dat is ongeveer 0,04 procent.',
        },
      ],
      parts: [
        {
          id: 'trap',
          title: 'Warmte die blijft hangen',
          teach: [
            'Zonlicht gaat grotendeels door de lucht heen en verwarmt de grond. De warme grond straalt die warmte weer uit, als onzichtbare warmtestraling.\n\nEen paar gassen in de lucht vangen die op en sturen een deel terug. Dat heet het broeikaseffect.\n\nDat effect is er ook zonder mensen, en we hebben het nodig. Anders zou het aan de grond gemiddeld ongeveer 18 graden vriezen, in plaats van ongeveer 15 graden boven nul.',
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
            'Warmte ontsnapt pas echt naar de ruimte vanaf een hoogte waar weinig broeikasgas meer boven zit.\n\nKomt er CO2 bij, dan schuift die hoogte omhoog. Daar is het kouder, en een koude laag straalt minder warmte weg. Er komt evenveel zon binnen, maar er gaat minder uit. De aarde warmt op tot er weer evenveel uit gaat als erin komt.\n\nIn 2025 zat er ongeveer anderhalf keer zoveel CO2 in de lucht als rond 1750.',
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
            'CO2 komt vooral vrij bij het verbranden van kolen, olie en gas, en bij het kappen van bos.\n\nTel je alle broeikasgassen mee, dan was in 2019 de verdeling volgens het klimaatpanel van de VN ongeveer: energiesector 34 procent, industrie 24, landbouw en bos 22, vervoer 15 en gebouwen 6. De energiesector maakt vooral stroom en warmte, en wint en verwerkt ook brandstof.',
            'Let op hoe er geteld is. Bij die 6 procent voor gebouwen tellen alleen brandstoffen die je in het gebouw zelf verbrandt, zoals gas voor de cv.\n\nReken je de stroom en warmte die gebouwen kopen bij de gebouwen, dan is het 16 procent. De uitstoot is dezelfde, alleen op een andere regel gezet.',
          ],
          why: [
            'Energie zit onder bijna alles wat we doen, en die komt nog grotendeels uit verbranding.',
            'Een centrale stoot uit, maar de klant gebruikt de stroom. Je kunt de uitstoot bij beide boeken.',
          ],
          simpler: [
            'Zie het als een taart van alle uitstoot. Het grootste stuk is van de energiesector, het kleinste van de gebouwen zelf.',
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
            'Van de CO2 die mensen uitstoten, blijft ongeveer de helft in de lucht. De rest nemen zee en land op: tussen 2015 en 2024 ongeveer 29 en 21 procent.\n\nDenk aan een bad. De kraan is de uitstoot, het putje is wat zee en planten opnemen. Zolang de kraan harder loopt dan het putje, stijgt het water. Ook als de kraan niet verder opengaat. Pas als er evenveel uit gaat als erin komt, blijft het gelijk.',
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
          q: 'Er komt CO2 bij in de lucht, terwijl de zon even sterk blijft schijnen. Toch wordt de aarde warmer. Wat verandert er?',
          hint: 'Vergelijk wat er per dag binnenkomt met wat er per dag weggaat.',
          options: [
            'Er komt meer zonlicht bij de grond aan dan eerst',
            'De CO2 geeft zelf warmte af die er eerst niet was',
            'De warmte van de grond kan de lucht niet meer uit',
            'Er gaat minder warmte naar de ruimte dan er binnenkomt',
          ],
          answer: 'Er gaat minder warmte naar de ruimte dan er binnenkomt',
          lintOk: 'offtopic: aannemelijke vergissingen',
          why: 'Met meer CO2 ontsnapt de warmte vanaf een hogere, koudere laag, en die straalt minder weg. Er gaat nog wel warmte uit, maar minder dan erin komt. De aarde warmt op tot die twee weer gelijk zijn.',
        },
        {
          q: 'Je klant vraagt welke sector wereldwijd de meeste broeikasgassen uitstoot. Hij wil het geteld zien op de plek waar ze de lucht in gaan. Wat noem je?',
          hint: 'Van welke sector zijn de andere drie allemaal klant?',
          options: [
            'Het vervoer, vooral met auto’s, vliegtuigen en schepen',
            'De energiesector, vooral door stroom en warmte te maken',
            'De landbouw, vooral door vee, mest en gekapt bos',
            'De industrie, vooral door staal, cement en chemie',
          ],
          answer: 'De energiesector, vooral door stroom en warmte te maken',
          lintOk: 'offtopic: de andere sectoren',
          why: 'De energiesector was in 2019 goed voor ongeveer 34 procent. De industrie volgt met 24, landbouw en bos met 22 en vervoer met 15. Boek je de stroom bij wie die gebruikt, dan komt de industrie bovenaan.',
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
          q: 'In de ene tabel stoot de industrie wereldwijd 24 procent van alle broeikasgassen uit, in de andere 34. De tabellen gaan over hetzelfde jaar en kloppen allebei. Hoe kan dat?',
          hint: 'Wat gebruikt een fabriek dat ergens anders wordt gemaakt?',
          options: [
            'De tweede telt ook het vervoer van de producten mee',
            'De tweede telt vooral landen met veel fabrieken',
            'De eerste is geschat en de tweede echt gemeten',
            'De tweede telt de stroom die fabrieken kopen mee',
          ],
          answer: 'De tweede telt de stroom die fabrieken kopen mee',
          lintOk: 'offtopic: andere verklaringen',
          why: 'Een centrale maakt de stroom, een fabriek gebruikt die. De eerste tabel boekt de uitstoot bij de centrale, de tweede bij de fabriek. Het totaal blijft gelijk. Vraag dus altijd hoe er geteld is.',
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
          q: 'Je legt de CO2 in de lucht uit met een bad. De kraan is de uitstoot, het putje is wat zee en planten opnemen. Wat gebeurt er steeds met het water?',
          kind: 'match',
          hint: 'Vergelijk steeds hoeveel erin komt met hoeveel eruit gaat.',
          pairs: [
            ['De kraan gaat wat dichter, maar geeft nog meer dan er wegloopt', 'Het stijgt, maar minder snel'],
            ['De kraan geeft precies zoveel als er wegloopt', 'Het blijft op dezelfde hoogte'],
            ['De kraan geeft minder dan er wegloopt', 'Het zakt langzaam'],
          ],
          why: 'Het peil volgt het verschil tussen kraan en putje. Iets minder uitstoot remt dus de stijging, maar het peil blijft pas gelijk als er evenveel CO2 uit de lucht gaat als erin komt.',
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
      gist: 'IJs, zee en rivieren maakten de delta, ontwateren liet hem zakken, en tegen een hogere zee kun je beschermen, meebewegen of allebei.',
      title: 'Een land op slappe grond',
      pre: [
        {
          q: 'Raad eens: welk deel van het land van Nederland ligt onder NAP, ongeveer het gemiddelde zeeniveau?',
          hint: 'Denk ook aan Limburg, de Veluwe en de rest van het oosten.',
          options: ['Ongeveer een tiende', 'Ongeveer de helft', 'Ongeveer driekwart', 'Ongeveer een kwart'],
          answer: 'Ongeveer een kwart',
          lintOk: 'offtopic: vier schattingen',
          why: 'Volgens Rijkswaterstaat ligt 26 procent onder NAP. Het gebied dat kan overstromen is groter, ruim de helft van het land, doordat ook rivieren buiten hun oevers kunnen treden.',
        },
      ],
      parts: [
        {
          id: 'ice',
          title: 'IJs, zee en rivieren',
          teach: [
            'Zo’n 150.000 jaar geleden lag er een dikke ijskap over de noordelijke helft van Nederland. Het ijs duwde bevroren zand en grind voor zich uit en omhoog, soms meer dan 100 meter.\n\nDie bulten heten stuwwallen. De Utrechtse Heuvelrug en een deel van de Veluwe zijn zo ontstaan.',
            'Na de laatste ijstijd smolt er veel ijs en steeg de zee. Het grondwater steeg mee, dus het westen werd nat. De golven bouwden lange zandruggen langs de kust. Achter die ruggen groeide veen: een dikke, natte laag halfvergane planten.\n\nOp sommige plekken, zoals in Zeeland, brak de zee later weer in. Ze sloeg veen weg en legde er klei overheen. Rivieren brachten ook zand en klei.',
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
            'Een polder is land met een dijk eromheen waar pompen het waterpeil regelen. Om op veen te boeren, houden mensen dat peil laag. Droog veen klinkt in: het wordt dunner. Het verteert ook, omdat er lucht bij komt. Het land zakt en er komt CO2 vrij.\n\nDan staat het water weer te hoog en gaat het peil opnieuw omlaag. Zo zakt de bodem binnen de dijk, terwijl de zee erbuiten stijgt. Zand zakt nauwelijks.',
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
            'Hoogtes meten we vanaf NAP, ongeveer het gemiddelde zeeniveau. Maar de zee stijgt. Wereldwijd staat ze ongeveer 20 centimeter hoger dan rond 1900. Warmer water zet uit en landijs smelt.\n\nVoor onze kust noemt het KNMI voor 2100, vergeleken met rond het jaar 2000, 26 tot 73 centimeter bij lage uitstoot en 59 tot 124 bij hoge. Smelt het ijs op Antarctica onverwacht snel, dan is zelfs 2,5 meter mogelijk. De kans daarop is klein, de gevolgen zouden groot zijn.',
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
            'Aan zee doen de duinen het werk van een dijk. Stroming neemt steeds zand mee, dus Rijkswaterstaat brengt gemiddeld 10 miljoen kubieke meter per jaar terug: zandsuppletie.\n\nBij de Oosterschelde was een dichte dam gepland. Voor natuur en visserij werd het een stormvloedkering: schuiven die alleen bij heel hoog water dichtgaan (1986). De Maeslantkering (1997) sluit bij storm de vaarweg naar Rotterdam af met twee enorme deuren.',
          ],
          why: ['Een kering met bewegende schuiven vraagt veel onderhoud, maar houdt eb, vloed en zout water in stand.'],
          simpler: [
            'Een deur in plaats van een muur: normaal kun je erdoor, bij gevaar doe je hem dicht. Zo werkt een kering met schuiven.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'choose',
          title: 'Beschermen of meebewegen',
          teach: [
            'Twee richtingen hoor je het meest. Beschermen: hogere dijken, meer zand, grotere pompen. Meebewegen: hoger of drijvend bouwen, water meer ruimte geven, of op den duur verhuizen naar hoger land.\n\nBeschermen spaart de steden die er al staan, maar vraagt steeds meer ruimte, geld en onderhoud. Meebewegen beperkt de schade als er toch water komt, maar vraagt dat mensen en bedrijven anders gaan wonen en werken. Je kunt ze ook combineren.',
            'Hoe lang houdt de huidige aanpak het vol? Volgens onderzoek van de overheid (2026) in elk geval tot 3 meter stijging, als we blijven investeren. En in principe tot 5, als de zee niet te snel stijgt.\n\nZoet water knelt eerder. Zout dringt verder het land in, en dat spoel je weg met rivierwater. Bij een halve meter is daar in een droge zomer twee keer zoveel van nodig als nu.',
          ],
          why: [
            'Onderzoek kan laten zien wat elke richting kost en oplevert. Welke je kiest, hangt af van wat mensen het zwaarst vinden wegen.',
            'Een dijk houdt de golven tegen, maar zout water sijpelt eronderdoor en komt via riviermondingen binnen.',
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
          q: 'Je klant zoekt een terrein voor zware machines. De grond mag er de komende jaren zo min mogelijk zakken. Welke plek stel je als eerste voor?',
          hint: 'Vraag je per plek af wat er onder het gras ligt en wie of wat dat daar neerlegde.',
          options: [
            'Een polder waar het veen al eeuwenlang droog ligt',
            'De heuvels bij Utrecht, ooit opgeduwd door landijs',
            'Een oud moeras, beschut achter de rij hoge duinen',
            'Een weiland aan de rivier, met klei boven op veen',
          ],
          answer: 'De heuvels bij Utrecht, ooit opgeduwd door landijs',
          lintOk: 'offtopic: vier soorten ondergrond',
          why: 'Het ijs duwde zand en grind omhoog, en dat zakt nauwelijks. Op de andere drie plekken ligt veen. Dat blijft inklinken en verteren zolang het droog staat, ook na eeuwen, en ook onder een laag klei.',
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
          q: 'Een klant bouwt aan de kust iets dat tot 2100 mee moet. Hij rekent met 26 centimeter zeestijging. Het KNMI noemt 26 tot 73 bij lage uitstoot, 59 tot 124 bij hoge. Wat is het beste advies?',
          kind: 'best',
          hint: 'Wat kost het hem als de zee hoger komt dan zijn aanname?',
          options: [
            'Reken met 75 centimeter, het midden van de hele marge',
            'Houd 26 aan, want minder wordt het vrijwel zeker niet',
            'Kijk ook wat er misgaat als het 124 centimeter wordt',
            'Wacht met bouwen tot duidelijk is welk getal het wordt',
          ],
          answer: 'Kijk ook wat er misgaat als het 124 centimeter wordt',
          close: 'Reken met 75 centimeter, het midden van de hele marge',
          lintOk: 'offtopic: aannemelijke adviezen',
          why: 'Niemand weet welk getal het wordt. Door ook de bovenkant door te rekenen, ziet hij of zijn plan dan nog werkt en wat aanpassen kost. Het midden is goed voor een eerste schatting, maar laat dat risico niet zien.',
        },
        {
          q: 'Voor de Oosterschelde, een zeearm in Zeeland, was eerst een dichte dam gepland. Het werd een kering met schuiven die bijna altijd openstaan. Wat leverde dat op, en wat vroeg het?',
          hint: 'Wat stroomt er door een open schuif, en wat moet er bij storm gebeuren?',
          options: [
            'Eb en vloed bleven; de schuiven vragen veel onderhoud',
            'Het water werd zoet; vissers moesten elders heen',
            'Meer veiligheid dan een dam; de natuur ging achteruit',
            'Zeeschepen kunnen naar Rotterdam; de kust is zwakker',
          ],
          answer: 'Eb en vloed bleven; de schuiven vragen veel onderhoud',
          lintOk: 'offtopic: andere afwegingen',
          why: 'Door de open schuiven bleven eb, vloed, zout water en visserij bestaan. Daar staat iets tegenover: tientallen schuiven moeten bij storm echt dichtgaan en vragen steeds onderhoud. Een dichte dam heeft dat niet, maar had het water afgesloten van de zee.',
        },
        {
          q: 'Een gemeente wil huizen bouwen in een lage polder. Eén groep wil de dijk versterken. Een andere groep wil hoger bouwen, dan is er minder schade als er water komt. Welke samenvatting doet beide groepen recht?',
          hint: 'Noem je bij elke groep het sterkste punt?',
          options: [
            'Hoger bouwen beperkt de schade echt, een dijk stelt die maar uit',
            'De dijk beschermt de polder, hoger bouwen maar een paar huizen',
            'Beide groepen willen veilig wonen, dus het verschil is maar klein',
            'De dijk helpt wie er al woont, een hoge vloer als de dijk breekt',
          ],
          answer: 'De dijk helpt wie er al woont, een hoge vloer als de dijk breekt',
          lintOk: 'offtopic: scheve samenvattingen',
          why: 'Zo staat bij elke groep het sterkste punt: een dijk beschermt ook alle bestaande huizen, en een hoge vloer helpt juist als er toch water komt. Twee andere zinnen maken één kant klein. En wie zegt dat ze hetzelfde willen, laat weg waarover ze verschillen. Welke kant zwaarder weegt, is een keuze.',
        },
        {
          q: 'Een tuinder in het westen geeft zijn planten water uit de sloot. Stel dat de zee een halve meter stijgt en dat de dijken sterk genoeg zijn. Waar kan hij zich het beste als eerste op voorbereiden?',
          kind: 'best',
          hint: 'Wat komt er wel langs een sterke dijk, en wat raakt zijn planten?',
          options: [
            'Hogere lasten, omdat er meer water weggepompt wordt',
            'Droge zomers waarin het slootwater te zout wordt',
            'Een bodem die door het zoute water sneller zakt',
            'Keringen die dichtgaan, zodat zijn vracht te laat komt',
          ],
          answer: 'Droge zomers waarin het slootwater te zout wordt',
          close: 'Hogere lasten, omdat er meer water weggepompt wordt',
          lintOk: 'offtopic: aannemelijke gevolgen',
          why: 'Zout water komt onder de dijk door en via de riviermonden. In een droge zomer is dan twee keer zoveel rivierwater nodig om het weg te spoelen, en dat is er niet altijd. Hogere lasten komen er ook, maar daar gaan zijn planten niet dood van.',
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
          q: 'In het westen van Nederland zakt op veel plekken het veen. Hoe is dat zo gekomen? Zet de stappen van vroeger naar later.',
          kind: 'order',
          hint: 'Begin na de laatste ijstijd. Wat moest er eerst zijn voor het volgende?',
          items: [
            'IJs smelt en de zee gaat stijgen',
            'Het grondwater stijgt mee en het land wordt nat',
            'Planten hopen zich in het water op tot dik veen',
            'Mensen graven sloten en maken het veen droog',
            'Er komt lucht bij het veen en het verteert',
          ],
          why: 'Zonder hoge zee geen nat land, en zonder nat land geen veen. Het veen bleef bewaard zolang het onder water stond. Pas toen mensen het droog maakten, kon er lucht bij en begon het te verdwijnen.',
        },
        {
          q: 'Een polder op veen ligt lager dan de rivier ernaast. Met de jaren wordt het verschil tussen het water buiten en het land binnen de dijk groter. Waardoor kan dat komen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Wat laat het water buiten stijgen, en wat laat het land binnen zakken?',
          options: [
            'Boeren laten het water in de sloten lager zetten',
            'De rivier legt zand en klei neer in de polder',
            'De zee stijgt en houdt het rivierwater langer tegen',
            'Zout water sijpelt onder de dijk door naar binnen',
            'Droog veen klinkt in en verteert door de lucht',
          ],
          answers: [
            'Boeren laten het water in de sloten lager zetten',
            'De zee stijgt en houdt het rivierwater langer tegen',
            'Droog veen klinkt in en verteert door de lucht',
          ],
          lintOk: 'offtopic: aannemelijke oorzaken',
          why: 'Lager slootwater maakt het veen droog, en dan zakt het land. Door een hogere zee stijgt het water buiten. Zout water onder de dijk is een ander probleem: het maakt het land niet lager. En zand en klei van de rivier zouden de polder juist hoger maken, maar de dijk houdt ze buiten.',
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
            'Het IPCC is het klimaatpanel van de VN, met bijna 200 landen. Om de vijf tot zes jaar maakt het een reeks grote rapporten.\n\nWetenschappers schrijven ze. Daarna keuren vertegenwoordigers van de regeringen de korte samenvatting regel voor regel goed. De hoofdauteurs zitten erbij en bewaken dat die klopt met het rapport. Over het rapport zelf mogen regeringen onderweg opmerkingen maken, maar ze schrijven het niet.',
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
            'De rapporten gebruiken vaste woorden voor zekerheid. ‘Waarschijnlijk’ betekent een kans van minstens 66 procent. ‘Zeer waarschijnlijk’ betekent minstens 90 procent.\n\nEen voorbeeld: verdubbelt de CO2 in de lucht, dan wordt het op den duur waarschijnlijk 2,5 tot 4 graden warmer, met 3 als beste schatting. Zo’n marge heet ook een bandbreedte. Er blijft dus een kleinere kans over dat het minder of meer wordt.',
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
            'Niemand weet hoeveel de wereld nog gaat uitstoten. Daarom rekent het KNMI met scenario’s: als de uitstoot zo loopt, dan dit.\n\nBij lage uitstoot is de wereld in 2100 ongeveer 1,7 graad warmer dan eind 19e eeuw, bij hoge 4,9. Een kans noemt het KNMI er niet bij. Het schrijft wel dat het hoge pad minder waarschijnlijk is geworden, omdat landen al maatregelen nemen. De werkelijkheid komt waarschijnlijk ergens tussen de twee uit.',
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
            'Vraag bij elk klimaatcijfer: welk gebied, welke periode, vergeleken met wanneer en bij welk scenario?\n\nDe aarde was in 2025 ongeveer 1,4 graad warmer dan eind 19e eeuw. Nederland is sinds 1901 al ongeveer 2 graden warmer geworden. Land warmt sneller op dan zee.\n\nEén jaar zegt weinig: 2024 was met ongeveer 1,55 graad het warmst gemeten jaar, en 2025 lag daar weer onder. Kijk dus naar de lijn over tientallen jaren.',
          ],
          why: ['Het wereldgemiddelde telt de oceanen mee. Die beslaan ruim twee derde van de aarde en warmen trager op dan land.'],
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
            'Luister waar iemand precies aan twijfelt: aan de meting, de oorzaak, de verwachting of de keuze die eruit volgt? Elk vraagt een ander gesprek. Wie boos is over een maatregel, twijfelt niet per se aan de metingen.\n\nIn twijfel zit vaak iets wat klopt: het klimaat veranderde vroeger ook. Tegelijk is dit volgens het IPCC de snelste opwarming in zeker 2000 jaar. Wat vaststaat over de oorzaak, staat in de les ‘Klimaat en extreem weer’.',
          ],
          why: ['Zo voorkom je dat je een vraag beantwoordt die de ander helemaal niet stelde.'],
          simpler: [
            'Net als bij weerstand op de werkvloer: eerst vragen wat er dwarszit, dan pas uitleggen. Anders praat je langs elkaar heen.',
          ],
          ask: ['r5', 'c2'],
        },
      ],
      said: 'Wat je hoort: “Ze voorspellen al jaren van alles, en elk rapport zegt weer wat anders.”',
      recall: [
        {
          q: 'Je klant leest dat regeringen de samenvatting van het IPCC, het klimaatpanel van de VN, moeten goedkeuren. Hij zegt: “Dan bepaalt de politiek de uitkomst.” Wat is het eerlijkste antwoord?',
          hint: 'Waarover gaat de goedkeuring, en waarover niet?',
          options: [
            'Ze kiezen de onderzoeken uit, wetenschappers schrijven het rapport',
            'Ze stemmen over de cijfers, wetenschappers schrijven de tekst',
            'Ze keuren de samenvatting goed, wetenschappers schrijven het rapport',
            'Ze lezen de tekst pas als die af is, zonder invloed',
          ],
          answer: 'Ze keuren de samenvatting goed, wetenschappers schrijven het rapport',
          lintOk: 'offtopic: andere werkwijzen',
          why: 'Je klant heeft een punt: regeringen gaan regel voor regel door de korte samenvatting. Maar wetenschappers schrijven het rapport eronder, en de hoofdauteurs bewaken dat de samenvatting daarbij past. Wie twijfelt, kan het hele rapport ernaast leggen.',
        },
        {
          q: 'Een klimaatrapport zegt: “Bij twee keer zoveel CO2 wordt het waarschijnlijk 2,5 tot 4 graden warmer.” In deze rapporten staat ‘waarschijnlijk’ voor een kans van minstens 66 procent. Je manager zegt: “Dus meer dan 4 kan niet.” Wat antwoord je?',
          hint: 'Wat gebeurt er met de rest van de 100 procent?',
          options: [
            'Het kan wel, er blijft een kleinere kans buiten die marge over',
            'Klopt, want de marge loopt van het laagste tot het hoogste getal',
            'Het kan wel, want zo’n marge is maar een ruwe gok',
            'Klopt, want 66 procent is ruim genoeg om zeker te zijn',
          ],
          answer: 'Het kan wel, er blijft een kleinere kans buiten die marge over',
          lintOk: 'offtopic: aannemelijke lezingen',
          why: 'Minstens 66 procent kans op 2,5 tot 4 graden laat ruimte voor minder of meer. De marge is dus geen muur, en ook geen gok: er zit veel onderzoek achter. Wie een groot risico wil afdekken, kijkt ook net buiten de marge.',
        },
        {
          q: 'Op de dia van je directeur staat: “KNMI voorspelt 4,9 graden opwarming in 2100.” Het KNMI rekende twee paden door: 1,7 graad bij lage uitstoot, 4,9 bij hoge. Wat kan er het beste op de dia?',
          kind: 'best',
          hint: 'Welke zin zegt waar het getal van afhangt, zonder iets weg te laten?',
          options: [
            '“Ongeveer 3,3 graden, het midden van de twee paden”',
            '“4,9 graden, als de uitstoot nog lang blijft stijgen”',
            '“Hooguit 4,9 graden, want hoger rekent het KNMI niet”',
            '“Tussen 1,7 en 4,9 graden, afhankelijk van de uitstoot”',
          ],
          answer: '“Tussen 1,7 en 4,9 graden, afhankelijk van de uitstoot”',
          close: '“4,9 graden, als de uitstoot nog lang blijft stijgen”',
          lintOk: 'offtopic: aannemelijke dia-teksten',
          why: 'Zo ziet de zaal beide randen en waar het verschil vandaan komt. Alleen 4,9 met de voorwaarde erbij klopt ook, en past als de dia over het zwaarste geval gaat. Een bovengrens is 4,9 niet: het is de uitkomst van één pad. En het midden heeft niemand als verwachting berekend.',
        },
        {
          q: 'De aarde was in 2025 ongeveer 1,4 graad warmer dan eind 19e eeuw. Nederland is sinds 1901 al ongeveer 2 graden warmer. Een collega vindt dat raar. Wat is de belangrijkste verklaring?',
          hint: 'Waaruit bestaat het grootste deel van het aardoppervlak?',
          options: [
            'Nederland stoot per inwoner veel uit en warmt dus sneller op',
            'In 1901 werd slechter gemeten, dus het verschil is schijn',
            'Het wereldcijfer telt de zeeën mee, en die warmen trager op',
            'Nederland heeft veel steden, en in steden is het warmer',
          ],
          answer: 'Het wereldcijfer telt de zeeën mee, en die warmen trager op',
          lintOk: 'offtopic: aannemelijke vergissingen',
          why: 'Ruim twee derde van de aarde is zee, en zee warmt trager op dan land. Een land ligt daarom vaak boven het wereldcijfer. Uitstoot verspreidt zich over de hele wereld: waar die vandaan komt, maakt voor de warmte daar weinig uit.',
        },
        {
          q: 'Aan de lunch zegt iemand: “De wetenschap zegt dat we kerncentrales moeten bouwen.” Wat is het eerlijkste antwoord, of je nu voor of tegen bent?',
          hint: 'Waar houdt het rekenen op en begint het kiezen?',
          options: [
            '“Klopt, want ze stoten bij het draaien bijna geen CO2 uit.”',
            '“Onderzoek toont de kosten en gevolgen, de keuze blijft aan ons.”',
            '“Dat weten we pas als er meer onderzoek naar is gedaan.”',
            '“Nee, want volgens onderzoek kan het ook met zon en wind.”',
          ],
          answer: '“Onderzoek toont de kosten en gevolgen, de keuze blijft aan ons.”',
          lintOk: 'offtopic: aannemelijke reacties',
          why: 'Onderzoek kan elke weg doorrekenen: kosten, tijd, uitstoot, risico. Meer onderzoek maakt dat scherper, maar hoe zwaar je elk punt laat wegen, blijft een keuze. Van een feit over kernstroom of zon naar “dus moet het” of “dus hoeft het niet” zit altijd die stap.',
        },
        {
          q: 'Een klant zegt: “Ik heb niks met dat klimaatverhaal.” Je vraagt door. Hij gelooft de metingen wel, maar vindt het oneerlijk dat zijn bedrijf voor een nieuwe regel moet betalen. Wat is het beste vervolg?',
          kind: 'best',
          hint: 'Waar gaat zijn bezwaar over, en waarover niet?',
          options: [
            '“Het warmt echt op, dat laten alle meetreeksen zien.”',
            '“Wat zou jij een eerlijke verdeling van de kosten vinden?”',
            '“Zullen we nagaan wat die regel jullie precies kost?”',
            '“Later ingrijpen is duurder, dus die regel is nodig.”',
          ],
          answer: '“Wat zou jij een eerlijke verdeling van de kosten vinden?”',
          close: '“Zullen we nagaan wat die regel jullie precies kost?”',
          lintOk: 'offtopic: aannemelijke vervolgen',
          why: 'Zijn bezwaar gaat over een keuze: wie betaalt wat. Daar vraag je dus naar, zonder partij te kiezen. De kosten samen nagaan is ook goed, en past als hij het bedrag zelf niet kent. De metingen bewijzen helpt niet: die gelooft hij al.',
        },
      ],
      practice: [
        {
          q: 'Een directeur wil in zijn toespraak over het klimaat alleen zinnen houden die je met metingen kunt nakijken. Welke mogen blijven? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kun je vandaag ergens aflezen of de zin klopt?',
          options: [
            '“Er zit nu meer CO2 in de lucht dan rond 1750.”',
            '“In 2100 staat de zee bij ons een meter hoger.”',
            '“2024 was wereldwijd warmer dan 2025.”',
            '“De nieuwe klimaatregels zijn te streng voor bedrijven.”',
            '“De industrie moet haar uitstoot sneller verlagen.”',
          ],
          answers: [
            '“Er zit nu meer CO2 in de lucht dan rond 1750.”',
            '“2024 was wereldwijd warmer dan 2025.”',
          ],
          lintOk: 'offtopic: drie soorten uitspraken',
          why: 'CO2 en temperatuur van voorbije jaren zijn gemeten. De zee van 2100 is een verwachting: daar hoort een marge bij. “Te streng” en “moet” laten zien wat iemand vindt, de ene of de andere kant op. Die zinnen mogen best in een toespraak, maar dan als zijn eigen standpunt.',
        },
        {
          q: 'Het ene rapport noemt 50 centimeter zeestijging voor onze kust, het andere 100. Beide rapporten zijn goed gemaakt. Waardoor kan het verschil komen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Welke verschillen veranderen het getal zelf, en welke alleen de gevolgen?',
          options: [
            'Het eerste telt de dijken mee, het tweede niet',
            'Het eerste gaat over 2080, het tweede over 2120',
            'Het eerste rekent met minder uitstoot dan het tweede',
            'Het eerste is van wetenschappers, het tweede van een regering',
            'Het eerste geeft het midden van de marge, het tweede de bovenkant',
          ],
          answers: [
            'Het eerste gaat over 2080, het tweede over 2120',
            'Het eerste rekent met minder uitstoot dan het tweede',
            'Het eerste geeft het midden van de marge, het tweede de bovenkant',
          ],
          lintOk: 'offtopic: andere verschillen',
          why: 'Jaar, uitstoot en plek in de marge bepalen het getal. Dijken veranderen niet hoe hoog de zee komt, alleen wat je ervan merkt. Zet dus eerst die drie naast elkaar voordat je zegt dat rapporten elkaar tegenspreken.',
        },
        {
          q: 'Vier collega’s hebben elk een andere twijfel over het klimaat. Waarover gaat elke twijfel?',
          kind: 'match',
          hint: 'Zet achter elke zin: “… en wat zou hem dan overtuigen?”',
          pairs: [
            ['“Die thermometers staan toch allemaal in de stad.”', 'Of het goed gemeten is'],
            ['“Het wordt warmer, maar dat komt door de zon.”', 'Waardoor het komt'],
            ['“Over 75 jaar? Dat kan toch niemand berekenen.”', 'Wat er nog komt'],
            ['“Best, maar waarom moet een klein bedrijf dat betalen?”', 'Wat we eraan moeten doen'],
          ],
          why: 'Een vraag over thermometers beantwoord je met hoe er gemeten is, een vraag over 2100 met scenario’s en marges. Over wie betaalt, bestaat geen meting: daar praat je over wat eerlijk is.',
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
