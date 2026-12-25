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
  ],
};
