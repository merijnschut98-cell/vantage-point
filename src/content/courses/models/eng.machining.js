// Model cards of eng.machining: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The drawings and their numbers are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  // "On the Art of Cutting Metals", Transactions of the ASME vol. 28: New York meeting of 1906, title page and copyright 1907.
  'eng.machining.toollife.taylor': {
    shape: 'taylor',
    name: L('De Taylorkromme', 'The Taylor curve'),
    by: L('F.W. Taylor, voorgedragen in december 1906 en gepubliceerd in 1907', 'F.W. Taylor, presented in December 1906 and published in 1907'),
    source: 'https://archive.org/details/transactionsof28amer',
    alt: L('Een dalende kromme: standtijd tegen snijsnelheid. Bij 160 m/min 49 minuten, bij 200 m/min 20 en bij 240 m/min 10.', 'A falling curve: tool life against cutting speed. At 160 m/min 49 minutes, at 200 m/min 20 and at 240 m/min 10.'),
    draw: { n: 0.25, speed: 200, life: 20, marks: [160, 200, 240], from: 150, to: 260, x: L('snijsnelheid (m/min)', 'cutting speed (m/min)'), y: L('standtijd (min)', 'tool life (min)') },
    parts: [
      P('De kromme', 'The curve', 'Naar rechts snijd je sneller. Hoe hoger een punt ligt, hoe langer de snijkant meegaat.', 'To the right you cut faster. The higher a point, the longer the edge lasts.'),
      P('V en T', 'V and T', 'V is de snijsnelheid (m/min). T is de standtijd (min): de minuten dat echt gesneden wordt.', 'V is the cutting speed (m/min). T is the tool life (min): the minutes of actual cutting.'),
      P('n en C', 'n and C', 'Dit zijn vaste getallen voor één gereedschap op één materiaal. Hier is n = 0,25 en C = 423.', 'These are fixed numbers for one tool on one material. Here n = 0.25 and C = 423.'),
    ],
    work: L('Een planner wil van 200 naar 240 m/min. Lees af dat de standtijd van 20 naar ongeveer 10 minuten zakt, en vraag of de kortere snijtijd dat waard is.', 'A planner wants to go from 200 to 240 m/min. Read off that tool life drops from 20 to about 10 minutes, and ask whether the shorter cutting time is worth it.'),
  },

  // Cost per unit against cutting speed: tool wear and tool life slides of King Saud University, figure 4.5
  // (https://faculty.ksu.edu.sa/sites/default/files/5_-_a_-_tool_wear_and_tool_life_dr_saqib.pdf).
  'eng.machining.toolcost.levers': {
    shape: 'toolopt',
    name: L('De economische snijsnelheid', 'The economic cutting speed'),
    by: L('Rekenmodel uit de verspaningsleer; eigen tekening met voorbeeldcijfers', 'A model from machining theory; our own drawing with example figures'),
    source: 'https://faculty.ksu.edu.sa/sites/default/files/5_-_a_-_tool_wear_and_tool_life_dr_saqib.pdf',
    alt: L('Kosten per stuk tegen snijsnelheid: machinetijd daalt, wissels en gereedschap stijgen. Het totaal is het laagst bij € 1,23.', 'Cost per part against cutting speed: machine time falls, changes and tool cost rise. The total is lowest at € 1.23.'),
    draw: {
      n: 0.25, speed: 200, life: 25, cut: 1, rate: 60, change: 2, edge: 4, from: 140, to: 340, x: L('snijsnelheid', 'cutting speed'), y: L('kosten per stuk', 'cost per part'),
      machine: L('machinetijd', 'machine time'), swap: L('wissels', 'changes'), tool: L('gereedschap', 'tool cost'), total: L('totaal', 'total'), best: L('laagst', 'lowest'),
    },
    parts: [
      P('Machinetijd', 'Machine time', 'Sneller snijden maakt de snijtijd per stuk korter, dus deze lijn daalt.', 'Cutting faster shortens the cutting time per part, so this line falls.'),
      P('Wissels en gereedschap', 'Changes and tools', 'Bij meer snelheid slijt een snijkant sneller, dus je wisselt en koopt vaker.', 'At higher speed an edge wears faster, so you change and buy more often.'),
      P('Totaal', 'Total', 'De dikke lijn telt de drie op. Haar laagste punt is de economische snijsnelheid.', 'The thick line adds up the three. Its lowest point is the economic cutting speed.'),
    ],
    work: L('Een insteller draait uit gewoonte heel rustig: links op de dikke lijn. Vraag wat een snijkant kost en hoe lang wisselen duurt. Daarmee rekent de engineer uit of sneller goedkoper is.', 'A setter runs very gently out of habit: on the left of the thick line. Ask what an edge costs and how long a change takes. The engineer then works out whether faster is cheaper.'),
  },

  'eng.machining.holequality.tol': {
    shape: 'tolzone',
    name: L('De ronde tolerantiezone', 'The round tolerance zone'),
    own: true,
    alt: L('Een vierkant met daarin een cirkel rond de exacte plek; een gat in de hoek zit binnen het vierkant maar buiten de cirkel.', 'A square with a circle inside around the exact spot; a hole in the corner is inside the square but outside the circle.'),
    draw: { square: L('vierkant ±0,05', 'square ±0.05'), round: L('cirkel Ø0,1', 'circle Ø0.1'), exact: L('exacte plek', 'exact spot'), hole: L('gat in de hoek', 'hole in the corner') },
    parts: [
      P('Exacte plek', 'Exact spot', 'Staat op de tekening als maat in een rechthoekje, zonder eigen tolerantie.', 'Shown on the drawing as a boxed dimension, without a tolerance of its own.'),
      P('Cirkel Ø0,1', 'Circle Ø0.1', 'De as van het gat moet binnen deze cilinder liggen, gemeten vanaf de referentievlakken.', 'The hole axis must lie inside this cylinder, measured from the datums.'),
      P('Vierkant ±0,05', 'Square ±0.05', 'Met losse ± maten zou een gat in de hoek goed lijken, terwijl de cirkel het afkeurt.', 'With separate ± dimensions a hole in the corner looks fine, while the circle rejects it.'),
    ],
    work: L('Zie je ±0,05 naast een positietolerantie op de tekening, vraag dan welke geldt en waar de datums zitten.', 'If you see ±0.05 beside a position tolerance on the drawing, ask which one applies and where the datums are.'),
  },

  // HSS loses its hardness at about 600 °C, carbide is used up to about 900 °C (opened 29 December 2026): https://en.wikipedia.org/wiki/Cutting_tool_material
  'eng.machining.toolbasics.material': {
    shape: 'hothard',
    name: L('Hard blijven als het heet is', 'Staying hard when hot'),
    own: true,
    by: L('Een schets: HSS geeft rond 600 °C op, hardmetaal veel later', 'A sketch: HSS gives way around 600 °C, carbide much later'),
    alt: L('Twee lijnen van hardheid tegen temperatuur: HSS zakt eerder weg dan hardmetaal.', 'Two lines of hardness against temperature: HSS gives way sooner than carbide.'),
    draw: { x: L('hitte', 'heat'), y: L('hardheid', 'hardness'), hss: L('HSS', 'HSS'), carbide: L('hardmetaal', 'carbide') },
    parts: [
      P('HSS', 'HSS', 'Taai en makkelijk te slijpen, maar verliest zijn hardheid als de snijkant heet wordt.', 'Tough and easy to grind, but loses hardness when the edge gets hot.'),
      P('Hardmetaal', 'Carbide', 'Blijft langer hard bij hitte, dus je kunt veel sneller snijden.', 'Stays hard longer in heat, so you can cut much faster.'),
      P('Keerzijde', 'Downside', 'Hardmetaal is bros: bij een onstabiele opspanning brokkelt de rand af.', 'Carbide is brittle: with a shaky setup the edge chips.'),
    ],
    work: L('Wil iemand HSS vervangen door hardmetaal? Vraag of de machine en opspanning stijf genoeg zijn voor die hogere snelheid.', 'Someone wants carbide instead of HSS? Ask whether machine and clamping are stiff enough for the higher speed.'),
  },

  'eng.machining.quality.ra': {
    shape: 'profile',
    name: L('Ra: de gemiddelde oneffenheid', 'Ra: the average roughness'),
    own: true,
    alt: L('Twee zaagtandachtige oppervlakken met een middellijn: ruw na voordraaien, glad na slijpen.', 'Two jagged surfaces with a mean line: rough after rough turning, smooth after grinding.'),
    draw: { heights: [0, 3, -2, 4, -3, 2, -4, 3, -1, 4, -3, 1], fine: 0.25, rough: L('na voordraaien', 'after rough turning'), smooth: L('na slijpen', 'after grinding'), mean: L('middellijn', 'mean line') },
    parts: [
      P('Middellijn', 'Mean line', 'De lijn midden door de pieken en dalen.', 'The line through the middle of the peaks and valleys.'),
      P('Ra', 'Ra', 'De gemiddelde afstand van het oppervlak tot die lijn, in µm.', 'The average distance from the surface to that line, in µm.'),
      P('Kosten', 'Cost', 'Na voordraaien 3,2 tot 6,3; na slijpen 0,2 tot 0,8. Een lage Ra vraagt een extra bewerking.', 'After rough turning 3.2 to 6.3; after grinding 0.2 to 0.8. A low Ra needs an extra operation.'),
    ],
    work: L('Staat er Ra 0,8 op een vlak waar niets afdicht of draait? Vraag de ontwerper of 1,6 of 3,2 ook mag.', 'Ra 0.8 on a face that seals and turns nothing? Ask the designer whether 1.6 or 3.2 will do.'),
  },

  'eng.machining.metrology.res': {
    shape: 'repeats',
    name: L('Afleesstap en spreiding', 'Display step and spread'),
    own: true,
    alt: L('Acht metingen van hetzelfde stuk als stippen: de uitlezing heeft fijne stappen, maar de stippen liggen ver uiteen.', 'Eight readings of the same piece as dots: the display has fine steps, but the dots lie far apart.'),
    draw: { values: [-2, -1, -1, 0, 1, 1, 2, 3], title: L('zelfde stuk, 8 keer gemeten', 'same piece, measured 8 times'), spread: L('tot 0,005 mm', 'up to 0.005 mm'), step: L('0,001 mm', '0.001 mm') },
    parts: [
      P('De stippen', 'The dots', 'Elke stip is één meting: zelfde stuk, 8 keer gemeten, met dezelfde meter.', 'Each dot is one reading: same piece, measured 8 times, with the same gauge.'),
      P('Resolutie', 'Resolution', 'De stap van de uitlezing is 0,001 mm: zo klein is het kleinste verschil dat de meter toont.', 'The display step is 0.001 mm: the smallest difference the gauge shows.'),
      P('Spreiding', 'Spread', 'De metingen liggen tot 0,005 mm uit elkaar. Dat zegt veel meer dan de cijfers.', 'The readings lie up to 0.005 mm apart. That says far more than the digits.'),
    ],
    work: L('Een leverancier rapporteert drie decimalen. Vraag hoe vaak een stuk is nagemeten en hoe ver die waarden uit elkaar lagen.', 'A supplier reports three decimals. Ask how often a piece was measured again and how far apart the values were.'),
  },

  'eng.machining.fixtures.error': {
    shape: 'tiltchip',
    name: L('Een spaan onder het werkstuk', 'A chip under the part'),
    own: true,
    alt: L('Een werkstuk ligt scheef op een spaan en wordt vlak gefreesd. Los op tafel is het aan de spaankant dunner.', 'A part lies askew on a chip and is milled level. Flat on the table it is thinner on the chip side.'),
    draw: { in: L('in de mal', 'in the fixture'), chip: L('spaan', 'chip'), out: L('na het lossen', 'after unclamping'), skew: L('dunner aan de spaankant', 'thinner on the chip side') },
    parts: [
      P('Spaan', 'Chip', 'Een spaan onder één kant tilt het werkstuk op, dus het ligt scheef in de mal.', 'A chip under one side lifts the part, so it lies askew in the fixture.'),
      P('Frees', 'Cutter', 'De machine snijdt recht ten opzichte van zichzelf, niet ten opzichte van de onderkant.', 'The machine cuts level with itself, not with the part base.'),
      P('Resultaat', 'Result', 'Los is het werkstuk dunner aan de spaankant: het vlak staat scheef. Dat verschilt per opspanning.', 'After unclamping it is thinner on the chip side: a skew face. It differs per setup.'),
    ],
    work: L('Verschilt een maat tussen opspanningen maar niet binnen één? Vraag naar spanen, aanslagen en bekken.', 'A dimension differs between setups but not within one? Ask about chips, stops and jaws.'),
  },

  // The 3-2-1 principle as the lesson gives it; our drawing, the block unfolded into its three datum faces.
  'eng.machining.fixtures.dof': {
    shape: 'datums321',
    name: L('Het 3-2-1-principe', 'The 3-2-1 principle'),
    own: true,
    alt: L('Drie vlakken van een blok uitgeklapt: drie steunpunten onder het hoofdvlak, twee op de zijkant en één op het eind.', 'Three faces of a block folded out: three support points under the main face, two on the side and one on the end.'),
    draw: { main: L('A: onderkant', 'A: underside'), side: L('B: zijkant', 'B: side'), end: L('C: eind', 'C: end'), sum: L('3 + 2 + 1 = 6 bewegingen vast', '3 + 2 + 1 = 6 movements stopped') },
    parts: [
      P('A: onderkant', 'A: underside', 'Drie punten: het blok kan niet meer omhoog of omlaag schuiven en niet meer kantelen.', 'Three points: the block can no longer slide up or down, or tip.'),
      P('B: zijkant', 'B: side', 'Twee punten: stopt één schuifrichting en het draaien op de tafel.', 'Two points: stops one sliding direction and turning on the table.'),
      P('C: eind', 'C: end', 'Eén punt stopt de laatste schuifrichting. Samen: 3 + 2 + 1 = 6 bewegingen vast.', 'One point stops the last slide. Together: 3 + 2 + 1 = 6 movements stopped.'),
      P('Klemmen', 'Clamping', 'De klem duwt naar de punten toe, nooit de lucht in.', 'The clamp pushes towards the points, never into empty space.'),
    ],
    work: L('Zie je een klem die duwt op een plek zonder steunpunt eronder? Vraag of het werkstuk daar niet doorbuigt.', 'See a clamp pressing where there is no support point underneath? Ask whether the part bends there.'),
  },
};
