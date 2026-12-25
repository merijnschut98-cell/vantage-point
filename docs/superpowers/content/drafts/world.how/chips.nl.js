// world.how (NL), onderwerp chips: Chips, internet en AI. Vier niveaus als microlessen. Concept; feiten met bron in README-chips.md.
export default {
  lessons: [
    {
      id: 'world.how.web',
      gist: 'Een website openen is een vraag van je telefoon aan een computer ver weg, die de pagina in kleine pakketjes terugstuurt.',
      title: 'Wat er gebeurt als je een site opent',
      pre: [
        {
          q: 'Je zoekt op je telefoon de website van een restaurant op en opent haar. Waar komt die pagina vandaan?',
          hint: 'Bedenk wie de menukaart op de site aanpast als er een gerecht bij komt.',
          options: ['Uit je telefoon, waar de browser haar al bewaarde', 'Van een computer ergens anders, een server', 'Uit de zendmast die het dichtst bij je staat', 'Van de dienst die bij een webnaam het adres opzoekt'],
          answer: 'Van een computer ergens anders, een server',
          why: 'De site staat op een server: een computer die klaarstaat om pagina’s te versturen. Je telefoon vraagt de pagina op. De zendmast geeft het alleen door, en de adresdienst weet waar de server is, niet wat erop staat.',
        },
      ],
      parts: [
        {
          id: 'route',
          title: 'Van je telefoon naar een server',
          teach: [
            'Je tikt op een link. Je telefoon stuurt een verzoek door de lucht naar een wifikastje of een zendmast. Daarna gaat het meestal door kabels, via je internetaanbieder, naar een server: een computer die dag en nacht klaarstaat om pagina’s te versturen.\n\nDe server stuurt de pagina terug, en jij ziet haar verschijnen.',
          ],
          why: ['Draadloos is meestal alleen het eerste stukje. Een probleem kan dus vlak bij jou zitten, onderweg of bij de server.'],
          simpler: ['Denk aan pizza bestellen. Jij belt, de zaak maakt hem klaar, een bezorger brengt hem. Gaat het mis, dan kan dat bij jou, onderweg of in de keuken zijn.'],
          ask: ['r0', 'r4'],
          model: { id: 'world.how.web.route', after: 0 },
        },
        {
          id: 'address',
          title: 'Van naam naar nummer',
          teach: [
            'Jij typt een naam, zoals voorbeeld.nl. Apparaten sturen hun berichten naar een nummer: het IP-adres. Daarom vraagt je telefoon eerst aan een DNS-server welk nummer bij die naam hoort. DNS werkt als een telefoonboek voor het internet.\n\nDaarna gaat het verzoek naar dat nummer. Meer over netwerken staat bij Engineering, in IT-basis.',
          ],
          why: ['Mensen onthouden namen makkelijker dan rijen cijfers, en apparaten sturen op nummer. Het adresboek verbindt die twee.'],
          simpler: ['In je contacten tik je op “Mam”, niet op tien cijfers. Je telefoon zoekt het nummer erbij en belt dat.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'packets',
          title: 'In pakketjes',
          teach: [
            'De server stuurt de pagina niet als één groot blok, maar in veel kleine pakketjes. Op elk pakketje staat waar het heen moet en het hoeveelste het is. Je browser, de app waarmee je sites bekijkt, legt ze in volgorde en toont de pagina.\n\nRaakt een pakketje kwijt, dan wordt het opnieuw gestuurd.',
          ],
          why: ['Kleine stukken kun je los versturen. Gaat er één mis, dan hoeft alleen dat stuk opnieuw en niet de hele pagina.'],
          simpler: ['Een kast komt in twaalf dozen. Ontbreekt doos 7, dan bestel je doos 7 na. Je stuurt niet de hele kast terug, hoe verleidelijk dat op zondagmiddag ook is.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'slow',
          title: 'Waarom het hapert',
          teach: [
            'Een trage pagina in de trein komt vaak door het draadloze stuk. Onderweg moet je telefoon steeds overstappen naar een volgende zendmast. De metalen wanden en gecoate ramen van de trein houden het signaal deels tegen. En je deelt een mast met anderen.\n\nDoet één site het niet en de rest wel? Dan ligt het eerder bij die site.',
          ],
          why: ['Elke schakel kan de rem zijn. Kijk wat er nog wel werkt, en je weet welke schakels je kunt overslaan.'],
          simpler: ['Bij een file op de snelweg kijk je ook waar het vaststaat: overal, of alleen bij jouw afrit.'],
          example: {
            kind: 'worked',
            text: 'Op kantoor laadt de urenapp bij niemand, maar nieuwssites wel.\n\nStap 1: het netwerk werkt, want andere sites komen binnen.\nStap 2: iedereen heeft er last van, dus het ligt niet aan één telefoon.\nStap 3: je meldt bij IT dat de urenapp niet reageert, en sinds wanneer.',
          },
          ask: ['r3', 'r5', 'c2'],
        },
      ],
      said: 'Wat je hoort: “Het internet ligt eruit.”',
      recall: [
        {
          q: 'Je zit thuis op de bank en opent een webwinkel op je telefoon, via wifi. Je huisgenoot zegt: “Dat gaat dus helemaal zonder kabels.” Wat klopt?',
          hint: 'Volg je verzoek. Waar is het nadat het je woonkamer uit is?',
          options: ['Ja, het signaal gaat door de lucht tot aan de winkel', 'Ja, want wifi verbindt je telefoon rechtstreeks met de winkel', 'Nee, door de lucht gaat het tot je wifikastje, daarna vooral door kabels', 'Nee, je telefoon had de winkel al opgeslagen en haalt niets op'],
          answer: 'Nee, door de lucht gaat het tot je wifikastje, daarna vooral door kabels',
          why: 'Wifi overbrugt het stukje in je huis. Daarna loopt het verzoek via je internetaanbieder naar de server van de winkel, meestal door kabels. Wifi is dus geen lijn naar de winkel zelf.',
        },
        {
          q: 'Een collega typt de naam van een website en krijgt de melding “adres niet gevonden”. Andere sites doen het wel. Welke stap lukt hier vermoedelijk niet?',
          hint: 'Wat moet je telefoon weten voordat hij iets naar de site kan sturen?',
          options: ['Bij de naam het nummer van de server opzoeken', 'De pagina in kleine pakketjes verdelen', 'Verbinding maken met het wifikastje', 'De pakketjes als pagina op het scherm zetten'],
          answer: 'Bij de naam het nummer van de server opzoeken',
          why: 'Zonder nummer weet de laptop niet waar het verzoek heen moet. Het wifi werkt, want andere sites komen binnen. Controleer eerst of de naam goed getypt is.',
        },
        {
          q: 'Je haalt een handleiding binnen op je telefoon. Halverwege valt je bereik even weg. Daarna loopt het door en het bestand is compleet. Hoe kan dat?',
          hint: 'Denk aan de vorm waarin een bestand onderweg is.',
          options: ['De server stuurt het als één stuk, dat even blijft hangen', 'Het komt in stukjes, en wat ontbreekt wordt opnieuw gestuurd', 'Je telefoon raadt de ontbrekende regels uit de rest van de tekst', 'De zendmast bewaart het hele bestand tot je weer bereik hebt'],
          answer: 'Het komt in stukjes, en wat ontbreekt wordt opnieuw gestuurd',
          why: 'Een bestand reist in pakketjes met een volgnummer. Zo is te zien wat er mist, en alleen dat wordt nog eens gestuurd. De mast geeft door en raadt niets.',
        },
        {
          q: 'In een rijdende trein laadt een nieuwsfoto heel traag. Om je heen kijken veel reizigers video op hun telefoon. Welke oorzaken kunnen meespelen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Volg het signaal van buiten de trein tot in je hand, en kijk wie het met je deelt.',
          options: ['Je telefoon wisselt onderweg van zendmast', 'De wanden en ramen verzwakken het signaal', 'Veel mensen gebruiken dezelfde mast', 'De server van de nieuwssite remt af omdat jij beweegt', 'De foto moet bij elke nieuwe mast weer helemaal opnieuw beginnen'],
          answers: ['Je telefoon wisselt onderweg van zendmast', 'De wanden en ramen verzwakken het signaal', 'Veel mensen gebruiken dezelfde mast'],
          why: 'Het probleem zit in het draadloze stuk: overstappen, een trein die het signaal tegenhoudt en een volle mast. De server weet niet hoe hard jij rijdt, en door de pakketjes hoeft de foto niet van voren af aan.',
        },
        {
          q: 'Je collega kan op kantoor geen enkele website openen. Jij zit ernaast, op hetzelfde wifinetwerk, en bij jou werkt alles. Waar zoek je eerst?',
          hint: 'Wat delen jullie, en wat heeft zij voor zichzelf?',
          options: ['Bij de servers van de sites die ze probeert', 'Bij de internetaanbieder van het kantoor', 'Bij haar eigen apparaat en zijn wifiverbinding', 'Bij de zendmast die naast het kantoor staat'],
          answer: 'Bij haar eigen apparaat en zijn wifiverbinding',
          why: 'Aanbieder en netwerk werken, want jij komt overal. Dat veel verschillende servers tegelijk stuk zijn, is onwaarschijnlijk. Wat overblijft, is haar apparaat: staat wifi aan en is het met het goede netwerk verbonden?',
        },
        {
          q: 'Om tien uur begint de kaartverkoop voor een festival. De verkoopsite reageert dan bij bijna niemand meer, terwijl andere sites gewoon laden. Wat is de waarschijnlijkste oorzaak?',
          hint: 'Wat gebeurt er om tien uur op één plek tegelijk?',
          options: ['De server van de verkoop krijgt te veel verzoeken', 'De zendmasten in het hele land raken op dat moment vol', 'De telefoons van de kopers hebben te weinig geheugen', 'De dienst voor webadressen is de naam van de site kwijt'],
          answer: 'De server van de verkoop krijgt te veel verzoeken',
          why: 'Duizenden mensen vragen op hetzelfde moment iets aan dezelfde computer. Andere sites werken, dus netwerk en masten zijn niet het probleem. Opnieuw blijven laden maakt de rij nog langer.',
        },
      ],
      practice: [
        {
          q: 'Je typt een webadres in en de pagina verschijnt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          hint: 'Vraag bij elke stap: wat moet je telefoon al hebben voordat dit kan?',
          items: ['Je telefoon vraagt welk nummer bij de naam hoort', 'Hij stuurt een verzoek naar de server met dat nummer', 'De server stuurt de pagina in pakketjes terug', 'Je browser zet de pakketjes samen tot een pagina'],
          why: 'Eerst het adres, dan de vraag, dan het antwoord, dan het samenstellen. Dit gebeurt meestal in minder tijd dan het kost om het te lezen.',
        },
        {
          q: 'Je opent een website op je telefoon. Wat doet welk onderdeel daarbij?',
          kind: 'match',
          hint: 'Denk aan wie ontvangt, wie opzoekt, wie bewaart en wie laat zien.',
          pairs: [['Zendmast of wifikastje', 'Vangt het draadloze signaal van je telefoon op'], ['DNS-server', 'Zoekt het nummer bij de naam op'], ['Webserver', 'Bewaart de site en verstuurt de pagina’s'], ['Browser', 'Toont de pagina op je scherm']],
          why: 'Vier schakels met elk hun eigen werk. Valt er één uit, dan merk jij vaak alleen dat de pagina niet komt.',
        },
        {
          q: 'Je moeder belt: de website van de gemeente laadt niet op haar tablet. Welke vraag helpt het meest om te weten waar het probleem zit?',
          hint: 'Welk antwoord sluit in één keer een groot deel van de weg uit?',
          options: ['Welke tablet heb je precies?', 'Doen andere websites het nu wel?', 'Heb je het adres met of zonder www getypt?', 'Hoe lang heb je dit abonnement al?'],
          answer: 'Doen andere websites het nu wel?',
          why: 'Werken andere sites, dan zijn tablet, wifi en aanbieder in orde en ligt het waarschijnlijk bij de gemeentesite. Werkt niets, dan zoek je thuis. Het type tablet zegt daar weinig over.',
        },
      ],
      situation: {
        scene: 'In een overleg zegt een teamleider: “Het systeem is traag, dus het internet ligt eruit.”',
        ask: 'Wat vraag je om te ontdekken waar het probleem zit?',
        model: 'Doen andere sites en programma’s het wel? Heeft iedereen er last van of één persoon? En is het op wifi, op het mobiele netwerk of allebei? Dan weten we of het bij het apparaat, het netwerk of de server zit, en wie we moeten bellen.',
        rubric: ['Vraagt wat er nog wel werkt', 'Vraagt wie er last van heeft', 'Trekt niet meteen een conclusie'],
      },
      sayIt: 'Ligt het aan mijn verbinding, aan de weg ernaartoe of aan de server?',
      terms: [
        { term: 'Server', def: 'Computer die klaarstaat om andere apparaten iets te sturen, zoals een webpagina.' },
        { term: 'IP-adres', def: 'Het nummer waarmee een apparaat op een netwerk te vinden is.' },
        { term: 'DNS', def: 'Dienst die bij een webnaam het bijbehorende IP-adres opzoekt.' },
      ],
    },
  ],
};
