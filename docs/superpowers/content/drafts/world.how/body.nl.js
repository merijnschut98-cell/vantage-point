// world.how (NL), onderwerp body: Het lichaam. Vier niveaus als microlessen. Concept; cijfers en veiligheidsregels met bron in README-body.md.
export default {
  lessons: [
    {
      id: 'world.how.body',
      gist: 'Longen, darmen, bloed en afweer doen elk hun werk en zijn van elkaar afhankelijk, en bij alarmtekenen bel je 112.',
      title: 'Vier systemen, één lichaam',
      pre: [
        {
          q: 'Raad eens: een rode bloedcel vertrekt uit je grote teen. Hoe vaak komt hij door je hart voordat hij weer in die teen is?',
          hint: 'Het bloed moet onderweg ook ergens nieuwe zuurstof halen.',
          options: ['Eén keer, op de weg naar de longen', 'Twee keer, met de longen ertussen', 'Drie keer, met ook de darmen ertussen', 'Geen keer, de beenspieren pompen het rond'],
          answer: 'Twee keer, met de longen ertussen',
          why: 'Het bloed gaat eerst naar de rechterkant van het hart en naar de longen. Daarna komt het terug bij de linkerkant, die het weer het lichaam in pompt.',
        },
      ],
      parts: [
        {
          id: 'lungs',
          title: 'Longen: de ingang',
          teach: [
            'Je longen halen zuurstof binnen en voeren koolzuurgas (CO2) af.\n\nDe lucht gaat via steeds kleinere buisjes naar miljoenen longblaasjes. Die hebben een flinterdunne wand met haarvaatjes eromheen, de kleinste bloedvaten. Zuurstof gaat door die wand het bloed in, CO2 gaat de andere kant op.',
          ],
          why: ['Veel kleine blaasjes geven samen een enorm oppervlak. Hoe meer wand, hoe meer gas er tegelijk doorheen kan.'],
          simpler: ['Zie de longen als het laadperron van een fabriek. Hoe meer laaddeuren, hoe meer vrachtwagens tegelijk kunnen lossen en laden.'],
          ask: ['r0'],
        },
        {
          id: 'heart',
          title: 'Hart: twee pompen',
          teach: [
            'Je hart is een spier met twee helften die elk als pomp werken.\n\nHart rechts krijgt zuurstofarm bloed uit het lichaam en pompt het naar de longen. Hart links krijgt zuurstofrijk bloed uit de longen en pompt het het lichaam in. Dit heet de dubbele bloedsomloop.\n\nSlagaders lopen van het hart af, aders lopen ernaartoe.',
          ],
          why: ['Zo blijven zuurstofrijk en zuurstofarm bloed gescheiden. Het bloed krijgt na de longen een nieuwe duw, anders haalt het je tenen niet op tijd.'],
          simpler: ['Twee rondjes: een klein rondje langs de longen om zuurstof te tanken, een groot rondje door het lichaam om die af te leveren.'],
          ask: ['r1'],
          model: { id: 'world.how.body.circuit', after: 0 },
        },
        {
          id: 'gut',
          title: 'Spijsvertering: brandstof',
          teach: [
            'Spijsvertering breekt eten af tot stukjes die klein genoeg zijn om in je bloed te komen.\n\nHet begint in je mond, gaat verder in je maag en vooral in de dunne darm. Daar komen de meeste voedingsstoffen in het bloed en de lymfe. De dikke darm haalt nog water en zouten terug, en er leven veel darmbacteriën.',
          ],
          why: ['Een boterham past niet door een darmwand. Pas als hij tot kleine moleculen is afgebroken, kan je lichaam er iets mee.'],
          simpler: ['Het is een sorteerband. Grote pakketten worden steeds kleiner gemaakt, en wat bruikbaar is, gaat van de band af het bloed in.'],
          ask: ['r2'],
        },
        {
          id: 'immune',
          title: 'Afweer: de bewaking',
          teach: [
            'Je afweer houdt ziekteverwekkers tegen. Eerst zijn er muren: je huid en slijmvliezen. Komt er toch iets binnen, dan reageren snelle, algemene cellen die indringers opeten. Daar wordt een plek vaak rood en warm van.',
            'Daarna volgt een gerichte reactie: je lichaam maakt antistoffen die precies op deze ene indringer passen. Die opbouw duurt dagen. Er blijven geheugencellen over, die bij een volgende keer veel sneller reageren.',
          ],
          why: ['Muren en snelle cellen werken meteen, maar grof. Een gerichte aanval is beter, maar moet eerst gebouwd worden.', 'Daardoor word je van sommige ziekten maar één keer ziek: de tweede keer is je afweer de ziekteverwekker voor.'],
          simpler: ['Zie een club met een portier en beveiligers. De portier houdt de meeste gasten buiten. Glipt er toch iemand door, dan grijpen de beveiligers meteen in en zetten hem eruit.', 'Na zo een avond hangt de foto van die gast bij de deur. Komt hij nog eens, dan herkennen de beveiligers hem direct en staat hij snel weer buiten.'],
          ask: ['r3'],
        },
        {
          id: 'together',
          title: 'Samen op het veld',
          teach: [
            'De systemen zijn één keten: longen leveren zuurstof, darmen leveren brandstof, bloed vervoert beide, en de spieren gebruiken ze.\n\nVraagt een onderdeel meer, dan schakelt de rest mee. Bij inspanning gaan je ademhaling en hartslag omhoog. Zo komt er meer zuurstof aan en gaat er meer CO2 weg.',
          ],
          why: ['Spieren kunnen maar een kleine voorraad zelf bewaren. Bij hard werken moet de aanvoer dus meteen omhoog.'],
          simpler: ['Gaat de productielijn harder draaien, dan moeten de toevoer van grondstof en de afvoer van afval mee, anders loopt de lijn vast.'],
          example: {
            kind: 'worked',
            text: 'Je trapt na een avondmaaltijd meteen aan voor een sprinttraining.\n\nStap 1: je darmen zijn nog aan het verteren en vragen bloed.\nStap 2: je beenspieren vragen nu ook bloed, voor zuurstof en brandstof.\nStap 3: je hart en longen gaan harder werken en het lichaam verdeelt de stroom.\n\nDaarom voelt een volle maag bij sprinten vaak zwaar: twee klanten willen tegelijk bediend worden.',
          },
          ask: ['r4', 'c1'],
        },
        {
          id: 'alarm',
          title: 'Alarm: hart en hersenen',
          teach: [
            'Zware pijn of druk op de borst die niet weggaat als je rustig zit, ook met zweten of misselijkheid: bel 112. De Hartstichting zegt: ook in rust langer dan 5 minuten, en ga niet zelf rijden.\n\nZakt iemand in elkaar en ademt hij niet normaal: bel 112, reanimeer en gebruik een AED.',
            'Bij een beroerte zit een bloedvat in de hersenen dicht of is het kapot. Let op mond (scheef), spraak (verward) en arm (krachteloos). Dan bel je direct 112, ook als het snel overgaat. Onthoud hoe laat het begon en geef niets te eten of te drinken.',
          ],
          why: ['Hartspier en hersencellen zonder bloed raken beschadigd. Hoe eerder de behandeling, hoe minder schade.', 'Klachten die vanzelf overgaan kunnen een TIA zijn, een korte afsluiting. De begintijd helpt de arts de behandeling te kiezen.'],
          simpler: ['Zie het als een brandmelder. Gaat hij af, dan ga je niet eerst kijken of het misschien vanzelf stopt. Je belt, en de mensen met de spullen komen naar jou toe.', 'Onthoud drie woorden: mond, spraak, arm. Zie je bij iemand plotseling iets vreemds aan één ervan, dan is dat al genoeg om meteen 112 te bellen.'],
          ask: ['r5', 'c0'],
        },
        {
          id: 'allergy',
          title: 'Alarm: allergie',
          teach: [
            'Bij een allergie reageert de afweer te heftig op iets onschuldigs. Een ernstige vorm (anafylaxie) kan gevaarlijk zijn.\n\nHet Rode Kruis zegt: bel 112 bij hevige benauwdheid, zwelling van hals of keel, de combinatie duizeligheid, hoesten, druk op de borst en heesheid, of sufheid. Heeft iemand een eigen adrenalinepen, help hem die te gebruiken als hij dat aangeeft. Nooit andermans pen.',
          ],
          why: ['De reactie kan binnen minuten ademen lastig maken en de bloeddruk laten zakken. Afwachten kost de tijd die je niet hebt.'],
          simpler: ['Je afweer slaat alarm alsof er brand is, terwijl het een pinda is. Het alarm zelf is dan het gevaar.'],
          ask: ['r6'],
        },
      ],
      said: 'Wat je hoort: “Het was zo weer over, dus dat komt wel goed.”',
      recall: [
        {
          q: 'Een collega vraagt waarom je longen miljoenen piepkleine blaasjes hebben en niet gewoon twee grote ballonnen. Wat is het voordeel van die kleine blaasjes?',
          hint: 'Vergelijk hoeveel wand je krijgt bij veel kleine of bij twee grote.',
          options: ['Samen geven ze veel meer wand voor het gas', 'De blaasjes bewaren lucht voor een noodgeval', 'De blaasjes pompen de lucht zelf het bloed in', 'Kleine blaasjes houden de lucht langer warm'],
          answer: 'Samen geven ze veel meer wand voor het gas',
          why: 'Zuurstof en CO2 gaan door de wand van de blaasjes. Veel kleine blaasjes geven samen veel meer wand, dus er kan meer gas tegelijk wisselen. Ze pompen zelf niets en bewaren geen noodvoorraad.',
        },
        {
          q: 'In een boek over het lichaam zie je dat de linkerhartkamer een veel dikkere spierwand heeft dan de rechter. Waarom is dat zo?',
          hint: 'Kijk waar elke kamer het bloed heen moet duwen.',
          options: ['Het zuurstofarme bloed komt links binnen', 'Links moet het bloed verder en harder duwen', 'Links pompt per slag veel meer bloed dan rechts', 'Links pompt ook de lucht naar de longen'],
          answer: 'Links moet het bloed verder en harder duwen',
          why: 'De weg door het lichaam is lang en geeft veel weerstand, de weg naar de longen is kort. Daarom moet links harder duwen. De twee kamers pompen per slag wel ongeveer evenveel bloed.',
        },
        {
          q: 'Je eet een boterham. Zet in de goede volgorde wat er gebeurt met een suikerdeeltje uit dat brood, tot het je kuitspier voedt.',
          kind: 'order',
          hint: 'Begin waar je kauwt en eindig bij de spier die het gebruikt.',
          items: ['Je kauwt, en het brood begint uit elkaar te vallen', 'Je maag kneedt en verwerkt de hap verder', 'In de dunne darm gaat het deeltje door de darmwand', 'Je bloed vervoert het deeltje naar je been', 'Je kuitspier neemt het op en gebruikt het'],
          why: 'Spijsvertering maakt eerst klein, dan gaat het deeltje in de dunne darm naar binnen. Daarna doet het bloed het vervoer. Zonder die stappen kan de spier er niet bij.',
        },
        {
          q: 'Je had als kind de mazelen. Jaren later komt dat virus weer bij je binnen, maar je wordt niet ziek. Waardoor komt dat?',
          hint: 'Wat bleef er na de eerste keer in je lichaam achter?',
          options: ['Je huid laat dit ene virus niet meer door', 'Het virus is sinds je jeugd veel zwakker geworden', 'Je bloed bevat nog het medicijn van toen', 'Je afweer herkent het en reageert meteen'],
          answer: 'Je afweer herkent het en reageert meteen',
          why: 'Na de eerste infectie blijven geheugencellen over. Komt hetzelfde virus terug, dan maken ze snel veel antistoffen, vaak voordat je iets merkt. Je huid kijkt niet naar één soort virus, en medicijnen blijven niet jaren in je bloed.',
        },
        {
          q: 'Tijdens een wedstrijd sprint je een paar keer achter elkaar. Je hartslag en ademhaling gaan flink omhoog. Wat bereikt je lichaam daarmee vooral?',
          hint: 'Wat hebben je beenspieren nu veel sneller nodig, en wat moet er weg?',
          options: ['Je eten verteert sneller en levert direct brandstof', 'Je maakt in korte tijd extra bloed aan voor je benen', 'Je spieren krijgen sneller zuurstof en raken CO2 kwijt', 'Je spieren worden warmer en daardoor vooral soepeler'],
          answer: 'Je spieren krijgen sneller zuurstof en raken CO2 kwijt',
          why: 'Sneller ademen haalt meer zuurstof binnen en blaast meer CO2 uit. Een snellere hartslag brengt dat bloed vaker rond. Eten verteren gaat niet sneller door te sprinten, en extra bloed maak je niet in een paar minuten.',
        },
        {
          q: 'Na de training zit een teamgenoot met een zware druk op zijn borst. Hij zweet en is misselijk, en het zakt niet weg nu hij zit. Hij wil even afwachten. Wat doe je?',
          hint: 'Denk aan wat er onderweg mis kan gaan als jij achter het stuur zit.',
          options: ['Hem met je eigen auto naar de huisartsenpost brengen', 'Meteen 112 bellen, ook al wil hij liever wachten', 'Een half uur aankijken en dan de huisarts bellen', 'Hem rustig laten uitfietsen, dan stroomt het bloed door'],
          answer: 'Meteen 112 bellen, ook al wil hij liever wachten',
          why: 'Dit kan een hartinfarct zijn. Wachten laat meer hartspier beschadigen en fietsen vraagt juist meer van het hart. Zelf rijden is gevaarlijk: stopt zijn hart onderweg, dan kun jij niet helpen. De ambulance kan dat wel.',
        },
        {
          q: 'Op een barbecue met een notenallergie wordt een vriend hees. Hij hoest, is duizelig en voelt druk op zijn borst. Hij zegt dat zijn adrenalinepen in zijn tas zit. Wat doe je?',
          hint: 'Deze klachten samen zijn geen gewone verkoudheid.',
          options: ['Een uurtje aankijken of het vanzelf wegtrekt', 'Een pil tegen hooikoorts geven en hem thuisbrengen', '112 bellen en hem helpen met zijn eigen pen', 'De huisarts mailen voor een afspraak deze week'],
          answer: '112 bellen en hem helpen met zijn eigen pen',
          why: 'Heesheid, hoesten, duizeligheid en druk op de borst samen kunnen een ernstige allergische reactie zijn, en die kan snel erger worden. Eerst aankijken of een hooikoortspil kost tijd. De pen is van hem, dus die mag je hem helpen gebruiken.',
        },
      ],
      practice: [
        {
          q: 'Aan de bar praat een clubgenoot ineens wartaal en zijn mondhoek hangt. Na vijf minuten lijkt het over. Wat doe je?',
          hint: 'Ook een kort probleem in de hersenen kan een voorbode zijn.',
          options: ['Hem naar huis brengen en morgen de huisarts laten bellen', 'Afwachten of het terugkomt, want het duurde kort', 'Hem water en een paracetamol geven en erbij blijven', '112 bellen, ook nu het over lijkt, en de begintijd noemen'],
          answer: '112 bellen, ook nu het over lijkt, en de begintijd noemen',
          why: 'Een scheve mond en wartaal passen bij een beroerte, ook als het overgaat: dat kan een TIA zijn. Morgen is te laat. Geef niets te eten of te drinken, want slikken kan niet goed gaan.',
        },
        {
          q: 'Bij welk systeem van het lichaam hoort elke gebeurtenis?',
          kind: 'match',
          hint: 'Vraag per geval: komt er iets binnen, wordt het vervoerd, of wordt het bestreden?',
          pairs: [['Een appel wordt afgebroken tot kleine stukjes', 'Spijsvertering'], ['Suiker uit je darm komt aan in je kuitspier', 'Hart en bloedvaten'], ['CO2 verlaat je lichaam bij het uitademen', 'Longen'], ['De plek rond een splinter wordt rood en warm', 'Afweer']],
          why: 'Elk systeem heeft zijn eigen taak, maar het bloed verbindt ze: het neemt stoffen uit darm en longen mee en brengt ook afweercellen naar de plek waar ze nodig zijn.',
        },
      ],
      situation: {
        scene: 'Je nieuwe clubgenoot vraagt na een zware training waarom iedereen zo hijgt en waarom je na een volle maaltijd niet lekker sprint.',
        ask: 'Hoe leg je het in vier zinnen uit?',
        model: 'Je spieren vragen nu veel zuurstof en brandstof. Longen halen zuurstof binnen, het bloed brengt die rond, en daarom gaan ademhaling en hartslag omhoog. Na een maaltijd zijn je darmen ook aan het werk en willen die ook bloed. Twee vragers tegelijk voelt zwaar.',
        rubric: ['Noemt longen en bloed', 'Zegt dat hart en ademhaling versnellen om spieren te bevoorraden', 'Legt de darmen als tweede vrager uit'],
      },
      sayIt: 'Longen en darmen leveren, het bloed vervoert, en bij alarm bel je 112.',
      terms: [
        { term: 'Bloedsomloop', def: 'De rondgang van het bloed, in twee kringen: langs de longen en door het lichaam.' },
        { term: 'Antistof', def: 'Eiwit dat je afweer maakt en dat op één bepaalde indringer past.' },
        { term: 'Anafylaxie', def: 'Ernstige allergische reactie die snel het ademen en de bloedsomloop kan treffen.' },
      ],
    },
    {
      id: 'world.how.recover',
      gist: 'Je lichaam vult zijn voorraden en herstelt vooral in de rust, en een klap op het hoofd is geen gewone blessure.',
      title: 'Energie, slaap en herstel',
      pre: [
        {
          q: 'Raad eens: je drinkt om drie uur een kop koffie omdat je inkakt. Wat doet de cafeïne dan vooral?',
          hint: 'Koffie zonder suiker of melk levert bijna niets om te verbranden.',
          options: [
            'Ze vult de brandstofvoorraad in je spieren',
            'Ze dekt een tijdje je signaal voor moeheid af',
            'Ze geeft je hersenen direct meer zuurstof',
            'Ze haalt de slaapschuld van vannacht weg',
          ],
          answer: 'Ze dekt een tijdje je signaal voor moeheid af',
          why: 'Cafeïne levert geen energie. Ze blokkeert een tijd lang de stof die je slaperig maakt. De slaapschuld blijft staan en komt later terug.',
        },
      ],
      parts: [
        {
          id: 'fuel',
          title: 'Brandstof en voorraad',
          teach: [
            'Je lichaam haalt energie vooral uit koolhydraten en vetten, en ook uit eiwitten. Koolhydraten worden glucose. Een deel ligt opgeslagen als glycogeen in je lever en spieren.\n\nDie glycogeenvoorraad is beperkt. Bij lang inspannen raakt ze op en moet je lichaam meer vet gaan gebruiken.',
          ],
          why: ['Een voorraad dicht bij de werkplek levert snel. Een groot magazijn verderop levert lang, maar trager.'],
          simpler: [
            'Zie glycogeen als de voorraad naast de productielijn: handig en snel, maar klein. Vet is het grote magazijn achterin: er ligt veel, alleen duurt ophalen langer.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sleep',
          title: 'Slaapdruk en klok',
          teach: [
            'Twee dingen bepalen wanneer je slaperig wordt. Zolang je wakker bent, hoopt zich in je hersenen de stof adenosine op: de slaapdruk. Slaap haalt die weg.\n\nDaarnaast loopt er een inwendige klok van iets meer dan 24 uur, die vooral door licht en donker gelijk wordt gezet. Volwassenen hebben 7 tot 9 uur slaap nodig.',
          ],
          why: ['In de slaap dalen je hartslag en bloeddruk, werken hormonen aan herstel en zet je geheugen dingen vast.'],
          simpler: [
            'Stel je twee meters voor: een teller die oploopt zolang je wakker bent, en een wekker die de tijd van de dag kent. Slaap komt het makkelijkst als beide het eens zijn.',
          ],
          ask: ['r1'],
        },
        {
          id: 'night',
          title: 'Nachtdienst',
          teach: [
            'Wie ’s nachts werkt, werkt tegen de klok in. Dat geeft op korte termijn slaapproblemen. Op lange termijn is de kans op diabetes type 2 en hart- en vaatziekten hoger. Ook gebeuren er ’s nachts iets vaker ongelukken.\n\nVolgens het RIVM is van geen maatregel bewezen dat hij die effecten voorkomt. Wel verstoort de volgorde ochtend, avond, nacht het ritme meestal het minst.',
          ],
          why: ['De klok verschuift maar een klein beetje per dag, en ochtendlicht zet hem terug. Daarom went een lichaam moeilijk aan een paar nachten.'],
          simpler: ['Stel dat je naar de fabriek moet terwijl je hele lijf denkt dat het nacht is. Je kunt het wel doen, maar je draait trager en maakt eerder een fout.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'dip',
          title: 'De middagdip en koffie',
          teach: [
            'Halverwege de middag zakt bij veel mensen de alertheid. Die dip komt ook als je niet luncht: je klok speelt mee. Een lunch met veel koolhydraten kan hem sterker maken.',
            'Cafeïne blokkeert adenosine en helpt je dan even. Het werkt binnen een half uur tot twee uur en kan je slaap storen. Alcohol laat je soms sneller inslapen, maar je slaapt minder diep.',
          ],
          why: [
            'Een dip is dus niet altijd een teken dat je lunch fout was. Een vergadering op dat uur is niet ideaal voor lastige beslissingen.',
            'Wie zijn slaapschuld met koffie verbergt, lost hem niet op. Alleen slaap doet dat.',
          ],
          simpler: [
            'Je klok zakt even in, ongeveer zoals een machine die na de middag langzamer draait. Het komt door de tijd van de dag, niet alleen door wat je at.',
            'Koffie is een sticker over het benzinemetertje: je ziet de lage stand even niet, maar de tank is niet voller geworden.',
          ],
          ask: ['r3'],
        },
        {
          id: 'stress',
          title: 'Stress: kort en lang',
          teach: [
            'Bij spanning maakt je lichaam adrenaline: hart en ademhaling gaan sneller, je spieren spannen en er komt extra glucose vrij. Dat helpt je presteren en zakt daarna weer.\n\nHoudt stress lang aan, dan blijft het hormoon cortisol verhoogd. Dat remt onder meer je afweer. Dan is de kans op hartziekte en depressie groter.',
          ],
          why: ['Kort is stress een turbo, en een turbo die weken aanstaat slijt de motor. Heb je al lang klachten, ga dan naar de huisarts.'],
          simpler: [
            'Een spannende wedstrijd geeft een piek die je helpt en daarna zakt. Zakt hij nooit meer, dan krijgt de rest van je lichaam geen rustmoment om te herstellen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'match',
          title: 'Herstel na de wedstrijd',
          teach: [
            'Na een zware wedstrijd moet er drie dingen terug. Het glycogeen in je spieren wordt aangevuld met eten met koolhydraten, vooral in de eerste uren. Spiereiwit wordt voortdurend afgebroken en opnieuw opgebouwd, met bouwstenen uit je eten. En slaap geeft je lichaam de tijd om dat werk te doen.',
          ],
          why: ['De training of wedstrijd is de prikkel, het herstel is de opbouw. Zonder herstel stapelt vermoeidheid zich op.'],
          simpler: [
            'Denk aan een lijn na een piekweek: je vult de voorraad aan, repareert wat versleten is en plant onderhoud in. Anders begint de volgende week al achter.',
          ],
          ask: ['r5', 'c1'],
        },
        {
          id: 'head',
          title: 'Klap op het hoofd',
          teach: [
            'Een hersenschudding kan ook zonder bewusteloosheid. Signalen zijn onder meer verwardheid, hoofdpijn, duizelig, slecht zien, misselijk of trage antwoorden.\n\nDe richtlijn van onder meer KNHB en NOC*NSF: ook bij twijfel van het veld, en niet dezelfde dag terug. Meld het aan de staf. Een tweede klap kort daarna kan levensgevaarlijk zijn.',
            'Bel 112 bij bewusteloosheid of een toeval (epileptische aanval). Ga direct naar huisarts of spoedpost bij kort buiten westen, herhaald braken, steeds ergere hoofdpijn, dubbelzien, moeite met praten of geheugengat. Iemand blijft de eerste 24 uur in de buurt. Sporten waarbij je je hoofd kunt raken doe je pas weer als alle klachten weg zijn.',
          ],
          why: [
            'Je hersenen zijn dan kwetsbaar. Een speler voelt zich vaak al snel goed genoeg, maar dat zegt weinig.',
            'Deze klachten kunnen wijzen op een bloeding in het hoofd. Die wordt erger als je wacht.',
          ],
          simpler: [
            'Na een klap is de vraag niet of iemand stoer genoeg is om door te spelen. De vraag is of het brein een tweede klap kan hebben. Dat weet niemand langs de lijn zeker, dus eraf.',
            'Kort gezegd: bellen bij bewusteloos of toeval, dezelfde dag nog een arts bij de andere alarmtekenen, en niemand alleen thuis op de eerste nacht.',
          ],
          example: {
            kind: 'worked',
            text: 'Een teamgenoot krijgt een elleboog tegen zijn hoofd. Hij staat op, lacht en wil door. Op de vraag wie jullie vandaag tegenspelen, noemt hij de club van vorige week.\n\nStap 1: het verkeerde antwoord is een signaal, dus hij gaat van het veld.\nStap 2: je meldt het aan de staf en aan thuis en laat hem niet alleen.\nStap 3: bij alarmtekenen bel je 112 of de huisarts.',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat je hoort: “Ik slaap het weekend wel bij.”',
      recall: [
        {
          q: 'Halverwege een lange wedstrijd merk je dat je benen zwaar worden en je sprint niet meer komt. Welke voorraad in je spieren is dan vooral klein geworden?',
          hint: 'Deze voorraad is de snelle brandstof dicht bij de spier.',
          options: ['De voorraad vet rond je spieren', 'De voorraad eiwit in je spieren', 'De voorraad glycogeen in je spieren', 'De voorraad zuurstof in je longen'],
          answer: 'De voorraad glycogeen in je spieren',
          why: 'Glycogeen is de snel bruikbare voorraad en die is klein. Vet ligt er nog genoeg, maar het levert trager. Eiwit is vooral bouwmateriaal, en zuurstof wordt met elke ademhaling ververst.',
        },
        {
          q: 'Een collega die 17 uur wakker is, merkt dat hij steeds slaperiger wordt. Waardoor loopt die slaperigheid op naarmate je langer wakker bent?',
          hint: 'Er hoopt zich iets op dat slaap weer weghaalt.',
          options: [
            'In je hersenen hoopt zich adenosine op',
            'Je bloed bevat minder en minder zuurstof',
            'Je spieren maken meer en meer cortisol aan',
            'Je inwendige klok gaat sneller en sneller lopen',
          ],
          answer: 'In je hersenen hoopt zich adenosine op',
          why: 'Adenosine hoopt zich op zolang je wakker bent en slaap haalt het weg. De klok loopt niet sneller, hij bepaalt alleen op welk moment van de dag je slaperig bent.',
        },
        {
          q: 'Je collega eindigt een nachtdienst, gaapt de hele tijd en stapt in zijn auto voor een half uur rijden. Wat is het veiligst?',
          hint: 'Gapen en zware ogen zijn waarschuwingen dat slaap dichtbij is.',
          options: [
            'Raam open en harde muziek aanzetten tot hij thuis is',
            'Eerst een paar minuten rondlopen en dan vertrekken',
            'Niet rijden: eerst slapen, of vervoer regelen',
            'Snel doorrijden, dan is hij eerder thuis en in bed',
          ],
          answer: 'Niet rijden: eerst slapen, of vervoer regelen',
          why: 'Raam en muziek stellen slaap hooguit even uit. Een korte wandeling lost de slaapschuld niet op en hard rijden maakt een fout gevaarlijker. Een dutje van zo’n 20 minuten of laten ophalen is veiliger.',
        },
        {
          q: 'Om half drie ’s middags zakt iedereen in je team weg. Kies alle dingen die de middagdip kunnen verklaren of verergeren.',
          kind: 'all',
          hint: 'Denk aan de klok, de lunch en de slaap van vannacht.',
          options: [
            'De inwendige klok heeft dan een dipje',
            'Een lunch met veel koolhydraten',
            'De longen nemen dan geen zuurstof meer op',
            'Te weinig geslapen de vorige nacht',
            'Spierweefsel gaat na de lunch in de rust',
          ],
          answers: ['De inwendige klok heeft dan een dipje', 'Een lunch met veel koolhydraten', 'Te weinig geslapen de vorige nacht'],
          why: 'De dip hangt samen met je klok, kan door een zware lunch sterker worden en is erger als je moe bent. Je longen en spieren schakelen niet uit op dit uur.',
        },
        {
          q: 'Een teamleider draait al maanden in piekdrukte en slaapt slecht. Hij zegt: stress maakt me juist scherp. Wat klopt er aan lange stress?',
          hint: 'Het gaat om het verschil tussen een korte piek en een piek die blijft.',
          options: [
            'Het traint de afweer, die daardoor sterker wordt',
            'Het kan de afweer remmen en klachten geven',
            'Het is onschadelijk zolang je het nog aankunt',
            'Het houdt het hart juist in een goede conditie',
          ],
          answer: 'Het kan de afweer remmen en klachten geven',
          why: 'Korte stress helpt even, maar langdurige spanning houdt cortisol hoog, remt de afweer en hangt samen met meer hart- en depressieklachten. Zich nog redden is geen bewijs dat het onschadelijk is.',
        },
        {
          q: 'Na een wedstrijd vraagt een speler wat waarvoor dient. Koppel elk stuk herstel aan wat het doet.',
          kind: 'match',
          hint: 'Vraag je af: vult het aan, bouwt het op of geeft het tijd?',
          pairs: [['Brood, rijst of pasta', 'Vult de glycogeenvoorraad aan'], ['Eiwit uit je eten', 'Levert bouwstenen voor spieren'], ['Een goede nacht', 'Geeft tijd om te herstellen'], ['Water drinken', 'Vervangt vocht dat je zweette']],
          why: 'Herstel is meer dan één ding: aanvullen, opbouwen, tijd en vocht. Ontbreekt er een, dan begin je de volgende training met een achterstand.',
        },
        {
          q: 'Bij een hockeyduel krijgt een speelster een bal tegen haar hoofd. Ze zegt dat het wel gaat, maar kijkt wazig en antwoordt traag. Wat is juist?',
          hint: 'Traag antwoorden is een signaal, ook als iemand zegt dat het goed gaat.',
          options: [
            'Vijf minuten aan de kant en daarna weer invallen',
            'Doorspelen, want ze is niet buiten westen geweest',
            'Na de rust kijken of de hoofdpijn gezakt is',
            'Van het veld, staf waarschuwen en niet terug',
          ],
          answer: 'Van het veld, staf waarschuwen en niet terug',
          why: 'Bij een vermoedelijke hersenschudding gaat een speler van het veld en komt ze die dag niet terug. Bewusteloosheid is niet nodig. Een tweede klap kan levensgevaarlijk zijn, dus vijf minuten is te kort.',
        },
      ],
      practice: [
        {
          q: 'Een operator wisselt van nachtdienst naar ochtenddienst met één dag ertussen en is steeds moe. Jij maakt het rooster. Wat is de beste eerste stap?',
          hint: 'Kijk in welke volgorde de diensten het ritme het minst storen.',
          options: [
            'De volgorde ochtend, avond, nacht gebruiken',
            'Het team om de dag van dienst laten wisselen',
            'Sterke koffie regelen aan het begin van de dienst',
            'De moeste operators de nachten laten draaien',
          ],
          answer: 'De volgorde ochtend, avond, nacht gebruiken',
          why: 'Volgens het RIVM verstoort die volgorde het ritme meestal het minst. Snel wisselen geeft de klok geen kans, koffie verbergt alleen de moeheid en vermoeide mensen in de nacht vergroot het risico.',
        },
        {
          q: 'Een teamgenoot krijgt een klap op zijn hoofd in een training. Zet de stappen in de goede volgorde.',
          kind: 'order',
          hint: 'Eerst veiligheid, dan beoordelen, dan de nazorg.',
          items: [
            'Stop het spel en haal hem van het veld',
            'Kijk naar alarmtekenen en bel zo nodig 112',
            'Zorg dat iemand bij hem blijft en meld het',
            'Laat hem pas terug als alle klachten weg zijn',
          ],
          why: 'Eerst voorkom je een tweede klap. Dan kijk je of er spoed is. Daarna is toezicht nodig, en pas veel later komt de opbouw.',
        },
      ],
      situation: {
        scene: 'Een nieuwe collega vraagt waarom hij na een week nachtdiensten niet meer helder is, terwijl hij toch koffie drinkt.',
        ask: 'Hoe leg je het in vier zinnen uit?',
        model: 'Je lichaam heeft een klok en een teller voor slaap. ’s Nachts werk je tegen de klok in, en overdag slaap je slechter. Koffie blokkeert alleen even het signaal van moeheid. De slaap moet je dus echt halen, niet verbergen.',
        rubric: ['Noemt de klok en de slaapdruk', 'Zegt dat koffie het signaal maar even blokkeert', 'Zegt dat slaap niet te vervangen is'],
      },
      sayIt: 'Koffie verbergt de rekening, slaap betaalt hem.',
      terms: [
        { term: 'Glycogeen', def: 'Opgeslagen suiker in lever en spieren, een snelle maar kleine voorraad.' },
        { term: 'Adenosine', def: 'Stof die zich ophoopt zolang je wakker bent en slaperig maakt.' },
        { term: 'Cortisol', def: 'Stresshormoon dat bij langdurige spanning lang verhoogd blijft.' },
      ],
    },
    {
      id: 'world.how.germs',
      gist: 'Antibiotica werken tegen bacteriën en niet tegen virussen, vaccins geven je afweer een oefenronde, en resistentie ontstaat door selectie.',
      title: 'Virus, bacterie, vaccin en antibiotica',
      pre: [
        {
          q: 'Raad eens: een griepvirus en een darmbacterie komen in een café. Wie van de twee kan zich daar zonder hulp van een levende cel vermenigvuldigen?',
          hint: 'Een van de twee is zelf een cel.',
          options: [
            'Het griepvirus, want het is veel kleiner',
            'De darmbacterie, mits er voeding is',
            'Allebei, als het café warm genoeg is',
            'Geen van beide kan zich daar vermenigvuldigen',
          ],
          answer: 'De darmbacterie, mits er voeding is',
          why: 'Een bacterie is een eigen cel en kan zich met voeding zelf delen. Een virus heeft een gastcel nodig om nieuwe virussen te laten maken.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Twee soorten indringers',
          teach: [
            'Een bacterie is een levend wezen van één cel, met een eigen wand en eigen machines om eiwit te maken. Veel bacteriën doen nuttig werk, bijvoorbeeld in je darm.\n\nEen virus is geen cel. Het is een pakketje erfelijk materiaal in een jasje, en het kan alleen in een cel van een ander nieuwe virussen laten maken.',
          ],
          why: ['Daarom is een bacterie een doelwit met eigen onderdelen, en zit een virus verstopt in jouw cellen.'],
          simpler: [
            'Een bacterie is een kleine werkplaats met eigen gereedschap. Een virus is een usb-stick met een slecht programma: zonder jouw computer gebeurt er niets.',
          ],
          ask: ['r0'],
        },
        {
          id: 'drugs',
          title: 'Hoe antibiotica werken',
          teach: [
            'Antibiotica doden bacteriën of remmen hun groei. Ze mikken op onderdelen die bacteriën wel hebben en onze cellen niet, zoals de celwand.\n\nEen virus heeft die onderdelen niet. Tegen verkoudheid of griep doen antibiotica daarom niets. De meeste infecties komen door een virus.',
            'Soms komt er na een virus toch een bacterie bij, bijvoorbeeld als koorts terugkomt. Dat beoordeelt de huisarts. Antibiotica kunnen ook bijwerkingen geven, zoals misselijkheid, diarree of uitslag, en ze doden goede bacteriën mee.',
          ],
          why: [
            'Een sleutel past alleen op het slot dat er is. Het virus heeft dat slot niet.',
            'Daarom is antibiotica niet "voor de zekerheid": het kost wel iets en levert bij een virus niets op.',
          ],
          simpler: [
            'Het is als een reparatieset voor een bepaald type machine. Staat die machine niet in de hal, dan ligt de set in de weg en maak je er ook nog iets anders mee stuk.',
            'Denk aan een klacht die eerst beter gaat en dan weer erger wordt. Dat is een reden om opnieuw te laten kijken, niet om zelf oude pillen te pakken.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'vaccine',
          title: 'Hoe vaccins werken',
          teach: [
            'Een vaccin geeft je afweer een veilig voorbeeld: een verzwakte of onschadelijk gemaakte ziekteverwekker, een stukje ervan, of een bouwtekening waarmee je lichaam zo’n stukje maakt. Je wordt er niet ziek van als van de echte infectie.\n\nJe maakt antistoffen en houdt geheugencellen over. Komt de echte ziekteverwekker, dan is de reactie sneller. Sommige vaccins vragen meer prikken.',
          ],
          why: ['De oefenronde kost een dag ongemak, de echte ronde kan veel meer kosten.'],
          simpler: ['Het is een brandoefening: je lichaam leert de weg zonder dat er echt brand is. Bij echte brand hoeft niemand nog na te denken waar de blusser hangt.'],
          example: {
            kind: 'faded',
            text: 'Een kind krijgt een prik en heeft een week later nog geen ziekte gezien. Toch is er in zijn lichaam iets veranderd.',
            ask: 'Wat is er veranderd?',
            reveal: 'Het afweersysteem heeft de vorm van de ziekteverwekker leren kennen en houdt geheugencellen over. Komt die later echt, dan staat de reactie sneller klaar.',
          },
          ask: ['r2'],
        },
        {
          id: 'safety',
          title: 'Bijwerkingen eerlijk',
          teach: [
            'Na een prik komen milde klachten vaak voor: een pijnlijke arm of wat koorts, meestal binnen één of twee dagen over. Bij de BMR-prik kunnen ze 5 tot 12 dagen later komen. Dat komt doordat je afweer aan het werk is.\n\nErnstige bijwerkingen bestaan, maar zijn zeer zeldzaam. Je kunt ze melden bij Lareb.',
            'Iets dat na een prik gebeurt, komt niet vanzelf dóór de prik. Volgens de WHO is uit uitgebreid onderzoek gebleken dat vaccins geen autisme veroorzaken.',
          ],
          why: [
            'Eerlijk zijn over de gewone klachten maakt het verhaal geloofwaardiger dan doen alsof er niets gebeurt.',
            'Na vaccinatie gebeurt van alles, ook dingen die toch al zouden gebeuren. Onderzoekers vergelijken daarom groepen met en zonder prik.',
          ],
          simpler: [
            'De arm die zeurt is het geluid van de oefening. Een zeldzaam ernstig geval wordt gemeld en onderzocht, zodat een patroon zichtbaar kan worden.',
            'Als je na een nieuwe lunch hoofdpijn krijgt, is de lunch niet vanzelf de oorzaak. Je moet kijken of het vaker gebeurt dan bij mensen die iets anders aten.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'herd',
          title: 'Samen beschermd',
          teach: [
            'Sommige mensen kunnen niet gevaccineerd worden, bijvoorbeeld door een zwakke afweer. Zijn er genoeg anderen beschermd, dan krijgt de ziekteverwekker weinig kansen om door te geven. Dat beschermt ook hen.\n\nGeen vaccin werkt bij iedereen voor honderd procent. Hoeveel mensen nodig zijn, verschilt per ziekte.',
          ],
          why: ['Een besmetting die niet verder kan, houdt op. Daarom is de keuze van de een ook van belang voor de ander.'],
          simpler: ['Zie het als een estafette op het veld: als de meeste lopers de stok niet willen aannemen, komt hij nooit bij de laatste loper aan.'],
          ask: ['r4'],
        },
        {
          id: 'resist',
          title: 'Waarom resistentie groeit',
          teach: [
            'In een groep bacteriën zitten er toevallig een paar die een antibioticum overleven. Het middel doodt de gevoelige, de overlevers delen zich en krijgen de ruimte. Zo worden ze de meerderheid. Bacteriën kunnen resistentie ook aan elkaar doorgeven.\n\nNiet jij wordt resistent, maar de bacterie. Te vaak en verkeerd gebruik versnellen dit.',
            'Neem daarom het middel precies zoals de arts voorschrijft en stop niet zelf zonder overleg. Gebruik geen overgebleven pillen of die van een ander. Handen wassen helpt verspreiding tegengaan.',
          ],
          why: [
            'Dit is selectie: het middel kiest de winnaars. Hoe vaker je kiest, hoe sneller de winnaars overheersen.',
            'Een verkeerde dosis of een half afgemaakte kuur geeft bacteriën meer kans om te blijven.',
          ],
          simpler: [
            'Stel dat je onkruid met één middel spuit. Het paar planten dat er tegen kan, zaait uit en volgend jaar staat de tuin vol met juist die soort.',
            'Bij medicijnen werkt een strak protocol, net als op de werkvloer: het juiste middel, op de juiste tijd, de kuur zoals voorgeschreven en niets delen met anderen.',
          ],
          ask: ['r5', 'r6'],
        },
      ],
      said: 'Wat je hoort: “Doe mij maar een kuurtje, dan ben ik er sneller vanaf.”',
      recall: [
        {
          q: 'Een nieuwe collega vraagt of verkoudheid en een blaasontsteking hetzelfde soort ding zijn. Koppel elk kenmerk aan virus, bacterie of allebei.',
          kind: 'match',
          hint: 'Vraag bij elk kenmerk: is het een cel, of leeft het van een cel?',
          pairs: [['Een eigen cel met een wand', 'Bacterie'], ['Kan zich alleen in een gastcel vermenigvuldigen', 'Virus'], ['Kan iemand ziek maken', 'Allebei']],
          why: 'Een bacterie is zelf een cel, een virus niet. Beide kunnen ziek maken, maar ze vragen een andere aanpak.',
        },
        {
          q: 'Een teamgenoot met een verkoudheid door een virus wil toch antibiotica. Waarom helpen die niet tegen zijn virus?',
          hint: 'Waar mikken antibiotica op, en heeft een virus dat?',
          options: [
            'Het virus mist de onderdelen waarop ze mikken',
            'Het virus is veel sneller resistent dan bacteriën',
            'De antibiotica komen niet in de neus terecht',
            'Het virus is al weg voordat het middel werkt',
          ],
          answer: 'Het virus mist de onderdelen waarop ze mikken',
          why: 'Antibiotica vallen onderdelen aan die bacteriën hebben, zoals een celwand. Een virus zit in jouw cel en heeft die niet, dus er is niets om te raken.',
        },
        {
          q: 'Een vriendin vraagt hoe een vaccin je beschermt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          hint: 'Eerst het voorbeeld, daarna de opbouw, als laatste de echte ontmoeting.',
          items: [
            'Je krijgt een veilig voorbeeld van de ziekteverwekker',
            'Je afweer maakt antistoffen tegen dat voorbeeld',
            'Er blijven geheugencellen over',
            'De echte ziekteverwekker komt en wordt sneller bestreden',
          ],
          why: 'Het voorbeeld zet de afweer aan het werk, het geheugen bewaart de les, en later gaat het daarom sneller.',
        },
        {
          q: 'Een collega krijgt drie dagen na een prik een verkoudheid en zegt: die komt van het vaccin. Wat is de beste manier om dat te toetsen?',
          hint: 'Verkoudheid krijg je ook zonder prik.',
          options: [
            'Groepen met en zonder prik vergelijken',
            'Vragen hoe zeker hij het zelf weet',
            'Aannemen dat het klopt, want het gebeurde erna',
            'Wachten of hij na de volgende prik weer verkouden is',
          ],
          answer: 'Groepen met en zonder prik vergelijken',
          why: 'Wat na iets gebeurt, is niet vanzelf erdoor veroorzaakt. Alleen een vergelijking tussen groepen laat zien of het vaker voorkomt. Zijn eigen zekerheid of één herhaling zegt weinig.',
        },
        {
          q: 'Op een afdeling werkt een collega met een zwakke afweer die niet gevaccineerd kan worden. Waardoor is hij toch beschermd als veel anderen wel zijn ingeënt?',
          hint: 'Kijk naar de weg die de ziekteverwekker moet afleggen.',
          options: [
            'Het vaccin van anderen gaat via de lucht op hem over',
            'De ziekteverwekker vindt weinig mensen om door te geven',
            'Zijn afweer leert van die van zijn collega’s',
            'Het virus is dan zwakker geworden voor iedereen',
          ],
          answer: 'De ziekteverwekker vindt weinig mensen om door te geven',
          why: 'Beschermde mensen geven de ziekte minder door, dus de ketting stopt vaker voor zij bij hem komt. Vaccin of geheugen gaat niet van mens op mens over.',
        },
        {
          q: 'Een buurman nam vaak antibiotica en zegt dat zijn lichaam er nu aan gewend is geraakt. Wat klopt?',
          hint: 'Wie verandert er eigenlijk bij resistentie?',
          options: [
            'Zijn lichaam breekt het middel nu sneller af',
            'Zijn afweer is zwakker en helpt het middel niet',
            'Bacteriën die het middel verdragen zijn overgebleven',
            'De virussen in zijn lichaam zijn ongevoelig geworden',
          ],
          answer: 'Bacteriën die het middel verdragen zijn overgebleven',
          why: 'Resistentie zit in de bacterie. Gebruik doodt de gevoelige bacteriën en laat de overlevers groeien. Zijn lichaam went er niet aan, en virussen doen hier niet mee.',
        },
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Resistentie ontstaat door selectie: het middel doodt de gevoelige bacteriën en de overlevers ___ zich.',
          hint: 'Wat doen de overlevers als er ruimte vrijkomt?',
          accept: ['vermenigvuldigen', 'delen'],
          choices: ['vermenigvuldigen', 'verstoppen', 'vervangen', 'verzwakken'],
          why: 'De overlevers delen zich en nemen de plek over. Zo wordt een zeldzame eigenschap gewoon.',
        },
      ],
      practice: [
        {
          q: 'Een collega is snotterig, heeft zin om door te werken en bewaart nog een half doosje antibiotica van vorig jaar. Hij wil niet ziek zijn voor een toernooi. Wat is het beste advies?',
          kind: 'best',
          hint: 'Denk aan wat hij wil en wat de pillen wel en niet kunnen.',
          options: [
            'Meteen met de pillen beginnen, dan is hij er sneller vanaf',
            'Eén dag de pillen proberen en stoppen als het beter gaat',
            'Niet nemen en het negeren tot na het toernooi',
            'Niet nemen, rusten en bij koorts of verergering de huisarts bellen',
          ],
          answer: 'Niet nemen, rusten en bij koorts of verergering de huisarts bellen',
          close: 'Niet nemen en het negeren tot na het toernooi',
          why: 'Een snotneus is meestal een virus, dus oude pillen helpen niet en geven wel risico op bijwerkingen en resistentie. Niet nemen is goed, maar negeren mist een waarschuwing: komt er koorts of wordt het erger, dan moet de huisarts kijken.',
        },
        {
          q: 'Een teamgenoot twijfelt over een prik en vraagt jou naar bijwerkingen. Ze wil een eerlijk antwoord zonder druk. Wat is het beste om te doen?',
          kind: 'best',
          hint: 'Eerlijk over wat vaak en wat zelden voorkomt, en waar ze het kan nakijken.',
          options: [
            'Zeggen dat ernstige klachten heel zelden voorkomen en ze gerust kan zijn',
            'Zeggen wat vaak en zelden voorkomt en RIVM of arts aanraden',
            'Haar naar de huisarts sturen en er zelf niet op ingaan',
            'Vertellen dat jij nergens last van had, dus zij ook niet',
          ],
          answer: 'Zeggen wat vaak en zelden voorkomt en RIVM of arts aanraden',
          close: 'Haar naar de huisarts sturen en er zelf niet op ingaan',
          why: 'Zij krijgt eerlijke informatie over gewone en zeldzame klachten en kan het zelf nakijken. Alleen doorsturen is verdedigbaar, en juist goed als ze een eigen ziekte of medicijnen heeft, maar dan krijgt ze nu geen antwoord. Jouw ene ervaring zegt niets over haar.',
        },
      ],
      situation: {
        scene: 'Aan de keukentafel zegt een familielid dat antibiotica bij elke griep horen.',
        ask: 'Hoe leg je in vier zinnen uit wat klopt?',
        model: 'Griep komt door een virus. Antibiotica werken tegen onderdelen van bacteriën, en een virus heeft die niet. Wie ze toch neemt, loopt kans op bijwerkingen en helpt resistentie vooruit. Wordt je zieker of komt de koorts terug, bel dan de huisarts.',
        rubric: ['Noemt virus en bacterie als verschillend', 'Noemt resistentie of bijwerkingen', 'Zegt wanneer je de huisarts belt'],
      },
      sayIt: 'Antibiotica voor bacteriën, vaccins voor de oefening.',
      terms: [
        { term: 'Bacterie', def: 'Levend wezen van één cel.' },
        { term: 'Virus', def: 'Pakketje erfelijk materiaal dat alleen in een gastcel kan vermenigvuldigen.' },
        { term: 'Resistentie', def: 'Een bacterie overleeft een middel dat haar zou moeten doden.' },
        { term: 'Groepsimmuniteit', def: 'Bescherming van wie niet beschermd is doordat de meesten dat wel zijn.' },
      ],
    },
  ],
};
