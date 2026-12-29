// Model cards of eng.moulding: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.moulding.validation.steps': {
    shape: 'steps',
    name: L('IQ, OQ en PQ', 'IQ, OQ and PQ'),
    // GHTF/SG3/N99-10:2004, definitions 2.1 to 2.3.
    source: 'https://gmp-compliance.org/files/guidemgr/ghtf-sg3-n99-10-2004-qms-process-guidance-04010.pdf',
    by: L('GHTF-richtlijn voor procesvalidatie, 2004', 'GHTF guidance on process validation, 2004'),
    alt: L('Drie stappen onder elkaar: IQ over de installatie, OQ over de grenzen, PQ over de gewone productie.', 'Three steps, one below the other: IQ on the installation, OQ on the limits, PQ on normal production.'),
    draw: {
      steps: [
        { label: L('IQ', 'IQ'), ask: L('geïnstalleerd en gekalibreerd', 'installed to specification and calibrated') },
        { label: L('OQ', 'OQ'), ask: L('op de randen van het venster', 'at the edges of the window') },
        { label: L('PQ', 'PQ'), ask: L('gewone productie', 'normal production') },
      ],
    },
    parts: [
      P('IQ', 'IQ', 'Installatiekwalificatie: pers, matrijs, droger en temperatuurregelaars zijn volgens specificatie geïnstalleerd en gekalibreerd.', 'Installation qualification: the press, mould, dryer and temperature units are installed to specification and calibrated.'),
      P('OQ', 'OQ', 'Operationele kwalificatie: draaien op de randen van het venster, met hoge en lage instellingen. Dat geeft de grenzen.', 'Operational qualification: running at the edges of the window, with high and low settings. That gives the limits.'),
      P('PQ', 'PQ', 'Prestatiekwalificatie: gewone productie, vaak drie runs met andere materiaalpartijen en diensten. Blijft het dan goed?', 'Performance qualification: normal production, often three runs with other material batches and shifts. Does it stay good?'),
    ],
    work: L('Een klant vraagt om het validatiedossier. Kijk bij de OQ welke instellingen zijn gevarieerd, en bij de PQ hoeveel partijen en diensten meededen.', 'A customer asks for the validation file. Look in the OQ at which settings were varied, and in the PQ at how many batches and shifts took part.'),
  },

  'eng.moulding.clamp.fit': {
    shape: 'presspace',
    name: L('Past de matrijs?', 'Does the mould fit?'),
    own: true,
    alt: L('De sluitunit dicht en open, met pijlen voor inbouwhoogte, openingsslag en de ruimte tussen de geleidekolommen.', 'The clamping unit closed and open, with arrows for mould height, opening stroke and the space between the tie bars.'),
    draw: { height: L('inbouwhoogte', 'mould height'), stroke: L('openingsslag', 'opening stroke'), between: L('tussen de geleidekolommen', 'between the tie bars'), drop: L('product eruit', 'part drops out') },
    parts: [
      P('Inbouwhoogte', 'Mould height', 'De dikte van de gesloten matrijs. Die moet tussen het minimum en maximum van de pers liggen.', 'The thickness of the closed mould. It must lie between the press minimum and maximum.'),
      P('Openingsslag', 'Opening stroke', 'Hoe ver de bewegende plaat opengaat, zodat het product eruit valt of een robot erbij kan.', 'How far the moving platen opens, so the part drops out or a robot can reach in.'),
      P('Geleidekolommen', 'Tie bars', 'De vier kolommen van de sluitunit. De matrijs moet tussen de kolommen door passen.', 'The four bars of the clamping unit. The mould has to fit between the tie bars.'),
    ],
    work: L('Een planner wil een dikke matrijs op een kleine pers zetten, en de tonnage klopt. Vraag naar inbouwhoogte en kolomafstand.', 'A planner wants a thick mould on a small press, and the tonnage fits. Ask about mould height and tie bar spacing.'),
  },

  'eng.moulding.electric.multi': {
    shape: 'turntable',
    name: L('2K op een draaitafel', 'Two-shot on a turntable'),
    own: true,
    alt: L('Een draaitafel van boven: links wordt de harde greep gespoten, rechts komt er een zachte laag omheen.', 'A turntable seen from above: on the left the hard handle is shot, on the right a soft layer goes around it.'),
    draw: { first: L('harde PP-greep', 'hard PP grip'), second: L('zachte laag TPE', 'soft TPE layer'), turn: L('halve slag', 'half turn'), table: L('draaitafel met de matrijs', 'turntable with the mould') },
    parts: [
      P('Eerste shot', 'First shot', 'De eerste spuitunit maakt de harde PP-greep.', 'The first injection unit makes the hard PP grip.'),
      P('Draaien', 'Turning', 'De draaitafel met de matrijs draait een halve slag, met de greep er nog in.', 'The turntable with the mould makes a half turn, with the grip still inside.'),
      P('Tweede shot', 'Second shot', 'De tweede spuitunit spuit de zachte laag TPE om de greep heen.', 'The second injection unit puts the soft TPE layer around the grip.'),
    ],
    work: L('Een klant wil een greep met zachte rand. Vraag of 2K op één pers loont tegenover twee matrijzen plus een montagestap.', 'A customer wants a grip with a soft edge. Ask whether two-shot on one press pays off against two moulds plus an assembly step.'),
  },

  'eng.moulding.materials.regrind': {
    shape: 'loop',
    name: L('Maalgoed gaat rond', 'Regrind goes round'),
    own: true,
    alt: L('Een kringloop: pers, aanspuiting, maalmolen en trechter, met pijlen terug naar de pers.', 'A loop: press, sprue, grinder and hopper, with arrows back to the press.'),
    draw: { steps: [L('pers', 'press'), L('aanspuiting en afkeur', 'sprue and rejects'), L('maalmolen', 'grinder'), L('trechter', 'hopper')] },
    parts: [
      P('Aanspuiting en afkeur', 'Sprue and rejects', 'Kunststof die niet in een goed product zit, maar wel opnieuw gesmolten kan worden.', 'Plastic that is not in a good part, but can be melted again.'),
      P('Maalmolen', 'Grinder', 'Vermaalt die kunststof tot maalgoed, dat met nieuwe korrels in de trechter gaat.', 'Grinds that plastic into regrind, which goes back into the hopper with new pellets.'),
      P('Grens', 'Limit', 'Bij elke keer opsmelten knappen de lange moleculen wat af. Daarom begrenzen klanten het aandeel.', 'Every remelt snaps the long molecules a little. That is why customers cap the share.'),
    ],
    work: L('Een productieleider wil meer maalgoed bijmengen. Vraag welk maximum de klant toestaat en hoe iemand de mengverhouding vastlegt en controleert.', 'A production manager wants to blend in more regrind. Ask what maximum the customer allows and how someone records and checks the ratio.'),
  },

  'eng.moulding.drying.damage': {
    shape: 'chains',
    name: L('Water knipt ketens', 'Water cuts the chains'),
    own: true,
    alt: L('Boven lange golvende moleculen, onder dezelfde moleculen in korte stukjes met waterdruppels op de breuken.', 'On top long wavy molecules, below the same molecules in short pieces with water drops at the breaks.'),
    draw: { dry: L('droog gesmolten', 'melted dry'), wet: L('nat gesmolten', 'melted wet'), water: L('water', 'water'), cuts: 3 },
    parts: [
      P('Droog gesmolten', 'Melted dry', 'De lange moleculen blijven heel. Daardoor is het product taai.', 'The long molecules stay whole. That makes the part tough.'),
      P('Water in de smelt', 'Water in the melt', 'In PC, PET en PBT knipt water de lange ketens door. Dat heet hydrolyse.', 'In PC, PET and PBT water cuts the long chains. That is called hydrolysis.'),
      P('Nat gesmolten', 'Melted wet', 'Het product kan er perfect uitzien en toch bros zijn. Geen instelling lost dat op.', 'The part can look perfect and still be brittle. No setting fixes that.'),
    ],
    work: L('Er komen klachten over brosse PC-klemmen die er goed uitzien. Vraag eerst naar de droger: hoeveel vocht zat er in de korrels?', 'Complaints come in about brittle PC clips that look fine. Ask about the dryer first: how much moisture was in the pellets?'),
  },

  'eng.moulding.diagnose.fillstudy': {
    shape: 'shortshots',
    name: L('De vulstudie', 'The fill study'),
    own: true,
    alt: L('Vier keer dezelfde plaat met een gat, steeds voller: 50, 70, 90 en 95 procent. Achter het gat komen twee fronten samen.', 'Four times the same plate with a hole, fuller each time: 50, 70, 90 and 95 percent. Behind the hole two fronts meet.'),
    draw: { steps: [50, 70, 90, 95], weld: L('bindnaad', 'weld line'), gate: L('aanspuitpunt', 'gate') },
    parts: [
      P('Stappen', 'Steps', 'Elk plaatje is een eigen short shot: 50, 70, 90 en 95 % vol.', 'Each picture is a short shot of its own: 50, 70, 90 and 95% full.'),
      P('Vloeifront', 'Flow front', 'De voorkant van de stromende kunststof. Op een rij zie je hoe hij door de holte loopt.', 'The leading edge of the flowing plastic. Side by side you see how it moves through the cavity.'),
      P('Bindnaad', 'Weld line', 'Waar twee stromen na het gat weer samenkomen. Daar kan ook lucht opgesloten raken.', 'Where two streams join again past the hole. Air can get trapped there too.'),
    ],
    work: L('Een klant klaagt over een zwakke naad bij een gat. Vraag om een vulstudie, zodat je ziet waar de twee stromen samenkomen.', 'A customer complains about a weak seam near a hole. Ask for a fill study, so you see where the two streams meet.'),
  },

  // Fast rise at compression, a level stretch while holding, decay after the gate freezes (opened 29 December 2026): https://pmc.ncbi.nlm.nih.gov/articles/PMC9920048
  'eng.moulding.defectdata.sensor': {
    shape: 'curve',
    name: L('De holtedrukcurve', 'The cavity pressure curve'),
    own: true,
    by: L('Een schets: let op de vorm, niet op de maten', 'A sketch: read the shape, not the sizes'),
    alt: L('Een lijn van de druk in de holte tegen de tijd: snel omhoog bij het vullen, een top bij het nadrukken, dan omlaag bij het koelen.', 'A line of cavity pressure against time: up fast during filling, a peak during holding, then down during cooling.'),
    draw: { x: L('tijd', 'time'), y: L('holtedruk', 'cavity pressure'), line: [[0, 0], [20, 8], [30, 22], [38, 74], [44, 86], [55, 82], [66, 74], [82, 32], [100, 6]], zones: [{ to: 40, label: L('vullen', 'filling') }, { to: 66, label: L('nadrukken', 'holding') }, { to: 100, label: L('koelen', 'cooling') }] },
    parts: [
      P('Vullen', 'Filling', 'De kunststof stroomt de holte in; tegen het eind loopt de druk snel op.', 'The plastic flows into the cavity; near the end pressure rises fast.'),
      P('Nadrukken', 'Holding', 'De pers perst bij, om de krimp te compenseren.', 'The press keeps pushing material in, to make up for shrinkage.'),
      P('Koelen', 'Cooling', 'De druk zakt terwijl het product stolt.', 'Pressure falls while the part solidifies.'),
    ],
    work: L('Lijkt de machinedata gelijk, maar de producten niet? Vraag of er een holtedruksensor zit en vergelijk de curve van goede en foute shots.', 'The machine data looks the same but the parts do not? Ask whether there is a cavity pressure sensor and compare good and bad shots.'),
  },

  // Viscosity falls, then levels off; pick the fill speed on the level part (opened 29 December 2026): https://protolabs.com/en-gb/resources/white-papers/scientific-moulding-helps-ensure-repeatable-part-function
  'eng.moulding.scientific.viscosity': {
    shape: 'curve',
    name: L('De viscositeitscurve', 'The viscosity curve'),
    own: true,
    by: L('Een schets: let op de vorm, niet op de maten', 'A sketch: read the shape, not the sizes'),
    alt: L('Een kromme van de viscositeit tegen de vulsnelheid: eerst steil omlaag, dan bijna vlak.', 'A curve of viscosity against fill speed: first falling steeply, then almost flat.'),
    draw: { x: L('vulsnelheid', 'fill speed'), y: L('viscositeit', 'viscosity'), line: [[2, 96], [10, 66], [20, 44], [32, 30], [48, 22], [66, 18], [84, 16], [100, 15]], zones: [{ to: 38, label: L('steil', 'steep') }, { to: 100, label: L('vlak', 'flat') }] },
    parts: [
      P('Steil deel', 'Steep part', 'Bij lage snelheid verandert de viscositeit sterk. Een klein verschil in vullen telt zwaar.', 'At low speed viscosity changes a lot. A small difference in filling weighs heavily.'),
      P('Vlak deel', 'Flat part', 'De viscositeit blijft hier bijna gelijk. Een iets andere partij korrels vult dan hetzelfde.', 'Viscosity stays about the same here. A slightly different batch of pellets then fills alike.'),
      P('Vulsnelheid', 'Fill speed', 'Kies er een op het vlakke deel en leg hem vast.', 'Pick one on the flat part and fix it.'),
    ],
    work: L('Een nieuwe partij korrels vult anders. Vraag op welk deel van de curve de snelheid staat: steil of vlak?', 'A new batch of pellets fills differently. Ask where on the curve the speed sits: steep or flat?'),
  },

  // Loss per section, at most about 80% of the press maximum (Kulkarni, opened 29 December 2026): https://ulprospector.ul.com/1207/pe-plastic-pressure-drop/
  'eng.moulding.scientific.pressure': {
    shape: 'stackbar',
    name: L('De drukvalstudie', 'The pressure loss study'),
    own: true,
    by: L('Een voorbeeld: elke matrijs verdeelt de druk anders', 'An example: every mould shares out the pressure differently'),
    alt: L('Een kolom druk opgebouwd uit spuitmond, verdeelkanaal, aanspuitpunt en product, onder de lijn van 80 procent en de lijn van het maximum.', 'A column of pressure built from nozzle, runner, gate and part, below the 80 percent line and the maximum line.'),
    draw: { parts: [{ share: 12, label: L('spuitmond', 'nozzle') }, { share: 30, label: L('verdeelkanaal', 'runner') }, { share: 10, label: L('aanspuitpunt', 'gate') }, { share: 22, label: L('product', 'part') }], limit: 80, max: L('maximum van de pers', 'press maximum'), rule: L('grens van 80 %', 'the 80% limit') },
    parts: [
      P('De delen', 'The sections', 'Spuitmond, verdeelkanaal, aanspuitpunt en product kosten elk een stuk druk.', 'Nozzle, runner, gate and part each cost a slice of pressure.'),
      P('Grens van 80 %', 'The 80% limit', 'Blijft de stapel eronder, dan houdt de pers snelheid als het materiaal verandert.', 'If the stack stays below, the press keeps its speed when the material changes.'),
      P('Drukbegrensd', 'Pressure limited', 'Kom je dicht bij het maximum van de pers, dan krijg je short shots bij elke schommeling.', 'Get close to the press maximum and you get short shots at every variation.'),
    ],
    work: L('Short shots na een materiaalwissel: vraag welk deel de meeste druk kost, voordat iemand aan de pers draait.', 'Short shots after a material change: ask which section costs most pressure before anyone adjusts the press.'),
  },

  // Gate freeze: the weight rises with holding time until the gate is frozen; the lesson's own study, our drawing.
  'eng.moulding.scientific.gate': {
    shape: 'curve',
    name: L('De gate-freeze-studie', 'The gate freeze study'),
    own: true,
    by: L('Een schets: let op de vorm, niet op de maten', 'A sketch: read the shape, not the sizes'),
    alt: L('Productgewicht tegen nadruktijd: de lijn stijgt en loopt daarna vlak, omdat het aanspuitpunt dicht is.', 'Part weight against holding time: the line climbs and then stays level, because the gate has frozen shut.'),
    draw: { x: L('nadruktijd', 'holding time'), y: L('gewicht', 'weight'), line: [[4, 24], [20, 52], [36, 68], [52, 76], [64, 77], [80, 77], [98, 77]], zones: [{ to: 52, label: L('stijgt', 'rises') }, { to: 100, label: L('vlak', 'flat') }] },
    parts: [
      P('Stijgt', 'Rises', 'Zolang het aanspuitpunt open is, perst de nadruk er nog kunststof bij.', 'While the gate is open, holding pressure still pushes more plastic in.'),
      P('Vlak', 'Flat', 'Het aanspuitpunt is bevroren. Langer nadrukken voegt niets meer toe.', 'The gate has frozen. Holding for longer adds nothing more.'),
      P('Instellen', 'Setting', 'Zet de nadruktijd iets voorbij het punt waar de lijn vlak wordt.', 'Set the holding time a little past the point where the line levels off.'),
    ],
    work: L('Staat er een nadruktijd op de instelkaart zonder uitleg? Vraag of iemand producten gewogen heeft, en bij welke tijd het gewicht vlak werd.', 'A holding time on the setup sheet with no reason? Ask whether anyone weighed parts, and at what time the weight levelled off.'),
  },

  // Rib at 40 to 60% of the wall (the lesson); guides give at most 60% (search of 29 December 2026).
  'eng.moulding.newmould.dfm': {
    shape: 'ribsink',
    name: L('Ribben en inzakken', 'Ribs and sink marks'),
    own: true,
    alt: L('Twee wanden met een rib: bij een dikke rib zit er een kuil aan de andere kant, bij een dunne niet.', 'Two walls with a rib: a thick rib leaves a dent on the far side, a thin one does not.'),
    draw: { thick: 1, thin: 0.5, sink: L('inzakken', 'sink'), thickName: L('dikke rib', 'thick rib'), flat: L('vlak', 'flat'), thinName: L('dunne rib', 'thin rib') },
    parts: [
      P('Dikke rib', 'Thick rib', 'Waar rib en wand samenkomen koelt veel kunststof traag. Die trekt een kuil.', 'Where rib meets wall a lot of plastic cools slowly. It pulls a dent.'),
      P('Dunne rib', 'Thin rib', 'Met 40 tot 60 % van de wanddikte blijft de andere kant vlak.', 'At 40 to 60% of the wall thickness the far side stays flat.'),
      P('Waarom nu', 'Why now', 'Een rib aanpassen kost weinig op tekening en veel in gehard staal.', 'Changing a rib costs little on a drawing and a lot in hardened steel.'),
    ],
    work: L('Een ontwerper tekent een stevige dikke rib onder een zichtvlak. Vraag in de DFM naar de dikte tegenover de wand.', 'A designer draws a stiff thick rib under a visible face. In the DFM review, ask about its thickness against the wall.'),
  },
};
