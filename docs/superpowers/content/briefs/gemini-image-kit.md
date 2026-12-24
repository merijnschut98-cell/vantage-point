# Gemini image kit

One primer per Gemini chat, then one short request per picture. The primer fixes the style and the character so every picture stays one family. Badges get their own primer later.

## Where you are (update after every batch)

**Next time, start here:** open a new Gemini chat, paste the Primer below (with `wolf-sit.png` attached), wait for "Ready", paste the scene line from "Lesson paintings", then send the 16 perf.data scenes one by one.

**Modern where it fits (Merijn, 24 Dec):** "right now we mostly use paintings of 'old' things. We can move to more modern things on the paintings if that's relevant for the lesson." New prompts show today's workplaces, tools and vehicles when the lesson is about them; an old or natural thing stays when it shows the idea better.

| Batch | Status |
|---|---|
| Ken poses: cheer, think, howl, peek, rest | done 21 Dec, in `brand/ken/` |
| Scenes eng.gridbasics: 16 of 16 | done 21 Dec, in `brand/scenes/` (sources in `docs/superpowers/specs/look-and-feel/scenes/`) |
| Scenes eng.flow: 16 of 16 | done 21 Dec |
| Scenes eng.quality: 16 of 16 | done 23 Dec |
| Scenes eng.process: 16 of 16 | done 23 Dec |
| Scenes eng.spc: 14 of 16 | done 23 Dec |
| Scenes eng.spc.patterns, eng.spc.programme | done 23 Dec |
| Scenes eng.reliability: 16 of 16 | done 24 Dec |
| Scenes perf.data (16) | **next** (modern scenes since 24 Dec) |
| Scenes perf.kpis (16) | prompts ready, not started |
| Scenes perf.goals (20) | prompts ready, not started |
| Scenes perf.variation (12) | prompts ready, not started |
| Scenes eng.maintenance (16) | prompts ready, not started |
| Scenes eng.safety (16) | prompts ready, not started |
| Read-card pictures (4 one-offs, below) | prompts ready, not started |
| Scenes for the other 35 modules (592 lessons) | prompts still to write |
| Badges | later, with their own primer |

## Primer (paste first, with `look-and-feel/wolf-sit.png` attached)

