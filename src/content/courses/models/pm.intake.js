// Model cards of pm.intake: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 and 29 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });
const OWN = L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing');

export default {
  'pm.intake.stakeholders.map': {
    shape: 'quad',
    name: L('Stakeholdermap', 'Stakeholder map'),
    // His paper is in the proceedings of 1981; "1991" in many texts goes back to a citation of that same conference.
    source: 'https://aisel.aisnet.org/icis1981/',
    by: L('Meestal toegeschreven aan Aubrey Mendelow, 1981 (vaak staat er 1991)', 'Usually credited to Aubrey Mendelow, 1981 (many texts say 1991)'),
    alt: L('Vier vakken: invloed omhoog, belang naar rechts. Rechtsboven, veel invloed en veel belang: wekelijks betrekken.', 'Four boxes: influence upwards, interest to the right. Top right, high influence and high interest: involve weekly.'),
    draw: {
      y: L('Invloed', 'Influence'), x: L('Belang', 'Interest'), on: 1,
      cells: [L('Tevreden houden', 'Keep satisfied'), L('Wekelijks betrekken', 'Involve weekly'), L('In de gaten houden', 'Keep an eye on them'), L('Goed informeren', 'Keep informed')],
    },
    parts: [
      [L('Invloed en belang', 'Influence and interest'), L('Kan iemand het project stoppen? Verandert zijn of haar werk?', 'Can someone stop the project? Does their work change?')],
      [L('Wekelijks betrekken', 'Involve weekly'), L('Veel van allebei. Verras ze nooit.', 'High on both. Never surprise them.')],
      [L('Tevreden houden', 'Keep satisfied'), L('Korte updates in hun taal.', 'Short updates in their terms.')],
      [L('Goed informeren', 'Keep informed'), L('Zij kennen de details.', 'They know the details.')],
      [L('In de gaten houden', 'Keep an eye on them'), L('Weinig van allebei.', 'Low on both.')],
    ],
    work: L('Bij een netbeheerder beslissen de teamleiders welke ploeg waarheen gaat. Niemand had ze uitgenodigd. Op je map staan ze rechtsboven.', 'At a grid operator the team leads decide which crew goes where. Nobody had invited them. On your map they are top right.'),
  },

  'pm.intake.sipoc.whatis': {
    shape: 'columns',
    name: L('SIPOC', 'SIPOC'),
    by: L('Uit de kwaliteitswereld, al in de jaren tachtig', 'From the quality world, already in the 1980s'),
    source: 'https://en.wikipedia.org/wiki/SIPOC',
    alt: L('Vel met vijf kolommen: Suppliers, Inputs, Process, Outputs, Customers. Het proces staat in het midden; daar begin je, en dan werk je naar buiten.', 'Sheet with five columns: Suppliers, Inputs, Process, Outputs, Customers. The process is in the middle; you start there and work outwards.'),
    draw: {
      columns: [L('Suppliers', 'Suppliers'), L('Inputs', 'Inputs'), L('Process', 'Process'), L('Outputs', 'Outputs'), L('Customers', 'Customers')],
      steps: 5,
      note: L('begin in het midden', 'start in the middle'),
    },
    parts: [
      [L('Suppliers', 'Suppliers'), L('Wie levert, ook intern.', 'Who supplies, also internally.')],
      [L('Inputs', 'Inputs'), L('Wat zij aan het proces leveren.', 'What they supply to the process.')],
      [L('Process', 'Process'), L('Vier tot zeven hoofdstappen. De eerste en de laatste zijn je projectgrens.', 'Four to seven main steps. The first and the last are your project boundary.')],
      [L('Outputs', 'Outputs'), L('Wat eruit komt.', 'What comes out.')],
      [L('Customers', 'Customers'), L('Wie het krijgt, ook intern.', 'Who receives it, also internally.')],
    ],
    work: L('Voor de één begint “het aansluitproces” bij de aanvraag, voor de ander bij het dossier. Spreek eerst de eerste en de laatste stap af.', 'For one person “the connection process” starts at the request, for another at the file. First agree on the first and the last step.'),
  },

  'pm.intake.ask.layers': {
    shape: 'dig',
    own: true, by: OWN,
    name: L('Drie lagen onder een vraag', 'Three layers under a request'),
    alt: L('Bovenop wat de klant vraagt en ziet; dieper het probleem eronder; onderaan het doel.', 'On top what the client asks and sees; deeper, the problem underneath; at the bottom the goal.'),
    draw: { ask: L('wat ze vragen', 'what they ask'), symptom: L('symptoom', 'symptom'), problem: L('probleem', 'problem'), goal: L('doel', 'goal') },
    parts: [
      [L('Wat ze vragen', 'What they ask'), L('Vaak een oplossing die al gekozen is.', 'Often a solution they have already chosen.')],
      [L('Symptoom', 'Symptom'), L('Wat ze merken aan de buitenkant.', 'What they notice on the outside.')],
      [L('Probleem', 'Problem'), L('De oorzaak eronder, waar een project iets aan kan doen.', 'The cause underneath, which a project can act on.')],
      [L('Doel', 'Goal'), L('Wat meetbaar anders moet zijn.', 'What should be measurably different.')],
    ],
    work: L('“Kunnen jullie een app voor storingsmeldingen bouwen?” Symptoom: meldingen raken kwijt. Zoek eerst waar en waarom, dan pas het doel.', '“Can you build an app for fault reports?” Symptom: reports get lost. First find where and why, only then the goal.'),
  },

  'pm.intake.firsttalk.shape': {
    shape: 'hour',
    own: true, by: OWN,
    name: L('Een uur in vier stappen', 'One hour in four steps'),
    alt: L('Balk van een uur: openen 5 minuten, verkennen 35, checken 10, afsluiten 10.', 'A bar of one hour: opening 5 minutes, exploring 35, checking 10, closing 10.'),
    draw: { steps: [{ name: L('Openen', 'Opening'), minutes: 5 }, { name: L('Verkennen', 'Exploring'), minutes: 35 }, { name: L('Checken', 'Checking'), minutes: 10 }, { name: L('Afsluiten', 'Closing'), minutes: 10 }] },
    parts: [
      [L('Openen', 'Opening'), L('Waarom je er zit en waarmee je weg wilt.', 'Why you are there and what you want to leave with.')],
      [L('Verkennen', 'Exploring'), L('Hun verhaal, het probleem, de mensen.', 'Their story, the problem, the people.')],
      [L('Checken', 'Checking'), L('Samenvatten en vragen wat er mist.', 'Sum up and ask what is missing.')],
      [L('Afsluiten', 'Closing'), L('De volgende stap met een datum.', 'The next step with a date.')],
    ],
    work: L('Zet de vier blokken als tijden in je notitie, bijvoorbeeld vanaf 10.00 uur. Zit je om 10.45 nog te verkennen, dan is het tijd om samen te vatten.', 'Write the four blocks as clock times in your notes, say from 10.00. Still exploring at 10.45? Time to sum up.'),
  },

  'pm.intake.firsttalk.morepies': {
    shape: 'pies',
    own: true, by: L('Een geheugensteun uit gesprekstraining; cursussen vullen de letters verschillend in. Eigen tekening.', 'A memory aid from conversation training; courses fill the letters differently. Own drawing.'),
    name: L('MORE PIES', 'MORE PIES'),
    alt: L('Taart in acht punten met de letters M, O, R, E, P, I, E en S, en daaronder het woord bij elke letter.', 'A pie in eight slices with the letters M, O, R, E, P, I, E and S, and below them the word for each letter.'),
    draw: { slices: [{ letter: 'M', word: L('Mood', 'Mood') }, { letter: 'O', word: L('Open vragen', 'Open questions') }, { letter: 'R', word: L('Reflecteren', 'Reflecting') }, { letter: 'E', word: L('Empathie', 'Empathy') }, { letter: 'P', word: L('Parafraseren', 'Paraphrasing') }, { letter: 'I', word: L('Inquiry', 'Inquiry') }, { letter: 'E', word: L('Experience', 'Experience') }, { letter: 'S', word: L('Silence', 'Silence') }] },
    parts: [
      [L('Mood, Open vragen', 'Mood, Open questions'), L('Lees de sfeer en vraag ruim.', 'Read the mood and ask widely.')],
      [L('Reflecteren, Empathie', 'Reflecting, Empathy'), L('Benoem het gevoel en laat merken dat je het snapt.', 'Name the feeling and show that you get it.')],
      [L('Parafraseren, Inquiry', 'Paraphrasing, Inquiry'), L('Geef de kern terug en vraag door op één ding.', 'Give the core back and dig into one thing.')],
      [L('Experience, Silence', 'Experience, Silence'), L('Deel zelf kort iets en durf daarna stil te zijn.', 'Share something of your own briefly, and dare to be quiet.')],
    ],
    work: L('Kies vóór een gesprek twee letters om op te letten, bijvoorbeeld de S en de P. Acht tegelijk lukt niemand.', 'Before a talk, pick two letters to watch, say the S and the P. Nobody manages eight at once.'),
  },

  'pm.intake.firsttalk.leave': {
    shape: 'sheetfive',
    own: true, by: OWN,
    name: L('De intakesamenvatting', 'The intake summary'),
    alt: L('Eén vel met vijf regels: probleem, namen, data, succes en volgende stap, en onderaan de open vraag.', 'One sheet with five lines: problem, names, data, success and next step, and below them the open question.'),
    draw: { head: L('Intakesamenvatting', 'Intake summary'), rows: [L('het probleem in hun woorden', 'the problem in their words'), L('drie namen', 'three names'), L('welke data', 'which data'), L('wat succes is', 'what success is'), L('datum', 'a date')], open: L('open vraag', 'open question') },
    parts: [
      [L('Het probleem', 'The problem'), L('In hun woorden, op één A4, binnen 24 uur.', 'In their words, on one page, within 24 hours.')],
      [L('Drie namen en welke data', 'Three names and which data'), L('Met wie je gaat praten en wat je mag zien.', 'Who you will talk to and what you may see.')],
      [L('Succes en een datum', 'Success and a date'), L('Wat succes is voor de sponsor, en een datum voor de volgende stap.', 'What success is for the sponsor, and a date for the next step.')],
      [L('Open vraag', 'Open question'), L('Wat je nog niet weet, schrijf je als vraag op, niet als aanname.', 'What you don’t know yet, write down as a question, not an assumption.')],
    ],
    work: L('Gesprek op dinsdag? Dan ligt woensdag de intakesamenvatting bij de sponsor, met “volgende stap: maandag”.', 'Talked on Tuesday? Then the intake summary is with the sponsor on Wednesday, with “next step: Monday”.'),
  },

  'pm.intake.problemstatement.strict': {
    shape: 'gap',
    own: true, by: OWN,
    name: L('Het gat in een probleemstelling', 'The gap in a problem statement'),
    alt: L('Twee balken: de norm en hoe het nu is. Het verschil is hoeveel. Wat, waar en wanneer staan erboven; oorzaak, oplossing en schuldige blijven weg.', 'Two bars: the norm and how it is now. The difference is how much. What, where and when are above; cause, solution and culprit stay out.'),
    draw: { norm: 2, now: 5, howmuch: L('hoeveel', 'how much'), normName: L('norm', 'norm'), nowName: L('nu', 'now'), tags: [L('wat', 'what'), L('waar', 'where'), L('wanneer', 'when')], leftout: L('oorzaak of oplossing', 'cause or solution') },
    parts: [
      [L('Wat, waar, wanneer', 'What, where, when'), L('Zo weet iedereen over welk geval je praat.', 'So everyone knows which case you mean.')],
      [L('Hoeveel', 'How much'), L('Het verschil tussen de norm en nu.', 'The difference between the norm and now.')],
      [L('Weg ermee', 'Leave out'), L('Geen oorzaak of oplossing in de zin, en geen schuldige.', 'No cause or solution in the sentence, and nobody to blame.')],
    ],
    work: L('“Aan de inpaktafel zijn sinds mei bij 5 van de 100 dozen de labels fout; de norm is 2.” Waarom dat zo is, komt later.', '“At the packing table, 5 in 100 boxes have had wrong labels since May; the norm is 2.” Why that is comes later.'),
  },

  'pm.intake.problemstatement.isisnot': {
    shape: 'contrast',
    name: L('Is / is niet', 'Is / is not'),
    by: L('Naar Charles Kepner en Benjamin Tregoe, The Rational Manager, 1965. Eigen tekening.', 'After Charles Kepner and Benjamin Tregoe, The Rational Manager, 1965. Own drawing.'),
    source: 'https://umbrex.com/resources/frameworks/problem-solving-frameworks/kepner-tregoe-problem-analysis/',
    alt: L('Tabel met kolommen is, is niet en verschil. Bij waar: klanten in het zuiden, niet in het noorden, andere vervoerder.', 'Table with columns is, is not and difference. At where: customers in the south, not in the north, other haulier.'),
    draw: {
      columns: [L('is', 'is'), L('is niet', 'is not'), L('verschil', 'difference')],
      rows: [
        { label: L('wat', 'what') },
        { label: L('waar', 'where'), cells: [L('het zuiden', 'the south'), L('het noorden', 'the north'), L('andere vervoerder', 'other haulier')] },
        { label: L('wanneer', 'when') },
        { label: L('hoeveel', 'how much') },
      ],
    },
    parts: [
      [L('Is', 'Is'), L('Waar en wanneer het probleem wel optreedt.', 'Where and when the problem does occur.')],
      [L('Is niet', 'Is not'), L('Waar het niet optreedt, terwijl dat wel had gekund.', 'Where it does not occur, although it could have.')],
      [L('Verschil', 'Difference'), L('Wat alleen aan de “is”-kant zo is. Een aanwijzing, nog geen oorzaak.', 'What is true only on the “is” side. A clue, not yet a cause.')],
    ],
    work: L('Gedeukte dozen komen aan bij klanten in het zuiden, niet in het noorden. Het zuiden heeft sinds augustus een andere vervoerder. Kijk daar eerst; bewezen is nog niets.', 'Dented boxes reach customers in the south, not in the north. The south has had another haulier since August. Look there first; nothing is proven yet.'),
  },

  'pm.intake.issuetree.tree': {
    shape: 'blocks',
    by: L('MECE: Barbara Minto (McKinsey), eind jaren zestig. Eigen tekening.', 'MECE: Barbara Minto (McKinsey), late 1960s. Own drawing.'),
    source: 'https://en.wikipedia.org/wiki/MECE_principle',
    name: L('Een vragenboom', 'An issue tree'),
    alt: L('Een hoofdvraag splitst in drie takken zonder overlap; samen dekken ze alles.', 'One main question splits into three branches without overlap; together they cover everything.'),
    draw: { note: L('hoofdvraag', 'main question'), top: L('Waarom te laat?', 'Why late?'), points: [L('order', 'order'), L('maken', 'making'), L('transport', 'transport')], under: [L('te laat vrijgegeven', 'released late'), L('te lang onderweg', 'too long in process'), L('te laat opgehaald', 'collected late')] },
    parts: [
      [L('Hoofdvraag', 'Main question'), L('De vraag die je wilt beantwoorden: waarom te laat?', 'The question you want answered: why late?')],
      [L('Takken', 'Branches'), L('Elk een stuk van de vraag: order, maken, transport.', 'Each a part of the question: order, making, transport.')],
      [L('MECE', 'MECE'), L('Geen overlap, en samen alles.', 'No overlap, and together everything.')],
    ],
    work: L('Leveringen te laat? Een order is te laat vrijgegeven, te lang onderweg in de productie of te laat opgehaald. Elk geval past in precies één tak.', 'Late deliveries? An order was released late, too long in process, or collected late. Each case fits exactly one branch.'),
  },

  'pm.intake.issuetree.request': {
    shape: 'verdictline',
    own: true, by: OWN,
    name: L('Een datavraag met een streep', 'A data request with a line'),
    alt: L('Drie velden: welke data, van wie, welke periode. Daaronder een balk met een grens: eronder valt de tak weg, erboven blijft hij.', 'Three fields: which data, from whom, which period. Below, a bar with a limit: under it the branch is dropped, over it the branch stays.'),
    draw: { fields: [L('welke data', 'which data'), L('van wie', 'from whom'), L('welke periode', 'which period')], limit: 30, under: L('tak weg', 'drop the branch'), over: L('tak houden', 'keep the branch'), limitName: L('vooraf de grens', 'set the line first') },
    parts: [
      [L('Welke data', 'Which data'), L('Een lijst of export die echt bestaat.', 'A list or export that really exists.')],
      [L('Van wie', 'From whom'), L('Een naam, met een datum erbij.', 'A name, with a date.')],
      [L('Welke periode', 'Which period'), L('Bijvoorbeeld acht weken, zodat één rare week niet alles bepaalt.', 'For example eight weeks, so one odd week does not decide everything.')],
      [L('De grens', 'The line'), L('Vooraf de grens: bij welke uitkomst geldt tak weg of tak houden.', 'Set the line first: which result means drop the branch or keep the branch.')],
    ],
    work: L('Vermoeden: klachten komen door verkeerde adressen. Vraag de klantenservice om de klachtenlijst van twee maanden. Minder dan 30% adresfouten? Dan tak weg.', 'Hunch: complaints come from wrong addresses. Ask customer service for two months of complaints. Under 30% address errors? Drop the branch.'),
  },

  'pm.intake.stakeholders.roles': {
    shape: 'roadroles',
    own: true, by: OWN,
    name: L('Vier rollen rond een project', 'Four roles around a project'),
    alt: L('Weg naar het resultaat met een slagboom: de sponsor wijst de weg, de proceseigenaar en de gebruikers lopen mee, de blokkeerder houdt de slagboom.', 'A road to the result with a barrier: the sponsor sends it off, the process owner and users are on it, the blocker holds the barrier.'),
    draw: { sponsor: L('Sponsor', 'Sponsor'), block: L('Blokkeerder', 'Blocker'), result: L('resultaat', 'result'), owner: L('Proceseigenaar', 'Process owner'), users: L('Gebruikers', 'Users') },
    parts: [
      [L('Sponsor', 'Sponsor'), L('Eigenaar van budget en resultaat; beslist.', 'Owns budget and result; decides.')],
      [L('Proceseigenaar', 'Process owner'), L('Runt het proces en leeft met de verandering.', 'Runs the process and lives with the change.')],
      [L('Gebruikers', 'Users'), L('Hun werk verandert.', 'Their work changes.')],
      [L('Blokkeerder', 'Blocker'), L('Wiens belang, macht of tijd geraakt wordt.', 'Someone whose interest, power or time is affected.')],
    ],
    work: L('Nieuwe scanners in het magazijn: de directeur betaalt, de magazijnchef runt het, de pickers gebruiken ze, en IT moet de koppeling willen maken.', 'New warehouse scanners: the director pays, the warehouse manager runs it, pickers use them, and IT has to be willing to link them.'),
  },

  'pm.intake.start.twotracks': {
    shape: 'tracks',
    own: true, by: OWN,
    name: L('Twee sporen tegelijk', 'Two tracks at once'),
    alt: L('Boven elke week een zichtbare snelle verbetering, in de eerste vier weken; eronder groeit het fundament langzaam door.', 'Above, a visible quick win in each of the first four weeks; below, the groundwork keeps building slowly.'),
    draw: { weeks: 6, wins: L('quick wins', 'quick wins'), base: L('fundament', 'groundwork'), parts: [L('dataplan', 'data plan'), L('rollen', 'roles'), L('overleg', 'meetings')], week: L('week', 'week') },
    parts: [
      [L('Quick wins', 'Quick wins'), L('Klein en zichtbaar, uit de mensen zelf, in de eerste vier weken.', 'Small and visible, from the people themselves, in the first four weeks.')],
      [L('Fundament', 'Groundwork'), L('Dataplan, rollen en vast overleg.', 'Data plan, roles and regular meetings.')],
      [L('Allebei', 'Both'), L('Elke week iets te zien, en straks iets om te meten.', 'Something to see each week, and later something to measure.')],
    ],
    work: L('In week 1 hangt de ontbrekende weegschaal op haar plek. Diezelfde week spreek je af wie elke dag het aantal dozen noteert.', 'In week 1 the missing scale is put in its place. The same week you agree who writes down the box count each day.'),
  },

  'pm.intake.contracting.wants': {
    shape: 'exchangeoffers',
    by: L('Wensen en aanbod: Peter Block, Flawless Consulting. Eigen tekening.', 'Wants and offers: Peter Block, Flawless Consulting. Own drawing.'),
    source: 'https://designedlearning.com/tag/flawless-consulting-2/',
    name: L('Wensen en aanbod', 'Wants and offers'),
    alt: L('Jij en de sponsor: ieder zegt wat hij nodig heeft van de ander en wat hij biedt; samen is dat de afspraak.', 'You and the sponsor: each says what they need from the other and what they offer; together that is the agreement.'),
    draw: { you: L('jij', 'you'), them: L('sponsor', 'sponsor'), yourWants: L('wat jij nodig hebt', 'what you need'), yourOffer: L('wat jij biedt', 'what you offer'), theirWants: L('wat de sponsor wil', 'what the sponsor wants'), theirOffer: L('wat de sponsor biedt', 'what the sponsor offers'), deal: L('de afspraak', 'the agreement') },
    parts: [
      [L('Jij', 'You'), L('Zeg wat jij nodig hebt en wat jij biedt, concreet in uren en data.', 'Say what you need and what you offer, concrete in hours and data.')],
      [L('Sponsor', 'Sponsor'), L('Vraag wat de sponsor wil en wat de sponsor biedt.', 'Ask what the sponsor wants and what the sponsor offers.')],
      [L('De afspraak', 'The agreement'), L('Pas als beide kanten gezegd zijn, is het geen bestelling meer.', 'Only with both sides said is it more than an order.')],
    ],
    work: L('“Ik heb van jou een uur per twee weken nodig; jij krijgt vrijdag een update. Wat wil jij van mij?” Sponsor: “Geen verrassingen in de vergadering.”', '“I need an hour from you every two weeks; you get an update on Friday. What do you want from me?” Sponsor: “No surprises in the meeting.”'),
  },

  'pm.intake.coalition.core': {
    shape: 'threerings',
    by: L('Guiding coalition: John Kotter, Leading Change, 1996. Eigen tekening.', 'Guiding coalition: John Kotter, Leading Change, 1996. Own drawing.'),
    source: 'https://www.kotterinc.com/bookshelf/leading-change/',
    name: L('De coalitie die draagt', 'The coalition that carries it'),
    alt: L('Drie cirkels die elkaar overlappen, positie, kennis en geloofwaardigheid, met de verandering in het midden.', 'Three overlapping circles, position, knowledge and credibility, with the change in the middle.'),
    draw: { inside: L('verandering', 'change'), sides: [L('positie', 'position'), L('kennis', 'knowledge'), L('geloofwaardigheid', 'credibility')], note: L('met een kleine groep', 'as a small group') },
    parts: [
      [L('Positie', 'Position'), L('Iemand die kan beslissen en middelen vrijmaakt.', 'Someone who can decide and free up resources.')],
      [L('Kennis', 'Knowledge'), L('Iemand die het werk door en door kent.', 'Someone who knows the work inside out.')],
      [L('Geloofwaardigheid', 'Credibility'), L('Iemand die de mensen geloven.', 'Someone people believe.')],
      [L('Kleine groep', 'Small group'), L('Met een kleine groep draag je de verandering samen.', 'As a small group you carry the change together.')],
    ],
    work: L('Een nieuw rooster in de winkel: de filiaalchef (positie), de planner (kennis) en de oudste verkoopster, die iedereen om raad vraagt.', 'A new shop rota: the branch manager (position), the planner (knowledge) and the longest-serving assistant everyone goes to.'),
  },

  'pm.intake.coalition.informal': {
    shape: 'whoasks',
    by: L('Informele netwerken naast het organogram: o.a. Krackhardt en Hanson, 1993. Eigen tekening.', 'Informal networks beside the org chart: among others Krackhardt and Hanson, 1993. Own drawing.'),
    source: 'https://blogs.cornell.edu/info2040/2022/09/29/informal-networks-behind-the-chart',
    name: L('Wie vraag je echt?', 'Who do you really ask?'),
    alt: L('Organogram met strepen omlaag; stippelpijlen van collega’s wijzen allemaal naar één medewerker.', 'An org chart with solid lines down; dashed arrows from colleagues all point to one worker.'),
    draw: { chart: L('organogram', 'org chart'), asked: L('bij wie ga je langs?', 'who do you go to?') },
    parts: [
      [L('Organogram', 'Org chart'), L('Wie formeel boven wie staat.', 'Who formally sits above whom.')],
      [L('Informeel netwerk', 'Informal network'), L('Wie bij wie om raad gaat en wie elkaar vertrouwt.', 'Who goes to whom for advice and who trusts whom.')],
      [L('De vraag', 'The question'), L('Vraag op de vloer: bij wie ga je langs?', 'Ask on the floor: who do you go to?')],
    ],
    work: L('In een keuken staat de chef bovenaan, maar bij problemen loopt iedereen naar de afwasser die er vijftien jaar werkt. Haal hem erbij.', 'In a kitchen the chef is at the top, but when stuck everyone walks to the dishwasher of fifteen years. Bring him in.'),
  },

  'pm.intake.done.goal': {
    shape: 'goalslope',
    own: true, by: OWN,
    name: L('Een doel dat je kunt narekenen', 'A goal you can check'),
    alt: L('Lijn die daalt van een startwaarde naar een doelwaarde, met een datum en de manier van meten.', 'A line falling from a start value to a target value, with a date and the way of measuring.'),
    draw: { from: L('van X', 'from X'), to: L('naar Y', 'to Y'), by: L('voor wanneer', 'by when'), how: L('gemeten hoe', 'measured how') },
    parts: [
      [L('Van X', 'From X'), L('Waar je nu staat, als getal.', 'Where you are now, as a number.')],
      [L('Naar Y', 'To Y'), L('Waar je wilt zijn.', 'Where you want to be.')],
      [L('Voor wanneer', 'By when'), L('Een datum.', 'A date.')],
      [L('Gemeten hoe', 'Measured how'), L('Welke lijst of welk systeem telt.', 'Which list or system counts.')],
    ],
    work: L('“Wachttijd aan de balie van 12 naar 5 minuten voor 1 juli, gemeten met de nummertjesautomaat.” Zo kan later niemand erover twisten.', '“Waiting time at the desk from 12 to 5 minutes by 1 July, measured with the ticket machine.” Nobody can argue about it later.'),
  },

  'pm.intake.done.scope': {
    shape: 'scopeFence',
    own: true, by: OWN,
    name: L('Binnen en buiten het hek', 'Inside and outside the fence'),
    alt: L('Een hek: binnen staat wat het project doet, buiten wat het uitdrukkelijk niet doet.', 'A fence: inside is what the project does, outside what it expressly does not.'),
    draw: { inName: L('in scope', 'in scope'), outName: L('buiten scope', 'out of scope'), inside: [L('inpakken', 'packing'), L('orderpicken', 'order picking')], outside: [L('inkoop', 'purchasing'), L('transport', 'transport')] },
    parts: [
      [L('In scope', 'In scope'), L('Wat het project aanpakt, zoals inpakken en orderpicken.', 'What the project tackles, such as packing and order picking.')],
      [L('Buiten scope', 'Out of scope'), L('Wat het niet aanpakt, ook al vraagt iemand erom.', 'What it does not tackle, even if someone asks.')],
      [L('De lijst', 'The list'), L('Zet erbij wat mensen vast gaan inbrengen.', 'Add what people are sure to bring up.')],
    ],
    work: L('In het magazijn zegt de scopelijst “niet: inkoop en transport”. Komt transport in week 3 op tafel, dan wijs je naar de lijst.', 'In the warehouse the scope list says “not: purchasing and transport”. If transport comes up in week 3, you point to the list.'),
  },

  'pm.intake.done.accept': {
    shape: 'fourweeks',
    own: true, by: OWN,
    name: L('Vier weken op rij', 'Four weeks in a row'),
    alt: L('Weekpunten rond een doellijn: één toevallig goede week, later vier weken achter elkaar op of onder het doel.', 'Weekly dots around a target line: one lucky good week, later four weeks in a row on or below the target.'),
    draw: { target: 8, run: 4, values: [13, 12, 7.5, 11, 11, 10, 8, 7.5, 8, 7], targetName: L('doel', 'target'), lucky: L('toeval', 'chance'), four: L('vier weken', 'four weeks') },
    parts: [
      [L('Het doel', 'The target'), L('De streep die je vooraf afspreekt.', 'The line you agree beforehand.')],
      [L('Toeval', 'Chance'), L('Eén goede week zegt weinig.', 'One good week says little.')],
      [L('Vier weken', 'Four weeks'), L('Vier weken op rij op of onder het doel, dan tekent de eigenaar af.', 'Four weeks in a row on or below the target, then the owner signs off.')],
    ],
    work: L('Spreek vooraf af wie tekent, welke lijst het bewijs is en welke vier weken tellen.', 'Agree beforehand who signs, which list is the proof and which four weeks count.'),
  },

  'pm.intake.charter.layout': {
    shape: 'charter',
    own: true, by: OWN,
    name: L('De projectopdracht op één pagina', 'The project charter on one page'),
    alt: L('Pagina met zeven vakken: aanleiding, doel, scope, deliverables, mijlpalen, rollen, aannames en risico’s.', 'A page with seven boxes: background, goal, scope, deliverables, milestones, roles, assumptions and risks.'),
    draw: { head: L('Projectopdracht', 'Project charter'), boxes: [L('aanleiding', 'reason'), L('doel', 'goal'), L('scope', 'scope'), L('deliverables', 'deliverables'), L('mijlpalen', 'milestones'), L('rollen', 'roles'), L('aannames en risico’s', 'assumptions and risks')] },
    parts: [
      [L('Aanleiding en doel', 'Reason and goal'), L('Waarom nu, en van waar naar waar.', 'Why now, and from where to where.')],
      [L('Scope en deliverables', 'Scope and deliverables'), L('Wat erin zit en wat je oplevert.', 'What is in and what you hand over.')],
      [L('Mijlpalen en rollen', 'Milestones and roles'), L('Wanneer iets af is en wie wat doet.', 'When things are done and who does what.')],
      [L('Aannames en risico’s', 'Assumptions and risks'), L('Wat je verwacht en wat mis kan gaan.', 'What you expect and what can go wrong.')],
    ],
    work: L('Vraag je sponsor na het lezen: welk van de zeven vakken geloof je niet? Dat vak praat je eerst door.', 'Ask your sponsor after reading: which of the seven boxes don’t you believe? Talk that one through first.'),
  },

  'pm.intake.phasing.change': {
    shape: 'changeask',
    own: true, by: OWN,
    name: L('Het wijzigingsverzoek', 'The change request'),
    alt: L('Een verzoek wordt vier regels: wat, wat het kost, wat het oplevert, wat het met de rest doet. De sponsor zegt ja of nee.', 'A request becomes four lines: what, what it costs, what it brings, what it does to the rest. The sponsor says yes or no.'),
    draw: { ask: L('“ook even…?”', '“could you also…?”'), rows: [L('wat het is', 'what it is'), L('wat het kost', 'what it costs'), L('wat het oplevert', 'what it brings'), L('wat het met de rest doet', 'effect on the rest')], who: L('de sponsor beslist', 'the sponsor decides'), yes: L('ja', 'yes'), no: L('nee', 'no') },
    parts: [
      [L('Het verzoek', 'The request'), L('“Ook even…?” Schrijf op wat het is.', '“Could you also…?” Write down what it is.')],
      [L('De gevolgen', 'The effects'), L('Wat het kost, wat het oplevert en het effect op de rest.', 'What it costs, what it brings and the effect on the rest.')],
      [L('De keuze', 'The choice'), L('De sponsor beslist: ja of nee.', 'The sponsor decides: yes or no.')],
    ],
    work: L('“Kun je de nachtploeg ook trainen?” Vier regels op een half A4: twee sessies, twee dagen extra, minder fouten ’s nachts, pilot een week later.', '“Could you train the night shift too?” Four lines on half a page: two sessions, two extra days, fewer night errors, pilot a week later.'),
  },

  'pm.intake.value.payback': {
    shape: 'cashline',
    own: true, by: OWN,
    name: L('Terugverdientijd', 'Payback period'),
    alt: L('De stand van het geld begint op min € 20.000, gaat na 2,5 jaar door nul en eindigt na 4 jaar op plus € 12.000.', 'The cash starts at minus €20,000, crosses zero after 2.5 years and ends at plus €12,000 after 4 years.'),
    draw: {
      invest: 20000, saving: 8000, years: 4,
      back: L('terug na', 'paid back after'), yearsName: L('jaar', 'years'), y: L('stand van het geld', 'cash so far'), x: L('jaar', 'year'),
    },
    parts: [
      [L('Eenmalige kosten', 'One-off costs'), L('Wat je één keer betaalt. De stand van het geld begint dus onder nul.', 'What you pay once, so the cash so far starts below zero.')],
      [L('Netto baten', 'Net benefits'), L('Baten per jaar min de kosten die blijven.', 'Yearly benefits minus the costs that stay.')],
      [L('Terugverdientijd', 'Payback period'), L('Eenmalige kosten gedeeld door netto baten: waar de lijn door nul gaat.', 'One-off costs divided by net benefits: where the line crosses zero.')],
    ],
    work: L('Een etikettenprinter kost eenmalig € 20.000. Hij levert € 10.000 per jaar op, de licentie kost € 2.000 per jaar. Netto € 8.000, dus terug na 2,5 jaar.', 'A label printer costs €20,000 once. It brings in €10,000 a year and the licence costs €2,000 a year. €8,000 net, so paid back after 2.5 years.'),
  },

  'pm.intake.proposal.scq': {
    shape: 'scqline',
    by: L('SCQ: Barbara Minto, The Pyramid Principle. Eigen tekening.', 'SCQ: Barbara Minto, The Pyramid Principle. Own drawing.'),
    source: 'https://barbaraminto.com/',
    name: L('SCQ: eerst hun verhaal', 'SCQ: their story first'),
    alt: L('Rustige lijn (situatie) die breekt (complicatie), dan een vraagteken en daaronder het antwoord.', 'A calm line (situation) that breaks (complication), then a question mark and below it the answer.'),
    draw: { situation: L('situatie', 'situation'), complication: L('complicatie', 'complication'), question: L('vraag', 'question'), reply: L('jouw antwoord', 'your answer') },
    parts: [
      [L('Situatie', 'Situation'), L('Wat de klant zelf al weet en herkent.', 'What the client already knows and recognises.')],
      [L('Complicatie', 'Complication'), L('Wat er veranderd is of dreigt.', 'What has changed or threatens to.')],
      [L('Vraag', 'Question'), L('De vraag die dan vanzelf opkomt.', 'The question that then follows.')],
      [L('Jouw antwoord', 'Your answer'), L('Pas nu kom jij.', 'Only now is it your turn.')],
    ],
    work: L('“Jullie draaien al jaren twee ploegen. Sinds maart is de vraag een derde hoger. Hoe lever je dat zonder nachtploeg?” Daarna jouw voorstel.', '“You have run two shifts for years. Since March demand is up by a third. How do you deliver that without a night shift?” Then your proposal.'),
  },

  'pm.intake.no.pushback': {
    shape: 'pushroad',
    own: true, by: OWN,
    name: L('Tegengas in drie stappen', 'Push back in three steps'),
    alt: L('Weg met een gat: aan de overkant hun doel, het gat is het risico, de plank erover is jouw optie.', 'A road with a hole: across it their goal, the hole is the risk, the plank over it is your option.'),
    draw: { goal: L('hun doel', 'their goal'), risk: L('het risico', 'the risk'), option: L('een optie', 'an option'), you: L('jij', 'you') },
    parts: [
      [L('Hun doel', 'Their goal'), L('Begin daar: je staat aan hun kant.', 'Start there: you are on their side.')],
      [L('Het risico', 'The risk'), L('Zeg eerlijk waar het misgaat.', 'Say honestly where it goes wrong.')],
      [L('Een optie', 'An option'), L('Bied een weg eroverheen.', 'Offer a way across.')],
    ],
    work: L('“Jij wilt de telling vóór de vakantie. Met twee tellers haal je dat niet. Tel eerst alleen de dure artikelen, de rest in september.”', '“You want the count done before the holiday. With two counters you won’t make it. Count only the dear items first, the rest in September.”'),
  },

  'pm.intake.sensitivity.sens': {
    shape: 'tornado',
    own: true, by: OWN,
    name: L('Tornado: welke aanname weegt?', 'Tornado: which assumption weighs?'),
    alt: L('Balken per aanname, de breedste boven: de terugverdientijd bij baten 25% lager of hoger, investering 20% anders, en start twee maanden later.', 'Bars per assumption, the widest on top: payback with benefits 25% lower or higher, investment 20% different, and a start two months later.'),
    draw: { base: 2, limit: 3, axis: [1, 3], rows: [{ name: L('baten ±25%', 'benefit ±25%'), low: 1.6, high: 2.7 }, { name: L('investering ±20%', 'investment ±20%'), low: 1.6, high: 2.4 }, { name: L('start 2 maanden later', 'start 2 months later'), low: 2, high: 2.2 }], years: L('jaren', 'years'), baseName: L('verwacht: 2 jaar', 'expected: 2 years'), limitName: L('grens: 3 jaar', 'limit: 3 years') },
    parts: [
      [L('Elke balk', 'Each bar'), L('Eén aanname anders: baten ±25%, investering ±20% of start 2 maanden later.', 'One assumption changed: benefit ±25%, investment ±20% or start 2 months later.')],
      [L('Breedste boven', 'Widest on top'), L('Die aanname bepaalt de uitkomst het meest.', 'That assumption moves the outcome most.')],
      [L('De grens', 'The limit'), L('Verwacht: 2 jaar. Grens: 3 jaar. Komt een balk in de buurt, kijk dan beter.', 'Expected: 2 years. Limit: 3 years. A bar that gets close deserves a closer look.')],
      [L('Jaren', 'Years'), L('Onderaan lees je de terugverdientijd in jaren af.', 'Along the bottom you read the payback time in years.')],
    ],
    work: L('Een investering van €30.000, baten €15.000 per jaar. De breedste balk zegt: zoek eerst uit of de baten kloppen.', 'An investment of €30,000, benefits of €15,000 a year. The widest bar says: check the benefits first.'),
  },

  'pm.intake.sensitivity.npv': {
    shape: 'discount',
    own: true, by: OWN,
    name: L('Netto contante waarde', 'Net present value'),
    alt: L('Drie keer € 20.000 is bij 10% vandaag zo’n € 18.200, € 16.500 en € 15.000. Samen min € 40.000 investering blijft € 9.700 over.', 'Three times €20,000 at 10% is worth about €18,200, €16,500 and €15,000 today. Together, minus the €40,000 investment, €9,700 is left.'),
    draw: {
      rate: 10, amount: 20000, years: 3, invest: 40000,
      got: L('wat je later krijgt', 'what you get later'), worth: L('wat het vandaag waard is', 'what it is worth today'), year: L('jaar', 'year'),
      sumName: L('samen, afgerond', 'together, rounded'), paid: L('investering', 'investment'), npv: L('NPV', 'NPV'),
    },
    parts: [
      [L('Later geld', 'Later money'), L('Het stippelvak is wat je later krijgt: drie jaar elk jaar € 20.000.', 'The dotted box is what you get later: €20,000 a year for three years.')],
      [L('Vandaag waard', 'Worth today'), L('Wat het vandaag waard is: minder, want geld van nu kan hier 10% per jaar opbrengen.', 'What it is worth today: less, because money you have now can earn 10% a year here.')],
      [L('NPV', 'NPV'), L('De drie bedragen samen, afgerond op honderden, min de investering.', 'The three amounts together, rounded to hundreds, minus the investment.')],
    ],
    work: L('Een palletwikkelaar kost € 40.000 en bespaart drie jaar lang elk jaar € 20.000. Dat lijkt € 20.000 winst, in geld van vandaag is het € 9.700. Vraag de controller welk percentage hij gebruikt.', 'A pallet wrapper costs €40,000 and saves €20,000 a year for three years. That looks like €20,000 profit, in today’s money it is €9,700. Ask the controller which percentage they use.'),
  },
};
