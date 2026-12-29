// world.history (NL), onderwerp accel: De grote versnelling. Vier niveaus als microlessen. Concept; bronnen in README-accel.md.
export default {
  lessons: [
    {
      id: 'world.history.takeoff',
      gist: 'Eeuwenlang werd een gewoon mens nauwelijks rijker, tot de lijn omboog, eerst in Groot-Brittannië en later elders.',
      title: 'De knik in de lijn',
      noModel: 'De lijn zelf laat de knik zien; een aparte kaart met een model voegt niets toe.',
      pre: [
        {
          q: 'Raad eens: een tijdmachine zet je in de veertiende eeuw neer. Je mag een dorp kiezen in Engeland, China of India. Hoeveel maakt die keuze uit voor hoe rijk je leeft?',
          hint: 'Denk ook aan de buren in je eigen dorp.',
          options: ['Veel: kies China, want daar was iedereen toen een stuk rijker', 'Weinig: je plek in het dorp maakte veel meer uit dan het land', 'Veel: kies Engeland, want daar draaiden de eerste machines al', 'Veel: kies India, want daar was het eten ruim en de boer rijk'],
          answer: 'Weinig: je plek in het dorp maakte veel meer uit dan het land',
          why: 'Tussen Italië, China en Engeland aan de ene kant en Japan en India aan de andere was wel verschil. Maar het gat tussen rijk en arm binnen één streek was veel groter. Machines kwamen pas eeuwen later.',
        },
      ],
      parts: [
        {
          id: 'flat',
          title: 'Eeuwen bijna vlak',
          teach: [
            'Deze module vertelt de geschiedenis vanuit een westers oogpunt. Waar anderen het anders vertellen, staat dat er kort bij, zodat je zelf kunt kiezen.',
            'In de veertiende eeuw leefden mensen in Italië, China en Engeland gemiddeld iets beter dan in Japan of India. Maar die verschillen waren klein naast het gat tussen rijk en arm op dezelfde plek.\n\nWaar je geboren werd, maakte toen veel minder uit dan nu. Of je ouders rijk waren, maakte heel veel uit.',
          ],
          why: ['Wie weet dat de grote verschillen tussen landen jong zijn, vraagt eerder wat ze veroorzaakte, in plaats van te denken dat het altijd zo was.'],
          simpler: ['Stel je twee dorpen voor die bijna even arm zijn. In elk dorp woont wel een rijke heer. De afstand tussen hem en de boeren is groter dan tussen de dorpen.'],
          ask: ['r0'],
        },
        {
          id: 'bend',
          title: 'De knik',
          teach: [
            'Groot-Brittannië was het eerst. In de meest gebruikte reconstructie, een schatting achteraf, verdiende een Brit per jaar ongeveer 2.400 dollar rond 1700, 4.300 rond 1850 en 7.600 rond 1900 (dollars van 2011).\n\nDe knik is minder scherp dan een grafiek doet denken: de groei begon daar al rond 1650. Hoe ouder het cijfer, hoe ruwer de schatting.',
          ],
          why: ['Een lijn op een dia ziet er precies uit. Wie weet dat oude cijfers schattingen zijn, trekt er geen te scherpe conclusies uit.'],
          simpler: ['Zie het als een weg die eerst bijna vlak is, dan licht gaat klimmen en pas later steil wordt. Niet als een muur die ineens opduikt.'],
          example: {
            kind: 'worked',
            text: 'Op een dia staat een lijn die eeuwen plat loopt en dan steil omhooggaat, met het onderschrift “alles begon in 1800”.\n\nStap 1: welk land? Groot-Brittannië.\nStap 2: waar begint de stijging? Al rond 1650.\nStap 3: wat zijn de oude cijfers? Schattingen achteraf.\n\nJe zegt: “De lijn klopt in grote lijnen, maar het begin is geleidelijker.”',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'steam',
          title: 'Stoom en steenkool',
          teach: [
            'In de achttiende eeuw kwamen er machines die spinnen en weven veel sneller maakten. Eerst draaiden ze op waterraderen, later op stoommachines die steenkool stookten.\n\nZo kwam de fabriek: veel machines bij elkaar, die niet meer afhingen van een rivier, een paard of een arm. Hoe een motor warmte in beweging omzet, lees je bij de energielessen in Hoe dingen werken.',
          ],
          why: ['Kracht die je zelf kunt stoken, kun je op meer plekken en op elk moment van het jaar gebruiken. Dat maakt grote fabrieken mogelijk.'],
          simpler: ['Een waterrad werkt waar water stroomt. Een stoommachine werkt waar je kolen kunt brengen.'],
          ask: ['r3', 'c0'],
        },
        {
          id: 'spread',
          title: 'Wie volgde',
          teach: [
            'De groei bleef niet in Groot-Brittannië, maar kwam elders veel later. Japan verdiende rond 1870 per persoon ongeveer 1.600 dollar en rond 1980 ongeveer 21.400. China zat rond 1950 op ongeveer 800 en rond 2022 op 19.200 (dollars van 2011, geschat).',
            'In China wordt dit ook als een terugkeer verteld. De Chinese regering schreef in 2019 in een officieel rapport (een witboek) dat China lange tijd vooraan in de wereld stond, daarna arm en zwak werd en nu dichter bij nationaal herstel is dan ooit.',
          ],
          why: ['Wie later begint, kan sneller groeien: je kunt machines en kennis overnemen. Dat verklaart waarom de lijnen zo verschillend lopen.'],
          simpler: ['Het is als een wedstrijd waarin de lopers niet tegelijk starten. Wie het laatst start, kan nog veel inhalen.'],
          ask: ['r4'],
        },
        {
          id: 'words',
          title: 'Vier woorden',
          teach: [
            'De industriële revolutie is de overgang naar maken met machines, steenkool en fabrieken. Inkomen per persoon is alles wat een land verdient, gedeeld door het aantal inwoners; een gemiddelde dus, niet wat ieder krijgt. Wat het bbp precies telt, lees je in de les Wat het bbp meet.\n\nDe lijn die lang vlak ligt en dan omhoog schiet, heet de hockeystick.',
          ],
          why: ['Met deze woorden kun je een gesprek over groei volgen zonder te doen alsof je er alles van weet.'],
          simpler: ['Stel dat een pizza onder vier vrienden verdeeld wordt. Het gemiddelde is een kwart per persoon, ook als één vriend de helft opeet.'],
          ask: ['r5', 'c1', 'c2'],
        },
      ],
      said: 'Wat je hoort: “AI is de nieuwe industriële revolutie.” Vraag: wat veranderde er toen, hoe snel ging dat, en voor wie?',
      recall: [
        {
          q: 'Een vriend denkt dat rond 1350 heel Europa al ver voor lag op Azië. Welke zin past beter bij het beeld van toen?',
          hint: 'Kijk welke landen aan de bovenkant zaten, en hoe groot het verschil was.',
          options: ['Engeland en Italië waren toen veel rijker dan China en India', 'Azië was toen veel rijker dan Europa, dat pas later inhaalde', 'Engeland en China deden het iets beter dan India en Japan', 'Europa deed het beter, en in Azië bleef bijna niemand in leven'],
          answer: 'Engeland en China deden het iets beter dan India en Japan',
          why: 'Volgens het lesboek waren mensen in Italië, China en Engeland gemiddeld iets beter af dan in Japan en India. Er lag geen groot gat tussen Europa en Azië. De grote verschillen kwamen later.',
        },
        {
          q: 'Op een dia staat dat Groot-Brittannië eeuwenlang stilstond en rond 1800 plotseling begon te groeien. Wat zegt de meest gebruikte reconstructie over het begin?',
          hint: 'Kijk in de reconstructie wanneer de eerste stijging begon.',
          options: ['De groei begon al rond 1650, dus de knik is zachter', 'De groei begon pas rond 1900, met de elektriciteit', 'De groei begon in India en kwam daarna in Europa', 'De groei begon pas na 1950, met de auto en het vliegtuig'],
          answer: 'De groei begon al rond 1650, dus de knik is zachter',
          why: 'In Groot-Brittannië is de knik minder scherp dan elders: de groei begon er rond 1650. Daarom moet je “plotseling in 1800” met een korrel zout nemen.',
        },
        {
          q: 'Speel hoger of lager. Een Brit verdiende rond 1700 ongeveer 2.400 dollar per jaar (dollars van 2011). Lag dat dichter bij een Engelsman van 1400 of bij een Brit van 1900?',
          hint: 'Denk aan wanneer de lijn het steilst gaat.',
          options: ['Bij 1900, want de fabrieken stonden er toen al bijna', 'Ongeveer in het midden, want de lijn liep steeds even schuin', 'Bij 1900, want in 1400 was er bijna niets te verdienen', 'Bij 1400, want de grote sprong kwam pas na 1700'],
          answer: 'Bij 1400, want de grote sprong kwam pas na 1700',
          why: 'Rond 1400 was het ongeveer 1.700 dollar, rond 1700 ongeveer 2.400 en rond 1900 al 7.600. Het verschil met 1400 is veel kleiner dan het verschil met 1900. Oude cijfers zijn schattingen.',
        },
        {
          q: 'Een fabriek in 1800 kan draaien op een waterrad of op een stoommachine met steenkool. Wat kan de fabriek met de stoommachine wat de andere niet kan?',
          hint: 'Denk aan waar je de fabriek kunt neerzetten.',
          options: ['Werken zonder mensen die de machines in de gaten houden', 'Staan op een plek zonder rivier, zolang er kolen komen', 'Stof maken zonder dat er katoen van ver moet komen', 'Draaien op paarden, maar dan sterker en zonder rusten'],
          answer: 'Staan op een plek zonder rivier, zolang er kolen komen',
          why: 'Een waterrad moet bij stromend water staan. Een stoommachine kan je zetten waar je brandstof kunt aanvoeren. Mensen en grondstoffen blijven gewoon nodig.',
        },
        {
          q: 'Een collega zegt dat de industriële groei in de hele wereld ongeveer tegelijk kwam. Welk paar cijfers per persoon (dollars van 2011) laat het best zien dat dit niet klopt?',
          hint: 'Zoek twee landen in hetzelfde jaar.',
          options: ['Japan 1870: 1.600, en Japan 1980: 21.400', 'China 1950: 800, en China 2022: 19.200', 'Rond 1950: China 800, en Groot-Brittannië 11.000', 'Groot-Brittannië 1700: 2.400, en Groot-Brittannië 1900: 7.600'],
          answer: 'Rond 1950: China 800, en Groot-Brittannië 11.000',
          why: 'Twee landen in hetzelfde jaar laten zien dat de een al ver gevorderd was terwijl de ander nog bijna aan het begin stond. Een land vergelijken met zichzelf zegt dat het groeide, niet dat anderen later kwamen.',
        },
        {
          q: 'Een collega leest dat het inkomen per persoon in een land 10.000 dollar is. Hij denkt: “Dus bijna iedereen daar krijgt ongeveer dat bedrag.” Wat betekent het cijfer echt?',
          hint: 'Denk aan hoe het gemiddelde wordt berekend.',
          options: ['Het totaal van het land, verdeeld over alle inwoners', 'Wat de meeste inwoners zelf per jaar op hun rekening krijgen', 'Wat een werkende daar gemiddeld aan loon krijgt per jaar', 'Wat de overheid per jaar uitgeeft voor elke inwoner'],
          answer: 'Het totaal van het land, verdeeld over alle inwoners',
          why: 'Inkomen per persoon is een gemiddelde. Een paar heel rijke mensen kunnen het omhoogtrekken, terwijl de meeste inwoners minder hebben. Het is ook iets anders dan loon.',
        },
      ],
      practice: [
        {
          q: 'Je legt een stagiair de krachtbronnen van vroeger uit. Koppel elke bron aan wat die nodig heeft om te werken.',
          kind: 'match',
          hint: 'Begin met de twee die van het weer of het landschap afhangen.',
          pairs: [
            ['Waterrad', 'Water dat stroomt of valt'],
            ['Windmolen', 'Een plek waar het waait'],
            ['Paard', 'Voer en tijd om te rusten'],
            ['Stoommachine', 'Brandstof die je kunt aanvoeren'],
          ],
          why: 'Een stoommachine maakt je minder afhankelijk van het weer en de plek. Ze heeft wel brandstof nodig, en die moet ergens vandaan komen.',
        },
        {
          q: 'Aan tafel gebruikt iemand woorden over economische geschiedenis. Koppel elk woord aan wat het betekent.',
          kind: 'match',
          hint: 'Begin met het woord dat over een vorm van een lijn gaat.',
          pairs: [
            ['Industriële revolutie', 'De overgang naar maken met machines en steenkool'],
            ['Inkomen per persoon', 'Alles wat een land verdient, gedeeld door het aantal mensen'],
            ['Hockeystick', 'Een lijn die lang vlak is en dan omhoog schiet'],
            ['Reconstructie', 'Een schatting achteraf uit de gegevens die er zijn'],
          ],
          why: 'Met deze vier woorden kun je een grafiek over groei lezen en vragen hoe hard de cijfers zijn.',
        },
        {
          q: 'Een collega vat de knik in een paar zinnen samen. Welke zinnen kloppen met de reconstructies en de les? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Toets elke zin apart: waar, wanneer en hoe zeker.',
          options: ['De grote landen begonnen rond 1800 tegelijk te groeien', 'De groei begon in Groot-Brittannië en kwam later elders', 'De cijfers van vroeger zijn achteraf geschat', 'Rond 1950 was China per persoon rijker dan Japan in 1980', 'Voor de knik ging het eeuwenlang maar heel langzaam'],
          answers: ['De groei begon in Groot-Brittannië en kwam later elders', 'De cijfers van vroeger zijn achteraf geschat', 'Voor de knik ging het eeuwenlang maar heel langzaam'],
          why: 'De groei kwam niet overal tegelijk, en China stond rond 1950 juist heel laag (ongeveer 800 dollar tegen 21.400 voor Japan in 1980).',
        },
      ],
      situation: {
        scene: 'Op een strategiedag bij een klant staat op een dia: “AI is de nieuwe industriële revolutie.”',
        ask: 'Wat zeg je over die eerste revolutie, in drie zinnen?',
        model: 'De eerste begon in Groot-Brittannië, met machines, steenkool en fabrieken. De groei begon er geleidelijk, al rond 1650, en kwam elders veel later, in Japan vooral na 1870. Ik zou dus niet verwachten dat iedereen het tegelijk en meteen merkt.',
        rubric: ['Noemt waar het begon en wat er nieuw was', 'Zegt dat de groei geleidelijk begon', 'Zegt dat andere landen veel later volgden'],
      },
      sayIt: 'Wat veranderde er toen, en hoelang duurde het voor anderen het merkten?',
      terms: [
        { term: 'Industriële revolutie', def: 'De overgang naar maken met machines, steenkool en fabrieken.' },
        { term: 'Inkomen per persoon', def: 'Alles wat een land verdient, gedeeld door het aantal inwoners.' },
        { term: 'Hockeystick', def: 'Een lijn die lang vlak is en dan steil omhooggaat.' },
        { term: 'Reconstructie', def: 'Een schatting achteraf uit de gegevens die er zijn.' },
      ],
    },
  ],
};