> You are the illustrator for Vantage Point Academy, a calm learning app. For the rest of this chat, every image you make follows these rules, unless I explicitly say otherwise.
>
> Style: opaque gouache on warm paper, painted by a skilled landscape and wildlife painter, in the manner of a natural history field guide. Realistic proportions, realistic light and atmospheric depth. Visible but restrained brushwork, soft edges in the distance and firmer edges up close. A muted palette of grey-green, slate and warm grey. Plain, flat, warm off-white background (close to #F4F1EA), with no shadow patch, no ground line and no vignette, so the picture can be cut out cleanly. No outlines, no cartoon or vector look, no digital gloss. Do not include people, text, a signature, a frame or a border.
>
> Character: Ken, the grey wolf in the attached reference image. Keep him the same animal in every picture: the same build, fur colours and markings, face, eye colour and size relative to the frame. Realistic anatomy: four legs, one tail, correct joints, no extra or missing limbs. He is calm and intelligent, never cartoonish, never aggressive, no bared teeth.
>
> Format: square 1:1 unless I say otherwise. Ken whole and centred, with about 10 percent empty margin on every side.
>
> I will now ask for pictures one at a time, each named "Ken – <pose>". Make exactly one image per request. If a request would break these rules, follow the rules and tell me what you changed. Reply "Ready" and wait for the first request.

## Requests (one per message, after "Ready")

1. **Ken – cheer** (right answer): "Ken standing, ears up, tail raised mid-wag, front paws just lifting as if about to hop, mouth relaxed and slightly open, looking at the viewer. Three-quarter side view."
2. **Ken – think** (wrong answer): "Ken sitting, head tilted clearly to one side, ears forward, calm curious look at the viewer."
3. **Ken – howl** (module done): "Ken sitting upright, head raised high, muzzle pointing at the sky, mid-howl, mouth softly open, eyes half closed."
4. **Ken – peek** (bottom edge of a card): "Only Ken's head, neck and both front paws, as if he rests his chin and paws on a ledge at the bottom edge of the picture and looks up at the viewer. Crop flat at the bottom edge; nothing below it."
5. **Ken – rest** (nothing to review today): "Ken lying down, curled loosely, head resting on his front paws, eyes open and relaxed. Wide 3:2 landscape this time."

## Check each picture before uploading

- Same wolf as the reference: colours, face, build.
- Anatomy: four legs, one tail, joints bend the right way.
- Background plain off-white, no shadow, no ground, no frame or text.
- Margins: nothing cropped, except "peek", which is cut flat at the bottom.

When they are uploaded: convert and cut out as in Task 1 of the look-and-feel plan, store under `brand/ken/`, add to `SHELL`, and keep the source in `look-and-feel/`.

Done 21 Dec: cheer, think, howl, peek and rest are in `brand/ken/` (sources in `docs/superpowers/specs/look-and-feel/wolf-*.png`).

## Lesson paintings (home stack card and the read card picture)

Same chat, after the primer. Start the first scene request with this line, once:

> "From now on until I say otherwise: no Ken. Landscape 3:2. A scene, not a portrait: the subject sits in the lower two thirds, the top third is calm sky or wall so text can sit near it. Same style rules as before; no legible text or numbers anywhere."

Then one request per lesson, named "Scene – <lesson id>". Pilot module eng.gridbasics:

| Lesson | Request |
|---|---|
| basics (done) | An electric kettle on a kitchen counter, steam rising, its cable running to a wall socket, soft window light. |
| load (done) | A small Dutch town at dusk with many windows lit at the same time, a brick substation in the foreground. |
| voltage (done) | A long rural low-voltage line on wooden poles along a straight polder road, getting smaller towards the horizon. |
| profile (done) | An open meter cupboard in a hallway with a modern electricity meter and neat cables, soft daylight. |
| levels (done) | Three sizes of pylon standing one behind the other across flat land: a tall lattice pylon, a mid-size one, a small pole. |
| path (done) | A fenced substation with two transformers, a cable trench running from its gate to a row of terraced houses. |
| balance (done) | A large generator in a quiet turbine hall, high windows, light falling on the machine. |
| backbone (done) | Big 380 kV pylons crossing flat Dutch farmland, offshore wind turbines faint on the sea horizon. |
| roles (done) | A utility van parked beside an open green transformer kiosk in a residential street, tools laid out, no people. |
| law (done) | A wooden desk with thick bound books, a folder and a fountain pen, no legible text, soft lamp light. |
| contract (done) | A private transformer station at the gate of a large factory, cables entering the site. |
| regulation (done) | A tidy desk with ledgers, a stack of coins and a small model of a pylon, morning light. |
| congestion (done) | A motorway jammed with traffic at dusk, running beside a line of pylons. |
| scarcity (done) | New empty industrial halls on a field, not yet connected, a large cable drum waiting beside them. |
| options (done) | A factory roof covered with solar panels and a battery container standing next to the building. |
| transition (done) | Wind turbines, a solar field and a line of pylons together in one landscape in early morning light. |

Check: no people, no legible text, the top third calm, the same paper and palette as the Ken pictures.

### eng.flow (16 lessons)

| Lesson | Request |
|---|---|
| takt (done) | A long assembly line seen from one end, identical finished units spaced evenly along the belt, one per station, calm hall light. |
| balance (done) | A row of five identical work benches side by side, each with a similar small tray of parts, even and tidy. |
| precedence (done) | A half-built bicycle on an assembly stand, with wheels, saddle and chain laid out in order on a rack beside it. |
| staffing (done) | A packing hall with several work tables, some set up with chairs and tools, the others covered with folded tarpaulins. |
| bottleneck (done) | A canal lock with a single narrow gate, several barges queued up in front of it, the water beyond it empty. |
| capacity (done) | A bakery tray rack beside a large industrial oven, the trays about three quarters full with a few empty slots. |
| toc (done) | A heavy steel chain hanging from a hoist hook in a workshop, one link visibly thinner and more worn than the rest. |
| throughput (done) | A delivery truck waiting with an empty trailer at an open loading dock, the dock floor bare, morning light. |
| oee (done) | An industrial machine stopped mid-cycle, a tall stack of good parts on one side and a small bin of rejects on the other. |
| downtime (done) | A production machine with its guard door open, a toolbox and a small stepladder on the floor in front of it. |
| teep (done) | A factory at night, the hall windows dark, machines standing idle, one lamp lit over an empty yard. |
| oeecase (done) | Neat shrink-wrapped pallets of boxes stacked beside a packaging machine, a parked forklift, a wide quiet hall. |
| changeover (done) | A heavy press die hanging from an overhead crane beside an open press, a die cart waiting next to it. |
| smed (done) | A tool shadow board on a workshop wall with spanners hung in their outlines, a wheeled trolley with the next set of tools beside a machine. |
| batch (done) | A warehouse aisle between tall racks full of pallets, receding into the distance, a single small pallet in the foreground. |
| wheel (done) | A row of paint buckets on a workshop shelf arranged from the lightest colour to the darkest, a brush laid across the top one. |

Check: as above.

### eng.quality (16 lessons)

| Lesson | Request |
|---|---|
| tolerance (done) | A turned steel pin lying beside a drilled hole in a steel block, the pin slightly smaller than the hole, a thin gap visible. |
| gauges (done) | A vernier caliper and a micrometer lying on a granite surface plate next to a small steel part, no readable markings. |
| gdt (done) | A machined steel flange with four bolt holes, a straight edge laid across it and a pin gauge standing in one hole. |
| stackup (done) | Three machined steel blocks stacked in a column inside a clamp frame on a bench, a small gap left at the top. |
| variation (done) | A tray of nearly identical turned brass pins in neat rows, one a little longer than the others. |
| capability (done) | A bullseye target on a hay bale in a meadow, arrows clustered tightly together just beside the centre. |
| capstudy (done) | A long workbench with fifty small turned parts laid out in a single row in the order they were made, a lathe behind them. |
| sigma (done) | Rows of identical glass bottles on a packing line, one of them cracked, even light from a high window. |
| datatools (done) | Five scrap bins in a row on a factory floor, filled to decreasing heights, from nearly full to almost empty. |
| spc (done) | A bowling lane with gutters on both sides and a ball rolling down the middle, seen from behind. |
| chartchoice (done) | A shelf with a digital scale on one side and a hand tally counter and a sorting tray on the other. |
| spcpractice (done) | Rows of freshly cast aluminium parts cooling on a rack, a sample tray with a few parts pulled out. |
| nonconform (done) | A corner of a factory hall fenced off with wire mesh and red tape, a pallet of rejected parts behind it. |
| fmea (done) | A half-assembled wheel hub on a test bench with a cutaway section showing the bearing, a red felt marker beside it. |
| controlplan (done) | A measuring fixture beside a machine with a steel shaft clamped in it, a stack of empty sample bags on the table. |
| eightd (done) | A cracked steel bracket broken in two on a workbench, a magnifying glass lying next to it, raking light. |

Check: as above.

### eng.process (16 lessons)

| Lesson | Request |
|---|---|
| types (done) | A row of large stainless steel batch vessels with manways and a catwalk in a bright process hall. |
| diagrams (done) | A chemical plant seen from a low hill: pipe racks, tanks and a stack in morning haze. |
| buffers (done) | Two large cylindrical storage tanks standing between a process building and a pipe rack. |
| continuous (done) | A stainless steel pipe with a glass sight section where creamy white liquid meets a pink liquid. |
| variables (done) | A close view of a pump skid with a pressure gauge dial, a thermometer well and a small flow meter on the pipe, no readable markings. |
| loops (done) | A pneumatic control valve on a pipe in the foreground, the pipe running far away to a sensor in the distance. |
| strategies (done) | Two feed pipes, one tinted red and one white, merging into a mixing tee with a small valve on each. |
| variability (done) | A filling spout above an open paper sack on a scale, grain heaped slightly above the rim and spilling over. |
| mass (done) | A truck weighbridge with a tanker lorry standing on it, a small weighing cabin beside it. |
| energy (done) | A tall evaporator column at a food plant with a plume of white steam rising from its vent stack. |
| blending (done) | A large blending tank with an agitator motor on top and a recycle pipe looping from its outlet back to its inlet. |
| pinch (done) | A bundle of heat exchanger tubes pulled out of its shell and lying on the grass beside a plant. |
| batch (done) | A tall stainless steel tank on legs with a bottom discharge valve above a row of waiting barrels. |
| scaleup (done) | A small glass laboratory flask on a bench in the foreground, a huge stainless steel tank looming in the soft background. |
| scheduling (done) | A cleaned, empty mixing tank with its hatch open and a hose lying on a wet floor beside it. |
| debottleneck (done) | A pipe rack where one pipe narrows to a much smaller diameter between two wide sections, utility lines alongside. |

Check: as above.

### eng.spc (16 lessons)

| Lesson | Request |
|---|---|
| measerror (done) | A cloth tape measure lying across a rough-sawn oak plank in a carpenter's workshop, a pencil and some sawdust beside it, no readable markings. |
| msa (done) | A coordinate measuring machine in a quiet glass-walled metrology room, its probe hovering over one small machined part on the granite table. |
| attribute (done) | A bright inspection booth with a ring lamp above a table, a row of painted door handles laid out and a few set aside in a bin. |
| uncertainty (done) | A tensile testing machine with a snapped test bar still in its grips, a tray of other broken bars on the table beside it. |
| limits (done) | A straight polder drainage ditch with a low grass dike path on each bank, calm water running between them to the horizon. |
| charts (done) | A conveyor of plastic bottle caps with five consecutive caps resting in a small sample tray at the side of the belt. |
| smallshift (done) | A rain barrel at the corner of a brick barn, filled to the brim, a thin trickle from the downpipe just starting to run over. |
| shortrun (done) | A lathe with a bar feeder, a trolley beside it holding several small bins, each with a different kind of turned part. |
| capread (done) | A small car parked in a narrow brick garage, both wing mirrors almost touching the walls, soft light from the open door. |
| ppk (done) | A stone harbour wall at low tide, dark waterline marks at many different heights on the stones, a few boats resting on the mud below. |
| nonnormal (done) | A conical gravel heap leaning against a concrete quarry wall, steep on one side with a long thin spill trailing away across the yard. |
| capspec (done) | A goods-in bay with sealed crates stacked on pallets, one sample crate opened on a bench and a pallet jack parked beside it. |
| floor (done) | A chute dropping finished parts into a nearly full steel crate beside a machine, a second empty crate waiting next to it. |
| tampering (done) | A heavy brass handwheel on a lathe slide with a blank dial, its rim worn bright and streaked with oil, as if turned too often. |
| patterns (done) | A ploughed Dutch field with furrows running to the horizon in regular waves, one stretch shifted sideways from the rest. |
| programme (done) | A factory notice board by a hall door, old sheets curling at the corners under a layer of dust, nothing legible on them. |

Check: as above.

### eng.reliability (16 lessons)

| Lesson | Request |
|---|---|
| mechanisms (done) | A corroded pump impeller with flaking pits and a chipped vane lying on a workshop floor beside a drain grate. |
| weibull (done) | A row of old wooden fence posts along a field edge, some fresh, some leaning, some rotted through at the base. |
| rca (done) | A split gearbox casing on a workshop floor, its parts laid out in order on a clean tarpaulin, dark oil stains on the concrete. |
| lifedata (done) | A bench tray of used rubber O-ring seals, some cracked and flattened, others still supple, laid out in loose rows. |
| criticality (done) | A utility room with one huge compressor in the foreground and a line of small pumps and motors receding behind it. |
| fmeca (done) | A rotary vane vacuum pump with its cover removed on a workbench, an oil drip tray beneath it and tools laid out beside. |
| redundancy (done) | A brick Dutch pumping station beside a polder canal, two identical outlet pipes running side by side into the water. |
| riskbased (done) | A low brick house behind a grass dike with a small sluice gate, the canal beyond it high and calm under a pale sky. |
| functions (done) | A bucket elevator and tall grain silos at a farm cooperative, grain pouring from a spout into a waiting trailer. |
| rcm (done) | A red fire extinguisher and a hose reel on a plant wall, dusty and untouched, in a quiet corridor with a closed door. |
| program (done) | A wooden waterwheel turning beside a millstream, the water falling from the race and returning along the channel. |
| assetmgmt (done) | An old brick factory hall with a newer steel extension built onto it, a rail-mounted crane standing in the yard. |
| mtbf (done) | A string of old light bulbs hung along a barn beam, most glowing warmly, a few dark, in dim evening light. |
| availability (done) | A tractor stopped in the middle of a field, engine cover open, a lone toolbox on the ground and a farm lane stretching to a distant barn. |
| spares (done) | A caged stores area with large electric motors and gearboxes on pallets under plastic covers, a pallet truck parked at the side. |
| lcc (done) | A much-repaired old lathe with welded patches beside a new machine still strapped to its wooden transport pallet on a loading floor. |

Check: as above.

### perf.data (16 lessons)

| Lesson | Request |
|---|---|
| record | A sturdy tablet in a rubber case mounted beside a modern CNC machine, its screen a plain soft glow with one bright round button and no text, a work glove lying next to it. |
| routine | A handheld barcode scanner resting in its charging cradle at the end of a modern packing line, a few plain closed boxes waiting on the rollers, everything in its fixed place. |
| method | A water sampler: a sample bottle clamped to a long telescopic pole, filled with cloudy water, resting on the concrete edge of a canal beside a small open equipment case. |
| burden | An office desk almost hidden under two monitors showing only blank grey grids, a laptop, three phones and leaning piles of blank forms, one small clear spot left for a coffee mug. |
| error | A modern bathroom scale standing half on a tiled floor and half on the edge of a thick bath mat, clearly tilted, its small round display blank. |
| twoway | The entrance of a modern factory with a rack of safety shoes in neat pairs, one place empty and a single odd shoe lying apart on the floor. |
| goodenough | A dry-stone field wall built of rough, irregular stones, standing sound and level along the edge of a meadow. |
| ratings | Three nearly identical slices of cake on plain plates on a long table, an empty chair behind each plate, the forks beside them used to a very different degree. |
| path | A parcel sorting hall seen from above, one plain parcel travelling along a chain of conveyor belts that hand it over from one to the next, a few parcels fallen beside one of the joints. |
| extract | A tall automated warehouse rack full of identical plain grey bins, one bin pulled out on the arm of a small crane robot. |
| reconcile | A workbench with bolts and nuts paired off in a neat line, three bolts without nuts left over at one end. |
| corrections | A modern car door in a body shop, freshly repaired, the sanded patch and the masking tape around it still clearly visible against the finished paint. |
| average | A modern greenhouse with a long row of identical pots under LED lamps, the young plants in them of very different heights. |
| summary | A row of electric bicycles lined up at a charging rack from the smallest frame to the largest, the last one much larger than all the others. |
| mix | A recycling yard with a large heap of small crushed cans on one side and three huge scrapped boilers waiting on the other. |
| blindspot | A large modern lorry at a street corner seen from behind and above, a lone bicycle standing close beside the cab where the driver could not see it. |

Check: as above.

### perf.kpis (16 lessons)

| Lesson | Request |
|---|---|
| steer | The tiller of a small sailing boat and a thin ribbon fluttering on the rigging, open water ahead. |
| choose | A garden sieve on a potting bench holding a few large stones, the fine grit fallen through into a heap below. |
| basket | A sturdy three-legged milking stool standing level on the uneven brick floor of a barn. |
| prune | A grapevine on wires in winter, one half neatly pruned and the other still a dense tangle, the cut canes in a pile. |
| chain | A sheaf of wheat, a small stone hand mill, a bowl of flour and a fresh loaf in a row on a bakery table. |
| findlead | A tray of sprouting seed potatoes on a shed windowsill, bare ploughed soil waiting outside. |
| predict | An old brass barometer with a blank dial hanging beside a window, dark clouds building over the fields outside. |
| activity | A small motor boat with its outboard churning the water hard while its rope is still tied to the mooring post. |
| drivers | Several hillside brooks joining one after another into a single broad river, seen from high above. |
| tree | A large bare oak in winter, its trunk dividing into a few heavy limbs and then into ever finer branches. |
| shape | A kitchen garden bed raked lightly all over, except for one spot where a deep hole has been dug with a spade standing in the earth beside it. |
| strategymap | A line of stepping stones across a shallow river, one stone in the middle tipped and awash. |
| meaning | Two round clocks on neighbouring posts of a railway platform, their plain faces without numbers, the hands clearly showing different times. |
| kpicard | A wooden brick mould on a brickyard bench with a row of identical fresh bricks drying beside it. |
| change | An old weathered stone road marker and a new white post standing side by side on a country verge, neither with any lettering. |
| dictionary | A plain brass measuring rod without markings resting in a velvet-lined wooden case, a small key in its lock. |

Check: as above.

### perf.goals (20 lessons)

| Lesson | Request |
|---|---|
| smart | A sturdy new ladder leaning neatly against a blank barn wall, while the open hayloft door is in the other wall round the corner. |
| targets | A high-jump bar set at a modest height on a village sports field, a soft mat behind it and a worn run-up in the grass. |
| stretch | A folded blank map and a compass resting on a tree stump at the edge of an unfamiliar, misty forest. |
| deming | A shallow wooden tray full of white beads mixed with some red ones, a paddle drilled with rows of holes lying across it. |
| linesight | A long straight harbour pier leading the eye to a lighthouse at its far end. |
| translate | The wooden gearing inside an old windmill, one great toothed wheel driving a much smaller one. |
| hoshin | A worn leather ball lying midway between two benches that face each other across a brick factory yard. |
| ownership | A neglected allotment plot, rows neatly marked out with pegs and string but overgrown with weeds inside them. |
| onepage | An architect's scale model of a whole farmstead, house, barn and fields, on a single wooden board. |
| ogsmrun | Two chairs drawn up side by side to a table with one large blank sheet of paper, sharpened pencils and a ruler. |
| ogsmfit | Three quite different old keys lying on a doorstep below a single iron lock in a weathered door. |
| ogsmtest | A freshly painted garden gate standing closed in an open field, with no fence on either side of it. |
| okrbasics | A heathland path with three stone cairns along it, leading towards a church tower in the distance. |
| okrwrite | A young sunflower tied to a tall cane, a strip of cloth knotted on the cane well above its head. |
| okrstretch | An apple tree with a full basket under the low branches and a few bright apples left right at the very top. |
| okrpay | A painted stage backdrop of a spotless factory, seen at an angle so the bare wooden struts propping it up show behind. |
| wig | A glass lantern with a steady flame standing on a windy quay, dry leaves whirling around it. |
| wigrun | A blank chalk scoreboard with wooden pegs beside a village sports pitch, a box of chalk on the shelf below. |
| wigfit | An iron hand pump in a farmyard with water pouring from its spout into a half-filled bucket. |
| wiglast | A young tree standing firmly on its own in a meadow, the stake and cloth ties that once held it lying in the grass beside it. |

Check: as above.

### perf.variation (12 lessons)

| Lesson | Request |
|---|---|
| normal | A mill pond covered in small uneven ripples around a clump of reeds, no two alike. |
| readchart | A country lane between two hedges with a narrow sheep track wandering from side to side within them, and in one place straying through a gap. |
| signals | One beacon fire burning bright on a far hilltop across a moor dappled with soft cloud shadows. |
| culture | A workshop break table with chairs drawn round it in a loose circle, mugs of coffee still steaming on it. |
| fair | Two identical vegetable beds side by side, one in full sun and one lying in the shadow of a tall barn. |
| regress | An empty rope swing hanging from a high branch, caught far out to one side of its resting place. |
| smallcounts | A tiny dinghy tossed high on choppy water next to a heavy cargo ship lying perfectly steady. |
| boardcompare | The sawn end of a large log in a timber yard, its growth rings some very wide and some very narrow. |
| react | Three tall iron levers in an old railway signal box, one pulled forward and two standing upright. |
| nextdata | A closed pair of binoculars lying on a windowsill in front of a perfectly clear view of a nearby farm. |
| threshold | A brick sump pit with a small pump and a float switch, the water just risen to the height of the float. |
| pressure | A red lifebuoy with a neatly coiled line hanging ready on its post at a quay, a storm gathering over the sea. |

Check: as above.

### eng.maintenance (16 lessons)

| Lesson | Request |
|---|---|
| strategies | A worn-out yard broom beside its new replacement, leaning at the open door of a boiler house with a large boiler inside. |
| failure | A snapped drive belt hanging from the pulleys of a machine that otherwise looks brand new. |
| condition | A small vibration sensor with its cable fixed to the bearing housing of a large industrial fan. |
| pmreview | A row of removed air filter elements on a bench, most of them still almost clean, beside a stack of unopened boxes. |
| tpm | A well-kept filling machine with a brush, cleaning cloth and oil can hanging ready on pegs at its side. |
| cilt | A close view of the oil level sight glass on a gearbox, a green painted band beside it and the oil standing inside the band. |
| amsteps | A short steel stair of seven treads with handrails leading up to a clean, freshly painted machine platform. |
| pillars | A broad open barn roof resting on eight sturdy timber posts, one bale of hay beneath it. |
| cmms | A few pumps and valves waiting in a line on a workshop rack, each with a blank card tag tied to it. |
| planning | A closed pump on its base with a lifting sling, new gaskets, bolts and spanners laid ready on a clean cloth in front of it. |
| stores | An open tote box on a storeroom counter, each compartment holding one part of a repair: seals, a bearing, bolts and a filter. |
| shutdown | A tall process column wrapped in scaffolding with a mobile crane beside it and no steam from any stack. |
| metrics | A mechanical stopwatch with a blank face hanging by its cord from the frame of a stopped conveyor. |
| workmix | A long workbench, one half with a repair neatly laid out in order, the other strewn with hurriedly pulled parts and oily rags. |
| kpiset | A brass beam balance standing level on a workshop desk, a few small weights in each pan. |
| cost | A wooden abacus on a planner's desk beside a worn pump shaft, a window looking onto the plant behind. |

Check: as above.

### eng.safety (16 lessons)

| Lesson | Request |
|---|---|
| risk | A clear workshop walkway with the power cables carried safely overhead in a tray, a coiled floor cable lying put away at the side. |
| lmra | A flat roof glistening wet after rain, a guard rail along its edge and the roof hatch still closed. |
| bowtie | A heavy iron mooring ring set in a stone quay, three ropes running into it from the left and three running out of it to the right, all pulled taut. |
| change | A machine newly moved on a factory floor, its old outline still visible, fresh yellow walkway lines painted beside the faded old ones. |
| loto | A rotary isolator handle on a grey cabinet turned to off, a red lockout hasp and padlock through it with a blank tag. |
| nen3140 | A closed and locked grey switch cabinet in a substation room, a yellow and black line painted on the floor in front of it. |
| permit | A steel frame set up for welding behind a welding curtain, a fire blanket, a bucket of sand and the torch at rest beside it. |
| arcflash | A heavy protective hood with a dark visor and thick gloves lying on a bench, closed switchgear cabinets behind. |
| guarding | A packaging machine with its clear hinged guard doors closed over the moving parts. |
| machinerisk | A press with two slim light curtain posts standing a clear distance out in front of its tool area. |
| safetyfunction | A robot arm standing still inside its cell, the cell door open and the interlock switch clearly visible on the door frame. |
| modify | Two older presses newly linked by a short conveyor between them, inside one shared guard fence. |
| incidents | A heavy spanner lying in the middle of an empty marked walkway below a high steel platform. |
| investigate | A cutting blade housing tucked awkwardly behind a tangle of pipes on a machine, a fresh blade in its sleeve on the floor below. |
| indicators | A large wing mirror on a parked lorry, reflecting the empty road already travelled. |
| culture | A neat paved path round a lawn, and a well-worn shortcut of bare earth cutting straight across the grass. |

Check: as above.

### world.money (16 lessons)

| Lesson | Request |
|---|---|
| money | A shopping basket with bread, coffee and vegetables on a shop counter, a few coins and a blank bank card beside it, soft morning light. |
| measure | A kitchen table with a long blank till receipt, a set of old brass balance scales holding a loaf on one side and a small house model on the other. |
| ecb | The hallway of a block of flats in the evening, one large round thermostat dial without numbers on the wall, warm light under some doors and cold blue light under others. |
| tradeoffs | A wooden seesaw in an empty park, a piggy bank on one end and a small brick house on the other, long evening shadows. |
| loan | A small snowball rolling down a gentle snowy hill, leaving a widening track, a wooden house with warm windows at the foot. |
| budget | An old white bathtub standing in a meadow, the tap running and the drain open, evening light on the water. |
| bonds | A harbour quay with two sailing boats of the same size, one riding high and calm, one low with a heavy load, a lighthouse behind. |
| burden | A mountain path with a hiker's large backpack leaning on a rock, the path climbing on to a clear summit. |
| gdp | A village bakery at dawn, a sack of flour by the door, loaves on wooden shelves, a windmill visible through the window. |
| cycle | A quiet factory hall in morning light, a large blank wall clock, two workbenches, one tidy and busy with parts, one empty. |
| wages | A barber's shop next to a factory gate on one street, a violin case leaning against the barber's window, evening light. |
| broad | A wide Dutch landscape seen from a dike: houses, a motorway with a line of cars, meadows, a heron in a ditch, hazy air over a far chimney. |
| swap | A market stall table where two plain wooden crates have been swapped halfway, one with fish and one with bananas, a calm sea behind. |
| tariffs | A wide river harbour in morning mist, stacked containers in muted colours, a single striped barrier arm half raised on the quay. |
| shocks | A very large container ship lying crosswise in a narrow desert canal, small boats waiting behind it, warm evening light. |
| geo | One narrow stone bridge as the only way between two cliffs, a lit workshop with a round silver wafer on a bench in the foreground. |

Check: as above.

## Read-card pictures (one-offs)

Same chat and the same scene line as the lesson paintings (no Ken, 3:2). These sit inside a lesson on a read card, not on the home stack. Name each "Picture – <id>".

| Picture | Request |
|---|---|
| eng.ot.levels.five | A tall factory building shown as a clean cross-section, five floors stacked on top of each other, each separated by a thick concrete slab. Bottom floor: pipes, valves, motors and small sensors along a production line. Second: grey control cabinets with rows of small controllers and cable trays. Third: a control room with a long desk and several screens showing simple process mimics. Fourth: a quiet office with a few desks and one screen showing a schedule. Top: a meeting room with a long table and a large wall planner. The lower floors are busy with small parts and many cables; the higher floors are calmer and emptier. One cable riser runs up through all five floors on one side. |
| eng.ot.uns.hub | Two scenes side by side on one sheet, the same small industrial estate painted twice. Left: eight low factory buildings in a loose ring, every building joined to every other one by its own overhead cable, so the cables cross in a dense, sagging tangle above the roofs. Right: the same eight buildings, each joined by one single cable to a small central building with a round roof in the middle; the sky above is clear. Same light and viewpoint in both halves, a narrow strip of empty paper between them. |
| eng.cyber.iec62443.depth | A small process plant seen from a low hill, ringed by several separate layers of defence, one inside the other: an outer earth bank with a hedge, then a tall fence with one gate, then a low wall around the plant buildings, and a locked steel door on the central control building. Each layer has its own single opening, and the openings do not line up, so a path to the centre has to turn at every ring. |
| eng.cyber.zones.layout | A small harbour seen from above at an angle, divided into four fenced areas: a container yard, a fuel depot with round tanks, a warehouse block and an office building by the gate. Each area has its own fence and exactly one gate, and every gate opens onto a single shared road along the quay. A ship lies at the quay. |
