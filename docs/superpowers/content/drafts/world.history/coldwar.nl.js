// world.history (NL), onderwerp coldwar: De Koude Oorlog en daarna. Vier niveaus als microlessen. Concept; bronnen in README-coldwar.md.
export default {
  lessons: [
    {
      id: 'world.history.blocs',
      gist: 'Na 1945 stonden twee blokken tegenover elkaar, zonder dat de twee leiders rechtstreeks vochten, tot het tussen 1989 en 1991 snel eindigde.',
      title: 'Twee blokken',
      noModel: 'Het gaat om een volgorde en een kaart van Europa; een model voegt niets toe.',
      pre: [
        {
          q: 'Raad eens: in oktober 1945, vlak na de Tweede Wereldoorlog, staat de uitdrukking “koude oorlog” in een Engels artikel over atoombommen. Wie heeft dat artikel geschreven?',
          hint: 'Denk aan iemand die vaker nadacht over macht en over staten die hun burgers in de greep houden.',
          options: ['Een Amerikaanse generaal die een volgende oorlog vreesde', 'Een Britse premier in een toespraak voor het parlement', 'De schrijver van het boek Animal Farm, George Orwell', 'Een Sovjetdiplomaat in een geheim rapport aan Moskou'],
          answer: 'De schrijver van het boek Animal Farm, George Orwell',
          why: 'Orwell schreef in een Brits weekblad over atoombommen. Hij vreesde staten die niet te veroveren zijn en toch in een blijvende “koude oorlog” met hun buren leven.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Twee systemen',
          teach: [
            'Na de Tweede Wereldoorlog stonden de Verenigde Staten en de Sovjet-Unie tegenover elkaar. De VS stonden in grote lijnen voor democratie en een vrije markt. De Sovjet-Unie stond voor het communisme: de staat stuurt de economie en veel van het leven. Rond elk van de twee ontstond een groep bevriende landen, een blok.',
            'Lang niet elk land wilde kiezen. Die landen heten de niet-gebonden landen. In 1955 zei de Indonesische president Sukarno op een conferentie in Bandung dat de volken van Azië en Afrika, veel meer dan de helft van de mensheid, voor vrede stonden en niet voor oorlog.',
          ],
          why: ['Wie weet dat het om twee manieren van leven ging, begrijpt waarom ruzies over een land ver weg toch zo hoog opliepen.', 'Een wereld met twee kampen is maar een deel van het verhaal. Veel landen hadden een eigen belang en wilden bij geen van beide horen.'],
          simpler: ['Stel je twee clubs voor met heel andere huisregels. Elke club wil leden, en houdt in de gaten wat de andere club doet.', null],
          ask: ['r0'],
        },
        {
          id: 'wall',
          title: 'Een verdeeld Europa',
          teach: [
            'Europa raakte in tweeën verdeeld. In het oosten kwamen communistische regeringen die dicht bij de Sovjet-Unie stonden. Ook Duitsland werd gesplitst: de Bondsrepubliek in het westen en de DDR in het oosten. Veel Oost-Duitsers vertrokken via West-Berlijn naar het westen. In augustus 1961 bouwde de DDR daarom de Berlijnse Muur. De gesloten grens dwars door Europa heette het IJzeren Gordijn.',
          ],
          why: ['De Muur laat zien hoe ver de scheiding ging: een staat hield zijn eigen mensen binnen met beton.'],
          simpler: ['Denk aan één straat met een hek in het midden. Wie aan de ene kant woont, kan niet meer bij de familie aan de andere kant op de koffie.'],
          ask: ['r1'],
        },
        {
          id: 'asia',
          title: 'Ook in Azië',
          teach: [
            'In China riepen de communisten in 1949 de Volksrepubliek uit. Hun tegenstanders trokken zich terug op het eiland Taiwan. In juni 1950 viel het communistische Noord-Korea het zuiden binnen. Troepen onder de vlag van de VN, vooral Amerikaanse, hielpen het zuiden; later vocht China mee aan de kant van het noorden. In 1953 kwam er een wapenstilstand: het schieten stopte. Een vredesverdrag kwam er niet.',
          ],
          why: ['Taiwan en Korea zijn nog steeds nieuws. Wie weet hoe ze verdeeld raakten, begrijpt waarom daar zo gevoelig over wordt gedaan.'],
          simpler: ['Een wapenstilstand is als ophouden met ruzie zonder het bij te leggen. Iedereen is stil, maar niemand heeft “het is goed” gezegd.'],
          ask: ['r2', 'r3'],
        },
        {
          id: 'cold',
          title: 'Waarom koud',
          teach: [
            'De Verenigde Staten en de Sovjet-Unie voerden nooit rechtstreeks oorlog met elkaar. Daarom heet het koud. Rustig was het niet: elders in de wereld werd hard gevochten, bijvoorbeeld in Korea en Vietnam, en daar stierven veel mensen.',
          ],
          why: ['“Koud” zegt iets over de twee grootste spelers, niet over de mensen in de landen waar wel geschoten werd.'],
          simpler: ['Twee bazen die elkaar niet slaan, maar wel via hun medewerkers ruziemaken: tussen de bazen blijft het koud, op de werkvloer niet.'],
          ask: ['r4'],
          example: {
            kind: 'worked',
            text: 'Een collega zegt: “De Koude Oorlog was een rustige tijd, er is niet geschoten.”\n\nStap 1: wie bedoelt “koud”? De twee leiders van de blokken, de VS en de Sovjet-Unie.\nStap 2: vochten die rechtstreeks? Nee.\nStap 3: werd er ergens wel gevochten? Ja, onder meer in Korea en Vietnam.\n\nJe zegt: “Koud betekent: niet tussen die twee zelf. Voor mensen in Korea was het heel heet.”',
          },
        },
        {
          id: 'end',
          title: 'Het snelle einde',
          teach: [
            'Het einde ging snel. In november 1989 viel de Berlijnse Muur. In oktober 1990 werden de twee Duitslanden weer één. Eind 1991 hield de Sovjet-Unie op te bestaan: ze viel uiteen in losse staten, waaronder Rusland en Oekraïne.',
          ],
          why: ['De volgorde doet ertoe: eerst ging in Europa de grens open, en pas twee jaar later verdween de Sovjet-Unie zelf.'],
          simpler: ['Zie het als een toren van blokken: eerst valt er onderaan één weg, dan schuift de rest, en aan het eind ligt ook het grootste blok om.'],
          ask: ['r5', 'c0'],
        },
        {
          id: 'words',
          title: 'Vier woorden',
          teach: [
            'De NAVO is het bondgenootschap van het westen. Het Warschaupact was het bondgenootschap van de Sovjet-Unie en communistische landen in Oost-Europa, van 1955 tot 1991. Het IJzeren Gordijn was de gesloten grens dwars door Europa. Het Oostblok waren de Sovjet-Unie en de landen in Oost-Europa die haar volgden.',
          ],
          why: ['Deze woorden hoor je nog vaak. Wie ze uit elkaar houdt, weet of iemand een bondgenootschap, een grens of een groep landen bedoelt.'],
          simpler: ['NAVO en Warschaupact zijn twee verenigingen met leden. Het IJzeren Gordijn is het hek ertussen. Oostblok is de naam voor de buurt aan de ene kant.'],
          ask: ['r6', 'c1', 'c2'],
        },
      ],
      said: 'Wat je hoort: “Dat is nog iets uit het Oostblok.” Vraag: welk land, en wat bedoel je ermee?',
      recall: [
        {
          q: 'Een land in Azië is net onafhankelijk geworden. Het wil geen soldaten van Amerika en ook geen soldaten van de Sovjet-Unie op zijn grond, en bij geen van beide horen. Hoe noemde men zulke landen?',
          hint: 'Denk aan de landen die niet wilden kiezen.',
          options: ['Niet-gebonden landen', 'Landen van het Oostblok', 'Bondgenoten van de NAVO', 'Leden van het Warschaupact'],
          answer: 'Niet-gebonden landen',
          why: 'Niet-gebonden landen wilden bij geen van de twee blokken horen. Het Oostblok en het Warschaupact hoorden juist bij de Sovjet-Unie, de NAVO bij het westen.',
        },
        {
          q: 'In 1961 bouwde de regering van Oost-Duitsland (de DDR) een muur om West-Berlijn, het westelijke deel van de stad. Waarom deed zij dat vooral?',
          hint: 'Denk aan wie er vlak daarvoor vertrok, en langs welke weg.',
          options: ['Om een aanval van westerse tanks op de stad tegen te houden', 'Om haar eigen burgers niet langer naar het westen te laten gaan', 'Om westerse toeristen buiten Oost-Duitsland te kunnen houden', 'Om de twee delen van de stad na de oorlog eerlijk te verdelen'],
          answer: 'Om haar eigen burgers niet langer naar het westen te laten gaan',
          why: 'Veel Oost-Duitsers vertrokken via West-Berlijn naar het westen, en daar verloor de DDR haar mensen. De Muur hield vooral de eigen burgers tegen.',
        },
        {
          q: 'Je klant werkt met een leverancier op het eiland Taiwan. Sinds 1949 zit daar een regering die niet dezelfde is als die in Peking. Hoe is dat ontstaan?',
          hint: 'Kijk wie er in China aan de macht kwam, en waar de anderen heen gingen.',
          options: ['Amerika kreeg Taiwan na de oorlog als basis en gaf het een regering', 'Taiwan maakte zich los van Japan en koos zelf voor het communisme', 'De communisten wonnen in China en hun tegenstanders weken uit', 'De communisten wonnen op Taiwan en de oude regering bleef in Peking'],
          answer: 'De communisten wonnen in China en hun tegenstanders weken uit',
          why: 'In 1949 riepen de communisten op het vasteland de Volksrepubliek China uit. Hun tegenstanders gingen naar Taiwan. Daarom staan er nu twee regeringen tegenover elkaar.',
        },
        {
          q: 'Op het nieuws hoor je dat Noord- en Zuid-Korea, die van 1950 tot 1953 oorlog voerden, nog steeds geen vrede hebben getekend. Wat is er in 1953 wel afgesproken?',
          hint: 'Wat stopte er toen, en wat kwam er niet?',
          options: ['Een overgave van het noorden aan de troepen van de VN', 'Een vredesverdrag dat het noorden later weer opzegde', 'Een hereniging die na een paar jaar weer uiteenviel', 'Een wapenstilstand: stoppen met schieten, meer niet'],
          answer: 'Een wapenstilstand: stoppen met schieten, meer niet',
          why: 'In 1953 stopten beide kanten met vechten. Een vredesverdrag, dat de oorlog echt afsluit, is er nooit gekomen. Daarom is de grens nog zo gespannen.',
        },
        {
          q: 'Een vriendin zegt: “Het heette de Koude Oorlog, dus er is zeker nooit geschoten.” Wat klopt?',
          hint: 'Kijk tussen wie het koud bleef, en waar er toch werd gevochten.',
          options: ['Klopt, het bleef bij dreigen en spioneren, ook elders in de wereld', 'Er werd gevochten, maar niet tussen Amerika en de Sovjet-Unie zelf', 'Niet waar: Amerika en de Sovjet-Unie vochten in Korea openlijk samen', 'Er werd alleen gevochten voordat die twee atoombommen hadden'],
          answer: 'Er werd gevochten, maar niet tussen Amerika en de Sovjet-Unie zelf',
          why: 'Koud betekent dat de twee leiders elkaar niet rechtstreeks aanvielen. Elders, zoals in Korea en Vietnam, werd wel hard gevochten.',
        },
        {
          q: 'Een collega zegt: “De Berlijnse Muur viel omdat de Sovjet-Unie toen niet meer bestond.” Wat klopt er niet aan die zin?',
          hint: 'Zet de twee gebeurtenissen op een rij in de tijd.',
          options: ['De Muur viel niet, die werd pas in de jaren negentig afgebroken', 'De Muur viel pas na de hereniging van de twee Duitslanden', 'De volgorde is andersom: de Muur viel zo’n twee jaar eerder', 'De volgorde klopt, maar de Sovjet-Unie viel niet uiteen'],
          answer: 'De volgorde is andersom: de Muur viel zo’n twee jaar eerder',
          why: 'De Muur viel in november 1989. De Sovjet-Unie hield pas eind 1991 op te bestaan. Het openen van de grens kwam dus eerst.',
        },
        {
          q: 'Een Nederlandse oud-militair vertelt dat hij in de jaren tachtig in Duitsland op wacht stond, niet ver van het IJzeren Gordijn. Wat was dat IJzeren Gordijn?',
          hint: 'Het woord gaat over een scheiding door Europa, niet over één stad.',
          options: ['Een muur van staal om de hele Sovjet-Unie heen', 'Een andere naam voor alleen de muur in Berlijn', 'Een bijnaam voor de legers van de Sovjet-Unie', 'De gesloten grens tussen oost en west in Europa'],
          answer: 'De gesloten grens tussen oost en west in Europa',
          why: 'Het IJzeren Gordijn liep dwars door Europa en scheidde de twee blokken. De Berlijnse Muur was daar een bekend deel van, maar niet het geheel.',
        },
      ],
      practice: [
        {
          q: 'Zet deze gebeurtenissen uit de Koude Oorlog in de goede volgorde, van eerst naar laatst.',
          kind: 'order',
          hint: 'Vraag bij elk paar wat er eerst moest zijn voor het andere kon gebeuren.',
          items: ['De DDR bouwt de muur om West-Berlijn', 'De muur om West-Berlijn valt', 'De twee Duitslanden worden weer één', 'De Sovjet-Unie houdt op te bestaan'],
          why: 'Eerst werd de Muur gebouwd, daarna viel hij, daarna kwam de hereniging en als laatste verdween de Sovjet-Unie.',
        },
        {
          q: 'Aan tafel hoor je woorden uit de Koude Oorlog. Koppel elk woord aan wat het betekent.',
          kind: 'match',
          hint: 'Vraag bij elk woord: is het een groep landen, een grens of een land dat niet kiest?',
          pairs: [
            ['Warschaupact', 'Bondgenootschap van de Sovjet-Unie in Oost-Europa'],
            ['IJzeren Gordijn', 'De gesloten grens dwars door Europa'],
            ['Niet-gebonden landen', 'Landen die bij geen van beide blokken wilden horen'],
            ['NAVO', 'Het bondgenootschap van het westen'],
          ],
          why: 'NAVO en Warschaupact waren bondgenootschappen, het IJzeren Gordijn een grens, en de niet-gebonden landen kozen geen van beide kanten.',
        },
        {
          q: 'Welke van deze plekken raakten rond de Koude Oorlog verdeeld in twee delen met elk een eigen regering? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Denk aan waar een grens of een zee een volk in tweeën deelde.',
          options: ['Duitsland', 'Korea', 'China, met een tweede regering op Taiwan', 'Japan', 'Polen'],
          answers: ['Duitsland', 'Korea', 'China, met een tweede regering op Taiwan'],
          why: 'Duitsland had een Bondsrepubliek en een DDR, Korea een noorden en een zuiden, en bij China kwam er een tweede regering op Taiwan. Japan en Polen werden niet in tweeën gesplitst.',
        },
      ],
      situation: {
        scene: 'Een leverancier in Polen laat je rondkijken. Je collega noemt het “het Oostblok”, en de Poolse engineer glimlacht.',
        ask: 'Wat zeg je, in drie zinnen?',
        model: 'Dat woord is van tijdens de Koude Oorlog, toen Polen bij het blok van de Sovjet-Unie hoorde. Sinds 1991 bestaat die niet meer. Ik zeg liever gewoon Polen.',
        rubric: ['Legt uit dat het woord bij de Koude Oorlog hoort', 'Noemt dat dat blok niet meer bestaat', 'Maakt er geen verwijt van en houdt het vriendelijk'],
      },
      sayIt: 'Koud betekent niet rustig: het was koud tussen de twee grootsten.',
      terms: [
        { term: 'Blok', def: 'Een groep landen die bij elkaar horen rond één grote mogendheid.' },
        { term: 'IJzeren Gordijn', def: 'De gesloten grens tussen oost en west in Europa.' },
        { term: 'Wapenstilstand', def: 'Een afspraak om te stoppen met schieten, zonder vredesverdrag.' },
        { term: 'Niet-gebonden', def: 'Niet bij een van de twee blokken willen horen.' },
      ],
    },
  ],
};
