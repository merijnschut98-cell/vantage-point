// eng.drawings (EN): Drawings and control, 4 topics × 4 levels: reading a technical drawing, tolerances and GD&T, P&IDs and schematics, control loops and PID.
export default {
  lessons: [
    // Topic: Reading a technical drawing
    {
      id: 'eng.drawings.views',
      gist: 'A part is drawn in views, sections and details; read the dimensions and never measure with a ruler on a printout.',
      title: 'Reading a technical drawing',
      pre: [
        {
          q: 'You pick up a drawing that lies next to a machine. Where do you look first to know which version you are holding?',
          options: [
            'At the largest view, usually the front view',
            'At the dimension that may deviate least',
            'At the revision letter in the box bottom right',
            'At the date on which the drawing was printed',
          ],
          answer: 'At the revision letter in the box bottom right',
          why: 'That box is called the title block. Compare the letter with the latest version in the system. The print date says nothing, as you can print an old version today too. Working to an old version is a well-known cause of scrap.',
        },
      ],
      parts: [
        {
          id: 'projection',
          title: 'Views and projection',
          model: { id: 'eng.drawings.views.projection', after: 0 },
          teach: [
            'A part is shown in orthographic views: flat, straight-on pictures from the front, top and side, each looking from one direction, without perspective.\n\nEurope uses first-angle projection, the US third-angle; both are valid. A small cone symbol in the title block, the box at the bottom right of the drawing, says which. Mix them up and you mirror the part: the top view sits below the front view in first angle, above it in third angle.',
          ],
          why: [
            'A view is the part projected onto a flat plane. Europe puts that plane behind the part, the US in front of it, like the wall of a glass box. That moves the top view to a different place.',
          ],
          simpler: [
            'Think of the shadow of a chair on a wall. A shadow is flat and shows only one side. A view is a flat shadow of the part too, from the front, from above or from the side. Which rule decides where each one goes on the sheet is shown by a symbol on the drawing.',
          ],
          ask: ['r2'],
        },
        {
          id: 'section',
          title: 'Section, detail, isometric',
          teach: [
            'A section view shows the inside: an imaginary cut along a line marked A-A with arrows. Hatching, thin diagonal lines, marks the material the cut passes through.\n\nA detail view enlarges a small area, for example “Detail B, scale 5:1”. An isometric view, the 3D-looking picture in a corner, is there for orientation only; you never take dimensions from it.',
          ],
          why: [
            'A section is an imaginary saw cut: the front piece is taken away and you look into the gap. Only what the cut touches is solid material, so only that gets hatching. Hollow spaces stay empty.',
          ],
          simpler: [
            'Think of a loaf of bread you cut open. On the cut face you see what it is like inside, while the crust stays on the outside. A section does that with the part: you look at what is under the outside, and the material that was cut gets thin diagonal lines.',
          ],
          ask: ['r1'],
        },
        {
          id: 'scale',
          title: 'Scale and dimensions',
          teach: [
            'Scale says how big the drawing is compared with the real part: 1:2 means drawn at half size, 2:1 at double size.\n\nNever measure off a print with a ruler: paper stretches and prints get shrunk to fit. Read the dimensions, the numbers on the drawing. Many drawings say it outright: “do not scale”.\n\nThe paper itself is neatly designed: A0 is as good as 1 m², and each next size is half of it. So an A4 sheet is one sixteenth of a square metre.',
          ],
          why: [
            'A big part does not fit a sheet at full size, so the drawing is shrunk or enlarged. The scale says by how much. A print can shrink or stretch too, so only the number on the drawing is reliable.',
          ],
          simpler: [
            'Think of the floor plan of a house. A room does not fit on a sheet at real size, so everything is drawn smaller and the scale says how much smaller. Still, you read the number written next to it and do not reach for a ruler, because a print can shrink.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'stamp',
          title: 'Title block and version control',
          teach: [
            'The title block, bottom right, is where you start: part number, name, material, scale, projection symbol, the general tolerance, drawn, checked and approved by, and the revision letter. The revision table lists what changed in each revision and when.\n\nThe general tolerance covers every dimension without its own tolerance. With general tolerance class m (medium), a 50 mm dimension may for example be 49.7 to 50.3 mm.',
            'What goes wrong is rarely reading; it is version control. An old print in a plastic sleeve at the machine beats any procedure. Good plants show drawings on a screen, pulled from the PDM system (the database that holds the released drawings).\n\nEngineers now argue about dropping 2D drawings for a 3D model that carries its own tolerances. A sharp question: when a revision is released, how do the old prints leave the floor?',
          ],
          why: [
            'A drawing has many dimensions, and not every one can carry its own tolerance. So one rule covers all dimensions without a tolerance, in a fixed place where you always look first: the title block.',
            'A print is a copy of one moment. When the drawing changes later, the copy stays the same and goes out of date without showing it. Only a screen that pulls from the archive is always current.',
          ],
          simpler: [
            'Think of the plate on the back of a washing machine with the type, the number and the rules. Everything you need to know about the machine is in one fixed place. The title block of a drawing is such a plate: number, material, scale and the rule for dimensions without a tolerance of their own.',
            'Think of a printed road map in your car. When the map was printed everything was right, but a new roundabout is not on it. An old print is the same: the drawing has changed since, but the print does not show it. A screen with the latest version does not have that problem.',
          ],
          example: {
            kind: 'worked',
            text: 'Drawing 4711-203, bracket, S235 steel (a common structural steel), scale 1:1, general tolerance class m, revision C. The revision table: rev B (March 2024) changed hole Ø8.5 to Ø9; rev C (January 2025) changed the bend radius from R2 to R3.\n\nAt the press brake, the machine that bends sheet metal, the setter works from a printed rev B kept in a plastic sleeve. Result: 400 brackets with R2 bends, rejected at the customer.\n\nThe fix is not “be more careful”: it’s drawings on a screen at the machine, pulled from the PDM system, so only the current revision exists on the floor.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What engineers say: “Which rev are you working from? Because the R3 came in with rev C and that print says B.”',
      recall: [
        {
          q: 'A bracket drawing at scale 1:2 gives no dimension for the distance between two holes. A colleague wants to lay a ruler on the printout and convert the reading with the scale. Why is that unreliable?',
          options: [
            'A ruler shows real millimetres, so the scale is already built into the number',
            'The printout is not an exact copy, so the scale on it can be slightly off',
            'At scale 1:2 half of the part is drawn, so the reading is incomplete',
            'The revision on the printout may be old, so the scale can no longer be trusted',
          ],
          answer: 'The printout is not an exact copy, so the scale on it can be slightly off',
          hint: 'Think about what a ruler measures: the line on the paper or the part itself?',
          why: 'A print is a copy that can shrink or stretch, so a ruler reading is only as good as the paper. Read the dimension, and when it is missing, ask the designer.',
        },
        {
          q: 'On a drawing, part of the component is filled with thin diagonal lines. What does that mean?',
          options: [
            'Material still has to come off there',
            'The material is drawn as cut through there',
            'It is welded on both sides there',
            'That part is hidden behind something else',
          ],
          answer: 'The material is drawn as cut through there',
          why: 'The drafter pretends the part has been sawn through, so you can look inside. Where the saw goes through material, there are slanted lines: the hatching. A cavity stays white, as there is nothing to saw through. A hidden edge you draw with dashes.',
        },
        {
          q: 'A supplier gets an American drawing. He does not look at the cone symbol and reads the views as if it were a European drawing. He copies all dimensions correctly. What goes wrong?',
          options: [
            'The part is made as a mirror image',
            'The part is made in inches',
            'The part is made at half its size',
            'The part is made from an old revision',
          ],
          answer: 'The part is made as a mirror image',
          why: 'In America the views stand in a different place than in Europe. If you mix that up, you take the top view for the bottom view. The dimensions are then right, but the part is mirrored and often does not fit. The symbol in the title block, the box bottom right, says which layout applies.',
        },
        {
          q: 'On a drawing one dimension does not say how much it may deviate. Where do you find what applies to it?',
          options: [
            'In the table of changes, at the latest version',
            'In the 3D picture of the part on the sheet',
            'At the dimension next to it, as that covers this one',
            'At the general tolerance in the box bottom right',
          ],
          answer: 'At the general tolerance in the box bottom right',
          why: 'The drafter writes one rule for all dimensions without their own limit, such as ISO 2768-m. It is in the title block, the box with the details. That way not every dimension needs a number. A neighbouring dimension says nothing about this one.',
        },
      ],
      practice: [
        {
          q: 'You are handed a technical drawing with these words and notes on it. What does each mean?',
          kind: 'match',
          pairs: [
            ['Section view', 'You look into the part along an imaginary cut'],
            ['Detail view', 'A small area of the part enlarged'],
            ['Isometric view', 'A 3D-looking picture, for orientation only'],
            ['Scale 2:1', 'The part is drawn at double size'],
          ],
          why: 'You use a detail when something is too small to read on the normal drawing. In a scale the drawing comes first: 2:1 is twice as big as real, 1:2 is half as big. Never measure in the 3D picture, because it distorts.',
        },
        {
          q: 'Bottom right on a drawing there is a box with details about the part: the title block. Which details do you find in it? Select all that apply.',
          kind: 'all',
          options: ['The material of the part', 'The price of the part', 'The scale of the drawing', 'The customer’s order number', 'The revision letter'],
          answers: ['The material of the part', 'The scale of the drawing', 'The revision letter'],
          why: 'Material, scale and revision letter belong to the part and stay the same for any order. The price and the order number change per customer or per time. So they are on the order and not on the drawing.',
        },
      ],
      situation: {
        scene: 'You’re at a sheet metal supplier after a customer complaint. The production manager says: “We built it exactly to drawing. Their drawing is wrong.”',
        ask: 'What do you ask first?',
        model: 'Which drawing number and revision did we build to, and which revision did the customer order against? Can we check the revision table together? If there’s a mismatch, the next question is how an old print ended up at the machine, and not whose fault it is.',
        rubric: [
          'Asks for drawing number and revision on both sides',
          'Checks the revision table rather than arguing',
          'Looks at the document control system, not at blame',
        ],
      },
      sayIt: 'Explain to a new operator in 60 seconds how to check that a drawing is the right one and where to find the key information.',
      terms: [
        { term: 'Section view', def: 'A view of an imaginary cut through the part, with hatching on cut material.' },
        { term: 'Title block', def: 'Box bottom right with part number, material, scale, tolerances and revision.' },
        { term: 'Revision', def: 'The version of a drawing; each change gets a new letter and a line in the table.' },
        { term: 'First-angle projection', def: 'European view layout; the top view sits below the front view.' },
        { term: 'Scale', def: 'Drawing size compared with real size: 1:2 is half size, 2:1 double.' },
        { term: 'General tolerance', def: 'The tolerance in the title block that applies to every dimension without its own.' },
      ],
    },
    {
      id: 'eng.drawings.assembly',
      gist: 'Every line type means something; the parts list on an assembly drawing gives quantity, part number and description per item number.',
      title: 'Lines, assembly drawings and the parts list',
      pre: [
        {
          q: 'On an assembly drawing, small circles with a number sit at the end of thin lines pointing at the parts. What are they for?',
          hint: 'A fitter has the sheet next to a bin of parts. What does the fitter need to know about each part besides where it goes?',
          options: [
            'They mark the points on the parts for a measuring machine',
            'They show where each weld goes on the frame',
            'They count the assembly steps in their order',
            'They link each part to its row in the parts list',
          ],
          answer: 'They link each part to its row in the parts list',
          why: 'In the parts list you look up the same number. There you read what the part is, how many you need and under which number to order it. That keeps the drawing itself empty enough to read.',
        },
      ],
      parts: [
        {
          id: 'lines',
          title: 'Line types',
          teach: [
            'Every line on a drawing means something. A thick continuous line is a visible edge. A thin dashed line is a hidden line: an edge behind material. A thin chain line, long dash and dot, is a centre line: the axis of a hole or shaft.\n\nThin continuous lines carry dimensions and hatching. A thin line with two dots between the dashes shows a neighbouring part or the far position of a moving part.',
          ],
          why: [
            'A drawing is one flat picture, and everything has to fit in it: visible edges, hidden edges, axes. The difference sits in the line itself, thick, dashed or chain, so it is clear without words.',
          ],
          simpler: [
            'Think of a paper craft sheet. You cut along the solid line and fold along the dotted line, and nobody needs to explain it. A drawing works the same way: thick, broken or with dots. That is how you read what is visible, what is hidden and where the centre of a hole is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'types',
          title: 'Part and assembly drawings',
          teach: [
            'A part drawing (also called a detail drawing) shows one part with every dimension you need to make it. An assembly drawing shows how parts go together. It has few dimensions, mostly the ones that matter after assembly.\n\nEach part gets an item number in a balloon: a small circle on a thin leader line. An exploded view pulls the parts apart along the direction they are assembled, which helps the people building it.',
          ],
          why: [
            'Whoever makes a part needs every dimension. Whoever fits it only wants to know how it fits. So each gets its own drawing, and the balloon with the item number links the two.',
          ],
          simpler: [
            'Think of the instructions of a wardrobe that comes in a box. The booklet shows how the parts go together and gives each part a number. How to saw a board is not in it. An assembly drawing is like that: it shows the fitting, not the making of the separate parts.',
          ],
          ask: ['r0'],
        },
        {
          id: 'list',
          title: 'The parts list',
          teach: [
            'The parts list is the table on the assembly drawing: item number, quantity, part number, description, and material or standard. A bought standard part has no drawing of its own; its standard name says it all, such as “ISO 4762 M8×25”: a socket head cap screw, M8 thread, 25 mm long.\n\nThe bill of materials (BOM) in the ERP system should match this list; the ERP planning system orders and kits from it, not from the paper.',
          ],
          why: [
            'An assembly consists of parts that keep coming back, like bolts and bearings. A table with quantities saves drawing or counting them. A standard part has a code that describes it fully, so it needs no drawing.',
          ],
          simpler: [
            'Think of a shopping list for a meal: beside the things on it, it says how many you need. The parts list works the same way. You do not have to describe a packet of pasta, the name on the packet says enough. A code for a bolt or bearing says exactly what it is, too.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'notes',
          title: 'Notes and staying in sync',
          teach: [
            'General notes apply to the whole drawing unless a dimension says otherwise: “all dimensions in mm”, “break sharp edges”, “unless otherwise specified”, a coating or heat treatment. An assembly drawing may add assembly instructions: a tightening torque, a thread glue, a check after assembly.\n\nRead the notes before you start. They are often where the expensive requirement hides, such as “all edges deburred” on 400 holes.',
            'The classic failure is not reading but syncing: the drawing gets a new revision, the BOM in the ERP does not, and the kit for assembly comes with the old screw. Balloon numbers reused after a change cause the same mess.\n\nA sharp question: who keeps the ERP BOM in line with the parts list on the drawing, and how many days after a revision is it updated?',
          ],
          why: [
            'A drawing is one sheet, and what applies to every dimension does not fit next to each one. So it is stated once in the general notes. Whoever skips them often misses the most expensive requirement.',
            'The drawing and the BOM are two copies of the same list, in two systems. When one changes, the other is wrong until someone updates it. That is why a change must update the ERP system too.',
          ],
          simpler: [
            'Think of the small print at the bottom of a rental contract. It applies to the whole contract unless an article says otherwise, and it often holds the clause that costs the most later. The notes on a drawing are like that: read them before anything else.',
            'Think of the contacts on your phone and a paper address book. When a friend moves and you change only one of them, you later call the old number. The drawing and the BOM are two such books: they have to be updated together.',
          ],
          example: {
            kind: 'worked',
            text: 'Assembly drawing 5520-100, bearing unit, rev D. Parts list: item 1 housing 5520-101, qty 1; item 2 shaft 5520-102, qty 1; item 3 ball bearing 6205-2RS, qty 2; item 4 circlip DIN 471 25×1.2, qty 2; item 5 screw ISO 4762 M8×25, qty 4.\n\nThis week’s order is 60 units: 120 bearings, 120 circlips and 60 × 4 = 240 screws. At the bench the fitter finds M8×20 screws in the kit: the ERP BOM still follows rev C, when the housing flange was thinner. The fix is a check in the change process: the ERP BOM is updated before a revision is released to the floor.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What fitters say: “Item five on the drawing says M8 by 25, the kit has twenties. Which one’s right, the paper or the system?”',
      recall: [
        {
          q: 'A fitter wants to know how two parts go together. A turner wants to know how big the hole in the housing will be. Which drawing does each take?',
          options: [
            'The fitter the part drawing, the turner the assembly drawing',
            'Both the assembly drawing, because it carries the dimensions',
            'Both the part drawing, because it shows the connections',
            'The fitter the assembly drawing, the turner the part drawing',
          ],
          answer: 'The fitter the assembly drawing, the turner the part drawing',
          why: 'An assembly drawing shows how parts go together and has few dimensions. A part drawing has every dimension you need to make the part.',
        },
        {
          q: 'On a drawing you see a thin line of loose dashes inside a part. What does that line show?',
          options: [
            'The centre of a hole or shaft',
            'An edge that sits behind material',
            'The outline of the part next to it',
            'A line that carries a dimension',
          ],
          answer: 'An edge that sits behind material',
          why: 'The dashes mean: this edge is there, but material is in front of it. For a centre line, dashes and dots take turns. A line with two dots each time shows a part that sits next to it.',
        },
        {
          q: 'You are going to put a machine together and want to know how many of each part you need. Where do you look?',
          options: [
            'In the general notes at the bottom of the sheet',
            'In the box with the scale and the revision letter',
            'In the parts list on the assembly drawing',
            'In a separate view, by counting the parts drawn',
          ],
          answer: 'In the parts list on the assembly drawing',
          why: 'The list gives the quantity, the number and a description per part. Counting in a view goes wrong: you do not see bolts at the back, and equal parts are sometimes drawn just once.',
        },
        {
          q: 'The parts list of a machine shows a bought ball bearing with the code 6205-2RS. The parts made in-house each have their own drawing with dimensions. What is needed for the bearing?',
          options: [
            'Nothing extra: with the code you order the right bearing',
            'A drawing of its own with dimensions and tolerances',
            'Separate drawings of the balls and the rings inside it',
            'A weld symbol on the drawing of the housing around it',
          ],
          answer: 'Nothing extra: with the code you order the right bearing',
          why: 'The dimensions of such a bearing are fixed in a standard. Any maker who supplies a 6205 uses the same outside dimensions. A drawing of your own would just be one more place for a mistake to creep in.',
        },
        {
          q: 'On the drawing of a machine each part has a number that points to a line in the parts list. Part 4 is dropped. The designer gives number 4 to a completely different part. What is the risk?',
          options: [
            'Old orders and notes with number 4 point to the wrong part',
            'The drawing is declared invalid by the drawing system',
            'The ordering system refuses the new list, as number 4 exists',
            'There is no risk, as the number just belongs to the drawing',
          ],
          answer: 'Old orders and notes with number 4 point to the wrong part',
          why: 'Someone in the warehouse reads “4” on an old list and picks the new part, or the other way round. So give a new part a new number and leave the old one empty.',
        },
      ],
      practice: [
        {
          q: 'A mechanic is going to put a pump together. He only has the assembly drawing with the parts list on it. What can he look up in that list? Select all that apply.',
          kind: 'all',
          options: [
            'The item number',
            'The price per part',
            'The quantity per assembly',
            'The order in which the parts are assembled',
            'The part number',
            'The description of the part',
          ],
          answers: ['The item number', 'The quantity per assembly', 'The part number', 'The description of the part'],
          why: 'The list says what goes in and how many. A price changes more often than the drawing and is kept by purchasing. The order in which you build is in the work instruction.',
        },
        {
          q: 'You build a machine from separate parts and work with the drawings and the parts list. What does each of these four do?',
          kind: 'match',
          pairs: [
            ['Item number', 'Links a part to its line in the list'],
            ['Exploded view', 'Pulls the parts apart in the direction of assembly'],
            ['BOM in the ERP', 'With this you order and collect the parts per order'],
            ['General note', 'Applies to the whole drawing unless a dimension says otherwise'],
          ],
          why: 'You read a number on the drawing and look it up in the list. How things slide together is shown in the exploded view. The ERP is the ordering system of the plant: with its own bill of materials it works out what has to come in.',
        },
      ],
      situation: {
        scene: 'At an assembly line for pumps, kitting errors (wrong or missing parts in the box of parts per order) cause about one stop a day. The logistics lead blames the pickers.',
        ask: 'What do you look at before blaming the pickers?',
        model: 'Let’s take the last ten kitting errors and compare each kit with the parts list on the current drawing revision and with the BOM in the ERP. If the ERP BOM lags behind the drawing, the pickers did exactly what the system said. Then the question is who updates the BOM when a drawing changes, and how fast.',
        rubric: [
          'Compares kit, drawing parts list and ERP BOM for real cases',
          'Checks whether the BOM follows the current revision',
          'Looks at the change process, not at the pickers',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds the difference between a part drawing and an assembly drawing, and why the parts list must match the ERP.',
      terms: [
        { term: 'Hidden line', def: 'A thin dashed line: an edge that lies behind material in that view.' },
        { term: 'Centre line', def: 'A thin chain line (long dash, dot) marking the axis of a hole, shaft or symmetric shape.' },
        { term: 'Assembly drawing', def: 'A drawing that shows how parts go together, with item numbers and a parts list.' },
        { term: 'Item number', def: 'The number in a balloon that links a part on an assembly drawing to its row in the parts list.' },
        { term: 'Parts list', def: 'The table on an assembly drawing: item, quantity, part number, description, material or standard.' },
        { term: 'General notes', def: 'Notes that apply to the whole drawing unless a dimension says otherwise, such as edge breaks or coating.' },
      ],
    },
    {
      id: 'eng.drawings.callouts',
      gist: 'Threads, holes, roughness and welds appear as short codes: M10 is a metric thread of 10 mm with a coarse pitch of 1.5 mm.',
      title: 'Callouts: threads, holes, surface finish and welds',
      pre: [
        {
          q: 'On a drawing a hole says “M10”, nothing more. You are looking for a bolt that fits. What is the pitch, the distance between two thread crests?',
          options: [
            '1.5 mm, the ordinary coarse thread',
            '1.0 mm, the fine thread',
            'The pitch is missing, so you ask the drafter',
            'That depends on the material of the part',
          ],
          answer: '1.5 mm, the ordinary coarse thread',
          why: 'With metric thread, coarse is the normal choice, so nobody writes it down. If the designer wants something else, the pitch comes after the size: M10×1.25 is fine thread. A bolt with fine thread does not fit in a hole with coarse thread.',
        },
      ],
      parts: [
        {
          id: 'thread',
          title: 'Thread and tapped hole',
          teach: [
            'Threads: “M10” is a metric thread of 10 mm nominal diameter with the coarse thread pitch, the distance between two crests, of 1.5 mm. A fine thread is written out: M10×1.25. A tolerance class, like 6H, follows.\n\nA tapped hole callout often reads “M8 – 16 deep, drill Ø6.8 – 20 deep”. The drill is thinner than the thread, because the thread is cut into the wall of the hole. And the drill goes deeper than the thread, so the thread can run over its full length.',
          ],
          why: [
            'A thread is a spiral groove. The pitch is how far a bolt moves forward per turn. Because the coarse series is the standard, a drawing only has to state a deviation: that is then written out.',
          ],
          simpler: [
            'Think of the lid of a jam jar. The thread is a spiral, and as you turn it the lid moves a little further. That little bit is the pitch. A tapped hole is a bit narrower than the thread itself, because the spiral is cut into the wall of the hole.',
          ],
          ask: ['r4'],
        },
        {
          id: 'holes',
          title: 'Counterbore and countersink',
          teach: [
            'Holes for screw heads: a counterbore is a flat-bottomed widening so a cap screw head sits below the surface; a countersink is a cone for a flat-head screw. ASME drawings use symbols for both, with a ↧ for depth; ISO drawings often show them in a section or write them out.\n\n“4× Ø9, counterbore Ø15, 9 deep” means four holes for M8 cap screws, each with a pocket for the head.',
          ],
          why: [
            'A head that sticks out of the surface keeps catching on things. A recess lets the head sink in. The shape of the head decides which: a cylinder fits a counterbore with a flat bottom, a cone fits a countersink.',
          ],
          simpler: [
            'Think of a glasses case with a recess that has exactly the shape of what goes in it. A counterbore is such a recess for a head with straight sides, a countersink for a head that tapers like a cone. That way the head lies neatly below the surface.',
          ],
          ask: ['r0'],
        },
        {
          id: 'roughness',
          title: 'Surface texture symbol',
          teach: [
            'The surface texture symbol is a tick with a value, such as Ra 1.6: an average roughness of 1.6 µm. A bar across the tick means material must be removed, by machining; a circle in it means no material may be removed.\n\nISO 21920-1 replaced ISO 1302 for this symbol in 2021, and the drawing now also fixes how the surface is measured.',
          ],
          why: [
            'Every machined surface has small peaks and valleys. Ra is their average height: the lower, the smoother. The symbol also says how the surface must be made, because a machined surface differs from a cast one.',
          ],
          simpler: [
            'Think of sandpaper. Coarse paper leaves deep scratches, fine paper shallow ones. Ra is a number for how deep those scratches are on average. The symbol says whether the surface has to be worked for that, or has to stay as it is.',
          ],
          ask: ['r2'],
        },
        {
          id: 'weld',
          title: 'The weld symbol',
          teach: [
            'Weld symbols (ISO 2553): an arrow line points to the joint and ends on a reference line. In the European system a dashed line runs beside it, above or below. A symbol on the solid line means the weld is on the arrow side; on the dashed line, the other side.\n\nA triangle is a fillet weld, the weld in a corner between two plates. “a5” means a throat of 5 mm; “z7” a leg length of 7 mm. A flag means weld on site; a circle, all around.',
          ],
          why: [
            'A weld is metal in a corner: the drawing must say where it sits and how big. An arrow points to the joint, and the solid or dashed line the symbol sits on picks the side.',
          ],
          simpler: [
            'Think of a teacher who points a stick at a spot on the blackboard, with a note beside it saying what to do there. The arrow line is the stick, pointing at the joint. The symbol is the note: which weld it is, and its side of the reference line tells which side of the joint.',
          ],
          ask: ['r3', 'c0', 'c1'],
        },
        {
          id: 'az',
          title: 'a versus z',
          teach: [
            'The expensive mix-up is a versus z. The throat of a fillet is the leg divided by about 1.41 (√2), so z7 is only about a5. Welders who read z5 as a5 put in twice the weld metal; the other way round, the weld is too weak.\n\nUS drawings (AWS A2.4) have no dashed line: below the line is arrow side. A sharp question: is this size a or z, and which standard does the drawing use?',
          ],
          why: [
            'A fillet weld is a small triangle. The a size is its thickness, the z size the length of a leg, and the thickness is about 0.7 times the leg. The same number therefore means two different welds.',
          ],
          simpler: [
            'Think of a square handkerchief folded diagonally into a triangle. The straight side is longer than the distance from the right-angle corner to the fold. A weld also has a leg, z, and a thickness, a. Give the same number for both and the weld with a is smaller.',
          ],
          example: {
            kind: 'faded',
            text: 'A frame drawing shows a fillet weld symbol with “z6”, length 2× 150 mm, on the arrow side. The welder lays an a6 fillet weld, because “6 is 6”. A z6 weld has a throat of about 4.2 mm, so the weld laid holds about twice as much weld metal as the drawing asks.',
            ask: 'What went wrong, and what do you propose so it does not happen again?',
            reveal: 'The welder read z, the leg length, as a, the throat, and those are different welds. The oversize weld costs extra metal and time, and more heat means more distortion of the frame.\n\nProposal: a card with weld symbols at the welding cells, and a check on every new drawing that says whether it is a or z.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What welders say: “Is that a z or an a? Because a z-six is basically an a-four, and I’ve been laying sixes all morning.”',
      recall: [
        {
          q: 'A flat-head screw has a head that tapers towards the bottom. The head may not stick out above the plate. Which hole does the drawing ask for?',
          options: [
            'A counterbore, with a flat bottom',
            'A countersink, which widens towards the top',
            'A tapped hole, with thread up to the top',
            'A plain hole in the plate, as wide as the head',
          ],
          answer: 'A countersink, which widens towards the top',
          why: 'The tapered head needs support all round, and it gets that in a hole with the same sloping wall. In a counterbore it rests on an edge: that is for a head with straight sides, like a socket head cap screw. If the whole hole is as wide as the head, the screw falls through.',
        },
        {
          q: 'A weld in a corner is a triangle when seen from the side. The drawing says a6: 6 mm thick at the thinnest point. Instead, the welder makes the sides 6 mm. What is the result?',
          options: [
            'No harm: with such sides the weld is also 6 mm thick',
            'The weld gets thicker, so it takes more weld metal',
            'The weld gets thinner, so weaker than the drawing asks',
            'The weld is just as strong, as it still has 6 mm of steel',
          ],
          answer: 'The weld gets thinner, so weaker than the drawing asks',
          why: 'In such a triangle the thickness is about 0.7 times the side, so here about 4 mm instead of 6. The weld then cannot carry the calculated force. The side has its own letter, z. The other way round, reading z as a, makes the weld too thick.',
        },
        {
          q: 'A surface texture symbol is a tick with a value. On this one a short bar closes the top of the tick, so that it forms a triangle. What does that bar ask?',
          hint: 'A bar turns a free choice into a demand. Which choice in the workshop could it be about?',
          options: [
            'The surface must be polished to a mirror finish',
            'No material may be removed from the surface',
            'The value also applies to the adjoining surfaces',
            'Material must be removed, by machining',
          ],
          answer: 'Material must be removed, by machining',
          why: 'A bar means material removal is required; a circle means it is not allowed.',
        },
        {
          q: 'On an ISO drawing (European system), a weld symbol sits on the dashed line under the reference line. Where is the weld?',
          options: [
            'On the arrow side of the joint',
            'On the other side from the arrow',
            'On both sides of the joint at once',
            'Around the whole part, as one closed ring',
          ],
          answer: 'On the other side from the arrow',
          why: 'A weld is sometimes in a place the arrow cannot reach. Then the arrow points to the joint and the dashed line says: weld at the back. If the symbol is on the solid line, you weld on the side of the arrow.',
        },
        {
          q: 'A tapped hole for M8 is drilled at Ø6.8 on the drawing, thinner than the thread. Why?',
          options: [
            'The thread is cut into the wall, so the hole must be thinner than the thread',
            'The drill wears while tapping, so the hole ends up larger than drawn',
            'A thinner hole makes the bolt jam, and that makes the joint stronger',
            'A thinner hole is needed because fine thread is smaller than coarse thread',
          ],
          answer: 'The thread is cut into the wall, so the hole must be thinner than the thread',
          why: 'A tap is a tool that cuts the thread into the wall of the hole. Material has to be left for that. If you drill the hole at 8 mm straight away, nothing is left to cut thread into and the bolt drops through.',
        },
      ],
      practice: [
        {
          q: 'A welding drawing shows four signs at a weld. What does each mean?',
          kind: 'match',
          pairs: [
            ['Triangle', 'A fillet weld, in the corner between two plates'],
            ['Flag', 'Weld on site'],
            ['Circle', 'Weld all around'],
            ['a5', 'The weld is 5 mm thick at its thinnest'],
          ],
          why: 'The triangle looks like the cross-section of such a weld in a corner. The circle says that the weld runs all the way around the part. The a is the thickness of the weld. A flag matters for planning: you only make that weld on site.',
        },
        {
          q: 'On a European weld drawing an arrow points to the corner between two plates. The arrow is attached to a horizontal, solid line. On it are a small triangle and “a5”. What do you tell a new welder? Select all that apply.',
          kind: 'all',
          options: [
            'The 5 is the length of the weld along the plate, the leg length',
            'You weld this once the part stands on site',
            'The weld goes on the side the arrow points to',
            'The triangle says you first have to grind the edge at an angle',
            'The weld goes in the corner and is 5 mm thick at its thinnest point',
          ],
          answers: ['The weld goes on the side the arrow points to', 'The weld goes in the corner and is 5 mm thick at its thinnest point'],
          why: 'The arrow says where, the horizontal line says what. On the solid line means: on the arrow side. The triangle is a fillet weld and “a” is the thickness. For the leg length you write a z: mix those two up and the weld becomes too thin. Welding on site is shown by a small flag.',
        },
      ],
      situation: {
        scene: 'At a machine frame builder, welding hours per frame run 30% over the estimate. The welding lead says the drawings are “unreadable”. You see z-sizes on some drawings and a-sizes on others.',
        ask: 'What do you ask and propose?',
        model: 'Can we take five frames and compare the weld sizes on the drawing, a or z, with what was actually welded, measured with a weld gauge? If welders read z as a, we’re putting in up to twice the weld metal. Then I’d agree one convention with design, put a symbol card at the cells, and check the hours again after a month.',
        rubric: [
          'Compares drawn and actual weld sizes on real frames',
          'Names the a/z confusion and its effect on weld metal',
          'Proposes one convention plus a check of the effect',
        ],
      },
      sayIt: 'Explain to a production lead in 60 seconds how to read a thread callout and a fillet weld symbol, and why a and z are not the same.',
      terms: [
        { term: 'Thread pitch', def: 'Distance between two thread crests; how far the nut moves per turn.' },
        { term: 'Counterbore', def: 'A flat-bottomed widening of a hole so a screw head sits below the surface.' },
        { term: 'Surface texture symbol', def: 'A tick with a value such as Ra 1.6; a bar means machining required, a circle means no material removal.' },
        { term: 'Weld symbol', def: 'Arrow line, reference line and symbol that say which weld goes where, at what size (ISO 2553).' },
        { term: 'Throat', def: 'The size a of a fillet weld: the depth from the corner to the weld face; about the leg divided by 1.41.' },
      ],
    },
    {
      id: 'eng.drawings.change',
      gist: 'A change goes from ECR through ECN to a new revision; the effectivity says from when it applies.',
      title: 'Drawing control: changes, effectivity and the 3D model',
      pre: [
        {
          q: 'A hole in a part is made slightly larger, so that assembly is easier. Old and new parts fit and work the same everywhere. How do you usually record that change?',
          options: [
            'With a new part number, so that you can store them apart',
            'With a note on the order, because the part still works the same',
            'With a new revision of the drawing, under the same number',
            'With a new serial number per part with the larger hole',
          ],
          answer: 'With a new revision of the drawing, under the same number',
          why: 'Old and new are interchangeable, so it does not matter which of the two someone takes from the bin: one number is enough. If the new part no longer fitted everywhere, it would get a new number. With just a note, the next supplier makes the old hole again.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'From request to revision',
          model: { id: 'eng.drawings.change.steps', after: 0 },
          teach: [
            'A drawing change runs in steps. An ECR (engineering change request) asks for it. It is assessed for cost, stock and risk. An ECN (engineering change notice, also ECO for order) approves it: what changes, why and from when.\n\nThen the new revision is released in the PDM system and the old one becomes obsolete. Release states are typically: in work, in review, released, obsolete. Only released drawings belong on the floor.',
          ],
          why: [
            'The person who asks for a change is not the one who decides. A request is first assessed for what it costs and touches, and only then approved. That way there is one released version at any moment.',
          ],
          simpler: [
            'Think of a request for a new laptop at work. You file it, your manager checks what it costs and whether it is needed, and only with approval may you buy. A drawing change goes the same way: first a request, then assessment and approval, and only after that the new drawing applies.',
          ],
          ask: ['r4'],
        },
        {
          id: 'effectivity',
          title: 'Effectivity and number',
          teach: [
            'Effectivity says from when a change applies: a date, a serial number, a batch, or “use up stock first”. With a safety, fit or customer problem it is immediate; if the change is only a convenience, old stock can be used up.\n\nInterchangeability decides the number. If the new part still fits where the old one went, with the same form, fit and function, the common rule is a new revision letter. If not, it needs a new part number, or old and new parts get mixed in stock.',
          ],
          why: [
            'Old parts are lying around, in the warehouse and in work in progress. The effectivity says which parts the new version applies to. If the new part does not fit everywhere, one number would mean two parts.',
          ],
          simpler: [
            'Think of bags for a vacuum cleaner. If the new version still fits all the old vacuum cleaners, it stays the same bag with a new version. If it no longer fits, it gets a new name and number, otherwise someone buys the wrong one. The effectivity says from when the new version counts.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'model',
          title: '3D model and first article',
          teach: [
            'Model-based definition (MBD): the 3D model carries the dimensions, tolerances and notes as PMI (product and manufacturing information); ASME Y14.41 and ISO 16792 set out how. A CMM program can read the PMI directly, without retyping.\n\nBut the floor still often wants a 2D print. When model and drawing disagree, the company must have said which one rules, called the master. Ask which.',
            'A first article inspection (FAI) measures the first parts against every characteristic on the drawing. Each characteristic gets a number in a balloon on a copy, the ballooned drawing, and a line in the report. Aerospace uses AS9102 for this; automotive does it inside PPAP, the approval procedure for production parts.\n\nAfter a revision, a delta FAI measures only what changed, not the whole part again.',
          ],
          why: [
            'A model with all the requirements is one source for machines and software. A CMM reads them directly, with no retyping. If both a model and a drawing exist they can contradict each other, so one has to rule.',
            'The first part shows whether the whole chain works: drawing, program and tooling. So you measure it completely and number each characteristic. After a small change the rest is the same, so you measure only the difference.',
          ],
          simpler: [
            'Think of a parcel with a barcode that the scanner at the depot reads, so nobody has to retype the address. If the parcel also carries a handwritten label with a different address, you have to know which one counts.',
            'Think of a printer looking at the first proof of a book. All pages are checked and ticked off. If later only a chapter has been rewritten, only that chapter has to be checked again.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'default',
          title: 'Effectivity is a decision',
          teach: [
            'The usual failure: the ECN says “immediate”, but 3,000 old parts sit in stock, in work in progress and at the supplier, who still has the old revision. Engineers want changes fast; planners want them cheap. Both are right, so effectivity is a decision, not a default.\n\nA sharp question: what is the effectivity of this change, and who checked stock, work in progress and the supplier’s copy of the drawing?',
          ],
          why: [
            'A change takes effect on paper, but the parts are already somewhere. As long as old parts exist, the change takes effect later in practice. The effectivity chooses what happens to those old parts.',
          ],
          simpler: [
            'Think of a sports club that introduces a new rule while members are still walking around with a pass from the old rule. The decision is not only that the rule is new, but from when it applies and what happens to the old passes.',
          ],
          example: {
            kind: 'faded',
            text: 'ECN 2025-118 takes bracket 4711-203 from rev C to rev D: hole Ø9 becomes Ø9.5 to ease assembly. The part stays interchangeable. There are 2,400 old brackets in the warehouse and in work in progress, and the line uses 400 a week: that is six weeks of stock. The ECN proposes effectivity “use up stock”.',
            ask: 'Is “use up stock” a good choice here, and what else has to happen?',
            reveal: 'Yes. Rev C still works, it only makes assembly harder, so using up six weeks of old brackets costs nothing extra.\n\nThe old stock does have to be clearly marked “use up”, and the warehouse must stop reordering rev C. Otherwise the new revision is still not at the line in six weeks.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “Effectivity is ‘use up’. Fine, but who told the supplier? Because their next batch is still being cut to rev C.”',
      recall: [
        {
          q: 'A bracket in a hoist turns out to be able to break. The drawing has been improved. The warehouse still holds 200 brackets of the old version. What do you do with them?',
          options: [
            'Use them up first, as scrapping costs too much money',
            'Use them until the next batch, so the line keeps running',
            'Block them at once, then repair or scrap them',
            'Use them for a year, so the supplier gets time',
          ],
          answer: 'Block them at once, then repair or scrap them',
          why: 'If a bracket breaks, someone can get hurt. So no old bracket may reach the shop floor any more. Using up stock is only a good idea when the old version still works safely.',
        },
        {
          q: 'An approved change notice (ECN) says that a part changes immediately, because the old one can leak. The new drawing is in the system, but nothing new has been made. There are 3,000 old parts. What do you ask first?',
          options: [
            'Who assessed the request for this change?',
            'Who knows where those old parts are now?',
            'Who will measure the first new part?',
            'Who withdrew the old drawing?',
          ],
          answer: 'Who knows where those old parts are now?',
          why: '“Immediately” works once you find the old parts and hold them back: in the warehouse, in the work already running and at the supplier. Otherwise leaking parts still go to the customer today. Measuring comes when there are new ones. The assessment and the drawing are already settled.',
        },
        {
          q: 'A measuring machine approves parts. Now someone retypes the requirements from the drawing into the measuring program. From now on the program must take them from the 3D file itself. How should the requirements be in that file?',
          options: [
            'As data that are attached to the faces and holes',
            'As a drawing in pdf that is added to the model',
            'As text in the comment field of the model',
            'As a list of measuring points in measuring order',
          ],
          answer: 'As data that are attached to the faces and holes',
          why: 'The program has to know which tolerance belongs to which hole. That works when the requirement is attached to that hole in the model; this is called PMI. A person can read a pdf or a text field, but then someone still has to retype it. A list of measuring points says where to measure, not what is allowed.',
        },
        {
          q: 'A new drawing is marked “in review” in the system. Two colleagues have to check it. The first is done and found nothing. Production has time to spare today and wants to start. What do you say?',
          options: [
            'Go ahead, because the first colleague found no mistakes',
            'Make one part now, then we see if the drawing is right',
            'Wait until the customer has seen the drawing as well',
            'Wait until the drawing has been released in the system',
          ],
          answer: 'Wait until the drawing has been released in the system',
          why: 'The second colleague can still find a mistake, and then the drawing changes. What has been made by then is wrong. A trial part shows whether you can make it, not whether the sizes are right. Released means: checked and approved. So ask the second colleague whether it can be done today.',
        },
        {
          kind: 'match',
          q: 'A factory wants a bigger hole in a bracket. That takes four steps. What happens in which step?',
          pairs: [
            ['Request', 'A fitter writes down that the bolt fits too tightly'],
            ['Assessment', 'A team counts how many old brackets are left'],
            ['Approval', 'It is decided: the bigger hole applies from 1 March'],
            ['New revision', 'Rev C is in the system and rev B has been withdrawn'],
          ],
          why: 'The request is often called an ECR and the approval an ECN. The stock counts before the decision, as old brackets cost money when they may no longer be used. The drawing is released after the approval. Otherwise someone builds something nobody has approved.',
        },
      ],
      practice: [
        {
          q: 'The drawing of a part has changed: one hole is in a different place. You measure the first new product, as proof for the client. How do you go about it? Select all that apply.',
          kind: 'all',
          options: [
            'Measure one product and approve the whole batch with it',
            'Give every requirement a number on a copy of the drawing',
            'Measure the dimensions with a tolerance under 0.1 mm, not the rest',
            'Measure again what may differ because of the change',
          ],
          answers: [
            'Give every requirement a number on a copy of the drawing',
            'Measure again what may differ because of the change',
          ],
          why: 'This is called a first article inspection. The numbers show that each requirement has been measured. One product says nothing yet about the whole batch, and a dimension with a wide tolerance can be wrong too. What the change cannot have altered was proven before.',
        },
      ],
      situation: {
        scene: 'At an equipment maker, three times this quarter a customer received machines with parts from an old revision. Engineering says: “We release changes on time; production doesn’t follow.”',
        ask: 'What do you ask?',
        model: 'For those three cases: what effectivity did the ECN state, and who checked stock, work in progress and the supplier? Did the ERP BOM and the supplier’s drawing change on the same day as the PDM? Let’s map the change process from ECR to the first new part on the line and see where the old revision leaks through.',
        rubric: [
          'Asks about the effectivity stated in each ECN',
          'Checks stock, WIP, ERP BOM and supplier, not only the PDM',
          'Proposes to map the change process end to end',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds what effectivity is and why “immediate” on an ECN rarely is.',
      terms: [
        { term: 'ECN', def: 'Engineering change notice: the approved change, with what, why and from when; also called ECO.' },
        { term: 'Effectivity', def: 'From when a change applies: a date, a serial number, a batch, or after old stock is used up.' },
        { term: 'Interchangeability', def: 'Whether a new part fits wherever the old one went, with the same form, fit and function.' },
        { term: 'PMI', def: 'Product and manufacturing information: dimensions, tolerances and notes carried in the 3D model.' },
        { term: 'First article inspection', def: 'Measuring the first parts against every characteristic on the drawing, numbered on a ballooned drawing. Short: FAI.' },
      ],
    },
    // Topic: Tolerances and GD&T
    {
      id: 'eng.drawings.dims',
      gist: 'A tolerance is written as plus-minus, one-sided, limit dimensions or a fit code; with none, the general tolerance (ISO 2768) in the title block applies.',
      title: 'Reading dimensions and tolerance notes',
      pre: [
        {
          q: 'A dimension on a drawing is written in brackets: (25). What does that mean?',
          options: [
            'A reference dimension, for information only',
            'The dimension is optional: the maker may adjust it',
            'It is given in inches instead of millimetres',
            'Its tolerance is twice the general tolerance',
          ],
          answer: 'A reference dimension, for information only',
          why: 'The brackets say: you can also work this dimension out from the others. It is there to help, and nobody rejects a part on it. If it did count, you would have two demands for the same piece.',
        },
      ],
      parts: [
        {
          id: 'writing',
          title: 'Reading dimensions and tolerances',
          teach: [
            'A dimension is a number on a dimension line, in mm unless the drawing says otherwise. A symbol before it tells you what it measures: Ø a diameter, R a radius, SØ a sphere diameter, □ a square, M a thread.\n\nA number in brackets, such as (25), is a reference dimension: it follows from other dimensions and is for information only. A number in a box is an exact value with no ± of its own: the tolerance is stated elsewhere.',
            'A tolerance can be written in four ways. Symmetric: 50 ±0.1. Unilateral or unequal: 10 +0.1/0, or 30 +0.2/−0.1. As limit dimensions, the largest over the smallest: 10.2 over 10.0. Or as a fit code such as Ø20 H7.\n\nA dimension without any of these falls under the general tolerance in the title block. In a fit code a capital letter is a hole tolerance and a small letter a shaft tolerance.',
          ],
          why: [
            'A drawing has only one spot per dimension, so each symbol must say what the number measures. A reference dimension is for reading only and follows from other dimensions. With a tolerance too, it could contradict the rest.',
            'A dimension can never be made exactly, so the drawing says how far it may deviate. That can be symmetric, one-sided or as limit dimensions. A fit code is shorthand for a hole or shaft with a standard tolerance.',
          ],
          simpler: [
            'Think of the size label in trousers with a number for the waist and a number for the length. Only the place tells you what a number measures. In the same way the symbol before a dimension says whether it is a diameter, a radius or a thread. A number in brackets is for information only.',
            'Think of a key in a lock. The key does not have to match the lock exactly, but it must not be too thick or too thin. A tolerance says how much too thick or too thin is still fine. You write that with plus and minus, or with an upper limit and a lower limit.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'general',
          title: 'The general tolerance',
          teach: [
            'A dimension without its own tolerance falls under a general tolerance, in classes: f (fine), m (medium), c (coarse) and v (very coarse). The standard is ISO 2768-1. The title block then reads, for example, “ISO 2768-m”: class m. The bigger the size, the wider the tolerance.\n\nUnder class m an untoleranced 80 mm dimension may be 79.7 to 80.3 mm. Class f is tighter, class c looser.',
          ],
          why: [
            'A drawing has many dimensions, and not every dimension fits its own tolerance. One rule for all dimensions without a tolerance saves writing. It is wider for big sizes, because a big part is harder to make precisely.',
          ],
          simpler: [
            'Think of the default setting of an app. Everything follows that setting, unless you set something else for one item. The general tolerance is such a default: it applies to every dimension without a tolerance of its own. Big sizes get more room, because a big part is harder to make precisely.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'chain',
          title: 'Chain or baseline',
          teach: [
            'How dimensions are laid out matters. Chain dimensioning puts each dimension from the previous feature, so tolerances add up along the chain. Baseline dimensioning puts every dimension from one edge, so each stays independent.\n\nThree holes chained at 40 ±0.1 put the third hole 120 from the edge at ±0.3 worst case; from a baseline, ±0.1.',
          ],
          why: [
            'In a chain each dimension starts at the previous hole, so the deviations of all steps add up at the last one. From one edge each hole deviates only by its own tolerance.',
          ],
          simpler: [
            'Think of hanging shelves on a wall. If you measure each shelf from the previous one, every small error counts again for the next, and the last shelf ends up well off. If you measure from the corner every time, each shelf has only its own small error.',
          ],
          example: {
            kind: 'worked',
            text: 'A steel plate, title block “ISO 2768-m”. The length is 160 with no tolerance: class m, over 120 up to 400, gives ±0.5, so 159.5 to 160.5 mm. A bore reads Ø30 +0.1/0: 30.0 to 30.1 mm.\n\nThree holes are chain dimensioned from the left edge: 40, 40, 40, each ±0.1. Worst case the third hole sits 120 ±0.3 from the edge. That hole lines up with a pin on the mating part, so the designer changes to baseline dimensioning: 40, 80 and 120, each ±0.1 from the edge.',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'fits',
          title: 'Fits and drawing errors',
          model: { id: 'eng.drawings.dims.fits', after: 0 },
          teach: [
            'A fit code has two parts, hole and shaft. With H7/g6 the shaft slides in the hole; with H7/p6 it must be pressed in.\n\nThe usual drawing failures are a missing dimension, so someone measures off the print, or a dimension given twice with different values. A sharp question: which dimension is functional, and is it toleranced from the right edge?',
          ],
          why: [
            'A hole and a shaft fit through their tolerances. With H7/g6 the shaft is always a little smaller than the hole, with H7/p6 a little larger. Double or missing dimensions leave the maker guessing, or measuring on the print.',
          ],
          simpler: [
            'Think of a puzzle piece that is slightly too big: it has to be pressed in. If it is slightly smaller, it drops in loosely. The tolerances of hole and shaft decide in the same way whether a shaft slides or sits tight. If a dimension is missing, someone starts measuring on the print.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Don’t chain those holes, dimension them all from datum edge A. Otherwise the last one wanders three tenths.”',
      recall: [
        {
          q: 'A drawing has two dimensions without a tolerance: 20 mm and 200 mm. The box with details says that class m applies to such dimensions. What does that say about how much they may deviate?',
          options: [
            'Both the same, as one class applies to the drawing',
            'The 20 mm more, as a small dimension is harder to measure',
            'The 200 mm more, as a large dimension gets more room',
            'As much as the maker wants, as there is no tolerance',
          ],
          answer: 'The 200 mm more, as a large dimension gets more room',
          why: 'A long dimension is harder to make as accurately as a short one. So the room grows with it: in class m, the medium class, it is ±0.2 mm at 20 mm and ±0.5 mm at 200 mm.',
        },
        {
          q: 'A shaft is dimensioned as a chain of four steps, each ±0.05, and the overall length is not dimensioned itself. How far can the overall length be off in the worst case?',
          options: [
            'No more than ±0.05, the tolerance of one step',
            'More than ±0.05, as the tolerances of the steps add up',
            'Less than ±0.05, as the tolerances of the steps partly cancel out',
            'It is set by the general tolerance in the title block',
          ],
          answer: 'More than ±0.05, as the tolerances of the steps add up',
          why: 'Each step brings its own deviation, so in the worst case they add up: four steps of ±0.05 give ±0.2 on the total. Dimensioned from one edge, each position keeps only its own tolerance.',
        },
        {
          q: 'Holes are all dimensioned from one edge. The designer changes the position of hole 3. What happens to hole 4?',
          options: [
            'It moves with hole 3, because it is measured from it',
            'Its tolerance becomes wider, because hole 3 changed',
            'Nothing: it is measured from the edge, so only hole 3 moves',
            'It must first be dimensioned again from hole 3',
          ],
          answer: 'Nothing: it is measured from the edge, so only hole 3 moves',
          why: 'From one edge every position is its own dimension, so changing one leaves the others where they are. In a chain, all later holes would shift with it.',
        },
        {
          q: 'A shaft and a hole fit together. On the drawing one says “Ø20 H7”, the other “Ø20 g6”. How can you tell which of the two is the hole?',
          options: ['By the number 7, as a hole gets the widest tolerance', 'By the sign Ø, as that belongs to a hole', 'By the size 20, as it comes first for a hole', 'By the capital H, as that belongs to a hole'],
          answer: 'By the capital H, as that belongs to a hole',
          why: 'A hole gets a capital letter, a shaft a small one. The letter says where the allowed sizes lie, the number how tight they are. H7 around g6 just slides together.',
        },
        {
          q: 'A dimension appears twice on the drawing, with two different values. What is the best first step?',
          options: [
            'Ask the drawing office which value is right',
            'Use the wider of the two values',
            'Measure on the print and pick a value yourself',
            'Take the average of the two values',
          ],
          answer: 'Ask the drawing office which value is right',
          why: 'Two values for one dimension is a drawing error. Only the drawing office knows which dimension is functional and which value is right; picking one is guessing, even the wider one. And always check the unit: mm, unless the drawing says otherwise. In 1999 NASA’s uncrewed Mars Climate Orbiter was lost because English units had not been converted to metric.',
        },
      ],
      practice: [
        {
          q: 'A drawing shows four dimensions in millimetres. For which ones can you tell from the dimension itself that it has its own limit on how much it may deviate? Select all that apply.',
          kind: 'all',
          options: ['(25)', 'Ø20 H7', '160', '50 ±0.1'],
          answers: ['Ø20 H7', '50 ±0.1'],
          why: 'With 50 ±0.1 the limit is simply written behind it. With Ø20 H7, H7 is a code: a table gives you the limit. With 160 there is nothing, so the general rule of the drawing applies. Brackets mean: for information only.',
        },
        {
          q: 'For dimensions without their own tolerance a drawing picks one of four classes. The letters stand for words such as fine and coarse. Put them in order, from the least to the most room to deviate.',
          kind: 'order',
          items: ['Class f', 'Class m', 'Class c', 'Class v'],
          why: 'The f is for fine, the m for medium, the c for coarse and the v for very coarse. A fine class costs more: the maker has to work more slowly and measure more often. So choose it only where it is needed.',
        },
      ],
      situation: {
        scene: 'At a sheet metal shop, parts often fail at the customer on the position of the last hole in a row, while each single dimension checks fine.',
        ask: 'What do you look at on the drawing?',
        model: 'Let’s look at how the holes are dimensioned. If they’re chained, every step can be in tolerance while the last hole is out against the mating part. Which dimension really matters for the customer: the position from one edge, or the spacing? If it’s the position, I’d ask the customer whether the drawing can be changed to baseline dimensioning.',
        rubric: [
          'Checks chain versus baseline dimensioning',
          'Explains how chained tolerances add up',
          'Asks which dimension is functional and proposes a drawing change',
        ],
      },
      sayIt: 'Explain to an operator in 60 seconds the four ways a tolerance can be written, and what happens when a dimension has none.',
      terms: [
        { term: 'Reference dimension', def: 'A dimension in brackets that follows from others; for information only, not inspected.' },
        { term: 'Limit dimensions', def: 'A tolerance written as the largest and smallest size, one above the other.' },
        { term: 'ISO 2768-1', def: 'The standard for general tolerances on lengths and angles, in classes f, m, c and v.' },
        { term: 'Chain dimensioning', def: 'Each dimension measured from the previous feature, so tolerances add up along the chain.' },
        { term: 'Baseline dimensioning', def: 'Every dimension measured from one edge or datum, so each tolerance stays independent.' },
      ],
    },
    {
      id: 'eng.drawings.gdt',
      gist: 'A plus-minus tolerance sets only the size; GD&T adds form and position through a feature control frame and datums, whose order matters.',
      title: 'Tolerances on drawings and GD&T',
      pre: [
        {
          q: 'A drawing shows Ø0.2 mm at the position of a hole. That is the area in which the centre of the hole must lie. What shape is that area?',
          hint: 'Look at the sign in front of the 0.2. Where else do you meet that sign on a drawing?',
          options: ['A square of 0.2 by 0.2 mm', 'A circle 0.2 mm across', 'A strip, a zone 0.2 mm wide', 'A rectangle of 0.1 by 0.2 mm'],
          answer: 'A circle 0.2 mm across',
          why: 'The sign Ø means diameter, so the area is round. That suits a bolt in a hole: it can shift equally far in all directions. So the centre may lie at most 0.1 mm from the ideal spot.',
        },
      ],
      parts: [
        {
          id: 'frame',
          title: 'Size, form and location',
          model: { id: 'eng.drawings.gdt.frame', after: 0 },
          teach: [
            'A ± tolerance, how much a size may deviate, controls size. It does not control form (flat, round, straight) or where features sit relative to each other.\n\nGD&T (geometric dimensioning and tolerancing; ISO in Europe, ASME in the US) adds that, in a feature control frame: a small box with a symbol, a tolerance and the datums it refers to.',
          ],
          why: [
            'A ± tolerance measures only a distance between two points. Form and location are not a distance, so they need a tolerance of their own, with a zone and a datum to measure from.',
          ],
          simpler: [
            'Think of a painting you hang up. The frame can have exactly the right size and still hang crooked or in the wrong spot. A size tolerance checks only the frame. GD&T also checks how straight it hangs and where.',
          ],
          ask: ['r4'],
        },
        {
          id: 'datum',
          title: 'Datums',
          teach: [
            'A datum is a reference feature the part is located on, marked with a triangle and a letter. Think of the corner of a room.\n\nPrimary A: the part rests on it (three points). Secondary B: it’s pushed against it (two points). Tertiary C: one point. The order matters, because that’s how the part sits in the fixture and on the CMM (coordinate measuring machine, a machine that touches the part with a probe and computes positions).',
          ],
          why: [
            'A part is only fixed when all six movements are gone. Three points put it on a surface, two points against an edge, one point against a second edge. A different order lets it sit differently.',
          ],
          simpler: [
            'Think of laying a tile that is not perfectly square in the corner of a floor. Lay it flat on the floor, press it against one wall, then against the other. Swap the two walls and the tile ends up a hair differently, because neither the tile nor the corner is perfect.',
          ],
          ask: ['r1'],
        },
        {
          id: 'symbols',
          title: 'Symbols in plain words',
          teach: [
            'Symbols in plain words. Flatness: the surface lies between two planes 0.05 apart. Perpendicularity: square to a datum. Parallelism: parallel to a datum.\n\nA position tolerance: the centre of a hole within a round zone around its exact spot. Runout: how much a surface wobbles when the part turns on its axis. Profile: a surface within a band around its ideal shape.',
          ],
          why: [
            'Each tolerance describes a zone the feature must lie in. Flatness is a band between two planes, position a round zone around the exact point. That is why it is a zone and not a distance between two points.',
          ],
          simpler: [
            'Think of a pasture with a fence. The cow may walk anywhere inside the fence, but not outside it. A tolerance is such a fence: a band, a circle or a tunnel the feature has to stay inside. The symbol says what shape the fence has.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'basic',
          title: 'Exact dimensions and Ⓜ',
          teach: [
            'A basic dimension is shown in a box: an exact theoretical value without ±; the tolerance sits in the frame. A round zone that just encloses a ±0.1 square (Ø0.28) has 57% more area, so more parts that will fit get accepted.\n\nAn Ⓜ in the frame means maximum material condition (MMC), the size with the most material: the smallest hole. As the hole measures bigger, it gets bonus tolerance.',
            'The usual failure: supplier and customer measure from different datums, and both are right. A frame with its datums in a different order gives the same part a different result.\n\nA sharp question: where are A, B and C on this part, and did we align in that order?',
          ],
          why: [
            'A tolerance is measured from an exact spot, so that spot is given as an exact value in a box. A hole that comes out bigger has more clearance for the bolt, and with Ⓜ may sit further off.',
            'A measurement depends on how the part sits. Both sides must therefore align on the same datums, in the same order, or you measure a different deviation.',
          ],
          simpler: [
            'Think of a parking bay with a car in it. If the bay is much wider than the car, it hardly matters whether the car is exactly in the middle. In the same way a hole that comes out bigger gets more room for an error in location.',
            'Think of walkers covering the same distance, some measured from the front door and others from the gate. They all measure correctly and still end up with a different number. Only when they agree where to start can they compare.',
          ],
          example: {
            kind: 'worked',
            text: 'A plate has four holes Ø10.2 +0.1/0 for M10 bolts, position Ø0.3 Ⓜ relative to A B C. A is the bottom face, B the long edge, C the short edge.\n\nOne hole sits at basic 25 from B and 40 from C. The CMM measures its centre 0.12 off in X and 0.09 off in Y.\n\nTaken together that is a position deviation of Ø0.30: right on the limit. But the hole measures Ø10.25, 0.05 above its smallest size, so with Ⓜ it gets 0.05 bonus: allowed 0.35. The part is good.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What engineers say: “Position is point-three at MMC to A-B-C. Did you measure it from the datums, or from the edge you happened to clamp on?”',
      recall: [
        {
          q: 'The centre of a hole may lie at most 0.09 mm from the ideal spot, in whatever direction. A measuring machine reports: 0.06 mm too far right and 0.08 mm too high. Both numbers are below 0.09. Why is the hole still wrong?',
          options: [
            'Because the machine cannot measure the two directions apart',
            'Because you have to add the two deviations together',
            'Because it is further off diagonally than each number',
            'Because a hole may lie higher, but not further right',
          ],
          answer: 'Because it is further off diagonally than each number',
          why: 'The centre is 0.06 to the side and 0.08 up. The straight line from the ideal spot to the centre runs diagonally and is 0.10 mm: longer than either of the two. Simply adding is wrong, as you do not first go sideways and then up.',
        },
        {
          q: 'The position of a hole is measured from three faces of the part. The drawing lists them in the order A, B, C. What does it mean that A comes first?',
          options: [
            'Face A must be made most accurately',
            'You place the part against A first',
            'Face A contains the hole you measure',
            'Face A is machined last',
          ],
          answer: 'You place the part against A first',
          why: 'If you place the part against A first, it rests firmly on that face. B and C then settle the rest. If you start with another face, a slightly skewed part lies differently and you find the hole in another place.',
        },
        {
          q: 'On a drawing the dimension 40 at a hole stands in a square box, with no ± next to it. What does that box mean?',
          options: [
            'The dimension is for information, so nobody checks it',
            'The dimension is the ideal place; the limit is elsewhere',
            'The general tolerance of the sheet applies to it',
            'The dimension is advice; the maker may deviate from it',
          ],
          answer: 'The dimension is the ideal place; the limit is elsewhere',
          why: 'The box around the dimension says: this is the ideal place, count from here. How far off the hole may be is written elsewhere, in the tolerance frame. That way the deviation has to be stated in one place only.',
        },
        {
          q: 'For many demands on a drawing you compare a face or hole with another face, the datum. For one of these demands that is not needed. Which one?',
          options: ['This hole is in the right place', 'This face is square', 'This face is parallel', 'This face is flat'],
          answer: 'This face is flat',
          why: 'Square and parallel are always square or parallel to something, and you measure a place from somewhere. Whether a tabletop is flat you can see from the top itself, even if the table is tilted.',
        },
        {
          q: 'Two holes both have the right diameter, but the second sits 1 mm too far from the first. Which tolerance should have caught that?',
          options: [
            'A position tolerance with datums',
            'A ± tolerance on the diameter',
            'A flatness tolerance on the surface',
            'A tolerance on the roughness of the wall',
          ],
          answer: 'A position tolerance with datums',
          why: 'A ± tolerance on the diameter says nothing about where the hole is. That needs a position tolerance, measured from datums.',
        },
      ],
      practice: [
        {
          q: 'The drawing of a rotating part lists four demands. What does each demand limit?',
          kind: 'match',
          pairs: [
            ['Flatness', 'How big the bumps and hollows in a surface are'],
            ['Perpendicularity', 'Whether a face stands square on another face'],
            ['Position', 'Where the centre of a hole sits'],
            ['Runout', 'How much a surface wobbles as the part turns'],
          ],
          why: 'A face can be nicely flat and still be tilted: that is why flatness and squareness are two demands. Position is about where a hole sits. You only see runout when you turn the part with a dial gauge against it.',
        },
        {
          q: 'The centre of a hole had to fall inside a small square. The new drawing gives a circle that just fits around that square. Which statements are right? Select all that apply.',
          kind: 'all',
          options: [
            'A hole that was good before is good now too',
            'The circle is stricter at the corners of the square',
            'Some of the holes that were wrong before are good now',
            'The circle is tighter straight to the side than the square',
            'A hole just off the centre is now rejected',
          ],
          answers: ['A hole that was good before is good now too', 'Some of the holes that were wrong before are good now'],
          why: 'Just draw it: the square lies fully inside the circle, with its corners on the edge. The circle sticks out on the four sides. Holes that fall there fit the bolt just as well, but used to be rejected for nothing.',
        },
      ],
      situation: {
        scene: 'You’re at a machining supplier. Their customer rejected a batch on hole position. The supplier’s quality engineer says: “Our caliper check says it’s fine, their CMM must be wrong.”',
        ask: 'What do you ask?',
        model: 'How did you measure position: from datums A, B and C in that order, as the frame says, or from whichever edges were easy to reach with the caliper? If the datums differ, both measurements can be right and still disagree. Can we measure two parts the same way the customer does, ideally on a CMM with the same alignment?',
        rubric: [
          'Asks how the part was aligned to the datums',
          'Explains that different datums give different results',
          'Proposes measuring a few parts the customer’s way',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what datums and a position tolerance are, and why a caliper can’t check them.',
      terms: [
        { term: 'Datum', def: 'A surface or axis with a letter (A, B, C) that you measure from, in a fixed order.' },
        { term: 'Feature control frame', def: 'The row of boxes with symbol, tolerance value and references of a geometric characteristic.' },
        { term: 'Position tolerance', def: 'The centre of a hole or pin lies within a small cylinder around the ideal spot.' },
        { term: 'Basic dimension', def: 'Exact boxed value without ±; its tolerance sits in a frame.' },
        { term: 'MMC', def: 'Maximum material condition: smallest hole or thickest shaft; departure from that size gives bonus tolerance at MMC.' },
        { term: 'CMM', def: 'Coordinate measuring machine: measures points in 3D against the datums.' },
      ],
    },
    {
      id: 'eng.drawings.gdtsymbols',
      gist: 'GD&T symbols come in families: form, orientation, location, runout and profile; the value is the full width of the tolerance zone, with Ø a cylinder.',
      title: 'The GD&T symbols in depth: form, runout and profile',
      pre: [
        {
          q: 'A drawing gives a surface a flatness tolerance of 0.05 mm. How much height difference may there be at most between the lowest and the highest point?',
          options: [
            '0.10 mm, because a point may go 0.05 up or 0.05 down',
            '0.025 mm, because the height is split over two sides',
            'As much as the size tolerance allows',
            '0.05 mm, because that number is the full room',
          ],
          answer: '0.05 mm, because that number is the full room',
          why: 'Picture two flat glass plates, 0.05 mm apart. The whole surface has to fit between them. So that number is the full room, from the lowest to the highest spot, and not a deviation to two sides.',
        },
      ],
      parts: [
        {
          id: 'families',
          title: 'Families of symbols',
          teach: [
            'ISO 1101 groups the symbols in families. Form, which needs no datum: flatness, straightness, roundness, cylindricity. Orientation, which needs one: perpendicularity, parallelism, angularity. Location: position, and in ISO also concentricity and symmetry. Runout: circular and total. Profile, of a line or a surface, can act as form, orientation or location.\n\nThe ASME standard no longer has concentricity and symmetry, leaving 12 symbols; ISO keeps them. Older drawings still carry them, and they are read by the standard they were drawn to.',
          ],
          why: [
            'A tolerance limits one kind of deviation: form, orientation, location or runout. Form looks at the feature itself, the rest at a datum. Profile fits in more families, depending on how you use it.',
          ],
          simpler: [
            'Think of a toolbox with drawers. A drawer holds a kind of tool. The symbols are grouped in the same way by kind of deviation: the form of the feature, the orientation, the location and the wobble. If you know the drawer, you find the symbol.',
          ],
          ask: ['r4'],
        },
        {
          id: 'zones',
          title: 'The tolerance zone',
          teach: [
            'The tolerance zone is the space the feature must lie in. A value with Ø in front means a cylinder, used for an axis. Without Ø it is two parallel planes or lines. Roundness lies between two circles with the same centre; cylindricity between two coaxial cylinders.\n\nThe value is always the full width: flatness 0.05 is a band 0.05 wide, not ±0.05.',
          ],
          why: [
            'A tolerance is a zone in space that the feature must stay inside. An axis can deviate in any direction, so the zone is a cylinder; a surface deviates sideways only, so the zone is a band.',
          ],
          simpler: [
            'Think of a bowling lane with gutters. The ball must stay between the gutters. A tolerance zone is such a lane for the feature. An axis may stray in any direction and gets a round tube, a surface gets a flat strip, and the value is the full width.',
          ],
          ask: ['r2'],
        },
        {
          id: 'runout',
          title: 'Measuring runout',
          teach: [
            'Runout is checked with a dial indicator, a gauge with a needle, while the part turns on its datum axis, often two bearing seats called A-B. Circular runout checks each cross-section on its own; total runout sweeps the whole surface, so it also catches a taper.\n\nThe result is the full indicator movement (FIM): highest reading minus lowest. Runout ties straight to wobble at bearings and seals.',
          ],
          why: [
            'A wobbling shaft does not turn about its own centreline. The dial follows the surface while the part turns. Circular runout looks at each section, total runout over the whole surface, and only the latter sees a taper.',
          ],
          simpler: [
            'Think of a bicycle wheel that wobbles a little. Hold a finger close to the rim while the wheel turns and you feel the play. A dial indicator does that accurately. If you look at that spot alone, you miss a wheel that wobbles further along.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'profile',
          title: 'Profile of a surface',
          teach: [
            'Profile of a surface: the surface must lie in a band around the exact CAD shape, set by basic dimensions. With datums it controls location too; without, only shape. It is common on castings, sheet metal and plastic parts.\n\nA profile of 0.4 is a band 0.4 wide, by default 0.2 on each side of the true shape. A modifier can shift the band to one side: UZ in ISO, U in ASME.',
          ],
          why: [
            'A curved surface cannot be described by a line or a distance. So the drawing gives the ideal shape and a band around it. With datums the band also fixes the location; without them only the shape.',
          ],
          simpler: [
            'Think of a stencil you cut a shape out of card with. Your cut may fall a little outside or inside the line. That strip around the line is the band of the profile, and the line itself is the exact shape from the CAD model.',
          ],
          ask: ['r1'],
        },
        {
          id: 'modifiers',
          title: 'Modifiers',
          teach: [
            'Modifiers change the meaning. Ⓜ gives bonus tolerance at MMC; Ⓛ does the same at least material condition (LMC), to protect a wall thickness. Ⓔ is the ISO envelope requirement. Ⓟ, the projected tolerance zone, checks a threaded hole’s position above the surface, where the bolt sticks out. Ⓕ means measured in the free state, for flexible parts.\n\nA sharp question: how will this frame be measured, and is the fixture built on the same datums?',
          ],
          why: [
            'A tolerance has a default meaning. A modifier adapts it to the purpose: Ⓜ gives bonus for a bolt, Ⓛ protects a wall that must not get too thin, Ⓟ checks where the bolt meets the mating part.',
          ],
          simpler: [
            'Think of a tailor. A standard suit fits most people, but with a small adjustment to the sleeve or the leg it fits exactly. A modifier on a tolerance is such an adjustment: the default meaning is tailored to what the part has to do.',
          ],
          example: {
            kind: 'faded',
            text: 'A pump shaft has two bearing seats, together datum A-B. The seal surface, Ø40 h7, carries total runout 0.03 A-B. The inspector turns the shaft in V-blocks and sweeps the dial along the seal surface. The movement, the FIM, is 0.033 mm. Section by section, no single circle shows more than 0.018 mm.',
            ask: 'Does the shaft pass, and why would a circular runout check have passed it?',
            reveal: 'No: 0.033 is more than the 0.03 allowed, so reject.\n\nEach single section stays within 0.018, so circular runout of 0.03 would pass. The extra comes from the change along the length: the surface is tapered or bent between sections. Total runout sees that; a seal running on it would see it too.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What inspectors say: “Every section’s fine, but sweep it end to end and you get thirty-three microns. Total runout, not circular. It’s out.”',
      recall: [
        {
          q: 'You turn a shaft with a dial gauge against it. The needle swings between a lowest and a highest reading. Which number do you compare with the tolerance?',
          options: [
            'The highest reading, because it is the worst',
            'The average of the lowest reading and the highest reading',
            'The difference between the highest and the lowest reading',
            'The lowest reading, because it is closest to zero',
          ],
          answer: 'The difference between the highest and the lowest reading',
          why: 'A wobbling shaft makes the needle swing to and fro. The tolerance is about the total movement, so the difference between highest and lowest reading.',
        },
        {
          q: 'A curved face may deviate a little from its ideal form. The drawing gives a band of 0.6 mm for this (a surface profile) and does not say on which side. How far may the face deviate outwards and inwards?',
          options: [
            '0.6 mm outwards and 0.6 mm inwards',
            '0.6 mm inwards and 0 mm outwards',
            '0.6 mm outwards and 0 mm inwards',
            '0.3 mm outwards and 0.3 mm inwards',
          ],
          answer: '0.3 mm outwards and 0.3 mm inwards',
          why: 'The number is the full width of the band, and by default it is split evenly around the ideal form. If you read 0.6 as “on each side”, you accept parts that deviate twice as far as allowed.',
        },
        {
          q: 'A hole should sit at one ideal spot. Its centre may lie 0.1 mm off, to any side. Together that is a round area 0.2 mm wide. How do you put that on the drawing?',
          options: [
            'As a demand on position, with Ø before the 0.2',
            'As a demand on flatness, with ± before the 0.2',
            'As a demand on the outline of the part, without Ø',
            'As a demand on parallelism, without Ø',
          ],
          answer: 'As a demand on position, with Ø before the 0.2',
          why: 'Ø0.2 gives a round area: 0.1 mm to all sides. Through the depth of the hole that is a thin cylinder. Without Ø you would get a strip, so a limit in just one direction.',
        },
        {
          q: 'A bolt goes through a thick plate and screws into a threaded hole in the block below. At the position of that hole the drawing shows Ⓟ: check the position not in the hole, but above it. Why?',
          options: [
            'Because the gauge would damage the hole',
            'Because a tilted bolt hits the plate, not the block',
            'Because the bolt then fits in a deeper hole',
            'Because the hole may then sit well off its position',
          ],
          answer: 'Because a tilted bolt hits the plate, not the block',
          why: 'If the threaded hole is slightly tilted, so is the bolt. In the block you hardly notice, but the further it sticks out, the further it goes sideways. That is where it has to fit through the plate.',
        },
        {
          q: 'A drawing from 1995 has a symbol for concentricity: two circles that must share the same centre. A colleague says that his new drawing standard no longer has that symbol. What do you do?',
          options: [
            'You skip the demand, as the symbol no longer exists',
            'You put a new symbol in its place yourself',
            'You reject the drawing, as the symbol is invalid',
            'You read it by the standard named on the drawing',
          ],
          answer: 'You read it by the standard named on the drawing',
          why: 'A drawing keeps the meaning it had when it was made. The American standard dropped the symbol in 2018, but ISO still has it. If you replace it yourself, you may change the demand.',
        },
      ],
      practice: [
        {
          q: 'A drawing of a shaft gives limits for position and form. Sometimes there is a Ø before the number. You also read how much the shaft may wobble when it turns. What does each mean?',
          kind: 'match',
          pairs: [
            ['A Ø before the number', 'The allowed area is a cylinder'],
            ['No Ø before the number', 'The allowed area is a strip or a layer'],
            ['Circular runout', 'You measure the wobble at each spot separately'],
            ['Total runout', 'You measure the wobble over the whole surface together'],
          ],
          why: 'A shaft can run true at each separate spot and still be tapered or bent. You only see that when you go along the whole surface in one go. So total runout is stricter than circular runout.',
        },
        {
          q: 'A tolerance on a drawing sometimes has a letter in a circle behind it. It changes how you must read the demand. For which letters is the explanation right? Select all that apply.',
          kind: 'all',
          options: [
            'Ⓕ: the part is measured with a fixed gauge',
            'Ⓜ: a wider hole may sit further off its spot',
            'Ⓟ: the smallest hole gets the most tolerance',
            'Ⓛ: enough wall is left next to the hole',
            'Ⓔ: the whole pin must fit within its largest size',
          ],
          answers: ['Ⓜ: a wider hole may sit further off its spot', 'Ⓛ: enough wall is left next to the hole', 'Ⓔ: the whole pin must fit within its largest size'],
          why: 'With Ⓜ a wider hole gives the bolt some play, so it may sit further off. Ⓛ looks at the least material and guards the wall. Ⓕ means measured loose, not clamped. Ⓟ means measured where the bolt sticks out.',
        },
      ],
      situation: {
        scene: 'A pump maker sees seals leaking within weeks. The shafts “pass inspection”. You find the drawing asks for total runout 0.03, but the inspection plan checks circular runout at three sections.',
        ask: 'What do you ask?',
        model: 'Is the inspection plan checking what the drawing asks? Total runout sweeps the whole seal surface; three circular checks can pass a tapered or bent shaft. Can we sweep ten shafts end to end, including some from leaking pumps, and compare? If they fail, the plan changes first, and then we look at why the shafts are out.',
        rubric: [
          'Spots the gap between drawing (total) and inspection plan (circular)',
          'Proposes measuring real shafts the drawing’s way',
          'Fixes the inspection before chasing the process',
        ],
      },
      sayIt: 'Explain to an inspector in 60 seconds the difference between circular and total runout, and why the tolerance is a full band, not ±.',
      terms: [
        { term: 'Tolerance zone', def: 'The space a feature must lie in: a band, a cylinder or two circles, the full width of the tolerance.' },
        { term: 'Runout', def: 'How much a surface moves on a dial indicator while the part turns on its datum axis; circular per section, total over the surface.' },
        { term: 'Full indicator movement', def: 'The highest dial reading minus the lowest during a runout check. Short: FIM.' },
        { term: 'Profile of a surface', def: 'The surface must lie in a band around the exact CAD shape set by basic dimensions.' },
        { term: 'Projected tolerance zone', def: 'Ⓟ: position of a threaded hole checked above the surface, where the bolt meets the mating part.' },
      ],
    },
    {
      id: 'eng.drawings.gps',
      gist: 'The first question in a drawing dispute is which rules apply, ISO or ASME; the same bent pin can get a different verdict under each.',
      title: 'ISO versus ASME, and settling drawing disputes',
      pre: [
        {
          q: 'A pin must be Ø20 ±0.05 mm. Wherever you measure the thickness, the size is right, but the pin is slightly bent. The drawing follows the ISO standards and asks nothing about being straight. Is the pin good?',
          hint: 'The drawing states one demand. Does the pin meet it?',
          options: [
            'No, as a pin that is not straight is wrong under ISO',
            'No, as the pin must then fit through a 20.05 mm ring',
            'Yes, as the drawing asks for a size, not a form',
            'You do not know until a machine has measured the form',
          ],
          answer: 'Yes, as the drawing asks for a size, not a form',
          why: 'In ISO, size and form apply separately. If the pin must be straight too, you add that, for instance with Ⓔ. In the American standard ASME that demand is built in by default, so there the same pin can be rejected.',
        },
      ],
      parts: [
        {
          id: 'rules',
          title: 'Which rules apply?',
          teach: [
            'First question in any dispute: which rules apply? The title block should name ISO 8015 (the ISO GPS default rules) or ASME Y14.5 with its edition. Under ISO 8015:2011, invoking one ISO GPS standard invokes the whole system.\n\nIf the drawing names nothing, supplier and customer each assume their own, and the dispute starts there.',
          ],
          why: [
            'A drawing is only unambiguous when it is settled which rules read it. ISO and ASME have different default rules, so the same drawing can give two outcomes. That is why the title block should name the standard.',
          ],
          simpler: [
            'Think of a board game you play with friends from different countries. Without an agreement everyone plays by their own rules, and the first argument shows it. A good drawing therefore names which rules apply.',
          ],
          ask: ['r4'],
        },
        {
          id: 'envelope',
          title: 'Independency or envelope',
          teach: [
            'Independency versus envelope. ISO: size and form are independent unless Ⓔ, the envelope requirement, is added. ASME Rule #1: at maximum material size the form must be perfect.\n\nSame bent pin, two verdicts. A go ring gauge, a ring at the largest allowed size, checks the envelope; a micrometer checks only local size. So the gauge you pick quietly decides which rule you applied.',
          ],
          why: [
            'With independency you measure the size at each point separately; with the envelope the whole part must fit an imaginary gauge. A bent pin can have the right thickness at every point and still not go through the ring.',
          ],
          simpler: [
            'Think of a bent drinking straw you push into a tube. If you measure the straw only for thickness, it is fine. If it has to go through the tube, it does not fit. The same straw, two rules, two outcomes.',
          ],
          ask: ['r0'],
        },
        {
          id: 'general',
          title: 'General tolerances and editions',
          teach: [
            'General tolerances. ISO 2768-1, for lengths and angles, is still current. ISO 2768-2, the general geometric tolerances behind the K in “ISO 2768-mK”, was withdrawn in 2021 and replaced by ISO 22081.\n\nMany drawings still say mK, so the contract should state which edition applies. ASME has no general tolerance standard; US title blocks give their own, such as “X.X ±0.1”.',
          ],
          why: [
            'General tolerances sit in a standard, and a standard gets new editions. If a part is withdrawn, the old code points to something that no longer exists. That is why the contract must say which edition applies.',
          ],
          simpler: [
            'Think of a travel guide that has stood in the cupboard for ages. The title is the same, but the addresses have changed. A code like mK points to an edition of a standard. If it is not settled which, you may be reading the old booklet.',
          ],
          ask: ['r2'],
        },
        {
          id: 'measure',
          title: 'Measuring the frame',
          teach: [
            'Measuring the frame. A CMM must align in datum order. A functional gauge, a fixed block with pins, checks position at MMC in one go: its pin is the virtual condition, the smallest hole size minus the position tolerance.\n\nAnd a decision rule: under ISO 14253-1, a supplier proves conformity only with a reading inside the spec narrowed by the measurement uncertainty, the guard band. Since 2017, just over 80% of that uncertainty is usually enough.',
          ],
          why: [
            'A gauge imitates the worst allowed case: its pin has the virtual size. If the part fits, it is good. Every measurement has uncertainty, and a decision rule says what you do with a result close to the limit.',
          ],
          simpler: [
            'Think of the metal frame at an airport that your cabin bag has to fit in. If the bag fits, it is fine. If a bag is right on the edge, you hesitate, because the frame is not perfect either. An agreement on what to do then helps.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'dispute',
          title: 'Settling a dispute',
          teach: [
            'Settling a dispute: agree the standard and edition, the datums in order, the gauge or CMM program, and the decision rule. Then measure the same three to five parts both ways and compare.\n\nIf the tolerance is truly too tight, change it properly: a deviation for this batch or an ECN for the drawing, never an informal “we accept it”. A sharp question: which standard, which datums, which decision rule do we both use?',
          ],
          why: [
            'A dispute is settled by repeating the same measurement under equal rules. If the tolerance is then still too tight, that is a drawing problem, and you settle it on paper, with a deviation or an ECN.',
          ],
          simpler: [
            'Think of neighbours who weigh themselves on different scales and argue about the number. They do not settle it by shouting, but by stepping on the same scale and looking there.',
          ],
          example: {
            kind: 'faded',
            text: 'A plate has holes Ø10.2 +0.1/0 with position Ø0.3 Ⓜ to A B C. The customer checks with a functional gauge with a Ø9.9 pin, the supplier with a CMM. Part 1: hole Ø10.20, position deviation Ø0.32. Part 2: hole Ø10.28, position deviation Ø0.36.',
            ask: 'Do the two parts pass by the CMM, and by the gauge?',
            reveal: 'Part 1 is out: at the smallest hole size there is no bonus and 0.30 is allowed, so 0.32 is too much. The pin would not go in either.\n\nPart 2 is good: the hole is 0.08 larger than its smallest size, so 0.38 is allowed and 0.36 fits. The pin goes in. CMM and gauge agree once both apply Ⓜ.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “Our drawing says ISO 2768-mK, theirs is ASME. Before we argue about microns, let’s agree which rulebook we’re in.”',
      recall: [
        {
          q: 'A pin is bent. With a micrometer you measure its thickness in a few spots: good. But the pin does not go through a ring as large as its largest allowed size. Which demand does the ring check, and the micrometer not?',
          options: [
            'That the pin is thick enough in the measured spots',
            'That the pin as a whole stays within its size',
            'That the size was measured loose, without clamping',
            'That the size of the pin is off on one side',
          ],
          answer: 'That the pin as a whole stays within its size',
          why: 'A bent pin takes up more room than a straight one of the same thickness. The micrometer sees one spot at a time, the ring the whole pin. This demand is called the envelope requirement: the part must fit inside its imaginary sleeve.',
        },
        {
          q: 'A shaft must be between 49.95 and 50.05 mm thick. A measurement can be 0.01 mm off. When does the supplier’s measurement prove that the shaft is really good?',
          options: [
            'If it comes out between 49.95 and 50.05 mm',
            'If it comes out between 49.96 and 50.04 mm',
            'If it comes out between 49.94 and 50.06 mm',
            'If the measuring tool was calibrated on time',
          ],
          answer: 'If it comes out between 49.96 and 50.04 mm',
          why: 'If you measure 50.05, the shaft may really be 50.06: too thick. If you measure 50.04, it is still good even with the largest measuring error. So whoever wants to prove something stays 0.01 inside the limit on both sides. The standard ISO 14253-1 gives rules for it.',
        },
        {
          q: 'A drawing says “ISO 2768-mK” for everything without its own tolerance. The m is about sizes, the K about form, such as how flat something is. Why is that K a problem nowadays?',
          options: [
            'The K asks for the part to be hardened before measuring',
            'The K is a class for angles, which belongs to the sizes',
            'The K points to the American rules, not to ISO',
            'The K points to a standard withdrawn in 2021',
          ],
          answer: 'The K points to a standard withdrawn in 2021',
          why: 'The part about sizes (ISO 2768-1) still exists, the part about form (ISO 2768-2) does not. So agree in the contract which edition applies, or the supplier reads the K differently from you.',
        },
        {
          q: 'Your supplier measures that a hole is in the right place. You measure the same part and reject it. Both measuring devices were checked recently. The drawing names no standard. What do you agree on first?',
          options: [
            'Which standard applies and from which faces you measure',
            'Which measuring device you use and who checks it',
            'How many parts you measure again and who is present',
            'How large the measuring error may be and who decides',
          ],
          answer: 'Which standard applies and from which faces you measure',
          why: 'If you measure from another face, you get a different number for the same hole, even with a good device. So you may both have measured correctly. You also agree on the device, the measuring error and the number of parts, but after that: the device has to suit the faces you choose.',
        },
        {
          q: 'A drawing names no standard for its tolerances. Your company reads drawings with the European rules (ISO), your supplier with the American ones (ASME). What can happen?',
          options: [
            'Nothing, as the European one applies by default',
            'Nothing, as the customer picks the standard after delivery',
            'He accepts a part that you reject, or the other way round',
            'The general tolerance on the drawing replaces the standard',
          ],
          answer: 'He accepts a part that you reject, or the other way round',
          why: 'A bent pin, for instance, can be right in ISO and wrong in ASME. Then you are both right by your own rules, and there is a batch that nobody pays for. One line on the drawing prevents that.',
        },
      ],
      practice: [
        {
          q: 'You reject holes that sit right according to your supplier. Put the steps to settle that disagreement in the right order.',
          kind: 'order',
          items: [
            'Agree which standard applies to the drawing',
            'With that standard, read from which faces to measure the holes',
            'Choose a measuring tool that can measure from those faces',
            'Both measure the same parts with it and compare',
          ],
          why: 'The standard says how to read the faces on the drawing. Only with those faces do you know what the measuring tool must be able to do. If you measure earlier, you compare numbers that are not about the same thing, and the talk starts again.',
        },
        {
          q: 'You and a supplier check pins and holes with four measuring tools. What does each one tell you?',
          kind: 'match',
          pairs: [
            ['A ring the pin has to pass through', 'Whether the whole pin fits, even if it is bent'],
            ['A micrometer', 'How thick the pin is in one spot'],
            ['A gauge with fixed pins', 'Whether all holes together sit right, in one go'],
            ['A measuring machine that probes points (CMM)', 'How far a hole is off, after lining up the part'],
          ],
          why: 'A ring and a gauge just say good or bad, but they do so for the whole shape. A micrometer does not see a bend. The measuring machine gives numbers, but first has to know how the part lies.',
        },
      ],
      situation: {
        scene: 'A Dutch supplier makes housings for a US customer. The customer rejects 8% on “form”, using ASME drawings; the supplier’s inspection follows ISO habits and finds nothing wrong.',
        ask: 'What do you propose?',
        model: 'First check the drawing: it invokes ASME Y14.5, so Rule #1 applies and size limits form. Our micrometer checks local size only, so we can miss what their go gauge catches. Can we get their gauge or program, measure five rejected housings both ways, and agree the decision rule? Then we see whether it is a measuring gap or a real process problem.',
        rubric: [
          'Identifies the standard on the drawing and what Rule #1 means',
          'Explains why local size checks miss envelope failures',
          'Proposes measuring the same parts both ways and agreeing rules',
        ],
      },
      sayIt: 'Explain to a commercial manager in 60 seconds why the same part can pass in the Netherlands and fail in the US, and what to agree in the contract.',
      terms: [
        { term: 'ISO 8015', def: 'The ISO GPS default rules, including the independency principle: size and form are independent unless stated.' },
        { term: 'Envelope requirement', def: 'Ⓔ in ISO, the default Rule #1 in ASME: at maximum material size the form must be perfect.' },
        { term: 'Functional gauge', def: 'A gauge with pins at the exact places: if the part fits on it, the position is good.' },
        { term: 'Virtual condition', def: 'The worst-case boundary of a feature at MMC: for a hole, smallest size minus position tolerance.' },
        { term: 'Decision rule', def: 'The agreed rule for when a reading proves conformity, such as ISO 14253-1’s spec, narrowed by a strip for the uncertainty.' },
      ],
    },
    // Topic: P&IDs, schematics and the control system
    {
      id: 'eng.drawings.pid',
      gist: 'A P&ID shows, not to scale, what in a plant is connected to what; line types and tags say what each item is.',
      title: 'Reading a P&ID',
      pre: [
        {
          q: 'On the piping diagram of a plant there is a circle with “PT 101”. Such a circle is an instrument: the first letter says what it measures, the second what it does. What is this?',
          options: ['A pump with the number 101', 'A branch in the pipe with number 101', 'A pressure meter that passes on its value', 'A temperature meter in pipe number 101'],
          answer: 'A pressure meter that passes on its value',
          why: 'The P is for pressure, the T in second place for transmit. In front, a T would mean temperature. The number 101 shows which control loop the instrument belongs to.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What a P&ID shows',
          teach: [
            'A P&ID (piping and instrumentation diagram) is a schematic of pipes, equipment, valves and instruments in a process plant: food, chemicals, water, energy.\n\nIt is not to scale and doesn’t show the real pipe routes. It shows what is connected to what, and how it is measured and controlled. Changes to the plant start with a marked-up P&ID.',
          ],
          why: [
            'A P&ID draws connections and control, not distances. That is why it need not be to scale and stays readable. A change starts here, because only here is the whole picture on one sheet.',
          ],
          simpler: [
            'Think of a family tree. It shows who is related to whom, but not how far apart people live. A P&ID does the same: you see what is connected to what and how it is controlled, but not how long a pipe really is.',
          ],
          ask: ['r4'],
        },
        {
          id: 'lines',
          title: 'Lines and arrows',
          teach: [
            'Lines: a thick solid line is process pipe, with a line number such as DN150-CW-1203 (the size, the medium cooling water and a serial number). A dashed line is an electrical signal. A line with double slashes is pneumatic, a compressed-air signal. Arrows show flow direction.\n\nEquipment has its own tags: P-101 a pump, T-101 a tank, E-101 a heat exchanger.',
          ],
          why: [
            'A line style is a code for what passes through: a liquid, an electrical signal or compressed air. So at a glance you see whether a connection carries material or only information. Arrows give the direction.',
          ],
          simpler: [
            'Think of coloured bins for waste. The colour tells what goes in, without reading a label. In the same way the line type on a P&ID tells what passes through: a liquid, an electrical signal or compressed air.',
          ],
          ask: ['r2'],
        },
        {
          id: 'valves',
          title: 'Valves',
          teach: [
            'Valves are drawn as a bowtie. Filled in black: normally closed.\n\nA bowtie with a dome on top is a control valve: a valve that a controller opens and closes, moved by a pneumatic actuator (an air-driven piston or diaphragm). A check valve lets flow go one way only. A PSV, a pressure safety valve, is a spring-loaded valve that pops open at a set pressure: the last line of defence against overpressure.',
          ],
          why: [
            'A valve decides what happens when things go wrong. A control valve follows a controller, a check valve needs no actuator and a PSV opens through the pressure itself. That last one therefore works without signal or power.',
          ],
          simpler: [
            'Think of the valve of an air mattress. Air goes in, but none comes out, even when you lie on it. A check valve does that with a liquid. A safety valve is the plug that opens when the pressure gets too high.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'tags',
          title: 'Instrument tags',
          teach: [
            'Every instrument has a tag number, built by ISA 5.1. First letter: what is measured: F flow, P pressure, T temperature, L level. Next letters: what it does: I indicate, T transmit, C control, A alarm, S switch, V valve.\n\nFT 201 is a flow transmitter, sending a 4–20 mA signal; TIC 305 a temperature indicating controller. A plain circle is in the field; a circle in a square is on the screen of the DCS, the plant’s central control system.',
          ],
          why: [
            'A tag is a code: the first letter is what is measured, the rest what the instrument does. So you read from letters what it is. A plain circle is in the field, a circle in a square on screen.',
          ],
          simpler: [
            'Think of a licence plate. The letters and digits are not random: they follow a fixed build-up, so you read from them what it is. A tag on a P&ID works the same way. The first letter says what you measure and the next letters say what the instrument does.',
          ],
          ask: ['r1', 'r3', 'c1'],
        },
        {
          id: 'asbuilt',
          title: 'Does the drawing still match?',
          teach: [
            'The classic failure: the P&ID no longer matches the plant. A valve added in a weekend, an extra pipe around a valve never drawn. Engineers call an up-to-date drawing as-built, and walking the plant to check it a walkdown.\n\nCompanies also bend ISA 5.1 their own way, so always read the legend sheet, the first page that defines the symbols. A sharp question: when was this P&ID last walked down?',
          ],
          why: [
            'A plant changes faster than its drawing: an added valve is only on paper once someone updates it. That is why a walkdown compares the drawing with the plant, and the legend sheet says how the symbols are meant.',
          ],
          simpler: [
            'Think of a manual for an older model that sits in the box of a newer device. The pictures look right, but a button is now somewhere else. A P&ID that was not updated after a change in the plant is just as risky.',
          ],
          example: {
            kind: 'worked',
            text: 'Tank T-101 is a large storage tank. On its side sits LT 101, a level transmitter. A dashed line runs to LIC 101, a circle in a square: the level controller on the DCS. Another dashed line runs to LV 101, a control valve on the outlet.\n\nReading: the controller keeps the level at setpoint, its target value, by opening or closing the outlet. LAH 101, a level alarm high, warns the operator at a high level.\n\nSeparately, LSHH 102, at 95%, is wired to close inlet valve XV 103: an independent safety function, not part of normal control.',
          },
          ask: ['r0'],
        },
      ],
      said: 'What engineers say: “LIC one-oh-one throttles the outlet, but the high-high on one-oh-two trips XV one-oh-three. Don’t confuse the control loop with the trip.”',
      recall: [
        {
          q: 'An operator points at a hand valve in a pipe. It is not on the piping diagram of the plant, but it has been there for years. You want to use the diagram to prepare work on that pipe. What do you do first?',
          options: [
            'I follow the diagram, as that is the approved version',
            'I have the pipe walked and compared with the diagram',
            'I go on, as an important valve would have been drawn',
            'I let the operator draw the valve in from memory',
          ],
          answer: 'I have the pipe walked and compared with the diagram',
          hint: 'Think about what was there first: the valve or the drawing?',
          why: 'A plant changes faster than its drawing. If one valve is missing, more things may be missing, and then you might shut off the wrong pipe. Drawing from memory is no check: walk the pipe.',
        },
        {
          q: 'On the piping diagram of a plant there is an instrument with the letters TIC. The first letter says what is measured, the other letters what the instrument does. What is it?',
          options: [
            'A temperature controller that also shows the value',
            'A temperature transmitter for the DCS',
            'A temperature switch with its own small display',
            'A connection for a test instrument',
          ],
          answer: 'A temperature controller that also shows the value',
          why: 'T is for temperature, I for indicate (show) and C for control. A transmitter just passes its value on to the control system (DCS); it gets a second T. A switch gets an S.',
        },
        {
          q: 'On the piping diagram of a plant the pipes are thick, solid lines. Between a meter and a controller runs a thin dashed line. What does it stand for?',
          options: ['A cooling water pipe', 'A pipe yet to come', 'An electrical signal', 'A drain pipe'],
          answer: 'An electrical signal',
          why: 'The meter sends its value to the controller: a signal runs there, no liquid. Dashes usually stand for electrical. For a signal by compressed air there are pairs of slanted strokes through the line.',
        },
        {
          q: 'On the piping diagram of a plant an instrument at a tank has the letters LSHH. The L is for level. What does this instrument do?',
          options: ['It measures the level and also the temperature', 'It switches when the level gets far too high', 'It controls the level and keeps it high', 'It warns when the level gets too low'],
          answer: 'It switches when the level gets far too high',
          why: 'The S is for switch. HH is high-high: above the ordinary high alarm. A switch at that point usually stops something, such as the pump that fills the tank.',
        },
        {
          q: 'A colleague puts a ruler on the piping diagram (P&ID) of a plant, to find out how long the pipe between two tanks is. Why is that number wrong?',
          options: [
            'Because the lengths are on a separate sheet',
            'Because the pipe is drawn thicker than the tanks',
            'Because the tanks have no number on the diagram',
            'Because it shows what is connected, not how far apart',
          ],
          answer: 'Because it shows what is connected, not how far apart',
          why: 'On such a diagram you see which pipe goes to which tank. The drafter puts the tanks where it reads well, and does not copy bends and lengths. For the length you measure outside, or take a drawing to scale.',
        },
        {
          q: 'A tank must not exceed a certain pressure, even if the control, the alarm and the power fail. Which valve is the last resort for that?',
          options: [
            'A control valve, which compressed air opens and closes',
            'A check valve, which lets the flow go one way',
            'A safety valve, which a spring holds shut',
            'A hand valve, which the operator closes before the pump',
          ],
          answer: 'A safety valve, which a spring holds shut',
          why: 'If the pressure becomes higher than the force of the spring, it pushes the valve open by itself. That takes no controller, power or person. On a piping diagram this valve is often marked PSV.',
        },
      ],
      practice: [
        {
          q: 'The piping diagram of a plant shows four kinds of valve. What does each do?',
          kind: 'match',
          pairs: [
            ['Control valve', 'Is opened and closed by a controller'],
            ['Check valve', 'Lets flow go one way only'],
            ['Safety valve (PSV)', 'Opens by itself at a set pressure'],
            ['Black filled-in bowtie', 'A valve that is normally closed'],
          ],
          why: 'A control valve waits for a signal from the controller. The check valve and the safety valve work without a signal: the first on the flow, the second on the pressure. Read filled black as “closed”: normally nothing passes here.',
        },
        {
          q: 'On the piping diagram of a plant everything has a code. An instrument has at least two letters: what it measures and what it does. A pump or vessel has one. Which codes belong to an instrument? Select all that apply.',
          kind: 'all',
          options: ['FT 201', 'P-101', 'TIC 305', 'E-101', 'LAH 101'],
          answers: ['FT 201', 'TIC 305', 'LAH 101'],
          why: 'FT is flow transmitter: it measures the flow and passes it on. TIC controls and shows a temperature. LAH is level alarm high: an alarm at a high level. P-101 is a pump, and E-101 a heat exchanger.',
        },
      ],
      situation: {
        scene: 'You’re in a project meeting at a dairy. A process engineer has the P&ID on the table and proposes removing a manual bypass valve (a hand valve in a pipe that goes around the control valve) “because nobody uses it”.',
        ask: 'What do you ask before the change goes ahead?',
        model: 'Is this P&ID as-built, does it match what’s actually in the plant today? What happens when the control valve fails or needs maintenance: is the bypass how they keep running? And is anything in this loop part of a safety function or an interlock, so that this needs a formal change review?',
        rubric: [
          'Asks whether the P&ID is up to date (as-built)',
          'Asks what the bypass is for in failure or maintenance',
          'Asks about safety functions and the change procedure',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds how to read an instrument tag like FIC 201 on a P&ID.',
      terms: [
        { term: 'P&ID', def: 'Piping and instrumentation diagram: what is connected to what and how it’s controlled.' },
        { term: 'Tag number', def: 'Code like PT 101: measured variable, function, loop number.' },
        { term: 'Transmitter', def: 'Instrument that measures and sends a signal, usually 4–20 mA, to the control system.' },
        { term: 'Control valve', def: 'Valve with an actuator that a controller opens and closes to steer the process.' },
        { term: 'PSV', def: 'Pressure safety valve: opens by itself at a set pressure to protect equipment from overpressure.' },
        { term: 'DCS', def: 'Distributed control system: the central control and operator screens of a process plant.' },
      ],
    },
    {
      id: 'eng.drawings.plc',
      gist: 'A PLC reads inputs and drives outputs; an interlock protects machine and product, a separately designed safety function protects people.',
      title: 'PLC, HMI, SCADA and safety',
      pre: [
        {
          q: 'A guard door on a robot cell is opened while the robot is running. What should stop the robot?',
          options: [
            'The normal stop step in the PLC program',
            'The operator pressing stop on the HMI',
            'The robot’s own collision detection, which senses unexpected force',
            'A safety relay or safety PLC wired for that purpose',
          ],
          answer: 'A safety relay or safety PLC wired for that purpose',
          why: 'An ordinary program or a screen can hang, and a person can be too late. A safety circuit is built separately and also checks itself: if something fails, the robot stops. Collision detection only feels something once the robot has touched you.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What a PLC does',
          teach: [
            'A PLC (programmable logic controller) is an industrial computer that reads inputs (sensors, buttons) and sets outputs (motors, valves) in a fast cycle, often every 10 ms. Common makes: Siemens, Rockwell (Allen-Bradley), Beckhoff, Omron.\n\nMachine sequences are written as steps: step 10 clamp, step 20 drill, step 30 unclamp, each waiting for a condition.',
          ],
          why: [
            'A PLC works in a fixed, fast cycle: read inputs, run the logic, set outputs. A machine sequence is built from steps that each wait for a condition, and that makes the machine predictable.',
          ],
          simpler: [
            'Think of a player piano. The roll with holes decides when which key goes down, and the machine reads the holes again and again. A PLC reads sensors the same way and then switches motors and valves on or off, step by step.',
          ],
          ask: ['r4'],
        },
        {
          id: 'hmi',
          title: 'HMI and SCADA',
          teach: [
            'The HMI (human-machine interface) is the touchscreen at the machine: start, stop, recipes, alarms, setpoints.\n\nSCADA (supervisory control and data acquisition) supervises many PLCs: overview screens, trends, alarms for a whole plant or a whole grid; grid operators run SCADA for their substations. In process plants a DCS combines control and screens in one system.',
          ],
          why: [
            'An HMI belongs to one machine and lets the operator operate. SCADA looks across many PLCs, so it shows trends and alarms for a whole plant or grid. The difference is the reach, not the technology.',
          ],
          simpler: [
            'Think of the panel at one swimming pool and of the lookout tower above a whole beach. At the pool you operate one thing. From the tower you see it all together. An HMI is like that for one machine and SCADA oversees many controllers.',
          ],
          ask: ['r2'],
        },
        {
          id: 'interlock',
          title: 'Interlock or safety function',
          teach: [
            'An interlock is a condition that blocks an action: the pump can’t start with the suction valve closed. Process interlocks protect equipment and product.\n\nA safety function protects people and is designed separately: a safety PLC or safety relays, with its own reliability level (such as PL or SIL): the higher the level, the more reliable the function must be. It is never bypassed with a wire bridge.',
          ],
          why: [
            'A process interlock may sometimes fail without anyone getting hurt, a safety function may not. That is why it gets its own device and a reliability level, and you never remove it with a wire bridge.',
          ],
          simpler: [
            'Think of a train. The driver controls the speed to keep to the timetable. The automatic brake that stops the train at a red signal is separate: it protects people and does not depend on the driver. A safety function stands apart from the normal control in the same way.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'change',
          title: 'Before you change a sequence',
          teach: [
            'Before changing a sequence, ask: what does this step protect? Is it part of a safety function, which needs a risk assessment and validation? Who owns the code, and is there a backup? How do we test and roll back?\n\nAnd ask for the bypass list. A bypass is a sensor or interlock deliberately switched off or bridged; many plants have them “temporarily” in place for years.',
          ],
          why: [
            'A step in a sequence can protect something you cannot see. That is why you first ask what it protects, and whether you can roll back. Bypasses that stayed “temporary” are protections nobody counts any more.',
          ],
          simpler: [
            'Think of a pilot before take-off. They go through a list, even if the plane has flown for years. Before you change a step in a machine you do the same: what does this step protect, who has the code and can you go back?',
          ],
          ask: ['r3'],
        },
        {
          id: 'bypass',
          title: 'Defeating protections',
          teach: [
            'Defeating guards is common: a German survey by the statutory accident insurers estimated that over a third of protective devices on machines were manipulated, temporarily or permanently. Usually because the guard gets in the way of the job.\n\nSo the fix is often a better design, not a stricter rule. A sharp question on a plant walk: which bypasses are active right now, who approved them, and when do they expire?',
          ],
          why: [
            'People defeat a protection that gets in the way of their work. A stricter rule only moves that around, while a design that keeps the protection out of the way removes the reason.',
          ],
          simpler: [
            'Think of a gap in a hedge that people walk through because the way round is long. A sign forbidding it helps little. A gate where people actually walk does help. The same goes for protections that get in the way of the work.',
          ],
          example: {
            kind: 'worked',
            text: 'A packaging machine runs at 28 seconds a cycle. The team wants to start the pusher before sensor B12 confirms “box in position”, saving 3 seconds.\n\nThe controls engineer checks: step 40 waits for B12 to prevent jams, a process interlock, not a safety function. The infeed light curtain, a row of light beams that stops the machine when someone reaches in, is wired to the safety PLC (PL d) and stays untouched.\n\nPlan: back up program v2.3, change in test mode, run one shift, measure. Result: cycle 25 seconds, jams still 2 per shift. On an 8-hour shift that’s about 123 extra cycles.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'What engineers say: “Sure, we can skip that wait step, it’s just a process interlock. But the light curtain’s on the safety PLC, nobody touches that without a risk assessment.”',
      recall: [
        {
          q: 'A machine makes a product every 20 seconds and waits 2 seconds in a fixed step. Someone wants to remove that wait. The line runs all day. What is the best way to decide whether it is worth it?',
          options: [
            'Ask the operators whether the line feels faster without the step',
            'Look at the percentage: 10% faster is worth it',
            'Work out what it brings per day, and ask what the step is for',
            'Wait for the next big maintenance stop and decide then',
          ],
          answer: 'Work out what it brings per day, and ask what the step is for',
          why: 'Two seconds seems like nothing, but over a day it is hundreds of extra products. Still, the step may be there for a reason: glue that has to dry, or an arm that has to be clear first. You need to know both sides.',
        },
        {
          q: 'A machine sometimes stops by itself. Usually that is to spare the machine or the product. One of these stops is a safety function, with stricter demands. Which one?',
          hint: 'Ask of each example: what goes wrong if it fails, a product or a person?',
          options: [
            'A pump that won’t start with the suction valve closed',
            'A conveyor that stops when the next machine downstream is completely full',
            'A light curtain that stops a robot when someone reaches in',
            'A step that waits for a box to be in position',
          ],
          answer: 'A light curtain that stops a robot when someone reaches in',
          why: 'The other three are about damage or a disruption. Here someone can get hurt if the stop does not work. That is why it is designed separately and tested regularly. The other stops are called process interlocks.',
        },
        {
          q: 'In a plant the operator has an HMI at his machine, a screen with buttons. The control room runs SCADA. What is the difference?',
          options: [
            'SCADA shows many machines together, an HMI one machine',
            'SCADA works over cables, an HMI works wirelessly',
            'SCADA protects the people, an HMI controls the machine',
            'SCADA is the new version, an HMI the old version',
          ],
          answer: 'SCADA shows many machines together, an HMI one machine',
          why: 'An HMI is the screen with which the operator runs one machine. SCADA collects the data from all machines, so someone in the control room sees the whole plant. Protecting people is the job of neither.',
        },
        {
          q: 'A machine waits a moment in each round before its arm moves. A colleague wants to take that waiting step out of the program, to save time. What do you ask first?',
          options: [
            '“How many seconds per round do we gain?”',
            '“In which language was the program written?”',
            '“When can we train the operators?”',
            '“Why was that waiting step put in?”',
          ],
          answer: '“Why was that waiting step put in?”',
          why: 'Perhaps the arm waits until nobody can reach it, or until a clamp is open. Then the time gained brings an accident or damage. If the step protects people, a risk assessment has to come first.',
        },
        {
          q: 'A machine is controlled by a PLC, a small industrial computer. It runs through the same round many times a second. What does it do in such a round?',
          options: [
            'It reads the sensors and turns motors and valves on or off',
            'It measures how fast the motors turn and stores the figures',
            'It shows the operator on a screen how things are going',
            'It looks whether people are too close and stops the machine',
          ],
          answer: 'It reads the sensors and turns motors and valves on or off',
          why: 'That way the machine responds almost at once: if the box is there, the belt starts. Showing how things are going is the work of a screen (HMI). Protecting people is done by a separate safety circuit.',
        },
      ],
      practice: [
        {
          q: 'A programmer of machine controls talks with you about a machine. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Process interlock', 'Protects machine and product'],
            ['Safety function', 'Protects people and is designed separately'],
            ['Bypass', 'A sensor or interlock deliberately switched off or bridged'],
            ['HMI', 'The touchscreen at one machine'],
          ],
          why: 'A door that must be shut to prevent a spill is a process interlock. A light curtain that sees a hand is a safety function. A bypass switches such a check off. That is why you write down who does it, why and until when.',
        },
        {
          q: 'You are going to change the program of a running machine carefully. Put the steps in the right order.',
          kind: 'order',
          items: ['Make a copy of the current program to fall back on', 'With that copy at hand, make the change in test mode', 'After a good test, run a shift with the change', 'Compare the figures of that shift with the old situation'],
          why: 'Without a copy you cannot go back if the test goes wrong, so that comes before anything else. In test mode a mistake does not break a product or a machine. And only when a whole shift has run with it do you have figures to compare.',
        },
      ],
      situation: {
        scene: 'You’re on a plant walk at a building materials client. At the palletiser, the machine that stacks products onto pallets, a sensor is bypassed with a wire bridge in the cabinet. The team leader says: “It gave false stops, so maintenance bridged it last year.”',
        ask: 'What do you ask?',
        model: 'What does that sensor protect: is it part of the guarding or just a process check? Who approved the bypass, and is it on a bypass register? If it’s safety-related, this needs fixing today; if not, it still needs a proper repair of the false stops rather than a permanent bridge. I’d like the maintenance lead and the safety officer to look at it now.',
        rubric: [
          'Asks whether the sensor is safety-related',
          'Asks about approval and a bypass register',
          'Escalates appropriately and asks for the real cause to be fixed',
        ],
      },
      sayIt: 'Explain to a project sponsor in 60 seconds the difference between a process interlock and a safety function, and why it matters for your project.',
      terms: [
        { term: 'PLC', def: 'Programmable logic controller: the small industrial computer that runs a machine’s sequence.' },
        { term: 'HMI', def: 'Human-machine interface: the screen where the operator sees states and alarms and chooses recipes.' },
        { term: 'SCADA', def: 'Supervisory control and data acquisition: a system to monitor and operate a whole installation on screens.' },
        { term: 'Interlock', def: 'A rule in the PLC that blocks the next step until all checks are OK.' },
        { term: 'Safety function', def: 'What the safety system does when a risk occurs, such as stopping the robot when the door opens.' },
        { term: 'Bypass', def: 'A sensor or interlock deliberately switched off or bridged; it needs approval, a register and an end date.' },
      ],
    },
    {
      id: 'eng.drawings.electrical',
      gist: 'Contacts are drawn at rest; a reference designation gives function, location and device; contact numbers ending in 3-4 are make contacts, 1-2 break contacts.',
      title: 'Reading an electrical schematic',
      pre: [
        {
          q: 'A relay is a switch that flips when current runs through its coil. In which state are its contacts drawn on a circuit diagram?',
          hint: 'A drawing has to pick one fixed state. Which state can everyone picture without explanation?',
          options: [
            'At rest: coil off, nothing pressed',
            'In the state while the machine is running',
            'Closed, so the circuit diagram reads easily',
            'Energised: coil on, so you see the action',
          ],
          answer: 'At rest: coil off, nothing pressed',
          why: 'Everyone draws the same state: no current, and nobody pressing anything. From there you follow what happens when someone presses start. So a contact drawn open can be closed in the running machine.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Kinds of diagrams',
          teach: [
            'A circuit diagram shows how a circuit works, with symbols from IEC 60617; a wiring diagram shows the physical wires and terminals; a layout shows where devices sit in the cabinet. Contacts are drawn in rest: no power on the coil, nothing pressed.\n\nMost machine schematics split a power circuit (supply, breaker, contactor, overload relay, motor) from a control circuit at 24 V DC or 230 V AC: buttons, coils and PLC inputs and outputs.',
          ],
          why: [
            'A circuit raises three questions: how it works, which wires run where, and where everything sits. Each kind answers one, so you use them side by side. Contacts drawn at rest make the operation easy to follow.',
          ],
          simpler: [
            'Think of an orchestra. The score shows how the piece sounds, the seating plan shows where the musicians sit and the cable list for the microphones shows what hangs on what. In the same way there are different kinds of diagrams for a circuit.',
          ],
          ask: ['r4'],
        },
        {
          id: 'refs',
          title: 'Reference designation',
          teach: [
            'Each device has a reference designation (IEC 81346). The sign tells you the aspect: “=” what it does (function), “+” where it is (location, such as +CAB1), “−” which device it is (product).\n\nCommon letters: −Q1 a contactor, −M1 a motor, −K1 a relay, −F1 a fuse or overload relay, −S1 a push button. Older drawings use other codes, such as K1M for a contactor.',
          ],
          why: [
            'A code like =PUMP1+CAB1−Q1 says in one line what it does, where it is and what it is. So you find a device in cabinet and schematic without guessing, even on older drawings with other codes.',
          ],
          simpler: [
            'Think of an address. Street, house number and town together say where something is. A reference designation does that for a device in a cabinet: the sign in front says whether you read the function, the place or the device.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'contacts',
          title: 'Make and break contacts',
          teach: [
            'Contact numbers tell the type. A normally open contact (NO) closes when actuated; its terminals end in 3-4, such as 13-14. A normally closed contact (NC) opens; it ends in 1-2, such as 11-12. A coil is A1-A2; main contacts 1-2, 3-4, 5-6; the overload relay’s NC is 95-96.\n\nUnder each coil a small table, the cross-reference, says on which page and column each of its contacts is drawn: /5.3 is page 5, column 3.',
          ],
          why: [
            'The last digits of the terminal numbers say how a contact reacts: ending in 3-4 it closes when actuated, ending in 1-2 it opens. So you read the behaviour without the symbol, even in a cross-reference.',
          ],
          simpler: [
            'Think of an alarm loop along the windows. While the loop is closed, current flows and it stays quiet. If the wire is cut, the alarm sounds. That is a break contact: closed at rest, open when actuated. A doorbell works the other way round, like a make contact.',
          ],
          ask: ['r1'],
        },
        {
          id: 'selfhold',
          title: 'Self-holding',
          teach: [
            'The classic start–stop circuit: the overload NC 95-96 and the stop button NC in series, then the start button NO, with a NO contact of the contactor itself in parallel. Press start, the coil pulls in, and that own contact keeps it on after you let go: self-holding.\n\nStop is NC on purpose: a broken wire stops the machine. Coils also need enough voltage: IEC 60947 requires a contactor to close anywhere between 85% and 110% of its rated coil voltage; below that, closing is not guaranteed.',
          ],
          why: [
            'The own contact in parallel with start takes over from the button once the coil pulls in: the coil keeps itself on. Stop is an NC contact, so a broken wire stops the machine instead of leaving it on.',
          ],
          simpler: [
            'Think of the button at a pedestrian crossing. You press it briefly and the waiting light stays on after you let go, because the circuit keeps itself switched on. The coil holds itself on in the same way, with a contact of its own.',
          ],
          ask: ['r2', 'r0', 'c1'],
        },
        {
          id: 'use',
          title: 'Using the schematic',
          teach: [
            'In practice: terminal X1:12 is terminal 12 on strip X1, so the drawing tells an electrician exactly where to measure. You read; a skilled person appointed under NEN 3140 measures (Safety on the floor and in the substation).\n\nThe usual failure is the same as on P&IDs: the cabinet was changed and the schematic in its door pocket was not. A sharp question: is the schematic in this cabinet the as-built revision?',
          ],
          why: [
            'A schematic tells an electrician exactly where to measure, but only if it matches the cabinet. If the cabinet was changed and the schematic was not, you measure in the wrong place.',
          ],
          simpler: [
            'Think of the stickers in a meter cupboard. After a renovation the circuits are wired differently, but the stickers were not replaced. Whoever trusts them switches off the wrong circuit. A schematic that does not match the cabinet is just as dangerous.',
          ],
          example: {
            kind: 'faded',
            text: 'Conveyor motor −M1 won’t start. Schematic page 4, control circuit at 24 V DC: −F2 (95-96) → −S0 stop (11-12) → −S1 start (13-14), with −Q1 (13-14) in parallel → coil −Q1 (A1-A2). The electrician measures, with the start button held: 24 V on −S0 terminals 11 and 12, 24 V on −S1 terminal 13, 0 V on terminal 14. The overload relay is not tripped.',
            ask: 'Where is the fault, and which parts of the chain are fine?',
            reveal: 'Voltage arrives at −S1 13 but not at 14 while start is held, so the start button’s NO contact does not close: a worn or broken button, or a loose wire on it.\n\nStop and overload are fine: both pass 24 V.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What electricians say: “Twenty-four on thirteen, nothing on fourteen with start held. It’s the button, not the contactor. Check the drawing’s as-built before I swap anything.”',
      recall: [
        {
          q: 'A contactor turns a motor on: a coil pulls it shut against a spring. The coil is made for 24 volts. The contactor sometimes does not close, and the electrician then measures 19 volts at the coil. What do you find out now?',
          options: [
            'Which new coil fits, as this one has burnt out',
            'Whether it is the motor, as 19 volts is enough',
            'Which stop button is open, as there is no voltage',
            'Where on the way to the coil 5 volts get lost',
          ],
          answer: 'Where on the way to the coil 5 volts get lost',
          why: 'With too little voltage the coil pulls too weakly and the spring sometimes wins. So the coil itself may be fine. Often it is a long thin wire, a bad contact or a power supply under too heavy a load.',
        },
        {
          q: 'A relay has a contact with the numbers 21 and 22. On a diagram the last digit of each number shows what kind of contact it is: 1-2 or 3-4. What does this contact do when the relay turns on?',
          options: [
            'The contact closes, so that current flows',
            'It puts voltage on the coil of the relay',
            'The contact opens, so that the current stops',
            'It carries the heavy current to the motor',
          ],
          answer: 'The contact opens, so that the current stops',
          why: 'If the numbers end in 1 and 2, it is a normally closed contact: closed at rest, open when the relay turns on. Numbers ending in 3 and 4 are a normally open contact, which works the other way round. The 2 in front just says it is the second contact.',
        },
        {
          q: 'You press the start button of a motor briefly and let go. The motor keeps running. The motor switch has a contact of its own next to the start button, which closes as soon as it turns on. What does that contact do?',
          options: [
            'It stops the motor when the load gets too heavy',
            'It keeps the switch on after you have let go',
            'It protects the start button from wear and sparks',
            'It carries the heavy current that makes the motor run',
          ],
          answer: 'It keeps the switch on after you have let go',
          why: 'The current first runs through the button, and after you let go through this contact around it. That is called self-holding. If the power fails, the contact opens too, and the motor does not start by itself when the power returns.',
        },
        {
          q: 'In an electrical diagram a device has the code =PUMP1+CAB1−Q1. CAB is short for cabinet. So what does the part with the plus tell you?',
          hint: 'Each of the three signs answers its own question about a device. Read PUMP1, CAB1 and Q1: which question goes with the plus?',
          options: ['Where the device is located', 'What type of device it is', 'What the device is used for', 'Which terminal the wire is on'],
          answer: 'Where the device is located',
          why: 'The code reads like an address in three parts. After = comes what it is for (pump 1), after + where it is (cabinet 1) and after − which device it is (switch Q1). That is how you find it in a hall full of cabinets.',
        },
        {
          q: 'A motor does not start. The electrician already understands how the circuit works and where the cabinet is. Now he wants to know which wire belongs on terminal 12. What does he pick up?',
          options: [
            'The wiring diagram',
            'The circuit diagram',
            'The cabinet layout',
            'The list of devices',
          ],
          answer: 'The wiring diagram',
          why: 'The wiring diagram names each terminal with the wire on it. The circuit diagram shows how the circuit works, the cabinet layout where each device sits and the parts list what to order.',
        },
        {
          q: 'According to the schematic there are 230 volts on a terminal in the control cabinet. You want to know whether that is so, and you know exactly where to measure. Who measures it?',
          options: [
            'You, because you can read the schematic well',
            'The operator, if you point out the terminal',
            'A skilled person appointed for this work',
            'A hired electrician, because of the diploma',
          ],
          answer: 'A skilled person appointed for this work',
          why: 'Measuring in a live cabinet can give you a shock or an arc flash. So you or the operator would be dangerous, even with the right schematic. A diploma by itself is not enough: under NEN 3140 someone must be appointed for this work. Your part is to say which terminal it is.',
        },
      ],
      practice: [
        {
          q: 'On an electrical diagram each device gets a dash, a letter and a number. Which device goes with which code?',
          kind: 'match',
          pairs: [
            ['−Q1', 'The heavy switch that turns the motor on'],
            ['−M1', 'Motor'],
            ['−K1', 'A relay: a small switch in the control circuit'],
            ['−S1', 'Push button'],
          ],
          why: 'The S is for switch and the M for motor. K and Q look alike: both do switching. K does the light work in the control circuit, Q carries the heavy current to the motor. That heavy one is called a contactor.',
        },
        {
          q: 'After a press on start, the motor switch of a conveyor holds itself in as long as it gets current. The motor is overloaded and a protection cuts that current. What happens now and afterwards? Select all that apply.',
          kind: 'all',
          options: [
            'The belt keeps running until someone presses stop',
            'The motor switch drops out and the belt stops',
            'You must press stop first, or start will not work',
            'After the reset the belt stands still until someone presses start',
            'The belt runs again by itself once the protection is reset',
          ],
          answers: ['The motor switch drops out and the belt stops', 'After the reset the belt stands still until someone presses start'],
          why: 'Without current the switch lets go, and then nothing holds it any more. After the reset there is voltage again, but it takes the start button to pull it in. That is safe: the belt does not start moving unexpectedly.',
        },
      ],
      situation: {
        scene: 'At a food plant, a filler stops several times a week with “motor fault”. Each time an electrician spends an hour finding the cause, because, he says, “the drawings in the cabinet are useless”.',
        ask: 'What do you ask?',
        model: 'Is the schematic in that cabinet the as-built revision, or have changes been made since? If the drawings are wrong, every fault costs an hour of searching, and the fix is updating them, not faster electricians. Can we log the next five faults with where they were found on the drawing, and ask who owns updating the schematics after a modification?',
        rubric: [
          'Asks whether the cabinet schematic is as-built',
          'Links wrong drawings to long fault-finding time',
          'Proposes logging faults and naming an owner for drawing updates',
        ],
      },
      sayIt: 'Explain to a maintenance planner in 60 seconds how to read a contact number and a reference designation on an electrical schematic.',
      terms: [
        { term: 'Circuit diagram', def: 'A schematic that shows how a circuit works, with contacts drawn in rest (IEC 60617 symbols).' },
        { term: 'Reference designation', def: 'The code of a device under IEC 81346: “=” function, “+” location, “−” product, such as −Q1.' },
        { term: 'Normally open contact', def: 'A contact that closes when actuated; terminals ending in 3-4. Short: NO.' },
        { term: 'Normally closed contact', def: 'A contact that opens when actuated; terminals ending in 1-2. Short: NC.' },
        { term: 'Self-holding', def: 'A contactor’s own NO contact in parallel with start, keeping the coil on after start is released.' },
        { term: 'Cross-reference', def: 'The note under a coil that says on which page and column each of its contacts is drawn.' },
      ],
    },
    {
      id: 'eng.drawings.sis',
      gist: 'A process plant protects in layers; a safety function is sensor, logic and final element, and the SIL says how much risk reduction is needed.',
      title: 'Trips and safety functions on the drawings',
      pre: [
        {
          q: 'A safeguard on a tank has to close a valve when the level gets too high. That has not been needed in three years, and nobody tested it. A colleague says: “So it works well.” What is the best answer?',
          options: [
            '“No, after three years the sensor is worn out.”',
            '“No, then the level has been set wrongly.”',
            '“You cannot know: a stuck valve does not show now.”',
            '“Yes, a broken valve would have given a fault by now.”',
          ],
          answer: '“You cannot know: a stuck valve does not show now.”',
          why: 'A safeguard waits in silence. If the valve is stuck or the sensor is dead, nobody notices, and no fault appears by itself. You find out when the tank overflows, and that is dangerous. A periodic proof test shows whether everything works. Whether something is broken now, you do not know without a test.',
        },
      ],
      parts: [
        {
          id: 'layers',
          title: 'Layers of protection',
          model: { id: 'eng.drawings.sis.layers', after: 0 },
          teach: [
            'A process plant protects in layers: basic control (the DCS loops), alarms with an operator who responds, the safety instrumented system (SIS) with its own sensors, logic and valves, then mechanical relief such as a PSV.\n\nIEC 61511 is the standard for the SIS in process plants. On the P&ID its instruments often have their own tag series or marking; the legend sheet tells you which.',
          ],
          why: [
            'A layer can fail, so a plant protects itself in layers that work independently. A failing control loop or an operator who is too late does not become an accident right away.',
          ],
          simpler: [
            'Think of a castle with a moat, a wall and a tower. If the moat fails, the wall still holds. A plant protects itself in layers in the same way: control, alarm with an operator, a safety system and then a safety valve.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'sif',
          title: 'Sensor, logic, final element',
          model: { id: 'eng.drawings.sis.sif', after: 0 },
          teach: [
            'Each safety instrumented function (SIF) is sensor, logic and final element: LSHH 102 sees high-high level, the logic closes XV 103. Its SIL (safety integrity level) follows from the risk reduction needed; for rarely demanded functions: SIL 1 is a factor 10 to 100, each higher level a factor 10 more.\n\nThe factor is 1/PFD, the average probability of failure on demand. A HAZOP (a structured what-if review) finds hazards; a LOPA (layer of protection analysis) sets the target. A SIF usually has its own sensor.',
          ],
          why: [
            'A trip is a chain of sensor, logic and valve, and as strong as its weakest link. That is why the whole chain gets a SIL: the failure probability of the sum, not of the valve alone.',
          ],
          simpler: [
            'Think of a sprinkler head with a small glass bulb. The bulb feels the heat, bursts and the water flows. Sensing, deciding and acting all sit in the small thing itself. In a safety function they are a sensor, a logic and a valve.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'ce',
          title: 'The cause and effect matrix',
          model: { id: 'eng.drawings.sis.ce', after: 0 },
          teach: [
            'The cause and effect matrix (C&E) shows all trips on one sheet. Rows are causes, the trip initiators such as LSHH 102 or PSHH 205; columns are effects, such as close XV 103 or stop P-101. An X where they cross means that cause triggers that effect.\n\nRead a row to see everything one trip does; read a column to see everything that stops one pump.',
          ],
          why: [
            'A trip with many causes and effects cannot be overseen in text. The matrix puts them in rows and columns, so you see what one cause stops or what makes one pump stop.',
          ],
          simpler: [
            'Think of a school timetable. The rows hold the classes and the columns the lessons. A cross says where something coincides. An X in a matrix likewise says which cause has which effect.',
          ],
          ask: ['r2'],
        },
        {
          id: 'failsafe',
          title: 'Fail-safe and proof test',
          teach: [
            'Fail-safe: trip valves are drawn with a fail position, FC (fail closed), FO (fail open) or FL (fail last), per ISA 5.1. Trips usually work de-energise-to-trip, so a power or air failure also drives the valve to safe.\n\nA proof test is the periodic test that a SIF really works, for example yearly, with the sensor driven to its trip point and the valve seen to move. Any bypass during the test is logged and removed.',
          ],
          why: [
            'A trip must work when everything fails, so a loss of power or air must drive to the same state as a trip. That is why a spring pushes the valve to safe and you trip by removing the signal.',
          ],
          simpler: [
            'Think of the brake of a lift. A spring presses the brake shut and only power holds it open. If the power fails, the lift stays put. A trip valve likewise falls to the safe position on loss of air or signal.',
          ],
          ask: ['r3'],
        },
        {
          id: 'failure',
          title: 'How trips fail',
          teach: [
            'Failure modes: a trip bypassed for start-up and forgotten; false trips that teach operators to bypass; a trip setpoint changed in the DCS without review; a C&E matrix not updated after a change, so it no longer matches the logic.\n\nA bypass is extra dangerous here, because it switches a trip off.\n\nAny change to a trip goes through management of change (MOC): a formal review before it goes live. A sharp question: which trips are bypassed right now, since when, and is the C&E matrix as-built?',
          ],
          why: [
            'A trip rarely fails through technology, more often through what changes around it: a bypass, a trip setpoint or a matrix that was not updated. That is why every change goes through a review and the drawing stays as-built.',
          ],
          simpler: [
            'Think of a warning light in a car with a piece of tape on it because it stays on. The problem is not gone, only no longer visible. It is the same with a bypassed trip that nobody tracks any more.',
          ],
          example: {
            kind: 'faded',
            text: 'Tank T-101’s overfill trip LSHH 102 is a single level switch. Last year it tripped 6 times, all false: the switch was fouled. Each false trip stops the plant for 3 hours at 12 tonnes per hour: 216 tonnes of lost output in all. The team proposes three level transmitters with 2oo3 voting.',
            ask: 'Does 2oo3 solve this problem, and does it make the trip weaker?',
            reveal: 'It solves it and does not make the trip weaker: one fouled transmitter no longer stops the plant, and if one fails dangerously the other two still trip.\n\nThe 216 tonnes of false downtime go away. The change itself is still a change to a trip, though, and needs care.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “That high-high has tripped us six times for nothing. Fine, go two-out-of-three, but it goes through MOC and the C&E gets updated the same day.”',
      recall: [
        {
          q: 'A protection shuts the feed to a tank when the pressure gets too high. How strict the demand is, is given by a level: SIL 1 to 4. This protection has to go from SIL 1 to SIL 2. What does that ask?',
          options: [
            'It has to act a good deal faster than now, once the pressure is too high',
            'It has to act later, so that the operator can do something first',
            'It has to get one more valve, as a higher level comes with an extra valve',
            'It has to be more reliable: fail at most 1 in 100 times, not 1 in 10',
          ],
          answer: 'It has to be more reliable: fail at most 1 in 100 times, not 1 in 10',
          why: 'Each level makes the allowed chance of failing ten times smaller. How you get there is not fixed: better sensors, testing more often or doing something twice. So a second valve can help, but does not come with a level by itself.',
        },
        {
          q: 'One switch protects a tank against overflowing. The team wants to replace it with three meters, of which two have to agree. Someone says: “That is safer, so we can convert it tomorrow.” What do you answer?',
          options: [
            'First we assess the change, and we test before use.',
            'First we update the drawing, and then we convert.',
            'First we convert, and we test at the yearly check.',
            'First we wait for the next risk study of the plant.',
          ],
          answer: 'First we assess the change, and we test before use.',
          why: 'An improvement can contain a mistake too, and without an assessment and a test you notice it only when the tank overflows. A correct drawing or a test months later does not take that danger away. Such an assessment is called management of change (MOC). You do not have to wait for the big risk study.',
        },
        {
          q: 'Pump P-101 stopped by itself last night. In the cause and effect matrix each cause has a row and each effect has a column. You want to know which protections can stop this pump. Where do you look?',
          hint: 'Is a pump that stops a cause or an effect?',
          options: [
            'In one row: which columns have a cross',
            'In one column: which rows have a cross',
            'In one column: which rows have an empty box',
            'In one row: which columns have an empty box',
          ],
          answer: 'In one column: which rows have a cross',
          why: 'A pump that stops is an effect, so the pump has its own column. Each cross in it belongs to a cause that stops the pump. You read a row for the opposite question: what does this one protection do? An empty box says that the two have nothing to do with each other.',
        },
        {
          q: 'On the piping diagram of a plant a valve in a gas line has the letters FC. It is worked by compressed air. What happens when that air is lost?',
          options: [
            'It stays where it was',
            'It opens, so the gas valve can vent pressure',
            'It closes, even though the air is gone',
            'It opens or closes, that is chance',
          ],
          answer: 'It closes, even though the air is gone',
          why: 'FC is fail closed: shut when something fails. A spring pushes the valve shut as soon as the air is lost. The designer chooses this when closed is the safe position, as here with gas. For cooling water, open can be safer: fail open (FO).',
        },
        {
          q: 'A tank is getting too full. The normal control cannot bring it under control and nobody responds to the alarm. The pressure is still normal. What should step in first now?',
          options: [
            'The normal control, with a second valve as backup',
            'A separate safeguard with its own sensor and valve',
            'The relief valve, which opens at too high a pressure',
            'A second alarm, which goes off at another operator',
          ],
          answer: 'A separate safeguard with its own sensor and valve',
          why: 'The control and the person have both failed already, so something has to step in that depends on neither. Such a separate safeguard is called a SIS. The relief valve is the layer after that: it opens at too high a pressure and then lets something escape. A second alarm relies on a person again.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'A tank has an alarm for the operator and a separate protection that shuts off the feed. If one fails, the other must still work. What can make them fail together after all? Choose all correct answers.',
          options: [
            'They use the same level sensor',
            'They act at a different level',
            'They run in the same controller',
            'They are on the same drawing',
          ],
          answers: [
            'They use the same level sensor',
            'They run in the same controller',
          ],
          why: 'Two layers only help if they work independently of each other. If a shared sensor gets stuck, they both see a half-full tank. If a shared controller fails, neither of them works. That is why a SIS has its own sensors and its own logic. A different level is what you want: first the alarm, then the protection.',
        },
        {
          q: 'A team designs the protection of a new chemical plant. Four abbreviations come up in the meeting. What does each mean?',
          kind: 'match',
          pairs: [
            ['SIF', 'One protection: a sensor, a controller and a valve'],
            ['HAZOP', 'Going through together, step by step, what can go wrong'],
            ['LOPA', 'Deciding how much protection has to be added'],
            ['PFD', 'The chance that the protection fails when it is needed'],
          ],
          why: 'They follow on from each other. With a HAZOP you look for the hazards, with a LOPA you see whether there is enough protection. If there is too little, you build a SIF. The PFD shows whether that is reliable enough.',
        },
      ],
      situation: {
        scene: 'At a chemicals client, the shift log shows that a high-pressure trip on a reactor has been in bypass for “start-up” for five weeks. Production says it keeps tripping falsely and they can’t afford the stops.',
        ask: 'What do you ask and propose?',
        model: 'Who approved this bypass, is it on the register, and what compensates for it now: extra rounds, a manual watch? Five weeks is not start-up. The false trips are a real cost, so let’s fix their cause, whether a sensor, its setpoint or voting, through MOC, and get the trip back in service. I’d escalate today to the plant manager and the process safety engineer.',
        rubric: [
          'Asks about approval, the register and compensating measures',
          'Treats the false trips as a cause to fix, not a reason to bypass',
          'Escalates to plant management and process safety',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds how to read a cause and effect matrix, and why a bypassed trip is a management issue.',
      terms: [
        { term: 'Safety instrumented system', def: 'The separate sensors, logic and valves that bring a process to a safe state when control fails (IEC 61511). Short: SIS.' },
        { term: 'Safety instrumented function', def: 'One protective function of the SIS: sensor, logic and final element, with its own SIL. Short: SIF.' },
        { term: 'Cause and effect matrix', def: 'A table with trip causes as rows and effects as columns; an X means that cause triggers that effect. Short: C&E.' },
        { term: 'Fail position', def: 'Where a valve goes on loss of air or signal: FC fail closed, FO fail open, FL fail last.' },
        { term: 'Proof test', def: 'A periodic test that a safety function really works, from sensor to valve.' },
      ],
    },
    // Topic: Control loops and PID
    {
      id: 'eng.drawings.loop',
      gist: 'A control loop measures, compares with the setpoint and corrects; SP, PV and OP together show whether the loop can still cope.',
      figure: 'eng.drawings.loop',
      title: 'The control loop',
      pre: [
        {
          q: 'A dishwasher runs a fixed 90-minute program without measuring how clean the dishes are. What kind of control is that?',
          options: ['Closed loop', 'Open loop', 'Cascade control', 'PID control'],
          answer: 'Open loop',
          why: 'The program stops after 90 minutes, even if there is still dirt on the plates. Nothing looks at the result, so nothing corrects. A closed loop would measure how dirty the water still is and wash longer or shorter.',
        },
      ],
      parts: [
        {
          id: 'parts',
          title: 'The parts of a control loop',
          teach: [
            'Every control loop has four parts. A sensor measures the process value (PV), say 72.4 °C. The controller compares it with the setpoint (SP), the target, say 75 °C, and computes the error: SP − PV = 2.6 °C.\n\nAn actuator, the part that acts, for example a steam valve, changes the process. What the controller sends it is the output (OP), 0 to 100%. And the process responds, with some delay.',
          ],
          why: [
            'A control loop closes a circle: measure, compare, act. The error SP − PV is all the controller needs to know what to do, and the process reacts with a delay.',
          ],
          simpler: [
            'Think of the thermostat at home. A sensor measures the room temperature, the thermostat compares it with what you have set, and the boiler works harder or softer. The house then warms up slowly. The four parts of a control loop work together in the same way.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'feedback',
          title: 'Feedback or not',
          teach: [
            'Closed loop means feedback: measure, compare, correct, and again, many times a second.\n\nOpen loop means no measurement of the result: a timer, a fixed valve position, a recipe that says “heat for 10 minutes”. Open loop can’t correct for disturbances, outside changes such as colder product or lower steam pressure.',
          ],
          why: [
            'Only a measured result can be fed back. With open control nothing knows whether the result is right, so a disturbance from outside goes unnoticed and uncorrected.',
          ],
          simpler: [
            'Think of a tightrope walker. With open eyes you notice straight away that you lean and correct. Working through a fixed routine blindfold leaves a side wind unnoticed. The former is feedback, the latter open control.',
          ],
          ask: ['r2'],
        },
        {
          id: 'faceplate',
          title: 'Reading SP, PV and OP',
          teach: [
            'Every controller faceplate, its small window on the control screen, shows three numbers: SP, PV and OP. Together they tell the story.\n\nPV below SP with OP at 100%: the actuator is saturated, fully open, and the loop can’t do more; the valve is too small or the steam supply is low. OP at 0% and PV still above SP: the disturbance is bigger than the actuator can handle.',
          ],
          why: [
            'SP, PV and OP together show whether the controller can do what it asks. If OP is at a limit while PV is off SP, the cause is the actuator or the process, not the controller.',
          ],
          simpler: [
            'Think of a sports watch that shows your target, your current heart rate and your effort. If you are far below your target while already at maximum effort, trying harder does not help. SP, PV and OP tell the story of a loop together in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'modes',
          title: 'Controller modes',
          teach: [
            'Modes: AUTO, the controller acts. MAN (manual), the operator sets the output by hand. CAS (cascade), the setpoint comes from another controller.\n\nSurveys since the 1990s keep finding that only about a third of loops perform well, and that many run in manual. “How many loops run in manual, and why?” is a question that gets an engineer’s attention.',
          ],
          why: [
            'The mode says who sets the output: the controller, the operator or another controller. If a loop is in manual, nothing corrects disturbances any more, so many loops in manual means much unguarded process.',
          ],
          simpler: [
            'Think of a camera with an automatic and a manual mode. In automatic mode the camera picks the shutter time itself. In manual mode you do that, and nobody adjusts any more when the light changes. A controller in manual is like that.',
          ],
          ask: ['r3'],
        },
        {
          id: 'delays',
          title: 'Delays in the process',
          teach: [
            'The delay matters. Dead time is the time before the PV starts to move at all; lag is how slowly it then follows. The longer the delays, the gentler the controller must be, or the loop swings.\n\nIn the figure you can try it: a tank level with a valve, a controller in Hand, P or PI, and a disturbance on the outlet. A sharp question on any loop: what happens to the PV when someone opens a valve downstream?',
          ],
          why: [
            'A correction only works after the dead time and then slowly through the lag. If the controller corrects too hard meanwhile, it overshoots and has to go back: the loop swings.',
          ],
          simpler: [
            'Think of a shower with a long pipe. If you turn the tap warmer, nothing happens for a while, and only then does the water change. Whoever keeps turning meanwhile will scald soon after. A controller that corrects too hard with a delay does the same.',
          ],
          example: {
            kind: 'worked',
            text: 'A milk pasteuriser must hold product at 72 °C for 15 seconds. TT 401, the temperature transmitter, reads 71.2 °C. TIC 401, the controller, has a setpoint of 72.5 °C, so the error is 1.3 °C. The output rises from 45% to 58%, hot-water valve TV 401 opens further, and in about 40 seconds the temperature reaches 72.5.\n\nSeparately, if the temperature drops below 72.0 °C, a divert valve sends the milk back to the balance tank. That is a food safety function, independent of the control loop.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What engineers say: “That loop’s been in manual at forty percent for months. Nobody trusts it in auto, so the operators just babysit it.”',
      recall: [
        {
          q: 'A tank is heated with steam. A controller keeps it at 60 degrees with the steam valve. The measurement now reads 63 degrees. What does the controller do?',
          options: [
            'It closes the steam valve a little, as less heat is needed',
            'It opens the steam valve a little, as the measurement has gone up',
            'It leaves the steam valve alone, as it acts below 60 degrees',
            'It opens the steam valve fully, to be back at 60 sooner',
          ],
          answer: 'It closes the steam valve a little, as less heat is needed',
          hint: 'Is the tank too warm or too cold? And what does steam do to the tank?',
          why: 'The tank is 3 degrees too warm, so less steam should go in. The controller subtracts the measured value (PV) from the wanted value (SP): 60 − 63 = −3. That minus means here that the valve has to close further.',
        },
        {
          q: 'A controller keeps a tank warm with a steam valve. The tank has been far too cold for hours, and the controller asks for 100% all the time: the valve fully open. What does that tell you?',
          options: [
            'The controller is set too gently and has to steer harder',
            'The temperature meter is broken, as the tank cannot be that cold',
            'The wanted temperature was entered wrong and must go down',
            'The controller already does all it can: too little heat comes in',
          ],
          answer: 'The controller already does all it can: too little heat comes in',
          why: 'Steering harder than fully open is impossible, so other settings do not help. Look at why the heat falls short: a valve that sticks, too little steam, or a valve that is too small for this tank.',
        },
        {
          q: 'Open-loop control means: doing something without measuring whether it worked. Which device works like that?',
          hint: 'Ask of each example: does it look anywhere at what the result is?',
          options: [
            'A thermostat that switches the heating on temperature',
            'The cruise control of a car on the motorway',
            'A controller that keeps a tank 60% full',
            'A timer that runs a pump for 10 minutes',
          ],
          answer: 'A timer that runs a pump for 10 minutes',
          why: 'The pump stops after 10 minutes, even if the tank is still empty or has long been overflowing. The other three measure something (temperature, level, speed) and correct when it is off.',
        },
        {
          q: 'A controller works a valve and so keeps a tank at temperature. The operator puts it in MANUAL. Who now decides how far the valve is open?',
          options: [
            'The operator: the valve stays the way he sets it',
            'The controller, which now corrects as hard as it can',
            'Another controller, which passes on the temperature',
            'Nobody: the valve falls shut by itself and stays shut',
          ],
          answer: 'The operator: the valve stays the way he sets it',
          why: 'The controller still measures, but no longer does anything with the valve. If the tank gets too warm or too cold, a person has to see that and act. So you do not want to leave a controller in manual for long without a reason.',
        },
        {
          q: 'A controller steers the temperature of a tank with a valve. You only notice what the valve does after ten minutes. After each correction the temperature shoots past and swings. Which change fits best?',
          options: [
            'Make the controller correct harder, so the error is gone fast',
            'Make the controller correct more gently, so the effect arrives first',
            'Set the wanted temperature lower, so the error is smaller',
            'Work the valve by hand, so the ten minutes drop out',
          ],
          answer: 'Make the controller correct more gently, so the effect arrives first',
          why: 'For ten minutes a correction seems to do nothing. If the controller keeps correcting hard in the meantime, it ends up being far too much. Steering by hand does not help: the delay is in the tank, not in the controller.',
        },
      ],
      practice: [
        {
          q: 'A controller keeps an oven at temperature and repeats the same four steps all the time. Put them in order, starting with the measurement.',
          kind: 'order',
          items: [
            'A sensor measures how warm the oven is',
            'The controller compares that reading with the wanted heat',
            'If there is a difference, it adjusts the gas valve',
            'That new valve position makes the oven warmer or colder',
          ],
          why: 'Without a measurement there is nothing to compare, and without a difference the controller does not know which way to go. Only then does the oven change, and that change is measured again. That closes the circle, hence the name control loop.',
        },
        {
          q: 'A technician opens a steam valve further and watches what the temperature of a tank does. He uses four words. What does each mean?',
          kind: 'match',
          pairs: [
            ['Dead time', 'The time before the temperature starts to change'],
            ['Lag', 'How slowly the temperature then goes on rising'],
            ['Disturbance', 'A change from outside, such as colder water'],
            ['Setpoint', 'The temperature you want to have'],
          ],
          why: 'First nothing happens: that is the dead time. Then the temperature slowly gets going: the lag. The longer both take, the more calmly a controller has to steer, or it corrects before it sees the effect.',
        },
      ],
      situation: {
        scene: 'You’re at a client with a spray dryer, which turns a liquid into powder with hot air. Operators complain that the outlet temperature swings, which affects product moisture. On the DCS you see that TIC 210 is in MAN at 40% output.',
        ask: 'What do you ask?',
        model: 'Why is this loop in manual, and since when? If it was put in manual because it oscillated in auto, the cause might be the tuning or a sticky valve, and that’s fixable. As long as it’s in manual, every change in feed or weather is corrected by hand, so the swings make sense. Who could look at it with the operators this week?',
        rubric: [
          'Notices the loop is in manual and asks why',
          'Links manual mode to the swings in temperature',
          'Proposes getting a control engineer to look at tuning or valve',
        ],
      },
      sayIt: 'Explain to an operator in 60 seconds what SP, PV and OP mean on a controller faceplate.',
      terms: [
        { term: 'Setpoint (SP)', def: 'The value the controller is trying to reach.' },
        { term: 'Process value (PV)', def: 'The measured actual value.' },
        { term: 'Output (OP)', def: 'What the controller sends to the actuator, 0 to 100%.' },
        { term: 'Error', def: 'Setpoint minus process value: how far the process is from its target.' },
        { term: 'Closed loop', def: 'Control with feedback: measure, compare, correct, repeat.' },
        { term: 'Open loop', def: 'Control without measuring the result, such as a timer; it can’t correct disturbances.' },
      ],
    },
    {
      id: 'eng.drawings.pid_control',
      gist: 'P reacts to the error, I removes the lasting error but can overshoot, D brakes; most industrial loops run PI.',
      title: 'PID control intuition',
      pre: [
        {
          q: 'A controller keeps a tank at 60 degrees. The further the tank is below 60, the further it opens the steam valve. It does nothing else. Now colder water comes in all day. Where does the temperature settle?',
          options: [
            'At 60 degrees, as the valve opens until the error is gone',
            'Just below 60 degrees, as otherwise the valve closes again',
            'It does not settle, as it swings around 60 degrees',
            'Far below 60 degrees, as the valve does not notice the cold water',
          ],
          answer: 'Just below 60 degrees, as otherwise the valve closes again',
          why: 'More steam is needed now, so the valve has to stay further open. This controller only does that when there is a difference. At 60 degrees the extra steam would stop. What remains is called the offset. A controller with an I part removes it.',
        },
      ],
      parts: [
        {
          id: 'p',
          title: 'P: reacting in proportion',
          teach: [
            'A PID controller combines three actions, P, I, D. Each looks at the error, the gap between setpoint and process value, in its own way.\n\nP (proportional): the output changes in proportion to the current error. The gain sets how much: the change in output is the gain times the change in error. More gain means a stronger, faster reaction.',
          ],
          why: [
            'P pushes in proportion to the error: more gain is a stronger push. Push too strongly and the value overshoots the setpoint and the controller must push back.',
          ],
          simpler: [
            'Think of a rubber band you pull on. The further you stretch it, the harder it pulls back. P works like that: the bigger the error, the bigger the output. The gain decides how stiff the band is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'offset',
          title: 'I removes the offset',
          teach: [
            'Pure P leaves an offset: a steady error that never goes away, because P needs some error to produce output. Too much gain makes the loop oscillate, swing up and down.\n\nI (integral): adds up the error over time and keeps pushing until the error is zero. It removes the offset. Too much I gives overshoot, the value shooting past the setpoint, and slow swinging.',
          ],
          why: [
            'P needs some error to give output, so a lasting error remains. I adds up the error over time and keeps pushing until it is zero, but too much I overshoots.',
          ],
          simpler: [
            'Think of the float in a cistern. The float valve closes only when the water is almost at level, so while water is being used a small shortfall remains. A patient hand that keeps opening the valve a little further until the shortfall is gone does what I does.',
          ],
          ask: ['r1'],
        },
        {
          id: 'windup',
          title: 'Windup and D',
          model: { id: 'eng.drawings.pid_control.windup', after: 0 },
          teach: [
            'Integral windup: if the actuator sits at its limit for a long time, the I term keeps growing, and the loop overshoots badly afterwards. Modern controllers have anti-windup that stops the growth.\n\nD (derivative): reacts to how fast the error is changing, so it brakes before overshoot. It’s sensitive to noise on the measurement, so most industrial loops run PI, with D switched off.',
          ],
          why: [
            'If the actuator is at its limit, I cannot remove the error and keeps growing. At the turn that built-up value pushes the loop past the setpoint. D brakes ahead, but also amplifies noise.',
          ],
          simpler: [
            'Think of a jammed door that you push harder and harder against. It does not move, so your force keeps growing. When the door finally gives way, you fall through. That is windup: the built-up force overshoots when the blockage is gone.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'trend',
          title: 'Behaviour on a trend',
          teach: [
            'On a trend: a sluggish loop crawls to setpoint over minutes without overshoot. An aggressive loop overshoots and then swings, slowly dying out. An unstable loop swings bigger and bigger.\n\nBut oscillation isn’t always tuning: a sticking valve (stiction, from static friction) gives a sawtooth on the output and square-ish steps in the process value. Check the valve before you retune.',
          ],
          why: [
            'Each behaviour on a trend has a cause: tuning that is too slow, too aggressive or unstable, or a valve that sticks. A sawtooth and block steps point at the valve, not at the tuning.',
          ],
          simpler: [
            'Think of a child on a swing. A soft push gives a calm movement. Pushing too hard makes the swing overshoot and then die out. Push at the wrong moment and it swings higher and higher. Sluggish, aggressive and unstable loops look like that.',
          ],
          example: {
            kind: 'worked',
            text: 'A PI level loop on a buffer tank, setpoint 60%. The trend shows the level swinging between 52 and 68% every 4 minutes, with the output swinging between 20 and 80%.\n\nThe control engineer puts the loop in manual at 50%: the swinging stops, so the loop itself causes it. Next, valve test: step the output from 50 to 51%, nothing moves; to 53%, the valve jumps.\n\nThe fix is the valve (packing, the seal around the valve stem, and the positioner, which sets the valve to the controller’s signal), not new tuning.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
        {
          id: 'tuning',
          title: 'Choosing a tuning',
          teach: [
            'Tuning is choosing the gain and the integral time. Engineers argue about methods: the classic Ziegler-Nichols rules aim for each swing to be a quarter of the one before, which is aggressive. Many process plants now prefer lambda tuning, where you choose how fast the loop should settle.\n\nIn practice many loops still run on factory defaults. A sharp question: when was this loop last tuned, and was the valve tested first?',
          ],
          why: [
            'Tuning chooses how hard and how fast the controller reacts. Ziegler-Nichols finds the edge of stability, lambda tuning picks the desired speed itself. A valve that works badly makes any tuning worthless.',
          ],
          simpler: [
            'Think of tuning a guitar. You turn a peg until the note is right. A guitar with a broken string cannot be tuned properly, however long you turn. In the same way the valve must work before you tune a loop again.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Before you touch the tuning, put it in manual and step the valve. Very often it’s a sticky valve, not the PID.”',
      recall: [
        {
          q: 'A controller holds the level in a tank. The bigger the error, the further it moves the valve, and it does nothing else. The operator makes it twice as fierce. What happens for the same error as before?',
          options: [
            'The valve moves just as far, but it moves sooner',
            'The valve moves twice as far, and the error goes away',
            'The valve keeps on moving, until the error is gone',
            'The valve moves twice as far, and a small error remains',
          ],
          answer: 'The valve moves twice as far, and a small error remains',
          hint: 'This controller moves the valve because of an error. What does it do when there is none left?',
          why: 'It turns the error into a valve position, and now it does so double. The error gets smaller, but does not go to zero: without an error the valve would go back. Pushing on and on is something just a controller with an I part does.',
        },
        {
          q: 'A controller has three parts. P looks at how big the error is now, I adds up the error over time and D looks at how fast it changes. A tank stays 2 degrees too cold all day. Which part solves that?',
          options: ['P, as 2 degrees is a fixed error', 'D, as that part reacts fastest of the three', 'I, as its correction grows with time', 'No part does, as the measurement is wrong'],
          answer: 'I, as its correction grows with time',
          why: 'P sees the same 2 degrees all day and so does the same thing all day. D sees nothing change. With I every minute counts, so the valve opens further until the 2 degrees are gone. I is the colleague who keeps coming back until it is really sorted.',
        },
        {
          q: 'The temperature of an oven goes up and down, a little further each time. A controller steers the burner. What is probably going on?',
          options: [
            'The controller corrects too gently and lags behind the oven',
            'The controller corrects too hard and feeds the swinging itself',
            'The controller lacks the part that removes a fixed error',
            'The measurement is off from the real value by a fixed amount',
          ],
          answer: 'The controller corrects too hard and feeds the swinging itself',
          why: 'Each correction overshoots, and then the next correction is bigger still. Compare it with a steering wheel you turn too far. Make the controller less fierce. A controller that is too gentle is slow, but does not make the swings bigger.',
        },
        {
          q: 'A controller works a valve. You see two lines on the screen. What the controller asks for climbs slowly and then drops again. The temperature stands still for a while each time and then jumps. What do you suspect?',
          options: ['The valve sticks and then breaks loose', 'The controller is too gentle and too slow', 'The temperature meter gives a restless signal', 'The wanted temperature is set too high'],
          answer: 'The valve sticks and then breaks loose',
          why: 'The controller slowly asks for more, but the valve is stuck, so nothing changes. Then it breaks loose and jumps too far, and it starts the other way. New settings do not help; the valve needs maintenance.',
        },
        {
          q: 'A controller can also watch how fast the measured value changes. That is the D part. In many plants that part is turned off. What is the reason?',
          options: [
            'It removes a fixed error, and there usually is not one',
            'It works in manual, but not in automatic',
            'It sees small jitters in the measurement as big changes',
            'It responds so slowly that the valve moves too late',
          ],
          answer: 'It sees small jitters in the measurement as big changes',
          why: 'Almost every measurement jitters a little. Such a jitter is small but fast, and speed is what D watches. The valve then goes back and forth all the time and wears. That is why many controllers use just P and I.',
        },
        {
          q: 'An engineer sets up a controller with lambda tuning. She chooses one number herself. She works out the other settings from how the process responds. What does the number she chooses say?',
          hint: 'Lambda is a time. In plain words, what would an engineer ask for if a loop reacts too wildly?',
          options: [
            'How far the valve is open in normal running',
            'How far off the value may stay for good',
            'How soon the value must be calm again',
            'How long the valve takes to move',
          ],
          answer: 'How soon the value must be calm again',
          why: 'If she chooses a short time, the controller has to act hard, with a chance of overshoot. A long time gives a calm process that recovers more slowly. How the process itself responds is not hers to choose, just to measure.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'A controller keeps an oven at temperature with a gas valve. You watch the valve and the temperature for a while. Which part of the controller do you see at work?',
          pairs: [
            ['P', 'The oven is suddenly far too cold and the valve opens a good way at once'],
            ['I', 'The oven stays a little too cold and the valve slowly opens further'],
            ['D', 'The oven is still too cold but heats up very fast, and the valve starts to close early'],
            ['Anti-windup', 'The valve was fully open for a long time, and yet the oven does not overshoot far'],
          ],
          why: 'P looks at now: a big error gives a big step. I adds up what has been and keeps pushing, even with a small error. D watches the speed and brakes ahead. Anti-windup stops the adding up of I while the valve can go no further.',
        },
        {
          q: 'A controller keeps a tank at temperature. On the screen you see how the temperature behaves after a change. Which pictures point to a controller that corrects too hard? Select all that apply.',
          kind: 'all',
          options: [
            'It takes minutes to creep to the wanted value',
            'It stands still for a while and then suddenly jumps',
            'It shoots past the wanted value and then swings out',
            'It swings, and each swing is bigger than the last',
          ],
          answers: ['It shoots past the wanted value and then swings out', 'It swings, and each swing is bigger than the last'],
          why: 'A correction that is too hard shoots past the target, and if the swing grows, each correction makes it worse. Creeping to the wanted value is too gentle. Standing still and jumping points to a valve that sticks and then breaks loose.',
        },
      ],
      situation: {
        scene: 'You’re at a chemicals client. An operator says: “The steam pressure loop is bad, it’s always swinging. Someone should retune it.” The control engineer is on holiday for two weeks.',
        ask: 'What do you ask or suggest?',
        model: 'Has anyone tried it in manual for a few minutes: does the swinging stop? If it does, the loop causes it, and the next check is whether the valve moves smoothly with small output steps. If it keeps swinging in manual, the cause is upstream, a disturbance, and retuning won’t help. Either way, let’s collect that before the engineer is back.',
        rubric: [
          'Proposes the manual test to see if the loop causes the swing',
          'Mentions checking the valve for stiction',
          'Separates a loop problem from an upstream disturbance',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds what P, I and D each do, in plain words.',
      terms: [
        { term: 'P, I, D', def: 'Proportional (react to error), integral (remove offset), derivative (brake on fast change).' },
        { term: 'Gain', def: 'How strongly the output reacts to the error: gain 2 turns a 5% error into 10% output.' },
        { term: 'Offset', def: 'A steady error that remains with P-only control.' },
        { term: 'Overshoot', def: 'The process value going past the setpoint before settling.' },
        { term: 'Integral windup', def: 'The integral growing while the actuator is at its limit, causing a big overshoot afterwards.' },
        { term: 'Stiction', def: 'A valve that sticks and then jumps, causing oscillation.' },
      ],
    },
    {
      id: 'eng.drawings.tuning',
      gist: 'A step test gives process gain, dead time and time constant; lambda tuning: choose λ, then Kc = τ / (Kp × (λ + θ)).',
      title: 'Tuning a loop: bump test and tuning rules',
      pre: [
        {
          q: 'An engineer wants to set up the controller of an oven temperature properly. She has already checked the gas valve: it works. What does she do first now?',
          options: [
            'Copy the settings from another oven in the plant',
            'Make the controller fiercer until the operators start to complain',
            'Make the controller correct faster until the oven has become calm',
            'Move the valve a little and record what the temperature does',
          ],
          answer: 'Move the valve a little and record what the temperature does',
          why: 'Every oven responds differently. Only when she knows how long it takes and how much the temperature changes can she work out good settings. This trial is called a bump test.',
        },
      ],
      parts: [
        {
          id: 'bump',
          title: 'The bump test',
          model: { id: 'eng.drawings.tuning.bump', after: 0 },
          teach: [
            'Tuning starts with a bump test: the loop in manual, the output stepped by a few percent, the PV recorded. Three numbers come out. Process gain: the PV change divided by the output change, both in % of range. Dead time: until the PV starts to move. Time constant: from then until it has made 63% of its final change.',
          ],
          why: [
            'You put the loop in manual so the controller does not correct along: then you see purely how the process reacts to a step. That reaction gives the gain, the dead time and the time constant.',
          ],
          simpler: [
            'Think of knocking on a wall to hear how hollow it is. You give a short tap and listen to what comes back. A bump test is such a tap on the process: you move the output a little and watch how the PV answers.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'lambda',
          title: 'Lambda tuning',
          teach: [
            'Lambda tuning for a PI controller: you choose λ (lambda), how fast the loop should settle, often one to three time constants and never shorter than the dead time.\n\nThen the controller gain is Kc = τ / (Kp × (λ + θ)), with τ the time constant, Kp the process gain and θ the dead time. The integral time Ti equals τ. A loop tuned this way finishes a setpoint change in about 4λ, without overshoot. Level loops on tanks need other formulas.',
          ],
          why: [
            'The controller takes over from the process behaviour: a larger λ gives less gain and so a slower, calmer loop. That way you decide how fast the loop settles, without overshoot.',
          ],
          simpler: [
            'Think of heating a pan of milk. You choose how fast it should get hot. On low heat it takes longer but hardly boils over; on high heat it is quick but needs watching. With lambda tuning you likewise choose how fast the loop settles, and the rest follows.',
          ],
          ask: ['r1'],
        },
        {
          id: 'zn',
          title: 'Ziegler-Nichols',
          teach: [
            'Ziegler–Nichols (1942) works differently: raise a P-only gain until the loop swings steadily. That ultimate gain is Ku, the swing period Pu. For PI: Kc = 0.45 × Ku and Ti = Pu / 1.2.\n\nThe settings aim for each swing to be a quarter of the last: fast, but with overshoot. And driving a live plant into steady oscillation is risky. Many practitioners call it a poor choice for production processes; it remains useful history.',
          ],
          why: [
            'Ziegler-Nichols finds the edge of stability and takes a fixed share of it. So you must let the loop swing, and the settings it picks then let the loop overshoot.',
          ],
          simpler: [
            'Think of a diving board where you bounce until it keeps bouncing along. That is how you find the limit: just barely steady bouncing. Ziegler-Nichols does that with a controller. In a running plant you would rather not look for such a limit.',
          ],
          ask: ['r3'],
        },
        {
          id: 'units',
          title: 'The units trap',
          teach: [
            'The units trap. Some controllers take a proportional band instead of a gain: PB = 100 / Kc, in %, so gain 2 is a band of 50%. The integral can be set as minutes, seconds, or repeats per minute, which is 1 / Ti.\n\nCopying settings between two DCS brands without converting is a classic mistake, as is mixing up PID forms (ideal, series, parallel) once D is used.',
          ],
          why: [
            'Brands write the same setting differently: band or gain, minutes or seconds. If you copy the number without the unit, the loop gets a gain or time far from the intended one.',
          ],
          simpler: [
            'Think of a recipe from abroad with an oven temperature in Fahrenheit. Read the number as Celsius and the oven ends up far too hot. The same number means something else in another unit, also on a controller from another brand.',
          ],
          ask: ['r2'],
        },
        {
          id: 'experts',
          title: 'What experts argue about',
          teach: [
            'What experts argue about: tune for setpoint changes or for disturbances, which most process loops mainly face; tight control or smooth control.\n\nMost DCSs offer an autotuner that does the bump test for you, but it still needs a working valve and a steady process during the test. A sharp question: which bump test was this tuning based on, and how fast does this loop need to be?',
          ],
          why: [
            'An autotuner automates the bump test, not the judgement. If the valve sticks or the process moves during the test, it measures noise and neatly works out wrong settings from it.',
          ],
          simpler: [
            'Think of an autopilot on a boat. It holds the course, but only if the rudder moves freely and the wind does not just drop. An autotuner is such an aid: it takes over the work, not the judgement about the conditions.',
          ],
          example: {
            kind: 'faded',
            text: 'A temperature loop, range 0–150 °C. Bump test in manual: output from 40 to 45%. The temperature starts to move after 20 seconds and settles 7.5 °C higher: 5% of range, so the process gain is 1.0. After 80 seconds it had made 63% of that rise, so the time constant is 60 seconds. The engineer chooses λ = 60 seconds for a calm loop and enters Kc = 0.75 and Ti = 60 s.',
            ask: 'Does this fit a calm loop, and what do you expect from a setpoint change?',
            reveal: 'Yes: Kc = 60 / (1.0 × (60 + 20)) = 0.75 and Ti equals τ. A setpoint change settles in about 240 seconds, without overshoot.\n\nIf the engineer wants it faster, a smaller λ is chosen, but never shorter than the dead time of 20 seconds.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What control engineers say: “Give me a clean bump first. Without gain, dead time and tau, any tuning is a guess with decimals.”',
      recall: [
        {
          q: 'An engineer wants to know how the temperature of a tank responds to the valve. She turns the automatic controller off and moves the valve a little herself. Why must the controller be off?',
          options: [
            'Otherwise the temperature is measured less accurately',
            'Otherwise the valve wears faster during the test',
            'Otherwise the test takes too long for the shift',
            'Otherwise it steps in and distorts what you see',
          ],
          answer: 'Otherwise it steps in and distorts what you see',
          why: 'The controller wants to remove any change at once. You then see the tank and the controller together, and not what the tank does by itself. Settings worked out from that are wrong.',
        },
        {
          q: 'With lambda tuning you choose how much time a controller gets to remove an error: λ. An engineer picks a larger λ than before. What happens to the gain, so how hard it acts, and to the speed?',
          options: [
            'The gain goes up, and the error is gone sooner',
            'The gain goes down, and the error lasts longer',
            'The gain stays the same, and the error lasts longer',
            'The gain goes down, yet the error is gone sooner',
          ],
          answer: 'The gain goes down, and the error lasts longer',
          why: 'With more time the controller needs to push less hard, so the gain goes down. You choose this for a process that has to stay calm, and you accept that an error lasts longer.',
        },
        {
          q: 'A plant replaces a controller with another brand. A technician types in the old settings one to one. The new controller swings wildly. What may have gone wrong?',
          options: [
            'The same number means something else with the other brand',
            'The new controller refuses numbers from another brand',
            'The process responds more slowly because of the new brand',
            'The sensor measures another value because of the new brand',
          ],
          answer: 'The same number means something else with the other brand',
          why: 'With one brand a higher number makes the controller fiercer, with another gentler. Times are sometimes in seconds and sometimes in minutes too. So you have to convert settings before you copy them.',
        },
        {
          q: 'With the method of Ziegler and Nichols you make a controller fiercer and fiercer, until it can no longer settle the process. From that point you work out the settings. What is the objection on a running plant?',
          options: [
            'The product goes up and down during the test, and the controller stays fierce',
            'The method was made for tanks, so it does not work for a temperature',
            'You need a complete calculation model of the plant beforehand',
            'The method does not look at how the process responds to the valve',
          ],
          answer: 'The product goes up and down during the test, and the controller stays fierce',
          why: 'You make a running process swing on purpose, and that can cause scrap. The settings that come out still let the value overshoot a good deal later on. A small trial with the valve causes less unrest.',
        },
        {
          q: 'An autotuner, software that moves the valve itself and measures the response, sets up a controller for you. What does it still need to give good settings?',
          options: [
            'A working valve and a steady process during the test',
            'The settings of a comparable loop in another plant',
            'An operator who adjusts the output by hand during the test',
            'A gain high enough to make the loop swing',
          ],
          answer: 'A working valve and a steady process during the test',
          why: 'The autotuner automates the test, not the judgement. If the valve sticks or the process moves during the test, it measures that too and works out tidy but wrong settings from it.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'An engineer opens a valve 10% further and writes down what the temperature does. After 30 seconds it starts to rise. Another 2 minutes later 63% of the rise has been made. In the end the temperature is higher by 5% of the measuring range. Which value belongs to each term?',
          pairs: [
            ['Process gain', '0.5'],
            ['Dead time', '30 seconds'],
            ['Time constant', '2 minutes'],
            ['Step of the valve', '10%'],
          ],
          why: 'The process gain is the change of the temperature divided by the step of the valve: 5% divided by 10% is 0.5. The dead time runs until the first movement. The time constant only starts after that, so the 30 seconds do not count in it.',
        },
        {
          q: 'An engineer sets up a temperature controller again. Put her steps in the right order.',
          kind: 'order',
          items: [
            'Check that the valve moves smoothly',
            'Move the valve a little herself, with the controller in manual',
            'Read how fast and how strongly the temperature responds',
            'Choose a wanted speed and work out the settings',
          ],
          why: 'A sticking valve would spoil the trial, so you check it first. Without a trial there is nothing to read. And without those facts about the response there is nothing to work out.',
        },
      ],
      situation: {
        scene: 'At a brewery, a new hot-water loop was commissioned with settings copied from the old DCS. It overshoots badly. The commissioning engineer says the new valve is “too aggressive”.',
        ask: 'What do you ask?',
        model: 'Were the settings converted between the two systems? If the old one used a proportional band and repeats per minute and the new one a gain and minutes, the copied numbers mean something else. Can we check the units, and then do a bump test on the new loop to tune it from its own gain, dead time and time constant, after a quick valve check?',
        rubric: [
          'Asks whether settings were converted between systems',
          'Names the units trap: band versus gain, repeats versus minutes',
          'Proposes a bump test and tuning from the loop’s own data',
        ],
      },
      sayIt: 'Explain to a process engineer in 60 seconds what a bump test gives you and how lambda tuning turns it into settings.',
      terms: [
        { term: 'Bump test', def: 'Stepping a controller’s output in manual and recording the PV, to get gain, dead time and time constant.' },
        { term: 'Process gain', def: 'How much the PV changes per unit of output change, both in % of range.' },
        { term: 'Dead time', def: 'The delay before a measurement shows any effect; in a pipe, pipe volume divided by flow.' },
        { term: 'Time constant', def: 'The time a variable needs to make about 63% of its final change after a step.' },
        { term: 'Lambda tuning', def: 'A tuning method where you choose how fast the loop should settle (λ) and compute gain and integral time from the bump test.' },
        { term: 'Proportional band', def: 'Another way to set the gain: PB = 100 / gain, in %; a band of 50% is a gain of 2.' },
      ],
    },
    {
      id: 'eng.drawings.loopaudit',
      gist: 'A loop audit ranks loops using historian data, and you fix first those on the bottleneck, quality and energy: less variation pays off.',
      title: 'Loop performance: finding the loops that cost money',
      pre: [
        {
          q: 'The temperature of a tank swings. You switch the automatic controller off and fix the valve in one position. The swinging simply goes on. Where do you look for the cause?',
          options: [
            'In the controller, which is set too fiercely',
            'In the valve, which sticks and jumps in steps',
            'Outside this control loop, for instance in the feed',
            'In the tank, which responds too slowly to the valve',
          ],
          answer: 'Outside this control loop, for instance in the feed',
          why: 'The controller and the valve no longer do anything now. Yet the temperature swings, so they cannot be the cause. Something else pushes it to and fro, such as a feed that itself gets warmer and colder.',
        },
      ],
      parts: [
        {
          id: 'rank',
          title: 'Ranking loops on numbers',
          teach: [
            'A plant has hundreds of loops and nobody can tune them all. A loop audit ranks them on a few numbers from the historian, the database that stores every measurement over time: share of time in normal mode, time with the output stuck at 0 or 100%, oscillation, the spread of the error, and valve travel and reversals.\n\nMany DCS suppliers sell control performance monitoring software that does this daily.',
          ],
          why: [
            'Nobody checks hundreds of loops by hand, so you let the historian look: who is in manual, sits at a limit or swings. Those numbers sort the work.',
          ],
          simpler: [
            'Think of an emergency room. Not everybody can be helped at the same time, so a nurse quickly looks at a few signs and decides who needs help most urgently. A loop audit does that with a few numbers from the historian.',
          ],
          ask: ['r0'],
        },
        {
          id: 'value',
          title: 'Ranking by value',
          teach: [
            'Then rank by value, not by count. Loops on the bottleneck, loops that set a quality variable such as dryer moisture, and loops that steer energy come first.\n\nLess variation pays when it lets you move the setpoint closer to a limit: squeeze and shift. Ten loops fixed where the money is beat a hundred tuned at random.',
          ],
          why: [
            'Time and money are limited, so the order counts: loops that steer the bottleneck, quality or energy return the most per repair. Less variation lets the setpoint move closer to a limit.',
          ],
          simpler: [
            'Think of weeding a large garden. You do not start at the corner nobody sees, but at the path and the vegetable bed. That pays most. In the same way you start with loops that earn money: the bottleneck, the quality and the energy.',
          ],
          ask: ['r1'],
        },
        {
          id: 'patterns',
          title: 'Reading the pattern',
          teach: [
            'Diagnose from the pattern. Still swinging in manual: a disturbance or another loop. Swinging only in auto: tuning or stiction. Many loops in one area swinging with the same period: one source spreading; find the loop that starts first.\n\nValve sizing shows in the data too: a valve that only ever works between 5 and 15% open is probably oversized and controls coarsely; one often at 100% is probably too small.',
          ],
          why: [
            'The pattern points at the cause: if a loop still swings in manual, it comes from outside; if it swings in automatic only, it sits in the loop. One shared period points at one source.',
          ],
          simpler: [
            'Think of ripples in a pond. If you see the same waves everywhere, a stone fell in somewhere, and you look for where they begin. It is the same with many loops swinging with the same period: you look for the source that starts first.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'structure',
          title: 'When the structure is the problem',
          teach: [
            'Sometimes the structure, not the tuning, is the problem. A long dead time compared with the time constant means slow tuning or dead-time compensation, such as a Smith predictor, a model that predicts the delayed effect. A big disturbance you can measure calls for feedforward; a fast inner disturbance for cascade; several interacting loops for MPC (model predictive control).',
          ],
          why: [
            'A long dead time or a big measurable disturbance is not solved by tuning. Then you change the structure: a model that predicts the delay, feedforward or cascade.',
          ],
          simpler: [
            'Think of an umbrella. You take it when you see the clouds coming, not when you are already wet. Feedforward does the same with a disturbance you can measure: the controller acts before the PV moves.',
          ],
          ask: ['r3'],
        },
        {
          id: 'lasting',
          title: 'Making it last',
          teach: [
            'Fixes decay. A one-off tuning blitz looks good for months, then valves wear, products change and loops go back to manual. What lasts: a loop health KPI, such as the share of key loops in normal mode, reviewed monthly; an owner, usually a control engineer; valve work planned in the maintenance system.\n\nA sharp question: who owns loop performance after the project, and which number do they look at every month?',
          ],
          why: [
            'A loop is not a one-off repair: valves wear and products change. What keeps working is a number somebody reviews monthly, an owner and planned valve work.',
          ],
          simpler: [
            'Think of a shared kitchen that you clean thoroughly. After months it is a mess again, unless somebody is in charge and there is a fixed place for everything. A loop improvement also only stays with an owner and a number somebody reviews.',
          ],
          example: {
            kind: 'faded',
            text: 'An audit of 240 loops at a dairy powder plant: 58 in manual, 24% of the loops. Of the loops, 31 sit at a limit more than 30% of the time and 44 oscillate. Top of the value ranking is the dryer’s outlet moisture: spec at most 4.0%, standard deviation 0.4%, run at 2.8% to keep three standard deviations of margin. Tuning plus a valve repair halves the standard deviation to 0.2%, and the setpoint can then go to 3.4%.',
            ask: 'Why do you tackle the dryer first and not the loops in manual, and what does it yield?',
            reveal: 'The setpoint goes from 2.8 to 3.4%: 0.6 percentage points more moisture, sold as powder at powder prices. At 10 tonnes an hour that is roughly 60 kg an hour of extra saleable product.\n\nThe 58 loops in manual come second: they are a symptom, the dryer is the money.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What control engineers say: “Don’t bring me a list of 240 loops. Bring me the ten that cost money, with their trends.”',
      recall: [
        {
          q: 'A plant has hundreds of automatic controllers. Operators can switch each controller off and work the valve themselves. For each controller you count what share of the time it is on. Why is that a useful figure?',
          options: [
            'A controller that is on is easier to set up',
            'A controller that is off usually has too large a valve',
            'A controller that is off spares the valve and lasts longer',
            'A controller that is off catches nothing when things change',
          ],
          answer: 'A controller that is off catches nothing when things change',
          why: 'If a controller is off, the valve stays put until a person sees something. If it is off often, there is usually a reason: it does not work well and the operators do not trust it. That tells you where to look.',
        },
        {
          q: 'A milk powder plant sells everything it makes. Dozens of automatic controllers work badly, and you have time for one. The dryer is the slowest machine in the plant. Which controller do you tackle first?',
          options: [
            'The controller of the moisture in the powder from the dryer',
            'The controller of the tank that gives the most messages',
            'The controller of the pump that has been in manual for a year',
            'The controller of the oven, because that takes you little time',
          ],
          answer: 'The controller of the moisture in the powder from the dryer',
          why: 'The dryer decides how much the plant makes, and the moisture decides whether the powder is good. Slightly steadier control brings in money there every day. A controller in manual or with many messages stands out more and gets its turn too, but that says nothing about what it brings.',
        },
        {
          q: 'In one part of a plant ten temperatures and pressures are swinging, all in the same rhythm. Each has its own controller. Which controller do you go looking for?',
          options: [
            'The controller that shows the largest swing',
            'The controller with the most aggressive settings',
            'The controller that was the first to start swinging',
            'The controller that gives the most messages',
          ],
          answer: 'The controller that was the first to start swinging',
          why: 'Ten controllers that happen to swing equally fast is unlikely: one pushes the rest. You recognise it by the time, because it starts first. The largest swing can also arise further on, where the unrest is amplified. You suspect aggressive settings when one controller swings on its own.',
        },
        {
          q: 'A controller only acts when the temperature of a tank is already off. With an extra meter it can also adjust the valve beforehand. In which situation does such an extra meter help?',
          options: [
            'When the valve sticks for a while and then moves with a jump',
            'When cold water sometimes rushes in and you can measure it early',
            'When the operators have been working the valve by hand for a year',
            'When the temperature meter itself often gives a wrong value',
          ],
          answer: 'When cold water sometimes rushes in and you can measure it early',
          why: 'The controller can then open the valve before the cold water cools the tank. That is called feedforward. A sticking valve or a bad meter needs repair; an extra measurement does nothing about that.',
        },
        {
          q: 'Last year a specialist retuned all the controllers of a plant. Half a year later operators work many valves by hand again: valves are worn and products have changed. How do you prevent this from happening again?',
          options: [
            'Have the specialist come back every year for all controllers',
            'See every month which controllers are off, and check their valves',
            'Train operators, so that they leave the controllers on more often',
            'Buy controllers that keep adjusting their own settings',
          ],
          answer: 'See every month which controllers are off, and check their valves',
          why: 'Wear and new products come all year round, so look at it all year round too. A yearly round comes too late here: after half a year it had already gone wrong. And no setting or training improves a worn valve. A controller that is off is the first sign that something is going on.',
        },
      ],
      practice: [
        {
          q: 'Four automatic controllers each hold a temperature with a valve. At each you see something different. What is the likely cause?',
          kind: 'match',
          pairs: [
            ['Keeps swinging, even with the controller off', 'Unrest comes from outside this control loop'],
            ['Swings only with the controller on', 'The controller is too fierce or the valve sticks'],
            ['Valve is usually just 5 to 15% open', 'The valve is too large and controls coarsely'],
            ['Valve is often fully open', 'The valve is too small'],
          ],
          why: 'If you switch the controller off and the swinging stops, it came from the control loop itself. If it goes on, from outside. A valve that is too large lets a lot through with each small step. One that is too small cannot give more on a heavy day.',
        },
        {
          q: 'A plant has had all its temperature and pressure controllers set up well. It wants them to work well three years from now too. Which measures help with that? Select all that apply.',
          kind: 'all',
          options: [
            'Discuss a figure on how well the controllers work every month',
            'Appoint someone who is responsible for the controllers',
            'Ask an agency to set them up one more time',
            'Plan fixed maintenance on the valves',
            'Ask the operators not to steer by hand',
          ],
          answers: ['Discuss a figure on how well the controllers work every month', 'Appoint someone who is responsible for the controllers', 'Plan fixed maintenance on the valves'],
          why: 'Valves wear and products change, so a one-time action fades. An operator often steers by hand because something does not work well; a request does not solve that. What does last: a figure, someone who watches it, and maintenance.',
        },
      ],
      situation: {
        scene: 'At a refinery-scale plant the site director wants “all loops retuned” by a contractor in a six-week blitz. The control engineer is sceptical.',
        ask: 'What do you propose?',
        model: 'Before retuning everything, let’s rank the loops by value: bottleneck, quality and energy loops first, with the audit numbers from the historian. Valves first on the top ten, then tuning, then a check of whether any needs a different structure, like feedforward. And agree now who owns loop health after the contractor leaves, with one monthly KPI.',
        rubric: [
          'Proposes ranking loops by value using historian data',
          'Puts valve checks before tuning and considers structure',
          'Names an owner and a KPI to keep the gain',
        ],
      },
      sayIt: 'Explain to a site director in 60 seconds why ten well-chosen loops beat a retune of all of them.',
      terms: [
        { term: 'Loop audit', def: 'Ranking a plant’s loops on time in normal mode, saturation, oscillation, error spread and valve travel.' },
        { term: 'Control performance monitoring', def: 'Software that computes loop audit numbers from historian data, often daily.' },
        { term: 'Smith predictor', def: 'A dead-time compensator: a model inside the controller that predicts the delayed effect of its own output.' },
        { term: 'Loop health KPI', def: 'A number that tracks loop performance over time, such as the share of key loops in normal mode.' },
      ],
    },
  ],
};
