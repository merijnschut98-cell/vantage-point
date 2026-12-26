// Model cards of pm.consult: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.consult.trust.equation': {
    shape: 'trustsum',
    name: L('Vertrouwensformule', 'Trust equation'),
    source: 'https://en.wikipedia.org/wiki/David_Maister',
    by: L('Maister, Green en Galford, The Trusted Advisor, 2000', 'Maister, Green and Galford, The Trusted Advisor, 2000'),
    alt: L('Een breuk: geloofwaardigheid, betrouwbaarheid en nabijheid opgeteld boven de streep, eigenbelang eronder. Meer eigenbelang maakt het vertrouwen kleiner.', 'A fraction: credibility, reliability and intimacy added above the line, self-orientation below it. More self-orientation makes the trust smaller.'),
    draw: {
      result: L('Vertrouwen', 'Trust'),
      top: [L('geloofwaardigheid', 'credibility'), L('betrouwbaarheid', 'reliability'), L('nabijheid', 'intimacy')],
      bottom: L('eigenbelang', 'self-orientation'),
      note: L('hoe groter, hoe minder vertrouwen', 'the larger, the less trust'),
    },
    parts: [
      [L('Geloofwaardigheid', 'Credibility'), L('Weet je waar je het over hebt?', 'Do you know what you are talking about?')],
      [L('Betrouwbaarheid', 'Reliability'), L('Doe je wat je zegt?', 'Do you do what you say?')],
      [L('Nabijheid', 'Intimacy'), L('Durven ze je te vertellen wat hen echt dwarszit?', 'Do they dare tell you what really worries them?')],
      [L('Eigenbelang', 'Self-orientation'), L('Met hen bezig, of met jezelf? Onder de streep: hoe groter, hoe minder vertrouwen.', 'Busy with them, or with yourself? Under the line: the larger, the less trust.')],
    ],
    work: L('Een teamleider in een glasfabriek houdt zijn echte zorg over de ovenplanning voor zich. Ga na welk woord bij jou zwak is, voor je met nog een model komt.', 'A team leader at a glass factory keeps his real worry about the oven schedule to himself. Check which of your four is weak before you bring another model.'),
  },

  'pm.consult.pricing.forms': {
    shape: 'seesaw',
    name: L('Wie draagt het risico', 'Who carries the risk'),
    own: true,
    alt: L('Twee wippen. Bij een dagtarief zakt de kant van de klant onder het risico, bij een vaste prijs jouw kant.', 'Two seesaws. With a day rate the client’s side drops under the risk, with a fixed price your side does.'),
    draw: {
      left: L('klant', 'client'), right: L('jij', 'you'), load: L('risico', 'risk'),
      tilts: [{ name: L('Dagtarief', 'Day rate'), down: 0 }, { name: L('Vaste prijs', 'Fixed price'), down: 1 }],
      third: L('Waardegebaseerde prijs', 'Value-based pricing'), note: L('de fee volgt het resultaat', 'the fee follows the result'),
    },
    parts: [
      [L('Dagtarief', 'Day rate'), L('Je rekent per gewerkte dag. Loopt het uit, dan betaalt de klant meer.', 'You charge per day worked. If the work overruns, the client pays more.')],
      [L('Vaste prijs', 'Fixed price'), L('Eén bedrag voor een afgesproken scope. Meer werk is jouw risico.', 'One amount for an agreed scope. Extra work is your risk.')],
      [L('Waardegebaseerde prijs', 'Value-based pricing'), L('De fee volgt het resultaat: meetbare waarde, een afgesproken nulmeting en genoeg invloed.', 'The fee follows the result: measurable value, an agreed baseline and enough influence.')],
    ],
    work: L('Een drukkerij wil één bedrag horen voor een rapport over stilstaande persen. Vraag eerst hoe de stilstand wordt bijgehouden: wat je daar niet ziet, betaal jij.', 'A print shop wants to hear one amount for a report on idle presses. First ask how the stops are recorded: what you cannot see there, you pay for.'),
  },

  'pm.consult.roles.block': {
    shape: 'shares',
    name: L('De drie rollen van Block', 'Block’s three roles'),
    // Who decides in each role: the summary of Block's book by Karl Wiegers. The shares in the drawing are an impression, not Block's numbers.
    source: 'https://modernanalyst.com/Resources/Articles/tabid/115/ID/4935/Modes-of-Consulting-Whats-Your-Preference.aspx',
    by: L('Peter Block, Flawless Consulting; de verdeling in de balken is onze schets, geen meting', 'Peter Block, Flawless Consulting; the split in the bars is our sketch, not a measurement'),
    alt: L('Drie balken tussen klant en jij. Expertrol: vooral jij. Extra handen: vooral de klant. Samenwerkingsrol: half om half.', 'Three bars between client and you. Expert role: mostly you. Pair of hands: mostly the client. Collaborative role: half each.'),
    draw: {
      ask: L('Wie bedenkt de oplossing', 'Who thinks up the solution'), client: L('klant', 'client'), you: L('jij', 'you'),
      roles: [
        { name: L('Expertrol', 'Expert role'), part: 85, note: L('vaak niet van de klant', 'often not owned by the client') },
        { name: L('Extra handen', 'Pair of hands'), part: 15, note: L('weinig invloed', 'little influence') },
        { name: L('Samenwerkingsrol', 'Collaborative role'), part: 50, note: L('er blijft meer hangen', 'more stays') },
      ],
    },
    parts: [
      [L('Expertrol', 'Expert role'), L('De klant geeft je het probleem en jij lost het op.', 'The client hands you the problem and you solve it.')],
      [L('Extra handen', 'Pair of hands'), L('Je doet wat de klant vraagt: hij houdt de regie.', 'You do what the client asks: they keep the direction.')],
      [L('Samenwerkingsrol', 'Collaborative role'), L('Zij brengen kennis van het bedrijf, jij de methode, en jullie besluiten samen.', 'They bring knowledge of the business, you the method, and you decide together.')],
    ],
    work: L('Vraag bij de start in een verffabriek hardop: “Wie bedenkt de oplossing, jij, ik of samen?” Anders wacht ieder op de ander.', 'At the start in a paint factory, ask out loud: “Who thinks up the solution, you, me or both?” Otherwise each waits for the other.'),
  },

  'pm.consult.roles.schein': {
    shape: 'helpers',
    name: L('Scheins drie manieren van helpen', 'Schein’s three ways of helping'),
    // The three models: Schein in MIT Sloan Management Review. The year of Helping is the one the lesson gives.
    source: 'https://sloanreview.mit.edu/article/a-general-philosophy-of-helping-process-consultation/',
    by: L('Edgar Schein, Helping, 2009', 'Edgar Schein, Helping, 2009'),
    alt: L('Drie rijen: de expert met een tas, de doktersrol met een stethoscoop, de procesadviseur als twee mensen die samen oplopen. Bij de derde staat: begin hier.', 'Three rows: the expert with a bag, the doctor role with a stethoscope, the process consultant as two people walking together. The third says: start here.'),
    draw: {
      start: L('begin hier', 'start here'),
      roles: [
        { icon: 'shop', name: L('Expert', 'Expert'), does: L('levert informatie of een dienst', 'supplies information or a service') },
        { icon: 'doctor', name: L('Doktersrol', 'Doctor role'), does: L('stel je een diagnose en schrijf je iets voor', 'you make a diagnosis and prescribe something') },
        { icon: 'walk', name: L('Procesadviseur', 'Process consultant'), does: L('help je de klant het probleem zelf te zien en op te lossen', 'you help the client see and solve the problem themselves') },
      ],
    },
    parts: [
      [L('Expert', 'Expert'), L('De klant weet wat hij nodig heeft en koopt het bij jou.', 'The client knows what they need and gets it from you.')],
      [L('Doktersrol', 'Doctor role'), L('Jij onderzoekt en zegt wat eraan te doen. De klant kan de diagnose afwijzen.', 'You examine and say what to do. The client may reject the diagnosis.')],
      [L('Procesadviseur', 'Process consultant'), L('Begin hier: meer vragen dan vertellen, je weet nog niet wat er mis is.', 'Start here: ask more than you tell, you do not yet know what is wrong.')],
    ],
    work: L('Een bedrijfsleider van een tegelfabriek vraagt wat jij van zijn ovenstops vindt. Vraag wat hij zelf al zag, en zet samen de stops van vorige week op papier.', 'A tile works manager asks what you make of his kiln stops. Ask what he has seen himself, and put last week’s stops on paper together.'),
  },

  'pm.consult.humble.levels': {
    shape: 'stairs',
    name: L('Niveaus van relatie', 'Levels of relationship'),
    // Levels -1, 1 and 2: Schein in MIT Sloan Management Review (2019). Level 3, the closest: https://blogs.georgefox.edu/dlgp/beyond-transactions-building-level-2-relationships-in-leadership/
    source: 'https://sloanreview.mit.edu/?p=67858',
    by: L('Edgar en Peter Schein, Humble Leadership, 2018', 'Edgar and Peter Schein, Humble Leadership, 2018'),
    alt: L('Vier treden van niveau min 1 tot 3: dwang, rolgebonden, persoonlijk, heel hecht. De trede persoonlijk, niveau 2, staat uitgelicht.', 'Four steps from level minus 1 to 3: coercion, role-bound, personal, very close. The personal step, level 2, is highlighted.'),
    draw: {
      steps: [
        { mark: '-1', label: L('dwang', 'coercion') },
        { mark: '1', label: L('rolgebonden en zakelijk', 'role-bound and businesslike') },
        { mark: '2', label: L('persoonlijk en open', 'personal and open'), on: true },
        { mark: '3', label: L('heel hecht', 'very close') },
      ],
    },
    parts: [
      [L('Niveau -1', 'Level -1'), L('Dwang: een van de twee heeft de macht.', 'Coercion: one of the two holds the power.')],
      [L('Niveau 1', 'Level 1'), L('Je ziet elkaar als rol, met professionele afstand.', 'You see each other as a role, with professional distance.')],
      [L('Niveau 2', 'Level 2'), L('Persoonlijk en open: hele mensen. Scheins doel vanaf het eerste contact.', 'Personal and open: whole people. Schein’s aim from the first contact.')],
      [L('Niveau 3', 'Level 3'), L('Heel hecht en trouw aan elkaar, zoals bij goede vrienden.', 'Very close and committed, as between close friends.')],
    ],
    work: L('Bij de lunch vraag je een ploegchef van een bierbrouwerij hoe hij in dit vak kwam, en je vertelt ook iets over jezelf. Zo ga je van rol naar persoon.', 'Over lunch you ask a brewery shift lead how he got into this trade, and you tell something about yourself too. That moves you from role to person.'),
  },

  'pm.consult.scale.maister': {
    shape: 'curve',
    name: L('Maisters drie soorten werk', 'Maister’s three kinds of work'),
    source: 'https://umbrex.com/resources/frameworks/professional-services-frameworks/maisters-brains-grey-hair-procedure-model/',
    by: L('David Maister, Managing the Professional Service Firm, 1993', 'David Maister, Managing the Professional Service Firm, 1993'),
    alt: L('Een lijn die daalt: de prijs, van nieuw werk naar bekend werk, langs denkwerk, ervaringswerk en procedurewerk.', 'A falling line: the price, from new work to known work, along brains, grey-hair and procedure work.'),
    draw: {
      y: L('Prijs', 'Price'), x: L('bekender', 'better known'), stagger: true,
      zones: [
        { to: 33, label: L('Denkwerk', 'Brains') },
        { to: 66, label: L('Ervaringswerk', 'Grey hair') },
        { to: 100, label: L('Procedurewerk', 'Procedure') },
      ],
      line: [[3, 90], [30, 76], [52, 50], [74, 28], [97, 18]],
    },
    parts: [
      [L('Denkwerk', 'Brains'), L('Nieuwe, complexe problemen: hoge tarieven, weinig mensen die het kunnen.', 'New, complex problems: high rates, few people who can do it.')],
      [L('Ervaringswerk', 'Grey hair'), L('Jij zag dit al eerder bij anderen; de klant betaalt voor je ervaring.', 'You have seen this before elsewhere; the client pays for your experience.')],
      [L('Procedurewerk', 'Procedure'), L('Bekend en herhaalbaar: de klant koopt efficiëntie.', 'Known and repeatable: the client buys efficiency.')],
    ],
    work: L('Een papierfabriek vraagt om een offerte. Vraag eerst wat ze eigenlijk kopen: een nieuw antwoord, iemand die dit eerder zag, of vlotte uitvoering. Daaraan hangt je prijs.', 'A paper mill asks for a proposal. First ask what they are really buying: a new answer, someone who has seen it, or smooth execution. Your price hangs on it.'),
  },

  'pm.consult.scale.leverage': {
    shape: 'leverage',
    name: L('Hefboom', 'Leverage'),
    source: 'https://umbrex.com/resources/frameworks/professional-services-frameworks/maisters-brains-grey-hair-procedure-model/',
    by: L('Het begrip bij David Maister, 1993; de tekening is van ons', 'The idea as in David Maister, 1993; the drawing is ours'),
    alt: L('Een partner boven vijf juniors. Daaronder een dagtarief van 1.150 euro, verdeeld in 900 die je betaalt en 250 die je houdt.', 'A partner above five juniors. Below, a day rate of 1,150 euros split into 900 you pay and 250 you keep.'),
    draw: {
      top: L('Partner', 'Partner'), base: L('Juniors of associates', 'Juniors or associates'),
      rate: 1150, pay: 900,
      day: L('€ 1.150 per dag', '€ 1,150 a day'), paid: L('betaal je € 900', 'pay € 900'), kept: L('houd je € 250', 'keep € 250'),
    },
    parts: [
      [L('Hefboom', 'Leverage'), L('Hoeveel werk je via anderen levert; bij grote bureaus juniors per partner.', 'How much work you deliver through others; at large firms juniors per partner.')],
      [L('Voor een eenmanszaak', 'For a one-person firm'), L('Associates, een vast product of tools die uren schelen.', 'Associates, a fixed product or tools that save hours.')],
      [L('Wat je houdt', 'What you keep'), L('Het verschil betaalt acquisitie, kwaliteit en het risico dat je draagt.', 'The difference pays for winning work, quality and the risk you carry.')],
      [L('Welk werk', 'Which work'), L('Procedurewerk leent zich goed voor hefboom, denkwerk nauwelijks.', 'Procedure work suits leverage well, brains work hardly.')],
    ],
    work: L('Een zelfstandige klokt voor jou omstellingen in een drukkerij. Jij bewaakt de kwaliteit en praat met de klant: daar is je deel van het tarief voor.', 'A freelancer times changeovers for you at a print shop. You guard the quality and talk to the client: that is what your part of the rate is for.'),
  },
};
