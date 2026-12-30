// perf.goals (Nederlands, concept): onderwerp G5 4DX, de vier disciplines (`execution`), vier niveaus, bewijsniveau C.
// Niveaus: Basis (wig) noemt de wervelwind en de vier disciplines. Werkkennis (wigrun) voert ze uit met één team. Gevorderd (wigfit) kiest of 4DX past en waarom delen kunnen werken, met getoetste theorie. Expert (wiglast) gaat over verwijten, steeds meer doelen, de overdracht en het bewijs.
export default {
  lessons: [
    // Basis. Voegt toe (vanaf nul): de wervelwind, één heel belangrijk doel, voorlopend en achterlopend in het kort, scorebord en weekritme, een ingevuld verzonnen voorbeeld, de bewijsnoot. Recall r0 t/m r3.
    {
      id: 'perf.goals.wig',
      gist: '4DX beschermt een of twee belangrijke doelen tegen het dagelijkse werk: een doel, voorlopende cijfers, een scorebord en een weekritme.',
      title: 'Vier disciplines en de wervelwind',
      pre: [
        {
          q: 'Een team spreekt in januari een belangrijke verbetering af. In maart heeft niemand eraan gewerkt. Wat is de meest waarschijnlijke reden?',
          options: ['Het team heeft niet goed begrepen wat er was afgesproken', 'Dringende dagelijkse taken namen tijd en aandacht op', 'De verbetering was niet ambitieus genoeg om te boeien', 'Niemand had er eerst een cursus over gevolgd'],
          answer: 'Dringende dagelijkse taken namen tijd en aandacht op',
          why: '4DX noemt dat dagelijkse werk de wervelwind. Het is nodig, en het verdringt makkelijk alles wat nieuw is.',
        },
      ],
      parts: [
        {
          id: 'whirlwind',
          title: 'De wervelwind',
          teach: [
            '4DX staat voor The 4 Disciplines of Execution, een boek van McChesney, Covey en Huling (2012; herziene editie 2021, met Walker en Thele). Het begint bij de wervelwind: alle energie die een team nodig heeft om het werk draaiende te houden. Daar zijn de disciplines niet voor. Ze beschermen één verbetering midden daarin.',
            'De vier zijn: richt je op het allerbelangrijkste, werk aan de voorlopende cijfers, houd een scorebord bij dat motiveert, en maak een vast ritme van verantwoording.\n\n4DX is een praktijkmethode. Bij het schrijven van deze les vonden we geen onafhankelijk gecontroleerd onderzoek naar het geheel.',
          ],
          why: [
            'Dringend werk roept en belangrijk werk wacht. Een methode die dat negeert, vraagt het nieuwe in tijd die mensen niet hebben.',
            'Met deze namen kun je een klant volgen die ze gebruikt. Weet je dat de steun vooral uit de praktijk komt, dan beloof je geen resultaten.',
          ],
          simpler: [
            'Denk aan een druk huishouden. Koken en wassen stoppen nooit. De gang verven gebeurt alleen als iemand er een vaste tijd voor vrijhoudt.',
            'Denk aan een populair trainingsschema uit een boek. Velen volgen het en zijn tevreden, maar dat is iets anders dan getoetst.',
          ],
          ask: ['r0'],
        },
        {
          id: 'goal',
          title: 'Eén heel belangrijk doel',
          teach: [
            'Een wildly important goal, kort WIG, is een doel dat extra aandacht nodig heeft: met alleen het dagelijkse werk haal je het niet. De auteurs laten een team er hooguit twee tegelijk dragen. Begin met één.\n\nEen WIG schrijf je als “van X naar Y voor een datum”: waar je staat, waar je wilt zijn en wanneer.',
          ],
          why: [
            'Extra uren zijn schaars. Verdeeld over acht doelen krijgt elk zo weinig dat er geen zichtbaar beweegt.',
          ],
          simpler: [
            'Denk aan een zaklamp met een smalle of brede bundel. De smalle verlicht één plek goed genoeg om er te werken.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'leads',
          title: 'Voorlopende cijfers, kort',
          teach: [
            'Een achterlopend cijfer (lag measure) zegt of het doel is gehaald. Als je het ziet, is het werk erachter al voorbij. Een voorlopend cijfer (lead measure) laat eerder zien of je er waarschijnlijk komt. De auteurs vragen twee dingen: het voorspelt het resultaat, en het team kan het beïnvloeden.\n\nDe module Indicatoren die sturen leert voorlopend en achterlopend volledig.',
          ],
          why: [
            'Aan het resultaat van vorige maand kan een team niet werken. Wel aan iets van deze week, als dat het resultaat echt aandrijft.',
          ],
          simpler: [
            'Denk aan sparen. Het saldo in december loopt achter. Wat je elke week opzij legt loopt voor: daar kun je nog iets aan doen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'board',
          model: { id: 'perf.goals.wig.board', after: 0 },
          title: 'Bord en ritme',
          teach: [
            'Het team houdt een scorebord bij met de voorlopende en achterlopende cijfers, zodat het in één blik ziet of het wint. Minstens eens per week komt het kort bijeen, alleen over de WIG: ieder doet een toezegging en meldt de volgende keer hoe die uitpakte.',
          ],
          why: [
            'Zonder bord kent niemand de stand. Zonder vast moment neemt de wervelwind de week, en is de toezegging vergeten.',
          ],
          simpler: [
            'Denk aan een sportclub. Er is een stand die iedereen ziet en een vaste trainingsavond, wat er die week ook speelt.',
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld, een inpakteam in een fabriek die keukenbeslag maakt.\n\nWIG: orders in één keer compleet verzonden van 88% naar 96% voor 30 juni.\n\nVoorlopende cijfers: deel van de dozen dat voor het sluiten met de order is nageteld; tekorten in dezelfde dienst aan het magazijn gemeld.\n\nScorebord: bovenaan het weekcijfer complete orders, eronder de twee voorlopende cijfers.\n\nRitme: dinsdag 7.45 uur, twintig minuten. Sami zegt toe de tellijst vrijdag naast de inpaktafel te hebben.',
          },
          ask: ['r3', 'c1', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dit hadden we maanden geleden afgesproken. Wanneer hadden we het moeten doen?”',
      recall: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: '4DX noemt het dagelijkse werk van een team de wervelwind. Een bakkerij start ermee. Wat hoort bij haar wervelwind?',
          options: ['Een brand die de hele bakkerij een week of langer stillegt', 'De orders van vandaag gebakken de deur uit krijgen', 'De nieuwe ideeën die de eigenaar van een vakbeurs meeneemt', 'De verwarring terwijl het personeel een nieuwe oven leert kennen'],
          answer: 'De orders van vandaag gebakken de deur uit krijgen',
          why: 'Het is gewoon werk, geen crisis. Het is nodig, en het concurreert met elke verbetering.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: '4DX vraagt om een “wildly important goal”: het ene doel dat voorrang krijgt boven de rest. Welke regel is daarvoor het beste geschreven?',
          kind: 'best',
          options: ['Veel beter gaan leveren dan we vorig jaar deden', 'Te late orders van 40 naar 15 per maand voor 1 oktober', 'Op maandagochtend een leveroverleg houden', 'Te late orders zo laag houden als we ook maar kunnen'],
          answer: 'Te late orders van 40 naar 15 per maand voor 1 oktober',
          close: 'Te late orders zo laag houden als we ook maar kunnen',
          why: 'Er staat waar je nu bent, waar je heen wilt en wanneer. “Zo laag als we kunnen” mist de laatste twee.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Wat voegt een voorlopend cijfer toe aan een achterlopend cijfer?', hint: 'Denk aan het moment waarop je het resultaat pas ziet.',
          options: ['Het bewijst achteraf dat het doel is gehaald', 'Het toont op tijd iets waar het team nog op kan sturen', 'Het vervangt het doel zodra het team begonnen is', 'Het stelt wekelijks een strakkere norm voor hetzelfde'],
          answer: 'Het toont op tijd iets waar het team nog op kan sturen',
          why: 'Het achterlopende cijfer zegt hoe het afliep. Het voorlopende komt eerder, voorspelt dat en ligt binnen bereik.',
        },
        {
          q: '4DX is een methode met vier disciplines om één doel naast het gewone werk te halen. Koppel elke discipline aan wat je in een team zou zien.',
          kind: 'match',
          pairs: [
            ['Focus', 'Een of twee zaken boven de rest'],
            ['Voorlopende cijfers', 'Wekelijkse acties die succes voorspellen'],
            ['Scorebord', 'Een grafiek aan de muur, in seconden gelezen'],
            ['Verantwoording', 'Mensen melden hoe hun belofte uitpakte'],
          ],
          why: 'Wat je wilt halen, wat het aandrijft, hoe je het ziet en hoe je volhoudt.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'De methode 4DX noemt het dagelijkse werk van een team de wervelwind. Wat doet die wervelwind? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij wijst op slecht leiderschap', 'Hij vraagt nu meteen aandacht', 'Hij verdwijnt zodra er een topdoel is', 'Hij houdt het bedrijf draaiende', 'Hij kan nieuw werk verdringen'],
          answers: ['Hij vraagt nu meteen aandacht', 'Hij houdt het bedrijf draaiende', 'Hij kan nieuw werk verdringen'],
          why: 'De wervelwind blijft. 4DX maakt daarbinnen ruimte voor één verbetering.',
        },
        {
          q: '4DX werkt met “wildly important goals” (WIG’s): topdoelen die naast het gewone werk voorrang krijgen. Een team wil er vijf. Wat zeggen de auteurs?',
          options: ['Vijf kan, met een eigen scorebord per doel', 'Breng het terug tot hooguit twee doelen', 'Neem er vijf en geef ze om de beurt een week', 'Laat ieder teamlid een eigen doel uitkiezen'],
          answer: 'Breng het terug tot hooguit twee doelen',
          why: 'Hun regel is dat geen team aan meer dan twee WIG’s tegelijk werkt.',
        },
        {
          q: '4DX heeft vier disciplines: gewoontes waarmee een team één doel haalt. Zet ze in de volgorde van het boek.',
          kind: 'order',
          items: ['Richt je op het allerbelangrijkste doel', 'Werk aan de acties die dat doel voorspellen', 'Houd de stand bij op een bord dat motiveert', 'Leg wekelijks verantwoording af aan elkaar'],
          why: 'Kies het doel, zoek wat het aandrijft, maak de stand zichtbaar en houd dan het ritme vast.',
        },
      ],
      situation: {
        scene: 'Een afdelingshoofd bij een netbeheerder zegt: “We hebben een jaarplan met twaalf prioriteiten. In het voorjaar blijkt steeds dat er bijna geen is bewogen.” Ze heeft van 4DX gehoord en vraagt of dat helpt.',
        ask: 'Hoe leg je haar het idee uit?',
        model: 'Ik zou zeggen dat het dagelijkse werk waarschijnlijk het grootste deel van de week opeist, en dat twaalf prioriteiten de rest delen. 4DX vraagt je er een of twee te kiezen die niet vanzelf gebeuren, en elk te schrijven als van X naar Y voor een datum. Dan zoek je wat het team wekelijks kan doen dat het beweegt, maakt de stand zichtbaar en overlegt kort. Het is een werkwijze uit de praktijk, geen bewezen formule.',
        rubric: [
          'Noemt het dagelijkse werk als concurrent',
          'Legt focus, voorlopend cijfer, scorebord en ritme in gewone woorden uit',
          'Zegt eerlijk wat voor steun de methode heeft',
        ],
        pushback: {
          lines: [
            'Alle twaalf komen van de directie. Ik kan er niet zomaar tien schrappen.',
            'Mijn mensen zitten al vol. Dit is weer een overleg erbij.',
          ],
          model: 'Schrappen hoeft niet. De andere blijven gewoon werk met gewone opvolging. Het gaat erom waar de weinige extra tijd het eerst heen gaat. Het overleg is kort en vervangt niets tot je hebt gezien dat het werkt. Zullen we twee maanden één doel met één team proberen?',
          rubric: [
            'Maakt onderscheid tussen parkeren en schrappen',
            'Neemt de werkdruk serieus',
            'Stelt een kleine, afgebakende proef voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat de wervelwind is en wat de vier disciplines van een team vragen.',
      terms: [
        { term: 'Wervelwind', def: 'Het dagelijkse werk dat nodig is om de operatie draaiende te houden.' },
        { term: 'WIG', def: 'Wildly important goal: een doel met extra aandacht, geschreven als van X naar Y voor een datum.' },
        { term: 'Ritme van verantwoording', def: 'Een vast, frequent overleg waarin mensen hun eigen toezeggingen melden en nieuwe doen.' },
      ],
    },
    // Werkkennis. Voegt toe: uitvoeren met één team: de WIG kiezen en schrijven, twee voorlopende cijfers kiezen (perf.kpis K2, met verwijzing), een scorebord voor de spelers, het weekoverleg. Recall r0 t/m r3.
    {
      id: 'perf.goals.wigrun',
      gist: 'Schrijf één doel van X naar Y voor een datum, kies twee voorlopende cijfers die het team beheerst, teken een simpel bord en overleg wekelijks.',
      title: 'Met één team door 4DX',
      pre: [
        {
          q: 'Een team gaat met 4DX aan de slag: één doel, een paar cijfers en een bord. De leider wil die in één mail aankondigen. Wat is het grootste risico?',
          options: ['De mail wordt te lang om op een telefoon te lezen', 'Het team ziet het niet als zijn eigen project', 'De cijfers zijn al verouderd voordat het team kan beginnen', 'Zonder akkoord telt het doel niet'],
          answer: 'Het team ziet het niet als zijn eigen project',
          why: 'Wie meekiest aan de cijfers en het bord tekent, heeft meer reden om ermee aan de slag te gaan.',
        },
      ],
      parts: [
        {
          id: 'write',
          title: 'Het doel van X naar Y',
          teach: [
            'Om de WIG te vinden vragen de auteurs: als al het andere blijft zoals het is, waar doet verandering er dan het meest toe? Ga na of het team het grootste deel zelf kan en of het een doel erboven dient.\n\nSchrijf hem dan met een werkwoord: “Breng complete zendingen van 88% naar 96% voor 30 juni.” Ambitieus, maar binnen bereik.',
          ],
          why: [
            'Op “wat is het belangrijkst?” is het antwoord “alles”. De vraag waar verandering het meest doet, dwingt tot vergelijken.',
          ],
          simpler: [
            'Denk aan een wandeltocht. “Verder komen” is geen plan. “Van het station naar het meer voor donker” zegt of je op tijd bent.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'leads',
          title: 'Twee voorlopende cijfers kiezen',
          teach: [
            'Zet met het team op een rij wat het anders kan doen. Toets elk idee: voorspelt het het doel, kan het team het beïnvloeden, en komt het steeds terug in plaats van eenmalig werk? Kies er een of twee en tel ze per week of per dag.\n\nHoe je een voorlopend cijfer vindt en controleert staat in de module Indicatoren die sturen, onderwerp Voorlopend en achterlopend.',
          ],
          why: [
            'Een eenmalige actie is één keer klaar en voorspelt daarna niets. Terugkerend gedrag kun je week na week tellen en bijsturen.',
          ],
          simpler: [
            'Denk aan een groene tuin. Een slang koop je één keer. Drie avonden per week sproeien kun je tellen en volhouden.',
          ],
          ask: ['r1'],
        },
        {
          id: 'scoreboard',
          model: { id: 'perf.goals.wigrun.scoreboard', after: 0 },
          title: 'Een spelersbord',
          teach: [
            'Een spelersbord is voor het team, niet voor een rapport aan het management. De auteurs toetsen het met vier vragen: is het simpel, ziet het team het makkelijk, staan voorlopend en achterlopend erop, en zie je binnen zo’n vijf seconden of je wint?\n\nLaat het team het tekenen en noem wie het wanneer bijwerkt. Een whiteboard is genoeg.',
          ],
          why: [
            'Naar een bord dat uitleg vraagt, kijkt niemand. Een bord dat het team zelf tekende, blijft eerder actueel.',
          ],
          simpler: [
            'Denk aan het scorebord bij voetbal. Twee getallen en een klok. Niemand heeft het notitieboek van de trainer nodig om te zien wie voorstaat.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'session',
          model: { id: 'perf.goals.wigrun.session', after: 0 },
          title: 'De wekelijkse sessie',
          teach: [
            'Houd de WIG-sessie op een vaste tijd, minstens wekelijks, alleen over de WIG. De auteurs houden het op hooguit 20 tot 30 minuten. Drie stappen: melden hoe de toezeggingen van vorige week gingen, naar het bord kijken en nieuwe doen.\n\nIeder beantwoordt: welke een of twee dingen kan ik deze week doen die het bord het meest bewegen?',
          ],
          why: [
            'Een toezegging die je zelf kiest en voor collega’s uitspreekt, vergeet je minder snel dan een uitgedeelde taak.',
          ],
          simpler: [
            'Denk aan vrienden die samen trainen. Ieder zegt wat hij voor de volgende keer doet, en dan vraagt iedereen hoe het ging.',
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld, weer het inpakteam.\n\nMelden: “Ik heb de tellijst naast de inpaktafel gezet. Gedaan.”\n\nBord: nagetelde dozen van 60% naar 74%. Complete zendingen bleven 89%.\n\nToezegging: “Voor donderdag vraag ik het magazijn waarom scharnieren in de late dienst opraken.”\n\nNiemand bespreekt het vakantierooster. Dat hoort in een ander overleg.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Wat ga je precies doen voor volgende week dinsdag?”',
      recall: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een expeditieteam mag maar één verbeterdoel kiezen, en twijfelt tussen te late vrachtwagens en traag papierwerk. Wat is de beste vraag om te kiezen?',
          kind: 'best',
          options: ['“Welke van die twee klussen kost ons nu de meeste uren?”', '“Als de rest gelijk blijft, wat merkt de klant dan het meest?”', '“Welk doel koos het magazijnteam dit jaar voor zichzelf?”', '“Welke van de twee krijgen we zonder extra moeite af?”'],
          answer: '“Als de rest gelijk blijft, wat merkt de klant dan het meest?”',
          close: '“Welke van die twee klussen kost ons nu de meeste uren?”',
          why: 'Ze zoekt naar effect. Bestede uren tonen waar de wervelwind zit, niet waar verandering telt.',
        },
        {
          q: 'Een magazijnteam wil minder pickfouten. Wat is het beste voorlopende cijfer?',
          kind: 'best',
          options: ['Pickfouten die klanten maandelijks melden', 'Deel van de picks dat met een locatiescan is gecontroleerd', 'Voor eind mei op de stellingen nieuwe etiketten aanbrengen', 'Overuren die in het hele magazijn worden gemaakt'],
          answer: 'Deel van de picks dat met een locatiescan is gecontroleerd',
          close: 'Voor eind mei op de stellingen nieuwe etiketten aanbrengen',
          why: 'Scannen komt steeds terug en de pickers beheersen het. Etiketten zijn eenmalig werk. Gemelde fouten lopen achter.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Welk scorebord doet zijn werk voor het team?',
          options: ['Een maandelijkse presentatie met de trends van zestig cijfers', 'Een muurgrafiek waarop het team meteen ziet of het voorligt', 'Een spreadsheet die de leider bijhoudt en op verzoek mailt', 'Een lijst van de open teamacties met de naam per eigenaar erbij'],
          answer: 'Een muurgrafiek waarop het team meteen ziet of het voorligt',
          why: 'Simpel, zichtbaar, voorlopend en achterlopend samen, in seconden te lezen.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In een wekelijks overleg over een verbeterdoel zegt ieder wat hij die week gaat doen. Een teamlid zegt: “Ik ga proberen beter op de kwaliteit te letten.” Wat is de beste reactie?',
          kind: 'best',
          options: ['“Goed, aandacht is wat we nodig hebben. Volgende, graag.”', '“Wat doe je voor volgende week dat we kunnen nagaan?”', '“Ik geef je wel een taak, dat is sneller voor ons allebei.”', '“Laat kwaliteit erbuiten, de sessie gaat over het doel.”'],
          answer: '“Wat doe je voor volgende week dat we kunnen nagaan?”',
          close: '“Ik geef je wel een taak, dat is sneller voor ons allebei.”',
          why: 'Een toezegging is een concreet resultaat dat een voorlopend cijfer beweegt, en blijft van het teamlid zelf.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team zoekt iets om elke week te tellen dat het doel voorspelt (een voorlopend cijfer). Sommige voorstellen doe je maar één keer. Welke zijn dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een tweede etikettenscanner kopen', 'Controles bij de dienststart', 'De vloerlijnen overschilderen', 'Deel nagetelde dozen per dienst', 'De nieuwe checklist schrijven'],
          answers: ['Een tweede etikettenscanner kopen', 'De vloerlijnen overschilderen', 'De nieuwe checklist schrijven'],
          why: 'Het kunnen goede weektoezeggingen zijn, maar eenmaal gedaan valt er niets meer te volgen.',
        },
        {
          q: 'Een team heeft elke week een kort overleg over zijn ene topdoel, met een bord met cijfers en een toezegging (belofte) per persoon. Zet de drie stappen in volgorde.',
          kind: 'order',
          items: ['Melden hoe de toezeggingen van vorige week gingen', 'Naar het bord kijken en ervan leren', 'Nieuwe toezeggingen doen voor de komende week'],
          why: 'Eerst verantwoorden, dan terugkijken, dan plannen.',
        },
        {
          q: 'Een team houdt een wekelijks overleg van twintig minuten over zijn ene verbeterdoel. Halverwege begint iemand over een machine die vanochtend stuk ging. Wat doe je?',
          options: ['Nu oplossen, het hele team zit er toch al bij elkaar', 'Noteren voor het dagoverleg en gewoon doorgaan', 'De sessie stoppen en volgende week opnieuw beginnen', 'De sessie eraan besteden en volgende week inhalen'],
          answer: 'Noteren voor het dagoverleg en gewoon doorgaan',
          why: 'Het doet ertoe, en het hoort bij de wervelwind. De sessie blijft bij de WIG.',
        },
      ],
      situation: {
        scene: 'Je begeleidt een onderhoudsploeg bij een onderdelenmaker. De leider heeft als WIG “minder storingen” opgeschreven en een bord met negen grafieken gemaakt. De ploeg zegt niets. Hij vraagt: “Kunnen we volgende week starten?”',
        ask: 'Wat verander je voor de start?',
        model: 'Ik zou zeggen dat de richting helder is en drie aanpassingen voorstellen. Eerst het doel: van hoeveel storingen naar hoeveel, voor welke datum. Dan een of twee voorlopende cijfers die de ploeg zelf kiest, zoals uitgevoerde controles op de slechtste pers. Dan een bord met alleen het doel en die cijfers, getekend door de ploeg. Daarna plannen we een korte wekelijkse sessie.',
        rubric: [
          'Maakt van de wens een van X naar Y voor een datum',
          'Laat de ploeg de cijfers kiezen en het bord tekenen',
          'Brengt het bord terug tot voorlopend en achterlopend',
        ],
        pushback: {
          lines: [
            'Ik heb een weekend aan die grafieken gezeten. Ze zijn allemaal relevant.',
            'De ploeg komt niet met cijfers. Ze wachten tot je het zegt.',
          ],
          model: 'Dat werk is nuttig: de grafieken houd jij voor de analyse. Het bord van de ploeg hoeft alleen te tonen of ze winnen. Geef ze voor de cijfers een korte keuzelijst en laat ze die aanpassen. Kunnen we er een half uur met ze aan zitten en zien wat ze kiezen?',
          rubric: [
            'Waardeert het werk dat al gedaan is',
            'Scheidt de analyse van de leider van het bord van het team',
            'Biedt een lage eerste stap om de ploeg te betrekken',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je 4DX in de eerste twee weken met één team opzet.',
      terms: [
        { term: 'Spelersbord', def: 'Een simpel bord dat het team zelf bijhoudt en in seconden kan lezen.' },
        { term: 'WIG-sessie', def: 'Een kort, frequent overleg alleen over de WIG: melden, terugkijken, toezeggen.' },
        { term: 'Toezegging', def: 'Iets concreets dat iemand zelf kiest om deze week een voorlopend cijfer te bewegen.' },
      ],
    },
    // Gevorderd. Voegt toe: kiezen of 4DX bij dit team en doel past, het naast het dagritme en hoshin plaatsen, het bord verklaren met getoetste theorie, en de tellerval herkennen. Recall r0 t/m r3.
    {
      id: 'perf.goals.wigfit',
      gist: 'Gebruik 4DX waar een team beheerst wat een bekend doel aandrijft; steun op getoetste gewoontes en controleer of het cijfer nog voorspelt.',
      title: 'Wanneer 4DX past',
      pre: [
        {
          q: 'Een proces maakt steeds dezelfde fout en niemand kent de oorzaak. Een manager wil toch wekelijks twee acties gaan tellen die de fout moeten voorkomen. Wat is het grootste probleem?',
          options: ['Een fout past niet in de vorm “van X naar Y”', 'Welke acties gaan helpen, is nog een gok', 'Een fout is iets voor onderhoud, niet voor een teamdoel', 'Het doel moet eerst over meer teams worden verdeeld'],
          answer: 'Welke acties gaan helpen, is nog een gok',
          why: 'Zonder bekende oorzaak is een voorlopend cijfer een gok. Zoek eerst de oorzaak, bijvoorbeeld met een A3.',
        },
      ],
      parts: [
        {
          id: 'fit',
          model: { id: 'perf.goals.wigfit.fit', after: 0 },
          title: 'Welk team, welk doel',
          teach: [
            'Ons advies: 4DX past als het gat bekend is, het team goed weet welke acties het aandrijven, en het die acties beheerst. De auteurs vragen minstens 80 procent zeggenschap.\n\nHet past slecht als de oorzaak onbekend is (begin met een A3), als de werkwijze nieuw is (eerst een leerdoel) of als een andere afdeling aan de knoppen zit.',
          ],
          why: [
            'Een weektoezegging helpt alleen als nakomen het doel beweegt. Anders werkt het team trouw aan het verkeerde.',
          ],
          simpler: [
            'Denk aan een dieet. Het past bij iemand die weet waarvan hij te veel eet. Bij een onverklaarde klacht ga je eerst naar de dokter.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'rhythm',
          title: 'Naast het dagritme',
          teach: [
            'Tier-overleggen, zoals de dagstart uit de les Tien minuten aan het bord van de module Ritme en overleg, pakken de problemen van vandaag. De WIG-sessie werkt aan één verandering. Ons advies: houd de agenda’s apart en hang de sessie aan een moment dat er al is. Volgt het dagoverleg het doel al goed, voeg dan alleen de weektoezegging toe.',
            'Een hoshin-doorbraak (onderwerp Doelen door de organisatie) wordt over niveaus heen gekozen, met catchball. Een WIG kan het deel van het team daarin zijn. De auteurs zeggen ook dat de top team-WIG’s mag afkeuren, maar niet dicteren.',
          ],
          why: [
            'In één agenda wint de ellende van vandaag meestal elke keer. Een tweede kopie van hetzelfde bord geeft alleen extra werk.',
            'Twee losse systemen met losse doelen splitsen dezelfde schaarse uren. Eén lijn van doelen laat het team zien waarom zijn WIG telt.',
          ],
          simpler: [
            'Denk aan een gezin dat gaat verhuizen. Het praatje over de boodschappen is één ding, het halfuur op zondag over de verhuizing een ander.',
            'Denk aan een koor voor een concert. De dirigent kiest het programma, en elke stemgroep bepaalt hoe ze haar deel oefent.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'theory',
          title: 'Waarom het bord kan werken',
          teach: [
            'Delen van 4DX sluiten aan bij getoetste bevindingen. Een overzicht van 138 experimenten (Harkin en anderen, 2016) vond dat voortgang volgen helpt doelen te halen, meer als die werd genoteerd of openbaar gemaakt. Het ging vooral om persoonlijke en gezondheidsdoelen. Onderzoek naar doelen stellen (Locke en Latham, 2002) noemt feedback en commitment, en vindt dat openlijk toezeggen de commitment versterkt.',
            'Feedback kan ook schaden. In een grote analyse (Kluger en DeNisi, 1996) verlaagde ruim een derde van de feedbackingrepen de prestatie, meer naarmate de aandacht van de taak naar de persoon ging.\n\nNiets hiervan toetste 4DX als geheel.',
          ],
          why: [
            'Deze bevindingen zeggen welke gewoontes je beschermt als een klant de methode inkort: zichtbare stand, eigen toezeggingen, vaste terugblik.',
            'Een bord over het werk is daarom veiliger dan een ranglijst van mensen. Het houdt het gesprek bij wat je nu gaat doen.',
          ],
          simpler: [
            'Denk aan een stappenteller. Je eigen stand zien en die aan een vriend vertellen kan je gaande houden. Dat bewijst niet dat een bepaalde app werkt.',
            'Denk aan rijles. “Rem eerder” helpt. “Je rijdt slecht” richt je aandacht op jezelf in plaats van op de weg.',
          ],
          ask: ['r2'],
        },
        {
          id: 'count',
          model: { id: 'perf.goals.wigfit.count', after: 0 },
          title: 'Als alleen de telling telt',
          teach: [
            'Een voorlopend cijfer is een gok dat deze actie dat resultaat aandrijft. Wordt het zelf de norm, dan kunnen mensen de telling verhogen zonder het effect: rondes afvinken vanachter het bureau, controles van een paar tellen. Dat is de tellerval.\n\nLees voorlopend en achterlopend daarom naast elkaar, met de vertraging die je verwacht, en kijk naar het werk zelf. Deze controle leer je in de les Voorspelt het echt? van de module Indicatoren die sturen.',
          ],
          why: [
            'Groen voorlopend en vlak achterlopend betekent dat er iets niet klopt: de actie wordt slecht gedaan, de vertraging is langer, of de gok was fout.',
          ],
          simpler: [
            'Denk aan een leerling die elke avond twintig bladzijden moet lezen. De bladzijden worden omgeslagen. Of er iets bleef hangen is een andere vraag.',
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een afvulteam heeft de WIG: afgekeurde flessen van 4% naar 2% voor 1 september. Voorlopend cijfer: deel van de uurcontroles dat is gedaan. Dat staat acht weken op 98%. De afkeur is nog 4%.',
            ask: 'Wat doe je voor de volgende sessie?',
            reveal: 'Kijk op de vloer mee met een paar controles: waar wordt naar gekeken, en wat gebeurt er na een slechte uitslag. Vergelijk dat met waar de afkeur ontstaat. Is de controle oppervlakkig, verbeter haar dan. Is ze goed en volgt er niets, dan was de gok waarschijnlijk fout: kies een ander voorlopend cijfer en leg het team uit waarom.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben alle controles gedaan. Waarom beweegt het cijfer dan niet?”',
      recall: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: '4DX is een methode waarin een team wekelijks vaste acties doet om één doel te halen. Je kunt er één van vier teams mee helpen. Bij welk team past het het beste?',
          kind: 'best',
          options: ['Een servicedesk waarvan de vertraging vooral aan een leverancier ligt', 'Een ploeg die weet waarom ombouwen uitloopt en dat kan veranderen', 'Een lab dat snel een helemaal nieuwe testmethode moet uitzoeken', 'Een lijn met een storing die niemand tot nu toe kon verklaren'],
          answer: 'Een ploeg die weet waarom ombouwen uitloopt en dat kan veranderen',
          close: 'Een servicedesk waarvan de vertraging vooral aan een leverancier ligt',
          why: 'Bekende oorzaken en zeggenschap. De andere missen zeggenschap, een bekende werkwijze of een bekende oorzaak.',
        },
        {
          q: 'Een team overlegt al elke dag bij zijn bord. Nu kiest het één verbeterdoel dat voorrang krijgt. Wat is de beste opzet?',
          kind: 'best',
          options: ['Het dagoverleg vervangen door één lange WIG-sessie', 'Een kort weekmoment voor toezeggingen, met een eigen agenda', 'Het doel dagelijks bespreken als er aan het eind tijd over is', 'Een tweede bord met dezelfde cijfers ophangen in een andere ruimte'],
          answer: 'Een kort weekmoment voor toezeggingen, met een eigen agenda',
          close: 'Het doel dagelijks bespreken als er aan het eind tijd over is',
          why: 'Tijd “over aan het eind” is er zelden. Een vast, apart moment beschermt de WIG zonder tweede systeem.',
        },
        {
          q: '4DX zet de stand van het team op een scorebord. Een klant vraagt wat onderzoek daarover zegt. Wat kun je eerlijk zeggen?',
          options: ['Experimenten hebben laten zien dat 4DX-borden resultaten verhogen', 'Voortgang noteren helpt; 4DX als geheel mist een gecontroleerde toets', 'Feedback helpt, dus een groter bord helpt nog meer', 'Er is geen onderzoek naar wat een scorebord doet'],
          answer: 'Voortgang noteren helpt; 4DX als geheel mist een gecontroleerde toets',
          why: 'De bevindingen gaan over voortgang volgen, doelen en feedback in het algemeen. Sommige feedback verlaagt zelfs de prestatie.',
        },
        {
          q: 'Een team telt wekelijks hoe vaak het een vaste controle doet (voorlopend cijfer). Die telling haalt al weken de norm, maar de klachten (achterlopend cijfer) dalen niet. Wat ga je eerst na?',
          options: ['Of de norm voor de actie niet hoger moet', 'Of de actie goed wordt gedaan en het resultaat aandrijft', 'Of je het achterlopende cijfer door een makkelijker kunt vervangen', 'Of het team wekelijks genoeg toezeggingen doet'],
          answer: 'Of de actie goed wordt gedaan en het resultaat aandrijft',
          why: 'Houd ook rekening met de vertraging. Een telling kan vol zijn terwijl het werk erachter dun is of ernaast zit.',
        },
      ],
      practice: [
        {
          q: '4DX werkt met wekelijkse acties waarvan het team al weet dat ze het doel dichterbij brengen. Een team wil het nu voor zijn doel gebruiken. Wat pleit ertegen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het team overlegt al dagelijks', 'De oorzaak van het gat is onbekend', 'Het doel heeft een beginstand en datum', 'Een andere afdeling zit aan de knoppen', 'De werkwijze die nodig is, is voor iedereen nieuw'],
          answers: ['De oorzaak van het gat is onbekend', 'Een andere afdeling zit aan de knoppen', 'De werkwijze die nodig is, is voor iedereen nieuw'],
          why: 'Een dagoverleg en een helder doel helpen juist.',
        },
        {
          q: 'Je voert 4DX in, een methode met een wekelijks moment voor één verbeterdoel. De situatie per team verschilt. Wat past bij welke situatie?',
          kind: 'match',
          pairs: [
            ['Het dagoverleg volgt het doel al goed', 'Niets nieuws opzetten, alleen wekelijks een toezegging doen'],
            ['De fabriek wil als grote sprong een veel kortere doorlooptijd', 'Elk team neemt zijn deel als eigen doel'],
            ['Leiders schrijven tot nu toe alle doelen voor elke ploeg', 'De leiding kiest alleen het hoogste doel en mag nee zeggen op dat van ploegen'],
            ['Het ochtendoverleg loopt steeds uit', 'Een eigen wekelijks moment voor de verbetering'],
          ],
          why: 'Benut wat al werkt, sluit aan op de lijn erboven, laat teams kiezen en bescherm de tijd.',
        },
        {
          q: 'Op een bord van een team staat bij de naam van elke operator een rode of groene stip: die haalde zijn eigen aantal wel of niet. Wat is het beste advies?',
          kind: 'best',
          options: ['Zo laten, want met namen op een bord gaan mensen harder werken', 'Teamcijfers over het werk tonen, zonder ranglijst van mensen', 'De stippen houden en wekelijks de groenste een kleine prijs geven', 'Het bord weghalen, want een zichtbare stand doet kwaad'],
          answer: 'Teamcijfers over het werk tonen, zonder ranglijst van mensen',
          close: 'Het bord weghalen, want een zichtbare stand doet kwaad',
          why: 'Feedback die naar de persoon wijst kan averechts werken. Een teamstand over het werk houdt het voordeel van zicht op voortgang.',
        },
      ],
      situation: {
        scene: 'Een fabrieksmanager van een onderdelenmaker wil vanaf volgende maand 4DX in alle acht teams. Eén daarvan, de gereedschapsmakerij, krijgt haar werk ongepland uit storingen. Een ander, het persenteam, weet dat te laat materiaal de meeste stops geeft, en inkoop bestelt dat materiaal.',
        ask: 'Wat adviseer je?',
        model: 'Ik zou adviseren te beginnen met een of twee teams die weten wat hun resultaat aandrijft en dat zelf beheersen. Bij het persenteam zit de knop bij inkoop, dus óf de WIG gaat over wat de persen beheersen, óf inkoop doet mee. De gereedschapsmakerij is misschien beter geholpen met een paar dagcijfers. Na twee maanden kijken we of voorlopend en achterlopend samen bewegen en beslissen we over de rest.',
        rubric: [
          'Toetst elk team op bekende aandrijvers en zeggenschap',
          'Biedt een andere weg waar 4DX slecht past',
          'Stelt een kleine start voor met een controle op het resultaat',
        ],
        pushback: {
          lines: [
            'Eén methode voor iedereen. Ik wil geen acht verschillende systemen.',
            'Het boek heeft bij grote bedrijven gewerkt. Waarom twijfelen?',
          ],
          model: 'Eén gedeelde manier van doelen volgen is veel waard, en die kan blijven. Dat betekent niet dat elk team nu een WIG nodig heeft. De gepubliceerde voorbeelden komen van het bedrijf dat de methode verkoopt, dus ik zie haar liever eerst hier werken. Welke twee teams zou je kiezen om het de rest te laten zien?',
          rubric: [
            'Neemt de wens voor één systeem serieus',
            'Is eerlijk over de bron van de voorbeelden',
            'Brengt het gesprek naar een concrete keuze',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wanneer je 4DX gebruikt en wat onderzoek wel en niet steunt.',
      terms: [
        { term: 'Voortgang volgen', def: 'Regelmatig vergelijken waar je staat met waar je wilt zijn.' },
        { term: 'Openlijk toezeggen', def: 'Je voornemen uitspreken waar anderen bij zijn.' },
        { term: 'Tellerval', def: 'Het aantal acties stijgt terwijl het resultaat dat ze moeten aandrijven niet beweegt.' },
      ],
    },
    // Expert. Voegt toe: wegen wat misgaat in de tijd en in de organisatie: het bord als schandpaal, doelen die zich opstapelen, het ritme na de consultant, eerlijk bewijs, vragen voor een klant koopt. Recall r0 t/m r4.
    {
      id: 'perf.goals.wiglast',
      gist: 'Bescherm de methode tegen verwijten, extra doelen en een vertrekkende consultant, en wees open over het dunne onafhankelijke bewijs.',
      title: 'Als het bord een schandpaal wordt',
      pre: [
        {
          q: 'Een directeur gaat teamscoreborden voorlezen en vraagt bij rood wiens schuld het is. Wat gebeurt er waarschijnlijk op den duur?',
          options: ['Teams stellen gedurfdere doelen om indruk te maken', 'Teams leren hoe ze het bord veilig laten lijken', 'Teams overleggen vaker dan de methode vraagt', 'Teams gaan harder werken en rood wordt langzaam groen'],
          answer: 'Teams leren hoe ze het bord veilig laten lijken',
          why: 'Makkelijkere doelen, ruimer tellen of laat bijwerken: allemaal manieren om rood te vermijden. Dan vertelt het bord niemand meer iets.',
        },
      ],
      parts: [
        {
          id: 'blame',
          title: 'Het bord als schandpaal',
          teach: [
            'Een scorebord moet een team laten zien of zijn gok werkt. Gebruik je het om te beschamen, dan kan het veilige doelen en mooie cijfers uitlokken. Dat is de waarschuwing van Campbell (1979; meer daarover staat in de les Meten om te leren of om te oordelen van de module Gedrag en prikkels): hoe meer een cijfer bepaalt wat mensen overkomt, hoe meer het wordt verbogen. Kluger en DeNisi vonden dat feedback minder goed werkt naarmate de aandacht meer naar de persoon gaat.',
            'Bij een gemiste toezegging begint het voorbeeld van de auteurs zelf met respect tonen, zegt dan hoe belangrijk iemands bijdrage voor het team is, en vraagt of die volgende week kan inhalen. Ons advies aan leiders: vraag wat in de weg zat voor je vraagt wie.',
          ],
          why: [
            'Mensen beschermen zichzelf. Kost rood hun iets, dan verliest de organisatie de vroege waarschuwing waarvoor het bord er is.',
            'Bij een gemiste toezegging leert het team wat eerlijkheid kost. Eerst respect houdt de volgende melding eerlijk.',
          ],
          simpler: [
            'Denk aan de weegschaal thuis. Geeft elke kilo erbij ruzie, dan stapt niemand er meer op, en weet niemand het.',
            'Denk aan een vriend die iets vergat mee te nemen. “We rekenden op je, kun je het morgen meenemen?” werkt beter dan een uitbrander.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'more',
          title: 'Nog een doel erbij',
          teach: [
            'Leiders blijven goede ideeën krijgen, en elk komt binnen als “ook belangrijk”. Zo ontstaat doelstapeling. De regel van de auteurs is hooguit twee WIG’s per team. Vraag de leider: welke van nu vervangt dit? Of parkeer het tot een WIG is gehaald.\n\nDringende zaken zoals een veiligheidsprobleem pak je meteen op in het dagelijkse werk. Dat hoeft geen WIG te worden.',
          ],
          why: [
            'Elk extra doel neemt uren van de andere. Zonder uitgesproken ruil kiest het team in stilte, vaak voor wat de baas het laatst noemde.',
          ],
          simpler: [
            'Denk aan een volle koffer. Er gaat iets nieuws in als er iets uit gaat, anders begeeft de rits het.',
          ],
          ask: ['r1'],
        },
        {
          id: 'after',
          title: 'Na de consultant',
          teach: [
            'Een ritme dat jij leidt, stopt als jij weggaat. De auteurs willen dat de eigen teamleider 4DX leidt, als blijvend proces en niet als eenmalig evenement.\n\nOns advies voor de overdracht is daarom: laat de leider vanaf week twee voorzitten, laat een teamlid het bord bijwerken, spreek af wie de leider coacht en prik een datum om te beslissen over doorgaan.',
          ],
          why: [
            'Mensen kijken waar hun eigen leider tijd aan geeft. Een sessie die alleen is als de consultant komt, lijkt vrijblijvend.',
          ],
          simpler: [
            'Denk aan een kind leren fietsen. Het zadel vasthouden helpt in het begin. De les is pas echt gelukt als je durft los te laten.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'proof',
          title: 'Eerlijk over bewijs',
          teach: [
            'FranklinCovey, dat 4DX verkoopt, noemt het een set bewezen praktijken die “successfully every time” werken (elke keer met succes), en publiceert resultaten van eigen klanten. Die tonen wat sommige klanten meldden, niet wat er zonder was gebeurd, of hoeveel pogingen mislukten.\n\nWij vonden geen onafhankelijk gecontroleerd onderzoek naar 4DX als geheel. Onderzoek steunt wel enkele gewoontes, zoals voortgang volgen en heldere doelen.',
          ],
          why: [
            'Een sceptische manager kan ernaar vragen. Een precies antwoord houdt je geloofwaardig en laat de klant de start als proef zien.',
          ],
          simpler: [
            'Denk aan een sportschool met voor-en-na-foto’s van leden. Het zijn echte mensen met echte resultaten, maar de mensen die afhaakten zie je niet hangen.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'buy',
          title: 'Voor een klant het koopt',
          teach: [
            'Vraag dit voor de training geboekt is. Welk ene resultaat komt niet uit het dagelijkse werk? Beheerst het team wat het aandrijft? Wat stopt of wacht om tijd vrij te maken? Hoe reageren leiders op rood? Wie houdt de sessie over een jaar gaande? Bij welke uitkomst stop je?',
          ],
          why: [
            'Deze vragen zijn goedkoop voor de start en lastig erna. Een klant die ze nog niet kan beantwoorden, is niet klaar voor uitrol.',
          ],
          simpler: [
            'Denk aan een hond nemen. Wie hem op een regenachtige dinsdag uitlaat, vraag je voor je naar het asiel gaat, niet erna.',
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een fabriek werkt een jaar met 4DX. Alle borden zijn groen, teams dragen vier of vijf WIG’s en sessies zijn er vooral als de vestigingsdirecteur meedoet. Ze vraagt je het op een tweede vestiging uit te rollen.',
            ask: 'Wat doe je voor je ja zegt?',
            reveal: 'Kijk eerst naar de achterlopende cijfers achter de groene borden. Vraag teams apart wat er gebeurt met iemand die rood meldt. Breng het terug naar een of twee WIG’s en laat leiders een aantal weken zelf hun sessies leiden. Zeg dat uitrollen nu deze gewoontes kopieert, en spreek af wat je moet zien voor de tweede vestiging begint.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Alle borden staan op groen, waarom halen we het jaardoel dan niet?”',
      recall: [
        {
          q: 'In een wekelijks teamoverleg zegt iedereen toe wat hij die week doet. Een teamlid meldt dat zijn toezegging niet gelukt is. Wat is de beste eerste reactie van de leider?',
          kind: 'best',
          options: ['“Wie had er nog meer voor moeten zorgen dat dit gebeurde?”', '“Er zat vast iets in de weg; wat maakt dat het deze week lukt?”', '“Geen probleem, toezeggingen zijn maar een richtlijn.”', '“Ik noteer het voor je volgende beoordelingsgesprek.”'],
          answer: '“Er zat vast iets in de weg; wat maakt dat het deze week lukt?”',
          close: '“Geen probleem, toezeggingen zijn maar een richtlijn.”',
          why: 'Zo blijft de toezegging serieus zonder dat eerlijkheid duur wordt. Wegwuiven holt de sessie uit.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team werkt aan twee topdoelen naast zijn gewone werk (WIG’s). Een directeur wil er een derde bij. Wat zeg je het beste?',
          kind: 'best',
          options: ['“Voeg hem toe en maak de weeksessie langer om hem in te passen.”', '“Welke van de twee moet wijken, of kan deze wachten?”', '“De methode verbiedt het, dus daar kan ik u niet mee helpen.”', '“Geef hem aan het halve team, dan heeft niemand er drie.”'],
          answer: '“Welke van de twee moet wijken, of kan deze wachten?”',
          close: '“De methode verbiedt het, dus daar kan ik u niet mee helpen.”',
          why: 'Zo krijgt de leider een echte keuze en blijft de focus. Een regel aanhalen stopt het gesprek zonder iets op te lossen.',
        },
        {
          q: 'Teamleider Nadia houdt elke week een kort teamoverleg over één verbeterdoel. Jij coacht haar en vertrekt in juni. Welk plan geeft dat overleg de beste kans om te blijven bestaan?',
          options: ['Jij zit voor tot juni en zij neemt het op je laatste dag over', 'Zij zit vanaf week twee voor, jij coacht, samen oordeel je in mei', 'Het bord wordt digitaal, zodat herinneringen de mensen vanzelf bereiken', 'De vestigingsdirecteur schuift na je vertrek bij de sessies aan'],
          answer: 'Zij zit vanaf week twee voor, jij coacht, samen oordeel je in mei',
          why: 'Het eigenaarschap verhuist terwijl er nog hulp is. Herinneringen en bezoekers vervangen de leider niet.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: '4DX is een methode om één verbeterdoel te halen. Een folder van de verkoper zegt: “Bewezen, kijk naar deze resultaten bij klanten.” Wat is het beste antwoord?',
          kind: 'best',
          options: ['“Dit zijn klantverhalen van de verkoper, geen gecontroleerde toets.”', '“Zulke resultaten zijn vast verzonnen, dus ik zou ze gewoon negeren.”', '“Met zoveel verhalen kunnen we op hetzelfde effect rekenen.”', '“Bewijs doet er niet toe zolang de teams het prettig vinden.”'],
          answer: '“Dit zijn klantverhalen van de verkoper, geen gecontroleerde toets.”',
          close: '“Zulke resultaten zijn vast verzonnen, dus ik zou ze gewoon negeren.”',
          why: 'De verhalen kunnen best kloppen. Ze tonen niet wat de methode veroorzaakte, of wat er gebeurde waar ze mislukte.',
        },
        {
          q: 'Een klant wil met 4DX aan de slag, een methode met een wekelijks overleg over één doel. Hij zegt dat de week van het team al vol zit. Welke vraag is het beste om eerst te stellen?',
          kind: 'best',
          options: ['“Hoeveel cijfers kunnen de teamborden straks tegelijk tonen?”', '“Welke klus verschuift of stopt om de sessie te laten passen?”', '“Zijn de managers al naar de training over de disciplines geweest?”', '“Wilt u dat uw teams op dezelfde dag beginnen?”'],
          answer: '“Welke klus verschuift of stopt om de sessie te laten passen?”',
          close: '“Wilt u dat uw teams op dezelfde dag beginnen?”',
          why: 'De uren komen ergens vandaan. Wijkt er niets, dan beslist de wervelwind.',
        },
      ],
      practice: [
        {
          q: 'Een teambord toont elke week groen of rood per doel. Wat wijst erop dat het bord wordt gebruikt om mensen de schuld te geven? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Doelen staan op wat zeker lukt', 'Een team meldt rood en zegt waarom', 'Teams leveren cijfers pas in als een slechte week voorbij is', 'Een team wijzigt de wekelijkse actie die het telt', 'Niemand vraagt hulp in de sessie'],
          answers: ['Doelen staan op wat zeker lukt', 'Teams leveren cijfers pas in als een slechte week voorbij is', 'Niemand vraagt hulp in de sessie'],
          why: 'Open rood en een gewijzigde gok tonen een team dat zijn bord durft te gebruiken. De andere drie zijn signalen, geen bewijs: ga ze na.',
        },
        {
          q: '4DX is een methode om één verbetering naast het gewone werk te halen. Een klant vraagt of bewezen is dat ze werkt. Wat hoort in een eerlijk antwoord? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De verhalen van de uitgever beslissen de zaak', 'Sommige gewoontes zijn onderzocht', 'De hele methode mist gecontroleerde toetsen', 'Zonder studie kan het niet werken', 'Een kleine proef bij de klant zegt meer dan een folder'],
          answers: ['Sommige gewoontes zijn onderzocht', 'De hele methode mist gecontroleerde toetsen', 'Een kleine proef bij de klant zegt meer dan een folder'],
          why: 'Een eigen proef geeft informatie zonder veel te bewijzen. Verhalen van de verkoper beslissen niets, en een ontbrekende studie bewijst geen mislukking.',
        },
        {
          q: 'Jij zit nu het wekelijkse teamoverleg over een verbeterdoel voor. Een teamleider neemt het van je over. Zet de stappen in een zinvolle volgorde.',
          kind: 'order',
          items: ['Jij zit voor en de teamleider kijkt mee', 'De teamleider zit voor en jij geeft feedback', 'De teamleider zit voor zonder dat jij erbij bent', 'Samen kijken hoe het ging en beslissen over doorgaan'],
          why: 'Voordoen, coachen, loslaten en dan oordelen.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder zegt de operationeel directeur: “Vanaf maandag wil ik alle teamscoreborden in mijn weekoverleg, gerangschikt van best naar slechtst. Dat schudt ze wakker.”',
        ask: 'Hoe reageer je?',
        model: 'Ik zou zeggen dat ik snap dat u zicht op de voortgang wilt. Een ranglijst vergelijkt teams met verschillende doelen en beginstanden, en teams onderaan kunnen zich gaan beschermen met veiligere doelen of laat bijwerken. Ik stel voor dat elke leider brengt wat bewoog, wat vastzit en wat hij van u nodig heeft. U ziet de borden nog steeds en hoort problemen vroeg.',
        rubric: [
          'Erkent dat de directeur voortgang wil zien',
          'Legt het waarschijnlijke effect van een ranglijst uit zonder te overdrijven',
          'Biedt een alternatief dat de directeur informatie en een rol geeft',
        ],
        pushback: {
          lines: [
            'Een beetje druk heeft nog nooit iemand kwaad gedaan.',
            'Als ze niets te verbergen hebben, is een ranglijst geen probleem.',
          ],
          model: 'Wat druk kan helpen, en een helder doel geeft die al. Het gaat erom waar ze op gericht is: op het werk of op gezichtsverlies. Eerlijke teams met zware doelen zouden er het slechtst uitzien. Zullen we de andere vorm zes weken proberen en kijken of u meer problemen hoort?',
          rubric: [
            'Geeft toe wat klopt aan het bezwaar',
            'Noemt waarom een ranglijst de verkeerde teams kan straffen',
            'Stelt een proef voor met iets om op te letten',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat er in een jaar met 4DX mis kan gaan en hoe je dat voorkomt.',
      terms: [
        { term: 'Doelstapeling', def: 'Er komen steeds doelen bij zonder dat er een afgaat.' },
        { term: 'Gecontroleerd onderzoek', def: 'Onderzoek dat groepen met en zonder iets vergelijkt, om te zien wat het veroorzaakte.' },
        { term: 'Overdracht', def: 'Het leiden van een routine overgeven van de consultant aan de mensen van de klant.' },
      ],
    },
  ],
};
