// Model cards of pm.consult: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.consult.trust.equation': {
    shape: 'trustsum',
    name: L('Vertrouwensformule', 'Trust equation'),
    source: 'https://trustedadvisor.com/articles/the-trust-equation-a-primer',
    by: L('Maister, Green en Galford, 2000', 'Maister, Green and Galford, 2000'),
    alt: L('Een breuk: geloofwaardigheid, betrouwbaarheid en nabijheid opgeteld boven de streep, eigenbelang eronder. Meer eigenbelang maakt het vertrouwen kleiner.', 'A fraction: credibility, reliability and intimacy added above the line, self-orientation below it. More self-orientation makes the trust smaller.'),
    draw: {
      result: L('Vertrouwen', 'Trust'),
      top: [L('geloofwaardigheid', 'credibility'), L('betrouwbaarheid', 'reliability'), L('nabijheid', 'intimacy')],
      bottom: L('eigenbelang', 'self-orientation'),
      note: L('hoe groter, hoe minder vertrouwen', 'the larger, the less trust'),
    },
    parts: [
      [L('Geloofwaardigheid', 'Credibility'), L('Weet je waar je het over hebt?', 'Do you know your subject?')],
      [L('Betrouwbaarheid', 'Reliability'), L('Doe je wat je zegt?', 'Do you do what you say?')],
      [L('Nabijheid', 'Intimacy'), L('Durven ze hun zorgen te delen?', 'Do they dare tell you their worries?')],
      [L('Eigenbelang', 'Self-orientation'), L('Hoe groter, hoe minder vertrouwen.', 'The larger, the less trust.')],
    ],
    work: L('Een chef in een glasfabriek houdt zijn zorg over de ovens voor zich. Vaak is dan de nabijheid zwak: vraag ernaar en luister.', 'A shift lead in a glass factory keeps his worry about the furnaces to himself. Often intimacy is weak then: ask, and listen.'),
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
    work: L('Een drukkerij wil één prijs voor een rapport over stilstand. Vraag eerst hoe die wordt bijgehouden: dat bepaalt je werk.', 'A print shop wants one price for a report on idle presses. First ask how stops are recorded: that decides your work.'),
  },

  'pm.consult.roles.block': {
    shape: 'shares',
    name: L('De drie rollen van Block', 'Block’s three roles'),
    // Who decides in each role: the summary of Block's book by Karl Wiegers. Schein as the source: Flawless Consulting, 4th edition, chapter 2
    // (https://www.oreilly.com/library/view/flawless-consulting-4th/9781394177301/c02.xhtml).
    // The shares in the drawing are an impression, not Block's numbers.
    source: 'https://modernanalyst.com/Resources/Articles/tabid/115/ID/4935/Modes-of-Consulting-Whats-Your-Preference.aspx',
    by: L('Block, naar Schein; de balken zijn van ons', 'Block, after Schein; the bars are ours'),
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
      [L('Samenwerkingsrol', 'Collaborative role'), L('Zij kennen het bedrijf, jij de methode. Jullie besluiten samen.', 'They know the business, you the method. You decide together.')],
    ],
    work: L('Vraag bij de start in een verffabriek: “Wie bedenkt de oplossing, jij, ik of samen?” Anders wacht ieder op de ander.', 'At the start in a paint factory, ask: “Who thinks up the solution, you, me or both?” Otherwise each waits for the other.'),
  },

  'pm.consult.roles.schein': {
    shape: 'helpers',
    name: L('Scheins drie manieren van helpen', 'Schein’s three ways of helping'),
    // The three models: Schein in MIT Sloan Management Review. Helping: hardcover 2009, paperback 2011 (https://library.usi.edu/record/340077).
    source: 'https://sloanreview.mit.edu/article/a-general-philosophy-of-helping-process-consultation/',
    by: L('Edgar Schein, Helping, 2009', 'Edgar Schein, Helping, 2009'),
    alt: L('Drie rijen: de expert met een tas, de doktersrol met een stethoscoop, de procesadviseur als twee mensen die samen oplopen. Bij de derde staat: begin hier.', 'Three rows: the expert with a bag, the doctor role with a stethoscope, the process consultant as two people walking together. The third says: start here.'),
    draw: {
      start: L('begin hier', 'start here'),
      roles: [
        { icon: 'shop', name: L('Expert', 'Expert'), does: L('levert informatie of een dienst', 'supplies information or a service') },
        { icon: 'doctor', name: L('Doktersrol', 'Doctor role'), does: L('je stelt een diagnose en schrijft iets voor', 'you make a diagnosis and prescribe something') },
        { icon: 'walk', name: L('Procesadviseur', 'Process consultant'), does: L('je helpt de klant het probleem zelf te zien en op te lossen', 'you help the client see and solve the problem themselves') },
      ],
    },
    parts: [
      [L('Expert', 'Expert'), L('De klant weet wat hij nodig heeft.', 'The client knows what they need.')],
      [L('Doktersrol', 'Doctor role'), L('Je stelt een diagnose en schrijft iets voor. De klant kan die afwijzen.', 'You make a diagnosis and prescribe something. The client may reject it.')],
      [L('Procesadviseur', 'Process consultant'), L('Begin hier: je helpt de klant het probleem zelf te zien en op te lossen.', 'Start here: you help the client see and solve the problem themselves.')],
    ],
    work: L('Een bedrijfsleider van een tegelfabriek vraagt wat jij van zijn ovenstops vindt. Vraag eerst wat hij zelf al zag.', 'A tile works manager asks what you make of his kiln stops. First ask what he has seen himself.'),
  },

  'pm.consult.humble.levels': {
    shape: 'stairs',
    name: L('Niveaus van relatie', 'Levels of relationship'),
    // Levels -1, 1 and 2: Schein in MIT Sloan Management Review (2019). Level 3, the closest: https://blogs.georgefox.edu/dlgp/beyond-transactions-building-level-2-relationships-in-leadership/
    source: 'https://sloanreview.mit.edu/?p=67858',
    by: L('Edgar en Peter Schein, 2018', 'Edgar and Peter Schein, 2018'),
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
      [L('Niveau -1', 'Level -1'), L('Dwang: de een heeft alle macht.', 'Coercion: one holds all the power.')],
      [L('Niveau 1', 'Level 1'), L('Twee rollen, met afstand.', 'Two roles, at a distance.')],
      [L('Niveau 2', 'Level 2'), L('Persoonlijk en open: Scheins doel.', 'Personal and open: Schein’s aim.')],
      [L('Niveau 3', 'Level 3'), L('Heel hecht, zoals goede vrienden.', 'Very close, like good friends.')],
    ],
    work: L('Vertel bij de lunch met een ploegchef van een brouwerij ook iets over jezelf, en vraag hoe hij in dit vak kwam.', 'Over lunch with a brewery shift lead, tell something about yourself and ask how he got into this trade.'),
  },

  'pm.consult.scale.maister': {
    shape: 'curve',
    name: L('Maisters drie soorten werk', 'Maister’s three kinds of work'),
    source: 'https://umbrex.com/resources/frameworks/professional-services-frameworks/maisters-brains-grey-hair-procedure-model/', // and lower fees for procedure work: https://commoncog.com/the-consulting-business-model/
    by: L('David Maister, 1993; de lijn is onze schets', 'David Maister, 1993; the line is our sketch'),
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
      [L('Denkwerk', 'Brains'), L('Nieuw en complex: hoge prijs.', 'New and complex: high price.')],
      [L('Ervaringswerk', 'Grey hair'), L('Eerder gezien: ze kopen je ervaring.', 'Seen before: they buy experience.')],
      [L('Procedurewerk', 'Procedure'), L('Bekend: ze kopen efficiëntie.', 'Known: they buy efficiency.')],
    ],
    work: L('Een papierfabriek vraagt een offerte. Vraag eerst wat ze kopen: een nieuw antwoord, eerdere ervaring of vlotte uitvoering.', 'A paper mill asks for a proposal. First ask what they are buying: a new answer, experience or smooth execution.'),
  },

  'pm.consult.scale.leverage': {
    shape: 'leverage',
    name: L('Hefboom', 'Leverage'),
    source: 'https://umbrex.com/resources/frameworks/professional-services-frameworks/maisters-brains-grey-hair-procedure-model/',
    by: L('Begrip: David Maister, 1993; tekening van ons', 'Idea: David Maister, 1993; drawing ours'),
    alt: L('Een partner boven vijf juniors. Daaronder een dagtarief van 1.150 euro, verdeeld in 900 die je betaalt en 250 die je houdt.', 'A partner above five juniors. Below, a day rate of 1,150 euros split into 900 you pay and 250 you keep.'),
    draw: {
      top: L('Partner', 'Partner'), base: L('Juniors of associates', 'Juniors or associates'),
      rate: 1150, pay: 900,
      day: L('€ 1.150 per dag', '€ 1,150 a day'), paid: L('betaal je € 900', 'pay € 900'), kept: L('houd je € 250', 'keep € 250'),
    },
    parts: [
      [L('Hefboom', 'Leverage'), L('Werk dat je via anderen levert.', 'Work you deliver through others.')],
      [L('Alleen werkend', 'Working alone'), L('Associates, een vast product of tools.', 'Associates, a fixed product or tools.')],
      [L('Wat je houdt', 'What you keep'), L('Betaalt acquisitie, kwaliteit en risico.', 'Pays for sales, quality and risk.')],
    ],
    work: L('Een zelfstandige klokt voor jou omstellingen in een drukkerij. Jij bewaakt de kwaliteit en het klantcontact.', 'A freelancer times changeovers for you at a print shop. You guard the quality and the client contact.'),
  },
};
