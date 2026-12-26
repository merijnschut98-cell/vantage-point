// pm.lead (Nederlands): mensen leiden, 4 onderwerpen × 4 niveaus: invloed zonder macht, feedback en moeilijke gesprekken, luisteren en coachen (MORE PIES, Toyota Kata), en teams en jezelf leiden.
export default {
  lessons: [
    {
      id: 'pm.lead.power',
      gist: 'Je invloed komt vooral uit deskundigheid en referentiemacht, want positiemacht hoort bij een rol die je niet hebt.',
      title: 'Waar je invloed vandaan komt',
      pre: [
        {
          q: 'Je bent de jongste consultant in een klantteam en hebt over niemand formeel iets te zeggen. Welke bron van invloed kun je het snelst opbouwen?',
          options: [
            'Positiemacht, door de sponsor te vragen je een formele rol te geven',
            'Deskundigheidsmacht, door de data en de vloer beter te kennen dan wie ook',
            'Beloningsmacht, door mensen een vermelding in het eindrapport te beloven',
            'Dwangmacht, door mensen die acties missen bij hun baas te melden',
          ],
          answer: 'Deskundigheidsmacht, door de data en de vloer beter te kennen dan wie ook',
          why: 'Deskundigheidsmacht groeit met je eigen werk. Positie-, belonings- en dwangmacht hangen aan een rol die je niet hebt.',
        },
      ],
      parts: [
        {
          id: 'sources',
          title: 'Vijf machtsbronnen',
          model: { id: 'pm.lead.power.sources', after: 0 },
          teach: [
            'Macht is, gewoon gezegd, het vermogen om anderen iets te laten doen. De psychologen John French en Bertram Raven (1959) beschreven vijf machtsbronnen (sources of power); Raven voegde er later een zesde aan toe.\n\nPositiemacht (position power) hoort bij een rol: legitieme macht (het recht om te besluiten), beloningsmacht (bonussen, lof, fijne diensten) en dwangmacht (sancties). Persoonlijke macht komt uit jezelf: deskundigheidsmacht (expert power: wat je weet) en referentiemacht (referent power: mensen respecteren je en willen met je werken). De zesde is informatiemacht: feiten hebben die anderen nodig hebben.',
          ],
          why: [
            'Mensen doen wat je vraagt als dat ze iets oplevert of kost, of als ze je vertrouwen. Een rol geeft je middelen om te belonen, te straffen en te besluiten. Vertrouwen komt uit wat je weet en doet.',
          ],
          simpler: [
            'Denk aan een kapitein en een loods op een schip. De kapitein mag bevelen geven vanwege de rang. De loods heeft geen rang, maar kent de vaargeul zo goed dat de kapitein luistert.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'junior',
          title: 'Als junior mis je positiemacht',
          teach: [
            'Als junior consultant heb je bijna geen positiemacht. Een stakeholder, iedereen die je project kan helpen of blokkeren of er de gevolgen van merkt, rapporteert niet aan jou. Zelfs de sponsor, de senior manager die het project liet starten en erachter staat, leent je maar een beetje van zijn positiemacht, en die slijt elke keer dat je hem gebruikt.\n\nJe invloed komt dus uit deskundigheid, referentie en informatie. Het goede nieuws: die drie groeien met je eigen werk, week na week.',
          ],
          why: [
            'Positiemacht is geleend van de organisatie: ze hoort bij de rol en niet bij jou. Gebruik je de macht van je sponsor, dan teer je op het krediet van je sponsor, en bij elk verzoek is er minder over.',
          ],
          simpler: [
            'Denk aan een huurder die steeds de auto van de huisbaas leent. Telkens is de tank wat leger en de huisbaas wat minder blij. Een eigen auto bouw je zo niet op.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'personal',
          title: 'Kunde en referentie',
          teach: [
            'Deskundigheidsmacht is zichtbare kunde: je cijfers kloppen, je kent de lijn, je kunt een methode eenvoudig uitleggen. Referentiemacht is iemand zijn met wie mensen willen werken: je houdt je woord, deelt de eer en staat op de vloer, niet alleen in de vergaderruimte.\n\nGary Yukl vat het onderzoek samen in Leadership in Organizations: persoonlijke macht gaat vaker samen met commitment, en positiemacht, hard ingezet, met schoorvoetende meegaandheid of weerstand. Een neiging, geen wet.',
          ],
          why: [
            'Mensen luisteren naar wie bewezen goed werk levert, en werken graag met wie woord houdt. Dat vertrouwen komt uit gedrag dat ze zelf hebben gezien, en niet uit een titel.',
          ],
          simpler: [
            'Denk aan de bakker in de buurt. Het brood is goed en de ovens draaien als het bordje dat zegt. Daarom komen mensen terug en vragen ze de bakker om advies, ook al is die nergens baas over.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'commit',
          title: 'Meegaandheid of commitment',
          teach: [
            'Meegaandheid (compliance) is doen wat gevraagd is, met zo min mogelijk moeite, omdat het moet. Commitment is het doen omdat je het ermee eens bent, zodat mensen ook de problemen oplossen die jij niet zag aankomen. Positiemacht koopt meegaandheid; verbeterwerk heeft commitment nodig, want de operators houden de verandering levend als jij weg bent.\n\nAls teamcaptain geldt hetzelfde. De titel geeft je een beetje legitieme macht, maar je team volgt je om wat je weet en hoe je met ze omgaat.',
          ],
          why: [
            'Wie iets moet, doet het minimum, want het plan is niet het zijne. Wie het ermee eens is, voelt het als eigen werk en lost ook op wat niemand vroeg. Daarom blijft een verbetering alleen met commitment staan.',
          ],
          simpler: [
            'Denk aan een student die de gedeelde keuken schoonmaakt omdat het schema het zegt, en een student die dat doet omdat die zelf een nette keuken wil. De onwillige student stopt waar het schema stopt; de enthousiaste veegt ook de planken waar niemand om vroeg.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Valkuilen en een voorbeeld',
          teach: [
            'Typische valkuilen: te vaak macht lenen (“de directeur wil dit”), waardoor je een boodschapper wordt; en deskundigheid bluffen, wat je deskundigheidsmacht kost op de dag dat het uitkomt.\n\nZo hoor je dat je macht groeit: mensen komen met vragen naar je toe waar je niet om vroeg. Vaste uren van mensen die aan een ander rapporteren krijgt wie een klein verzoek doet en iets terugbiedt. Een scherpe vraag voor elke week: welke machtsbron heb ik opgebouwd, en welke heb ik uitgegeven?',
          ],
          why: [
            'Inzet van de sponsor verbruikt gezag dat niet van jou is, en mensen leren op de sponsor te wachten. Bluf je, dan raak je bij ontdekking de kennis kwijt waar je invloed op rust.',
          ],
          simpler: [
            'Denk aan een tiener die elke vraag beantwoordt met: ‘mijn vader vindt dat…’. Al snel luisteren mensen naar de vader en niet naar de tiener. En wie bluft over een antwoord, wordt daarna niet meer geloofd.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een maker van metalen onderdelen heeft je project nodig dat het planningsteam vier weken lang met de hand omsteltijden bijhoudt: hoe lang een machine stilstaat terwijl hij naar een ander product omschakelt. De teamleider planning, Erik, zegt: “Daar hebben we geen tijd voor.” Je hebt niks over hem te zeggen.\n\nWelke macht kun je gebruiken? Positiemacht valt af: je zou de sponsor kunnen vragen het op te dragen, maar dan krijg je meegaandheid en slordige data. Informatiemacht: je hebt de stilstandcijfers van vorige maand, waar Erik al om vraagt. Deskundigheidsmacht: je kunt laten zien dat drie omstellingen de helft van de stilstand veroorzaken.\n\nWat je doet bij Erik, de teamleider planning: je brengt hem de stilstandcijfers, laat hem de drie omstellingen zien die de helft van de stilstand veroorzaken, en vraagt: “Als we vier weken alleen deze drie bijhouden, is dat te doen?” Een kleiner verzoek, zijn eigen probleem, en data die hij waardeert.',
            split: 'Wat je doet bij Erik',
          },
          ask: [
            'r2',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Je kunt ze niet dwingen, dus geef ze een reden om het te willen.”',
      recall: [
        {
          q: 'Als teamleider krijg je op vier manieren dingen van mensen gedaan. Straks werk je als adviseur met dezelfde mensen, maar je bent hun baas niet meer. Welke manier houd je?',
          options: [
            'Wie goed werkt, krijgt van jou de fijne diensten',
            'Jij bepaalt wie van je mensen welke klus krijgt',
            'Wie afspraken niet nakomt, krijgt van jou een waarschuwing',
            'Mensen helpen je graag, omdat jij hen ook altijd hielp',
          ],
          answer: 'Mensen helpen je graag, omdat jij hen ook altijd hielp',
          why: 'Diensten verdelen, klussen toewijzen en waarschuwen hoort bij de functie: dat doet straks je opvolger. Wat mensen voor je doen omdat ze je waarderen, heb je zelf verdiend. Dat heet referentiemacht, en je kunt eraan bouwen zonder dat je de baas bent.',
        },
        {
          q: 'Je vraagt een ploegleider om een nieuwe lijst in te vullen. Hij vult hem in, en meer niet. Dat er elke dag een kolom ontbreekt, merkt hij wel, maar hij zegt het niet. Wat zegt dat over zijn steun?',
          options: [
            'Hij staat er echt achter, want hij doet wat jullie hebben afgesproken',
            'Hij doet wat moet, maar het project is niet van hem geworden',
            'Hij is tegen het project en probeert het op deze manier te stoppen',
            'Hij doet het voor jou, omdat hij jou als persoon hoog heeft zitten',
          ],
          answer: 'Hij doet wat moet, maar het project is niet van hem geworden',
          why: 'Wie ergens achter staat, wil dat het lukt en had je over die kolom verteld. Hij werkt je niet tegen, want de lijst is ingevuld. Dit heet meegaandheid. Vraag hem wat hij zelf aan de lijst zou willen hebben.',
        },
        {
          q: 'Bij elk verzoek zeg je tegen de ploegleiders: “De directeur wil dit.” In het begin werkt dat goed. Waarom kun je het toch beter niet te vaak doen?',
          options: [
            'Ze luisteren straks naar hem en niet meer naar jou',
            'Hij krijgt er te veel vragen door en haakt af',
            'Ze doen het te snel, en maken daardoor fouten',
            'Hij wil zijn naam niet bij zulke kleine zaken',
          ],
          answer: 'Ze luisteren straks naar hem en niet meer naar jou',
          why: 'Ze doen het voor de directeur, en jij wordt een doorgeefluik. Is hij er even niet, dan gebeurt er niets. Misschien vindt hij het zelf ook niet leuk, maar het grootste verlies is jouw eigen invloed. Leg liever uit wat het hun oplevert, en bewaar zijn naam voor als het echt nodig is.',
        },
        {
          q: 'Je bent teamcaptain. Wat geeft je de meest blijvende invloed op je team?',
          options: [
            'De titel, omdat die je legitieme macht over de anderen geeft',
            'Mensen die acties missen bij de manager kunnen melden',
            'Wat je weet en hoe je met mensen omgaat: persoonlijke macht',
            'Bepalen wie de leuke klussen krijgt, als beloning',
          ],
          answer: 'Wat je weet en hoe je met mensen omgaat: persoonlijke macht',
          why: 'Een captain is geen echte baas, dus de titel dwingt weinig af. Klussen verdelen of mensen melden werkt zolang je dat mag. Weet je veel en ga je goed met mensen om, dan luisteren ze ook nog als je geen captain meer bent.',
        },
        {
          kind: 'all',
          q: 'Je bent een jonge consultant in een team van de klant. Je sponsor is de directeur. Welke uitspraken over jouw invloed kloppen? Kies alle juiste antwoorden.',
          options: [
            'Door je functie mag je de mensen in het team opdrachten geven',
            'De mensen in het team hoeven niet te doen wat jij zegt',
            'Weten wat er speelt geeft je het recht om te besluiten',
            'Noem je steeds de directeur, dan helpt dat elke keer minder',
            'Als de directeur het team mailt, doet iedereen het graag',
          ],
          answers: [
            'De mensen in het team hoeven niet te doen wat jij zegt',
            'Noem je steeds de directeur, dan helpt dat elke keer minder',
          ],
          why: 'Je bent niet hun baas, dus je moet mensen meekrijgen. Dreigen met de directeur werkt misschien één keer; daarna gaan mensen je ontlopen. Na een mail van hem doen ze wat moet, maar niet omdat ze het zelf willen.',
        },
        {
          kind: 'match',
          q: 'Ook zonder hoge functie kun je invloed opbouwen: met wat je kunt, met wie je bent en met wat je weet. Koppel elk gedrag aan de soort macht die ervan groeit.',
          pairs: [
            [
              'Je legt een methode zo uit dat iedereen hem snapt',
              'Deskundigheidsmacht: mensen zien dat je je vak kent',
            ],
            [
              'Je houdt je woord, ook bij kleine toezeggingen',
              'Referentiemacht: mensen vertrouwen je als persoon',
            ],
            [
              'Je weet als eerste wat de klant volgende maand wil bestellen',
              'Informatiemacht: jij hebt nieuws dat anderen nodig hebben',
            ],
          ],
          why: 'Kun je iets goed uitleggen, dan komen mensen met vakvragen naar je toe. Doe je wat je belooft, dan willen ze met je werken. En weet jij eerder dan de planner wat de klant wil, dan heeft hij jou nodig.',
        },
      ],
      practice: [
        {
          q: 'Een ploegleider die niet aan jou rapporteert vindt je meting overbodig. Wat is de beste manier om zijn commitment te krijgen?',
          options: [
            'Zijn eigen storingen in je meting laten zien en hem vragen mee te kijken',
            'De sponsor vragen of die hem wil uitleggen waarom de meting nodig is',
            'Hem de planning van de meting sturen, zodat hij weet wat er komt',
            'Beloven dat de meting kort duurt en zijn ploeg geen tijd kost',
          ],
          answer: 'Zijn eigen storingen in je meting laten zien en hem vragen mee te kijken',
          why: 'Ziet hij zijn eigen storingen in je cijfers, dan helpt de meting hem ook. Wie zelf meekijkt, wil weten wat eruit komt. Vraagt de sponsor het, dan doet hij wat moet en stopt hij zodra niemand meer kijkt. En een korte meting vindt hij nog steeds overbodig.',
        },
      ],
      situation: {
        scene: 'Je zit bij een zuivelfabriek. De kwaliteitsmanager wil de klachtendata die je project nodig heeft niet delen: “Dat is vertrouwelijk, en eerlijk gezegd: wat ga je ermee doen?” Je kunt het hem niet opdragen.',
        ask: 'Wat doe je?',
        model: 'Ik gebruik wat ik heb, niet wat ik niet heb. Eerst zou ik vragen waar hij zich zorgen over maakt: misbruik, de schuld voor zijn afdeling? Dan bied ik iets aan wat hij waardeert: “Ik kan de klachten koppelen aan de lijnstops, en dan zie je welke klachten uit het proces komen en niet uit jullie controles. Jij ziet de analyse als eerste, voor iedereen.” En ik zou om een kleiner stuk vragen: alleen het vorige kwartaal, geanonimiseerd.',
        rubric: [
          'Vraagt waar hij zich zorgen over maakt voordat hij het opnieuw vraagt',
          'Biedt informatie of deskundigheid terug die hij waardeert',
          'Doet een kleiner, veiliger verzoek in plaats van te escaleren',
        ],
        pushback: {
          lines: [
            '“Ik heb vaker consultants gehad. De data belandt op een slide die mijn afdeling de schuld geeft.”',
            '“Als de directeur wil dat jij het krijgt, laat hij het me dan zelf vragen.”',
          ],
          model: '“Snap ik, en dat is een terechte zorg. Daarom zie jij elke slide met jouw data als eerste, en kun je alles tegenhouden wat het verkeerd voorstelt. Ik zou het de directeur kunnen vragen, maar ik verdien het liever. Zullen we beginnen met het vorige kwartaal, geanonimiseerd?”',
          rubric: [
            'Erkent zijn slechte ervaring',
            'Biedt een concrete waarborg die hij zelf in handen heeft',
            'Houdt escaleren achter de hand en doet een kleiner verzoek',
          ],
        },
      },
      sayIt: 'Leg een nieuwe junior consultant in 60 seconden uit waar je invloed vandaan komt als je geen formeel gezag hebt.',
      terms: [
        {
          term: 'Positiemacht',
          def: 'Macht die bij een rol hoort: het recht om te besluiten, te belonen en te straffen (French en Raven).',
        },
        {
          term: 'Deskundigheidsmacht',
          def: 'Invloed door zichtbare kennis en kunde die anderen nodig hebben.',
        },
        {
          term: 'Referentiemacht',
          def: 'Invloed omdat mensen je respecteren en met je willen werken.',
        },
        {
          term: 'Meegaandheid',
          def: 'Doen wat gevraagd is met zo min mogelijk moeite, omdat het moet; het tegenovergestelde van commitment.',
        },
        {
          term: 'Stakeholder',
          def: 'Iedereen die je project kan helpen of blokkeren, of die er de gevolgen van merkt.',
        },
        {
          term: 'Sponsor',
          def: 'De senior manager die het project liet starten en erachter staat; je laatste redmiddel als je vastloopt.',
        },
      ],
    },
    {
      id: 'pm.lead.persuade',
      gist: 'Cialdini\'s principes zijn neigingen, geen knoppen; gebruik ze alleen als het waar is en de ander instemt als hij alles wist.',
      title: 'Overtuigen, eerlijk gebruikt',
      pre: [
        {
          q: 'Je wilt dat ploegleiders een nieuw bord gebruiken. Mensen doen eerder iets als anderen zoals zij het ook doen: dat heet sociaal bewijs. Welke zin maakt daar gebruik van?',
          options: [
            '“De plantmanager heeft dit bord vanaf maandag verplicht gesteld voor de hele fabriek.”',
            '“Ploeg B en C gebruiken het al een maand en dragen nu in de helft van de tijd over.”',
            '“We hebben maar drie borden voor de hele fabriek, dus schrijf je in voordat ze op zijn.”',
            '“Ik heb vorige maand je overdracht van de nachtploeg geregeld, dus doe me nu een plezier en gebruik dit bord.”',
          ],
          answer: '“Ploeg B en C gebruiken het al een maand en dragen nu in de helft van de tijd over.”',
          why: 'Ploeg B en C doen hetzelfde werk, dus wat bij hen lukt, kan hier ook lukken. De andere zinnen werken anders. Verplicht stellen is dwang, “maar drie borden” maakt het bord schaars, en de zin over de nachtploeg vraagt iets terug voor een gunst.',
        },
      ],
      parts: [
        {
          id: 'seven',
          title: 'Zeven principes',
          model: { id: 'pm.lead.persuade.seven', after: 0 },
          teach: [
            'Robert Cialdini beschreef in Influence (1984) zes principes die mensen ja laten zeggen: wederkerigheid (reciprocity), commitment en consistentie, sociaal bewijs (social proof), gezag (authority), sympathie (liking) en schaarste (scarcity). In Pre-Suasion (2016) voegde hij een zevende toe, eenheid (unity): het gevoel van “wij”, van bij dezelfde groep horen.\n\nWederkerigheid is de sterke neiging om terug te geven wat je krijgt. Commitment en consistentie: wie iets in het openbaar heeft gezegd, handelt er meestal naar. Vraag een toezegging dus in het teamoverleg, waar anderen meeluisteren.',
          ],
          why: [
            'Mensen beslissen dagelijks sneller dan ze nadenken en gebruiken daarvoor vaste vuistregels, zoals “wie mij hielp, help ik terug”. Cialdini beschreef die regels, en wie ze kent, ziet waarom een verzoek wel of niet aanslaat.',
          ],
          simpler: [
            'Denk aan een buurman die je pakket aannam toen je niet thuis was. Later vraagt de buurman of je op de hond wilt passen, en je zegt direct ja. Je wilt iets terugdoen, ook al staat nergens dat het moet.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'others',
          title: 'Bewijs, gezag, sympathie, schaarste',
          teach: [
            'Sociaal bewijs: mensen kijken naar wat vergelijkbare anderen doen, vooral als ze twijfelen. “Ploeg B werkt al zo” wint van “de methode zegt het”. Gezag: mensen volgen geloofwaardige experts, dus laat zien waar je kennis vandaan komt. Sympathie: we zeggen makkelijker ja tegen mensen die we aardig vinden en die op ons lijken. Schaarste: wat zeldzaam is, of bijna op, lijkt meer waard.\n\nEenheid gaat verder dan sympathie: “wij, de mensen van deze fabriek” in plaats van “jij en ik”.',
          ],
          why: [
            'Als je twijfelt, is het goedkoopst om op een ander te leunen: wat gelijken doen, wat een expert zegt, wat een aardig iemand vraagt. Schaarste werkt omdat verliezen vaak zwaarder voelt dan nooit iets hebben gehad.',
          ],
          simpler: [
            'Denk aan een straat vol cafés waar je twijfelt. Je ziet dat het ene café vol zit en het andere leeg is, en je stapt in het volle. Als je niet zeker bent, kijk je wat anderen doen.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'firm',
          title: 'Hoe stevig is het?',
          teach: [
            'Hoe stevig is het? De principes zijn bekend, maar sommige beroemde onderzoeken houden minder goed stand dan het boek doet denken. Een replicatie is een herhaling van een onderzoek door andere onderzoekers. Een hotelonderzoek (Goldstein, Cialdini en Griskevicius, 2008) vond meer hergebruik van handdoeken als een kaartje zei dat de meeste gasten in die kamer dat deden; een replicatie in Duitsland (Bohner en Schlüter, 2014) vond dat niet, en een latere meta-analyse vond een klein effect.\n\nZie de principes dus als neigingen die per situatie verschillen, niet als knoppen.',
          ],
          why: [
            'Een uitkomst uit één onderzoek hangt af van de mensen, de plek en het moment. Daarom kan een herhaling een ander resultaat geven. Hoe vaker een effect standhoudt, hoe meer je erop kunt rekenen.',
          ],
          simpler: [
            'Denk aan een weerbericht. Het zegt vaak wat er komt, maar niet altijd en niet overal. Je neemt een paraplu mee als gok, niet als zekerheid. De principes van Cialdini werken zo: vaak handig, niet altijd waar.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'honest',
          title: 'Overtuigen of manipuleren',
          teach: [
            'De grens tussen overtuigen en manipulatie: is het waar, en zou de ander nog instemmen als hij wist wat je deed? Echt sociaal bewijs, echte schaarste (“de lijn ligt alleen zaterdag stil”), echte deskundigheid: prima. Nepdeadlines, een verzonnen “iedereen is al akkoord”, vleien: dat is manipulatie, en het kost je geloofwaardigheid als het uitkomt.\n\nCialdini waarschuwt zelf tegen oneerlijk gebruik. Dezelfde toets geldt voor trucs uit het onderhandelen, zoals een hoog eerste bod dat als anker dient.',
          ],
          why: [
            'Een truc werkt zolang de ander de truc niet doorziet. De toets is daarom: is het waar, en zou de ander nog instemmen als die alles wist? Komt het uit, dan kost het ook je geloofwaardigheid.',
          ],
          simpler: [
            'Denk aan een webshop die “bijna uitverkocht!” toont terwijl het magazijn vol staat. Je bestelt, merkt de truc en gelooft die webshop daarna niet meer. Eerlijk overtuigen is zeggen wat waar is, en niets doen wat de klant zou afkeuren als die alles wist.',
          ],
          ask: [
            'r2',
            'r3',
          ],
        },
        {
          id: 'phrases',
          title: 'Zinnen die werken',
          teach: [
            'Zinnen die werken in een project. Sociaal bewijs: “Lijn 2 heeft het twee weken geprobeerd; hun teamleider kan je vertellen hoe het ging.” Gezag: “Zo draaien veel Lean-fabrieken hun overdracht, en hier is onze eigen data.” Eenheid: “We willen allemaal minder storingsoproepen in het weekend.” Sympathie: zoek echte raakvlakken, geen geforceerd praatje.\n\nTypische valkuil: vijf principes in één mail stapelen, wat leest als een verkooppraatje. Kies het principe dat bij de persoon past. Een scherpe vraag: welk principe zou deze persoon eerlijk overtuigen?',
          ],
          why: [
            'Eén principe dat bij de persoon past, voelt als een goed argument. Stapel je er vijf, dan merkt de lezer dat er een techniek achter zit, en dan leest het als verkopen.',
          ],
          simpler: [
            'Denk aan een kapper die een stijl voorstelt die bij je past. Een passend advies overtuigt; een stapel adviezen klinkt als verkoop. Wie ziet dat de kapper naar jou keek, vertrouwt het advies.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een voedingsmiddelenfabriek wil je dat de nachtploeg een nieuwe checklist voor de overdracht probeert. De ploegleider van de nacht, Mo, is niet overtuigd: “Weer een formulier.”\n\nWelk principe past? Niet gezag: de nachtploeg is gewend aan regels van dagmensen en zet zich daartegen af. Sociaal bewijs van collega’s: de late ploeg gebruikte de checklist drie weken en ging van vijf naar twee opstartproblemen per week. Eenheid: “we willen allemaal minder telefoontjes om drie uur ’s nachts.”\n\nWat je doet om Mo mee te krijgen: je vraagt de ploegleider van de late dienst Mo bij de overdracht van 22.00 uur door de nieuwe checklist te loodsen, laat de opstartproblemen van de late ploeg van voor en na zien, en vraagt Mo het twee weken te proberen en aan te passen wat niet past. Waar, van collega tot collega, en zijn keuze.',
            split: 'Wat je doet om Mo',
          },
          ask: [
            'r5',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Als het op lijn 2 werkt, laat me dan lijn 2 zien.”',
      recall: [
        {
          q: 'Cialdini beschreef eerst zes principes waarmee je mensen overtuigt. In 2016 kwam er een zevende bij: mensen helpen eerder iemand die bij hun eigen groep hoort. Welke zin maakt daar gebruik van?',
          options: [
            '“Er zijn nog maar twee plekken vrij in de proef.”',
            '“Ik heb jou vorige week ook geholpen.”',
            '“Je weet dat ik je een fijne collega vind.”',
            '“Wij van de nachtploeg lossen dit samen op.”',
          ],
          answer: '“Wij van de nachtploeg lossen dit samen op.”',
          why: '“Wij van de nachtploeg” zegt: we horen bij elkaar. Cialdini noemt dat eenheid. Het is meer dan iemand aardig vinden. Gebruik het alleen als je echt bij de groep hoort, want anders prikken mensen erdoorheen.',
        },
        {
          q: 'Cialdini beschreef wat mensen helpt overtuigen, zoals zeggen dat anderen het ook doen. Een collega denkt dat dit bij iedereen werkt. Wat is het beste antwoord?',
          options: [
            'Het werkt vooral bij verkoop en reclame, en in een fabriek merk je er bijna niets van',
            'Het werkt soms: bij nieuw onderzoek was het effect vaak kleiner, en het verschilt per situatie',
            'Het werkt niet meer, want Cialdini heeft zijn eerste zes principes in 2016 ingetrokken',
            'Het werkt niet meer, want de meeste managers kennen het nu en trappen er niet meer in',
          ],
          answer: 'Het werkt soms: bij nieuw onderzoek was het effect vaak kleiner, en het verschilt per situatie',
          why: 'Een bekend voorbeeld is een kaartje in een hotel: “de meeste gasten gebruiken hun handdoek vaker”. Dat hielp in het eerste onderzoek, maar bij een herhaling elders niet. Gebruik zo’n principe dus als een goede kans en niet als een knop.',
        },
        {
          q: 'Je wilt dat een manager akkoord gaat. Je zegt: “De rest van het managementteam is al akkoord.” Maar twee van hen heb je nog niets gevraagd. Hoe noem je dit?',
          options: [
            'Eerlijk overtuigen, want de meesten zijn echt akkoord',
            'Teamgevoel gebruiken, want je noemt het hele team',
            'Manipuleren, want hij beslist op iets wat niet waar is',
            'Gezag gebruiken, want je beroept je op andere managers',
          ],
          answer: 'Manipuleren, want hij beslist op iets wat niet waar is',
          why: 'Zeggen dat anderen akkoord zijn, mag als het klopt. Hier klopt het niet, en als hij dat wist, zou hij misschien anders kiezen. Praat hij straks met een van die twee, dan gelooft hij je ook de volgende keer niet meer.',
        },
        {
          q: 'Je wilt iemand overtuigen zonder hem te manipuleren. Welke vraag stel je jezelf om dat te controleren?',
          hint: 'Probeer elke toets op een boodschap die werkt maar mensen beetneemt. Welke vangt dat?',
          options: [
            'Is het waar, en zou hij instemmen als hij wist wat je deed?',
            'Levert het sneller een ja op dan een argument met data?',
            'Heeft het eerder gewerkt bij andere ploegen in deze fabriek?',
            'Gebruik je een van de zeven principes van Cialdini, in plaats van een eigen truc?',
          ],
          answer: 'Is het waar, en zou hij instemmen als hij wist wat je deed?',
          why: 'Zou hij boos zijn als hij wist wat je deed, dan klopt er iets niet. Een truc kan snel een ja opleveren of vaker gewerkt hebben, en toch niet eerlijk zijn. Ook een principe van Cialdini kun je met een leugen gebruiken.',
        },
        {
          kind: 'match',
          q: 'Cialdini beschreef principes waardoor mensen zich laten overtuigen. Koppel elk principe aan wat het zegt.',
          pairs: [
            [
              'Sociaal bewijs',
              'Twijfelende mensen kijken naar wat vergelijkbare anderen doen',
            ],
            [
              'Gezag',
              'Mensen volgen een geloofwaardige expert',
            ],
            [
              'Sympathie',
              'Ja zeggen tegen iemand die je aardig vindt gaat makkelijker',
            ],
            [
              'Schaarste',
              'Wat zeldzaam of bijna op is, lijkt meer waard',
            ],
          ],
          why: 'Elk principe is een vuistregel: kijken naar gelijken, luisteren naar experts, meegaan met wie je mag en haast maken met wat schaars is.',
        },
        {
          kind: 'all',
          q: 'Je wilt dat een planningsteam een nieuw weekformulier probeert. Je mag ze overtuigen, maar alleen met dingen die waar zijn. Wat mag je zeggen? Kies alle juiste antwoorden.',
          options: [
            '“De andere teams doen al mee”, terwijl je die nog niet hebt gevraagd',
            '“De planner van regio Noord werkt er al mee, bel hem gerust”, en dat klopt',
            '“Vul het formulier vandaag in, morgen is de proef vol”, terwijl er plek genoeg is',
            '“Hier zijn de cijfers van onze eigen proef”, en die laat je zien',
            '“Jullie wilden minder invulwerk, dit scheelt een uur”, en dat is gemeten',
          ],
          answers: [
            '“De planner van regio Noord werkt er al mee, bel hem gerust”, en dat klopt',
            '“Hier zijn de cijfers van onze eigen proef”, en die laat je zien',
            '“Jullie wilden minder invulwerk, dit scheelt een uur”, en dat is gemeten',
          ],
          why: 'De planner bellen, de cijfers bekijken en het uur natellen: dat kan het team allemaal zelf doen. Een verzonnen einddatum en verzonnen ja’s komen vroeg of laat uit. Daarna geloven ze je ook niet meer als je wel gelijk hebt.',
        },
      ],
      practice: [
        {
          q: 'Een onderhoudsmonteur twijfelt of hij de nieuwe storingskaart wil gebruiken. Wat is de beste manier om hem eerlijk te overtuigen?',
          options: [
            'Hem laten praten met een monteur van een andere lijn die de kaart al gebruikt',
            'Hem vertellen dat de directeur graag ziet dat hij de kaart gebruikt',
            'Zeggen dat de andere monteurs om zijn, ook al zijn dat er nog maar twee',
            'Hem eraan herinneren dat jij vorige week een dienst voor hem regelde',
          ],
          answer: 'Hem laten praten met een monteur van een andere lijn die de kaart al gebruikt',
          why: 'Een vakgenoot weet hoe het werk is, en de monteur kan hem zelf alles vragen. Met de directeur erbij doet hij het misschien, maar dan overtuigt het hem niet. Een gunst terugvragen zegt niets over de kaart. En twee mensen “de anderen” noemen is niet eerlijk.',
        },
      ],
      situation: {
        scene: 'Je zit bij een verpakkingsbedrijf. Het onderhoudsteam wijst een dagelijkse check van tien minuten op de hoofdlijn af: “Ideeën van het hoofdkantoor.” Het onderhoudsteam van de zusterfabriek in België gebruikt dezelfde check al een jaar.',
        ask: 'Hoe gebruik je dat, eerlijk?',
        model: 'Ik zou niet zeggen “België doet het, dus jullie ook.” Ik zou vragen of twee van hen hun Belgische collega’s willen bellen, of beter, er een dag heen gaan, en vragen wat werkt en wat niet. Van collega tot collega, met hun eigen vragen. Komen ze terug met aanpassingen, dan nemen we die over.',
        rubric: [
          'Gebruikt sociaal bewijs van echte collega’s, niet van het hoofdkantoor',
          'Laat ze het zelf checken in plaats van hem op zijn woord te geloven',
          'Laat ruimte om de check aan te passen',
        ],
        pushback: {
          lines: [
            '“België heeft nieuwere machines. Natuurlijk werkt het daar.”',
            '“Dus nu worden we met een andere fabriek vergeleken? Geweldig.”',
          ],
          model: '“Terecht, hun machines zijn nieuwer, dus vraag ze welke delen van de check daarvan afhangen. Het is geen vergelijking van mensen; ik wil dat jullie het van monteurs horen, niet van mij. Past het hier niet, dan zijn jullie degenen die dat zeggen.”',
          rubric: [
            'Neemt het bezwaar serieus',
            'Brengt het als leren van collega’s, niet als ranglijst',
            'Laat het oordeel bij het team',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit hoe de principes van Cialdini kunnen helpen in een project zonder dat het manipulatie wordt.',
      terms: [
        {
          term: 'Wederkerigheid',
          def: 'De neiging om terug te geven wat je krijgt; eerst geven bouwt krediet op (Cialdini).',
        },
        {
          term: 'Sociaal bewijs',
          def: 'Mensen volgen wat vergelijkbare anderen doen, vooral als ze twijfelen.',
        },
        {
          term: 'Schaarste',
          def: 'Wat zeldzaam is of bijna verdwijnt, lijkt meer waard.',
        },
        {
          term: 'Eenheid',
          def: 'Een gedeeld gevoel van “wij”, van bij dezelfde groep horen; het zevende principe van Cialdini (2016).',
        },
        {
          term: 'Replicatie',
          def: 'Een herhaling van een onderzoek door andere onderzoekers, om te zien of het resultaat standhoudt.',
        },
        {
          term: 'Manipulatie',
          def: 'Beïnvloeden met iets wat niet waar of verborgen is, en wat de ander zou afwijzen als hij het wist.',
        },
      ],
    },
    {
      id: 'pm.lead.influence',
      gist: 'Zonder macht ruil je: ontdek waar elke stakeholder belang bij heeft, bied hulp of informatie, en praat eerst één-op-één.',
      title: 'Invloed zonder macht',
      pre: [
        {
          q: 'Je hebt een plantmanager die boven je staat nodig om twee operators vrij te maken voor je project. Wat is meestal de beste eerste zet?',
          options: [
            'Je sponsor vragen hem opdracht te geven',
            'Uitzoeken wat hij dit kwartaal nodig heeft en je vraag daaraan koppelen',
            'Een goed onderbouwde mail met de businesscase (kosten en baten op papier) sturen',
            'Het inbrengen in de stuurgroep, de senior managers die het project bewaken',
          ],
          answer: 'Uitzoeken wat hij dit kwartaal nodig heeft en je vraag daaraan koppelen',
          why: 'Mensen zeggen ja tegen wat hen helpt. Meteen escaleren kost je de relatie die je later nog nodig hebt.',
        },
      ],
      parts: [
        {
          id: 'trade',
          title: 'Ruilen met valuta',
          teach: [
            'Als consultant kun je niemand iets opdragen. Je ruilt.\n\nEen stakeholder is iedereen die je project kan helpen of blokkeren, of die er de gevolgen van merkt: de plantmanager, een ploegleider, een planner. Elk heeft belangen: waar hij op wordt afgerekend, waar hij van wakker ligt, wat hij wil voorkomen. Cohen en Bradford (Influence Without Authority, 1990) noemen wat jij te bieden hebt “valuta”: hulp, informatie, zichtbaarheid, tijdwinst, een probleem minder op zijn bord.',
          ],
          why: [
            'Zonder gezag kun je niets eisen, dus iets krijgen kan alleen door iets te geven. Wat iemand waardeert hangt af van waarop die persoon wordt afgerekend, dus je moet eerst weten wat dat is.',
          ],
          simpler: [
            'Denk aan een ruilmarkt waar niemand geld uitgeeft. Je krijgt de fiets alleen als je iets brengt dat de ander wil hebben. Wie met lege handen komt, hoort dat het niet te koop is.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'giving',
          title: 'Eerst geven',
          teach: [
            'Wederkerigheid is de sterke neiging om terug te geven wat je krijgt; Robert Cialdini maakte het bekend met Influence (1984). Geef dus eerst. Trek de data die hij al maanden wil, repareer een rapportage, laat hem een bevinding zien voordat die naar de stuurgroep gaat: de senior managers die, vaak maandelijks, je project bewaken en de grote besluiten nemen.\n\nKleine, echte hulp bouwt krediet op. Het is geen manipulatie zolang de hulp gemeend is en je hem ook zo had aangeboden.',
          ],
          why: [
            'Wie iets krijgt, voelt zich onbewust verplicht iets terug te doen. Dat gebeurt vanzelf, maar alleen als de hulp echt is en zonder bijbedoeling lijkt. Daarom bouw je krediet op met kleine, gemeende hulp.',
          ],
          simpler: [
            'Denk aan een collega die je een stekker uitleent toen jouw laptop leeg was. Later vraagt die collega om hulp en je hoeft niet na te denken. Een kleine gunst werkt als een munt in een spaarpot.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'credible',
          title: 'Geloofwaardig als jongste',
          teach: [
            'Geloofwaardigheid als jongste komt uit drie dingen, niet uit een titel: precies zijn (je cijfers kloppen en je weet waar ze vandaan komen), doen wat je zei wanneer je het zei, en op de vloer staan. Eén rake observatie van de werkvloer weegt zwaarder dan tien slides.\n\nZo hoor je dat het ontbreekt: “Interessant, we zien wel.” En dan gebeurt er niks. Typische valkuil: één fout getal in week 2, en daarna wordt elk getal van je dubbel gecheckt.',
          ],
          why: [
            'Senioren schatten iemand in op wat ze zien: kloppen de cijfers, wordt het woord gehouden, is de vloer bekend. Eén fout getal laat ze twijfelen aan alles wat erna komt, dus precisie weegt zwaarder dan een titel.',
          ],
          simpler: [
            'Denk aan een slager die te weinig afweegt, en je merkt het. Daarna kijk je bij elk pakje mee op de weegschaal. Een kleine fout kost vertrouwen dat met veel goede wegingen is opgebouwd.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'map',
          title: 'Eerst in kaart brengen',
          model: { id: 'pm.lead.influence.map', after: 0 },
          teach: [
            'Eerst in kaart brengen, dan bewegen. Een stakeholderkaart zet iedereen op twee assen: invloed op je project, van laag naar hoog, en houding, van tegen tot voor. Tien tot vijftien namen is normaal voor één project.\n\nWin eerst degene met veel invloed die nog neutraal is en naar wie anderen luisteren: vaak een gerespecteerde ploegleider, niet de hoogste in rang. Houd je sponsor, de senior manager die het project liet starten en erachter staat, achter de hand: elke keer dat je hem inzet, kost dat goodwill.',
          ],
          why: [
            'Je tijd is beperkt, dus kies je wie het meeste verschil maakt. Een neutrale, invloedrijke persoon naar wie anderen luisteren is nog te bewegen en neemt anderen mee. Voorstanders heb je al; felle critici draaien zelden eerst.',
          ],
          simpler: [
            'Denk aan een dorp met een luide herbergier en een stille notaris die iedereen vertrouwt. Als de notaris zegt wat die ervan vindt, volgt het dorp. De luide herbergier overtuigt alleen wie al dezelfde mening had.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'onetoone',
          title: 'Eerst één-op-één',
          teach: [
            'Praat één-op-één vóór elk groepsoverleg; niemand wordt graag overvallen waar collega’s bij zijn. Zinnen die werken: “Wat zou dit voor jou de moeite waard maken?” “Als ik de weekrapportage van je overneem, kun je Jan dan twee ochtenden vrijmaken?” “Met wie moet ik eerst praten?”\n\nMensen uit de praktijk verschillen van mening of je bij de critici begint of bij het beweegbare midden; de meesten kiezen het midden. Vraag jezelf vóór elk verzoek: wat levert ja zeggen deze persoon op?',
          ],
          why: [
            'In een groep verdedigt iemand de eigen plaats, want collega’s kijken mee. Alleen kan diezelfde persoon vragen stellen en meedenken. Wie weet wat ja zeggen oplevert, kan het verzoek daaraan koppelen.',
          ],
          simpler: [
            'Denk aan een vriend met wie je iets lastigs wilt bespreken. Op een druk feest houdt die vriend vast aan de eigen mening, om niet te verliezen. Samen op een rustig bankje durft die vriend te twijfelen en bij te draaien.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 4 bij een netbeheerder. Je project moet het aantal klussen dat in de week zelf wordt afgezegd omlaag brengen. Volgende dinsdag presenteer je in het regio-overleg een gereedheidscheck (readiness check): een korte lijst die vergunningen, materiaal en toegang bevestigt voordat een ploeg uitrukt.\n\nHet hoofd planning steunt het, maar heeft weinig te zeggen over de uitvoering. Het hoofd uitvoering is sceptisch en de ploegen hebben respect voor hem.\n\nAns, werkvoorbereider (work preparer: zij zet per klus tekeningen, vergunningen en materiaal klaar) met 25 dienstjaren, is degene die iedereen belt als een klus onduidelijk is; zij heeft nog niet gezegd wat ze ervan vindt. De regiomanager is je sponsor.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Ga dinsdag niet onvoorbereid naar binnen. Begin bij Ans: laat haar de data over afgezegde klussen zien, vraag haar gaten in de check te schieten, en neem haar beste verbetering over, zichtbaar.\n\nGa daarna één-op-één naar het hoofd uitvoering. Zijn valuta is ploegen die niet voor niks uitrukken, dus breng het als “minder ritten voor niks” en vraag: “Wat moet erin zitten om erachter te kunnen staan?”\n\nHoud de sponsor achter de hand. Laat Ans dinsdag zelf de onderdelen uitleggen die zij heeft verbeterd.',
          },
          ask: [
            'r2',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Als Ans zegt dat het werkt, gaat de rest van de afdeling wel mee.”',
      recall: [
        {
          q: 'Je hebt twee uur nodig van een planner die niet voor je werkt. Waarmee krijg je hem het best zover?',
          hint: 'Vraag bij elke optie waarom een planner met een volle week ja zou zeggen.',
          options: [
            'Het formele recht om hem iets te vragen, via je rol in het project',
            'Iets wat hij waardeert en wat jij kunt bieden, zoals hulp',
            'Het projectbudget dat je aan zijn afdeling kunt toewijzen',
            'De steun van je sponsor, die je inroept als je vastzit',
          ],
          answer: 'Iets wat hij waardeert en wat jij kunt bieden, zoals hulp',
          why: 'Je ruilt: hij geeft tijd en jij geeft iets terug, zoals hulp, informatie of minder werk later. Dat heet je valuta. Zo levert het hem ook iets op. De steun van je sponsor is beter als jullie er samen niet uitkomen, want die voelt al snel als dwang.',
        },
        {
          q: 'Een ziekenhuis gaat operaties anders inplannen. Jij moet mensen meekrijgen, en hebt vandaag tijd voor één gesprek. Met wie praat je?',
          options: [
            'De directeur, die de meeste invloed heeft en het plan bedacht',
            'De chirurg, die in het overleg fel tegen het plan was',
            'De verpleegkundige die twijfelt, en naar wie collega’s luisteren',
            'De nieuwe planner, die het plan meteen goed vond',
          ],
          answer: 'De verpleegkundige die twijfelt, en naar wie collega’s luisteren',
          why: 'Zij heeft nog geen kant gekozen, dus een goed gesprek kan haar winnen. Daarna gaan haar collega’s makkelijker mee. De directeur en de planner heb je al. De chirurg heeft ook invloed, maar wie zo fel tegen is, draait meestal niet als eerste.',
        },
        {
          q: 'Morgen vraag je vijf managers samen om een besluit. Je vermoedt dat één van hen twijfelt, maar hij zegt er niets over. Vandaag bel je hem eerst apart op. Wat win je daar het meest mee?',
          options: [
            'Hij hoort dat de anderen al voor zijn en stemt dan mee',
            'Je kunt de sponsor vragen om hem vanavond om te praten',
            'Hij hoort je argumenten twee keer, en dat overtuigt',
            'Hij kan zijn twijfel noemen zonder dat collega’s meeluisteren',
          ],
          answer: 'Hij kan zijn twijfel noemen zonder dat collega’s meeluisteren',
          why: 'Zegt hij in de groep dat hij tegen is, dan komt hij daar moeilijk van terug. Onder vier ogen noemt hij zijn twijfel makkelijker, en kun jij je plan nog aanpassen. Je belt dus om te luisteren. Je argumenten herhalen of hem onder druk zetten levert vaak stil verzet op.',
        },
        {
          q: 'Je bent de jongste in de kamer. Wat bouwt het snelst geloofwaardigheid op?',
          hint: 'Denk aan iemand die je snel ging vertrouwen. Wat viel je aan die persoon op?',
          options: [
            'Kloppende cijfers en doen wat je zei, wanneer je het zei',
            'De bekende klanten noemen waar je bureau voor heeft gewerkt',
            'De methodetermen gebruiken die laten zien dat je de theorie kent',
            'Het eens zijn met de hoogste in rang, zodat hij je steunt',
          ],
          answer: 'Kloppende cijfers en doen wat je zei, wanneer je het zei',
          why: 'Klopt je getal en ligt het er op de dag die je noemde, dan vertrouwen ze je de volgende keer ook. Moeilijke termen of bekende klanten zeggen nog niet dat ze op jou kunnen rekenen.',
        },
        {
          kind: 'all',
          q: 'Je wilt de hulp van een planner. Welke acties bouwen echt krediet op? Kies alle juiste antwoorden.',
          options: [
            'Een gunst aanbieden met als doel er daarna iets voor terug te vragen',
            'De data trekken die hij al maanden wil',
            'Zijn werk prijzen zonder iets concreets te noemen',
            'Een rapportage repareren die hem al lang ergert',
            'Hem een bevinding laten zien voordat die naar de stuurgroep gaat',
          ],
          answers: [
            'De data trekken die hij al maanden wil',
            'Een rapportage repareren die hem al lang ergert',
            'Hem een bevinding laten zien voordat die naar de stuurgroep gaat',
          ],
          why: 'Krediet bouw je met hulp die de ander echt helpt en die gemeend is. Een gunst met een bijbedoeling en een vaag compliment geven hem niets om terug te doen.',
        },
        {
          kind: 'match',
          q: 'Je hebt een planner nodig die niet voor jou werkt. Hij helpt je eerder als jij ook iets voor hem doet. Dat kan op vier manieren. Koppel elke manier aan een voorbeeld.',
          pairs: [
            [
              'Hulp',
              'Je helpt een planner die vastloopt in zijn planbestand',
            ],
            [
              'Informatie',
              'Je vertelt een planner over een leveranciersvertraging voordat die in de planning komt',
            ],
            [
              'Zichtbaarheid',
              'Je noemt de bijdrage van een planner in het overleg met de directie',
            ],
            [
              'Tijdwinst',
              'Je schrapt een dubbele invoer, zodat een planner elke week twee uur overhoudt',
            ],
          ],
          why: 'Iedereen vindt iets anders waardevol. De een wil van vervelend werk af, de ander wil dat de directie ziet wat hij doet. Vraag dus eerst waar hij mee zit, en kies dan wat je aanbiedt.',
        },
      ],
      practice: [
        {
          q: 'Je wilt dat een planner een voorstel in het groepsoverleg steunt, maar die twijfelt nog. Wat is de beste voorbereiding?',
          options: [
            'Vooraf onder vier ogen vragen wat ja zeggen oplevert en je voorstel daarop afstemmen',
            'In het groepsoverleg zelf aan de planner vragen wat die van het voorstel vindt',
            'De sponsor vragen het voorstel in het overleg te steunen, zodat de planner de steun ziet',
            'Het voorstel vooraf per mail rondsturen met een vraag om eventuele tegenwerpingen',
          ],
          answer: 'Vooraf onder vier ogen vragen wat ja zeggen oplevert en je voorstel daarop afstemmen',
          why: 'Alleen kan de planner twijfels uiten en meedenken, in de groep gaat de planner zich verdedigen. Gezag van de sponsor geeft hooguit meegaandheid en leent krediet.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maker van metalen onderdelen. De onderhoudsmanager, twintig jaar ouder dan jij, schuift de twee uur per week die zijn monteurs aan je project hebben toegezegd steeds door. Hij is er vriendelijk over: “Volgende week, het is druk.”',
        ask: 'Wat zeg je in je volgende één-op-één met hem?',
        model: 'Ik zou vragen waar de tijd van zijn monteurs nu in gaat zitten, en luisteren. Dan koppel ik het: “Als de omstellingsdata (changeover data), hoe lang de persen stilstaan als ze naar een ander product omschakelen, laat zien waar je storingen vandaan komen, betekent dat minder storingsmeldingen voor je mensen. Zullen we donderdag met één uur beginnen, op de perslijn waar jij je de meeste zorgen over maakt?” En ik zou iets concreets aanbieden, zoals de stilstandrapportage van hem overnemen.',
        rubric: [
          'Vraagt naar zijn druk voordat hij het verzoek herhaalt',
          'Koppelt het project aan iets waar hij op wordt afgerekend',
          'Doet een kleiner, concreet verzoek en biedt er iets voor terug',
        ],
        pushback: {
          lines: [
            '“Luister, ik run deze afdeling al vijftien jaar. Storingen gaan voor. Jouw project kan wel een week wachten.”',
            '“Je bent jong, je leert het nog wel: op een echte vloer overleeft geen plan de maandagochtend.”',
          ],
          model: '“Je hebt gelijk dat storingen voorgaan; dat zou ik ook doen. Juist daarom vraag ik het: de omstellingsdata moet je mensen minder storingen opleveren. Eén uur donderdag, op de perslijn waar jij je de meeste zorgen over maakt. Heb je er niks aan, dan hoor ik het.”',
          rubric: [
            'Erkent zijn ervaring en prioriteiten',
            'Herhaalt het verzoek, gekoppeld aan zijn eigen doelen',
            'Stelt een kleinere, concrete toezegging voor',
          ],
        },
      },
      sayIt: 'Leg een nieuwe junior consultant in 60 seconden uit hoe je dingen gedaan krijgt bij een klant waar niemand naar je hoeft te luisteren.',
      terms: [
        {
          term: 'Valuta',
          def: 'Iets wat een stakeholder waardeert en wat jij kunt bieden in ruil voor zijn hulp (Cohen en Bradford).',
        },
        {
          term: 'Stuurgroep',
          def: 'De senior managers die een project bewaken en de grote besluiten nemen, vaak in een maandelijks overleg.',
        },
        {
          term: 'Geloofwaardigheid',
          def: 'Geloofd worden: je cijfers kloppen, je doet wat je zei en je kent de vloer.',
        },
        {
          term: 'Stakeholderkaart',
          def: 'Stakeholders uitgezet op invloed en houding, om te kiezen wie je eerst wint.',
        },
      ],
    },
    {
      id: 'pm.lead.coalition',
      gist: 'Het informele netwerk bepaalt of mensen meegaan; bouw een coalitie die de sponsor overleeft, en zoek het belang van een blokkeerder.',
      title: 'Coalities en het informele netwerk',
      pre: [
        {
          q: 'De plantmanager en de afdelingshoofden steunen een grote verandering. Bij de vorige was dat ook zo, maar op de werkvloer deed toen bijna niemand mee. Wat zoek je dit keer als eerste uit?',
          options: [
            'Bij wie mensen op de vloer om raad gaan als ze twijfelen',
            'Wie er namens de afdelingen in de stuurgroep zit',
            'Welke doelen de afdelingen dit jaar moeten halen',
            'Hoeveel andere veranderingen er al op de vloer lopen',
          ],
          answer: 'Bij wie mensen op de vloer om raad gaan als ze twijfelen',
          why: 'De bazen zeiden de vorige keer ook ja, dus daar zat het niet. Iedereen vraagt eerst aan een ervaren collega wat die ervan vindt. Weet je wie dat is, dan praat je ook met hem. Te veel veranderingen tegelijk kan ook meespelen; dat hoor je het snelst van diezelfde mensen.',
        },
      ],
      parts: [
        {
          id: 'network',
          title: 'Het informele netwerk',
          teach: [
            'Het organogram laat zien wie aan wie rapporteert. Een informeel netwerk laat zien hoe het werk echt gebeurt: wie mensen om advies vragen, en wie ze slecht nieuws toevertrouwen. David Krackhardt en Jeffrey Hanson (Harvard Business Review, 1993) noemden dat het adviesnetwerk (advice network) en het vertrouwensnetwerk (trust network), en lieten zien dat die er heel anders uit kunnen zien dan het organogram.\n\nEen bruggenbouwer (broker) verbindt groepen die anders niet met elkaar praten, zoals een planner die vroeger bij onderhoud werkte. Bruggenbouwers verspreiden een verandering het snelst.',
          ],
          why: [
            'Het organogram toont wie aan wie rapporteert, maar mensen vragen advies aan wie ze vertrouwen, en dat is vaak een ander. Daarom loopt een verandering via die lijnen en niet via de formele.',
          ],
          simpler: [
            'Denk aan een station met een officiële plattegrond en een omroeper die iedereen kent. De plattegrond toont de routes, maar reizigers vragen de omroeper wat er echt gebeurt. Het echte nieuws loopt langs die persoon.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'rings',
          title: 'Een coalitie in ringen',
          model: { id: 'pm.lead.coalition.rings', after: 0 },
          teach: [
            'Een coalitie is een groep mensen die samen achter de verandering staan, zodat die niet aan jou of aan één sponsor hangt. Bouw hem in ringen: eerst twee of drie gerespecteerde mensen die het plan mee vormgeven, dan hun netwerken.\n\nJohn Kotter noemt de versie aan de top een leidende coalitie (guiding coalition). Hier gaat het om het mensenwerk: wie doet mee, in welke volgorde, en wat levert het elk op.',
          ],
          why: [
            'Mensen volgen hun eigen kring eerder dan een plan. Begin je met respectabele mensen die meedenken, dan nemen zij hun kring mee, en hangt de verandering niet aan jou alleen.',
          ],
          simpler: [
            'Denk aan een steen die in een vijver valt. De golven vlak bij de steen zijn klein, daarna lopen ze steeds verder. Zo begin je bij mensen die jij kent en groeit de kring vanzelf.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'blocker',
          title: 'De blokkeerder',
          teach: [
            'Niet elke tegenstander is een blokkeerder (blocker); soms heeft hij gewoon een punt, en dan luister je. Een blokkeerder kan de verandering stoppen en heeft ertegen besloten.\n\nIn het netwerk: zoek zijn belang (budget, status, een oud conflict), pas het plan aan zodat hij minder verliest, maak de coalitie zichtbaar zodat tegenwerken meer kost, of ga voorlopig om zijn afdeling heen. Achter zijn rug naar zijn baas stappen werkt meestal averechts.',
          ],
          why: [
            'Wie tegen is, beschermt meestal iets: budget, status of een oud conflict. Neem je dat weg of verklein je het verlies, dan verdwijnt de reden. Heimelijk om iemand heen werken bevestigt juist het wantrouwen.',
          ],
          simpler: [
            'Denk aan een bewoner die bezwaar maakt tegen een nieuwe bushalte. Het lijkt om de halte te gaan, maar het blijkt om het uitzicht vanuit de woonkamer te gaan. Verschuif je de halte iets, dan valt het bezwaar weg.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'politics',
          title: 'Politieke vaardigheid',
          teach: [
            'Organisatiepolitiek is informele macht gebruiken om belangen te beschermen. Doen alsof het niet bestaat is naïef; het vuil spelen ruïneert je naam. Gerald Ferris en collega’s noemen het bruikbare midden politieke vaardigheid (political skill): mensen goed lezen, netwerken bouwen, invloed uitoefenen en oprecht overkomen.\n\nTekenen dat je in een politiek gevecht zit: besluiten in overleggen waar jij niet bij was, je data die door maar één afdeling wordt aangevochten, een sponsor die ineens geen tijd meer heeft.',
          ],
          why: [
            'Belangen botsen in elke organisatie, dus informele macht bestaat. Wie dat ontkent, wordt overvallen; wie vuil speelt, verliest de eigen naam. Politieke vaardigheid is er eerlijk mee omgaan: lezen, verbinden, beïnvloeden en menen wat je zegt.',
          ],
          simpler: [
            'Denk aan een ervaren taxichauffeur in een drukke stad. De chauffeur kent de sluiproutes en weet waar het vastloopt. Wie die kennis eerlijk gebruikt, zonder de passagier te misleiden, laat zien wat politieke vaardigheid is.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'sponsor',
          title: 'Als de sponsor wegzakt',
          teach: [
            'Als de sponsor wegzakt. Sponsors wisselen van baan, prioriteiten schuiven. Let op afgezegde één-op-ééns en stuurgroepen die naar een plaatsvervanger gaan. Vraag dan: “Staat dit nog in je top drie?” Zo niet, maak dan nieuwe afspraken over wat hij nog kan en wil doen, of zoek een tweede senior steunpilaar voordat de eerste vertrekt.\n\nTypische valkuil: een coalitie van alleen voorstanders, zodat de eerste criticus in de stuurgroep iedereen verrast. Een scherpe vraag: als mijn sponsor morgen vertrekt, wie verdedigt dit project dan nog?',
          ],
          why: [
            'Een sponsor heeft aandacht voor maar weinig zaken tegelijk. Komt er iets nieuws, dan zakt een project naar beneden, en je merkt het aan wat de sponsor laat vallen: gesprekken, stuurgroepen, antwoorden.',
          ],
          simpler: [
            'Denk aan een koffiekopje op een volle tafel. Elk nieuw ding dat erbij komt duwt het kopje wat dichter naar de rand. Wie vroeg genoeg kijkt, kan het nog terugzetten.',
          ],
          example: {
            kind: 'faded',
            text: 'Maand 2 van een planningsproject bij een netbeheerder (grid operator), het bedrijf dat het elektriciteitsnet beheert, in drie regio’s. Het hoofd van regio Noord steunt het. Het hoofd van regio Zuid vindt het “prima”, maar stuurt niemand naar de workshops. Een senior planner in Zuid, Gerda, is degene die elke regio belt als een planning vastloopt. De sponsor, de operationeel directeur, heeft twee één-op-ééns verzet.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Breng het eerst in kaart: het hoofd van Zuid is misschien een stille blokkeerder, dus zoek uit wat hij verliest (grip op zijn eigen planning?). Haal Gerda erbij als bruggenbouwer: vraag haar de nieuwe planningsregels op twee gevallen in Zuid te testen en erover te vertellen in het overleg tussen de regio’s. Ga één-op-één naar het hoofd van Zuid en bied een aanpassing voor Zuid aan.\n\nVraag de sponsor dan recht op de man af: “Staat dit nog in je top drie?” En vraag het hoofd van Noord om mede-sponsor te worden, zodat het project niet aan één persoon hangt.',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Officieel beslist hij. In de praktijk gebeurt er niks zonder Gerda.”',
      recall: [
        {
          q: 'Je wilt weten naar wie mensen in een fabriek echt luisteren. Je vraagt iedereen: “Bij wie vraag jij raad als je vastloopt in je werk?” Van de antwoorden maak je een tekening. Wat zie je daarop?',
          hint: 'Bedenk wat je mensen zou moeten vragen om dit netwerk te kunnen tekenen.',
          options: [
            'Wie de baas is van wie, volgens de officiële afspraken',
            'Welke mensen veel invloed hebben, ook zonder hoge functie',
            'Welke managers er in de stuurgroep van het project zitten',
            'Welke afdelingen het meeste geld en de meeste mensen hebben',
          ],
          answer: 'Welke mensen veel invloed hebben, ook zonder hoge functie',
          why: 'Noemen tien mensen dezelfde planner, dan telt zijn mening voor die tien. Is hij tegen je plan, dan merk je dat overal. In het organogram zie je dat niet, want daar is hij gewoon een planner. Zo’n tekening heet een adviesnetwerk.',
        },
        {
          q: 'Een manager met de macht om je project te stoppen heeft ertegen besloten. Welke zet werkt meestal averechts?',
          options: [
            'Vragen wat hij verliest als het doorgaat',
            'Het plan aanpassen zodat zijn afdeling minder verliest',
            'De brede coalitie achter de verandering voor hem zichtbaar maken',
            'Achter zijn rug naar zijn baas stappen zonder het hem te zeggen',
          ],
          answer: 'Achter zijn rug naar zijn baas stappen zonder het hem te zeggen',
          why: 'Zijn baas belt hem toch, en dan hoort hij dat je hem bent gepasseerd. Daarna werkt hij je tegen, ook op punten waar jullie het eens waren. Naar zijn baas gaan kan wel, als je het hem vooraf zegt.',
        },
        {
          q: 'Een directeur steunt jouw verandering volledig. Toch zoek je ook drie andere gerespecteerde mensen die er openlijk voor zijn. Waarom?',
          hint: 'Stel je het project over een jaar voor. Wat kan er eromheen anders zijn?',
          options: [
            'Dan gaat de verandering door als de directeur vertrekt of afhaakt',
            'Een directeur mag een verandering meestal niet in zijn eentje steunen',
            'Met meer steun kun je de kosten over meer afdelingen verdelen',
            'Met meer steun hoef je niet meer met critici te praten',
          ],
          answer: 'Dan gaat de verandering door als de directeur vertrekt of afhaakt',
          why: 'Een directeur kan een andere baan krijgen of andere dingen belangrijker gaan vinden. Staat hij alleen, dan stopt je verandering op die dag. Met drie anderen erbij blijft er iemand die het verdedigt.',
        },
        {
          q: 'Je sponsor is de directeur die jouw project steunt. Je bent bang dat hij het project minder belangrijk gaat vinden. Welk signaal wijst daar het sterkst op?',
          options: [
            'Hij stelt in de stuurgroep ineens veel lastigere vragen over de cijfers',
            'Hij wil de data voortaan vóór het overleg zien',
            'Hij zegt jullie gesprekken af en stuurt een ander naar de stuurgroep',
            'Hij vraagt je het project aan de directie te presenteren',
          ],
          answer: 'Hij zegt jullie gesprekken af en stuurt een ander naar de stuurgroep',
          why: 'Waar iemand zijn tijd aan geeft, vindt hij belangrijk. Zegt hij steeds af, dan gaat iets anders voor. Lastige vragen, vooraf cijfers willen zien en jou bij de directie laten presenteren kosten hem juist tijd: hij is er nog mee bezig.',
        },
        {
          kind: 'order',
          q: 'Je wilt een grote verandering doorvoeren en zoekt mensen die er openlijk voor zijn. Je kent de organisatie nog niet goed. Zet de stappen in volgorde.',
          items: [
            'Uitzoeken naar wie collega’s luisteren',
            'Twee of drie van hen laten meedenken over het plan',
            'Hen vragen ook hun eigen collega’s erbij te halen',
          ],
          why: 'Naar wie mensen luisteren, zie je niet in het organogram, dus dat vraag je eerst na. Wie heeft meegedacht, vindt het ook zijn eigen plan. Daarom kan hij het daarna veel beter aan zijn collega’s vertellen dan jij.',
        },
        {
          kind: 'match',
          q: 'Om in een organisatie iets voor elkaar te krijgen, heb je volgens onderzoeker Gerald Ferris vier vaardigheden nodig. Koppel elke vaardigheid aan een voorbeeld.',
          pairs: [
            [
              'Mensen lezen',
              'Je merkt dat de planner zwijgt omdat hij zijn baas niet wil tegenspreken',
            ],
            [
              'Netwerken bouwen',
              'Je legt contact met andere afdelingen voordat je ze nodig hebt',
            ],
            [
              'Invloed uitoefenen',
              'Je koppelt je verzoek aan wat deze persoon belangrijk vindt',
            ],
            [
              'Oprecht overkomen',
              'Wat je zegt komt over als gemeend en niet als een truc',
            ],
          ],
          why: 'Eerst zie je wat er bij iemand speelt. Omdat je mensen al kent, kun je hem ook bereiken. Je vraag past bij wat hij zelf wil, dus luistert hij. En hij moet je geloven, want anders voelt al het andere als een truc.',
        },
      ],
      practice: [
        {
          kind: 'best',
          lintOk: 'Een overzicht sturen is wat velen zouden doen; het laat niet zien waarom de sponsor wegblijft.',
          q: 'Je sponsor zegt voor de derde keer een afspraak af en stuurt een vervanger naar de stuurgroep. Volgende maand heb je zijn besluit over het budget nodig. Je weet niet wat er speelt. Wat is de beste volgende stap?',
          options: [
            'Hem vragen of het project nog in zijn top drie staat',
            'Een tweede directeur zoeken die het project ook steunt',
            'De vervanger vragen om volgende maand te beslissen',
            'Hem een kort overzicht sturen van wat er op hem wacht',
          ],
          answer: 'Hem vragen of het project nog in zijn top drie staat',
          close: 'Een tweede directeur zoeken die het project ook steunt',
          why: 'Eerst moet je weten of hij het te druk heeft of is afgehaakt; daarna maak je nieuwe afspraken. Een tweede directeur is het beste als hij binnenkort vertrekt. Doe je het nu achter zijn rug, dan raak je hem misschien kwijt. Een overzicht maakt niet duidelijk waarom hij wegblijft.',
        },
      ],
      situation: {
        scene: 'Bij een maker van metalen onderdelen trekt de controller, die de cijfers beheert, in elke stuurgroep je besparingen in twijfel, en alleen die van jou. De plantmanager lijkt het wel leuk te vinden om naar te kijken.',
        ask: 'Wat doe je?',
        model: 'Ik zou het uit het overleg halen: één-op-één met de controller, vragen wat hij in de methode niet vertrouwt, en aanbieden de besparingsberekening samen met hem op te zetten, zodat het ook zijn getal wordt. Ook zou ik de plantmanager onder vier ogen vragen wat hij van de rol van de controller verwacht. Is er een machtsstrijd tussen die twee, dan benoem ik het effect op het project bij de sponsor, zonder partij te kiezen.',
        rubric: [
          'Haalt de kwestie uit het openbare overleg',
          'Maakt van de criticus een mede-eigenaar van de cijfers',
          'Benoemt het effect van een mogelijk politiek conflict zonder partij te kiezen',
        ],
        pushback: {
          lines: [
            '“Mijn werk is cijfers in twijfel trekken. Ik zet mijn handtekening niet onder besparingen van consultants.”',
            '“Je bent hier nieuw. Elk jaar belooft iemand besparingen die nooit in mijn boeken verschijnen.”',
          ],
          model: '“Eens, cijfers in twijfel trekken is jouw werk, en dat wil ik ook. Ik vraag geen handtekening; ik vraag je de regels te bepalen: welke besparingen tellen en hoe we ze meten. Over zes maanden zijn jouw boeken dan de toets.”',
          rubric: [
            'Respecteert zijn rol',
            'Biedt hem zeggenschap over de methode, geen handtekening',
            'Koppelt het aan een toets in zijn eigen boeken',
          ],
        },
      },
      sayIt: 'Leg een projectleider in 60 seconden uit waarom het organogram niet genoeg is om een verandering erdoor te krijgen.',
      terms: [
        {
          term: 'Informeel netwerk',
          def: 'Het echte web van wie wie om advies vraagt en wie wie vertrouwt, naast het organogram.',
        },
        {
          term: 'Adviesnetwerk',
          def: 'Bij wie mensen aankloppen voor hulp bij hun werk (Krackhardt en Hanson).',
        },
        {
          term: 'Bruggenbouwer',
          def: 'Iemand die groepen verbindt die anders niet met elkaar praten.',
        },
        {
          term: 'Coalitie',
          def: 'Een groep mensen die samen achter een verandering staan, zodat die niet van één persoon afhangt.',
        },
        {
          term: 'Blokkeerder',
          def: 'Iemand met de macht om een verandering te stoppen die ertegen heeft besloten.',
        },
        {
          term: 'Politieke vaardigheid',
          def: 'Mensen lezen, netwerken bouwen en invloed uitoefenen terwijl je oprecht overkomt (Ferris).',
        },
      ],
    },
    {
      id: 'pm.lead.feedback',
      gist: 'Geef feedback met SBI: situatie, waarneembaar gedrag en impact, onder vier ogen, snel, en sluit af met een vraag.',
      title: 'Feedback die aankomt',
      pre: [
        {
          lintOk: 'Meteen en waar de groep bij is, is de gewone fout: de les zegt snel, maar onder vier ogen; alleen de woorden verschillen.',
          q: 'Een senior manager van de klant zat tijdens je workshop steeds op zijn telefoon, en het team zag het. Wanneer geef je het best feedback?',
          options: [
            'Meteen, waar de groep bij is, nu het nog vers is',
            'In de volgende stuurgroep, waar de sponsor bij is',
            'Niet: hij is de klant, en dat is niet jouw rol als consultant',
            'Kort erna, één-op-één, na de vraag of hij ervoor openstaat',
          ],
          answer: 'Kort erna, één-op-één, na de vraag of hij ervoor openstaat',
          why: 'Onder vier ogen, snel, en met toestemming: zo wordt feedback naar boven hoorbaar.',
        },
      ],
      parts: [
        {
          id: 'sbi',
          title: 'Situatie, gedrag, impact',
          model: { id: 'pm.lead.feedback.sbi', after: 0 },
          teach: [
            'SBI is een opbouw voor feedback van het Center for Creative Leadership: Situatie, Gedrag (Behaviour), Impact.\n\nSituatie: wanneer en waar. Gedrag: waarneembaar gedrag, dus wat een camera had opgenomen, zonder interpretatie. Impact: het effect op jou, het team of het resultaat.\n\nDaarna een vraag. “In de workshop van gisteren (S) zat je het grootste deel van het tweede uur op je telefoon (G). Twee operators zeiden daarna niks meer, omdat ze dachten dat het al besloten was (I). Wat speelde er?”',
          ],
          why: [
            'Een waarneming kunnen beide kanten controleren, een oordeel niet. Wie een feit hoort, kan het moeilijk onwaar noemen, en wie het effect hoort, ziet waarom het ertoe doet. De vraag erna maakt er een gesprek van.',
          ],
          simpler: [
            'Denk aan een bewakingscamera die opneemt wie waar langsloopt. Het beeld toont wat er gebeurde, zonder mening. Daarna zeg je alleen nog wat het gevolg was en vraag je wat de ander zelf zag.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'behaviour',
          title: 'Gedrag, geen karakter',
          teach: [
            'Gedrag, geen karakter. “Je onderbrak Ans twee keer” is feedback; “je bent dominant” is een etiket waar mensen zich tegen verdedigen. Koppel de impact aan iets waar hij om geeft: zijn doel, zijn team, het project dat hij sponsort.\n\nEén punt per gesprek; drie tegelijk en het wordt een beoordelingsgesprek (performance review). Veel trainers raden de feedbacksandwich af, kritiek tussen twee complimenten: mensen zetten zich bij elk compliment schrap en missen de boodschap.',
          ],
          why: [
            'Een etiket gaat over wie iemand is, en daar verdedigen mensen zich tegen. Gedrag gaat over wat iemand deed, en dat kan veranderen. Meer punten tegelijk voelen als een oordeel over de hele persoon.',
          ],
          simpler: [
            'Denk aan een huisarts die zegt: “Uw bloeddruk is hoog”, en niet: “U bent een gestrest persoon.” Een gemeten feit kun je aanpakken. Een etiket roept verzet op.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'timing',
          title: 'Het goede moment',
          teach: [
            'Timing. Zo snel als het kan, onder vier ogen, als jullie allebei rustig zijn: binnen een dag of twee. Niet vlak voordat hij moet presenteren.\n\nPositieve feedback werkt op dezelfde manier en mag vaker. Een concreet compliment, zoals “dat je opende met de storingscijfers maakte dat de ploegen gingen luisteren”, bouwt het krediet op voor de lastiger boodschap. Een vaag compliment (“goed gedaan”) bouwt niks, want niemand weet wat hij moet herhalen.',
          ],
          why: [
            'Wat vers is, herinnert de ander nog, en twee rustige mensen kunnen luisteren. Vlak voor een optreden zit het hoofd vol met iets anders. Een concreet compliment zegt wat te herhalen, een vaag compliment laat dat open.',
          ],
          simpler: [
            'Denk aan een vlek op een overhemd. Wie meteen dept, krijgt de vlek er makkelijk uit. Is de vlek ingedroogd, dan is het werk groter en de kans kleiner.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'up',
          title: 'Feedback naar boven',
          teach: [
            'Feedback naar boven is feedback aan iemand die hoger staat in rang of macht, zoals een senior klant. Vraag toestemming: “Mag ik iets delen wat me vanochtend opviel?” Maak het over het gezamenlijke doel, houd het klein, zeg “mij viel op”.\n\nVraag dan en luister. Gaat hij ertegenin, herhaal de feiten dan niet; vraag wat hij zag. Landt het, dan hoor je “Hm. Terecht.” Landt het niet, dan begint hij over iets anders: laat het dan voor vandaag rusten.',
          ],
          why: [
            'Wie hoger staat, wil de regie houden. Met toestemming kiest de ander zelf om te luisteren en voelt het niet als aanval. Beantwoord tegenspraak met een vraag: het beeld van de ander kan informatie bevatten die jij miste.',
          ],
          simpler: [
            'Denk aan een museumgids die vraagt: “Mag ik u iets bijzonders laten zien?” Wie gevraagd is, kijkt open. Een gids die zonder te vragen gaat wijzen, wordt weggewuifd.',
          ],
          ask: [
            'r2',
            'r3',
          ],
        },
        {
          id: 'receive',
          title: 'Zelf feedback ontvangen',
          teach: [
            'Zelf ontvangen. Zeg dank je, vraag om een voorbeeld, verdedig je niet ter plekke: “Heb je een voorbeeld, zodat ik weet wat ik moet veranderen?” Kom later terug met wat je ermee gedaan hebt.\n\nFeedforward, een term van Marshall Goldsmith, kijkt vooruit in plaats van terug: vraag om één of twee tips voor de volgende keer. Een scherpe vraag na elke workshop: “Wat moet ik de volgende sessie anders doen?” Die is eerlijker te beantwoorden dan “Hoe deed ik het?”',
          ],
          why: [
            'Wie zich meteen verdedigt, hoort niet meer wat er gezegd wordt en leert de gever dat feedback geven geen zin heeft. Een voorbeeld maakt het concreet. Vooruitkijken is veiliger dan terugkijken.',
          ],
          simpler: [
            'Denk aan een schrijver die van een lezer hoort dat een hoofdstuk traag leest. Wie direct uitlegt waarom het goed is, hoort niets nieuws. Wie vraagt waar het haperde, kan herschrijven.',
          ],
          example: {
            kind: 'worked',
            text: 'De werksessie van vanochtend bij een voedingsmiddelenbedrijf. De operationeel directeur, 55 en je sponsor, beantwoordde elke vraag die jij aan zijn teamleiders stelde. Na de vierde keer zwegen de teamleiders. Zij moeten eigenaar van de acties worden. Na de lunch spreek je de directeur even.\n\nStap 1, toestemming en zijn doel: “Mag ik iets delen van vanochtend? Het gaat erover dat de teamleiders hier eigenaar van worden, daar vroeg je me om.”\n\nStap 2, de directeur vindt het goed. Je geeft feedback met SBI (situatie, gedrag, impact) op de vragen die hij voor zijn teamleiders beantwoordde. S: “Toen ik de teamleiders vroeg naar de omstellingsdata (changeover data),” G: “beantwoordde jij de eerste vier vragen zelf.” I: “Daarna zeiden de teamleiders Peter en Sandra niks meer, en ik heb hun commitment op de acties nodig.”\n\nStap 3, vraag en zwijg: “Hoe zag jij het?” Hij is het ermee eens, dus je biedt aan: “Zullen zij de volgende keer eerst antwoorden en jij daarna aanvullen?”',
            split: 'Stap 2',
          },
          ask: [
            'r5',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Mag ik iets delen wat me vanochtend opviel? Het is klein, maar het doet ertoe voor de uitrol.”',
      recall: [
        {
          q: 'Je geeft een collega feedback na een sessie. Je wilt iets noemen wat je echt gezien hebt, en geen oordeel over hem. Welke zin doet dat?',
          options: [
            'Je was niet geïnteresseerd in wat de operators zeiden',
            'Je bent te dominant als je een sessie leidt',
            'Je keek tijdens de sessie vier keer op je telefoon',
            'Je hebt geen respect voor het team of hun tijd',
          ],
          answer: 'Je keek tijdens de sessie vier keer op je telefoon',
          why: 'Vier keer op een telefoon kijken had iedereen kunnen zien en tellen. Daar kan hij niet over twisten. Dat hij niet geïnteresseerd was of geen respect heeft, denk jij erbij. Daar gaat hij zich tegen verdedigen.',
        },
        {
          q: 'Je geeft een collega feedback met SBI. Je noemt de situatie, zijn gedrag en wat dat teweegbracht. Wat doe je direct daarna?',
          options: [
            'Vragen hoe hij het zag, en luisteren',
            'Je oplossing geven, zodat hij weet wat hij moet veranderen',
            'Het nog een keer herhalen, zodat het landt',
            'De twee andere punten noemen die je opvielen, nu je toch bezig bent',
          ],
          answer: 'Vragen hoe hij het zag, en luisteren',
          why: 'Misschien was er iets wat jij niet wist, zoals een telefoontje vlak ervoor. Dat hoor je alleen als je het vraagt. Geef je meteen een oplossing, dan los je misschien het verkeerde op.',
        },
        {
          q: 'De directeur van je klant praatte vanochtend steeds door zijn mensen heen. Je wilt hem dat vertellen. Hij staat ver boven jou. Hoe begin je?',
          options: [
            '“Mijn manager zit erbij, want ik heb feedback voor u.”',
            '“Mag ik iets met u delen wat me vanochtend opviel?”',
            '“U bent helder, snel en betrokken. Maar vanochtend …”',
            '“Ik heb het voor u in een mail gezet, met een voorbeeld.”',
          ],
          answer: '“Mag ik iets met u delen wat me vanochtend opviel?”',
          why: 'Zegt hij ja, dan kiest hij er zelf voor om te luisteren. Een rij complimenten met een “maar” erachter maakt hem wantrouwig. En met je manager erbij of zwart op wit voelt het als een klacht, terwijl je hem wilt helpen.',
        },
        {
          q: 'Een senior manager gaat tegen je feedback in: “Zo ging het niet.” Wat doe je?',
          options: [
            'De feiten nog eens noemen, met de tijd en de plaats erbij',
            'Zeggen wat het effect op jou was, los van wat er gebeurde',
            'Een collega erbij vragen die het ook gezien heeft',
            'Vragen wat hij zag, en naar zijn versie luisteren',
          ],
          answer: 'Vragen wat hij zag, en naar zijn versie luisteren',
          why: 'Noem je de feiten nog eens, dan wordt het een wedstrijd en die win je niet. Met een getuige erbij wordt het een verhoor. Het effect noemen kan straks, maar nu hoort hij dat zijn versie er niet toe doet. Vraag je wat hij zag, dan kun je jouw waarneming er daarna rustig naast leggen.',
        },
        {
          kind: 'match',
          q: 'Je wilt dat je feedback en complimenten aan een collega iets opleveren. Koppel elk moment of compliment aan wat erbij past.',
          pairs: [
            [
              'Vlak voordat de ander moet presenteren',
              'Nu niet: wacht tot jullie allebei rustig zijn',
            ],
            [
              'Een dag of twee na het voorval, onder vier ogen',
              'Een goed moment om het te bespreken',
            ],
            [
              'Een vaag “goed gedaan”',
              'Bouwt niets op, want niemand weet wat te herhalen',
            ],
            [
              'Een concreet compliment over je opening',
              'Bouwt krediet op voor een lastiger boodschap',
            ],
          ],
          why: 'Vlak voor een presentatie zit de ander vol spanning en komt je boodschap niet aan. Een dag later is er rust en weten jullie nog wat er gebeurde. En van een compliment leert iemand pas iets als hij weet wat hij goed deed.',
        },
        {
          kind: 'order',
          q: 'Een collega zegt na je presentatie: “Je verhaal was niet zo duidelijk.” Je wilt er iets van leren en hem niet afschrikken. Zet in volgorde wat je doet.',
          items: [
            'Hem bedanken dat hij het zegt',
            'Vragen op welk moment hij het kwijtraakte',
            'Later vertellen wat je hebt veranderd',
          ],
          why: 'Met een bedankje ga je niet in de verdediging en durft hij verder te praten. Door je vraag wordt “niet zo duidelijk” iets wat je kunt verbeteren. Hoort hij later dat je er iets mee deed, dan zegt hij het de volgende keer weer.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Je wilt na een workshop eerlijke feedback van een collega. Welke vraag is de beste?',
          options: [
            'Wat moet ik de volgende sessie anders doen?',
            'Hoe vond je de workshop gaan?',
            'Wat ging er volgens jou goed en wat minder goed?',
            'Vond je het een goede sessie?',
          ],
          answer: 'Wat moet ik de volgende sessie anders doen?',
          close: 'Wat ging er volgens jou goed en wat minder goed?',
          why: 'Eerlijk zijn over een ander is lastig. Een tip voor de volgende keer hoeft geen oordeel te zijn, dus die krijg je makkelijker, en je kunt er meteen iets mee. Vragen wat goed en minder goed ging, past bij iemand die je goed kent en vrijuit praat; anders krijg je vaak een beleefd antwoord.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De teamleider planning, je belangrijkste contactpersoon, levert de weekdata elke week twee dagen te laat aan, waardoor je voor je analyse nog maar één dag hebt vóór de review op donderdag. Je hebt er nog niks over gezegd.',
        ask: 'Hoe breng je het bij hem in?',
        model: 'Ik zou om tien minuten vragen en zeggen: “Mag ik iets praktisch aankaarten? De afgelopen drie weken (S) kwam de data op woensdag in plaats van maandag (G). Dan heb ik nog één dag tot de review op donderdag, en wordt de analyse dunner (I). Wat maakt maandag lastig?” Daarna zou ik samen met hem een oplossing zoeken, zoals een automatische export.',
        rubric: [
          'Gebruikt situatie, waarneembaar gedrag en impact',
          'Stelt een vraag over zijn kant in plaats van iets aan te nemen',
          'Gaat door naar een concrete, gezamenlijke oplossing',
        ],
        pushback: {
          lines: [
            '“Twee dagen, echt? Je krijgt de data toch? Ik heb wel grotere brandjes te blussen.”',
            '“Maandag is onmogelijk. Het systeem sluit de week pas dinsdagavond af.”',
          ],
          model: '“Snap ik, en ik krijg het ook, dank je. Die twee dagen maken uit omdat de analyse dan dun wordt. Als het systeem dinsdagavond sluit, verschuiven we de review naar vrijdag, of zetten we een automatische export op die woensdagochtend vroeg klaarstaat. Wat werkt voor jou beter?”',
          rubric: [
            'Erkent zijn werkdruk en de beperking van het systeem',
            'Benoemt de impact helder',
            'Stelt concrete opties voor en laat hem kiezen',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit hoe je feedback geeft aan iemand die hoger in rang is dan jij.',
      terms: [
        {
          term: 'SBI',
          def: 'Situatie, Gedrag (Behaviour), Impact: een opbouw voor feedback op basis van wat je waarnam.',
        },
        {
          term: 'Waarneembaar gedrag',
          def: 'Wat een camera zou opnemen, zonder interpretatie.',
        },
        {
          term: 'Feedbacksandwich',
          def: 'Kritiek tussen twee complimenten; veel trainers raden het af omdat mensen de complimenten niet meer geloven.',
        },
        {
          term: 'Feedback naar boven',
          def: 'Feedback aan iemand met meer senioriteit of macht dan jij.',
        },
        {
          term: 'Feedforward',
          def: 'Vragen om tips voor de volgende keer in plaats van het verleden te beoordelen (Marshall Goldsmith).',
        },
      ],
    },
    {
      id: 'pm.lead.candor',
      gist: 'Radical Candor is persoonlijk betrokken zijn en direct uitdagen tegelijk; alleen aardig of alleen hard mist telkens een van de twee.',
      title: 'Geven om en uitdagen: Radical Candor',
      pre: [
        {
          q: 'Er zit een fout in de analyse van een teamgenoot die je graag mag. Je zegt “ziet er goed uit” en verbetert de fout stilletjes zelf. Hoe noemt Kim Scott dit?',
          options: [
            'Radical Candor: je geeft om hem en zegt eerlijk wat er fout is',
            'Botte agressie: je zegt hard wat er fout is en geeft niet om hem',
            'Ruïneuze empathie: je geeft om hem, maar zegt niet wat er fout is',
            'Manipulatieve onoprechtheid: je geeft niet om hem en zegt ook niets',
          ],
          answer: 'Ruïneuze empathie: je geeft om hem, maar zegt niet wat er fout is',
          why: 'Je wilt hem niet kwetsen, en dat is aardig bedoeld. Maar hij weet nu niet dat er een fout in zat en maakt hem de volgende keer weer, misschien waar de klant bij is. Ruïneus betekent dan ook: het maakt meer kapot dan het goeddoet.',
        },
      ],
      parts: [
        {
          id: 'axes',
          title: 'Twee assen',
          teach: [
            'Radical Candor is een model van Kim Scott, die bij Google teams leidde en bij Apple les gaf, uit haar gelijknamige boek (2017). Het heeft twee assen: persoonlijk betrokken zijn (care personally: je laat zien dat de persoon je iets kan schelen) en direct uitdagen (challenge directly: je zegt wat niet werkt).\n\nAllebei hoog is Radical Candor: “Ik wil dat je donderdag goed overkomt, en je samenvattingsslide verstopt het belangrijkste resultaat.” Haar punt: betrokkenheid en uitdagen zijn geen tegenpolen; je hebt ze allebei tegelijk nodig.',
          ],
          why: [
            'Wie alleen uitdaagt, wordt niet gehoord, want de ander voelt zich aangevallen. Wie alleen betrokken is, zegt niets wat steekt. Pas samen kan de ander luisteren én iets veranderen.',
          ],
          simpler: [
            'Denk aan een fysiotherapeut die écht om je herstel geeft en ook zegt dat je oefening verkeerd gaat. Alleen vriendelijk helpt je niet, alleen streng schrikt je af. Samen werkt het.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'quadrants',
          title: 'De vier vakken',
          model: { id: 'pm.lead.candor.quadrants', after: 0 },
          teach: [
            'De andere drie vakken. Botte agressie (obnoxious aggression): uitdagen zonder betrokkenheid, het brute “dit is waardeloos”. Ruïneuze empathie (ruinous empathy): betrokken zonder uit te dagen, zodat iemand nooit hoort wat hem tegenhoudt. Manipulatieve onoprechtheid (manipulative insincerity): geen van beide, zoals iemand in zijn gezicht prijzen en achter zijn rug bekritiseren.\n\nScott zegt dat de meeste mensen falen door ruïneuze empathie, niet door agressie. Junioren die aardig gevonden willen worden, en nieuwe teamcaptains, hebben er extra last van.',
          ],
          why: [
            'Wie bang is voor de relatie, kiest de beleefde weg en verzwijgt wat niet werkt. Daarom is ruïneuze empathie de vaakste fout: het voelt aardig, en de ander hoort nooit wat tegenhoudt.',
          ],
          simpler: [
            'Denk aan een verkoper in een kledingwinkel als je een jas past. Zegt die “mooi!” terwijl de mouwen te kort zijn, dan is dat vriendelijk maar nutteloos. Zegt de verkoper “lelijk” zonder uitleg, dan doet het pijn. Vriendelijk én eerlijk helpt.',
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'order',
          title: 'Eerst kritiek vragen',
          teach: [
            'Haar volgorde: eerst om kritiek vragen, dan lof geven, dan kritiek geven. Eerst vragen laat zien dat je het kunt hebben: “Wat is één ding dat ik kan doen waardoor samenwerken met mij makkelijker wordt?” Verdraag dan de stilte. Beloon het antwoord, ook als het steekt.\n\nLof moet net zo concreet zijn als kritiek, met dezelfde opbouw als bij feedback: situatie, gedrag, impact. Kritiek geef je onder vier ogen, lof meestal in het openbaar, al houden sommige mensen daar niet van: vraag het.',
          ],
          why: [
            'Wie zelf kritiek vraagt en aanhoort, laat zien dat het niet gevaarlijk is. Daardoor durft de ander later ook kritiek te horen. Lof werkt alleen als de ander weet wat te herhalen, dus houd lof net zo concreet als kritiek.',
          ],
          simpler: [
            'Denk aan een chef-kok die begint met: “Wat moet ik anders doen om jullie te helpen?” Wie dat hoort, vertrouwt de chef bij de volgende aanwijzing. De chef toont dat kritiek ook de andere kant op mag.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'limits',
          title: 'Grenzen van het model',
          teach: [
            'Grenzen. Radical Candor is een praktijkmodel (practitioner framework): gebouwd op ervaring, met weinig wetenschappelijk getoetst onderzoek erachter. Scott zegt zelf dat het wordt misbruikt als vrijbrief om hard te zijn: mensen onthouden “radical” en vergeten “care”.\n\nCultuur telt ook. Op Nederlandse werkvloeren is directheid gewoon, dus het risico is dat je afglijdt naar botte agressie; bij sommige internationale collega’s komen dezelfde woorden veel harder aan. Tegenspreken naar boven vraagt extra tact: houd het bij het gezamenlijke doel.',
          ],
          why: [
            'Een model uit ervaring vat samen wat bij een ervaren coach werkte, niet wat uit toetsing in veel teams kwam. Cultuur verandert wat direct betekent: dezelfde zin kan als openheid of als aanval aankomen.',
          ],
          simpler: [
            'Denk aan een dieetboek dat een voedingsdeskundige schreef op basis van eigen ervaring. Het kan goed werken voor veel mensen, maar het is niet getoetst in grote onderzoeken, en wie het te letterlijk neemt, schiet door. Zo gaat het met Radical Candor.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'sentences',
          title: 'Zinnen naast elkaar',
          teach: [
            'Zinnen naast elkaar. Ruïneuze empathie: “Geeft niks, maak je geen zorgen.” Radical Candor: “Ik zeg het omdat ik wil dat dit bij de plantmanager landt: de slide heeft drie getallen en geen daarvan is het resultaat.”\n\nTypische valkuil: elke harde opmerking “eerlijk” noemen. De toets is niet hoe direct jij was, maar of de ander het kon horen en ermee aan de slag kon. Een scherpe vraag voordat je iets zegt: weet hij dat ik aan zijn kant sta?',
          ],
          why: [
            'Of kritiek werkt, beslist de ontvanger: kan die het horen en ermee aan de slag? Hard klinken en gelijk hebben is dus geen maat. Laten merken dat je aan de kant van de ander staat, maakt het hoorbaar.',
          ],
          simpler: [
            'Denk aan een routebeschrijving. “Je bent verdwaald” helpt niemand; “bij de kerk had je linksaf gemoeten” helpt wel. Het gaat erom of de ander er iets mee kan, niet hoe streng je klinkt.',
          ],
          example: {
            kind: 'worked',
            text: 'Je bent captain van je eigen consultancyteam. Sanne, een collega, stuurt klantrapporten vol typefouten. Je mag haar graag, zegt al weken niks en verbetert ze stilletjes. Dat is ruïneuze empathie.\n\nEerst vraag je zelf om kritiek in jullie wekelijkse één-op-één: “Wat kan ik beter doen als captain?” Je luistert en bedankt haar.\n\nDan de uitdaging, met je betrokkenheid hardop gezegd: “Ik wil dat je rapporten de waardering krijgen die je analyse verdient. In de laatste drie rapporten (S) stonden steeds vijf tot tien typefouten (G); de plantmanager zei er iets over tegen mij (I). Wat zou helpen?”\n\nZij stelt voor dat iemand anders elk rapport vóór verzending leest. Jullie spreken af een maand elkaars rapporten na te lezen.',
          },
          ask: [
            'r6',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Waarom heeft niemand me dit drie maanden geleden verteld?”',
      recall: [
        {
          q: 'Een leidinggevende wil goede feedback geven. Volgens Kim Scott moet je daarvoor twee dingen tegelijk doen. Samen noemt ze dat Radical Candor. Welke twee zijn dat?',
          hint: 'Een as is iets waar je meer of minder van kunt hebben. Welke twee maken of breken feedback?',
          options: [
            'Snel feedback geven en dat zo vaak mogelijk doen',
            'Om de ander geven en eerlijk zeggen wat beter kan',
            'Prijzen waar anderen bij zijn en kritiek geven onder vier ogen',
            'Open zijn over jezelf en nieuwsgierig zijn naar de ander',
          ],
          answer: 'Om de ander geven en eerlijk zeggen wat beter kan',
          why: 'Alleen aardig zijn helpt niet, want dan hoort de ander niet wat er fout gaat. Alleen eerlijk zijn voelt als een aanval. Weet de ander dat je het goed met hem meent, dan kan hij ook iets lastigs van je aannemen.',
        },
        {
          q: 'Een teamleider zegt tegen een medewerker: “Goed werk!” Daarna klaagt hij bij anderen dat het werk slecht was. Hoe noemt Kim Scott dit gedrag?',
          options: [
            'Botte agressie: hij is wel eerlijk, maar hij geeft niet om de ander',
            'Ruïneuze empathie: hij geeft om de ander, maar hij is niet eerlijk',
            'Radical Candor: hij geeft om de ander en hij is ook eerlijk tegen hem',
            'Manipulatieve onoprechtheid: hij is niet eerlijk en geeft niet om hem',
          ],
          answer: 'Manipulatieve onoprechtheid: hij is niet eerlijk en geeft niet om hem',
          why: 'Tegen de medewerker is hij niet eerlijk. En wie om iemand geeft, klaagt niet achter zijn rug. Het compliment is dus vooral makkelijk voor hemzelf. Hoort de medewerker het later, dan gelooft hij geen compliment meer.',
        },
        {
          q: 'Je bent net leidinggevende. Je wilt dat mensen in je team elkaar eerlijk zeggen wat beter kan, maar niemand doet dat nog. Waar begin je volgens Kim Scott mee?',
          options: [
            'Vragen wat jij zelf beter kunt doen',
            'Iemand meteen zeggen wat beter kan',
            'Iemand prijzen om wat goed ging',
            'Het team uitleggen hoe feedback werkt',
          ],
          answer: 'Vragen wat jij zelf beter kunt doen',
          why: 'Jij bent de baas, dus voor hen is het spannend. Vraag je er zelf om en word je niet boos, dan zien ze dat het veilig is. Geef je eerst zelf kritiek, dan leren ze vooral dat ze moeten oppassen.',
        },
        {
          q: 'Na een training over Radical Candor, eerlijke feedback geven, zegt een collega: “Mooi, voortaan zeg ik gewoon waar het op staat.” Wat is de beste reactie?',
          options: [
            '“Goed zo, want eerlijk zijn is waar het om draait.”',
            '“Doe het wel onder vier ogen, en niet in het overleg.”',
            '“Merkt de ander dan ook dat je om hem geeft?”',
            '“Begin je feedback dan wel met een compliment.”',
          ],
          answer: '“Merkt de ander dan ook dat je om hem geeft?”',
          why: 'Hij heeft de helft onthouden. Zonder dat de ander merkt dat je aan zijn kant staat, blijft er botheid over. Kim Scott, die het bedacht, waarschuwt daar zelf voor. Onder vier ogen is ook goed advies, maar bot zijn kan daar net zo goed. Het model komt uit ervaring, niet uit onderzoek.',
        },
        {
          kind: 'all',
          q: 'Een teamlid maakte een sterk rapport met twee slordige fouten. Je volgt de aanpak van Kim Scott, die schreef over eerlijke feedback. Welke regels passen daarbij? Kies alle juiste antwoorden.',
          options: [
            'Kritiek geef je voor de hele groep, zodat iedereen ervan leert',
            'Kritiek geef je onder vier ogen',
            'Lof moet net zo concreet zijn als kritiek',
            'Lof houd je algemeen, zodat niemand zich buitengesloten voelt',
          ],
          answers: [
            'Kritiek geef je onder vier ogen',
            'Lof moet net zo concreet zijn als kritiek',
          ],
          why: 'Kritiek hoort bij een gesprek onder vier ogen. Lof werkt als de ander precies hoort wat goed was; algemene lof laat hem niets herhalen.',
        },
        {
          kind: 'match',
          q: 'De presentatie van een collega duurde veel te lang. Vier mensen reageren. Kim Scott let op twee dingen: geef je om de ander, en durf je eerlijk te zijn? Welke reactie hoort bij elke naam?',
          pairs: [
            [
              'Botte agressie',
              'Zegt waar iedereen bij is dat het saai was en loopt weg',
            ],
            [
              'Ruïneuze empathie',
              'Vindt hem zielig en zegt daarom alleen dat het goed ging',
            ],
            [
              'Manipulatieve onoprechtheid',
              'Prijst hem om zelf aardig te lijken en lacht er later om met anderen',
            ],
            [
              'Radical Candor',
              'Zegt hem apart dat het te lang was en helpt met inkorten',
            ],
          ],
          why: 'Wie het bot zegt en wegloopt, is eerlijk maar geeft niet om hem. Wie hem spaart, geeft om hem maar is niet eerlijk: zo houdt hij de volgende keer weer een te lang verhaal. Wie prijst en later lacht, doet geen van beide. Alleen wie het hem apart zegt en helpt, doet het allebei.',
        },
        {
          q: 'Je hebt een collega eerlijk gezegd dat zijn presentatie te vol was, en je zei erbij dat je hem wilt helpen. Waaraan merk je het best dat je feedback gelukt is?',
          options: [
            'Hij vertelt welke slides hij er de volgende keer uit laat',
            'Hij bedankt je, en zegt dat hij het fijn vond',
            'Hij luistert naar je feedback en blijft rustig',
            'Je hebt gezegd wat je wilde, zonder eromheen te draaien',
          ],
          answer: 'Hij vertelt welke slides hij er de volgende keer uit laat',
          why: 'Je doet het om hem te helpen, dus telt wat hij ermee kan. Bedanken is beleefd, maar misschien heeft hij niet begrepen wat je bedoelde. En rustig luisteren kan ook betekenen dat hij boos is. Vraag dus gerust: “Wat neem je hiervan mee?”',
        },
      ],
      practice: [
        {
          q: 'Een collega levert een rapport met een duidelijke rekenfout op de samenvattingspagina. Wat is de beste manier om het te zeggen?',
          kind: 'best',
          options: [
            'Zeggen dat je wilt helpen, de fout aanwijzen en vragen wat hij nodig heeft',
            'De fout zelf verbeteren, en hem dat na afloop laten weten',
            'Eerst drie sterke punten van het rapport noemen, en dan de fout',
            'De fout concreet aanwijzen, en vragen of hij die vandaag verbetert',
          ],
          answer: 'Zeggen dat je wilt helpen, de fout aanwijzen en vragen wat hij nodig heeft',
          close: 'De fout concreet aanwijzen, en vragen of hij die vandaag verbetert',
          why: 'Zeg je erbij dat je wilt helpen, dan kan hij het horen en er iets mee doen: dat is Radical Candor. Alleen de fout aanwijzen is genoeg als hij al weet dat je aan zijn kant staat. Verbeter je het zelf, dan leert hij niets. En na drie complimenten wacht hij op de “maar”.',
        },
      ],
      situation: {
        scene: 'Bij een kunststofverwerker vraagt de projectleider van de klant, Bas, je na een workshop: “Eerlijk, hoe deed ik het?” Hij praatte zo’n 40 van de 60 minuten; de operators zeiden bijna niks.',
        ask: 'Wat zeg je?',
        model: 'Ik zou beginnen met iets wat waar en concreet goed ging, en dan de uitdaging, met je betrokkenheid hardop gezegd: “Je vroeg om eerlijk, dus hier komt het, omdat ik wil dat de operators hier eigenaar van worden. Je sprak zo’n 40 van de 60 minuten, en na de eerste ronde zeiden de operators weinig. Zullen we volgende keer afspreken dat jij de eerste vraag stelt en dan tien minuten inhoudt?”',
        rubric: [
          'Laat zien dat hij om hem geeft en zegt waarom hij het vertelt',
          'Daagt direct uit met waarneembare feiten',
          'Sluit af met een concreet voorstel',
        ],
        pushback: {
          lines: [
            '“Veertig minuten? Dat kan niet kloppen. En iemand moet toch sturen.”',
            '“De operators praten toch nooit. Zo zijn ze nou eenmaal.”',
          ],
          model: '“Het zat er dichtbij; ik heb het getimed omdat ik het zelf ook wilde weten. Je hebt gelijk dat iemand moet sturen, en dat doe je goed in de opening. Daarna zijn de operators degenen die de lijn kennen. Zullen we volgende keer tien stille minuten proberen en kijken wat eruit komt?”',
          rubric: [
            'Blijft rustig bij de feiten',
            'Erkent wat hij goed doet',
            'Stelt een kleine proef voor',
          ],
        },
      },
      sayIt: 'Leg een nieuwe teamcaptain in 60 seconden Radical Candor uit, inclusief waarom “radical” niet hard betekent.',
      terms: [
        {
          term: 'Radical Candor',
          def: 'Tegelijk persoonlijk betrokken zijn en direct uitdagen (Kim Scott).',
        },
        {
          term: 'Ruïneuze empathie',
          def: 'Betrokken zijn zonder uit te dagen, zodat iemand nooit hoort wat hem tegenhoudt.',
        },
        {
          term: 'Botte agressie',
          def: 'Uitdagen zonder betrokkenheid: harde kritiek die mensen niet kunnen horen.',
        },
        {
          term: 'Manipulatieve onoprechtheid',
          def: 'Betrokkenheid noch uitdaging, zoals lof in je gezicht en kritiek achter je rug.',
        },
        {
          term: 'Praktijkmodel',
          def: 'Een model dat gebouwd is op iemands ervaring in plaats van getoetst in onderzoek.',
        },
      ],
    },
    {
      id: 'pm.lead.difficult',
      gist: 'Elk moeilijk gesprek is drie gesprekken: feiten, gevoel en identiteit; spreek over jouw impact, vraag naar zijn bedoeling en sluit af met een afspraak.',
      title: 'Moeilijke gesprekken',
      pre: [
        {
          q: 'Je hebt nog tien minuten om een moeilijk gesprek met een collega voor te bereiden. Wat bepaalt sterk hoe de rest van het gesprek loopt, terwijl mensen het vaak ter plekke verzinnen?',
          options: [
            'De feiten',
            'De openingszin',
            'De agenda',
            'De vergaderruimte',
          ],
          answer: 'De openingszin',
          why: 'Klinkt je begin als een verwijt, dan verdedigt de ander zich en luistert hij niet meer. Schrijf je eerste zin dus vooraf op. De feiten heb je ook nodig, maar die helpen pas als de ander luistert.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie gesprekken in één',
          model: { id: 'pm.lead.difficult.three', after: 0 },
          teach: [
            'Elk moeilijk gesprek is drie gesprekken tegelijk (Stone, Patton en Heen, Difficult Conversations, 1999).\n\nHet gesprek over wat er gebeurde: de feiten, wie gelijk heeft. Het gevoelsgesprek: boosheid, schaamte, gekwetstheid. Het identiteitsgesprek: wat zegt dit over mij? Ben ik competent? Word ik serieus genomen?\n\nOnder druk praat het identiteitsgesprek het hardst, zeker als je de jongste in de kamer bent. Je merkt het aan jezelf als de drang om gelijk te krijgen.',
          ],
          why: [
            'Onder het gesprek over de feiten lopen er twee andere. Het gevoel is er ook als je het niet zegt, en de vraag “ben ik wel goed?” zet mensen aan het verdedigen in plaats van het luisteren.',
          ],
          simpler: [
            'Denk aan een ruzie over de afwas. Het gaat over wie wat deed, over gekwetstheid en over de vraag of je als huisgenoot wel serieus wordt genomen. De afwas is het kleinste deel.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'prepare',
          title: 'Voorbereiden op papier',
          teach: [
            'Bereid het op papier voor; een kwartier is meestal genoeg.\n\nWat zag je? Wat is waarschijnlijk zijn verhaal? Wat voel je? Wat was jouw bijdrage: wat deed jij, of liet je liggen, waardoor dit mede ontstond? Het boek ruilt schuld in voor bijdrage, want schuld kijkt terug en bijdrage helpt je het op te lossen.\n\nWat wil je aan het eind: één concrete afspraak? Schrijf dan de eerste twee zinnen op en zeg ze hardop; bij de opening gaan de meeste gesprekken mis.',
          ],
          why: [
            'Schuld kijkt terug en maakt van de ander een tegenstander. Bijdrage vraagt wat jullie allebei deden of lieten liggen, en dat kun je samen oplossen. Opgeschreven zinnen vallen niet uit elkaar als de spanning stijgt.',
          ],
          simpler: [
            'Denk aan een speech op een bruiloft. Wie de openingszinnen opschrijft en hardop zegt, begint rustig. Wie het ter plekke bedenkt, struikelt vaak bij de start.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'open',
          title: 'Openen met het derde verhaal',
          teach: [
            'Open direct, met het “derde verhaal”: hoe een neutrale buitenstaander het verschil tussen jullie zou beschrijven. “Ik wil het hebben over de stilstanddata. We kijken er verschillend naar, en ik wil snappen hoe jij het ziet.”\n\nGeen lange aanloop; mensen voelen het aankomen en verkrampen. Over smalltalk verschillen de meningen: op een Nederlandse werkvloer is één zin genoeg, in sommige culturen is het overslaan onbeleefd. Open nooit per mail; de toon gaat verloren en standpunten verharden op papier.',
          ],
          why: [
            'De eerste woorden zetten de toon. Een opening die schuld geeft, brengt de ander in verdediging voordat die iets heeft gehoord. Een neutraal beeld van het verschil laat jullie samen kijken in plaats van tegen elkaar.',
          ],
          simpler: [
            'Denk aan een landmeter die een erfgrens opmeet. De landmeter zegt niet wie gelijk heeft, maar toont wat de kaart aanwijst. Zo praten de eigenaren aan weerszijden over dezelfde grond.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'impact',
          title: 'Impact tegenover bedoeling',
          teach: [
            'Blijf bij feiten en gevoelens. Scheid wat er gebeurde van wat jij ervan maakte. Benoem emoties als ze zichtbaar zijn: “Je klinkt gefrustreerd.”\n\nDan bedoeling tegenover impact: jouw impact ken jij, zijn bedoeling kent alleen hij. Beschuldig dus niet, maar vraag. “Ik denk niet dat je het zo bedoelde, maar het maakte het voor mij lastiger om mensen aan het praten te krijgen. Wat bedoelde je ermee?”',
          ],
          why: [
            'Je kent alleen je eigen ervaring. De bedoeling van de ander kun je niet zien, dus als je die aanneemt, beschuldig je. Vragen laat de ander uitleggen, en een benoemde emotie kan minder scherp worden.',
          ],
          simpler: [
            'Denk aan iemand die op je voet staat. Jij weet hoeveel het pijn doet, maar alleen de ander weet of het per ongeluk was. Zeg dus wat het met je deed en vraag wat de ander bedoelde.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'agree',
          title: 'Afsluiten met een afspraak',
          teach: [
            'Sluit af met een afspraak: wie doet wat wanneer, en hoe je het checkt. Zeg het hardop.\n\n“Dus jij stuurt het stilstandlogboek donderdag, en ik haal de vergelijking tussen de ploegen eruit. Kijken we er maandag samen naar?” Bevestig het dezelfde dag in twee zinnen.\n\nTypische valkuil: een goed gesprek, een warm gevoel, geen afspraak, en volgende week hetzelfde probleem. Een scherpe slotvraag: “Wat doen we vanaf morgen allebei anders?”',
          ],
          why: [
            'Zonder afspraak neemt ieder een eigen versie mee van wat besloten is. Wie wat wanneer hardop zeggen maakt het controleerbaar, en een bericht dezelfde dag legt de versie vast voordat die verschuift.',
          ],
          simpler: [
            'Denk aan een verhuisdag waarbij iedereen roept: “ik kom wel helpen”. Zonder afspraak over wie wat draagt, blijft de bus aan het eind vol met spullen die niemand pakte. Een afspraak zegt wie, wat en wanneer.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 3 bij een verpakkingsbedrijf. Henk, teamleider van in de vijftig, zei waar jij bij stond tegen zijn ploeg: “Deze consultant denkt na twee weken onze lijn te kennen.”\n\nJe analyse moet vrijdag af en je hebt zijn lijndata nog steeds nodig. Je voelde je hoofd rood worden en zei niks.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Plan vandaag of morgen twintig minuten alleen met hem. Bereid voor: de feiten (wat hij zei, data niet ontvangen), zijn waarschijnlijke verhaal (een buitenstaander die over zijn lijn oordeelt, zijn ploeg die de schuld krijgt), je gevoel (schaamte, irritatie) en je identiteitsval (willen bewijzen dat je het kunt). Doel: data uiterlijk woensdag en Henk die de analyse vóór vrijdag checkt.\n\nOpening: “Henk, ik wil het hebben over je opmerking van maandag en over de data, want ik heb je hulp nodig om dit goed te krijgen.” Dan: “Toen je dat zei waar de ploeg bij was, werd het voor mij lastiger om mensen aan het praten te krijgen. Wat zit erachter?”\n\nLuister. Sluit af met de afspraak.',
          },
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik wil het even over maandag hebben. Volgens mij zien we het niet hetzelfde, en ik wil horen hoe jij ernaar kijkt.”',
      recall: [
        {
          q: 'Stone en Heen zien in elk lastig gesprek drie gesprekken door elkaar lopen. Jij schiet steeds in de verdediging. Welk gesprek speelt dan vooral?',
          options: [
            'Het gesprek over wat er gebeurde: wie gelijk heeft over de feiten',
            'Het agendagesprek: wat er eerst besproken wordt',
            'Het planningsgesprek: wanneer jullie weer afspreken',
            'Het identiteitsgesprek: wat dit over jou zegt',
          ],
          answer: 'Het identiteitsgesprek: wat dit over jou zegt',
          why: 'Als je competentie op het spel lijkt te staan, ga je verdedigen in plaats van luisteren.',
        },
        {
          q: 'Jij en een collega zijn het oneens over de planning. Je wilt het gesprek beginnen zonder dat hij zich aangevallen voelt. Stone en Heen raden aan te openen met het “derde verhaal”. Wat doe je dan?',
          options: [
            'Vertellen wat iemand zou zien die geen partij kiest',
            'Vertellen hoe een eerdere klant zo’n gesprek heeft opgelost',
            'Vertellen hoe jij het ziet, zodat dat meteen duidelijk is',
            'Vertellen dat een andere collega het met jou eens is',
          ],
          answer: 'Vertellen wat iemand zou zien die geen partij kiest',
          why: 'Je zegt bijvoorbeeld: “We plannen dit allebei anders, en ik wil snappen waarom.” Daar kan hij ja op zeggen, want niemand krijgt de schuld. Begin je met jouw kant, dan gaat hij de zijne verdedigen.',
        },
        {
          q: 'Een collega zei in de stuurgroep dat jouw cijfers niet klopten. Daardoor ligt je project stil. Je gaat met hem praten en wilt geen ruzie. Wat is de beste opening?',
          options: [
            '“Mijn cijfers klopten wel. Waarom zei je dat waar de groep bij was?”',
            '“Door je opmerking ligt mijn project stil. Wat wilde je bereiken?”',
            '“Volgens mij wilde je mijn project tegenhouden. Heb ik dat goed?”',
            '“Wil jij de stuurgroep vertellen dat mijn project weer door kan?”',
          ],
          answer: '“Door je opmerking ligt mijn project stil. Wat wilde je bereiken?”',
          why: 'Wat zijn opmerking met jou deed, weet je zeker, dus dat mag je zeggen. Waarom hij het zei, weet je niet, dus dat vraag je. Vul je zijn bedoeling zelf in, dan gaat hij zich verdedigen. Begin je over wie gelijk heeft, dan ook. Misschien wilde hij alleen een fout voorkomen.',
        },
        {
          q: 'Het gesprek met je klant over zijn ploegleider was lastig maar open. Hoe sluit je het goed af?',
          options: [
            'Vragen hoe de klant op het gesprek terugkijkt',
            'Afspreken dat jullie er volgende week op terugkomen',
            'Hardop herhalen wie wat doet, en wanneer',
            'Hem bedanken, en zeggen dat je het gesprek waardeert',
          ],
          answer: 'Hardop herhalen wie wat doet, en wanneer',
          why: 'Zeg je niets hardop, dan denkt hij misschien dat jij het gesprek met de ploegleider voert, en jij dat hij het doet. “Jij praat donderdag met hem, ik bel je vrijdag” laat daar geen twijfel over. Bedanken is prettig en een nieuw moment is handig, maar dan weet nog niemand wat hij tot die tijd doet.',
        },
        {
          kind: 'all',
          q: 'Een klus met een collega liep mis. Je bespreekt het en begint met je eigen bijdrage: wat jij zelf deed of liet liggen. Welke zinnen passen daarbij? Kies alle juiste antwoorden.',
          options: [
            'Jij draagt de schuld dat de data te laat kwam',
            'Ik heb niet gezegd wanneer ik de data nodig had',
            'Jij had voor deze klus de data eerder moeten sturen',
            'Ik reageerde pas in het gesprek toen het al fout liep',
            'Het is jouw schuld dat dit misging',
          ],
          answers: [
            'Ik heb niet gezegd wanneer ik de data nodig had',
            'Ik reageerde pas in het gesprek toen het al fout liep',
          ],
          why: 'Vertel je eerst wat jij zelf had kunnen doen, dan durft de ander ook te zeggen wat er bij hem misging. Zinnen over wat de ander fout deed, geven hem de schuld. Dan gaat hij zich verdedigen en leren jullie weinig.',
        },
        {
          kind: 'order',
          q: 'Je had een lastig gesprek met een collega en wilt het goed afronden. Zet de stappen in de juiste volgorde.',
          items: [
            'Spreek af wie wat wanneer doet',
            'Spreek af hoe je het controleert',
            'Bevestig het dezelfde dag in twee regels',
          ],
          why: 'Eerst de afspraak, dan de controle en dan de bevestiging: zo ligt vast wat jullie allebei hebben gehoord.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een planner antwoordt op je vraag met een zucht en kortaf: “Dit weer.” Wat is de beste reactie?',
          options: [
            '“Je klinkt gefrustreerd. Wat speelt er op dit moment?”',
            '“Ik snap dat het druk is, maar ik heb de data echt nodig.”',
            '“Zal ik deze vraag dan aan een andere planner stellen?”',
            '“Ik zie dat het niet uitkomt. Ik kom morgen terug.”',
          ],
          answer: '“Je klinkt gefrustreerd. Wat speelt er op dit moment?”',
          close: '“Ik snap dat het druk is, maar ik heb de data echt nodig.”',
          why: 'De zucht zegt dat er iets speelt, en je weet nog niet wat. Benoem je dat, dan voelt de planner zich gehoord en hoor je de reden. Begrip tonen en je vraag herhalen is goed als je weet dat het alleen drukte is. Loop je weg, dan zucht hij morgen weer.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Een senior planner heeft tegen je projectleider gezegd dat “die jonge consultant” de tijd van de planners verspilt met vragen. Je hoort het via via. Je hebt de planners nog twee weken nodig.',
        ask: 'Hoe pak je het aan?',
        model: 'Ik zou direct naar de planner gaan in plaats van het via anderen te laten lopen. “Ik hoorde dat je vindt dat mijn vragen te veel tijd van de planners kosten. Dat hoor ik liever van jou zelf, want ik heb hun input nog twee weken nodig. Wat zou beter werken?” Daarna zou ik iets concreets afspreken, zoals één vast halfuur per week, en dat per mail bevestigen.',
        rubric: [
          'Gaat direct naar de persoon in plaats van via anderen',
          'Opent neutraal en vraagt naar zijn kijk',
          'Sluit af met een concrete afspraak over hoe jullie samenwerken',
        ],
        pushback: {
          lines: [
            '“Ja, dat heb ik gezegd. Jouw vragen kosten uren en we zien nooit wat ermee gebeurt.”',
            '“We hebben werk te doen. Nog twee weken zo is te veel.”',
          ],
          model: '“Fijn dat je het direct zegt; ik hoor het liever van jou. Je hebt gelijk dat je nog niks terug hebt gezien. Vrijdag laat ik zien wat jullie antwoorden tot nu toe hebben opgeleverd. De komende twee weken: één vast halfuur per week, en ik neem mijn vragen mee in een lijstje.”',
          rubric: [
            'Erkent de kritiek zonder zich te verdedigen',
            'Maakt duidelijk dat de input van de planners nodig blijft',
            'Stelt een concrete, lichtere werkwijze voor en laat resultaat zien',
          ],
        },
      },
      sayIt: 'Leg een vriend in 60 seconden uit hoe je een gesprek voorbereidt dat je liever uit de weg gaat.',
      terms: [
        {
          term: 'Drie gesprekken',
          def: 'Wat er gebeurde, gevoelens en identiteit: alle drie spelen in elk moeilijk gesprek (Stone, Patton en Heen).',
        },
        {
          term: 'Identiteitsgesprek',
          def: 'De vraag in je hoofd wat dit over jou zegt: ben ik competent, word ik serieus genomen?',
        },
        {
          term: 'Bijdrage',
          def: 'Wat elke kant deed of liet liggen waardoor het probleem mede ontstond; in plaats van schuld.',
        },
        {
          term: 'Derde verhaal',
          def: 'De situatie beschrijven zoals een neutrale buitenstaander dat zou doen, als opening.',
        },
        {
          term: 'Bedoeling tegenover impact',
          def: 'Over het effect op jou mag jij praten; zijn bedoeling is aan hem, dus daar vraag je naar.',
        },
      ],
    },
    {
      id: 'pm.lead.triggers',
      gist: 'De ontvanger bepaalt of feedback werkt: herken de waarheids-, relatie- en identiteitstrigger en begrijp eerst, voordat je kiest wat je ermee doet.',
      title: 'Feedback die je raakt',
      pre: [
        {
          kind: 'best',
          q: 'Een senior partner noemt je workshop “chaotisch”. “Zie het als een tip,” zegt hij. Jij vond dat het goed ging en hebt geen idee waar hij op doelt. Wat is de beste eerste vraag?',
          options: [
            '“Vonden de andere deelnemers dat ook, denkt u?”',
            '“Wat had ik volgens u anders moeten aanpakken?”',
            '“Op welk moment zag u dat, en wat gebeurde er?”',
            '“Is dit een tip, of weegt het mee in mijn beoordeling?”',
          ],
          answer: '“Op welk moment zag u dat, en wat gebeurde er?”',
          close: '“Wat had ik volgens u anders moeten aanpakken?”',
          why: '“Chaotisch” kan van alles zijn: te veel onderwerpen, of een zaal die door elkaar praat. Vraag eerst wat hij zag, dan pas wat er anders moet. Dat laatste is de beste vraag als je de situatie al herkent. Zo begin je volgens Stone en Heen met begrijpen in plaats van oordelen.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie triggers',
          model: { id: 'pm.lead.triggers.three', after: 0 },
          teach: [
            'Douglas Stone en Sheila Heen, twee van de auteurs van Difficult Conversations, schreven Thanks for the Feedback (2014) over de kant van de ontvanger. Hun stelling: de ontvanger, niet de gever, bepaalt of feedback tot verandering leidt.\n\nZe noemen drie triggers die het blokkeren. De waarheidstrigger (truth trigger): “dat klopt niet”. De relatietrigger (relationship trigger): “wie ben jij om mij dat te vertellen?” De identiteitstrigger (identity trigger): “dit betekent dat ik slecht ben in mijn werk”. Elk ervan laat je discussiëren in plaats van leren.',
          ],
          why: [
            'Mensen beschermen wat ze geloven over zichzelf en over de ander. Feedback die daartegen botst, roept een afweer op die sneller is dan nadenken: “onwaar”, “wie ben jij” of “ik ben slecht”. Daardoor discussieer je in plaats van te leren.',
          ],
          simpler: [
            'Denk aan een slagboom bij een parkeerterrein. Bij “dat klopt niet”, “wie ben jij” of “dan ben ik slecht” gaat de slagboom dicht en komt de boodschap er niet in. Pas als de slagboom open is, kan feedback binnen.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'truth',
          title: 'De waarheidstrigger',
          teach: [
            'Tegen de waarheidstrigger: eerst begrijpen, dan oordelen. Feedback komt vaak als vaag etiket: “chaotisch”, “nog niet senior genoeg”. Vraag waar het vandaan komt (wat zag je?) en waar het naartoe gaat (wat zou jij in plaats daarvan doen?). Vaak klopt het etiket niet en de data eronder wel.\n\nZoek je blinde vlek (blind spot): wat anderen aan je zien en jij niet, zoals je gezicht als je het ergens niet mee eens bent. Vraag: “Wat doe ik waarmee ik mezelf in de weg zit?”',
          ],
          why: [
            'Een etiket is een conclusie zonder de waarneming eronder. Vraag wat de ander zag, dan kun je die waarneming toetsen. Je blinde vlek zie je zelf niet.',
          ],
          simpler: [
            'Denk aan een rookmelder die afgaat terwijl je alleen een boterham roostert. Het alarm klopt niet, maar wijst wel ergens naar: te veel hitte bij het aanrecht. Vraag wat de melder zag, voordat je de knop indrukt.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'switch',
          title: 'Spoorwisselen en identiteit',
          teach: [
            'Tegen de relatietrigger: let op spoorwisselen (switchtracking). Hij zegt “je rapport was te laat”; jij antwoordt “jij stuurt de data nooit op tijd”. Misschien is allebei waar, maar nu zijn er twee onderwerpen en wordt geen van beide opgelost. Benoem het: “Laten we jouw punt over het rapport afmaken, daarna wil ik het over de data hebben.”\n\nTegen de identiteitstrigger: zie jezelf als iemand die nog leert, niet als een af product. Een oordeel over één overleg is geen oordeel over jou.',
          ],
          why: [
            'Een klacht terugspelen verschuift de aandacht van het punt naar de afzender, en dan wordt geen van beide opgelost. Elk punt apart afmaken houdt het gesprek bij het onderwerp. Een oordeel over één overleg zegt niets over wie je bent.',
          ],
          simpler: [
            'Denk aan pingpongen. Op “je rapport was laat” slaat de ander terug met “jouw data ook”. Daarna gaat de bal heen en weer en het oorspronkelijke punt wordt nooit afgemaakt. Maak elk punt af voordat je het volgende speelt.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'kinds',
          title: 'Waardering, coaching, beoordeling',
          teach: [
            'Drie soorten feedback: waardering (appreciation: “ik zie je, dank je”), coaching (“zo kun je het beter doen”) en beoordeling (evaluation: “hier sta je”). Stone en Heen zien dat mensen vaak om het ene vragen en het andere krijgen: je wilde coaching en kreeg een cijfer. Die mismatch veroorzaakt veel van de pijn.\n\nVraag het expliciet: “Is dit coaching of een beoordeling?” Een beoordeling overstemt coaching meestal, dus vraag na een beoordelingsgesprek op een andere dag om het coachingsdeel.',
          ],
          why: [
            'Waardering, coaching en beoordeling dienen elk iets anders: gezien worden, leren, en weten waar je staat. Krijg je het ene terwijl je om het andere vroeg, dan blijft je vraag onbeantwoord. Een beoordeling overstemt een tip.',
          ],
          simpler: [
            'Denk aan een hardloper die sneller wil worden en alleen een eindtijd hoort. Een tijd zegt hoe je ervoor staat, niet hoe het beter kan. Vraag vooraf welk soort antwoord je wilt.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'decide',
          title: 'Begrijpen, dan kiezen',
          teach: [
            'Je hoeft niet alle feedback over te nemen. Als je het begrepen hebt, beslis je: proberen, een deel proberen, of het met dank afwijzen. “Ik snap waarom je het voorstelt; ik blijf openen met de data, omdat de operators daarop reageren.”\n\nTypische valkuil: om feedback vragen en je dan verdedigen, waardoor mensen leren dat het geen zin heeft. Een scherpe vraag: wat in deze feedback zou kunnen kloppen?',
          ],
          why: [
            'Begrijpen komt vóór kiezen: pas als je weet wat de ander zag, kun je beoordelen of het klopt. Wie zich verdedigt na een vraag om feedback, leert de ander dat vragen geen zin heeft.',
          ],
          simpler: [
            'Denk aan een architect die commentaar op een schets krijgt. De architect hoort alles aan, neemt over wat klopt en laat de rest met een bedankje liggen. Begrijpen gaat vooraf aan kiezen.',
          ],
          example: {
            kind: 'faded',
            text: 'Na de stuurgroep bij een zuivelfabriek zegt je engagement manager, de senior consultant die de klantrelatie leidt: “Je bent nog niet senior genoeg voor de directie. Je zwakt alles af.” Je wordt warm: je hebt je goed voorbereid, en hij onderbrak je twee keer, waardoor je onzeker overkwam.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Benoem de triggers bij jezelf: identiteit (“ik ben niet goed genoeg”), relatie (“hij onderbrak mij”) en waarheid (“ik had me goed voorbereid”). Begrijp dan voordat je oordeelt: “Wat zag je waardoor het niet senior overkwam? Hoe had senior eruitgezien?” Zegt hij “je zei zes keer ‘misschien’”, dan is dat data.\n\nBewaar je eigen punt voor later om spoorwisselen te voorkomen: “Ik wil het ook over de onderbrekingen hebben, maar eerst jouw punt.” Vraag of dit coaching of een beoordeling was. Beslis dan wat je probeert: geen voorbehoud meer bij de feiten.',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dank je. Heb je een voorbeeld, zodat ik weet wat ik moet veranderen?”',
      recall: [
        {
          q: 'Een manager geeft je feedback en je denkt: “Wie is hij om mij dat te vertellen? Hij staat nooit op de vloer.” Stone en Heen noemen drie redenen waarom mensen feedback afwijzen. Welke past hier?',
          options: [
            'Het gaat om de inhoud: je vindt dat het niet klopt',
            'Het gaat om jezelf: je voelt je als mens onderuitgehaald',
            'Het gaat om de gever: je neemt het van hem niet aan',
            'Het gaat om het moment: je was er niet klaar voor',
          ],
          answer: 'Het gaat om de gever: je neemt het van hem niet aan',
          why: 'Je denkt niet na over wat hij zei, alleen over wie het zei. Dat noemen Stone en Heen de relatietrigger. Vraag jezelf af: had ik hier iets aan gehad als een goede collega het zei? Dan kun je de inhoud apart bekijken.',
        },
        {
          q: 'Een collega zegt: “Je rapporten zijn steeds te laat.” Jij antwoordt: “De jouwe zijn nog later.” Wat gaat er mis in dit gesprek?',
          options: [
            'Er liggen nu twee klachten op tafel, en geen van beide wordt besproken',
            'De collega geeft een oordeel, terwijl jij om een tip had gevraagd',
            'De collega ziet niet hoe zijn eigen werk op andere mensen overkomt',
            'Je herhaalt wat de collega zegt, en daardoor voelt hij zich niet serieus genomen',
          ],
          answer: 'Er liggen nu twee klachten op tafel, en geen van beide wordt besproken',
          why: 'Misschien heb je gelijk over zijn rapporten. Maar nu praat hij over jouw rapporten en jij over de zijne. Stone en Heen noemen dat spoorwisselen. Bespreek eerst die van jou, en zeg dat je het daarna ook over de zijne wilt hebben.',
        },
        {
          q: 'Je wilde weten hoe je het volgende project beter aanpakt, maar kwam terug met een cijfer. Wat is volgens Stone en Heen het probleem?',
          options: [
            'Een blinde vlek: je ziet niet hoe je werk overkomt',
            'Een identiteitstrigger: de gever voelde zijn eigen rol bedreigd',
            'Spoorwisselen: de gever stapte over op zijn eigen klacht',
            'Een mismatch: jij wilde coaching en hij gaf een beoordeling',
          ],
          answer: 'Een mismatch: jij wilde coaching en hij gaf een beoordeling',
          why: 'Een cijfer zegt hoe je het deed, maar niet wat je de volgende keer anders kunt doen. De gever wist niet dat je dat wilde weten. Zeg het dus vooraf: “Ik zoek geen cijfer, maar één tip voor het volgende project.”',
        },
        {
          q: 'Je manager vindt dat je in overleggen meer moet zeggen. Je hebt doorgevraagd en begrijpt wat hij bedoelt, maar je bent het er maar half mee eens. Wat kun je dan het best doen?',
          options: [
            'Het een maand helemaal zo doen, en dan kijken of het werkt',
            'Proberen wat je nuttig vindt, en zeggen wat je niet doet',
            'Nog eens uitleggen waarom je stil bent, tot hij je begrijpt',
            'Je manager bedanken, en er pas op terugkomen als hij ernaar vraagt',
          ],
          answer: 'Proberen wat je nuttig vindt, en zeggen wat je niet doet',
          why: 'Goed luisteren betekent niet dat je alles moet doen wat een ander zegt. Je begrijpt het nu, dus je kunt zelf kiezen. Vertel wel wat je kiest en waarom. Zeg je alleen dank je, dan denkt hij straks dat je niet geluisterd hebt.',
        },
        {
          kind: 'all',
          q: 'Een collega noemt je analyse “te theoretisch” en je denkt meteen: dat klopt niet (de waarheidstrigger). Wat helpt dan? Kies alle juiste antwoorden.',
          options: [
            'Vragen wat de collega zag waardoor het zo overkwam',
            'Het etiket meteen weerleggen met je voorbereiding',
            'Vragen hoe het er volgens de collega anders uit had gezien',
            'Het etiket accepteren en beloven de analyse minder theoretisch te maken',
            'Vragen wat de collega bij jou ziet en jij zelf niet',
          ],
          answers: [
            'Vragen wat de collega zag waardoor het zo overkwam',
            'Vragen hoe het er volgens de collega anders uit had gezien',
            'Vragen wat de collega bij jou ziet en jij zelf niet',
          ],
          why: 'Vraag waar het etiket vandaan komt en waar het heen moet. Misschien ziet je collega iets wat jij zelf niet ziet (je blinde vlek). Meteen weerleggen of zomaar accepteren laat de waarneming eronder liggen.',
        },
        {
          kind: 'match',
          q: 'Feedback kan drie dingen doen: je bedanken, je beter maken of je beoordelen. Weet je welke je krijgt, dan begrijp je hem beter. Koppel elke soort aan een zin die erbij past.',
          pairs: [
            [
              'Waardering',
              '“Fijn dat je gisteren bent gebleven, dank je”',
            ],
            [
              'Coaching',
              '“Begin de volgende keer met je conclusie”',
            ],
            [
              'Beoordeling',
              '“Je haalt dit jaar een 7 van de 10”',
            ],
          ],
          why: 'Met een bedankje laat iemand zien dat hij je inzet ziet. Een tip geeft je iets om de volgende keer te doen. Een cijfer zegt hoe je ervoor staat. Wil je een tip en krijg je een cijfer, vraag dan apart om die tip.',
        },
      ],
      practice: [
        {
          q: 'Na een beoordelingsgesprek wil je weten wat je concreet kunt verbeteren. Wat is de beste volgende stap?',
          options: [
            'Op een andere dag vragen wat je de volgende keer anders kunt doen',
            'Meteen vragen waarom je beoordeling niet een stap hoger is',
            'Het verslag thuis nalezen en zelf kiezen wat je gaat verbeteren',
            'Een collega vragen of hij de beoordeling terecht vindt',
          ],
          answer: 'Op een andere dag vragen wat je de volgende keer anders kunt doen',
          why: 'Zolang je met het oordeel bezig bent, hoor je tips niet goed. Op een andere dag wel. Vraag je meteen naar het cijfer, dan gaat het gesprek daarover. En in de beoordeling staat hoe je het deed, maar meestal niet hoe het beter kan: dat weet degene die je zag werken.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder zegt het hoofd planning in je evaluatie: “Je analyse was goed, maar je was slecht bereikbaar en je updates kwamen onregelmatig.” Jij weet dat je avonden voor dit project hebt gewerkt.',
        ask: 'Hoe reageer je op dat moment?',
        model: '“Dank je dat je het eerlijk zegt.” Dan zou ik proberen het te begrijpen: “Heb je een voorbeeld van een moment waarop je me niet kon bereiken? En welk ritme had voor jou gewerkt?” Over de avonden zou ik nu niet beginnen. Aan het eind: “Dus een vaste update elke vrijdag en antwoord binnen een dag. Dat doe ik in de volgende fase.”',
        rubric: [
          'Bedankt hem en houdt de verdediging in',
          'Vraagt om voorbeelden en wat hij in plaats daarvan wil',
          'Sluit af met een concrete verandering',
        ],
        pushback: {
          lines: [
            '“Ik heb geen tijd om voorbeelden op te sommen. Je weet best wat ik bedoel.”',
            '“Eerlijk gezegd voelde het alsof wij niet je prioriteit waren.”',
          ],
          model: '“Terecht, één voorbeeld is genoeg: was het de week voor de review? Dan zie ik het patroon. En ik hoor dat het voelde alsof jullie geen prioriteit waren; dat is het tegenovergestelde van wat ik wil. Vaste update op vrijdag, antwoord binnen een dag. Zullen we het over een maand checken?”',
          rubric: [
            'Blijft vragen zonder te pushen',
            'Erkent het gevoel achter de opmerking',
            'Belooft een concrete verandering die hij kan checken',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit hoe je omgaat met feedback die je oneerlijk vindt.',
      terms: [
        {
          term: 'Waarheidstrigger',
          def: 'Feedback afwijzen omdat het niet lijkt te kloppen, voordat je begrijpt waar het op gebaseerd is (Stone en Heen).',
        },
        {
          term: 'Relatietrigger',
          def: 'Reageren op wie de feedback geeft in plaats van op wat hij zegt.',
        },
        {
          term: 'Identiteitstrigger',
          def: 'Feedback die je beeld van jezelf aan het wankelen brengt, zodat je gaat verdedigen in plaats van leren.',
        },
        {
          term: 'Spoorwisselen',
          def: 'Op feedback reageren met een eigen klacht, zodat er twee onderwerpen lopen en geen van beide wordt opgelost.',
        },
        {
          term: 'Blinde vlek',
          def: 'Iets wat anderen aan je zien en jij zelf niet.',
        },
      ],
    },
    {
      id: 'pm.lead.listen',
      gist: 'Luister onder druk: spiegel eerst terug, parafraseer, stel open vragen en laat een stilte vallen voordat je antwoordt.',
      title: 'Luisteren onder druk',
      pre: [
        {
          q: 'Een plantmanager snauwt: “Dit project kost mijn mensen uren die we niet hebben.” Wat is de sterkste eerste reactie?',
          options: [
            'De voordelen van het project uitleggen voordat hij bozer wordt',
            'Laten zien dat de uren binnen de planning vallen',
            '“Uren die jullie niet hebben. Waar gaan ze nu in zitten?”',
            'Zeggen dat je zijn zorg begrijpt en meteen een oplossing voorstellen',
          ],
          answer: '“Uren die jullie niet hebben. Waar gaan ze nu in zitten?”',
          why: 'Je herhaalt zijn eigen woorden, dus hij merkt dat je luistert. Met je vraag hoor je waar het knelt. Leg je meteen uit dat de uren kloppen, of kom je met een oplossing, dan antwoord je op iets wat je nog niet kent.',
        },
      ],
      parts: [
        {
          id: 'more',
          title: 'MORE: de eerste vier letters',
          teach: [
            'Actief luisteren, een term van de psychologen Carl Rogers en Richard Farson (1957), betekent luisteren om te begrijpen, niet om te antwoorden. MORE PIES komt uit de crisisonderhandeling (crisis negotiation). Hier een versie voor adviesgesprekken.\n\nMood: lees de sfeer in de kamer vóór de inhoud. Open vragen: wat en hoe, geen ja of nee; met een open vraag vertelt de ander het verhaal. Reflecteren: geef het gevoel terug. Empathie: laat zien dat je snapt waarom het ertoe doet.',
          ],
          why: [
            'Wie de sfeer leest voor de inhoud, weet hoe de ander het bedoelt. Een open vraag laat de ander het verhaal vertellen, terwijl een ja-nee-vraag het afkapt. Teruggegeven gevoel laat merken dat het is aangekomen.',
          ],
          simpler: [
            'Denk aan iemand die een radio afstemt. Je zoekt de zender en luistert pas daarna naar de woorden. Zo lees je de sfeer in de kamer, stel je open vragen en geef je het gevoel terug.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'pies',
          title: 'PIES: parafraseren en doorvragen',
          model: { id: 'pm.lead.listen.pies', after: 0 },
          teach: [
            'Parafraseren: zeg de inhoud in je eigen woorden. Inquiry: vraag één laag dieper door. Experience: deel je eigen ervaring alleen als het de ander helpt. Silence: laat stilte werken.\n\nOnder druk schiet je meteen in verdedigen of oplossen. De regel: eerst reflecteren of parafraseren, dan vragen, dan pas antwoorden. Reflecteren: “Dat klinkt frustrerend.” Parafraseren: “Dus die formulieren kostten meer tijd dan de verandering opleverde.” Wie het project aanvalt, heeft er meestal een zorg onder: werkdruk, schuld, controle kwijtraken.',
          ],
          why: [
            'Onder druk is verdedigen de reflex, en dat sluit de ander af. Teruggeven wat je hoorde laat merken dat er geluisterd wordt. Daardoor komt de zorg onder het verwijt boven.',
          ],
          simpler: [
            'Denk aan een telefonist bij de alarmcentrale. De telefonist herhaalt wat de beller zegt, stelt daarna een vraag en geeft pas dan antwoord. De beller voelt zich gehoord en vertelt waar het echt om gaat.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'silence',
          title: 'Stilte laten werken',
          teach: [
            'Stilte. Wacht na een vraag minstens drie seconden; tel onder druk tot vijf.\n\nIn klasonderzoek uit de jaren zeventig zag Mary Budd Rowe dat leraren zo’n één seconde op een antwoord wachtten; wachtten ze drie seconden of langer, dan werden de antwoorden langer en doordachter. Volwassenen in een overleg zijn niet anders: het echte antwoord komt vaak na het eerste. Je op je gemak voelen bij stilte komt over als zelfvertrouwen, en dat helpt als je de jongste bent.',
          ],
          why: [
            'Na een vraag zoekt de ander nog naar woorden, en wie meteen invult, neemt die ruimte af. Wat na de stilte komt, is vaker het doordachte antwoord dan het eerste dat opkwam.',
          ],
          simpler: [
            'Denk aan een visser die de dobber in het water laat liggen. Wie meteen ophaalt, vangt niets. Na een vraag werkt stilte hetzelfde: laat het liggen, dan komt het echte antwoord.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'questions',
          title: 'Vragen die openen',
          teach: [
            'Vragen die openen: “Waar maak je je het meeste zorgen over?” “Wat moet er waar zijn om dit te laten werken?” “Wat hebben jullie eerder geprobeerd?” “Wat mis ik?”\n\nVermijd “waarom” als de emoties hoog zitten: het klinkt als een verwijt. Zeg liever “wat maakte dat je…”.\n\nDe typische valkuil is de nepvraag: “Vind je ook niet dat we…?” Mensen horen welk antwoord je wilt, geven het je, en je leert niks.',
          ],
          why: [
            'Een open vraag heeft geen vooraf bedoeld antwoord, dus de ander moet zelf zoeken. Een waarom-vraag klinkt als een verwijt en roept verdediging op. Een nepvraag stuurt, waardoor je alleen terughoort wat je al dacht.',
          ],
          simpler: [
            'Denk aan een zaklamp in een donkere kelder. Een open vraag laat het licht door de ruimte gaan en toont wat je niet kende. Een nepvraag schijnt alleen op de plek waar je al keek, dus je ziet niets nieuws.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'experience',
          title: 'Eigen ervaring als brug',
          teach: [
            'Ervaring, goed gebruikt. De valkuil is “Bij een vorige klant hadden we precies hetzelfde…”, en dan pak je de ander het woord af.\n\nGebruik het als brug: één zin, en geef het terug. “Ik heb dat zien misgaan als de mensen die het werk doen niet werden gevraagd. Is dat hier ook gebeurd?”\n\nCheck jezelf na een lastig overleg: wat heb ik geleerd dat ik nog niet wist? Niks? Dan heb je meer gepraat dan geluisterd.\n\nOnderhandelaars vullen de letters anders in, zoals M minimal encouragers en S summarising.',
          ],
          why: [
            'Een eigen verhaal haalt de aandacht naar jou, en de ander stopt met vertellen. Een korte zin met een vraag erachter geeft het woord terug en toetst of het hier ook zo is. Jezelf achteraf controleren houdt je bij luisteren.',
          ],
          simpler: [
            'Denk aan een estafette. Je rent kort en geeft het stokje door. Wie het stokje blijft vasthouden en doorrent, laat niemand anders lopen. Zo gebruik je je ervaring: kort noemen en de vraag teruggeven.',
          ],
          example: {
            kind: 'worked',
            text: 'Teamoverleg bij een netbeheerder (grid operator). Je hebt net het plan laten zien. Een senior werkvoorbereider (work preparer), die per klus tekeningen, vergunningen en materiaal klaarzet, zegt hardop: “Zo’n project hebben we drie jaar geleden ook gedaan. Er veranderde niks, we kregen alleen meer formulieren.” Het wordt stil en iedereen kijkt naar jou.\n\nJe antwoordt de sceptische werkvoorbereider. Mood: gespannen, dus je gaat er niet defensief tegenin. Reflecteren: “Dus je hebt dit eerder meegemaakt, en het leverde je vooral meer werk op.” Stilte: je wacht vijf seconden.\n\nOpen vraag: “Wat gebeurde er toen? Waardoor eindigde het in formulieren?” Parafraseren van zijn antwoord: “Dus het probleem was dat de werkvoorbereiders niet gevraagd werden, en de formulieren kwamen van het hoofdkantoor.”\n\nEmpathie: “Ik snap dat je sceptisch bent.” Dan spreek je iets af: “Ik wil graag dat je me zegt als je ziet dat dit dezelfde kant op gaat. Wil je donderdag samen met mij naar de check kijken?”',
            split: 'Je antwoordt',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat hebben we al eens geprobeerd.” En het antwoord dat werkt: “Wat gebeurde er toen?”',
      recall: [
        {
          q: 'Een planner zegt: “Weer een nieuw formulier! Ik kom al niet aan mijn werk toe.” Je kunt teruggeven wat hij voelt (reflecteren) of wat hij zegt (parafraseren). Welke zin geeft terug wat hij voelt?',
          hint: 'Een collega zegt boos dat het plan mislukt is. Op welke verschillende dingen kun je reageren?',
          options: [
            '“Je hebt dus te weinig tijd voor je planning.”',
            '“Er is dus weer een formulier bij gekomen.”',
            '“Wat zou je met dat formulier willen doen?”',
            '“Zo te horen ben je het behoorlijk zat.”',
          ],
          answer: '“Zo te horen ben je het behoorlijk zat.”',
          why: 'Dat hij het zat is, zei hij niet letterlijk; je hoort het aan hoe hij praat. Benoem je dat, dan voelt hij zich begrepen en wordt hij rustiger. Daarna kun je teruggeven wat hij zei, om te controleren of je het goed hebt.',
        },
        {
          q: 'Een collega is boos en vertelt wat er misging. Je vraagt door, maar je vermijdt vragen die met “waarom” beginnen. Wat is er mis met zulke vragen?',
          options: [
            'Ze zijn te vaag; mensen weten niet wat je wilt horen',
            'Ze klinken als een verwijt, ook als je dat niet bedoelt',
            'Het zijn gesloten vragen met ja of nee als antwoord',
            'Ze leiden af van waar het gesprek over gaat',
          ],
          answer: 'Ze klinken als een verwijt, ook als je dat niet bedoelt',
          why: '“Waarom deed je dat?” klinkt alsof hij fout zat, en dan gaat hij zich verdedigen. Vraag liever: “Wat maakte dat je dat deed?” Dat is dezelfde vraag, maar dan vertelt hij gewoon wat er speelde.',
        },
        {
          q: 'Je stelt in een overleg een moeilijke vraag en het blijft stil. Mensen denken nog na. Hoe lang wacht je voordat je zelf weer iets zegt?',
          options: [
            'Minstens drie seconden, ook al voelt dat lang',
            'Ongeveer één seconde, zodat het tempo erin blijft',
            'Niet: je geeft zelf een voorbeeld van een antwoord',
            'Heel kort: je stelt de vraag nog eens in andere woorden',
          ],
          answer: 'Minstens drie seconden, ook al voelt dat lang',
          why: 'Onderzoeker Mary Budd Rowe zag in de klas dat mensen na drie seconden stilte langere en betere antwoorden geven. Praat je er eerder doorheen, dan stoppen ze met nadenken. Tel in jezelf rustig tot vijf, dan houd je het vol.',
        },
        {
          q: 'Een klant vertelt over een mislukte invoering. Jij hebt vorig jaar precies zoiets meegemaakt. Je wilt dat hij merkt dat je het kent, maar hij moet aan het woord blijven. Wat doe je?',
          options: [
            'Je verhaal helemaal vertellen, zodat hij merkt dat je het echt kent',
            'Er niets over zeggen, want het gesprek gaat over hem',
            'Het in één zin noemen en dan vragen hoe het bij hem ging',
            'Wachten tot de klant klaar is met zijn verhaal en dan het jouwe vertellen',
          ],
          answer: 'Het in één zin noemen en dan vragen hoe het bij hem ging',
          why: 'Eén zin is genoeg om te laten merken dat je weet hoe het is. Daarna gaat het weer over hem. Vertel je alles, dan luistert hij naar jou en hoor je niet wat er bij hem anders was. En dat heb je juist nodig.',
        },
        {
          kind: 'match',
          q: 'MORE is een ezelsbruggetje voor goed luisteren in een gesprek. Koppel elk onderdeel aan wat je doet.',
          pairs: [
            [
              'Mood',
              'Peilen hoe mensen erbij zitten voordat je over de inhoud begint',
            ],
            [
              'Open vragen',
              'Wat en hoe vragen, niet ja of nee',
            ],
            [
              'Reflecteren',
              'Zeggen welk gevoel je bij de ander hoort',
            ],
            [
              'Empathie',
              'Laten zien dat je snapt waarom het ertoe doet',
            ],
          ],
          why: 'Weet je hoe iemand erbij zit, dan begin je niet op het verkeerde moment. Met een open vraag krijg je zijn verhaal. Noem je zijn gevoel en merkt hij dat je snapt waarom het telt, dan vertelt hij verder.',
        },
        {
          kind: 'order',
          q: 'In een overleg zegt een manager boos: “Jullie project kost ons alleen maar tijd.” Je wilt dat het gesprek open blijft. Zet in volgorde wat je doet.',
          items: [
            'In je eigen woorden teruggeven wat je hoorde',
            'Een open vraag stellen over wat hij zei',
            'Je eigen antwoord geven',
          ],
          why: 'Merkt hij dat je hem gehoord hebt, dan zakt de boosheid en wil hij meer vertellen. Door je vraag hoor je wat er echt speelt. Pas dan kun je iets zeggen wat daarop past. Begin je met je antwoord, dan luistert hij nog niet.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een projectleider zegt boos in een overleg: “Jullie verspillen mijn mensen met die formulieren.” Wat is de beste reactie?',
          options: [
            '“Dat klinkt frustrerend: je mensen hebben het al druk.”',
            '“De formulieren zijn nodig, dat staat in het plan.”',
            '“Dat begrijp ik, maar het gaat om het grotere belang.”',
            '“Wat zou het werkbaar maken voor je mensen?”',
          ],
          answer: '“Dat klinkt frustrerend: je mensen hebben het al druk.”',
          close: '“Wat zou het werkbaar maken voor je mensen?”',
          why: 'Hij is boos, en een boos iemand hoort een vraag al snel als weerwoord. Geef daarom eerst het gevoel terug. Vragen wat het werkbaar zou maken is een heel goede vraag, en de beste zodra de boosheid gezakt is. Uitleg of verdediging sluit hem af.',
        },
      ],
      situation: {
        scene: 'Je zit in een stuurgroep bij een productiebedrijf. De financieel directeur valt in: “Eerlijk gezegd zie ik niet wat we voor dit geld krijgen.” De sponsor kijkt naar jou.',
        ask: 'Wat zeg je als eerste?',
        model: 'Ik zou niet meteen de voordelen gaan opsommen. Eerst: “Je ziet het rendement nog niet.” Even stilte. Dan: “Wat moet je zien om te weten dat het de moeite waard is?” Daarna parafraseer ik zijn antwoord, en pas dan koppel ik wat we hebben, of zeg ik eerlijk wat we nog niet hebben en wanneer wel.',
        rubric: [
          'Reflecteert of parafraseert voordat hij zich verdedigt',
          'Stelt een open vraag om zijn echte criterium te vinden',
          'Antwoordt op zijn criterium, en is eerlijk over wat er nog ontbreekt',
        ],
        pushback: {
          lines: [
            '“Mooi verhaal, maar ik vroeg wat we voor het geld krijgen. Ik wil een getal, geen proces.”',
            '“En als je me vandaag geen getal kunt geven, waarom zou ik er volgende maand dan wel een geloven?”',
          ],
          model: '“Terechte vraag, en je hoort een getal te krijgen. Vandaag kunnen we één hard getal laten zien: het overwerk op de pilotlijnen is met een vijfde gedaald. De rest is nog een prognose, en die ga ik niet mooier maken. Ik stuur je morgen de berekening, dan kun je hem zelf nalopen.”',
          rubric: [
            'Erkent de vraag als terecht',
            'Antwoordt direct en eerlijk, zonder te overdrijven',
            'Stelt een concrete opvolging voor die hij kan controleren',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden MORE PIES uit, met één voorbeeldzin bij elke letter die jij het lastigst vindt.',
      terms: [
        {
          term: 'Actief luisteren',
          def: 'Luisteren om te begrijpen in plaats van om te antwoorden, en dat laten merken (Rogers en Farson).',
        },
        {
          term: 'MORE PIES',
          def: 'Een checklist voor actief luisteren: Mood (sfeer), Open vragen, Reflecteren, Empathie, Parafraseren, Inquiry (doorvragen), Experience (ervaring), Silence (stilte).',
        },
        {
          term: 'Open vraag',
          def: 'Een wat- of hoe-vraag die je niet met ja of nee kunt beantwoorden.',
        },
        {
          term: 'Reflecteren',
          def: 'Het gevoel teruggeven dat je hoort: “Dat klinkt frustrerend.”',
        },
        {
          term: 'Parafraseren',
          def: 'De inhoud in je eigen woorden herhalen om te checken of je het goed begreep.',
        },
      ],
    },
    {
      id: 'pm.lead.kata',
      gist: 'Een coach bij Toyota Kata laat de leerling zelf denken: doeltoestand, huidige toestand, obstakel en een volgende stap met een voorspelling.',
      title: 'Coachen met Toyota Kata',
      pre: [
        {
          q: 'Bij Toyota Kata leert iemand zijn eigen werk verbeteren met kleine experimenten. Een coach begeleidt hem en wil dat hij zelf leert nadenken. Wie kiest dan het volgende experiment?',
          options: [
            'De leerling zelf, terwijl de coach vragen stelt',
            'De coach, want die heeft de meeste ervaring',
            'De plantmanager, omdat die het doel voor de fabriek stelt',
            'Het team, door te stemmen over de lijst met obstakels',
          ],
          answer: 'De leerling zelf, terwijl de coach vragen stelt',
          why: 'Zelf een stap kiezen, voorspellen wat er gebeurt en dan kijken: zo leer je het. Kiest de coach, dan voert de leerling alleen uit. De coach helpt met vragen, bijvoorbeeld wat hij verwacht en waarom.',
        },
      ],
      parts: [
        {
          id: 'shape',
          title: 'Een kata en vier stappen',
          model: { id: 'pm.lead.kata.shape', after: 0 },
          teach: [
            'Toyota Kata is een manier om verbeteren een dagelijkse gewoonte te maken, beschreven door Mike Rother in Toyota Kata (2009) op basis van zijn onderzoek naar hoe managers bij Toyota mensen ontwikkelen. Een kata is een kleine routine die je oefent tot hij automatisch gaat, zoals in vechtsporten.\n\nDe verbeterkata (improvement kata) heeft vier stappen: begrijp de richting of uitdaging (challenge); breng de huidige toestand in beeld; stel de volgende doeltoestand; experimenteer ernaartoe, stap voor stap. De coachingskata (coaching kata) is hoe een coach iemand dat leert.',
          ],
          why: [
            'Een routine die je oefent, hoef je onder druk niet meer te bedenken. De vier stappen bepalen de volgorde: eerst weten waar je heen wilt en waar je staat, dan pas experimenteren. Zonder die volgorde wordt experimenteren gokken.',
          ],
          simpler: [
            'Denk aan een pianist die toonladders oefent. De vingers kennen de bewegingen, dus het hoofd is vrij voor de muziek. Een kata is zo’n oefening voor verbeteren: je volgt de stappen tot ze vanzelf gaan.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'conditions',
          title: 'Doel, stand van zaken, obstakel',
          teach: [
            'Een doeltoestand (target condition) beschrijft hoe het proces moet werken op een datum die niet ver weg ligt, tussen een week en drie maanden; beginners beginnen met een week of twee: “Omstellen op pers 4 in minder dan 30 minuten, elke keer, op de 20e.” De huidige toestand (actual condition) is hoe het nu werkt: gemeten, niet aangenomen.\n\nEen obstakel is alles wat tussen die twee in staat. De leerling werkt aan één obstakel tegelijk, met één experiment tegelijk. Elk experiment is een kleine PDCA-cyclus: plan, do, check, act.',
          ],
          why: [
            'Een doel op een nabije datum laat de leerling het volgende stuk zien. Gemeten in plaats van aangenomen vertelt de huidige toestand waar het echt staat. Eén obstakel en één experiment tegelijk laten zien wat wat veroorzaakte.',
          ],
          simpler: [
            'Denk aan een schilder die een kamer in vakken verdeelt. Het doel is het vak waar de schilder nu aan werkt, niet de hele kamer. De schilder ziet wat al af is, wat nog open ligt en welke hoek in de weg zit.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'five',
          title: 'De vijf coachingsvragen',
          teach: [
            'De vijf coachingsvragen, in elke coachingscyclus, vaak dagelijks, in zo’n 15 tot 20 minuten bij het bord van de leerling:\n\n1. Wat is de doeltoestand?\n2. Wat is de huidige toestand?\n3. Welke obstakels houden je volgens jou tegen om de doeltoestand te bereiken? Welk obstakel pak je nu aan?\n4. Wat is je volgende stap? Wat verwacht je?\n5. Wanneer kunnen we gaan kijken wat we van die stap hebben geleerd?',
          ],
          why: [
            'Vaste vragen in vaste volgorde laten de leerling zelf de stappen doorlopen. Zo doet de leerling het denkwerk en de coach alleen het vragen. Vraag vier maakt de verwachting expliciet, en daar valt iets van te leren.',
          ],
          simpler: [
            'Denk aan een verpleegkundige met een controlelijst bij de overdracht van een patiënt. De vragen staan vast en in volgorde, dus er wordt niets overgeslagen en niemand hoeft te raden wat er nu komt. De leerling loopt de lijst zelf door.',
          ],
          ask: [
            'r1',
            'r6',
          ],
        },
        {
          id: 'roles',
          title: 'Terugblik en rollen',
          model: { id: 'pm.lead.kata.roles', after: 0 },
          teach: [
            'Tussen vraag 2 en 3 laat de coach de leerling terugkijken op de vorige stap: wat was je plan, wat verwachtte je, wat gebeurde er echt, wat heb je geleerd?\n\nRollen. De leerling is eigenaar van het proces en het denken. De coach is eigenaar van de voortgang van de leerling, vraagt, en deelt geen antwoorden uit. Zit de leerling vast, dan stelt de coach een kleinere vraag of stelt voor te gaan kijken. De formulering van de vragen verschilt per bron een beetje; de opbouw is hetzelfde.',
          ],
          why: [
            'Wie vooraf iets verwachtte, leert van het verschil met wat er gebeurde. De leerling blijft eigenaar van het denken, anders doet de coach het werk en leert de leerling niets. Vastzitten lost een kleinere vraag op.',
          ],
          simpler: [
            'Denk aan een turncoach langs de mat die de turner laat vertellen wat er in de oefening misging. De coach wijst niets aan, maar vraagt wat de turner zag.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'fit',
          title: 'Waarom dit past',
          teach: [
            'Waarom dit past bij een Lean-consultant: als jij weggaat, blijft de gewoonte, want de teamleider leerde de experimenten te doen, niet jij. Het past ook bij een junior: je hoeft het antwoord niet te weten, alleen goed te vragen, en daar helpt goed luisteren: reflecteren, parafraseren en doorvragen.\n\nTypische valkuil: de coach maakt van vraag 4 een advies. Een scherpe vraag voor jezelf na elke cyclus: zei de leerling iets wat ik niet verwachtte?',
          ],
          why: [
            'Wie het experimenteren zelf deed, blijft het doen als jij weggaat. Een junior hoeft geen antwoord te hebben omdat de vragen het werk doen. Een coach die van vraag vier een advies maakt, neemt het denken terug.',
          ],
          simpler: [
            'Denk aan een fietsenmaker die een kind leert banden plakken. Blijft de maker het zelf doen, dan kan het kind het straks niet. Door vragen te stellen leert het kind het, en kan het straks zonder de maker.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een verpakkingsfabriek is teamleider Fatima je leerling. Uitdaging: omstellen op de vouwlijn in minder dan 20 minuten. Doeltoestand voor de 15e: onder de 35 minuten, met de stansmessen (dies) klaar voordat de lijn stopt.\n\nDe cyclus van dinsdag over het omstellen, met Fatima bij haar bord. Doeltoestand? “Onder de 35 op de 15e.” Huidige toestand? “Gisteren 48, eergisteren 51.” Terugblik: haar vorige stap was een karretje voor de stansmessen. Ze verwachtte 10 minuten winst en kreeg er 6, omdat het karretje nog bij de andere lijn stond. Geleerd: het karretje heeft een vaste plek nodig.\n\nObstakel nu? “De plek van het karretje.” Volgende stap? “Een plek naast de lijn markeren; ik verwacht nog 4 minuten.” Wanneer kijken we? “Bij de omstelling van morgen 10.00 uur.” Jij vroeg; zij besliste.',
            split: 'De cyclus van dinsdag',
          },
          ask: [
            'r2',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Wat verwachtte je, en wat gebeurde er echt?”',
      recall: [
        {
          q: 'Bij Toyota Kata werk je met kleine experimenten naar een doeltoestand toe. Wat is een doeltoestand?',
          hint: 'Vergelijk met een doel: wat kun je met eigen ogen zien als je er bent?',
          options: [
            'De uitdaging voor de lange termijn die de directie voor de fabriek voor drie jaar stelt',
            'Hoe het proces moet werken op een datum die niet ver weg ligt, concreet beschreven',
            'Een lijst van de obstakels die het team kan bedenken, op volgorde van grootte',
            'Het resultaat van het laatste experiment, vergeleken met wat je verwachtte',
          ],
          answer: 'Hoe het proces moet werken op een datum die niet ver weg ligt, concreet beschreven',
          why: 'Een doel voor over drie jaar is te ver weg om er morgen iets voor te proberen. De doeltoestand is een stap ernaartoe die je met kleine proeven kunt halen. Omdat hij concreet is, zie je ook of je er bent.',
        },
        {
          q: 'Een coach helpt een leerling een werkplek te verbeteren met vijf vaste vragen. Ze hebben het doel, de situatie van nu en de obstakels al besproken. Welke vraag komt nu?',
          options: [
            'Hoe gaat het er nu op de werkplek aan toe?',
            'Wat houdt je tegen om je doel te halen?',
            'Wanneer kunnen we kijken wat je hebt geleerd?',
            'Wat is je volgende stap, en wat verwacht je?',
          ],
          answer: 'Wat is je volgende stap, en wat verwacht je?',
          why: 'Hij weet nu wat hem tegenhoudt, dus kan hij kiezen wat hij gaat proberen. Pas als die stap bekend is, kun je afspreken wanneer jullie gaan kijken. Dat hij zegt wat hij verwacht, is belangrijk: daar vergelijk je de uitkomst mee.',
        },
        {
          q: 'Je coacht een medewerkster die leert verbeteren. Haar proef met een karretje scheelde bij het omstellen 6 minuten, niet de 10 die ze verwachtte. Wat vraag je dan?',
          options: [
            'Wat heb je van het verschil geleerd?',
            'Hoe halen we die andere 4 minuten er alsnog uit?',
            'Zal ik zeggen wat ik zou doen?',
            'Zullen we het karretje laten vallen en iets anders proberen?',
          ],
          answer: 'Wat heb je van het verschil geleerd?',
          why: 'Het verschil tussen verwacht en werkelijk is waar het leren zit. De ontbrekende minuten zijn pas aan de beurt bij de volgende stap.',
        },
        {
          lintOk: 'Een coach die de obstakellijst beheert is een geloofwaardig misverstand: volgens de les is het proces van de leerling.',
          q: 'Bij Toyota Kata begeleidt een coach iemand die leert zijn eigen proces te verbeteren. Waarvoor is de coach verantwoordelijk?',
          options: [
            'Het proces en de resultaten, want daarvoor wordt hij afgerekend',
            'De keuze van het volgende experiment, zodat er geen tijd verloren gaat',
            'De voortgang van de leerling, door te vragen in plaats van te vertellen',
            'De obstakellijst en de volgorde waarin die wordt aangepakt',
          ],
          answer: 'De voortgang van de leerling, door te vragen in plaats van te vertellen',
          why: 'De coach is er om iemand te leren verbeteren, niet om het proces zelf te verbeteren. Kiest hij het experiment of het obstakel, dan gaat het vandaag misschien sneller. Maar de leerling kan het morgen nog steeds niet alleen.',
        },
        {
          kind: 'all',
          q: 'Toyota gebruikt voor verbeteren een “kata”, een woord uit de vechtsport. Wat past bij zo’n kata? Kies alle juiste antwoorden.',
          options: [
            'Een kleine routine die je oefent tot ze vanzelf gaat',
            'Een project met een begin en een eind',
            'Een manier om verbeteren een dagelijkse gewoonte te maken',
            'Een rapport dat de coach schrijft',
          ],
          answers: [
            'Een kleine routine die je oefent tot ze vanzelf gaat',
            'Een manier om verbeteren een dagelijkse gewoonte te maken',
          ],
          why: 'Een kata werkt door herhaling: de routine wordt automatisch, zodat verbeteren een gewoonte wordt. Een project of rapport is niet iets wat je dagelijks oefent.',
        },
        {
          kind: 'match',
          q: 'Een teamleider wil met kleine stappen sneller leren omstellen. Koppel elk begrip aan een voorbeeld.',
          pairs: [
            [
              'Huidige toestand',
              'Omstellen duurde gisteren gemiddeld 52 minuten, gemeten',
            ],
            [
              'Obstakel',
              'Het gereedschap ligt verspreid over de hal',
            ],
            [
              'Experiment',
              '“Morgen hangen we het gereedschap bij de machine. We verwachten 45 minuten.”',
            ],
          ],
          why: 'Met de meting weet je waar je nu staat. Het obstakel is wat je tegenhoudt. In het experiment doe je daar iets kleins aan, en je zegt vooraf wat je verwacht. Komt dat niet uit, dan heb je juist iets geleerd.',
        },
        {
          kind: 'all',
          q: 'Bij Toyota Kata leert een coach een medewerker verbeteren met vijf vaste vragen. Welke horen daarbij? Kies alle juiste antwoorden.',
          options: [
            'Wie heeft de huidige storing veroorzaakt?',
            'Wat is de huidige toestand?',
            'Welke obstakels houden je volgens jou tegen?',
            'Wat zou ik in jouw plaats als volgende stap doen?',
            'Wanneer kunnen we kijken wat we van die stap hebben geleerd?',
          ],
          answers: [
            'Wat is de huidige toestand?',
            'Welke obstakels houden je volgens jou tegen?',
            'Wanneer kunnen we kijken wat we van die stap hebben geleerd?',
          ],
          why: 'De vragen laten de leerling beschrijven, kiezen en leren. Een vraag naar schuld of een advies in vraagvorm hoort er niet bij.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een teamleider zegt bij het bord dat de laatste stap niets opleverde en vraagt: “Wat moet ik nu doen?” Wat is de beste reactie van de coach?',
          options: [
            'Terugvragen wat de teamleider verwachtte, wat er gebeurde en wat het leerde',
            'Zelf een betere stap voorstellen, want de teamleider zit duidelijk vast',
            'Meteen doorgaan en vragen welk obstakel de teamleider nu aanpakt',
            'Zeggen dat het experiment mislukt is en een nieuw plan laten maken',
          ],
          answer: 'Terugvragen wat de teamleider verwachtte, wat er gebeurde en wat het leerde',
          close: 'Meteen doorgaan en vragen welk obstakel de teamleider nu aanpakt',
          why: 'De teamleider zegt dat de stap niets opleverde. Maar het verschil tussen wat hij verwachtte en wat er gebeurde ís de les, en die is nog niet besproken. Vragen naar het volgende obstakel is de goede vraag zodra die les op tafel ligt. Zelf een stap voorstellen neemt het denken over.',
        },
      ],
      situation: {
        scene: 'Bij een maker van metalen onderdelen wil de productiemanager “dat kata-gedoe eens proberen” met een ploegleider, Kees. In de eerste cyclus opent de manager met: “Kees, je moet dat materiaalrek verplaatsen, dat is duidelijk.”',
        ask: 'Wat stel je de manager daarna voor?',
        model: 'Ik zou het onder vier ogen zeggen, met respect voor wat hij weet: “Waarschijnlijk heb je gelijk over het rek. Maar als jij het antwoord geeft, leert Kees op jouw antwoord te wachten. Probeer vraag 3 en 4 te stellen en dan in te houden: aan welk obstakel werk je, wat is je volgende stap? Kiest hij iets anders, laat hem het proberen; jullie leren er allebei van.” En ik zou aanbieden een paar cycli mee te kijken en hem daarna feedback te geven.',
        rubric: [
          'Geeft feedback onder vier ogen en erkent zijn vakkennis',
          'Legt uit waarom de coach vraagt in plaats van vertelt',
          'Biedt praktische steun voor de volgende cycli',
        ],
        pushback: {
          lines: [
            '“Dat is traag. Ik weet het antwoord, waarom zou ik een week verspillen?”',
            '“Kees vindt het fijn als hij gezegd krijgt wat hij moet doen. Hij is geen denker.”',
          ],
          model: '“Deze week is het trager, en over drie maanden sneller, als Kees dingen oplost zonder jou. Kiest hij het verkeerde obstakel, dan laat het experiment dat binnen een dag zien. En laten we dat ‘geen denker’ testen: twee weken de vragen, dan oordeel jij.”',
          rubric: [
            'Geeft de kosten op korte termijn toe',
            'Koppelt coachen aan het eigen langetermijndoel van de manager',
            'Stelt een korte proef voor die hij zelf kan beoordelen',
          ],
        },
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waar de vijf coachingsvragen voor zijn.',
      terms: [
        {
          term: 'Toyota Kata',
          def: 'De beschrijving van Mike Rother (2009) van hoe Toyota verbeteren en coachen in dagelijkse routines inbouwt.',
        },
        {
          term: 'Verbeterkata',
          def: 'De routine in vier stappen: uitdaging, huidige toestand, volgende doeltoestand, experimenten.',
        },
        {
          term: 'Coachingskata',
          def: 'De routine waarmee een coach de verbeterkata aanleert, rond vijf vragen.',
        },
        {
          term: 'Doeltoestand',
          def: 'Hoe het proces moet werken op een datum die niet ver weg ligt, concreet en meetbaar beschreven.',
        },
        {
          term: 'Huidige toestand',
          def: 'Hoe het proces nu werkt, gemeten in plaats van aangenomen.',
        },
        {
          term: 'Obstakel',
          def: 'Alles wat tussen de huidige toestand en de doeltoestand staat; de leerling pakt er één tegelijk aan.',
        },
      ],
    },
    {
      id: 'pm.lead.cycle',
      gist: 'Een goede coachingscyclus gebruikt kleine stappen met een voorspelling, want het verschil tussen verwacht en werkelijk is waar het leren zit.',
      title: 'Coachingscycli goed draaien',
      pre: [
        {
          q: 'Het experiment van een leerling “werkte niet”: de omstelling duurde langer dan eerst. Wat doet een goede coach?',
          options: [
            'Het als mislukte stap tellen en voortaan een makkelijkere doeltoestand stellen',
            'Het volgende experiment overnemen om de verloren tijd in te halen',
            'Doorgaan naar een ander obstakel dat kansrijker lijkt',
            'Vragen wat er geleerd is, want een onverwacht resultaat is informatie',
          ],
          answer: 'Vragen wat er geleerd is, want een onverwacht resultaat is informatie',
          why: 'Hij verwachtte dat het sneller zou gaan, en dat klopte niet. Daar zit de les: wat gebeurde er precies? Neem je het over of kies je iets makkelijkers, dan komt hij daar nooit achter.',
        },
      ],
      parts: [
        {
          id: 'tools',
          title: 'Storyboard en logboek',
          teach: [
            'De hulpmiddelen. Een storyboard is één bord per leerling: de uitdaging, de doeltoestand, de huidige toestand, de obstakellijst (obstacle parking lot) en het experimentenlogboek (experiment record). De obstakellijst bevat de bekende obstakels; de leerling kiest er één, niet per se de grootste. Het experimentenlogboek legt elke stap vast: datum, wat je doet, wat je verwacht, wat er gebeurde, wat je leerde.\n\nDe coach leest het logboek voordat hij iets zegt. De kolom “wat verwacht je” is de kern: zonder voorspelling valt er niks te leren.',
          ],
          why: [
            'Eén bord met alles erop laat coach en leerling dezelfde stand zien. Het logboek bewaart de verwachting naast de uitkomst. Zonder voorspelling is er niets om mee te vergelijken, dus ook niets om van te leren.',
          ],
          simpler: [
            'Denk aan een schaker die na afloop de partij naspeelt en bij elke zet noteert wat voorspeld was. Wie niets voorspelde, kan niet zien waar de inschatting scheef zat. Een notitie op een vaste plek laat zien of je inschatting beter wordt.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'size',
          title: 'Hoe groot is een stap',
          teach: [
            'Stapgrootte. Rother gebruikt het idee van de kennisgrens (threshold of knowledge): de lijn waarachter je niet meer kunt zien wat er gaat gebeuren. Experimenten gaan er net overheen. Grote stappen (“de cel opnieuw ontwerpen”) verbergen wat wat veroorzaakte; kleine stappen (“karretje verplaatsen, vijf omstellingen meten”) leren snel.\n\nVeel mensen uit de praktijk mikken op meerdere experimenten per week. Heeft een leerling in twee weken één experiment gedaan, dan zijn de stappen meestal te groot, niet de leerling te traag.',
          ],
          why: [
            'Bij een grote stap veranderen veel dingen tegelijk, dus je weet niet wat het effect veroorzaakte. Kleine stappen geven snel een uitkomst die je kunt toeschrijven. Weinig experimenten betekent meestal dat de stap te groot was.',
          ],
          simpler: [
            'Denk aan een beeldhouwer die steeds een klein stukje van een blok afhakt. Een kleine tik toont meteen wat die doet. Haalt de beeldhouwer groot uit, dan weet niemand welke slag de scheur veroorzaakte.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'mistakes',
          title: 'Veelgemaakte coachfouten',
          teach: [
            'Veelgemaakte coachfouten. Antwoorden geven die als vraag vermomd zijn: “Heb je erover nagedacht het rek te verplaatsen?” De terugblik op de vorige stap overslaan. “Communicatie verbeteren” laten staan als obstakel; vraag “wat zouden we dan precies zien?” “Ik denk het wel” accepteren als huidige toestand in plaats van gemeten data.\n\nEn coachen vanachter het bureau. De coach gaat zelf kijken wat de leerling zag, in elk geval een deel van de tijd.',
          ],
          why: [
            'Een antwoord in vraagvorm lijkt open, maar stuurt de leerling naar jouw idee. Een vaag obstakel kun je niet testen, dus vraag je wat je dan zou zien. Een aanname als huidige toestand kan niet worden vergeleken met een meting.',
          ],
          simpler: [
            'Denk aan een fotograaf die een leerling begeleidt. Een vraag als “Wil je hier niet inzoomen?” is een opdracht in vermomming. Wie vanuit de gang meekijkt, ziet niet wat de leerling door de zoeker ziet.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'second',
          title: 'De tweede coach',
          teach: [
            'De tweede coach (second coach). In Rothers latere Toyota Kata Practice Guide (2017) kijkt een tweede coach mee met de coachingscyclus en coacht daarna de coach, kort en onder vier ogen: welke vraag sloeg je over, waar gaf je een antwoord? Zo bouwt een fabriek coaches op, niet alleen leerlingen.\n\nAls consultant begin je vaak als coach, word je daarna tweede coach van de manager van de teamleider, en stap je dan uit. Die volgorde is je exitplan.',
          ],
          why: [
            'Een coach merkt eigen gewoontes moeilijk op. Een tweede coach ziet welke vraag werd overgeslagen of waar een antwoord viel, en zegt dat kort en onder vier ogen. Zo groeit de vaardigheid van de organisatie.',
          ],
          simpler: [
            'Denk aan een tolk in opleiding bij een ervaren tolk die meeluistert. De ervaren tolk hoort welk woord scheef kwam, zegt het zacht na afloop en laat de tolk het zelf rechtzetten.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'starter',
          title: 'Starterkata en kritiek',
          teach: [
            'Starterkata (starter kata) zijn vaste oefenroutines voor beginners, zoals een vast format voor het experimentenlogboek of voor het timen van een proces. Rother raadt aan ze eerst strikt te volgen en later aan te passen, zoals toonladders op de piano.\n\nCritici merken op dat kata een ritueel kan worden: borden ingevuld, cycli gehouden, niks geleerd. Kijk naar de logboeken: worden de voorspellingen beter? De PDCA-cyclus (plan, do, check, act) achter elk experiment is een kleine ronde van voorspellen, doen, meten en bijstellen.',
          ],
          why: [
            'Een vast format neemt de beginner de keuze af en laat de kern oefenen. Wie later aanpast, begrijpt waarom het zo was. Zonder aandacht voor wat er geleerd wordt, wordt de kata een invulformulier.',
          ],
          simpler: [
            'Denk aan een koorleider die de openingsmaten voorzingt en het koor letterlijk laat nazingen. Pas als de melodie zit, mag het koor variëren. Wie alleen napraat zonder te horen wat het oplevert, blijft op dezelfde plek.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 6 bij een voedingsmiddelenfabriek. Teamleider Rik heeft een storyboard om opstartafval (start-up scrap) te verminderen. Zijn experimentenlogboek: week 4, “nieuwe opstartchecklist”; week 5, “operators opnieuw trainen op de checklist”. Verwacht resultaat, beide keren: “beter”. Obstakellijst: “communicatie”, “motivatie”. Hij heeft zes coachingscycli gehad met zijn manager, van wie jij tweede coach bent.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Drie problemen: de stappen zijn te groot (één per week), er zijn geen voorspellingen (“beter” is niet te toetsen), en de obstakels zijn vaag.\n\nIn je feedback als tweede coach aan de manager, onder vier ogen: laat hem Rik om een getal vragen bij “wat verwacht je”, de checklist opknippen in kleinere stappen (één punt, vijf opstarts), en vragen “wat zouden we zien?” om “communicatie” om te zetten in iets waarneembaars, zoals “de nachtploeg kent de temperatuurinstellingen niet”. Kijk dan in de volgende cyclus of de manager om de voorspelling vraagt.',
          },
          ask: [
            'r6',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Wat verwacht je? Schrijf het getal op voordat je het probeert.”',
      recall: [
        {
          q: 'Je leert een proces verbeteren met kleine experimenten. Van elk experiment vul je een regel in op een formulier. Van welk gegeven leer je het meest als het experiment klaar is?',
          options: [
            'De datum, zodat je ziet hoeveel experimenten je per week doet',
            'Wat je vooraf verwachtte, zodat je dat met de uitkomst vergelijkt',
            'Wie het deed, zodat je weet aan wie je iets kunt vragen',
            'Wat het experiment kostte, zodat je weet of het de moeite waard was',
          ],
          answer: 'Wat je vooraf verwachtte, zodat je dat met de uitkomst vergelijkt',
          why: 'Verwachtte je 10 minuten winst en werden het er 6, dan is er iets wat je nog niet wist. Dat verschil ga je onderzoeken. Heb je niets opgeschreven, dan denk je achteraf al snel dat je het wel had verwacht.',
        },
        {
          q: 'Een teamleider leert met een coach verbeteren door kleine experimenten te doen. In twee weken deed hij er maar één. Wat is het meest waarschijnlijke probleem?',
          options: [
            'De teamleider is te traag en moet vervangen worden',
            'De doeltoestand is te makkelijk',
            'De stappen die hij zet zijn te groot',
            'De coach stelt te veel vragen',
          ],
          answer: 'De stappen die hij zet zijn te groot',
          why: 'Een grote stap kost veel voorbereiding, dus komt er weinig van. Bij een kleine stap weet hij morgen al of het werkt. Dan doet hij er een paar per week en leert hij sneller.',
        },
        {
          q: 'In een fabriek wil je dat de coaches zelf ook beter worden. Wat doet een tweede coach daarvoor?',
          hint: 'Bedenk hoe een rijinstructeur beter wordt in lesgeven.',
          options: [
            'Kijkt mee met de coachingscyclus en coacht daarna de coach, onder vier ogen',
            'Neemt de coachingscycli over als de eerste coach op vakantie is',
            'Coacht een tweede leerling op hetzelfde proces, om de voortgang te vergelijken',
            'Rapporteert de resultaten van de leerlingen maandelijks aan de stuurgroep',
          ],
          answer: 'Kijkt mee met de coachingscyclus en coacht daarna de coach, onder vier ogen',
          why: 'Een coach merkt zelf vaak niet dat hij de oplossing voorzegt. Iemand die meekijkt, ziet dat wel. Dat bespreek je daarna met zijn tweeën, want waar de leerling bij is, voelt het als kritiek. Zo leert de coach het ook echt.',
        },
        {
          q: 'Je coacht een collega die zelf wil leren zijn werkplek te verbeteren. Je vraagt: “Heb je erover nagedacht het rek te verplaatsen?” Waarom is dat geen goede coachvraag?',
          options: [
            'De vraag is te lang voor een kort gesprek',
            'De vraag gaat over zijn gevoel, niet over zijn werk',
            'De vraag noemt niet welk doel hij wil halen',
            'De vraag zegt hem eigenlijk al wat hij moet doen',
          ],
          answer: 'De vraag zegt hem eigenlijk al wat hij moet doen',
          why: 'Hij hoort: het rek moet weg. Dan verplaatst hij het rek, en leert hij niet om zelf een oplossing te zoeken. Vraag liever: “Wat houdt je tegen?” Dan moet hij zelf kijken, en misschien is het rek het probleem niet.',
        },
        {
          kind: 'match',
          q: 'Wie met Toyota Kata leert verbeteren, houdt een paar vaste dingen bij. Koppel elk onderdeel aan wat erin staat.',
          pairs: [
            [
              'Storyboard',
              'Eén bord per leerling met het doel, waar hij nu staat en de losse formulieren',
            ],
            [
              'Obstakellijst',
              'De bekende obstakels, waaruit de leerling er één kiest',
            ],
            [
              'Experimentenlogboek',
              'Datum, stap, verwachting, uitkomst en wat je leerde',
            ],
          ],
          why: 'Het storyboard houdt alles op één plek, de obstakellijst geeft keuze en het logboek bewaart de voorspelling naast de uitkomst.',
        },
        {
          kind: 'order',
          q: 'Je begeleidde als consultant een teamleider bij dagelijks verbeteren en wilt dat het doorgaat als je weg bent. Zet in volgorde hoe je stapsgewijs uitstapt.',
          items: [
            'Coach de teamleider zelf',
            'Leer de manager van de teamleider coachen en kijk daarbij mee',
            'Stap uit en laat de fabriek het zelf doen',
          ],
          why: 'Eerst leer je de teamleider de gewoonte, dan leer je de manager coachen. Daarna blijft de gewoonte bestaan zonder jou.',
        },
        {
          kind: 'mc',
          q: 'Iemand die voor het eerst zelf verbeterexperimenten bijhoudt, krijgt daarvoor een vast formulier (een starterkata). Wat is de belangrijkste reden dat hij zich daar eerst precies aan houdt?',
          hint: 'Bedenk wat een beginner nog niet kan beoordelen.',
          options: [
            'Hij snapt de stappen dan voordat hij ze verandert',
            'Zijn coach kan het dan met andere experimenten vergelijken',
            'Zijn experimenten mislukken dan minder vaak',
            'Hij vergeet dan geen stap als het een keer druk is',
          ],
          answer: 'Hij snapt de stappen dan voordat hij ze verandert',
          why: 'Wie een stap overslaat zonder te weten waar die voor is, mist misschien net het belangrijkste. Heeft hij het een tijd precies zo gedaan, dan weet hij wat hij kan aanpassen. Niets vergeten of kunnen vergelijken is handig, maar daarvan leert hij het niet. En van mislukte experimenten leert hij juist.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een teamleider wil zijn proces verbeteren. Op zijn lijst met obstakels schrijft hij: “meer motivatie”. Daar kun je zo niets mee proberen. Jij coacht hem. Wat is de beste vraag?',
          options: [
            '“Wat zou je zien als dat beter was?”',
            '“Kun je mensen een beloning geven?”',
            '“Welk obstakel vind jij het grootst?”',
            '“Zullen we een ander obstakel kiezen?”',
          ],
          answer: '“Wat zou je zien als dat beter was?”',
          close: '“Welk obstakel vind jij het grootst?”',
          why: 'Nu moet hij iets noemen wat je kunt zien, zoals “dan staat iedereen om zeven uur klaar”. Daar kun je iets voor proberen. Vragen naar het grootste obstakel is het best als alles op de lijst al zo duidelijk is. Met een beloning geef jij de oplossing.',
        },
      ],
      situation: {
        scene: 'Bij een zuivelfabriek ben je tweede coach van de onderhoudsmanager, die een monteur coacht. Je ziet dat hij elke keer de terugblikvragen overslaat en meteen naar “wat is je volgende stap?” gaat.',
        ask: 'Wat zeg je na de cyclus tegen hem?',
        model: 'Onder vier ogen, kort: “Mag ik één observatie geven? Je ging drie cycli achter elkaar meteen naar de volgende stap. In de terugblik, wat verwachtte je en wat gebeurde er, zit het leren. Probeer volgende keer alleen die twee te vragen en wacht. Ik let erop.”',
        rubric: [
          'Vraagt toestemming en houdt het bij één punt',
          'Benoemt het waargenomen gedrag en waarom het ertoe doet',
          'Geeft één concreet ding om in de volgende cyclus te proberen',
        ],
        pushback: {
          lines: [
            '“We hebben maar vijftien minuten. De terugblik kost te veel tijd.”',
            '“Hij weet heus wel wat er gebeurde. Waarom moet hij dat hardop zeggen?”',
          ],
          model: '“Klopt, de tijd is kort, dus laat iets anders vallen: de terugblik kost twee minuten en voorkomt een verkeerde volgende stap. Het hardop zeggen is juist het punt: verwacht tegenover werkelijk is het leren. Probeer het twee keer, dan vergelijken we.”',
          rubric: [
            'Erkent de tijdsdruk',
            'Legt uit waar de terugblik voor is',
            'Stelt een korte proef voor',
          ],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden uit hoe je een experimentenlogboek invult zodat je er iets van leert.',
      terms: [
        {
          term: 'Storyboard',
          def: 'Eén bord per leerling met de uitdaging, doel- en huidige toestand, obstakels en het experimentenlogboek.',
        },
        {
          term: 'Obstakellijst',
          def: 'De lijst met bekende obstakels, waaruit de leerling er één kiest om aan te werken.',
        },
        {
          term: 'Experimentenlogboek',
          def: 'Een logboek van elke stap: wat je doet, wat je verwacht, wat er gebeurde, wat je leerde.',
        },
        {
          term: 'Kennisgrens',
          def: 'De lijn waarachter je niet meer kunt zien wat er gaat gebeuren; experimenten gaan er net overheen (Rother).',
        },
        {
          term: 'Tweede coach',
          def: 'Iemand die meekijkt met een coachingscyclus en daarna de coach coacht.',
        },
        {
          term: 'Starterkata',
          def: 'Vaste oefenroutines voor beginners, eerst strikt gevolgd en later aangepast.',
        },
      ],
    },
    {
      id: 'pm.lead.situational',
      gist: 'Kies je stijl naar het niveau van de persoon voor deze taak: zonder ervaring eerst instrueren, daarna coachen met vragen.',
      title: 'Coachen, instrueren of delegeren',
      pre: [
        {
          lintOk: 'De vijf coachingsvragen komen uit een eerdere les; ze op een beginner loslaten is de verleiding die deze vraag test.',
          q: 'Een nieuwe operator heeft nog nooit een omstelling gedaan. Is coachen met vragen nu de beste aanpak?',
          options: [
            'Ja: van vragen onthoudt hij meer dan van uitleg',
            'Ja, als je de vragen maar klein en eenvoudig houdt',
            'Nee: laat hem een dag meekijken, dan pikt hij het vanzelf op',
            'Nee: doe het eerst voor, en vertel bij elke stap waarom',
          ],
          answer: 'Nee: doe het eerst voor, en vertel bij elke stap waarom',
          why: 'Ook op een kleine vraag heeft hij nog geen antwoord, want hij deed dit nooit. Alleen meekijken laat zien wat je doet, maar niet waarom, en bij een machine kan dat gevaarlijk zijn. Kan hij het een keer zelf, dan worden vragen nuttig.',
        },
      ],
      parts: [
        {
          id: 'styles',
          title: 'Vier stijlen',
          model: { id: 'pm.lead.situational.styles', after: 0 },
          teach: [
            'Coachen is niet altijd de juiste stijl. Situationeel leiderschap (Situational Leadership), van Paul Hersey en Ken Blanchard (eind jaren zestig), zegt dat je stijl moet passen bij het ontwikkelniveau (development level) van de persoon voor deze taak: hoe bekwaam en hoe gemotiveerd hij is.\n\nVier stijlen: instrueren (directing: duidelijke opdrachten, dicht op de opvolging), coachen (nog steeds sturen, maar uitleggen en vragen), steunen (supporting: helpen besluiten, minder sturing) en delegeren (het overdragen). Blanchards latere versie, SLII, loopt van “enthousiaste beginner” tot “zelfstandige presteerder”.',
          ],
          why: [
            'Wie weinig kan of durft, heeft duidelijkheid nodig, wie veel kan maar twijfelt, heeft steun nodig. Dezelfde stijl bij iedereen helpt dus sommigen en hindert anderen. Bekwaamheid en motivatie wisselen per taak.',
          ],
          simpler: [
            'Denk aan een dakdekker die een leerling inwerkt. Op het steile dak, waar de leerling nog onzeker staat, blijft de dekker dichtbij en wijst elke stap. Op het platte dak redt de leerling zich en laat de dekker het werk los. De stijl volgt wat de leerling op dat stuk aankan.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'critique',
          title: 'Wat overeind blijft, wat niet',
          teach: [
            'Wat overeind blijft: één persoon heeft per taak een andere stijl nodig. Je beste analist heeft misschien instructie nodig bij haar eerste presentatie voor de directie.\n\nDe kritiek: het model is populair in trainingen, maar de onderbouwing is dun. Een toets van drie versies door Thompson en Vecchio (2009) vond weinig steun voor de kernvoorspellingen, behalve enig voordeel van meer structuur voor nieuwe medewerkers. Gebruik het als geheugensteun voor de vraag “wat heeft deze persoon nodig voor deze taak?”, niet als regel.',
          ],
          why: [
            'Dat een persoon per taak iets anders nodig heeft, is herkenbaar en bruikbaar. De harde voorspellingen van het model zijn getoetst en kwamen er weinig uit. Daarom gebruik je het als vraag en niet als regel.',
          ],
          simpler: [
            'Denk aan een maatpak dat in de winkel aan een standaardmaat hangt. Het geeft een richting, maar past niet altijd op jouw schouders. Wie het pak als wet neemt, loopt er scheef in rond.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'grow',
          title: 'GROW voor losse vragen',
          model: { id: 'pm.lead.situational.grow', after: 0 },
          teach: [
            'GROW, bekend gemaakt door John Whitmore in Coaching for Performance (1992), is een algemeen coachingsgesprek: Goal (wat wil je?), Reality (wat gebeurt er nu?), Options (wat zou je kunnen doen?), Will of way forward (wat ga je doen, en wanneer?).\n\nGROW past bij losse vragen, zoals een collega die vastzit op een klantkwestie; Toyota Kata past bij dagelijks oefenen op één proces. Beide rusten op dezelfde gewoonte: de ander doet het denkwerk.',
          ],
          why: [
            'Vier vragen in vaste volgorde leiden de ander van wens via stand van zaken naar keuze en plan. De ander doet het denkwerk, dus het plan is van de ander. Opties komen voor het besluit, anders kies je te vroeg.',
          ],
          simpler: [
            'Denk aan een navigatiesysteem. Het vraagt waar je heen wilt, toont waar je nu bent, laat verschillende routes zien en pas dan kies je. De route is van jou, want jij koos die route.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'upwards',
          title: 'Naar boven en opzij coachen',
          teach: [
            'Naar boven en opzij coachen. Je kunt een senior klant coachen met vragen, zolang je niet als een leraar klinkt: “Wat moet er waar zijn om de directie ja te laten zeggen?” Vraag toestemming voor alles wat op coachen lijkt: “Mag ik een paar vragen stellen om het scherper te krijgen?”\n\nAls teamcaptain coach je collega’s. Je hebt geen gezag over ze, dus het werkt alleen als zij erom vroegen of ermee instemden. Bied aan, leg niet op.',
          ],
          why: [
            'Een senior of een collega kiest zelf of er gecoacht wordt, want je hebt er geen gezag over. Toestemming vragen geeft die keuze terug. Aanbieden werkt, opleggen wekt verzet.',
          ],
          simpler: [
            'Denk aan iemand die een kast in elkaar zet. Vraag je: “Mag ik meedenken?”, dan krijg je de schroevendraaier aangereikt. Pak je het gereedschap uit de handen, dan gaat de doos dicht.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'choose',
          title: 'Kiezen op het moment zelf',
          teach: [
            'Kiezen op het moment zelf. Veiligheid of een klant in gevaar: instrueren, nu, en later coachen. Een nieuwe taak: instrueren, met de redenen erbij. Kunde aanwezig maar het zelfvertrouwen wankelt: steunen. Allebei aanwezig: delegeren, en afspreken hoe hij het je laat weten als er iets misgaat.\n\nTypische valkuilen: iemand coachen die gewoon het antwoord nodig heeft, wat voelt als een quiz; te vroeg delegeren om modern over te komen. Een scherpe vraag: wat heeft deze persoon vandaag van mij nodig voor deze taak?',
          ],
          why: [
            'Bij gevaar telt tijd, dus eerst stoppen en later leren. Bij een nieuwe taak ontbreekt de kennis, dus eerst instrueren. Wie de kunde heeft maar twijfelt, heeft steun nodig, en wie alles kan en wil, mag delegeren.',
          ],
          simpler: [
            'Denk aan een brandweerman die bij een brand instructies roept en pas na afloop vraagt wat iedereen zag. Bij een routineklus laat de brandweerman het team zelf kiezen. De situatie bepaalt de stijl.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent captain van een team van vier junior consultants. Deze week: Lisa, in haar tweede week, moet haar eerste dataverzoek aan een klant voorbereiden. Tom, ervaren, loopt vast op een koppige plantmanager. Ayla maakt sterke analyses maar blokkeert bij presenteren. Joris draait de weekrapportages zonder één fout.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Lisa: instrueren, met de redenen erbij: een sjabloon en een check van een kwartier voordat ze het verstuurt. Tom: coachen met GROW: zijn doel voor het volgende gesprek, de realiteit met de plantmanager, zijn opties, zijn volgende stap; geen antwoorden van jou. Ayla: steunen: de kunde heeft ze, dus oefen met haar en vraag wat haar het gevoel geeft dat ze klaar is. Joris: delegeren, en afspreken dat hij problemen uiterlijk donderdag meldt.\n\nVier mensen, vier stijlen, in één week.',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Wil je het antwoord, of zal ik je een paar vragen stellen?”',
      recall: [
        {
          q: 'Volgens situationeel leiderschap geef je de een veel uitleg en laat je de ander meer vrij. Een ervaren monteur krijgt een taak die hij nog nooit heeft gedaan. Waar kijk je naar om te kiezen?',
          options: [
            'Hoeveel jaar hij al monteur is en welke functie hij heeft',
            'Hoe lang je de monteur al kent en hoe jullie samenwerken',
            'Of hij deze taak al kan en of hij er ook zin in heeft',
            'Hoe dichtbij de deadline van de taak is en wat er op het spel staat',
          ],
          answer: 'Of hij deze taak al kan en of hij er ook zin in heeft',
          why: 'Hij is ervaren, maar niet in deze taak. Hij kan hier dus evenveel uitleg nodig hebben als een beginner, en bij zijn gewone werk geen. Kijk daarom per taak opnieuw, en niet naar de persoon als geheel.',
        },
        {
          q: 'Situationeel leiderschap zegt: pas je stijl aan op hoe goed iemand een taak kan en hoe graag hij wil. In een training vraagt iemand of dat bewezen is. Wat is het eerlijke antwoord?',
          options: [
            'Ja, veel goed onderzoek laat zien dat het klopt',
            'Nauwelijks: onderzoek vond er weinig steun voor',
            'Voor een taak in een klein team wel, maar niet in een groot bedrijf',
            'Voor ervaren mensen wel, maar niet voor nieuwe mensen',
          ],
          answer: 'Nauwelijks: onderzoek vond er weinig steun voor',
          why: 'Onderzoekers keken of mensen beter werken als de stijl past zoals het model zegt. Dat zagen ze nauwelijks. Alleen nieuwe mensen hadden duidelijk iets aan meer uitleg. Gebruik het model dus om over na te denken, niet als vaste regel.',
        },
        {
          q: 'Je coacht een collega met de vier stappen van GROW. Hij wil over een maand zijn eigen overleg leiden. Nu neemt zijn baas het elke week over, altijd bij de planning. Welke vraag stel je als volgende?',
          options: [
            '“Wat zou je allemaal kunnen doen om dat te veranderen?”',
            '“Wat wil je over een maand bereikt hebben?”',
            '“Op welk moment neemt je baas het van je over?”',
            '“Wat ga je in je overleg doen, en wanneer begin je?”',
          ],
          answer: '“Wat zou je allemaal kunnen doen om dat te veranderen?”',
          why: 'Zijn doel (Goal) en hoe het nu gaat (Reality) weet je al. Dan komen de mogelijkheden (Options): laat hem er drie of vier noemen. Vraag je meteen wat hij gaat doen (Will), dan kiest hij vaak het eerste wat hem te binnen schiet.',
        },
        {
          q: 'Een operator staat op het punt een machine te herstarten met de beschermkap open. Welke stijl gebruik je?',
          options: [
            'Coachen: vragen wat er volgens hem mis kan gaan',
            'Steunen: hem helpen het besluit te nemen',
            'Delegeren: hij kent zijn eigen machine',
            'Instrueren: hem nu stoppen, later coachen',
          ],
          answer: 'Instrueren: hem nu stoppen, later coachen',
          why: 'Met de kap open kan hij gewond raken, dus nu zeg je gewoon: stop. Vragen stellen kost tijd die er niet is. Staat de machine veilig, dan bespreek je samen hoe het kwam.',
        },
        {
          kind: 'match',
          q: 'Situationeel leiderschap kent vier manieren om iemand bij een taak te begeleiden. Koppel elke stijl aan wat je dan doet.',
          pairs: [
            [
              'Instrueren',
              'Duidelijke opdrachten geven en dicht op de opvolging zitten',
            ],
            [
              'Coachen',
              'Blijven sturen, maar uitleggen en vragen',
            ],
            [
              'Steunen',
              'Helpen besluiten en minder sturen',
            ],
            [
              'Delegeren',
              'De taak overdragen',
            ],
          ],
          why: 'De stijlen lopen van veel naar weinig sturing door jou, passend bij wat de persoon voor deze taak nodig heeft.',
        },
        {
          kind: 'all',
          q: 'Je wilt een senior klant of een collega helpen door coachende vragen te stellen. Je bent niet zijn baas. Wat past daarbij? Kies alle juiste antwoorden.',
          options: [
            'Vragen stellen waarvan je het goede antwoord al weet',
            'Eerst vragen of hij het goed vindt dat je met hem meedenkt',
            'Ervan uitgaan dat hij meedoet, omdat jij het project leidt',
            'Het aanbieden en het laten rusten als hij niet wil',
          ],
          answers: [
            'Eerst vragen of hij het goed vindt dat je met hem meedenkt',
            'Het aanbieden en het laten rusten als hij niet wil',
          ],
          why: 'Hij heeft er niet om gevraagd, dus begint het met zijn ja. Dan denkt hij mee in plaats van zich te verdedigen. Weet je het antwoord al, dan voelt je vraag als een overhoring. Zeg het in dat geval gewoon.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een ervaren planner heeft dit soort analyses al vaak gedaan en beheerst het werk, maar voelt zich onzeker over de aanpak en vraagt je elke stap te controleren. Welke stijl is de beste?',
          options: [
            'Steunen: samen nadenken en het besluit bij de planner laten',
            'Coachen: eerst uitleggen waarom, dan vragen stellen',
            'Instrueren: stap voor stap uitleggen wat te doen',
            'Delegeren: de aanpak overdragen en achteraf horen hoe het ging',
          ],
          answer: 'Steunen: samen nadenken en het besluit bij de planner laten',
          close: 'Coachen: eerst uitleggen waarom, dan vragen stellen',
          why: 'De planner kan het werk, alleen het zelfvertrouwen wankelt. Samen nadenken en het besluit bij hem laten, geeft dat terug. Coachen met uitleg is de beste stijl als iemand ook de kunde nog mist; hier vertel je wat hij al weet. Delegeren laat hem met de twijfel alleen.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder vraagt de projectleider van de klant, Mirjam, die hoger staat dan jij, of je de businesscase, de onderbouwing waarom het project zijn kosten waard is, voor haar directievergadering “even wilt schrijven”. Ze zou het zelf kunnen, maar twijfelt over het financiële deel.',
        ask: 'Wat doe je?',
        model: 'Ik zou steun aanbieden in plaats van het over te nemen: “Dat kan, maar in jouw woorden wordt het sterker, want jij moet het verdedigen. Zal ik je een paar vragen stellen over het financiële deel en dat stuk samen met je opzetten? Jij schrijft de rest, en ik lees mee.” Dan is het haar businesscase in de directie, en is ze klaar voor de vragen.',
        rubric: [
          'Ziet dat ze de kunde heeft maar in één deel weinig zelfvertrouwen',
          'Biedt steun op dat deel in plaats van het over te nemen',
          'Vraagt toestemming voordat hij iemand die hoger staat coacht',
        ],
        pushback: {
          lines: [
            '“Ik heb geen tijd voor vragen. Jij bent de consultant, schrijf het nou gewoon.”',
            '“De directie gelooft het eerder als het van een externe expert komt.”',
          ],
          model: '“Terecht, de tijd is krap. Ik zet het financiële deel vanavond op, en morgen lopen we het in twintig minuten door, zodat je de vragen van de financieel directeur zelf kunt beantwoorden. De rest blijft van jou; de directie wil jouw businesscase zien, met onze cijfers erachter.”',
          rubric: [
            'Past zich aan haar tijdsdruk aan',
            'Laat het eigenaarschap bij haar',
            'Stelt een concrete, korte volgende stap voor',
          ],
        },
      },
      sayIt: 'Leg een nieuwe teamcaptain in 60 seconden uit wanneer je coacht en wanneer je gewoon het antwoord geeft.',
      terms: [
        {
          term: 'Situationeel leiderschap',
          def: 'Het model van Hersey en Blanchard: pas je stijl aan aan het ontwikkelniveau van de persoon voor de taak.',
        },
        {
          term: 'Ontwikkelniveau',
          def: 'Hoe bekwaam en hoe gemotiveerd iemand is voor één specifieke taak.',
        },
        {
          term: 'Instrueren',
          def: 'Duidelijke opdrachten geven en dicht op de opvolging zitten.',
        },
        {
          term: 'Delegeren',
          def: 'Een taak overdragen, met een afspraak over hoe problemen gemeld worden.',
        },
        {
          term: 'GROW',
          def: 'Een coachingsgesprek: Goal, Reality, Options, Will (Whitmore).',
        },
      ],
    },
    {
      id: 'pm.lead.self',
      gist: 'Als jongste word je beoordeeld op voorbereiding en rust: ken je cijfers, noem zenuwen opwinding, laat excuses weg en adem langer uit.',
      title: 'Jezelf leiden',
      pre: [
        {
          q: 'Vlak voor een grote presentatie bonkt je hart. In experimenten uit 2014 deden mensen het beter met een van deze aanpakken. Welke?',
          options: [
            'Tegen jezelf zeggen dat je rustig moet worden',
            'Minder voorbereiden zodat je niet gaat malen',
            'Oogcontact met senioren vermijden',
            'Tegen jezelf zeggen “ik heb er zin in”',
          ],
          answer: 'Tegen jezelf zeggen “ik heb er zin in”',
          why: 'Zenuwen en opwinding voelen in je lijf hetzelfde. In de experimenten van Brooks (2014) deden mensen die het opwinding noemden het beter; een herhaling in 2025 vond bij toespraken wel het gevoel, maar niet de betere toespraak.',
        },
      ],
      parts: [
        {
          id: 'youngest',
          title: 'De jongste in de kamer',
          teach: [
            'De jongste zijn. Een eerste indruk ontstaat snel: in een bekend onderzoek (Willis en Todorov, 2006) beoordeelden mensen een gezicht als betrouwbaar of competent na het een tiende seconde te zien. In een overleg schatten mensen je vroeg in op voorbereiding en rust, niet alleen op leeftijd.\n\nWat werkt: ken je cijfers uit je hoofd, ga aan tafel zitten en niet langs de muur, zeg in de eerste tien minuten iets, en laat het voorbehoud weg. Niet “Sorry, misschien een domme vraag”, maar “Eén vraag:”.',
          ],
          why: [
            'Mensen vormen razendsnel een beeld en letten op voorbereiding en rust, niet alleen op leeftijd. Cijfers uit je hoofd en een plek aan tafel tonen dat je erbij hoort. Een voorbehoud geeft je twijfel weg.',
          ],
          simpler: [
            'Denk aan een verkeersregelaar op een drukke kruising. Wie kalm en duidelijk staat, krijgt gehoorzaamd, ook als de regelaar nieuw is. Gezag komt uit rust en een heldere houding, niet uit leeftijd.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'impostor',
          title: 'Het gevoel een bedrieger te zijn',
          teach: [
            'Veel capabele mensen voelen zich een bedrieger die door de mand gaat vallen. De psychologen Pauline Clance en Suzanne Imes beschreven dat in 1978 als het impostor phenomenon; nu heet het meestal het impostersyndroom, al is het geen medische diagnose. Het komt veel voor bij mensen die hoog presteren en bij starters.\n\nHet medicijn is niet eerst zelfvertrouwen voelen. Het is handelen op bewijs: wat heb ik voorbereid, en wat weet ik dat zij niet weten?',
          ],
          why: [
            'Het gevoel zegt niets over je kunnen, en wachten tot het weggaat houdt je stil. Op bewijs handelen verandert de uitkomst, en het gevoel volgt later. Zo gebruik je wat je voorbereidde in plaats van wat je voelt.',
          ],
          simpler: [
            'Denk aan een accountant die vlak voor de oplevering aan het eigen werk twijfelt. De twijfel verdwijnt niet door op een goed gevoel te wachten, maar door de afgevinkte posten door te lezen.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'nerves',
          title: 'Zenuwen als energie',
          teach: [
            'Zenuwen. De spanning in je lijf vóór een groot moment voelt als opwinding; dat zo noemen heet herkaderen. In experimenten van Brooks (2014) deden mensen die “ik heb er zin in” zeiden het beter dan wie probeerde te kalmeren. Bij een herhaling met toespraken (Poynter en Pasqualini, 2025) voelden sprekers zich enthousiaster, maar beoordelaars vonden ze niet beter.\n\nAdem een minuut of twee langer uit dan in; dat kan je hartslag omlaag brengen. Bereid je eerste dertig seconden woord voor woord voor, voor als de adrenaline piekt.',
          ],
          why: [
            'Spanning en opwinding lijken lichamelijk sterk op elkaar, dus je kunt de energie een andere naam geven. Kalmeren vecht ertegen, herkaderen gebruikt die. Een uitgeademde ademhaling en een uitgeschreven opening geven je houvast.',
          ],
          simpler: [
            'Denk aan een skiër bovenaan de piste. Het hart bonst. Wie de spanning wegduwt, vecht ertegen. Wie er “ik heb zin in” van maakt, gebruikt de energie voor de afdaling.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'say',
          title: 'Zeg het gewoon',
          teach: [
            'Zeg het gewoon. Een assertieve uitspraak heeft drie delen: wat je ziet, wat je denkt, wat je voorstelt. “De data beslaat twee weken. Ik vind dit te vroeg. Ik stel voor dat we de hele maand afwachten.”\n\nWeet je het niet: “Dat weet ik nog niet. Ik kom er donderdag bij je op terug.” Geeft een senior tegengas, bind dan niet meteen in en escaleer niet: “Terecht punt. Wat ik in de data zie, is dit. Hoe kijk jij daarnaar?” Eén keer rustig vasthouden is vaak genoeg.',
          ],
          why: [
            'Wat je ziet, denkt en voorstelt scheidt feit van mening en geeft de ander iets om op te antwoorden. Zeggen dat je het niet weet en wanneer je terugkomt, bewaart je geloofwaardigheid. Rustig vasthouden is geen ruzie zoeken.',
          ],
          simpler: [
            'Denk aan een rechter. De rechter noemt de feiten, weegt af en doet dan de uitspraak. Dat is kort en toch niet bot, want elk deel is te volgen. Zo bouw je ook je eigen uitspraak op.',
          ],
          ask: [
            'r1',
            'r6',
          ],
        },
        {
          id: 'recover',
          title: 'Herstel na een slecht overleg',
          teach: [
            'Herstel na een slecht overleg. Schrijf binnen 24 uur de feiten op, jouw aandeel, en wat je anders zou doen. Kom dan in actie: een kort bericht aan de persoon, zoals “Ik heb het gisteren niet goed uitgelegd; hier is het A4’tje.”\n\nHad je het mis, zeg dat dan snel; ook dat bouwt geloofwaardigheid op. Bespreek het met iemand die je vertrouwt. Eén slecht overleg bepaalt zelden wie je bent; hoe je het opvolgt vaak wel. De scherpe vraag: welk ene ding doe ik de volgende keer anders?',
          ],
          why: [
            'Wat je opschrijft binnen een dag, is nog vers en niet door piekeren vervormd. Een kort bericht herstelt de relatie voordat het verhaal vastligt. Snel een fout toegeven bouwt geloofwaardigheid, omdat het laat zien dat je aan de feiten hecht.',
          ],
          simpler: [
            'Denk aan een timmerman die ziet dat een plank scheef zit. De timmerman meldt het meteen en zet de plank recht. Dat zegt meer over het vakmanschap dan het feit dat de plank scheef zat.',
          ],
          example: {
            kind: 'worked',
            text: 'Je presenteerde de eerste resultaten aan het MT (managementteam) van een productiebedrijf. Na twee minuten viel de financieel directeur in: “Deze cijfers kloppen niet met de onze.” Je raakte de draad kwijt, raffelde de rest af en was te vroeg klaar. Nu zit je achter je bureau en speel je het steeds opnieuw af.\n\nStap 1, de feiten: het getal van de financieel directeur en het jouwe verschillen, waarschijnlijk door een andere periode of definitie. Je checkt het: zijn cijfer gaat over de hele fabriek, het jouwe over één lijn.\n\nStap 2, jouw aandeel: je noemde bron en definities niet aan het begin, en je nam geen pauze toen hij inviel.\n\nStap 3, vandaag in actie. Je mailt hem: “Je had een terecht punt over de cijfers. Wij gebruiken het stilstandlogboek van de lijn over maart; ik wil ze graag in een kwartier met de jouwe gelijktrekken, vóór het volgende MT.” Je vraagt je manager hoe het overkwam, en noteert de zin voor de volgende keer: “Goed punt. Welk cijfer heb jij?”',
            split: 'Stap 1',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat weet ik nog niet. Ik kom er donderdag bij je op terug.”',
      recall: [
        {
          q: 'Welke opening klinkt het zelfverzekerdst in een overleg met senioren?',
          options: [
            '“Mag ik misschien even iets vragen over de cijfers?”',
            '“Ik ben maar de consultant, maar…”',
            '“Ik heb één vraag over de cijfers:”',
            '“Ik wil jullie niet ophouden, maar nog één ding over de cijfers:”',
          ],
          answer: '“Ik heb één vraag over de cijfers:”',
          why: 'Excuses en voorbehouden maken je kleiner voordat je iets gezegd hebt. Ook een beleefd “mag ik misschien” of “ik wil jullie niet ophouden” doet dat.',
        },
        {
          q: 'Een senior manager vraagt iets wat je niet weet. Wat is het beste antwoord?',
          options: [
            '“Ik weet het niet zeker, maar ik denk dat het wel klopt.”',
            '“Dat weet ik nog niet. Ik kom er donderdag bij je op terug.”',
            '“Goede vraag. Ik zet hem op de lijst voor het volgende overleg.”',
            '“Dat weet mijn manager beter. Ik vraag of die je belt.”',
          ],
          answer: '“Dat weet ik nog niet. Ik kom er donderdag bij je op terug.”',
          why: 'Je geeft toe dat je het niet weet, en hij weet wanneer hij het wel hoort. Kom je donderdag echt terug, dan vertrouwt hij je juist meer. Een gok met een slag om de arm klinkt eerlijk, maar hij onthoudt de gok. Met een lijst of je manager weet hij nog niet wanneer er iets komt.',
        },
        {
          q: 'Je moet zo presenteren en voelt je zenuwen opkomen. Welk ademritme kan je hartslag helpen kalmeren?',
          options: [
            'Korte, snelle ademhalingen, zodat je meer zuurstof binnenkrijgt',
            'Diep inademen en dan je adem even vasthouden',
            'Langer in- dan uitademen',
            'Langer uit- dan inademen',
          ],
          answer: 'Langer uit- dan inademen',
          why: 'Een lange uitademing kan het kalmerende deel van je zenuwstelsel aanzetten, en binnen een minuut of twee kan je hartslag dalen.',
        },
        {
          q: 'Een overleg ging slecht en je blijft erover malen. Je wilt ervan leren. Wat doe je als eerste?',
          options: [
            'De feiten opschrijven, jouw aandeel, en wat je anders zou doen',
            'De ander meteen bellen om het uit te praten',
            'Het laten rusten en er volgende week op terugkomen',
            'Een lange mail sturen waarin je het overleg samenvat en je punten herhaalt',
          ],
          answer: 'De feiten opschrijven, jouw aandeel, en wat je anders zou doen',
          why: 'Feiten stoppen het malen in je hoofd en geven je een concrete volgende stap, zoals een kort bericht. Bel je meteen, dan praat je vanuit de emotie; na een week ligt het verhaal al vast.',
        },
        {
          kind: 'all',
          q: 'Je bent de jongste in een overleg met managers van de klant. Je wilt dat ze je serieus nemen. Wat helpt daarbij? Kies alle juiste antwoorden.',
          options: [
            'Je leert de belangrijkste cijfers uit je hoofd',
            'Je wacht met praten tot iemand je iets vraagt',
            'Je gaat aan tafel zitten, niet langs de muur',
            'Je begint met: “Sorry, misschien een domme vraag.”',
            'Je vraagt gewoon: “Wie neemt dit besluit?”',
            'Je zegt in de eerste tien minuten al iets',
          ],
          answers: [
            'Je leert de belangrijkste cijfers uit je hoofd',
            'Je gaat aan tafel zitten, niet langs de muur',
            'Je vraagt gewoon: “Wie neemt dit besluit?”',
            'Je zegt in de eerste tien minuten al iets',
          ],
          why: 'Mensen schatten je vroeg in, op je voorbereiding en je rust. Een plek aan tafel en een korte, directe vraag laten die zien. Wacht je lang, dan wordt je eerste zin steeds moeilijker. En met “sorry” zeg je zelf al dat je vraag niet telt.',
        },
        {
          kind: 'match',
          q: 'Een jonge collega vraagt je wat het impostersyndroom is. Koppel elk onderdeel aan de zin die erbij hoort.',
          pairs: [
            [
              'Impostersyndroom',
              'Je voelt je een bedrieger, ook al presteer je goed',
            ],
            [
              'Wat ertegen helpt',
              'Handelen op bewijs in plaats van wachten op zelfvertrouwen',
            ],
            [
              'Bij wie het veel voorkomt',
              'Bij mensen die hoog presteren en bij starters',
            ],
          ],
          why: 'Het gevoel zegt niets over je kunnen. Wat helpt is op bewijs handelen, en het komt vooral voor bij wie veel van zichzelf vraagt.',
        },
        {
          kind: 'order',
          q: 'Een collega levert zijn cijfers voor de derde keer te laat. Je wilt er rustig en duidelijk iets van zeggen, in drie zinnen. Zet ze in de goede volgorde.',
          items: [
            '“Dit is de derde keer dat de cijfers later komen.”',
            '“Ik denk dat we zo de stuurgroep niet halen.”',
            '“Zullen we de inleverdag naar dinsdag verzetten?”',
          ],
          why: 'Met een feit kan hij het niet oneens zijn, dus daar begin je mee. Dan snapt hij waarom je je zorgen maakt. En als laatste komt je voorstel, want daar kan hij ja of nee op zeggen. Zo eindigt het niet als een verwijt.',
        },
      ],
      practice: [
        {
          q: 'Een senior zegt in het overleg dat je voorstel te vroeg komt. Volgens jouw data kan het nu al, en je wilt hem meekrijgen. Wat is de beste reactie?',
          options: [
            '“Terecht punt. Dit laat de data zien. Hoe kijk jij daarnaar?”',
            '“Terecht punt. Wat moet er volgens jou eerst gebeuren?”',
            '“Ik snap je zorg. De data laat zien dat het nu al kan.”',
            '“Laten we na het overleg samen kijken of het te vroeg is.”',
          ],
          answer: '“Terecht punt. Dit laat de data zien. Hoe kijk jij daarnaar?”',
          why: 'Je erkent zijn punt, legt je data ernaast en vraagt hem mee te kijken. Vraag je wat er eerst moet gebeuren, dan geef je toe dat het te vroeg is, terwijl je data iets anders zegt. Zeg je dat het nu al kan, dan wordt het een wedstrijd. En wacht je, dan blijft zijn oordeel in de groep hangen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder en gaat zo een workshop leiden met acht ervaren planners, de meesten boven de 45. In de rij bij de koffie zegt er een half grappend: “Dus jij komt ons vertellen hoe we moeten plannen?”',
        ask: 'Wat zeg je, en hoe open je de workshop?',
        model: 'Ik zou glimlachen en zeggen: “Nee, jullie weten veel meer van plannen dan ik. Ik help zoeken waar de tijd blijft.” In de workshop zou ik openen met één scherp feit uit hun eigen data, en dan vragen: “Wat zien jullie hierin?” Zo staat hun vakkennis voorop en laat ik zien dat ik mijn huiswerk heb gedaan.',
        rubric: [
          'Reageert rustig zonder sorry te zeggen of defensief te worden',
          'Opent met een concreet feit uit hun eigen data',
          'Zet hun vakkennis centraal met een open vraag',
        ],
        pushback: {
          lines: [
            '“Niet persoonlijk bedoeld, maar ik maakte hier al planningen toen jij nog op de basisschool zat.”',
            '“We hebben wel vaker workshops gehad. Veel geeltjes, en daarna verandert er niks.”',
          ],
          model: '“Ik vat het niet persoonlijk op; juist om die ervaring zit je hier. Ik kom jullie niet vertellen hoe je moet plannen. Ik neem de data mee over waar klussen vastlopen, jullie vertellen me wat het betekent. En aan het eind kiezen we één ding, met een naam en een datum erbij.”',
          rubric: [
            'Reageert rustig op zijn ervaring, niet defensief',
            'Maakt zijn eigen rol helder',
            'Stelt een concrete uitkomst voor de workshop voor',
          ],
        },
      },
      sayIt: 'Leg een nieuwe junior consultant in 60 seconden uit hoe jij ermee omgaat dat je de jongste in de kamer bent.',
      terms: [
        {
          term: 'Voorbehoud',
          def: 'Een verzachtend zinnetje zoals “misschien een domme vraag”, dat je kleiner maakt voordat je iets gezegd hebt.',
        },
        {
          term: 'Impostersyndroom',
          def: 'Je een bedrieger voelen die door de mand gaat vallen, ondanks bewijs dat je het kunt (Clance en Imes, 1978).',
        },
        {
          term: 'Herkaderen',
          def: 'Zenuwen opwinding noemen, zodat je dezelfde spanning anders beleeft.',
        },
        {
          term: 'Assertieve uitspraak',
          def: 'Wat je ziet, wat je denkt, wat je voorstelt, gewoon gezegd.',
        },
        {
          term: 'Herstel',
          def: 'Feiten, jouw aandeel en één actie binnen 24 uur na een overleg dat slecht ging.',
        },
      ],
    },
    {
      id: 'pm.lead.stages',
      gist: 'Teams gaan van forming via storming en norming naar performing; onenigheid na de beleefde start is normaal, en een nieuw lid vraagt nieuwe afspraken.',
      title: 'Hoe teams zich ontwikkelen',
      pre: [
        {
          lintOk: 'Denken dat onenigheid betekent dat de consultant de grip kwijt is, is de echte zorg van een beginner; de les noemt het een normale fase.',
          q: 'Een nieuw projectteam was twee weken heel beleefd. Nu zijn mensen het oneens over hoe je stilstand meet. Wat is er waarschijnlijk aan de hand?',
          options: [
            'Dit is gewoon: mensen durven nu te zeggen wat ze echt vinden',
            'Het team is te vroeg begonnen en moet elkaar eerst leren kennen',
            'De projectleider heeft de overleggen niet meer in de hand',
            'De mensen passen niet bij elkaar, en dat zie je nu pas',
          ],
          answer: 'Dit is gewoon: mensen durven nu te zeggen wat ze echt vinden',
          why: 'In het begin is iedereen voorzichtig. Na een paar weken wordt het eerlijker, en dan botst het soms. Dat gaat hier over het werk, dus het helpt juist: straks meten jullie stilstand allemaal op dezelfde manier.',
        },
      ],
      parts: [
        {
          id: 'five',
          title: 'De vijf fasen van Tuckman',
          model: { id: 'pm.lead.stages.five', after: 0 },
          teach: [
            'Bruce Tuckman bekeek in 1965 onderzoek naar kleine groepen en stelde vier fasen voor: forming, storming, norming, performing. In 1977 voegde hij er met Mary Ann Jensen een vijfde aan toe: adjourning.\n\nForming: beleefd, onzeker, kijken naar de leider. Storming: onenigheid over doelen, rollen en aanpak. Norming: het team spreekt af hoe het werkt. Performing: het team doet het werk, grotendeels zelfstandig. Adjourning: het team stopt, en mensen hebben een goede afsluiting nodig.',
          ],
          why: [
            'Een groep begint beleefd en onzeker, bots daarna over doelen en rollen en spreekt dan af hoe het werkt. Pas daarna ontstaat grotendeels zelfstandig werk. Het einde vraagt een eigen afsluiting.',
          ],
          simpler: [
            'Denk aan een kikkervisje dat een kikker wordt. Het verandert van vorm in fasen: met staart, met poten, aan land. Een team verandert ook van karakter, en elke vorm vraagt iets anders van de leider.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'doing',
          title: 'Wat je per fase doet',
          teach: [
            'Wat je per fase doet. Forming: maak doel en rollen helder, en spreek vroeg werkafspraken af. Storming: smoor het niet; haal de onenigheid het overleg in en houd het bij het werk. Norming: schrijf de afspraken op, zoals hoe acties worden bijgehouden. Performing: stap terug en ruim obstakels op. Adjourning: markeer het einde en bedank mensen bij naam.',
          ],
          why: [
            'Elke fase heeft een eigen knelpunt: onduidelijkheid, onenigheid, losse afspraken of obstakels. Wie de onenigheid smoort, laat ze ondergronds verder gaan. Daarom haal je de onenigheid het overleg in en houd je die bij het werk.',
          ],
          simpler: [
            'Denk aan een regisseur van een toneelstuk. Bij de leesrepetitie legt de regisseur het stuk en de rollen uit. Botsen acteurs over de uitleg, dan haalt de regisseur dat naar boven in plaats van het te smoren. Later treedt de regisseur terug.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'critique',
          title: 'De kritiek op het model',
          teach: [
            'De kritiek. Tuckman baseerde het model vooral op therapie-, trainings- en laboratoriumgroepen, niet op werkteams, en zei dat zelf ook. Teams doorlopen de fasen niet altijd op volgorde: ze slaan storming over, vallen terug als er iemand wisselt, of stormen en presteren tegelijk.\n\nConnie Gersick (1988) volgde projectteams met een deadline en vond een ander patroon: een stabiele eerste helft, en dan rond het midden van hun tijd een uitbarsting van verandering, toen het team besefte dat de tijd begon te dringen.',
          ],
          why: [
            'Een model uit groepen in therapie en training zegt weinig over werkteams met een deadline. Gersick zag in projectteams een ander patroon, waarbij de omslag valt rond het midden van de tijd. Daarom is volgorde geen wet.',
          ],
          simpler: [
            'Denk aan een schaalmodel van een brug in een windtunnel. Het toont veel, maar de echte brug staat in regen, verkeer en bijzondere wind. Het model is een goede gids, geen plattegrond van wat er gaat gebeuren.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'vocabulary',
          title: 'Woordenschat, geen planning',
          teach: [
            'Gebruik Tuckman dus als woordenschat, niet als planning. “Volgens mij zitten we in storming” is bruikbaar in een overleg; “in week 4 moeten we in norming zitten” niet.\n\nNeem van Gersick de omslag halverwege (midpoint transition) over: plan een review halverwege. In een project van 12 weken benut een bewuste check rond week 6, “wat veranderen we voor de tweede helft?”, het moment waarop het team toch al klaar is om te veranderen.',
          ],
          why: [
            'Fasen als woorden helpen benoemen wat er speelt; een vast schema past niet bij elk team. Gersick vond een omslag rond het midden: het team merkt de tijd dringen en staat open voor verandering. Een review benut dat.',
          ],
          simpler: [
            'Denk aan een wandelaar die halverwege een lange tocht de markering passeert. Daar kijkt de wandelaar naar tijd en water en past het plan voor de rest aan. Zo’n moment in het midden is een natuurlijk moment voor een team om bij te sturen.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'newcomer',
          title: 'Als er iemand bijkomt',
          teach: [
            'Let als teamcaptain of projectleider op wanneer er iemand bij komt: het team zakt dan vaak een stukje terug naar forming. Leg het doel en de werkafspraken opnieuw uit, ook als het vanzelfsprekend voelt.\n\nTypische valkuil: storming als ramp zien en het gladstrijken, waardoor het ondergronds gaat. Dat heet kunstmatige harmonie: schijnbare eensgezindheid zonder echte discussie. Een scherpe vraag: waar gaat de discussie in dit team over, het werk of elkaar?',
          ],
          why: [
            'Een nieuwe collega verandert de verhoudingen, dus het team zoekt opnieuw naar rollen en regels. Het doel opnieuw uitleggen zet iedereen weer op hetzelfde beeld. Storming gladstrijken maakt de discussie onzichtbaar maar niet kleiner.',
          ],
          simpler: [
            'Denk aan een roeiploeg die een nieuwe roeier aan boord krijgt. De slagen lopen niet meer gelijk, dus de ploeg gaat even terug naar het ritme en de commando’s. Dat is geen falen, maar nodig.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een kunststofverwerker start je een team van zes mensen om afval op de spuitgietlijn te verminderen, voor 10 weken.\n\nWeek 1, forming: je zet het doel neer (afval van 6% naar 4%), de rollen, en één regel: elke actie krijgt een eigenaar en een datum. Week 3, storming: kwaliteit en productie discussiëren of afval een meetprobleem of een procesprobleem is. Je zet beide kijken op het bord en spreekt een test af: 50 onderdelen op beide manieren meten.\n\nWeek 5 van het spuitgietproject, het midden: een review halverwege, zoals Gersick aanraadt; het team schrapt één actie en voegt een matrijscheck toe. Week 7 komt er een nieuwe planner bij: je legt het doel en de regel opnieuw uit. Week 10, adjourning: een korte terugblik en een bedankje bij naam.',
            split: 'Week 5 van het spuitgietproject',
          },
          ask: [
            'r3',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Week drie, en ineens heeft iedereen een mening. Mooi, nu komen we ergens.”',
      recall: [
        {
          q: 'Een nieuw team was eerst beleefd. Nu zijn mensen het openlijk oneens over het doel en de aanpak. Tuckman gaf elke fase van een team een Engelse naam. Welke hoort hierbij?',
          options: [
            'Forming: elkaar leren kennen',
            'Norming: afspraken maken',
            'Storming: zeggen wat je dwarszit',
            'Adjourning: afscheid nemen',
          ],
          answer: 'Storming: zeggen wat je dwarszit',
          why: 'In het begin houden mensen zich in. Kennen ze elkaar beter, dan durven ze te zeggen waar ze het niet mee eens zijn. Dat hoort erbij. Praat het uit, want uit die onenigheid komen de afspraken waarmee het team verder kan.',
        },
        {
          q: 'Gersick zag dat projectteams vaak halverwege hun tijd wakker worden: ze zien de einddatum en willen het dan anders gaan doen. Jouw team loopt van week 14 tot week 38. In welke week plan je een moment om de aanpak te herzien?',
          options: [
            'Week 19',
            'Week 24',
            'Week 26',
            'Week 33',
          ],
          answer: 'Week 26',
          why: 'Van week 14 tot week 38 is 24 weken. De helft is 12, dus 14 + 12 = week 26. In week 19 voelt het einde nog ver weg en verandert er weinig. In week 33 is er te weinig tijd over om het nog anders te doen.',
          hint: 'Tel de eigen tijd van het team, van de eerste week tot de deadline.',
        },
        {
          q: 'Bruce Tuckman beschreef in 1965 hoe groepen zich ontwikkelen: eerst beleefd, dan onenigheid, dan afspraken en dan goed samenwerken. Je wilt dit bij een projectteam gebruiken. Waar moet je voor oppassen?',
          options: [
            'Hij keek vooral naar therapie- en trainingsgroepen, en weinig naar teams op het werk',
            'Hij was consultant en heeft zijn idee nergens op gebaseerd, ook niet op onderzoek',
            'Hij beschrijft hoe een team begint, en niet hoe het daarna goed gaat samenwerken',
            'Hij vergat dat een team ook stopt, en heeft dat later niet meer toegevoegd',
          ],
          answer: 'Hij keek vooral naar therapie- en trainingsgroepen, en weinig naar teams op het werk',
          why: 'In een therapiegroep is er geen einddatum en geen product. Een projectteam heeft die wel en kan zich dus anders ontwikkelen. Tuckman zei zelf dat zijn bronnen niet voor alle groepen gelden. Gebruik de fases als hulp om te kijken, niet als planning.',
        },
        {
          q: 'Een team werkt al maanden goed samen. Dan komt er een nieuwe collega bij. Volgens Tuckman verandert een team als de groep verandert. Wat kun je het best verwachten en doen?',
          options: [
            'Er verandert niets: een goed team neemt een nieuwe collega vanzelf op',
            'Het team valt uit elkaar, dus je neemt afscheid en begint opnieuw',
            'Er komt een lange ruzie, dus je houdt de nieuwe collega eerst apart',
            'Iedereen moet weer even wennen, dus je bespreekt doel en afspraken opnieuw',
          ],
          answer: 'Iedereen moet weer even wennen, dus je bespreekt doel en afspraken opnieuw',
          why: 'De nieuwe collega kent de afspraken niet die voor de rest vanzelf spreken. En de anderen weten nog niet wat ze aan hem hebben. Door het doel en de afspraken samen door te nemen, is dat snel voorbij.',
        },
        {
          kind: 'match',
          q: 'Volgens Tuckman doorloopt een team een paar fases. Koppel elke fase aan wat er dan gebeurt.',
          pairs: [
            [
              'Forming',
              'Beleefd, onzeker, kijken naar de leider',
            ],
            [
              'Norming',
              'Het team spreekt af hoe het werkt',
            ],
            [
              'Adjourning',
              'Het team stopt en mensen hebben een goede afsluiting nodig',
            ],
          ],
          why: 'Elke fase heeft een eigen kenmerk, en het einde van een team vraagt een afsluiting. Een hockeyseizoen sluit je af met een avond in het clubhuis, een project vaak met één mailtje. Adjourning vraagt iets meer: bedank mensen bij naam.',
        },
        {
          kind: 'all',
          q: 'In je nieuwe team botsen mensen over hoe het werk moet. Dat hoort bij een nieuw team, maar je wilt er wel beter uitkomen. Wat doe je als leider? Kies alle juiste antwoorden.',
          options: [
            'Zeggen dat het team het in grote lijnen eens is en doorgaan',
            'In het overleg vragen waarover ze het precies oneens zijn',
            'Het werk een tijdje niet meer bespreken tot het weer rustig is',
            'Ingrijpen als het over personen gaat in plaats van over het werk',
          ],
          answers: [
            'In het overleg vragen waarover ze het precies oneens zijn',
            'Ingrijpen als het over personen gaat in plaats van over het werk',
          ],
          why: 'Praat je er niet over, dan gaat het verder bij de koffieautomaat en hoor jij het niet meer. In het overleg kun je kiezen hoe het werk moet. Gaat het over personen, dan raken mensen gekwetst en wordt er niets besloten.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Twee managers in een nieuw team botsen over wie wat besluit. De projectleider wil dat het stopt. Wat is de beste aanpak?',
          options: [
            'De botsing openlijk bespreken en bij het werk houden',
            'De botsing onder vier ogen laten oplossen, buiten het overleg',
            'Het onderwerp schrappen zodat het team rustig blijft',
            'De sponsor vragen te beslissen wie wat besluit',
          ],
          answer: 'De botsing openlijk bespreken en bij het werk houden',
          close: 'De botsing onder vier ogen laten oplossen, buiten het overleg',
          why: 'De botsing gaat over wie wat besluit, en dat raakt het hele team. Bespreek je het openlijk, dan weet iedereen daarna waar hij aan toe is. Onder vier ogen is de beste weg als het iets persoonlijks tussen die twee is. Het onderwerp schrappen laat de botsing ondergronds doorgaan.',
        },
      ],
      situation: {
        scene: 'Bij een maker van metalen onderdelen discussieert je projectteam luid over de vraag of het knelpunt (bottleneck) de lakstraat of de lascel is. De projectleider van de klant neemt je apart: “Dit gaat slecht. Zullen we het overleg van volgende week afzeggen tot het wat rustiger is?”',
        ask: 'Wat raad je aan?',
        model: '“Ik zou het overleg laten doorgaan. Dit klinkt als storming, en het gaat over het werk, en dat is gezond. Laten we het gebruiken: beide kampen nemen data mee, we spreken vooraf af hoe we beslissen, zeg een week de wachtrij bij beide stations tellen, en daarop besluiten we.”',
        rubric: [
          'Herkent gezonde storming over het werk',
          'Houdt het conflict in het overleg',
          'Stelt een afgesproken manier voor om het met data te beslechten',
        ],
        pushback: {
          lines: [
            '“Gezond? Twee mensen liepen bijna de deur uit.”',
            '“Mijn directeur gaat hiervan horen en denkt dat het project een puinhoop is.”',
          ],
          model: '“Dan spreken we twee regels af voor het overleg: over de data, niet over de persoon, en iedereen maakt zijn punt af. Wordt het persoonlijk, dan praat ik apart met ze. Voor je directeur: ‘Het team is het oneens over het knelpunt; vrijdag beslissen we het met data.’ Dat klinkt als grip.”',
          rubric: [
            'Neemt zijn zorg serieus en zet spelregels neer',
            'Plant één-op-ééns als het persoonlijk wordt',
            'Geeft hem een heldere boodschap voor zijn directeur',
          ],
        },
      },
      sayIt: 'Leg een projectleider bij de klant in 60 seconden de fasen van Tuckman uit, inclusief wat het model niet beweert.',
      terms: [
        {
          term: 'Forming',
          def: 'De beleefde, onzekere start van een team, dat naar de leider kijkt (Tuckman).',
        },
        {
          term: 'Storming',
          def: 'De fase van onenigheid over doelen, rollen en aanpak.',
        },
        {
          term: 'Norming',
          def: 'De fase waarin het team afspreekt hoe het samenwerkt.',
        },
        {
          term: 'Performing',
          def: 'De fase waarin het team het werk doet, grotendeels zelfstandig.',
        },
        {
          term: 'Adjourning',
          def: 'Het einde van het team, als mensen een goede afsluiting nodig hebben (Tuckman en Jensen, 1977).',
        },
        {
          term: 'Omslag halverwege',
          def: 'De uitbarsting van verandering die Gersick rond de helft van de tijd zag in projectteams met een deadline.',
        },
      ],
    },
    {
      id: 'pm.lead.teams',
      gist: 'Vertrouwen maakt gezond conflict mogelijk en conflict echt commitment; wie zijn twijfels niet uitspreekt, steunt het besluit na het overleg niet.',
      title: 'Teamdynamiek',
      pre: [
        {
          q: 'In de overleggen van een projectteam is iedereen het altijd eens. Toch worden besluiten daarna niet uitgevoerd. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'Mensen houden hun twijfels voor zich en doen daarna hun eigen zin',
            'Mensen hebben zoveel geruzied dat ze te moe zijn voor het werk',
            'De notulen zijn slecht, dus niemand weet nog wat er besloten is',
            'Er zijn zoveel overleggen dat er geen tijd is voor de acties',
          ],
          answer: 'Mensen houden hun twijfels voor zich en doen daarna hun eigen zin',
          why: 'Een groep die het altijd eens is, bestaat bijna niet. Waarschijnlijk zeggen mensen hun twijfel niet hardop, maar voeren ze het besluit ook niet uit. Vraag dus in het overleg: “Wat zou hier mis kunnen gaan?”',
        },
      ],
      parts: [
        {
          id: 'pyramid',
          title: 'De piramide van Lencioni',
          model: { id: 'pm.lead.teams.pyramid', after: 0 },
          teach: [
            'Een veelgebruikt model komt uit The Five Dysfunctions of a Team (2002) van Patrick Lencioni. Vertrouwen maakt gezond conflict mogelijk; conflict maakt echt commitment mogelijk; commitment maakt aanspreken en resultaat mogelijk.\n\nVertrouwen betekent hier: “ik weet het niet” of “dat deed ik fout” kunnen zeggen zonder dat je ervoor betaalt. Commitment betekent achter een besluit gaan staan, ook als je ertegen was. Aanspreken (accountability) betekent dat teamleden elkaar op afspraken aanspreken, in plaats van dat aan de baas over te laten.',
          ],
          why: [
            'Wie een fout niet toegeeft, houdt ook de eigen mening voor zich. Zonder echte discussie staat niemand achter een besluit, en wie er niet achter staat, spreekt anderen er niet op aan. Elke laag rust op de laag eronder.',
          ],
          simpler: [
            'Denk aan een trap. Elke trede draagt de volgende: zonder onderste trede kom je niet omhoog. Zonder vertrouwen komt er geen echte discussie, en zonder discussie geen besluit waar iedereen achter staat.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'research',
          title: 'Veiligheid en bewijs',
          teach: [
            'Amy Edmondson gebruikt een verwant begrip uit haar onderzoek naar werkteams (1999): psychologische veiligheid, het gedeelde gevoel dat je in dit team dat soort risico kunt nemen. Googles Project Aristotle, een intern onderzoek naar de eigen teams (2015, gepubliceerd als handleiding, niet wetenschappelijk getoetst), noemde het de belangrijkste van vijf teamfactoren die het vond.\n\nExperts wijzen erop dat de piramide van Lencioni een managementfabel is, met weinig hard onderzoek erachter; het werk van Edmondson heeft er veel meer. Gebruik Lencioni als kaart voor het gesprek, niet als wetenschap.',
          ],
          why: [
            'De piramide van Lencioni is een managementfabel met weinig hard onderzoek erachter. Edmondsons werk is veel meer onderzocht, en Project Aristotle was intern en niet getoetst. Daarom gebruik je het model als kaart voor het gesprek.',
          ],
          simpler: [
            'Denk aan een ouderwetse toeristenkaart. De kaart wijst je goed de weg naar de grote straten, maar of een steegje echt bestaat, ziet alleen wie erheen loopt. Zo is Lencioni een kaart voor het gesprek, geen meting.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'recognise',
          title: 'Herken het in je team',
          teach: [
            'Herken het.\n\nWeinig vertrouwen: mensen checken na het overleg bij hun baas, niemand geeft een fout toe. Geen conflict: wat Lencioni kunstmatige harmonie noemt, waarbij overleggen soepel lopen en de echte discussie bij de koffieautomaat gebeurt. Geen commitment: “we kijken ernaar”, acties zonder eigenaar, besluiten die de week erna weer opengaan. Niemand spreekt elkaar aan: alleen de consultant loopt achter gemiste acties aan.',
          ],
          why: [
            'Elke laag heeft zichtbare tekenen die je in gedrag ziet. Soepele overleggen met de echte discussie bij de koffieautomaat wijzen op ontbrekend conflict. Acties zonder eigenaar tonen ontbrekend commitment.',
          ],
          simpler: [
            'Denk aan een vochtplek op een muur. Je ziet de lekkage niet, maar de plek laat zien dat er iets mis is. Zo zie je in een team de gevolgen: gemiste acties, stille mensen, besluiten die weer opengaan.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'outsider',
          title: 'Onenigheid veilig maken',
          teach: [
            'Als buitenstaander ben je niet de baas, maar je bepaalt mee het overleg. Maak onenigheid veilig: “Wat zou hier misgaan?” “Wie ziet het anders?” Doe een rondje en laat de stilste mensen eerst praten.\n\nEen premortem helpt: “Het is drie maanden later en dit is mislukt. Hoe kan dat?” Gary Klein, die de methode bedacht, noemt (2007) een onderzoek van Mitchell, Russo en Pennington (1989) waarin mensen zo’n 30% meer oorzaken bedachten als ze zich voorstelden dat het al gebeurd was. Pas daarna het plan aan op de oorzaken.',
          ],
          why: [
            'Je hebt als buitenstaander geen gezag, maar je bepaalt hoe het overleg loopt. Stille mensen laten beginnen voorkomt dat zij zich aan de luidere stemmen aanpassen. Een premortem maakt kritiek veilig omdat het om een denkbeeldige mislukking gaat.',
          ],
          simpler: [
            'Denk aan een voorzitter van een verenigingsvergadering die vraagt: “Wie ziet het anders?” en het woord geeft aan wie nog niets zei. Zo hoort de zaal ook de stille stemmen, niet alleen de luide.',
          ],
          ask: [
            'r2',
            'r3',
            'r6',
          ],
        },
        {
          id: 'commit',
          title: 'Commitment vastzetten',
          teach: [
            'Zet commitment vast. Sluit elk besluit af met wie, wat en wanneer, en vraag: “Kan iedereen hiermee leven?” Stilte is geen ja, dus vraag de stille mensen bij naam. Stuur de besluiten dezelfde dag rond.\n\nKen je grenzen. Zijn twee managers in een stille oorlog het echte probleem, dan los je dat niet op in het teamoverleg. Breng wat je zag, en wat het met het project doet, één-op-één naar de sponsor. Een scherpe vraag voor jezelf: wie praat er na het overleg, en met wie?',
          ],
          why: [
            'Stilte kan twijfel of onverschilligheid zijn, dus je haalt het ja zichtbaar op. Wie, wat en wanneer hardop maakt het controleerbaar. Een bericht dezelfde dag legt vast wat iedereen hoorde.',
          ],
          simpler: [
            'Denk aan een veilingmeester die “verkocht” roept en het hamertje neerlegt. Tot dat moment staat niets vast. Een besluit heeft ook zo’n moment nodig: hardop, met naam en datum.',
          ],
          example: {
            kind: 'faded',
            text: 'Een projectteam bij een machinebouwer: de teamleider onderhoud, de teamleider productie, twee operators, een planner en een kwaliteitsengineer. De overleggen zijn gezellig en er worden acties afgesproken, maar 60% is bij het volgende overleg niet gedaan.\n\nDe operators zeggen bijna nooit iets. Na afloop klaagt de teamleider productie bij jou over onderhoud.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Dit is kunstmatige harmonie zonder commitment, met daaronder weinig vertrouwen tussen productie en onderhoud.\n\nVolgend overleg: doe een rondje dat begint bij de operators, en houd een premortem op de belangrijkste actie. Sluit elke actie af met een eigenaar en een datum, en vraag iedereen bij naam of hij ermee kan leven.\n\nPraat daarna één-op-één met de teamleider productie: “Je hebt me dit nu drie keer verteld. Ben je bereid het hem zelf te zeggen, met mij erbij?” Blijkt het een dieper conflict tussen de twee leidinggevenden, breng het dan bij de sponsor.',
          },
          ask: [
            'r7',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dinsdag knikte iedereen. Donderdag wist niemand meer dat we het hadden afgesproken.”',
      recall: [
        {
          q: 'In een team mist iedereen afspraken, maar niemand zegt er iets van. Vraag je hoe het gaat, dan hoor je alleen “prima”. Lencioni tekent wat een team nodig heeft als een piramide. Waar begin je volgens hem?',
          options: [
            'Teamleden laten zeggen wie zijn afspraak niet nakwam',
            'Ieder laten vertellen waar hij hulp bij nodig heeft',
            'Het team hardop ja laten zeggen tegen het plan',
            'De resultaten van het team aan de muur hangen',
          ],
          answer: 'Ieder laten vertellen waar hij hulp bij nodig heeft',
          why: 'Onderaan de piramide ligt vertrouwen, en “alles prima” laat zien dat het ontbreekt. Durf je te zeggen dat iets je niet lukt, dan durf je daarna ook te botsen, ja of nee te zeggen en elkaar aan te spreken. Begin je hogerop, dan knikt iedereen en verandert er niets.',
        },
        {
          q: 'Je team lijkt akkoord, maar er gebeurt weinig. Wat is een teken van ontbrekend commitment?',
          options: [
            'Felle discussies in het overleg over de aanpak',
            'Mensen die kritische vragen stellen voordat ze met het plan instemmen',
            'Acties zonder eigenaar en besluiten die de week erna weer opengaan',
            'Een lange agenda die vaak niet af komt',
          ],
          answer: 'Acties zonder eigenaar en besluiten die de week erna weer opengaan',
          why: 'Wie echt achter een besluit staat, neemt een actie op zich en begint er volgende week niet opnieuw over. Felle discussie en kritische vragen zijn juist nuttig: dan ligt het bezwaar op tafel voordat jullie kiezen.',
        },
        {
          q: 'Je leidt als buitenstaander een overleg en twee mensen zeggen niets. Je wilt hun mening nog in dit overleg horen. Wat doe je?',
          options: [
            'Wachten tot ze zelf iets zeggen, zodat niemand zich gepusht voelt',
            'Hun manager vragen ze te zeggen dat ze moeten praten',
            'Na het overleg een anonieme enquête sturen',
            'Een rondje doen en de stilsten eerst laten praten',
          ],
          answer: 'Een rondje doen en de stilsten eerst laten praten',
          why: 'Hebben de ervaren mensen al iets gezegd, dan knikt de rest vaak mee. Mag een stille collega als eerste, dan hoor je wat hij zelf vindt. Iedereen komt aan de beurt, dus niemand voelt zich aangewezen.',
        },
        {
          q: 'Voor de start van een groot verbeterproject wil je weten wat het team dwarszit. Wat doet een premortem?',
          options: [
            'Twijfels boven tafel halen door je voor te stellen dat het plan al mislukt is',
            'Een project evalueren nadat het is afgerond, om te zien wat er misging en waarom',
            'Het budget controleren voordat het plan wordt goedgekeurd',
            'Vooraf de schuld verdelen, zodat niemand er later onderuit kan',
          ],
          answer: 'Twijfels boven tafel halen door je voor te stellen dat het plan al mislukt is',
          why: 'Zegt iemand “dit gaat mis”, dan lijkt hij een zeurpiet. Vraag je iedereen waarom het project is mislukt, dan is dat juist de opdracht. Zo hoor je de zorgen nu je er nog iets aan kunt doen.',
        },
        {
          kind: 'match',
          q: 'Patrick Lencioni beschreef wat een team nodig heeft om goed samen te werken. Koppel elk onderdeel aan wat het inhoudt.',
          pairs: [
            [
              'Vertrouwen',
              'Een fout kunnen toegeven zonder dat iemand het tegen je gebruikt',
            ],
            [
              'Commitment',
              'Achter een besluit staan, ook als je ertegen was',
            ],
            [
              'Aanspreken',
              'Teamleden spreken elkaar aan op afspraken',
            ],
          ],
          why: 'Wie een fout durft toe te geven, durft ook te zeggen dat hij het ergens niet mee eens is. Is dat gezegd, dan kan hij achter het besluit staan. En dan is het ook normaal om elkaar aan de afspraak te houden.',
        },
        {
          kind: 'all',
          q: 'Een collega maakt een training over samenwerken. Hij noemt Patrick Lencioni (een piramide van teamproblemen), Amy Edmondson (durven spreken in een team) en Googles onderzoek naar zijn eigen teams. Welke zinnen in zijn training kloppen? Kies alle juiste antwoorden.',
          options: [
            '“Andere wetenschappers hebben Googles onderzoek naar zijn teams getoetst”',
            '“Lencioni schreef een verhaal, met weinig hard onderzoek erachter”',
            '“Lencioni maakte zijn piramide na onderzoek bij echte teams”',
            '“Edmondson deed onderzoek bij echte teams”',
          ],
          answers: [
            '“Lencioni schreef een verhaal, met weinig hard onderzoek erachter”',
            '“Edmondson deed onderzoek bij echte teams”',
          ],
          why: 'Lencioni schreef een verzonnen verhaal over een directieteam. Dat is handig om over te praten, maar geen bewijs. Edmondson onderzocht echte werkteams. Google keek in Project Aristotle naar zijn eigen teams en schreef er een handleiding over, zonder toets door andere wetenschappers.',
        },
        {
          kind: 'order',
          q: 'Je team knikt bij het plan, maar je vermoedt stille twijfels. Je doet een premortem, een oefening voordat het project begint. Zet de stappen op volgorde.',
          items: [
            'Stel je voor dat het project over maanden mislukt is',
            'Vraag iedereen waarom het mislukte',
            'Gebruik de oorzaken om het plan aan te passen',
          ],
          why: 'Eerst de denkbeeldige mislukking, dan de oorzaken en dan het plan bijstellen. Zo komen twijfels boven voordat het mis gaat.',
        },
        {
          kind: 'all',
          q: 'Je team neemt een besluit in een overleg. Je wilt dat iedereen er echt achter staat en het ook uitvoert. Wat doe je? Kies alle juiste antwoorden.',
          options: [
            'Een besluit afsluiten met wie, wat en wanneer',
            'Doorgaan als niemand iets zegt, want dan is iedereen het eens',
            'De mensen die stil waren bij naam vragen of ze hiermee kunnen werken',
            'De besluiten dezelfde dag rondsturen',
          ],
          answers: [
            'Een besluit afsluiten met wie, wat en wanneer',
            'De mensen die stil waren bij naam vragen of ze hiermee kunnen werken',
            'De besluiten dezelfde dag rondsturen',
          ],
          why: 'Wie stil is, kan nog twijfelen, en die twijfel hoor je liever nu dan over drie weken. Met een naam en een datum weet iedereen wie begint. En staat het dezelfde dag op papier, dan onthoudt niemand een ander besluit.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'In een overleg wordt een besluit genomen, de operators zeggen niets. Wat is de beste afsluiting?',
          options: [
            'Samenvatten met eigenaar en datum, en de operators bij naam vragen of ze ermee kunnen leven',
            'Het besluit samenvatten met eigenaar en datum en vragen of er nog bezwaren zijn',
            'Stilte opvatten als instemming en doorgaan naar het volgende punt van de agenda',
            'Het besluit achteraf per mail bevestigen zonder het in het overleg nog te openen',
          ],
          answer: 'Samenvatten met eigenaar en datum, en de operators bij naam vragen of ze ermee kunnen leven',
          close: 'Het besluit samenvatten met eigenaar en datum en vragen of er nog bezwaren zijn',
          why: 'De operators hebben niets gezegd, en stilte is geen ja. Vraag je ze bij naam, dan krijg je een antwoord. Een algemene vraag naar bezwaren is genoeg in een groep waar iedereen al heeft meegepraat; hier blijft het waarschijnlijk weer stil.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder, in een team van planners en werkvoorbereiders. In overleggen praat de senior planner als eerste en het langst, en de rest is het met hem eens. Op de gang zeggen twee werkvoorbereiders tegen je dat het plan niet gaat werken.',
        ask: 'Wat verander je in het volgende overleg?',
        model: 'Ik zou de volgorde omgooien: “Voordat we besluiten, wil ik iedereen horen, te beginnen bij de werkvoorbereiders, want zij moeten dit bouwen.” Ik zou vragen: “Wat gaat hier in de praktijk mis?” En ik zou de senior planner vooraf vragen zijn mening tot het eind te bewaren, met als reden dat we de werkvoorbereiders mee willen krijgen.',
        rubric: [
          'Verandert wie als eerste praat in plaats van alleen om input te vragen',
          'Gebruikt een vraag die twijfels veilig maakt',
          'Bereidt de dominante persoon vooraf voor in plaats van hem in het overleg te confronteren',
        ],
        pushback: {
          lines: [
            '“Waarom moet ik ineens op mijn beurt wachten? Ik plan deze regio al twintig jaar.”',
            '“Als ze een probleem hadden met het plan, hadden ze dat kunnen zeggen. Niemand hield ze tegen.”',
          ],
          model: '“Juist om die twintig jaar wil ik jouw kijk, en die krijg je ook. Ik wil eerst iedereen horen, omdat sommige mensen pas praten als er ruimte is. Jij sluit de ronde af; daar weegt jouw ervaring het zwaarst. Zullen we het twee overleggen proberen?”',
          rubric: [
            'Erkent zijn ervaring en positie',
            'Houdt vast aan eerst ruimte voor de anderen',
            'Stelt een korte, concrete proef voor met een rol voor hem',
          ],
        },
      },
      sayIt: 'Leg een projectleider bij de klant in 60 seconden uit waarom een team dat het nooit oneens is een waarschuwingssignaal is.',
      terms: [
        {
          term: 'Commitment',
          def: 'Echt achter een keuze of belofte staan en ernaar handelen, ook bij een besluit waar je tegen was.',
        },
        {
          term: 'Aanspreken',
          def: 'Teamleden houden elkaar aan wat is afgesproken, in plaats van het aan de baas over te laten.',
        },
        {
          term: 'Psychologische veiligheid',
          def: 'Het gedeelde gevoel dat je fouten kunt toegeven en het oneens kunt zijn zonder daarvoor gestraft te worden (Edmondson).',
        },
        {
          term: 'Kunstmatige harmonie',
          def: 'Een team dat openlijke onenigheid vermijdt, zodat het conflict naar de gang verhuist (Lencioni).',
        },
        {
          term: 'Premortem',
          def: 'Je voorstellen dat het plan mislukt is en vragen waarom, voordat je begint (Klein).',
        },
      ],
    },
    {
      id: 'pm.lead.safety',
      gist: 'Psychologische veiligheid is het vertrouwen dat je een vraag, fout of zorg kunt uitspreken; leren vraagt hoge veiligheid én hoge normen.',
      title: 'Psychologische veiligheid opbouwen',
      pre: [
        {
          q: 'Een team moet elke week hoge doelen halen. Niemand geeft fouten toe, en problemen hoor je pas als ze groot zijn. Edmondson noemt vier soorten teams. Welke soort is dit?',
          options: [
            'De leerzone: er wordt veel gevraagd en mensen durven te praten',
            'De comfortzone: er wordt weinig gevraagd en mensen durven te praten',
            'De angstzone: er wordt veel gevraagd en mensen durven niet te praten',
            'De apathiezone: er wordt weinig gevraagd en mensen durven niet te praten',
          ],
          answer: 'De angstzone: er wordt veel gevraagd en mensen durven niet te praten',
          why: 'De doelen zijn hoog, dus er wordt veel gevraagd. Fouten blijven verborgen, dus mensen durven niet te praten. De doelen verlagen hoeft niet: zorg dat iemand die een fout meldt, een bedankje krijgt en geen straf.',
        },
      ],
      parts: [
        {
          id: 'zones',
          title: 'Veiligheid en normen',
          model: { id: 'pm.lead.safety.zones', after: 0 },
          teach: [
            'Psychologische veiligheid, zoals Amy Edmondson het bedoelt, is niet aardig doen. Het is het vertrouwen dat je een vraag, een fout of een zorg kunt uitspreken zonder gestraft of vernederd te worden. In The Fearless Organization (2018) zet ze het naast normen (standards): hoe veeleisend de doelen zijn.\n\nWeinig veiligheid, lage normen: de apathiezone (apathy zone). Veel veiligheid, lage normen: de comfortzone (comfort zone). Weinig veiligheid, hoge normen: de angstzone (anxiety zone). Allebei hoog: de leerzone (learning zone), waar mensen hun grenzen opzoeken en zeggen wat ze zien.',
          ],
          why: [
            'Veiligheid beslist of mensen spreken, normen beslissen of er iets te zeggen valt. Alleen veiligheid geeft comfort zonder groei, alleen hoge normen geeft angst. Pas allebei samen laat mensen hun grenzen opzoeken.',
          ],
          simpler: [
            'Denk aan een trapezewerker met een vangnet. Met net durft de artiest een gewaagde sprong en soms een val. Met net maar alleen een kleine sprong leert de artiest niets. Zonder net blijft de artiest op het platform.',
          ],
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'toolkit',
          title: 'De gereedschapskist voor leiders',
          teach: [
            'Edmondsons gereedschapskist voor leiders heeft drie delen. Schets het kader (set the stage): breng het werk als leerprobleem met echte onzekerheid, zodat inbreng nodig is (“dit hebben we op deze lijn nog nooit gedaan”). Nodig uit tot meedoen (invite participation): geef je eigen feilbaarheid (fallibility) toe (“misschien mis ik iets”) en stel echte vragen. Reageer productief (respond productively): bedank mensen die iets aankaarten, zie falen als informatie, en treed op bij duidelijke regelovertreding.',
          ],
          why: [
            'Wie het werk als leerprobleem presenteert, laat zien dat inbreng nodig is en niet brutaal. Een eigen fout toegeven laat zien dat spreken veilig is. Bedanken en zichtbaar oplossen maakt melden de moeite waard.',
          ],
          simpler: [
            'Denk aan de gastvrouw van een talkshow. De gastvrouw zet het onderwerp neer, nodigt de gasten uit en reageert op wat ze zeggen zonder iemand af te kappen. Zo durven gasten ook te zeggen wat ze echt vinden.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'response',
          title: 'De reactie telt',
          teach: [
            'In de reactie wordt het gewonnen of verloren. De eerste keer dat een operator een probleem meldt en een zucht krijgt, leert het team te zwijgen. Een bruikbare zin: “Dank dat je het zegt. Wat zie je?”\n\nHet is geen “alles mag”. Edmondson onderscheidt verwijtbaar gedrag (blameworthy act), zoals bewust een veiligheidsstap overslaan, van eerlijke fouten en mislukte experimenten. Duidelijk zijn over die grens maakt mensen juist veiliger, omdat ze weten waar hij ligt.',
          ],
          why: [
            'Mensen leren van de eerste reactie of melden loont. Een zucht leert het team te zwijgen, een dankwoord het tegenovergestelde. Een duidelijke grens voor verwijtbaar gedrag maakt eerlijke fouten juist veiliger.',
          ],
          simpler: [
            'Denk aan een ideeënbus op de afdeling. Is het antwoord op ingestuurde ideeën een zucht, dan stopt iedereen met insturen. Komt er een bedankje en een zichtbare verandering, dan blijft de bus vol.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'measure',
          title: 'Meten en omdraaien',
          teach: [
            'Meten. Edmondsons vragenlijst uit 1999 gebruikte zeven stellingen, zoals “Als je in dit team een fout maakt, wordt die je vaak kwalijk genomen”. Sommige zijn negatief geformuleerd, dus die draai je om voordat je middelt: op een schaal van 1 tot 7 wordt een 6 een 2. Lage scores laten zien waar je moet kijken, niet wie de schuld heeft.\n\nLater onderzoek, met een meta-analyse van Frazier en collega’s (2017), koppelt het aan leergedrag en prestaties, al verschilt de grootte van het effect.',
          ],
          why: [
            'Bij sommige stellingen betekent een hoge score iets slechts, dus je draait ze om voordat je middelt. Anders heffen goed en slecht elkaar op. Lage scores wijzen een plek aan, niet een schuldige.',
          ],
          simpler: [
            'Denk aan een rij kranen waarvan sommige de verkeerde kant op draaien. Wie de standen optelt zonder te corrigeren, leest het verkeerde gemiddelde. Corrigeer de kranen die omgekeerd werken voordat je optelt.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'start',
          title: 'Bij jezelf beginnen',
          teach: [
            'Als buitenstaander kun je een cultuur niet repareren, maar je bepaalt je eigen overleggen: zeg als eerste “dat deed ik fout”. Als teamcaptain kun je meer: hoe je op het eerste slechte nieuws reageert, zet maandenlang de toon.\n\nTypische valkuil: aankondigen dat “dit een veilige ruimte is”, wat niemand gelooft tot ze zien hoe je reageert. Tegenspreken naar boven vraagt extra tact: houd het bij het gezamenlijke doel. Een scherpe vraag: wanneer vertelde iemand me voor het laatst iets wat ik niet wilde horen, en wat deed ik toen?',
          ],
          why: [
            'Het team kijkt hoe jij reageert, niet wat je aankondigt. Zelf een fout toegeven laat zien wat veilig is. De reactie op het eerste slechte nieuws zet de toon, omdat het team daaruit afleidt wat spreken kost.',
          ],
          simpler: [
            'Denk aan een imker die rustig de kast opent. De bijen volgen de rust van de imker. Een schrikreactie maakt het hele volk onrustig, dus de toon van de imker bepaalt de toon van de kast.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een voedingsmiddelenfabriek coach je de teamleider van de inpakhal. Bijna-ongevallen (near-misses), voorvallen die bijna schade gaven, worden zelden gemeld: drie dit jaar, terwijl de veiligheidskundige er tientallen schat. Vorige maand meldde een operator er een, en de teamleider zei waar de ploeg bij stond: “Hoe kon je dat nou niet zien?”',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Dit is de angstzone: hoge normen, weinig veiligheid, en de reactie heeft het melden de kop ingedrukt. Coach de teamleider onder vier ogen. Schets het kader: “we hebben de bijna-ongevallen nodig om het echte ongeluk te voorkomen.” Nodig uit: bij elk startoverleg van de dienst vraagt hij “wat ging er gisteren bijna mis?” en deelt hij er zelf een. Reageer: bedank elke melding en los er zichtbaar één op.\n\nTrek de grens duidelijk: lockout overslaan, de procedure die de energie van een machine vergrendelt voor je eraan werkt, is verwijtbaar; een bijna-ongeval melden nooit. Volg het aantal meldingen per week als signaal.',
          },
          ask: [
            'r6',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Hier meldt niemand iets. Of we zijn perfect, of mensen zijn bang.”',
      recall: [
        {
          q: 'Een vragenlijst van Edmondson meet of mensen durven spreken: hoe hoger de score, hoe veiliger het team. Een operator geeft drie negatieve stellingen, zoals “fouten worden je hier nagedragen”, een 3, 5 en 2. De schaal loopt van 1 (oneens) tot 7 (eens). Wat is zijn gemiddelde score?',
          options: [
            '3,33',
            '3,67',
            '4,67',
            '5,33',
          ],
          answer: '4,67',
          why: 'Bij een negatieve stelling betekent een hoog cijfer juist onveilig. Daarom draai je het om: een 7 wordt een 1, dus je rekent 8 min het cijfer. Dat geeft 5, 3 en 6. Samen 14, gedeeld door 3 is ongeveer 4,67. Vergeet je het omdraaien, dan kom je op 3,33.',
          hint: 'Kijk eerst wat een hoge score op deze stellingen betekent, en tel dan pas op.',
        },
        {
          q: 'Iemand kaart in je overleg een probleem aan. Welke reactie bouwt het meest aan psychologische veiligheid?',
          options: [
            '“Heb je voor dit probleem ook al een oplossing?”',
            '“Dank dat je het zegt. Wat zie je gebeuren?”',
            '“Laten we dit na het overleg apart bespreken.”',
            '“Klopt, dat staat al op de lijst voor deze maand.”',
          ],
          answer: '“Dank dat je het zegt. Wat zie je gebeuren?”',
          why: 'Hij merkt dat het goed was om iets te zeggen, en de rest ziet dat ook. Vraag je om een oplossing, dan houdt iemand zonder oplossing de volgende keer zijn mond. “Dat staat al op de lijst” maakt de melding overbodig.',
        },
        {
          q: 'Een team heeft een prettige sfeer, maar niemand wordt echt uitgedaagd. Wat gebeurt er waarschijnlijk?',
          options: [
            'Overleggen zijn prettig, maar er wordt weinig geleerd of verbeterd',
            'Mensen verbergen fouten uit angst voor straf',
            'Mensen spreken zich uit, maar de doelen zijn te zwaar om te halen',
            'Mensen doen het minimale en niemand zegt iets',
          ],
          answer: 'Overleggen zijn prettig, maar er wordt weinig geleerd of verbeterd',
          why: 'Mensen voelen zich veilig, dus ze durven best iets te zeggen. Maar niemand vraagt om beter, dus is er ook geen reden voor. Edmondson noemt dat de comfortzone. Leg de lat hoger en houd de sfeer zo; dan gaan ze leren.',
        },
        {
          q: 'Een manager wil dat mensen fouten durven te melden. Hij denkt dat hij dan niemand meer mag aanspreken. Volgens onderzoeker Amy Edmondson mag dat soms wel. Wie van deze vier mag hij erop aanspreken?',
          options: [
            'De monteur die een verkeerd onderdeel plaatste en dat meldde',
            'De planner die een nieuwe aanpak probeerde, die mislukte',
            'De nieuwe operator die een stap miste die niemand hem leerde',
            'De operator die een veiligheidsstap oversloeg om op tijd te zijn',
          ],
          answer: 'De operator die een veiligheidsstap oversloeg om op tijd te zijn',
          why: 'Hij kende de regel en sloeg hem bewust over, en zo kan iemand gewond raken. Een eerlijke fout, een mislukte proef of een stap die je nooit leerde is informatie: daar vraag je door. Is die grens duidelijk, dan durven mensen hun fouten juist te noemen.',
        },
        {
          kind: 'match',
          q: 'Edmondson kijkt in een team naar twee dingen: durven mensen te zeggen wat ze denken, en wordt er veel van hen gevraagd? In welke zone zit elk team?',
          pairs: [
            [
              'Een magazijn zonder doelen: wie een idee heeft, houdt het voor zich',
              'Apathiezone',
            ],
            [
              'Een verkoopteam met een zwaar doel: wie achterloopt, zegt dat pas als het te laat is',
              'Angstzone',
            ],
            [
              'Een keuken met strenge eisen: de jongste kok zegt dat een gerecht niet goed is',
              'Leerzone',
            ],
          ],
          why: 'In het magazijn durft niemand iets te zeggen en wordt er weinig gevraagd. In het verkoopteam ligt de lat hoog, maar verbergen mensen hun problemen uit angst. In de keuken ligt de lat ook hoog, en zelfs de jongste durft te praten. Daar leert het team van wat misgaat.',
        },
        {
          kind: 'order',
          q: 'Je team praat weinig over wat er misgaat. Volgens Edmondson doet een leider drie dingen om dat te veranderen, vóór, tijdens en na het moment dat iemand iets zegt. Zet ze in volgorde.',
          items: [
            'Uitleggen waarom je het moet horen als er iets misgaat',
            'Mensen vragen wat zij zien en wat zij denken',
            'Bedanken en iets doen met wat iemand vertelt',
          ],
          why: 'Mensen moeten eerst weten dat je slecht nieuws nodig hebt. Dan helpt een echte vraag om te beginnen. En hoe je reageert, bepaalt of iemand het nog eens doet: word je boos, dan was dit de laatste keer.',
        },
        {
          kind: 'all',
          q: 'Je wilt dat mensen in een team durven zeggen wat misgaat, maar je bent niet hun baas. Je bent bijvoorbeeld consultant of aanvoerder. Wat kun je doen? Kies alle juiste antwoorden.',
          options: [
            'Zelf als eerste zeggen dat je iets fout deed',
            'Aankondigen dat dit een veilige ruimte is',
            'Het eerste slechte nieuws rustig en dankbaar ontvangen',
            'De cultuur van de hele organisatie herstellen',
          ],
          answers: [
            'Zelf als eerste zeggen dat je iets fout deed',
            'Het eerste slechte nieuws rustig en dankbaar ontvangen',
          ],
          why: 'Je eigen gedrag en je reactie op slecht nieuws zijn het deel dat jij bepaalt. Een aankondiging wordt pas geloofd als de reactie klopt.',
        },
      ],
      practice: [
        {
          q: 'Een nieuwe medewerker meldt in het overleg een fout van zichzelf. Wat is de beste reactie van de teamleider?',
          options: [
            '“Goed dat je het zegt. Hoe kon het gebeuren, denk je?”',
            '“Geen probleem, zo erg is het niet. We gaan door.”',
            '“Goed dat je het zegt. Let er de volgende keer beter op.”',
            '“Dank je. Dat bespreken we straks samen, en niet hier.”',
          ],
          answer: '“Goed dat je het zegt. Hoe kon het gebeuren, denk je?”',
          why: 'Bedanken en doorvragen levert informatie op: misschien was het formulier onduidelijk. “Zo erg is het niet” klinkt aardig, maar niemand leert iets. “Let beter op” legt het bij de persoon, en apart nemen klinkt voor de rest als straf.',
        },
      ],
      situation: {
        scene: 'Je bent captain van een team van vier consultants. In het wekelijkse teamoverleg noemt niemand een probleem bij een klant tot het een crisis is geworden. Vorige week hield een junior twee weken verborgen dat een datalevering was uitgelopen.',
        ask: 'Wat verander je?',
        model: 'Ik zou bij mezelf beginnen: het volgende overleg openen met iets wat ik die week fout deed. Dan een vast rondje: “Wat staat er bij jouw klant op het spel, ook als het klein is?” Als de uitloop van de junior ter sprake komt, reageer ik met “Dank je, wat heb je nodig?”, geen preek. Onder vier ogen zou ik hem vragen wat het lastig maakte om het eerder te zeggen.',
        rubric: [
          'Laat eerst zijn eigen feilbaarheid zien',
          'Bouwt een vast moment in om risico’s te melden',
          'Reageert productief en vraagt onder vier ogen wat er in de weg zat',
        ],
        pushback: {
          lines: [
            '“Als we elk overleg met fouten beginnen, lijken we wel amateurs.”',
            '“Hij had het gewoon moeten zeggen. Dat is professioneel gedrag.”',
          ],
          model: '“Het blijft binnen het team; klanten zien het resultaat: minder verrassingen. En ja, hij had het moeten zeggen, en dat zeg ik hem ook. Maar als je mond opendoen riskant voelde, gebeurt het weer bij iemand anders. Laten we het risicorondje een maand proberen en kijken wat er bovenkomt.”',
          rubric: [
            'Scheidt het interne overleg van hoe klanten het team zien',
            'Spreekt de junior aan en pakt tegelijk het klimaat aan',
            'Stelt een proef met een einddatum voor',
          ],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden uit hoe je het veilig maakt om problemen te melden zonder de normen te verlagen.',
      terms: [
        {
          term: 'Apathiezone',
          def: 'Weinig veiligheid en lage normen: mensen zeggen niks en doen geen extra moeite (Edmondson).',
        },
        {
          term: 'Comfortzone',
          def: 'Veel veiligheid en lage normen: prettig, maar niemand wordt uitgedaagd.',
        },
        {
          term: 'Angstzone',
          def: 'Hoge normen en weinig veiligheid: mensen werken hard maar verstoppen problemen.',
        },
        {
          term: 'Leerzone',
          def: 'Veel veiligheid en hoge normen: mensen zoeken hun grenzen op en zeggen wat ze zien.',
        },
        {
          term: 'Feilbaarheid',
          def: 'Ongelijk kunnen hebben; een leider die dat toegeeft, nodigt anderen uit hun mond open te doen.',
        },
        {
          term: 'Verwijtbaar gedrag',
          def: 'Bewust een duidelijke regel overtreden, zoals een veiligheidsstap overslaan; anders dan een eerlijke fout.',
        },
      ],
    },
  ],
};
