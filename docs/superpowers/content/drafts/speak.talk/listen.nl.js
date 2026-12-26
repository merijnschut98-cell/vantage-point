// speak.talk (NL), onderwerp listen: Actief luisteren. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.talk.summary',
      gist: 'Laat de ander uitpraten, geef in één zin terug wat hij zei en vraag of het klopt.',
      title: 'Eerst stil, dan samenvatten',
      pre: [
        {
          q: 'Een collega vertelt in twee zinnen over een bestelling die misging, en is dan stil. Jij hebt al een idee, maar je weet niet of het past. Je wilt eerst horen wat hij er zelf belangrijk aan vindt. Wat doe je?',
          hint: 'Hoeveel van zijn verhaal heb je nu gehoord?',
          options: [
            'Je geeft je idee, dan is hij er meteen van af',
            'Je vertelt dat jou vorige week hetzelfde gebeurde',
            'Je vraagt op welk moment de bestelling is binnengekomen',
            'Je wacht een paar tellen, misschien komt er nog iets',
          ],
          answer: 'Je wacht een paar tellen, misschien komt er nog iets',
          why: 'Twee zinnen zijn vaak nog maar het begin. Wacht je even, dan vertelt hij vaak uit zichzelf verder, en hoor je wat hem dwarszit. Vraag je meteen naar het moment van de bestelling, dan kies jij waar het gesprek over gaat. Je idee kan daarna nog steeds.',
        },
      ],
      parts: [
        {
          id: 'wait',
          title: 'Wacht op het tweede stuk',
          teach: [
            'Freek, timmerman op een jachtwerf, komt naast je staan. “Dat luik past weer niet.” Hij is stil. Jij denkt: opnieuw meten.\n\nZeg het nog niet. Kijk hem aan en tel tot twee. “Het is al het derde. En ik zaag ze zelf bij, in mijn pauze.” Dat is een ander verhaal dan een scheef luik.\n\nStilte is de S uit MORE PIES. Alle letters staan in “Luisteren onder druk”, bij Projecten.',
          ],
          why: [
            'In “Stilte als instrument” zweeg je na je eigen punt. Hier maak je plaats voor het zijne. Wie de eerste zin al beantwoordt, lost soms een luik op terwijl het over een pauze ging.',
          ],
          ask: ['r0'],
        },
        {
          id: 'back',
          title: 'Zijn verhaal in één zin',
          teach: [
            'Nu ben jij aan de beurt. Zeg in je eigen woorden wat je hoorde: “Er past nu al drie keer een luik niet, en jij werkt het weg in je pauze. Klopt dat?”\n\nDat is samenvatten: één zin, met zijn punt erin. De maat van het luik mag weg.\n\nMORE PIES noemt het parafraseren. In het Nederlands hoor je ook LSD: luisteren, samenvatten, doorvragen. De eerste twee doe je hier.',
          ],
          why: [
            'In vijf proeven konden sprekers slecht merken of de ander echt luisterde, en ze dachten te vaak van wel (Collins en collega’s, 2023). Aan een knik heeft Freek dus weinig. Aan jouw zin hoort hij wat er is aangekomen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wrong',
          title: 'Ernaast zitten mag',
          teach: [
            '“Nee, dat zagen vind ik niet erg. Maar niemand vertelt me waarom ze niet passen.”\n\nJe zat ernaast, en nu weet je het. Geef ook dit terug: “Ah, je wilt weten hoe het komt.” Sorry zeggen hoeft niet.\n\nHier gaat het vaker mis:\n1. Je zegt iets wat hij niet zei. “Dus de tekening deugt niet.” Dat is jouw conclusie.\n2. Je herhaalt alles letterlijk, als een papegaai.\n3. Je vraagt “klopt dat?” en praat zelf door.',
          ],
          why: [
            'Een samenvatting die niet klopt, kan hij verbeteren. Bij een knik die niet klopt, loopt hij weg, en niemand weet dat je hem verkeerd begreep.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Wilma doet de inkoop op de werf. “Het zeildoek komt drie weken later.”\n\nJe eerste idee: “Kun je geen andere zeilmaker bellen?”\n\nWat je doet: je wacht. Wilma schuift met haar telefoon. “En ik moet het de klant vertellen. Alweer.”\n\nNu vat je samen: “Het doek is te laat, en jij brengt voor de tweede keer slecht nieuws. Klopt dat?”\n\n“De derde keer,” zegt Wilma. “Mag ik het gesprek even op jou oefenen?”\n\nEen andere zeilmaker had ze vanochtend al gebeld, blijkt later.',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'Eén keer horen',
          teach: [
            'Nu een ronde Luister en antwoord. Je hoort een paar zinnen en daarna een vraag. De tekst blijft verborgen, dus kijk gerust weg van je scherm.\n\nGeef eerst antwoord op de vraag. Vat daarna in één zin samen wat je hoorde, alsof de spreker tegenover je zit. Sluit af met “Klopt dat?”',
          ],
          why: [
            'Je krijgt de zinnen één keer, net als bij het koffieapparaat. Miste je een stuk, zeg dat dan gewoon: “Het laatste heb ik gemist. Wat zei je?” Dat is beter dan een samenvatting die je erbij verzint.',
          ],
          drill: { id: 'listen', promptId: 'listen:l03' },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Freek heeft iets te vertellen',
          teach: [
            'Tik op “Laat horen” en kijk weg, zodat je moet luisteren in plaats van lezen. Wacht twee tellen. Geef dan in één zin terug wat Freek zei, en vraag of het klopt. Geen oplossing, geen eigen verhaal.\n\nDaarna zegt hij nog iets. Geef ook dat terug, in een nieuwe zin.',
          ],
          why: [
            'De tweede keer is de moeilijkste. Je had net een mooie zin, en nu moet je opnieuw luisteren.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Ik heb een uur voor de lijmkamer gestaan. Deur op slot, en de sleutel lag bij iemand thuis.',
              'Ja, zoiets. Al kan dat uur me niet zoveel schelen. Maar de lijm was al aangemaakt, en die kon zo de bak in.',
            ],
            earFirst: true,
            after: 'Eerst een uur wachten voor een dichte deur, met de sleutel bij iemand thuis. Daarna zijn echte punt: niet dat uur, maar de lijm die al was aangemaakt en weg kon.',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'twoCounts'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat je na een goede samenvatting kunt horen: “Ja. En weet je wat ook nog is?”',
      recall: [
        {
          q: 'Wilma van de botenwerf komt bij je binnen. “De lak is afgekeurd.” Ze bladert in haar papieren, op zoek naar iets wat ze je wil laten zien. Je wilt eerst haar hele verhaal kennen. Wat doe je nu?',
          hint: 'Kijk naar wat ze met die papieren doet.',
          options: [
            'Je zegt wie er over de lak gaat, dan kan ze die bellen',
            'Je vraagt hoeveel boten er met die lak zijn gedaan',
            'Je kijkt haar aan en wacht tot ze het gevonden heeft',
            'Je vat het samen: “De lak is afgekeurd. Klopt dat?”',
          ],
          answer: 'Je kijkt haar aan en wacht tot ze het gevonden heeft',
          why: 'Ze zoekt nog iets, dus haar verhaal is niet af. Als jij nu praat, hoor je misschien nooit wat ze wilde laten zien. Vragen hoeveel boten het zijn en samenvatten zijn goed voor straks. Met een naam om te bellen los je iets op wat je nog maar half kent.',
        },
        {
          q: 'Een zeilmaker vertelt: “Ik krijg de maten per mail, per app en op een briefje. Gisteren sneed ik een zeil op de oude maat.” Welke samenvatting geeft terug wat hij zei?',
          hint: 'Leg elke zin naast zijn woorden. Mis je iets, of staat er iets te veel?',
          options: [
            '“Je krijgt de maten op drie manieren, en nu ging er een zeil mis. Klopt dat?”',
            '“Je wilt de maten voortaan op één vaste plek kunnen vinden. Klopt dat?”',
            '“Gisteren is er een zeil gesneden op een maat die niet meer gold. Klopt dat?”',
            '“Ze sturen je maten zonder na te gaan of het de goede zijn. Klopt dat?”',
          ],
          answer: '“Je krijgt de maten op drie manieren, en nu ging er een zeil mis. Klopt dat?”',
          why: 'De drie manieren en het zeil horen bij elkaar: dat is zijn punt. “Op één vaste plek” is een goed idee, maar het is jouw idee. Met alleen het verkeerde zeil ben je kwijt hoe het zover kwam.',
        },
        {
          q: 'Een schilder zegt: “De nieuwe kwasten zijn prima. Alleen verliezen ze na een dag haren, en die pluk ik dan uit de lak.” Welke samenvattingen zeggen iets wat hij níét zei? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Zoek bij elke zin de woorden van de schilder waar hij op steunt.',
          options: [
            '“Na een dag sta je haren uit de lak te plukken.”',
            '“Je wilt de oude kwasten terug.”',
            '“De kwasten werken goed, maar niet langer dan een dag.”',
            '“De inkoper heeft op de prijs gelet.”',
            '“Je komt tijd tekort voor het lakwerk.”',
          ],
          answers: [
            '“Je wilt de oude kwasten terug.”',
            '“De inkoper heeft op de prijs gelet.”',
            '“Je komt tijd tekort voor het lakwerk.”',
          ],
          why: 'Deze drie kunnen best waar zijn, maar je hebt ze er zelf bij bedacht. Misschien wil hij helemaal geen oude kwasten, en vindt hij plukken rustgevend. Wil je het weten, vraag het hem dan.',
        },
        {
          q: 'Je vat samen: “Je vindt het overleg te lang. Klopt dat?” Freek schudt zijn hoofd. “De tijd is goed. Ik hoor alleen nooit wat ermee gebeurt.” Hoe hij het wel wil, zei hij niet. Wat zeg je?',
          hint: 'Hij heeft je net iets nieuws verteld. Wat doe je met zo’n stuk?',
          options: [
            '“Sorry, verkeerd begrepen. Vertel het nog eens vanaf het begin.”',
            '“Dus er wordt genoeg besproken, en daarna hoor jij niets meer.”',
            '“Goed punt. Ik kan na het overleg best een kort verslag sturen.”',
            '“Toch hoor ik van anderen dat het best wat korter zou mogen.”',
          ],
          answer: '“Dus er wordt genoeg besproken, en daarna hoor jij niets meer.”',
          why: 'Hij verbeterde je, en jij laat horen dat het nu wel binnen is. Een verslag kan een prima oplossing zijn, maar je weet nog niet of hij papier wil of een antwoord. Opnieuw beginnen hoeft niet: het belangrijkste heb je net gehoord.',
        },
        {
          q: 'Een collega vertelt over een klant. Halverwege dacht jij aan je eigen planning, dus het laatste stuk heb je niet gehoord. Hij kijkt je aan. Je wilt hem straks met die klant kunnen helpen. Wat zeg je?',
          hint: 'Welke zin kun je zeggen zonder te gokken of te doen alsof?',
          options: [
            '“Heel herkenbaar. En hoe is het daarna verdergegaan?”',
            '“Je hebt een lastige klant, zo te horen. Klopt dat?”',
            '“Wat een verhaal. Daar moet ik zo nog even over nadenken.”',
            '“Ik was het laatste stuk even kwijt. Wat deed die klant?”',
          ],
          answer: '“Ik was het laatste stuk even kwijt. Wat deed die klant?”',
          why: 'Het kost je één eerlijke zin, en je krijgt het stuk dat je mist. Een samenvatting op goed geluk lijkt op luisteren. Maar zegt hij “ja hoor”, dan weet jij nog steeds niet wat er gebeurde.',
        },
        {
          q: 'Freek vertelt vijf minuten over één klant: eerst wilde die eiken, toen teak, nu toch weer eiken. “En vrijdag moet het gewoon af.” Je wilt laten horen dat je zijn hele probleem hebt begrepen. Wat is de beste samenvatting?',
          kind: 'best',
          hint: 'Welke zin zou Freek zelf op een briefje zetten?',
          options: [
            '“Het hout is twee keer veranderd, maar het moet nog steeds vrijdag af. Klopt dat?”',
            '“De klant koos eerst eiken, daarna teak en nu weer eiken hout. Klopt dat?”',
            '“Je hebt een klant die zelf niet goed weet welk hout hij wil. Klopt dat?”',
            '“Je denkt dat je het vrijdag niet meer gaat redden. Klopt dat?”',
          ],
          answer: '“Het hout is twee keer veranderd, maar het moet nog steeds vrijdag af. Klopt dat?”',
          close: '“De klant koos eerst eiken, daarna teak en nu weer eiken hout. Klopt dat?”',
          why: 'Zijn probleem is dat het hout wisselt en de datum niet, en deze zin noemt allebei. De houtsoorten op een rij zijn handig als je de bestelling wilt nalopen, maar dan mist de vrijdag. Dat hij het niet redt of dat de klant niets weet, zei hij niet.',
        },
      ],
      practice: [
        {
          q: 'De bakker moppert: “Die kassa weer.” Zet het gesprek dat volgt in de goede volgorde.',
          kind: 'order',
          hint: 'Waar hoor je iets verbeteren, en wat moet daar dus voor zitten?',
          items: [
            'Je luistert tot hij klaar is met mopperen',
            '“Je kassa is kapot, en nu reken je alles uit je hoofd. Klopt dat?”',
            '“Rekenen doet hij nog. Alleen de bon komt er niet meer uit.”',
            '“Ah, en wie een bon wil, krijgt hem van jou met de pen.”',
          ],
          why: 'Eerst luisteren, dan samenvatten. Je zat er half naast, de bakker verbetert je, en je geeft het nieuwe stuk terug. Zo kom je achter de pen. En achter een croissant, als je geluk hebt.',
        },
      ],
      situation: {
        scene: 'De jachtwerf, vijf uur. Wilma leunt tegen je tafel. “De mast ligt nog in Harlingen. De vrachtwagen is te kort.” Ze kijkt naar buiten, waar de boot staat. Dan zegt ze: “En morgen komt de klant kijken.”',
        ask: 'Wat doe je na haar eerste twee zinnen? En wat zeg je na de laatste?',
        model: 'Na haar eerste twee zinnen wacht ik, want ze kijkt naar de boot en is nog niet klaar. Daarna: “De mast kan niet op tijd hierheen, en morgen staat de klant voor een boot zonder mast. Klopt dat?”',
        rubric: [
          'Je wachtte in plaats van over de vrachtwagen te beginnen',
          'De mast en de klant zitten allebei in je zin',
          'Je oplossing en je oordeel zitten er niet in',
        ],
      },
      sayIt: 'Zet een podcast of een interview op en luister één minuut. Zet hem op pauze en zeg in één zin wat de spreker bedoelde. Speel de minuut nog eens af: klopte het?',
      terms: [
        { term: 'samenvatten', def: 'In één zin en in je eigen woorden teruggeven wat de ander zei, en vragen of het klopt.' },
        { term: 'LSD', def: 'Luisteren, samenvatten, doorvragen. Een geheugensteun uit Nederlandse trainingen.' },
      ],
    },
    {
      id: 'speak.talk.feeling',
      gist: 'Hoor ook wat het met iemand doet, en zeg dat in een paar woorden die hij kan verbeteren.',
      title: 'Het gevoel teruggeven',
      pre: [
        {
          q: 'Een operator zegt: “Zo. Eindelijk doet dat rotding het weer.” Je hebt goed nieuws gehoord. Wat heb je nog meer gehoord?',
          hint: 'Haal het nieuws uit zijn zin. Welke woorden blijven er over?',
          options: [
            'Dat hij een andere machine wil',
            'Dat het hem moeite heeft gekost',
            'Dat hij niet weet wat er stuk was',
            'Dat hij boos is op jou om de machine',
          ],
          answer: 'Dat het hem moeite heeft gekost',
          why: '“Eindelijk” en “rotding” zeg je niet over iets wat vanzelf ging. Of hij een andere machine wil of boos op jou is, weet je niet: daar zei hij niets over.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Twee boodschappen in één zin',
          teach: [
            'Gerrit, operator in een chipsfabriek, zegt: “De snijmachine is gemaakt.” Of hij zegt: “Nou, die ellendige snijmachine is dan toch gemaakt.”\n\nHet nieuws is hetzelfde. Toch weet je bij de tweede zin meer. Een boodschap heeft vaak twee helften, inhoud en gevoel: wat er gebeurde, en wat het met hem doet.\n\nZeg je alleen “Mooi, dan kunnen we door”, dan blijft de helft liggen waar hij net zijn best op deed.',
          ],
          why: [
            'Het idee is van Carl Rogers en Richard Farson, in hun tekst “Active Listening” uit 1957. Bij hen was het een draaibank, en “Blij dat het erop zit, hè?” was wat de baas kon zeggen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'name',
          title: 'Zeg wat je hoort',
          teach: [
            'Bij samenvatten geef je de inhoud terug. Nu doe je de andere helft: “Je klinkt er helemaal klaar mee.” “Dat was een lange nacht, zo te horen.”\n\nGevoel teruggeven doe je in een paar woorden, en daarna ben je stil. MORE PIES noemt het reflecteren.\n\nZeg het als iets wat jij hoort. “Je klinkt…” kan hij verbeteren. “Jij bent boos” kan hij alleen toegeven of ontkennen, en dat laatste is makkelijker.',
          ],
          why: [
            'In een proef met 115 studenten voelden mensen zich na actief luisteren beter begrepen dan na advies (Weger en collega’s, 2014), al waren ze over het gesprek niet tevredener. Advies mag dus best, alleen liever niet als eerste.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'size',
          title: 'Maak het niet kleiner',
          teach: [
            '“Drie keer heb ik het gemeld. Drie keer!” Gerrit slaat met zijn hand op de band. Jij zegt: “Een beetje vervelend, hè?”\n\nHij hoort nu dat je er niets van snapt. Kies een woord dat even groot is als wat je hoort: “Je bent het zat.”\n\nOverdrijven kan ook. Wie “ik baal een beetje” zegt, zit niet te wachten op “wat vreselijk voor je”. Twijfel je, pak dan in elk geval niet het vrolijkste woord.',
          ],
          why: [
            'In zes studies kreeg wie een gevoel benoemde meer vertrouwen dan wie erover zweeg. Zag iemand een rot gevoel voor een goed gevoel aan, dan viel dat voordeel weg (Yu en collega’s, 2021). Het ging vooral om filmpjes met acteurs.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'sense',
          title: 'Logisch, vanaf zijn plek',
          teach: [
            'Daarna past er vaak nog één zin bij: waarom het hem raakt. “Logisch, jij staat er elke nacht naast.” Dat is empathie: je laat merken dat je het vanaf zijn plek kunt zien.\n\nGelijk geven is iets anders. Je mag de machine prima vinden en zijn ergernis toch snappen.\n\nLaat nog even weg: “Ik weet precies hoe je je voelt”, want dat weet je niet. En je oplossing. Die mag zodra hij erom vraagt, of als hij is uitgepraat.',
          ],
          why: [
            'Uit de praktijk: een oplossing is aardig bedoeld, maar zegt ook dat het gesprek klaar is. Wie nog midden in zijn verhaal zit, legt je dan uit waarom het niet werkt.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Je komt met je map de chipsfabriek in. Gerrit kijkt ernaar. “Weer een project. Over een jaar ben jij weg, en dan staat alles hier zoals het stond.”\n\nJe eerste idee: “Deze keer wordt het echt anders.”\n\nWat je zegt: “Je hebt dit vaker zien komen en gaan, en je bent er klaar mee.”\n\n“Vier keer. De vorige had ook zo’n map.”\n\n“Logisch dat je niet staat te juichen. Jij blijft hier, ik niet.”\n\nGerrit pakt een zak chips van de band en houdt hem je voor. “Nou, vraag maar.”',
          },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Na de nachtdienst',
          teach: [
            'Zeven uur ’s ochtends. Gerrit komt uit de nachtdienst en jij loopt hem tegen het lijf. Tik op “Laat horen”, kijk weg en luister.\n\nZeg in één of twee zinnen wat het met hem doet. Eventueel waarom je dat snapt. Dan ben je stil. Hij praat verder. Luister of je woord paste, en geef terug wat je nu hoort.',
          ],
          why: [
            'Je zult zin krijgen om te helpen, of om uit te leggen waarom iemand iets vroeg. Merk dat op, en laat het even zitten.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Twee zieken, de oven eruit, en ik in mijn eentje. En wat vragen ze vanochtend? Waarom de aantallen zo laag zijn.',
              'Ja, nou. Dat werk, daar red ik me wel mee. Maar er was niemand die vroeg hoe het ging. Alleen naar dat getal.',
            ],
            earFirst: true,
            after: 'Eerst: twee zieken, de oven eruit, alles alleen gedaan, en dan een vraag over de aantallen. Daarna wat het met hem deed: het werk lukte wel, maar niemand vroeg hoe het ging.',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'noFix'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je kunt horen als je woord past: niets. En dan, na een tel: “Ja. Precies dat.”',
      recall: [
        {
          q: 'Vier collega’s zeggen iets over hun werk. Wat hoor je erbij? Koppel.',
          kind: 'match',
          hint: 'Lees ze hardop, met de toon die erbij past.',
          pairs: [
            ['“Hè hè. De oven doet het weer.”', 'Opluchting'],
            ['“Prima hoor. Regelen jullie het maar.”', 'Hij haakt af'],
            ['“Wie heeft dít nou weer bedacht?”', 'Ergernis'],
            ['“Morgen sta ik voor het eerst alleen aan de lijn.”', 'Spanning'],
          ],
          why: '“Prima hoor” is de verraderlijke: de inhoud is ja, en de rest van de zin loopt de deur uit. Zeker weten doe je het nooit. Daarom zeg je straks wat je hoort, en niet wat hij voelt.',
        },
        {
          q: 'Een inpakker zegt: “Vier keer heb ik die machine nu ingesteld. Vier keer. En nog scheurt elke zak.” Jij wilt teruggeven wat het met hem doet. Welke zin doet dat?',
          hint: 'Waar gaat elke zin over: de zakken, jou, of hem?',
          options: [
            '“Dus vier keer ingesteld, en de zakken scheuren nog.”',
            '“Vervelend. Heb je al naar de temperatuur van de naad gekeken?”',
            '“Je klinkt alsof je dat ding het liefst uit het raam gooit.”',
            '“Dat had ik ook eens, met een printer. Je wordt gek van zo’n machine.”',
          ],
          answer: '“Je klinkt alsof je dat ding het liefst uit het raam gooit.”',
          why: 'Deze gaat over hem, en is ongeveer zo groot als wat hij zei. “Dus vier keer ingesteld” vat keurig samen, maar dat is de inhoud. Bij de printer gaat het ineens over jou, hoe goed je het ook bedoelt.',
        },
        {
          q: 'Een collega zegt: “Het MT koos het andere plan. Kan gebeuren.” Ze vouwt haar tekening heel klein op. Je denkt dat ze ervan baalt, maar zeker weet je het niet. Wat zeg je?',
          hint: 'Stel dat je ernaast zit. Bij welke zin kan ze dat makkelijk zeggen?',
          options: [
            '“Fijn dat je er zo nuchter onder blijft. Dat kan niet iedereen.”',
            '“Je bent teleurgesteld. Dat zie ik aan hoe je die tekening opvouwt.”',
            '“Volgende keer kiezen ze vast voor jouw plan, dat was echt goed.”',
            '“Dat klinkt alsof je er echt op had gehoopt. Of valt het mee?”',
          ],
          answer: '“Dat klinkt alsof je er echt op had gehoopt. Of valt het mee?”',
          why: 'Ze kan nu ja zeggen, of “nee hoor, ik zag het aankomen”. “Je bent teleurgesteld” is misschien raak, maar je vertelt haar wat ze voelt en hoe je haar betrapt hebt. Met “nuchter” geloof je haar woorden en mis je de tekening.',
        },
        {
          q: 'Een collega werkte drie maanden aan een poster en zegt met trillende stem: “Mijn naam is er afgehaald.” Welk antwoord past bij hoe hard dit hem raakt?',
          hint: 'Leg de zinnen op volgorde van klein naar groot.',
          options: [
            '“Dat is best wel jammer voor je, hè?”',
            '“Dat komt hard aan, zo te horen.”',
            '“Wat een ramp. Je bent er kapot van.”',
            '“Maar de poster zelf is mooi geworden, toch?”',
          ],
          answer: '“Dat komt hard aan, zo te horen.”',
          why: 'Een trillende stem is meer dan “best wel jammer”. Van een ramp moet hij jou weer gaan geruststellen. En dat de poster mooi is, klopt vast, maar dan doe je alsof je die stem niet hoorde.',
        },
        {
          q: 'Een heftruckchauffeur moppert: “Elf jaar rijd ik hier. En nu vertelt een schermpje me waar ik heen moet.” Jij vindt het scherm een goed idee. Welke zinnen laten merken dat je hem snapt, zonder te doen alsof je het met hem eens bent? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Welke zinnen kun je menen, terwijl je dat scherm toch goed vindt?',
          options: [
            '“Logisch dat dat steekt. Jij weet hier alles blind te vinden.”',
            '“Je hebt gelijk. Zo’n scherm is hier nergens voor nodig.”',
            '“Ik weet precies hoe je je nu voelt.”',
            '“Na elf jaar kan dat voelen alsof iemand je niet vertrouwt.”',
            '“Voor nieuwe chauffeurs is het anders wel heel handig.”',
          ],
          answers: [
            '“Logisch dat dat steekt. Jij weet hier alles blind te vinden.”',
            '“Na elf jaar kan dat voelen alsof iemand je niet vertrouwt.”',
          ],
          why: 'Beide zinnen kijken vanaf zijn stoel, en over het scherm zeg je niets. “Je hebt gelijk” zou je niet menen. Dat het handig is voor nieuwe chauffeurs klopt wel, maar dan verdedig je het scherm al voordat hij is uitgepraat.',
        },
        {
          q: 'Een collega: “Ik had vrijdag vrij gevraagd, voor het diploma van mijn dochter. Sta ik toch op het rooster.” Ze gooit haar tas op tafel. Jij gaat niet over het rooster. Je wilt dat ze merkt dat haar verhaal bij je aankomt. Wat is de beste eerste zin?',
          kind: 'best',
          hint: 'Eén zin zegt wat er gebeurde. Welke zegt ook waarom die tas zo hard neerkwam?',
          options: [
            '“Je had vrij gevraagd, en toch sta je op het rooster. Klopt dat?”',
            '“Zal ik eens rondvragen wie er vrijdag met je zou kunnen ruilen?”',
            '“Daar wil je natuurlijk bij zijn. Je klinkt er goed kwaad over.”',
            '“Dat is hier vaker zo. Je moet het eigenlijk twee keer vragen.”',
          ],
          answer: '“Daar wil je natuurlijk bij zijn. Je klinkt er goed kwaad over.”',
          close: '“Je had vrij gevraagd, en toch sta je op het rooster. Klopt dat?”',
          why: 'De tas en het diploma zijn hier het verhaal, en die zitten erin. “Je had vrij gevraagd” is een nette samenvatting; had ze het rustig verteld, dan was die prima geweest. Rondvragen kan over twee minuten, als ze dat wil.',
        },
      ],
      practice: [
        {
          q: 'Je neefje van zes laat zijn ijsje vallen, na één hap. Zijn lip begint te trillen. Met welke zin geef je terug wat je ziet?',
          hint: 'Hoe groot is dit ijsje, als je zes bent?',
          options: [
            '“O nee. En je was nog maar net begonnen.”',
            '“Kom maar, dan halen we een nieuwe voor je.”',
            '“Gelukkig was het maar een klein ijsje.”',
            '“Volgende keer met twee handen, hè?”',
          ],
          answer: '“O nee. En je was nog maar net begonnen.”',
          why: 'Dat is precies het drama. Een nieuw ijsje is een uitstekende oplossing, zodra hij is uitgehuild. Bij “maar een klein ijsje” maak je het kleiner dan het voor hem is. En die twee handen onthoudt hij nu toch niet.',
        },
      ],
      situation: {
        scene: 'De kantine van de chipsfabriek. Een monteur gooit zijn handschoenen op tafel. “Om acht uur werd de nieuwe schilmachine gebracht. Om negen uur vroeg de eerste waarom hij nog niet draaide.”',
        ask: 'Wat zeg je, in twee zinnen?',
        model: '“Een uur, en dan al vragen waar hij blijft. Je klinkt er flink pissig van, en dat snap ik: jij weet hoeveel er nog aan vastzit.”',
        rubric: [
          'Je zegt wat het met hem doet, in een woord dat groot genoeg is',
          'Hij kan je verbeteren: het klinkt als iets wat jij hoort',
          'Je geeft geen raad en je verdedigt niemand',
        ],
      },
      sayIt: 'Denk aan iemand die deze week mopperde of juist straalde. Wat hoorde je onder zijn woorden? Zeg hardop de zin die je had kunnen teruggeven.',
      terms: [
        { term: 'inhoud en gevoel', def: 'De twee helften van een boodschap: wat er gebeurde, en wat het met de spreker doet.' },
        { term: 'gevoel teruggeven', def: 'In een paar woorden zeggen wat je bij de ander hoort, zo dat hij je kan verbeteren.' },
      ],
    },
    {
      id: 'speak.talk.worry',
      gist: 'Kies of je op de inhoud, het gevoel of de zorg eronder antwoordt, en vraag naar die zorg in plaats van hem te raden.',
      title: 'De zorg achter het bezwaar',
      pre: [
        {
          q: 'Je wilt een proef starten. Een teamleider heeft een bezwaar, en jij lost het op. Meteen komt er een nieuw bezwaar. Dat los je ook op. Nu komt het derde. Wat is het slimste om te doen?',
          hint: 'Wat leverde het oplossen je tot nu toe op?',
          options: [
            'Je lost ook het derde op, dan zijn ze een keer op',
            'Je vraagt wat er voor hem niet mag misgaan bij deze proef',
            'Je zegt dat hij volgens jou gewoon niet wil meedoen',
            'Je noemt nog eens rustig wat de proef hem oplevert',
          ],
          answer: 'Je vraagt wat er voor hem niet mag misgaan bij deze proef',
          why: 'Twee goede antwoorden hielpen niet, dus het gaat waarschijnlijk om iets wat hij nog niet noemde. Met een open vraag kan hij dat alsnog zeggen. Dat hij niet wil meedoen, is een gok, en geen aardige.',
        },
      ],
      parts: [
        {
          id: 'mood',
          title: 'Hoe staat het gesprek ervoor?',
          teach: [
            'Rianne leidt een werkplaats voor brandweerwagens. Vorige week praatte ze honderduit. Vandaag krijg je “Prima.” “Kan.” “Zie maar.”\n\nDat is de stemming: open, voorzichtig of verhit. De M van Mood in MORE PIES. Vergelijk haar met hoe ze anders is, niet met een lijstje uit een boek. Armen over elkaar? Misschien heeft ze het koud.\n\nMerk je verschil, zeg het dan luchtig: “Je bent korter dan vorige week. Zit er iets, of heb je haast?”',
          ],
          why: [
            'Je hoort wel eens dat 93 procent van een boodschap lichaamstaal en toon is, en dat klopt niet. Onderzoeker Albert Mehrabian schrijft zelf dat zijn getallen alleen gelden bij praten over gevoelens of houdingen. Haar woorden tellen dus gewoon mee.',
          ],
          ask: ['r0'],
        },
        {
          id: 'choose',
          title: 'Drie dingen om op te antwoorden',
          teach: [
            'Rianne zegt iets over je voorstel. Waar antwoord je op?\n\nZe wil iets weten en vraagt het rustig: geef antwoord. Niet achter elke vraag zit een drama.\nHet zit haar hoog: ze praat harder, of zegt het voor de derde keer. Geef eerst het gevoel terug.\nJe gaf een goed antwoord, en er komt een nieuw bezwaar. En nog een. Dan is er vaak een zorg eronder: iets wat ze kwijt kan raken, en wat ze nog niet noemde.',
          ],
          why: [
            'Uit de praktijk: wie op elk bezwaar een antwoord heeft, wint drie keer en krijgt toch geen ja. Wie bij elke vraag naar een zorg zoekt, is vermoeiend. Daarom kijk je eerst welke van de drie het is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'under',
          title: 'Vraag ernaar, raad niet',
          teach: [
            '“Jij bent bang dat je monteurs worden afgerekend.” Misschien klopt het. Maar je vertelt Rianne nu wat zij denkt.\n\nVraag liever één laag dieper. MORE PIES noemt dat inquiry: “Stel dat het bord er hangt. Wat mag er dan niet gebeuren?” Heb je een vermoeden, leg het dan als vraag op tafel: “Speelt het mee dat iedereen de vertraging ziet?”\n\nEn dan stil. Wat er komt, geef je terug. Over je bord praat je daarna.',
          ],
          why: [
            'In 25 proeven werden mensen niet beter in raden door zich in de ander te verplaatsen. Wat wel hielp, in de laatste proef, met stellen: het de ander vragen (Eyal en collega’s, 2018).',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'leave',
          title: 'Wanneer je het laat liggen',
          teach: [
            'Vraag niet door als:\n1. er mensen bij staan die het niet hoeven te horen. “Zullen we hier straks samen op terugkomen?”\n2. het over thuis of gezondheid gaat. Vraag hoe het is, en laat haar bepalen hoeveel ze vertelt.\n3. ze nee zegt. “Daar wil ik het niet over hebben” is een antwoord.\n4. jij zo weg moet. Wie iets openmaakt, moet ook kunnen blijven zitten.\n\nSoms is geen tijd gewoon geen tijd. In “Als de klant zich verzet tegen je advies”, bij Projecten, lees je meer vormen.',
          ],
          why: [
            'Een zorg vertel je aan iemand die er netjes mee omgaat. Haal je hem eruit waar haar monteurs bij staan, dan hoor je er de volgende keer geen meer.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. De directeur wil elke donderdag een rondje door de werkplaats lopen. Rianne: “Donderdag? Dan staat alles hier overhoop.” Jij stelt vrijdag voor.\n\n“Vrijdag is ook niks. Dan halen ze de wagens op.” Maandag dan? “Hij loopt toch altijd zo snel door.”\n\nTwee monteurs staan ernaast een slang op te rollen. Heel langzaam.',
            ask: 'Wat maak je hieruit op? Wat zeg je nu, en wat straks?',
            reveal: 'Drie dagen, drie bezwaren: de dag is het punt niet. En die monteurs luisteren mee.\n\nNu: “We laten de dag even open. Loop je mee naar de koffie?”\n\nStraks: “Stel dat hij hier rondloopt. Wat mag er dan niet gebeuren?” Rianne roert lang. “Dat hij een monteur iets vraagt wat ik had moeten weten.”\n\n“Je wilt niet dat je het via hem hoort.” Ze knikt. Daar valt iets op te bedenken: hij stelt zijn vragen eerst aan haar.\n\nWat je niet deed: zeggen dat ze bang voor hem is.',
          },
          ask: ['r4', 'c0'],
        },
        {
          id: 'reply',
          title: 'Drie keer Rianne',
          teach: [
            'Je legt Rianne een voorstel voor. De feiten blijven in beeld.\n\nZe zegt drie dingen, en ze vragen niet alle drie hetzelfde van je. Laat elke zin horen, wacht even en kies: antwoord geven, teruggeven wat je hoort, of één laag dieper vragen.\n\nHoor je iets waar jij niet over gaat, beloof dan niets. Teruggeven kan altijd.',
          ],
          why: [
            'De derde zin is de reden dat je de eerste twee niet wilde winnen.',
          ],
          voice: {
            kind: 'reply',
            text: 'Jouw voorstel: monteurs schrijven op één lijst wat ze aan een wagen deden. Kost twee minuten per wagen. De lijst hangt bij Rianne in de werkplaats.',
            lines: [
              'Nog een lijst? Hoeveel tijd kost dat dan, per wagen?',
              'Ja, zo begint het altijd. Twee minuten hier, twee minuten daar. Vorige maand kwamen er ook al drie formulieren bij. Drie!',
              'Ja. En weet je wat het ook is? Als er straks iets mis is met een wagen, hangt daar een lijst. Met de naam van mijn monteur erop.',
            ],
            earFirst: true,
            after: 'Eén: een gewone vraag, met een gewoon antwoord. Twee: het gevoel dat er steeds iets bij komt. Drie: de zorg dat haar monteur straks de schuld krijgt, omdat zijn naam op de lijst staat.',
            seconds: 75,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'noFix', 'twoCounts'],
            compare: 'none',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat je kunt horen als je goed vroeg: “Nou, als je het zo vraagt…”',
      recall: [
        {
          q: 'Een monteur maakt altijd overal grapjes over. Vandaag zegt hij alleen “oké” en “goed”. Zijn armen heeft hij over elkaar, zoals elke dag. Wat valt je op, en wat doe je ermee?',
          hint: 'Wat is er vandaag anders dan gisteren?',
          options: [
            'Zijn armen: hij sluit zich voor je af, dus je houdt het vandaag maar kort',
            'Zijn “oké”: hij is het met je eens, dus je kunt door met het plan',
            'Zijn korte zinnen: hij is boos op je, dus je zegt meteen dat het je spijt',
            'Dat de grapjes weg zijn: je zegt dat het je opvalt en vraagt of er iets is',
          ],
          answer: 'Dat de grapjes weg zijn: je zegt dat het je opvalt en vraagt of er iets is',
          why: 'Zijn armen zitten altijd zo, dus daar valt niets aan af te lezen. De grapjes zijn wél anders. Wat het betekent, weet je nog niet: boos op jou is maar één van de mogelijkheden. Daarom vraag je het.',
        },
        {
          q: 'Je vertelt een teamleider over je plan voor een gedeelde planning. Hij pakt een pen en vraagt: “Wie houdt die straks bij?” Dat gaat de planner doen, elke vrijdag. Wat zeg je?',
          hint: 'Wat hoor je hier, behalve een vraag?',
          options: [
            '“De planner. Hij loopt hem elke vrijdag na.”',
            '“Ben je bang dat jij het straks moet doen?”',
            '“Goede vraag. Wat is je zorg bij zo’n planning?”',
            '“Daar kom ik zo op. Eerst nog even de planning.”',
          ],
          answer: '“De planner. Hij loopt hem elke vrijdag na.”',
          why: 'Hij wil iets weten en pakt er een pen bij: geef hem het antwoord. Vragen naar zijn zorg klinkt belangstellend, maar zo wordt een gewone vraag een onderzoek. Komt er na elk antwoord een nieuw bezwaar, dan zit er waarschijnlijk wel iets onder en kun je het alsnog vragen.',
        },
        {
          q: 'Een teamleider vindt je proef een goed idee. Toch schuift hij de start voor de derde keer op: eerst een vakantie, toen een audit, nu de verhuizing van een kast. Jullie zitten met z’n tweeën. Welke zin brengt je het verst?',
          hint: 'Heeft hij een probleem met de datum?',
          options: [
            '“Welke week komt je wel uit? Dan zetten we hem nu meteen vast.”',
            '“Volgens mij durf je het nog niet goed aan. Dat is echt niet erg, hoor.”',
            '“Stel, we beginnen maandag. Wat zou er dan voor jou mis kunnen gaan?”',
            '“Die kast staat er in een uur. Daar hoeven we niet op te wachten.”',
          ],
          answer: '“Stel, we beginnen maandag. Wat zou er dan voor jou mis kunnen gaan?”',
          why: 'Drie redenen in drie weken: de datum is het punt waarschijnlijk niet. Een week vastzetten klinkt daadkrachtig, en over een week hoor je reden vier. “Je durft het niet aan” kan kloppen, maar dan gaat hij uitleggen dat hij heus wel durft.',
        },
        {
          q: 'In een magazijn krijgt elk onderdeel een vaste plek met een label. De chef: “Mijn mensen vinden alles blind.” Jij zegt dat een invaller het straks ook kan vinden. Hij wordt stil en zegt dan: “Tja. Twintig jaar.” Welke uitleg past het beste bij wat je zag?',
          kind: 'best',
          hint: 'Op welk woord van jou werd hij stil?',
          options: [
            'Dat de labels straks loslaten en niemand ze nog bijhoudt',
            'Dat wat zij in twintig jaar leerden straks niet meer telt',
            'Dat het werk straks langer duurt, omdat iedereen moet wennen',
            'Dat hij na twintig jaar liever ergens anders werkt',
          ],
          answer: 'Dat wat zij in twintig jaar leerden straks niet meer telt',
          close: 'Dat het werk straks langer duurt, omdat iedereen moet wennen',
          why: 'Eerst de invaller, toen de stilte, toen “twintig jaar”. Dat iedereen moet wennen is een echte zorg bij labels, maar dan was hij niet stil geworden bij die invaller. Het blijft een vermoeden. Vraag dus: “Speelt het mee dat iedereen het straks kan?”',
        },
        {
          q: 'Overleg met zes mensen. Je vraagt een collega naar haar deel van het plan. “Ik heb thuis even andere dingen aan mijn hoofd.” Ze kijkt naar haar handen. Haar deel kan tot morgen wachten. Je wilt haar niet in verlegenheid brengen. Wat zeg je?',
          hint: 'Wie zitten er allemaal aan tafel?',
          options: [
            '“Dat klinkt zwaar. Wil je ons vertellen wat er bij jullie aan de hand is?”',
            '“Vervelend. Heb je misschien al wel een eerste idee voor ons?”',
            '“Iedereen heeft wel eens wat. Neem gerust even de tijd.”',
            '“Dan doen we jouw deel morgen. Ik loop straks even bij je langs.”',
          ],
          answer: '“Dan doen we jouw deel morgen. Ik loop straks even bij je langs.”',
          why: 'Zij kan verder zonder iets uit te leggen, en straks kiest ze zelf wat ze vertelt. “Wil je ons vertellen wat er is?” is lief bedoeld, maar nu wachten er vijf anderen op het antwoord. Dan is nee zeggen best moeilijk.',
        },
        {
          q: 'Je stelt voor dat monteurs hun fouten op een lijst schrijven, om ervan te leren. Een monteur zegt: “Dan weet straks iedereen dat ik het was.” Wie de lijst mag lezen, beslis jij niet. Met welke zinnen neem je zijn zorg serieus en blijf je eerlijk? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Streep eerst weg wat je niet waar kunt maken.',
          options: [
            '“Je wilt niet dat het later tegen je gebruikt wordt.”',
            '“Daar gebeurt niets mee. Dat beloof ik je.”',
            '“Wie mag het volgens jou niet lezen?”',
            '“Wat gebeurde er de vorige keer dat iemand iets opschreef?”',
            '“We maken toch allemaal wel eens een fout?”',
          ],
          answers: [
            '“Je wilt niet dat het later tegen je gebruikt wordt.”',
            '“Wie mag het volgens jou niet lezen?”',
            '“Wat gebeurde er de vorige keer dat iemand iets opschreef?”',
          ],
          why: 'Je laat horen dat je zijn zorg begrijpt, of je vraagt waar die vandaan komt. Beloven dat er niets mee gebeurt klinkt het prettigst, maar jij beslist daar niet over. “We maken allemaal wel eens een fout” is waar, maar neemt zijn zorg niet weg.',
        },
      ],
      practice: [
        {
          q: 'Vier dingen die je op één dag kunt horen. Wat doe je als eerste? Koppel.',
          kind: 'match',
          hint: 'Wil hij iets weten, zit hem iets hoog, zit er iets onder, of is dit niet het moment?',
          pairs: [
            ['“Geldt dit ook voor de reservewagens?”', 'Antwoord geven op de vraag'],
            ['“Alwéér een plan. Hou toch op!”', 'Teruggeven wat het met hem doet'],
            ['“Goed, dat is opgelost. Maar dan de verlichting…” Het is zijn vierde bezwaar', 'Vragen wat er voor hem niet mag misgaan'],
            ['“Daar praat ik niet over waar iedereen bij is”', 'Een ander moment noemen'],
          ],
          why: 'Eerst kijken wat het is, dan pas antwoorden. De meeste misverstanden hier zijn omgekeerd: een uitleg voor wie kwaad is, en een goed gesprek voor wie alleen iets over reservewagens wilde weten.',
        },
        {
          q: 'Het is 28 graden, en je vriend wil niet mee naar het strand. Eerst was het te ver, maar jij rijdt. Toen had hij geen handdoek, maar jij hebt er twee. “En waar parkeren we?” Je wilt weten wat er echt achter zit. Wat zeg je?',
          hint: 'Hoeveel handdoeken moet je nog kopen?',
          options: [
            '“Ik ken daar een straatje met genoeg plek.”',
            '“Geef maar toe dat je gewoon geen zin hebt.”',
            '“Dan pakken we de trein, die stopt er vlakbij.”',
            '“Stel, we liggen er al. Wat is er dan niet leuk?”',
          ],
          answer: '“Stel, we liggen er al. Wat is er dan niet leuk?”',
          lintOk: 'een luchtig geval buiten het werk; de trein is zijn volgende bezwaar',
          why: 'Hij noemt steeds een nieuw bezwaar, dus het echte heb je nog niet gehoord. Denk je alle praktische dingen even weg, dan moet hij wel zeggen wat er overblijft. Misschien verbrandt hij binnen tien minuten. Misschien ligt zijn ex daar. Met de trein los je bezwaar drie op en krijg je bezwaar vier.',
        },
      ],
      situation: {
        scene: 'De werkplaats, na sluitingstijd. Jij en Rianne staan alleen bij de koffie. Je wilde haar beste monteur een ochtend laten meekijken bij een andere vestiging. Eerst was hij ziek geweest, toen was er te veel werk. Nu zegt ze: “En hij houdt niet van autorijden.” Ze lacht er zelf een beetje om.',
        ask: 'Wat zeg je tegen haar?',
        model: '“Ik kan hem ophalen, maar volgens mij gaat het niet om het rijden. Stel dat hij die ochtend gaat. Wat mag er dan voor jou niet gebeuren?”',
        rubric: [
          'Je blijft niet hangen bij het autorijden',
          'Je vraagt naar wat ze kan kwijtraken, met één vraag',
          'Je vertelt haar niet wat ze denkt of voelt',
        ],
      },
      sayIt: 'Wie bleef er laatst met bezwaren komen? Zeg hardop de vraag die je hem had kunnen stellen, en begin met “Stel dat…”',
      terms: [
        { term: 'stemming', def: 'Hoe een gesprek ervoor staat: open, voorzichtig of verhit. Je merkt het aan wat anders is dan normaal.' },
        { term: 'zorg eronder', def: 'Wat iemand kan kwijtraken en nog niet noemt, terwijl hij wel bezwaren geeft.' },
      ],
    },
    {
      id: 'speak.talk.room',
      gist: 'Let op wie er zwijgt en wat niemand noemt, en nodig iemand uit op een manier waarop hij ook nee kan zeggen.',
      title: 'Luisteren naar een hele groep',
      pre: [
        {
          q: 'Aan het eind van een overleg vraagt de teamleider: “Iedereen akkoord?” Vijf mensen knikken. De zesde, die er het meest mee moet werken, zegt niets. Wat weet je nu?',
          hint: 'Wat heb je gezien, en wat vul je in?',
          options: [
            'Dat hij het ermee eens is, want anders had hij wel iets gezegd',
            'Dat hij ertegen is, maar het niet hardop durft te zeggen',
            'Dat hij niets zei, en dat je nog niet weet waarom',
            'Dat vijf van de zes akkoord zijn, dus dat het plan door kan',
          ],
          answer: 'Dat hij niets zei, en dat je nog niet weet waarom',
          why: 'Zwijgen kan ja zijn, nee, of “ik was er even niet bij”. Vijf keer knikken zegt niets over de zesde, en juist hij moet ermee werken. Vraag het hem dus, liefst rustig met z’n tweeën.',
        },
      ],
      parts: [
        {
          id: 'who',
          title: 'Wie hoor je niet?',
          teach: [
            'De dagstart in een magazijn vol speelgoed. Teamleider Loes vraagt of de nieuwe looproute goed is. Vier mensen knikken. Omar kijkt naar zijn schoenen.\n\nOmar is hier een stille stem. Misschien is hij het eens. Misschien is hij moe, vraagt niemand hem ooit iets, of liep het vorige keer slecht af toen hij iets zei.\n\nLet daarom op twee dingen: wie zei nog niets, en wie praat er anders wél?',
          ],
          why: [
            'Een groep telt knikjes. Maar soms is de enige die zwijgt ook de enige die de nieuwe route al gelopen heeft, met een pallet voor zijn neus.',
          ],
          ask: ['r0'],
        },
        {
          id: 'unsaid',
          title: 'Wat noemt niemand?',
          teach: [
            'Twintig minuten gaat het over de route. Dat de halve ploeg morgen uit nieuwe uitzendkrachten bestaat, zegt niemand.\n\nZeg wat je ziet, zonder oordeel en zonder naam: “We hadden het over de route. Over de uitzendkrachten hoorde ik nog niets.” Wacht dan.\n\nEén keer niet: als het over iemand gaat die erbij zit en hier de baas is. Was de route Loes haar eigen idee, vertel het dan eerst aan haar alleen.',
          ],
          why: [
            'Met “waarom zegt niemand iets over…?” is de hele groep fout. Met “ik hoorde nog niets over…” kan iemand het gewoon oppakken. En een leider die in zijn eigen overleg verrast wordt, gaat zich verdedigen.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'invite',
          title: 'Een uitnodiging met een uitweg',
          teach: [
            '“Omar, jij zegt niets. Wat vind jij?” Vijf hoofden draaien. Omar vindt het prima, zegt hij.\n\nDoe het zo: noem waarom je hem vraagt, vraag iets kleins, en geef hem een uitweg. “Omar, jij liep de route gisteren. Is er iets wat wij moeten weten? Mag ook straks bij de koffie.”\n\nZegt hij nee, dan is het nee. Loop later eens langs. Vertelt hij daar iets, vraag dan eerst: “Mag ik dat doorgeven, zonder je naam?”',
          ],
          why: [
            'De reden vertelt hem dat hij iets weet wat de rest niet weet. De uitweg zorgt dat hij kan kiezen. Zonder uitweg is het een beurt, en bij een beurt zeg je wat veilig is.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'bridge',
          title: 'Eén zin van jezelf',
          teach: [
            'Soms zwijgt iedereen, omdat niemand de eerste wil zijn. Dan kun jij dat zijn. Dat is de E van Experience: je geeft één zin eigen ervaring, liefst een waarin je zelf niet schittert, en dan een vraag.\n\n“Ik heb in mijn eerste week een halve dag de verkeerde gang gevuld. Waar gaat het hier mis?”\n\nIn “Luisteren onder druk” las je waarom het bij één zin blijft. In een groep geldt dat dubbel. En het moet echt gebeurd zijn.',
          ],
          why: [
            'Uit de praktijk: een klein foutje van jou maakt de drempel lager. Een heel verhaal maakt hem weer hoger, want nu luistert iedereen naar jou, en dat was de bedoeling niet.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Een week met nieuwe handscanners. In de dagstart zegt iedereen: “Gaat prima.” Jij zag er vanochtend drie in een la liggen, uit.\n\nOmar haalt adem om iets te zeggen. Loes klapt in haar handen. “Dus iedereen blij. Mooi!” Omar doet zijn mond weer dicht.',
            ask: 'Wat zeg je in de groep? En wat doe je erna, bij Omar en bij Loes?',
            reveal: 'In de groep: “Mag ik nog één ding? Ik hoorde dat hij snel is. Ik hoorde nog niet wanneer je hem liever weglegt. Mag ook na afloop.” Over die la zeg je niets, want dan gaat het over wie.\n\nBij Omar: “Je wilde net iets zeggen.” “Met handschoenen aan doet hij het niet.” “Mag ik dat aan Loes vertellen, zonder je naam?” Hij knikt.\n\nBij Loes, alleen: “Toen jij ‘mooi’ zei, haalde er nog iemand adem.” Dat mag ze weten. Ze kan er morgen iets mee.',
          },
          ask: ['r4', 'c1'],
        },
        {
          id: 'reply',
          title: 'De kleedkamer',
          teach: [
            'Nu ben je aanvoerder. Geen peptalk vandaag.\n\nZeg één zin: wat er in de kamer hangt, of iets van jezelf. Stel dan één vraag aan iedereen, een waarop ze geen ja of nee kunnen zeggen.\n\nDaarna praat er iemand die dat zelden doet. Wacht even. Geef terug wat hij zegt, en leg het bij de groep. Zorg dat het van iedereen wordt en niet van hem.',
          ],
          why: [
            'Wie eindelijk iets zegt, kijkt daarna wat ermee gebeurt. De rest van de kamer kijkt mee.',
          ],
          voice: {
            kind: 'reply',
            text: 'Met 3-4 verloren. De winnende viel in de laatste minuut. Iedereen trekt zwijgend zijn schoenen uit.',
            lines: [
              'Nou. Dat was hem dan.',
              'Ik vond het zo stil op het veld, na die 3-3. Niemand riep nog iets. Maar goed, misschien ligt dat aan mij.',
            ],
            earFirst: true,
            after: 'Eerst alleen een zucht. Daarna iets wat nog niemand had genoemd: na de 3-3 riep niemand meer iets. En met “misschien ligt dat aan mij” hield hij het klein, bij zichzelf.',
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['oneOpen', 'gaveBack', 'twoCounts'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je na afloop kunt horen, bij de koffie: “Wat ik daarnet niet zei…”',
      recall: [
        {
          q: 'Loes vraagt of de nieuwe karren bevallen. Vijf mensen zeggen ja. Een orderpicker die anders als eerste praat, rolt zijn kar een stukje heen en weer en zegt niets. Je hebt straks tien minuten op de vloer. Je wilt weten wat hij van de kar vindt. Wat doe je?',
          hint: 'Wat is er bij hem anders dan anders?',
          options: [
            'Je zegt tegen Loes dat hij de nieuwe karren niet ziet zitten',
            'Je laat het zo, want hij praat genoeg en zegt het wel als er iets is',
            'Je loopt langs en vraagt hem hoe die kar rijdt als hij vol is',
            'Je vraagt in de groep wie er toch nog een klacht over heeft',
          ],
          answer: 'Je loopt langs en vraagt hem hoe die kar rijdt als hij vol is',
          why: 'Juist omdat hij altijd praat, valt zijn stilte op. Wat het is, weet je nog niet, dus aan Loes valt er niets te vertellen. En vraag je de groep om een klacht, dan moet hij de enige zijn die er een heeft.',
        },
        {
          q: 'Een projectgroep praat een half uur over nieuwe stellingen in het magazijn. Niemand zegt dat ze worden geplaatst in de drukste week voor Sinterklaas. De directeur die de week koos, zit erbij. De datum kan tot volgende maand nog schuiven. Wat is het beste?',
          hint: 'Wie moet dit horen, en wie hoeft daar niet bij te zijn?',
          options: [
            'Je zegt het nu, dan hoort iedereen het tegelijk',
            'Je loopt na afloop met hem mee en noemt de week',
            'Je schrijft het in het verslag, dan ziet hij de week zelf',
            'Je vraagt de groep of de datum voor iedereen goed is',
          ],
          answer: 'Je loopt na afloop met hem mee en noemt de week',
          why: 'Er is tijd, dus hij kan het rustig horen en zelf herstellen. Nu zeggen is goed als er vandaag besloten wordt. De groep vragen lijkt netjes, maar iedereen weet wie de week koos, dus je hoort vooral “ja hoor”. In een verslag leest hij eroverheen.',
        },
        {
          q: 'Een ploeg bespreekt waarom pakketten te laat weggaan. Het gaat steeds over de lift. Jij zag dat de telling van vier uur elke dag een uur kost, en die noemt niemand. Je wilt dat ze er samen naar kijken, zonder verwijt. Wat zeg je?',
          hint: 'Bij welke zin kan iemand het gewoon oppakken?',
          options: [
            '“Waarom begint er eigenlijk niemand over die telling van vier uur?”',
            '“De lift is het probleem niet. Dat is de telling van vier uur.”',
            '“Ik heb het gevoel dat jullie iets niet hardop durven te zeggen. Klopt dat?”',
            '“Ik hoorde veel over de lift, en nog niets over de telling van vier uur.”',
          ],
          answer: '“Ik hoorde veel over de lift, en nog niets over de telling van vier uur.”',
          why: 'Je zegt wat je hoorde, en de telling ligt op tafel. “Waarom begint er niemand over” maakt er een verwijt van. Dat de lift het probleem niet is, weet je nog niet. Misschien kosten ze allebei tijd, en weet de ploeg dat.',
        },
        {
          q: 'De groep zit bij elkaar en praat over een proef in gang 7. Eén orderpicker liep hem. Hij praat zelden en wordt rood als iedereen kijkt. Je wilt weten wat hij zag. Wat is de beste vraag?',
          kind: 'best',
          hint: 'Weet hij waarom je hem vraagt, en kan hij ook nog weg?',
          options: [
            '“Jij liep gang 7. Wil je er iets over kwijt, nu of straks bij mij?”',
            '“We doen een rondje. Iedereen noemt één ding over de proef.”',
            '“Jij weet hier het meest van, dus vertel jij maar hoe het ging.”',
            '“Ik mis jou nog in dit gesprek. Wat vind jij er eigenlijk van?”',
          ],
          answer: '“Jij liep gang 7. Wil je er iets over kwijt, nu of straks bij mij?”',
          close: '“We doen een rondje. Iedereen noemt één ding over de proef.”',
          why: 'Hij hoort waarom je hem vraagt, en hij kan kiezen wanneer. Een rondje is een goed idee als niemand praat, want dan valt er niemand op. Maar de anderen liepen de proef niet, en hij ziet zijn beurt aankomen. “Vertel jij maar” geeft hem geen keus.',
        },
        {
          q: 'Je vraagt een ploeg wat er misging bij de inpaktafel. Iedereen kijkt naar iedereen. Je wilt het ijs breken met iets van jezelf. Wat zeg je?',
          hint: 'Over wie gaat het als je klaar bent met praten?',
          options: [
            '“Ik oordeel niet, hoor. Iedereen maakt fouten, dus zeg het maar.”',
            '“Ik plakte ooit een middag lang de verkeerde dozen dicht. En hier?”',
            '“Bij een ander magazijn heb ik dit ook gezien. Daar lag het aan de tape.”',
            '“Ik weet hoe moeilijk het is om als eerste te praten. Wie durft er?”',
          ],
          answer: '“Ik plakte ooit een middag lang de verkeerde dozen dicht. En hier?”',
          why: 'Jij hebt de eerste fout al op tafel gelegd, en de vraag ligt weer bij hen. “Iedereen maakt fouten” klopt, maar niemand ziet er een van jou. Met die tape geef je zelf het antwoord. En “wie durft er?” maakt van praten een heldendaad.',
        },
        {
          q: 'In een overleg met de hele ploeg zegt een uitzendkracht: “Ik weet vaak niet waar ik moet beginnen. Maar dat zal wel aan mij liggen.” Je wilt dat de anderen ook gaan praten, zodat niet iedereen naar hem kijkt. Wat zeg je?',
          hint: 'Waar kijken de anderen naar na jouw zin: naar hem, of naar het werk?',
          options: [
            '“Dat ligt echt niet aan jou, joh. Je doet het hartstikke goed.”',
            '“Goed dat je het zegt. Waar loop je zoal op vast, vertel eens?”',
            '“Je weet vaak niet waar je moet beginnen. Wie had dat in het begin ook?”',
            '“Loes, kun jij hem straks na de dagstart nog even laten zien hoe het moet?”',
          ],
          answer: '“Je weet vaak niet waar je moet beginnen. Wie had dat in het begin ook?”',
          why: 'Nu hoort hij dat het ook anderen overkwam, en kijkt de ploeg naar het werk in plaats van naar hem. Doorvragen waar hij op vastloopt is goed, maar doe dat straks met z’n tweeën. Als Loes hem apart moet helpen, lijkt het echt aan hem te liggen.',
        },
      ],
      practice: [
        {
          q: 'Je wilt iemand uitnodigen om iets te zeggen, en hem de ruimte geven om het niet te doen. Welke zinnen hebben een uitweg? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel dat hij niet wil. Wat kan hij dan doen, zonder dat het opvalt?',
          options: [
            '“Je mag het ook op een briefje zetten, dan neem ik het mee.”',
            '“Zeg het maar gerust, we zijn hier onder elkaar.”',
            '“Jij was erbij, dus van jou horen we het graag.”',
            '“Wie nog iets heeft: ik sta tot half tien bij de koffie.”',
          ],
          answers: [
            '“Je mag het ook op een briefje zetten, dan neem ik het mee.”',
            '“Wie nog iets heeft: ik sta tot half tien bij de koffie.”',
          ],
          why: 'Een briefje of de koffie kan iemand laten lopen, en niemand merkt het. “Zeg het maar gerust” klinkt warm, maar wie nu zwijgt, zegt eigenlijk dat hij zich niet op zijn gemak voelt. Dat is ook iets zeggen.',
        },
        {
          q: 'Kerstavond. Iedereen prijst de soep van papa, naar het recept van oma. Alleen oma zegt niets, en jij wilt weten waarom. Zet in de goede volgorde wat er dan gebeurt.',
          kind: 'order',
          hint: 'Wat heb je van oma nodig voordat papa iets mag weten?',
          items: [
            '“Oma, het is jouw recept. Is er iets wat we moeten weten? Mag ook straks.”',
            '“Er is niets, kind. Eet maar lekker door.”',
            'Later, in de keuken, fluistert ze: “Er zit geen foelie in.”',
            '“Mag ik dat aan papa vertellen?”',
            'Papa krijgt een potje foelie, en vraagt niet van wie',
          ],
          why: 'Eerst een uitnodiging met een uitweg, en oma neemt de uitweg. In de keuken komt het alsnog. Daarna vraag je of je het mag doorgeven, en dan pas gaat het naar papa. Volgend jaar is de soep van iedereen.',
        },
      ],
      situation: {
        scene: 'Dagstart in het magazijn. Loes wil de pauzes voortaan in twee groepen doen. “Goed plan toch?” Iedereen mompelt ja. De twee mensen van de retourtafel kijken elkaar aan en zeggen niets. Aan die tafel werken ze altijd samen. Het plan is van iemand op kantoor, niet van Loes.',
        ask: 'Wat zeg je in de groep?',
        model: '“Ik hoorde nog niets over de retourtafel, waar je met z’n tweeën staat. Is er iets wat we moeten weten? Mag ook straks, ik loop zo die kant op.”',
        rubric: [
          'Je noemt wat er ontbreekt, zonder verwijt',
          'De twee kunnen kiezen of ze nu iets zeggen',
          'Je vult hun bezwaar niet voor hen in',
        ],
      },
      sayIt: 'Let bij je volgende overleg op één ding: wie zegt er niets? Zeg nu alvast hardop hoe je hem uitnodigt, met een reden en een uitweg.',
      terms: [
        { term: 'stille stem', def: 'Iemand in een groep die niets zegt, terwijl je niet weet waarom.' },
        { term: 'uitweg', def: 'De ruimte om nee te zeggen of het later te vertellen, zonder dat het opvalt.' },
      ],
    },
  ],
};
