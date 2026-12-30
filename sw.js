// The app shell. Bump CACHE once per push; every shipped file is in SHELL. How a version is installed and
// served: docs/superpowers/specs/2026-12-22-sw-update-design.md.
// The meta cache keeps its old name on purpose (it only holds reminder data).
// Classic (non-module) worker on purpose: switching an installed worker to a
// module does not upgrade reliably. Reminder texts are precomputed by the page.

const META = 'spraakwater-meta';
const CACHE = 'vantage-point-v828';
// Films (v14b): MP4s from the public Supabase bucket, put here by the page after
// a first full view (src/ui/film.js, cacheFilm). Never precached; kept across
// shell versions.
const FILMS = 'vantage-films';
// The shell store (design: docs/superpowers/specs/2026-12-22-sw-update-design.md). Every shell file of every
// version lives here under "<path>?v=<sha256 of its bytes>". Nothing in it is ever overwritten.
const FILES = 'vantage-shell';
// sha256 of shell.json, the list of every SHELL file with its hash. Empty in the repo: scripts/shell.mjs fills it
// in for the deploy and e2e/serve.mjs for the browser tests. A worker without it does not install.
const LIST_SHA = '';
importScripts('src/core/filmrange.js');
const SHELL = [
  './', 'index.html', 'styles.css', 'manifest.webmanifest',
  'src/core/swupdate.js', 'src/core/swrescue.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png',
  'brand/tokens.css', 'brand/mark.svg', 'brand/mark-on-dark.svg',
  'brand/scenes/eng.gridbasics.backbone.webp', 'brand/scenes/eng.gridbasics.balance.webp', 'brand/scenes/eng.gridbasics.path.webp', 'brand/scenes/eng.gridbasics.levels.webp', 'brand/scenes/eng.gridbasics.profile.webp', 'brand/scenes/eng.gridbasics.voltage.webp', 'brand/scenes/eng.gridbasics.load.webp', 'brand/scenes/eng.gridbasics.basics.webp', 'brand/scenes/eng.gridbasics.options.webp', 'brand/scenes/eng.gridbasics.scarcity.webp', 'brand/scenes/eng.gridbasics.congestion.webp', 'brand/scenes/eng.gridbasics.regulation.webp', 'brand/scenes/eng.gridbasics.contract.webp', 'brand/scenes/eng.gridbasics.law.webp', 'brand/scenes/eng.gridbasics.roles.webp', 'brand/scenes/eng.flow.smed.webp', 'brand/scenes/eng.flow.changeover.webp', 'brand/scenes/eng.flow.oeecase.webp', 'brand/scenes/eng.flow.teep.webp', 'brand/scenes/eng.flow.downtime.webp', 'brand/scenes/eng.flow.oee.webp', 'brand/scenes/eng.flow.throughput.webp', 'brand/scenes/eng.flow.toc.webp', 'brand/scenes/eng.flow.capacity.webp', 'brand/scenes/eng.flow.bottleneck.webp', 'brand/scenes/eng.flow.staffing.webp', 'brand/scenes/eng.flow.precedence.webp', 'brand/scenes/eng.flow.balance.webp', 'brand/scenes/eng.flow.takt.webp', 'brand/scenes/eng.gridbasics.transition.webp', 'brand/scenes/eng.flow.batch.webp', 'brand/scenes/eng.flow.wheel.webp', 'brand/scenes/eng.quality.tolerance.webp', 'brand/scenes/eng.quality.gauges.webp', 'brand/scenes/eng.quality.gdt.webp', 'brand/scenes/eng.quality.stackup.webp', 'brand/scenes/eng.quality.variation.webp', 'brand/scenes/eng.quality.capability.webp', 'brand/scenes/eng.quality.capstudy.webp', 'brand/scenes/eng.quality.sigma.webp', 'brand/scenes/eng.quality.datatools.webp', 'brand/scenes/eng.quality.spc.webp', 'brand/scenes/eng.quality.chartchoice.webp', 'brand/scenes/eng.quality.spcpractice.webp', 'brand/scenes/eng.quality.nonconform.webp', 'brand/scenes/eng.quality.fmea.webp', 'brand/scenes/eng.process.batch.webp', 'brand/scenes/eng.process.pinch.webp', 'brand/scenes/eng.process.blending.webp', 'brand/scenes/eng.process.energy.webp', 'brand/scenes/eng.process.mass.webp', 'brand/scenes/eng.process.variability.webp', 'brand/scenes/eng.process.strategies.webp', 'brand/scenes/eng.process.loops.webp', 'brand/scenes/eng.process.variables.webp', 'brand/scenes/eng.process.continuous.webp', 'brand/scenes/eng.process.diagrams.webp', 'brand/scenes/eng.process.types.webp', 'brand/scenes/eng.quality.eightd.webp', 'brand/scenes/eng.quality.controlplan.webp', 'brand/scenes/eng.process.scheduling.webp', 'brand/scenes/eng.process.scaleup.webp', 'brand/scenes/eng.spc.charts.webp', 'brand/scenes/eng.spc.limits.webp', 'brand/scenes/eng.spc.uncertainty.webp', 'brand/scenes/eng.spc.attribute.webp', 'brand/scenes/eng.spc.msa.webp', 'brand/scenes/eng.spc.measerror.webp', 'brand/scenes/eng.process.debottleneck.webp', 'brand/scenes/eng.process.buffers.webp', 'brand/scenes/eng.spc.tampering.webp', 'brand/scenes/eng.spc.floor.webp', 'brand/scenes/eng.spc.capspec.webp', 'brand/scenes/eng.spc.nonnormal.webp', 'brand/scenes/eng.spc.ppk.webp', 'brand/scenes/eng.spc.capread.webp', 'brand/scenes/eng.spc.shortrun.webp', 'brand/scenes/eng.spc.smallshift.webp', 'brand/scenes/eng.spc.patterns.webp', 'brand/scenes/eng.spc.programme.webp', 'brand/scenes/eng.reliability.mechanisms.webp', 'brand/scenes/eng.reliability.weibull.webp', 'brand/scenes/eng.reliability.rca.webp', 'brand/scenes/eng.reliability.lifedata.webp', 'brand/scenes/eng.reliability.criticality.webp', 'brand/scenes/eng.reliability.fmeca.webp', 'brand/scenes/eng.reliability.redundancy.webp', 'brand/scenes/eng.reliability.riskbased.webp', 'brand/scenes/eng.reliability.functions.webp', 'brand/scenes/eng.reliability.rcm.webp', 'brand/scenes/eng.reliability.program.webp', 'brand/scenes/eng.reliability.assetmgmt.webp', 'brand/scenes/eng.reliability.mtbf.webp', 'brand/scenes/eng.reliability.availability.webp', 'brand/scenes/eng.reliability.spares.webp', 'brand/scenes/eng.reliability.lcc.webp', 'brand/scenes/perf.data.record.webp', 'brand/scenes/perf.data.routine.webp', 'brand/scenes/perf.data.method.webp', 'brand/scenes/perf.data.burden.webp', 'brand/scenes/perf.data.error.webp', 'brand/scenes/perf.data.twoway.webp', 'brand/scenes/perf.data.goodenough.webp', 'brand/scenes/perf.data.ratings.webp',
  'brand/mountain.webp', 'brand/ken/sit.webp', 'brand/ken/walk.webp', 'brand/ken/back.webp',
  'brand/scenes/speak.webp', 'brand/scenes/pm.webp', 'brand/scenes/perf.webp', 'brand/subjects/speak.webp', 'brand/subjects/eng.webp', 'brand/subjects/pm.webp', 'brand/subjects/perf.webp', 'brand/subjects/world.webp',
  'brand/ken/cheer.webp', 'brand/ken/think.webp', 'brand/ken/howl.webp', 'brand/ken/peek.webp', 'brand/ken/rest.webp',
  'brand/badges/ken.webp', 'brand/badges/earlyWolf.webp', 'brand/badges/nightHowl.webp', 'brand/badges/packRunner.webp', 'brand/badges/lookBack.webp', 'brand/badges/curious.webp',
  'brand/badges/filmBuff.webp', 'brand/badges/flawless.webp', 'brand/badges/comeback.webp', 'brand/badges/summit.webp', 'brand/badges/fullMoon.webp', 'brand/badges/bilingual.webp',
  'fonts/Fraunces-Variable.woff2', 'fonts/Fraunces-Italic-Variable.woff2', 'fonts/Inter-Variable.woff2', 'fonts/Inter-Italic-Variable.woff2',
  'fonts/Figtree-Variable.woff2', 'fonts/JetBrainsMono-Variable.woff2', 'fonts/JetBrainsMono-Italic-Variable.woff2',
  'src/app.js', 'src/ui/caseloader.js', 'src/ui/sheetloader.js', 'src/ui/sheet.js', 'src/ui/casescreen.js', 'src/ui/caseblock.js', 'src/ui/subjectpage.js', 'src/content/courses/themepictures.js', 'src/i18n.js',
  'src/vendor/supabase.js', 'src/vendor/anthropic.js',
  'src/core/framed.js', 'src/core/frameguard.js', 'src/core/framecsp.js', 'src/core/bests.js', 'src/core/scenes.js', 'src/core/cards.js', 'src/core/cases.js', 'src/core/caserecord.js', 'src/core/caseplay.js', 'src/core/unclear.js', 'src/core/boss.js', 'src/core/calibration.js', 'src/core/share.js', 'src/core/sound.js', 'src/core/spaced.js', 'src/core/followup.js', 'src/core/friend.js', 'src/core/realweek.js', 'src/core/pressure.js', 'src/core/shadow.js', 'src/core/words.js', 'src/core/numfmt.js', 'src/core/mastery.js', 'src/core/micro.js', 'src/core/joins.js', 'src/core/idalias.js', 'src/core/today.js', 'src/core/layout.js', 'src/core/programme.js', 'src/core/coursereview.js', 'src/core/course.js', 'src/core/hint.js', 'src/core/questionkinds.js', 'src/core/coursecoach.js', 'src/core/pushback.js', 'src/core/sync.js', 'src/core/cloud.js', 'src/core/syncer.js', 'src/core/weekly.js', 'src/core/milestones.js', 'src/core/xp.js', 'src/core/flair.js', 'src/core/spoken.js', 'src/core/testrules.js', 'src/core/known.js', 'src/core/levelcheck.js', 'src/core/practicetest.js', 'src/core/questionlint.js', 'src/core/testgen.js', 'src/core/moduleexit.js', 'src/core/claude.js', 'src/core/compare.js', 'src/core/coach.js', 'src/core/partner.js', 'src/core/voice.js', 'src/core/filmrange.js', 'src/core/lesson.js', 'src/core/reel.js', 'src/core/metrics.js', 'src/core/modifiers.js', 'src/core/progress.js', 'src/core/sheet.js', 'src/core/quests.js',
  'src/core/pauses.js', 'src/core/recorder.js', 'src/core/reminder.js', 'src/core/review.js', 'src/core/round.js', 'src/core/speech.js', 'src/core/storage.js', 'src/core/tailor.js', 'src/core/loudness.js', 'src/core/micshare.js', 'src/core/recordings.js',
  'src/content/prompts.en.js', 'src/content/prompts.nl.js', 'src/content/tips.js', 'src/content/cases/index.js', 'src/content/cases/eng.case.pomphuis.nl.js', 'src/content/cases/eng.case.pomphuis.en.js', 'src/content/cases/pm.case.omstellen.nl.js', 'src/content/cases/pm.case.omstellen.en.js', 'src/content/cases/eng.case.ovenlager.nl.js', 'src/content/cases/eng.case.ovenlager.en.js', 'src/content/cases/eng.case.lasstroom.nl.js', 'src/content/cases/eng.case.lasstroom.en.js', 'src/content/cases/eng.case.aansluiting.nl.js', 'src/content/cases/eng.case.aansluiting.en.js', 'src/content/cases/eng.case.modem.nl.js', 'src/content/cases/eng.case.modem.en.js', 'src/content/cases/eng.case.proefje.nl.js', 'src/content/cases/eng.case.proefje.en.js', 'src/content/cases/pm.case.golive.nl.js', 'src/content/cases/pm.case.golive.en.js', 'src/content/cases/pm.case.overdracht.nl.js', 'src/content/cases/pm.case.overdracht.en.js', 'src/content/cases/pm.case.wiezei.nl.js', 'src/content/cases/pm.case.wiezei.en.js', 'src/content/cases/pm.case.aanvoerder.nl.js', 'src/content/cases/pm.case.aanvoerder.en.js',
  'src/content/courses/index.js', 'src/content/courses/aliases.js', 'src/content/courses/films/textfirst.js', 'src/content/courses/films/manifest.json', 'src/content/courses/films/eng.mechanics.strength.html', 'src/content/courses/films/eng.mechanics.stress.html', 'src/content/courses/films/eng.power.motors.html', 'src/content/courses/films/eng.machining.cnc.nl.vtt', 'src/content/courses/films/eng.machining.cnc.en.vtt', 'src/content/courses/films/eng.machining.cnc.jpg', 'src/content/courses/films/eng.machining.gcode.nl.vtt', 'src/content/courses/films/eng.machining.gcode.en.vtt', 'src/content/courses/films/eng.machining.gcode.jpg', 'src/content/courses/films/eng.machining.offsets.nl.vtt', 'src/content/courses/films/eng.machining.offsets.en.vtt', 'src/content/courses/films/eng.machining.offsets.jpg', 'src/content/courses/films/eng.machining.cam.nl.vtt', 'src/content/courses/films/eng.machining.cam.en.vtt', 'src/content/courses/films/eng.machining.cam.jpg', 'src/content/courses/validate.js', 'src/content/courses/validatecases.js', 'src/content/courses/validatenow.js', 'src/content/courses/nowsources.js', 'src/content/courses/world/now/index.js', 'src/core/now.js', 'src/ui/nowpack.js', 'src/content/courses/validatebank.js', 'src/content/courses/validatemodels.js', 'src/content/courses/banklist.js', 'src/content/courses/sheetlist.js', 'src/content/courses/validatesheet.js', 'src/content/courses/sheets/eng.flow.js', 'src/content/courses/sheets/pm.intake.js', 'src/content/courses/maps/pm.js', 'src/content/courses/maps/layout.js', 'src/content/courses/maps/eng.js', 'src/content/courses/maps/perf.js', 'src/content/courses/maps/world.js',
  'src/content/courses/perf/data.nl.js', 'src/content/courses/perf/data.en.js', 'src/content/courses/pictures/perf.data.js', 'src/content/courses/banks/perf.data.nl.js', 'src/content/courses/banks/perf.data.en.js', 'src/content/courses/banks/perf.data.blueprint.js', 'src/content/courses/figures/eng.flow.line.html', 'src/content/courses/figures/eng.transformers.load.html', 'src/content/courses/figures/eng.switchgear.selectivity.html', 'src/content/courses/figures/eng.quality.capability.html', 'src/content/courses/figures/eng.machining.lathe.html', 'src/content/courses/figures/eng.gridbasics.levels.html', 'src/content/courses/figures/eng.maintenance.pf.html', 'src/content/courses/figures/eng.drawings.loop.html', 'src/content/courses/figures/eng.joining.bolt.html', 'src/content/courses/figures/eng.moulding.cycle.html', 'src/content/courses/figures/eng.improve.doe.html', 'src/content/courses/figures/eng.lines.auto.html', 'src/content/courses/figures/eng.reliability.weibull.html', 'src/content/courses/figures/eng.industry40.vision.html', 'src/content/courses/figures/eng.gridops.switching.html', 'src/content/courses/figures/eng.gridplanning.n1.html', 'src/content/courses/figures/eng.machining.mill.html', 'src/content/courses/figures/eng.joining.cell.html', 'src/content/courses/figures/eng.joining.haz.html', 'src/content/courses/figures/eng.machining.fiveaxis.html', 'src/content/courses/figures/eng.joining.rivet.html', 'src/content/courses/figures/eng.moulding.dryer.html', 'src/content/courses/figures/eng.machining.fixture.html', 'src/content/courses/figures/eng.machining.cmm.html', 'src/content/courses/figures/eng.lines.plc.html', 'src/content/courses/figures/eng.lines.case.html', 'src/content/courses/figures/eng.lines.mixed.html', 'src/content/courses/figures/eng.lines.buffer.html', 'src/content/courses/figures/eng.lines.pokayoke.html', 'src/content/courses/figures/eng.moulding.mould.html', 'src/content/courses/figures/eng.lines.robotcell.html', 'src/content/courses/figures/eng.moulding.window.html', 'src/content/courses/figures/eng.joining.ndt.html', 'src/content/courses/figures/eng.moulding.part.html', 'src/content/courses/figures/eng.joining.spot.html', 'src/content/courses/figures/eng.machining.insert.html', 'src/content/courses/figures/eng.moulding.screw.html', 'src/content/courses/figures/eng.joining.mig.html', 'src/content/courses/figures/eng.machining.gcode.html', 'src/content/courses/figures/eng.machining.drill.html', 'src/content/courses/films/eng.machining.cnc.html', 'src/content/courses/films/eng.machining.cam.html', 'src/content/courses/films/eng.machining.offsets.html', 'src/content/courses/films/eng.machining.gcode.html', 'src/content/courses/films/eng.joining.arc.html', 'src/content/courses/films/eng.joining.arc.nl.vtt', 'src/content/courses/films/eng.joining.arc.en.vtt', 'src/content/courses/films/eng.joining.arc.jpg', 'src/content/courses/films/eng.joining.metallurgy.html', 'src/content/courses/films/eng.joining.metallurgy.nl.vtt', 'src/content/courses/films/eng.joining.metallurgy.en.vtt', 'src/content/courses/films/eng.joining.metallurgy.jpg', 'src/content/courses/films/eng.moulding.cycle.html', 'src/content/courses/films/eng.moulding.cooling.html', 'src/content/courses/films/eng.moulding.cavities.html', 'src/content/courses/films/eng.joining.spot.html', 'src/content/courses/films/eng.joining.spotwear.html', 'src/content/courses/films/eng.joining.bolting.html', 'src/content/courses/films/eng.joining.bolting.nl.vtt', 'src/content/courses/films/eng.joining.bolting.en.vtt', 'src/content/courses/films/eng.joining.bolting.jpg', 'src/content/courses/films/eng.joining.bonding.html', 'src/content/courses/films/eng.joining.bonding.nl.vtt', 'src/content/courses/films/eng.joining.bonding.en.vtt', 'src/content/courses/films/eng.joining.bonding.jpg', 'src/content/courses/films/eng.moulding.machine.html', 'src/content/courses/films/eng.moulding.defects.html', 'src/content/courses/films/eng.lines.robots.html', 'src/content/courses/films/eng.quality.spc.html', 'src/content/courses/films/eng.quality.spc.nl.vtt', 'src/content/courses/films/eng.quality.spc.en.vtt', 'src/content/courses/films/eng.quality.spc.jpg', 'src/content/courses/films/eng.joining.spot.nl.vtt', 'src/content/courses/films/eng.joining.spot.en.vtt', 'src/content/courses/films/eng.joining.spot.jpg', 'src/content/courses/films/eng.joining.spotwear.nl.vtt', 'src/content/courses/films/eng.joining.spotwear.en.vtt', 'src/content/courses/films/eng.joining.spotwear.jpg', 'src/content/courses/films/eng.power.hydraulics.html', 'src/content/courses/films/eng.power.drives.html', 'src/content/courses/films/eng.mechanics.fatigue.html', 'src/content/courses/films/eng.mechanics.heattreat.html', 'src/content/courses/films/eng.gridbasics.load.html', 'src/content/courses/films/eng.switchgear.devices.html', 'src/content/courses/films/eng.gridbasics.congestion.html', 'src/content/courses/films/eng.gridbasics.congestion.nl.vtt', 'src/content/courses/films/eng.gridbasics.congestion.en.vtt', 'src/content/courses/films/eng.gridbasics.congestion.jpg', 'src/content/courses/films/eng.switchgear.automation.html', 'src/content/courses/films/eng.gridops.outage.html', 'src/content/courses/films/eng.mechanics.fatigue.nl.vtt', 'src/content/courses/films/eng.mechanics.fatigue.en.vtt', 'src/content/courses/films/eng.mechanics.fatigue.jpg', 'src/content/courses/films/eng.gridplanning.loadflow.html', 'src/content/courses/films/eng.process.batch.html', 'src/content/courses/films/eng.power.air.html', 'src/content/courses/films/eng.gridplanning.flex.html', 'src/content/courses/films/eng.gridbasics.path.html', 'src/content/courses/films/eng.gridbasics.path.nl.vtt', 'src/content/courses/films/eng.gridbasics.path.en.vtt', 'src/content/courses/films/eng.gridbasics.path.jpg', 'src/content/courses/films/eng.transformers.principle.html', 'src/content/courses/films/eng.switchgear.protection.html', 'src/content/courses/films/pm.plan.schedule.html', 'src/content/courses/films/eng.power.drives.nl.vtt', 'src/content/courses/films/eng.power.drives.en.vtt', 'src/content/courses/films/eng.power.drives.jpg', 'src/content/courses/films/eng.power.hydraulics.nl.vtt', 'src/content/courses/films/eng.power.hydraulics.en.vtt', 'src/content/courses/films/eng.power.hydraulics.jpg', 'src/content/courses/films/eng.mechanics.heattreat.nl.vtt', 'src/content/courses/films/eng.mechanics.heattreat.en.vtt', 'src/content/courses/films/eng.mechanics.heattreat.jpg', 'src/content/courses/films/eng.process.batch.nl.vtt', 'src/content/courses/films/eng.process.batch.en.vtt', 'src/content/courses/films/eng.process.batch.jpg', 'src/content/courses/films/eng.gridops.outage.nl.vtt', 'src/content/courses/films/eng.gridops.outage.en.vtt', 'src/content/courses/films/eng.gridops.outage.jpg', 'src/content/courses/films/eng.switchgear.automation.nl.vtt', 'src/content/courses/films/eng.switchgear.automation.en.vtt', 'src/content/courses/films/eng.switchgear.automation.jpg', 'src/content/courses/films/pm.plan.schedule.nl.vtt', 'src/content/courses/films/pm.plan.schedule.en.vtt', 'src/content/courses/films/pm.plan.schedule.jpg', 'src/content/courses/films/pm.agile.forecast.html', 'src/content/courses/films/pm.devops.pipeline.html', 'src/content/courses/films/pm.field.lifecycle.html', 'src/content/courses/films/pm.field.people.html', 'src/content/courses/films/pm.field.portfolio.html', 'src/content/courses/films/pm.field.it.html', 'src/content/courses/films/eng.field.making.html', 'src/content/courses/films/eng.field.digital.html', 'src/content/courses/films/eng.field.making.nl.vtt', 'src/content/courses/films/eng.field.making.en.vtt', 'src/content/courses/films/eng.field.making.jpg', 'src/content/courses/films/eng.field.digital.nl.vtt', 'src/content/courses/films/eng.field.digital.en.vtt', 'src/content/courses/films/eng.field.digital.jpg', 'src/content/courses/films/pm.field.lifecycle.nl.vtt', 'src/content/courses/films/pm.field.lifecycle.en.vtt', 'src/content/courses/films/pm.field.lifecycle.jpg', 'src/content/courses/films/eng.power.air.nl.vtt', 'src/content/courses/films/eng.power.air.en.vtt', 'src/content/courses/films/eng.power.air.jpg', 'src/content/courses/maps/index.js', 'src/content/courses/films/pm.field.people.nl.vtt', 'src/content/courses/films/pm.field.people.en.vtt', 'src/content/courses/films/pm.field.people.jpg', 'src/content/courses/films/pm.field.portfolio.nl.vtt', 'src/content/courses/films/pm.field.portfolio.en.vtt', 'src/content/courses/films/pm.field.portfolio.jpg', 'src/content/courses/films/pm.field.it.nl.vtt', 'src/content/courses/films/pm.field.it.en.vtt', 'src/content/courses/films/pm.field.it.jpg', 'src/content/courses/introtext.js', 'src/content/courses/openers.eng.js', 'src/content/courses/openers.pm.js', 'src/content/courses/films/eng.field.energy.html', 'src/content/courses/films/eng.machining.intro.html', 'src/content/courses/films/eng.field.energy.nl.vtt', 'src/content/courses/films/eng.field.energy.en.vtt', 'src/content/courses/films/eng.field.energy.jpg', 'src/content/courses/films/eng.machining.intro.nl.vtt', 'src/content/courses/films/eng.machining.intro.en.vtt', 'src/content/courses/films/eng.machining.intro.jpg', 'src/content/courses/films/eng.moulding.intro.html', 'src/content/courses/films/eng.moulding.intro.nl.vtt', 'src/content/courses/films/eng.moulding.intro.en.vtt', 'src/content/courses/films/eng.moulding.intro.jpg', 'src/content/courses/eng/flow.en.js', 'src/content/courses/eng/flow.nl.js', 'src/content/courses/pm/intake.en.js', 'src/content/courses/pm/intake.nl.js', 'src/content/courses/pm/approach.en.js', 'src/content/courses/pm/approach.nl.js', 'src/content/courses/pm/formats.en.js', 'src/content/courses/pm/formats.nl.js', 'src/content/courses/pm/measure.en.js', 'src/content/courses/pm/measure.nl.js', 'src/content/courses/pm/analyse.en.js', 'src/content/courses/pm/analyse.nl.js', 'src/content/courses/films/eng.field.run.html', 'src/content/courses/films/eng.field.better.html', 'src/content/courses/films/eng.field.better.nl.vtt', 'src/content/courses/films/eng.field.better.en.vtt', 'src/content/courses/films/eng.field.better.jpg', 'src/content/courses/films/eng.field.run.nl.vtt', 'src/content/courses/films/eng.field.run.en.vtt', 'src/content/courses/films/eng.field.run.jpg',
  'src/content/courses/banks/world.money.nl.js', 'src/content/courses/banks/world.money.en.js', 'src/content/courses/banks/world.money.blueprint.js', 'src/content/courses/banks/world.how.nl.js', 'src/content/courses/banks/world.how.en.js', 'src/content/courses/banks/world.how.blueprint.js', 'src/content/courses/banks/world.earth.nl.js', 'src/content/courses/banks/world.earth.en.js', 'src/content/courses/banks/world.earth.blueprint.js',
  'src/content/courses/eng/industry40.en.js', 'src/content/courses/eng/industry40.nl.js',
  'src/content/courses/eng/itbasics.en.js', 'src/content/courses/eng/itbasics.nl.js',
  'src/content/courses/eng/ot.en.js', 'src/content/courses/eng/ot.nl.js',
  'src/content/courses/eng/cyber.en.js', 'src/content/courses/eng/cyber.nl.js',
  'src/content/courses/pm/lead.en.js', 'src/content/courses/pm/lead.nl.js',
  'src/content/courses/pm/negotiate.en.js', 'src/content/courses/pm/negotiate.nl.js', 'src/content/courses/eng/safety.en.js', 'src/content/courses/eng/safety.nl.js',
  'src/content/courses/eng/gridplanning.en.js', 'src/content/courses/eng/gridplanning.nl.js', 'src/content/courses/eng/reliability.en.js', 'src/content/courses/eng/reliability.nl.js', 'src/content/courses/pm/consult.en.js', 'src/content/courses/pm/consult.nl.js', 'src/content/courses/pm/portfolio.en.js', 'src/content/courses/pm/portfolio.nl.js',
  'src/content/courses/eng/improve.en.js', 'src/content/courses/eng/improve.nl.js',
  'src/content/courses/eng/process.en.js', 'src/content/courses/eng/process.nl.js',
  'src/content/courses/eng/power.en.js', 'src/content/courses/eng/power.nl.js',
  'src/content/courses/eng/mechanics.en.js', 'src/content/courses/eng/mechanics.nl.js',
  'src/content/courses/eng/cost.en.js', 'src/content/courses/eng/cost.nl.js',
  'src/content/courses/eng/spc.en.js', 'src/content/courses/eng/spc.nl.js',
  'src/content/courses/eng/fluids.en.js', 'src/content/courses/eng/fluids.nl.js',
  'src/content/courses/pm/stuck.en.js', 'src/content/courses/pm/stuck.nl.js',
  'src/content/courses/pm/outside.en.js', 'src/content/courses/pm/outside.nl.js', 'src/content/courses/pm/agile.en.js', 'src/content/courses/pm/agile.nl.js',
  'src/content/courses/pm/devops.en.js', 'src/content/courses/pm/devops.nl.js', 'src/content/courses/pm/itproject.en.js', 'src/content/courses/pm/itproject.nl.js', 'src/content/courses/pm/scaled.en.js', 'src/content/courses/pm/scaled.nl.js',
  'src/content/courses/eng/joining.en.js', 'src/content/courses/eng/joining.nl.js',
  'src/content/courses/eng/switchgear.en.js', 'src/content/courses/eng/switchgear.nl.js', 'src/content/courses/pm/close.en.js', 'src/content/courses/pm/close.nl.js',
  'src/content/courses/world/money.nl.js', 'src/content/courses/world/money.en.js', 'src/content/courses/pictures/world.money.js', 'src/content/courses/world/how.nl.js', 'src/content/courses/world/how.en.js', 'src/content/courses/models/world.how.js', 'src/content/courses/world/earth.nl.js', 'src/content/courses/world/earth.en.js', 'src/content/courses/world/power.nl.js', 'src/content/courses/world/power.en.js', 'src/content/courses/world/history.nl.js', 'src/content/courses/world/history.en.js', 'src/content/courses/banks/world.power.nl.js', 'src/content/courses/banks/world.power.en.js', 'src/content/courses/banks/world.power.blueprint.js', 'src/content/courses/banks/world.history.nl.js', 'src/content/courses/banks/world.history.en.js', 'src/content/courses/banks/world.history.blueprint.js', 'src/content/courses/pictures/world.history.js', 'src/content/courses/models/perf.behaviour.js',
  'src/content/courses/models/eng.flow.js', 'src/content/courses/models/eng.improve.js', 'src/content/courses/models/eng.maintenance.js', 'src/content/courses/models/eng.safety.js', 'src/content/courses/models/pm.approach.js', 'src/content/courses/models/pm.close.js', 'src/content/courses/models/pm.intake.js', 'src/content/courses/models/pm.land.js', 'src/content/courses/models/pm.run.js', 'src/content/courses/models/speak.words.js', 'src/content/courses/models/speak.structure.js', 'src/content/courses/models/speak.pressure.js', 'src/content/courses/models/pm.lead.js',
  'src/content/courses/eng/drawings.en.js', 'src/content/courses/eng/drawings.nl.js', 'src/content/courses/eng/gridbasics.en.js', 'src/content/courses/eng/gridbasics.nl.js', 'src/content/courses/eng/gridops.en.js', 'src/content/courses/eng/gridops.nl.js', 'src/content/courses/eng/lines.en.js', 'src/content/courses/eng/lines.nl.js', 'src/content/courses/eng/machining.en.js', 'src/content/courses/eng/machining.nl.js', 'src/content/courses/eng/maintenance.en.js', 'src/content/courses/eng/maintenance.nl.js', 'src/content/courses/eng/moulding.en.js', 'src/content/courses/eng/moulding.nl.js', 'src/content/courses/eng/quality.en.js', 'src/content/courses/eng/quality.nl.js', 'src/content/courses/eng/transformers.en.js', 'src/content/courses/eng/transformers.nl.js', 'src/content/courses/pm/land.en.js', 'src/content/courses/pm/land.nl.js', 'src/content/courses/pm/plan.en.js', 'src/content/courses/pm/plan.nl.js', 'src/content/courses/banks/pm.plan.nl.js', 'src/content/courses/banks/pm.plan.en.js', 'src/content/courses/banks/pm.plan.blueprint.js', 'src/content/courses/banks/pm.intake.nl.js', 'src/content/courses/banks/pm.intake.en.js', 'src/content/courses/banks/pm.intake.blueprint.js', 'src/content/courses/banks/pm.approach.nl.js', 'src/content/courses/banks/pm.approach.en.js', 'src/content/courses/banks/pm.approach.blueprint.js', 'src/content/courses/banks/pm.run.nl.js', 'src/content/courses/banks/pm.run.en.js', 'src/content/courses/banks/pm.run.blueprint.js', 'src/content/courses/pm/run.en.js', 'src/content/courses/pm/run.nl.js', 'src/ui/dom.js', 'src/ui/icons.js', 'src/ui/home.js', 'src/ui/round.js', 'src/ui/feedback.js', 'src/ui/done.js', 'src/ui/conversation.js', 'src/ui/progress.js', 'src/ui/settings.js', 'src/ui/plan.js', 'src/ui/welcome.js', 'src/ui/tour.js', 'src/core/tour.js', 'src/ui/realweek.js', 'src/ui/weekly.js', 'src/ui/friendrate.js', 'src/ui/subjectbar.js', 'src/ui/coursehome.js', 'src/ui/quiz.js', 'src/ui/quizkinds.js', 'src/ui/guide.js', 'src/ui/subjectmap.js', 'src/ui/picture.js', 'src/ui/chart.js', 'src/core/chart.js', 'src/content/courses/pictures/eng.joining.js', 'src/content/courses/pictures/pm.approach.js', 'src/content/courses/pictures/pm.intake.js', 'src/content/courses/pictures/pm.run.js', 'src/content/courses/pictures/pm.devops.js', 'src/ui/pathmap.js', 'src/ui/flairui.js', 'src/ui/lookback.js', 'src/ui/badges.js', 'src/ui/standing.js', 'src/ui/lessonview.js', 'src/core/lookback.js', 'src/core/badges.js', 'src/ui/practicetest.js', 'src/ui/figure.js', 'src/ui/film.js', 'src/ui/sync.js', 'src/ui/accountconfirm.js', 'src/ui/lesson.js', 'src/ui/due.js', 'src/ui/situation.js', 'src/ui/glossary.js', 'src/ui/apply.js', 'src/ui/listenback.js', 'src/ui/modulescreen.js', 'src/ui/spokencheck.js', 'src/ui/opener.js', 'src/ui/reelpager.js', 'src/ui/modelcard.js', 'src/ui/modelshapes.js', 'src/ui/modeldraw.js', 'src/ui/modelscenes.js', 'src/ui/modelcharts.js', 'src/ui/modelworld.js', 'src/ui/modelproject.js', 'src/ui/modeltalk.js', 'src/ui/flashcard.js', 'src/ui/flashquiz.js', 'src/ui/motion.js', 'src/ui/levelup.js', 'src/content/courses/pictures/pm.scaled.js', 'src/content/courses/banks/pm.land.nl.js', 'src/content/courses/banks/pm.land.en.js', 'src/content/courses/banks/pm.land.blueprint.js', 'src/content/courses/pictures/pm.land.js', 'src/content/courses/banks/pm.close.nl.js', 'src/content/courses/banks/pm.close.en.js', 'src/content/courses/banks/pm.close.blueprint.js', 'src/content/courses/pictures/pm.close.js', 'src/content/courses/banks/pm.formats.nl.js', 'src/content/courses/banks/pm.formats.en.js', 'src/content/courses/banks/pm.formats.blueprint.js', 'src/content/courses/pictures/pm.formats.js', 'src/content/courses/banks/pm.scaled.nl.js', 'src/content/courses/banks/pm.scaled.en.js', 'src/content/courses/banks/pm.scaled.blueprint.js', 'src/content/courses/banks/pm.agile.nl.js', 'src/content/courses/banks/pm.agile.en.js', 'src/content/courses/banks/pm.agile.blueprint.js', 'src/content/courses/banks/pm.lead.nl.js', 'src/content/courses/banks/pm.lead.en.js', 'src/content/courses/banks/pm.lead.blueprint.js', 'src/content/courses/banks/pm.stuck.nl.js', 'src/content/courses/banks/pm.stuck.en.js', 'src/content/courses/banks/pm.stuck.blueprint.js', 'src/content/courses/banks/pm.negotiate.nl.js', 'src/content/courses/banks/pm.negotiate.en.js', 'src/content/courses/banks/pm.negotiate.blueprint.js', 'src/content/courses/banks/pm.outside.nl.js', 'src/content/courses/banks/pm.outside.en.js', 'src/content/courses/banks/pm.outside.blueprint.js', 'src/content/courses/banks/eng.process.nl.js', 'src/content/courses/banks/eng.process.en.js', 'src/content/courses/banks/eng.process.blueprint.js', 'src/content/courses/banks/eng.gridbasics.nl.js', 'src/content/courses/banks/eng.gridbasics.en.js', 'src/content/courses/banks/eng.gridbasics.blueprint.js', 'src/content/courses/banks/eng.switchgear.nl.js', 'src/content/courses/banks/eng.switchgear.en.js', 'src/content/courses/banks/eng.switchgear.blueprint.js', 'src/content/courses/banks/eng.transformers.nl.js', 'src/content/courses/banks/eng.transformers.en.js', 'src/content/courses/banks/eng.transformers.blueprint.js', 'src/content/courses/banks/eng.power.nl.js', 'src/content/courses/banks/eng.power.en.js', 'src/content/courses/banks/eng.power.blueprint.js', 'src/content/courses/banks/eng.fluids.nl.js', 'src/content/courses/banks/eng.fluids.en.js', 'src/content/courses/banks/eng.fluids.blueprint.js', 'src/content/courses/banks/eng.gridops.nl.js', 'src/content/courses/banks/eng.gridops.en.js', 'src/content/courses/banks/eng.gridops.blueprint.js', 'src/content/courses/banks/eng.gridplanning.nl.js', 'src/content/courses/banks/eng.gridplanning.en.js', 'src/content/courses/banks/eng.gridplanning.blueprint.js', 'src/content/courses/banks/eng.flow.nl.js', 'src/content/courses/banks/eng.flow.en.js', 'src/content/courses/banks/eng.flow.blueprint.js', 'src/content/courses/banks/eng.quality.blueprint.js', 'src/content/courses/banks/eng.quality.en.js', 'src/content/courses/banks/eng.quality.nl.js', 'src/content/courses/maps/speak.js', 'src/content/courses/openers.speak.js', 'src/content/courses/speak/voice.en.js', 'src/content/courses/speak/voice.nl.js', 'src/core/speakmodules.js', 'src/core/voicestats.js', 'src/core/voicelog.js', 'src/ui/voicepart.js', 'src/content/courses/speak/words.en.js', 'src/content/courses/speak/words.nl.js', 'src/content/courses/speak/talk.nl.js', 'src/content/courses/speak/talk.en.js', 'src/content/courses/speak/pressure.nl.js', 'src/content/courses/speak/pressure.en.js', 'src/content/courses/speak/structure.nl.js', 'src/content/courses/speak/structure.en.js', 'src/ui/drillround.js', 'src/core/lessondrill.js', 'src/content/courses/banks/speak.words.nl.js', 'src/content/courses/banks/speak.words.en.js', 'src/content/courses/banks/speak.words.blueprint.js', 'src/content/courses/banks/speak.talk.nl.js', 'src/content/courses/banks/speak.talk.en.js', 'src/content/courses/banks/speak.talk.blueprint.js', 'src/content/courses/banks/speak.pressure.nl.js', 'src/content/courses/banks/speak.pressure.en.js', 'src/content/courses/banks/speak.pressure.blueprint.js', 'src/content/courses/banks/speak.structure.nl.js', 'src/content/courses/banks/speak.structure.en.js', 'src/content/courses/banks/speak.structure.blueprint.js', 'src/content/courses/pictures/pm.measure.js', 'src/content/courses/pictures/pm.analyse.js', 'src/content/courses/banks/pm.measure.nl.js', 'src/content/courses/banks/pm.measure.en.js', 'src/content/courses/banks/pm.measure.blueprint.js', 'src/content/courses/banks/pm.analyse.nl.js', 'src/content/courses/banks/pm.analyse.en.js', 'src/content/courses/banks/pm.analyse.blueprint.js', 'src/content/courses/banks/eng.maintenance.nl.js', 'src/content/courses/banks/eng.maintenance.en.js', 'src/content/courses/banks/eng.maintenance.blueprint.js', 'src/content/courses/banks/pm.portfolio.nl.js', 'src/content/courses/banks/pm.portfolio.en.js', 'src/content/courses/banks/pm.portfolio.blueprint.js', 'src/content/courses/banks/pm.consult.nl.js', 'src/content/courses/banks/pm.consult.en.js', 'src/content/courses/banks/pm.consult.blueprint.js', 'src/content/courses/banks/eng.safety.nl.js', 'src/content/courses/banks/eng.safety.en.js', 'src/content/courses/banks/eng.safety.blueprint.js', 'src/content/courses/banks/eng.mechanics.nl.js', 'src/content/courses/banks/eng.mechanics.en.js', 'src/content/courses/banks/eng.mechanics.blueprint.js', 'src/content/courses/banks/eng.drawings.nl.js', 'src/content/courses/banks/eng.drawings.en.js', 'src/content/courses/banks/eng.drawings.blueprint.js', 'src/content/courses/banks/eng.improve.nl.js', 'src/content/courses/banks/eng.improve.en.js', 'src/content/courses/banks/eng.improve.blueprint.js', 'src/content/courses/banks/pm.devops.nl.js', 'src/content/courses/banks/pm.devops.en.js', 'src/content/courses/banks/pm.devops.blueprint.js', 'src/content/courses/banks/pm.itproject.nl.js', 'src/content/courses/banks/pm.itproject.en.js', 'src/content/courses/banks/pm.itproject.blueprint.js', 'src/content/courses/banks/eng.reliability.nl.js', 'src/content/courses/banks/eng.reliability.en.js', 'src/content/courses/banks/eng.reliability.blueprint.js', 'src/content/courses/banks/eng.spc.nl.js', 'src/content/courses/banks/eng.spc.en.js', 'src/content/courses/banks/eng.spc.blueprint.js', 'src/content/courses/banks/eng.lines.nl.js', 'src/content/courses/banks/eng.lines.en.js', 'src/content/courses/banks/eng.lines.blueprint.js', 'src/content/courses/banks/eng.cost.nl.js', 'src/content/courses/banks/eng.cost.en.js', 'src/content/courses/banks/eng.cost.blueprint.js', 'src/content/courses/banks/eng.itbasics.nl.js', 'src/content/courses/banks/eng.itbasics.en.js', 'src/content/courses/banks/eng.itbasics.blueprint.js', 'src/content/courses/banks/eng.joining.nl.js', 'src/content/courses/banks/eng.joining.en.js', 'src/content/courses/banks/eng.joining.blueprint.js', 'src/content/courses/banks/eng.ot.nl.js', 'src/content/courses/banks/eng.ot.en.js', 'src/content/courses/banks/eng.ot.blueprint.js', 'src/content/courses/banks/eng.cyber.nl.js', 'src/content/courses/banks/eng.cyber.en.js', 'src/content/courses/banks/eng.cyber.blueprint.js', 'src/content/courses/banks/eng.industry40.nl.js', 'src/content/courses/banks/eng.industry40.en.js', 'src/content/courses/banks/eng.industry40.blueprint.js', 'src/content/courses/banks/eng.machining.nl.js', 'src/content/courses/banks/eng.machining.en.js', 'src/content/courses/banks/eng.machining.blueprint.js', 'src/content/courses/banks/eng.moulding.nl.js', 'src/content/courses/banks/eng.moulding.en.js', 'src/content/courses/banks/eng.moulding.blueprint.js', 'src/content/courses/banks/speak.voice.nl.js', 'src/content/courses/banks/speak.voice.en.js', 'src/content/courses/banks/speak.voice.blueprint.js', 'src/ui/lessontrail.js', 'src/ui/deckhome.js', 'src/core/version.js', 'src/content/courses/openers.perf.js', 'src/content/courses/openers.world.js', 'src/ui/backnav.js', 'src/content/courses/models/pm.analyse.js', 'src/content/courses/models/pm.consult.js', 'src/content/courses/models/pm.stuck.js', 'src/content/courses/models/pm.measure.js', 'src/ui/modellean.js', 'src/content/courses/models/eng.quality.js', 'src/ui/modelquality.js', 'src/content/courses/models/pm.negotiate.js', 'src/content/courses/models/pm.outside.js', 'src/ui/modelplan.js', 'src/content/courses/models/pm.plan.js', 'src/ui/modelearth.js', 'src/ui/modelclimate.js', 'src/ui/modelresources.js', 'src/ui/modelpeople.js', 'src/content/courses/models/world.earth.js', 'src/ui/modelspc.js', 'src/content/courses/models/eng.spc.js', 'src/ui/modelagile.js', 'src/content/courses/models/pm.agile.js', 'src/content/courses/models/pm.formats.js', 'src/ui/modelrun.js', 'src/ui/modeldevops.js', 'src/content/courses/models/pm.devops.js', 'src/ui/modelit.js', 'src/content/courses/models/pm.itproject.js', 'src/content/courses/models/pm.scaled.js', 'src/ui/modelrel.js', 'src/content/courses/models/eng.reliability.js', 'src/ui/modelportfolio.js', 'src/content/courses/models/pm.portfolio.js', 'src/ui/modelcost.js', 'src/content/courses/models/eng.cost.js', 'src/content/courses/models/eng.ot.js', 'src/ui/modelot.js', 'src/ui/modelplant.js', 'src/content/courses/models/eng.itbasics.js', 'src/content/courses/models/eng.industry40.js', 'src/ui/modelfluids.js', 'src/content/courses/models/eng.fluids.js', 'src/content/courses/models/eng.cyber.js', 'src/content/courses/models/eng.lines.js', 'src/content/courses/models/eng.machining.js', 'src/content/courses/models/eng.joining.js', 'src/ui/modelsecure.js', 'src/ui/modelshop.js', 'src/ui/modelspeak.js', 'src/ui/modelprocess.js', 'src/content/courses/models/eng.process.js', 'src/content/courses/models/eng.gridbasics.js', 'src/content/courses/models/eng.gridops.js', 'src/content/courses/models/eng.power.js', 'src/ui/modelgrid.js', 'src/ui/modeldrawings.js', 'src/content/courses/models/eng.drawings.js', 'src/content/courses/models/eng.mechanics.js', 'src/content/courses/models/eng.moulding.js', 'src/content/courses/models/eng.gridplanning.js', 'src/content/courses/models/eng.switchgear.js', 'src/content/courses/models/eng.transformers.js', 'src/ui/modelstation.js', 'src/ui/modelrecords.js', 'src/ui/modelmoney.js', 'src/ui/modeltrade.js', 'src/content/courses/models/perf.data.js', 'src/content/courses/models/world.money.js', 'src/ui/modelvoice.js', 'src/content/courses/models/speak.talk.js', 'src/content/courses/models/speak.voice.js', 'src/ui/modelupkeep.js', 'src/ui/modelguard.js', 'src/ui/modelwords.js', 'src/ui/modelintake.js', 'src/ui/modelmoulding.js', 'src/ui/modeljoining.js', 'src/ui/modelmachining.js', 'src/ui/modelpower.js', 'src/ui/modelpower2.js', 'src/content/courses/models/world.power.js', 'src/ui/modelhistory.js', 'src/ui/modelhistory2.js', 'src/content/courses/models/world.history.js', 'src/ui/modelsite.js', 'src/ui/modelbench.js', 'src/ui/modelroute.js', 'src/ui/modelmeet.js', 'src/ui/modelkpi.js', 'src/ui/modelgoals.js', 'src/content/courses/models/perf.goals.js', 'src/content/courses/models/perf.variation.js', 'src/ui/modelvariation.js', 'src/ui/modeldash.js', 'src/content/courses/models/perf.dashboards.js', 'src/ui/modelrhythm.js', 'src/content/courses/models/perf.rhythm.js', 'src/ui/modelbehaviour.js', 'src/content/courses/models/perf.conversation.js', 'src/ui/modelperftalk.js',
  'src/ui/levelcheck.js', 'src/ui/cardrun.js', 'src/ui/answercard.js',
  'src/content/courses/films/pm.agile.flowsteer.html', 'src/content/courses/films/pm.agile.board.html', 'src/content/courses/films/pm.agile.wip.html', 'src/content/courses/films/pm.agile.flowmetrics.html',
  'src/content/courses/films/pm.devops.pipeline.nl.vtt', 'src/content/courses/films/pm.devops.pipeline.en.vtt', 'src/content/courses/films/pm.devops.pipeline.jpg',
  'src/content/courses/films/eng.machining.turncell.html', 'src/content/courses/films/eng.machining.turnfinish.html', 'src/content/courses/films/eng.machining.cutting.html', 'src/content/courses/films/eng.machining.processes.html',
  'src/content/courses/films/eng.moulding.fillers.html', 'src/content/courses/films/eng.moulding.polymers.html', 'src/content/courses/films/eng.moulding.mouldparts.html', 'src/content/courses/films/eng.moulding.tooling.html', 'src/content/courses/films/eng.moulding.setup.html', 'src/content/courses/films/eng.moulding.warpage.html', 'src/content/courses/films/eng.moulding.screw.html', 'src/content/courses/pictures/eng.moulding.js',
  'src/content/courses/films/eng.machining.tools.html', 'src/content/courses/films/eng.machining.deephole.html', 'src/content/courses/films/eng.machining.holes.html', 'src/content/courses/films/eng.machining.drill.html', 'src/content/courses/films/eng.machining.fiveaxis.html', 'src/content/courses/films/eng.machining.millstrategy.html', 'src/content/courses/films/eng.machining.millfeeds.html', 'src/content/courses/films/eng.machining.mill.html', 'src/content/courses/pictures/eng.machining.js',
  'src/content/courses/films/pm.agile.forecast.nl.vtt', 'src/content/courses/films/pm.agile.forecast.en.vtt', 'src/content/courses/films/pm.agile.forecast.jpg', 'src/content/courses/films/pm.agile.flowsteer.nl.vtt', 'src/content/courses/films/pm.agile.flowsteer.en.vtt', 'src/content/courses/films/pm.agile.flowsteer.jpg', 'src/content/courses/films/pm.agile.board.nl.vtt', 'src/content/courses/films/pm.agile.board.en.vtt', 'src/content/courses/films/pm.agile.board.jpg', 'src/content/courses/films/pm.agile.flowmetrics.nl.vtt', 'src/content/courses/films/pm.agile.flowmetrics.en.vtt', 'src/content/courses/films/pm.agile.flowmetrics.jpg',
  'src/content/courses/films/pm.agile.wip.nl.vtt', 'src/content/courses/films/pm.agile.wip.en.vtt', 'src/content/courses/films/pm.agile.wip.jpg',
  'src/content/courses/films/eng.joining.jointdesign.html', 'src/content/courses/films/eng.joining.jointdesign.nl.vtt', 'src/content/courses/films/eng.joining.jointdesign.en.vtt', 'src/content/courses/films/eng.joining.jointdesign.jpg', 'src/content/courses/films/eng.joining.rivets.html', 'src/content/courses/films/eng.joining.rivets.nl.vtt', 'src/content/courses/films/eng.joining.rivets.en.vtt', 'src/content/courses/films/eng.joining.rivets.jpg', 'src/content/courses/films/eng.joining.weldcell.html', 'src/content/courses/films/eng.joining.weldcell.nl.vtt', 'src/content/courses/films/eng.joining.weldcell.en.vtt', 'src/content/courses/films/eng.joining.weldcell.jpg', 'src/content/courses/films/eng.joining.fixturing.html', 'src/content/courses/films/eng.joining.fixturing.nl.vtt', 'src/content/courses/films/eng.joining.fixturing.en.vtt', 'src/content/courses/films/eng.joining.fixturing.jpg',
  'src/content/courses/films/eng.moulding.polymers.nl.vtt', 'src/content/courses/films/eng.moulding.polymers.en.vtt', 'src/content/courses/films/eng.moulding.polymers.jpg', 'src/content/courses/films/eng.moulding.mouldparts.nl.vtt', 'src/content/courses/films/eng.moulding.mouldparts.en.vtt', 'src/content/courses/films/eng.moulding.mouldparts.jpg', 'src/content/courses/films/eng.moulding.tooling.nl.vtt', 'src/content/courses/films/eng.moulding.tooling.en.vtt', 'src/content/courses/films/eng.moulding.tooling.jpg',
  'src/content/courses/films/eng.lines.linebasics.html', 'src/content/courses/films/eng.lines.layout.html', 'src/content/courses/films/eng.lines.buffers.html', 'src/content/courses/films/eng.lines.robotbasics.html', 'src/content/courses/films/eng.lines.robotcell.html', 'src/content/courses/films/eng.lines.errors.html', 'src/content/courses/films/eng.lines.pokayoke.html', 'src/content/courses/films/eng.lines.linechange.html', 'src/content/courses/films/eng.lines.mixed.html', 'src/content/courses/films/eng.lines.sequencing.html', 'src/content/courses/films/eng.lines.plc.html', 'src/content/courses/films/eng.lines.oee_auto.html', 'src/content/courses/pictures/eng.lines.js', 'src/content/courses/pictures/eng.power.js', 'src/content/courses/pictures/eng.mechanics.js',
  'src/content/courses/films/eng.moulding.machine.nl.vtt', 'src/content/courses/films/eng.moulding.machine.en.vtt', 'src/content/courses/films/eng.moulding.machine.jpg', 'src/content/courses/films/eng.moulding.setup.nl.vtt', 'src/content/courses/films/eng.moulding.setup.en.vtt', 'src/content/courses/films/eng.moulding.setup.jpg', 'src/content/courses/films/eng.moulding.warpage.nl.vtt', 'src/content/courses/films/eng.moulding.warpage.en.vtt', 'src/content/courses/films/eng.moulding.warpage.jpg', 'src/content/courses/films/eng.moulding.screw.nl.vtt', 'src/content/courses/films/eng.moulding.screw.en.vtt', 'src/content/courses/films/eng.moulding.screw.jpg',
  'src/content/courses/films/eng.moulding.fillers.nl.vtt', 'src/content/courses/films/eng.moulding.fillers.en.vtt', 'src/content/courses/films/eng.moulding.fillers.jpg',
  'src/content/courses/films/eng.moulding.defects.nl.vtt', 'src/content/courses/films/eng.moulding.defects.en.vtt', 'src/content/courses/films/eng.moulding.defects.jpg',
  'src/content/courses/films/eng.machining.turncell.nl.vtt', 'src/content/courses/films/eng.machining.turncell.en.vtt', 'src/content/courses/films/eng.machining.turncell.jpg', 'src/content/courses/films/eng.machining.turnfinish.nl.vtt', 'src/content/courses/films/eng.machining.turnfinish.en.vtt', 'src/content/courses/films/eng.machining.turnfinish.jpg', 'src/content/courses/films/eng.machining.cutting.nl.vtt', 'src/content/courses/films/eng.machining.cutting.en.vtt', 'src/content/courses/films/eng.machining.cutting.jpg', 'src/content/courses/films/eng.machining.processes.nl.vtt', 'src/content/courses/films/eng.machining.processes.en.vtt', 'src/content/courses/films/eng.machining.processes.jpg', 'src/content/courses/films/eng.machining.tools.nl.vtt', 'src/content/courses/films/eng.machining.tools.en.vtt', 'src/content/courses/films/eng.machining.tools.jpg', 'src/content/courses/films/eng.machining.deephole.nl.vtt', 'src/content/courses/films/eng.machining.deephole.en.vtt', 'src/content/courses/films/eng.machining.deephole.jpg', 'src/content/courses/films/eng.machining.holes.nl.vtt', 'src/content/courses/films/eng.machining.holes.en.vtt', 'src/content/courses/films/eng.machining.holes.jpg', 'src/content/courses/films/eng.machining.drill.nl.vtt', 'src/content/courses/films/eng.machining.drill.en.vtt', 'src/content/courses/films/eng.machining.drill.jpg', 'src/content/courses/films/eng.machining.fiveaxis.nl.vtt', 'src/content/courses/films/eng.machining.fiveaxis.en.vtt', 'src/content/courses/films/eng.machining.fiveaxis.jpg', 'src/content/courses/films/eng.machining.millstrategy.nl.vtt', 'src/content/courses/films/eng.machining.millstrategy.en.vtt', 'src/content/courses/films/eng.machining.millstrategy.jpg', 'src/content/courses/films/eng.machining.millfeeds.nl.vtt', 'src/content/courses/films/eng.machining.millfeeds.en.vtt', 'src/content/courses/films/eng.machining.millfeeds.jpg', 'src/content/courses/films/eng.machining.mill.nl.vtt', 'src/content/courses/films/eng.machining.mill.en.vtt', 'src/content/courses/films/eng.machining.mill.jpg',
  'src/content/courses/films/eng.lines.robots.nl.vtt', 'src/content/courses/films/eng.lines.robots.en.vtt', 'src/content/courses/films/eng.lines.robots.jpg', 'src/content/courses/films/eng.lines.linebasics.nl.vtt', 'src/content/courses/films/eng.lines.linebasics.en.vtt', 'src/content/courses/films/eng.lines.linebasics.jpg', 'src/content/courses/films/eng.lines.layout.nl.vtt', 'src/content/courses/films/eng.lines.layout.en.vtt', 'src/content/courses/films/eng.lines.layout.jpg', 'src/content/courses/films/eng.lines.buffers.nl.vtt', 'src/content/courses/films/eng.lines.buffers.en.vtt', 'src/content/courses/films/eng.lines.buffers.jpg', 'src/content/courses/films/eng.lines.robotbasics.nl.vtt', 'src/content/courses/films/eng.lines.robotbasics.en.vtt', 'src/content/courses/films/eng.lines.robotbasics.jpg', 'src/content/courses/films/eng.lines.robotcell.nl.vtt', 'src/content/courses/films/eng.lines.robotcell.en.vtt', 'src/content/courses/films/eng.lines.robotcell.jpg', 'src/content/courses/films/eng.lines.errors.nl.vtt', 'src/content/courses/films/eng.lines.errors.en.vtt', 'src/content/courses/films/eng.lines.errors.jpg', 'src/content/courses/films/eng.lines.pokayoke.nl.vtt', 'src/content/courses/films/eng.lines.pokayoke.en.vtt', 'src/content/courses/films/eng.lines.pokayoke.jpg', 'src/content/courses/films/eng.lines.linechange.nl.vtt', 'src/content/courses/films/eng.lines.linechange.en.vtt', 'src/content/courses/films/eng.lines.linechange.jpg', 'src/content/courses/films/eng.lines.mixed.nl.vtt', 'src/content/courses/films/eng.lines.mixed.en.vtt', 'src/content/courses/films/eng.lines.mixed.jpg', 'src/content/courses/films/eng.lines.sequencing.nl.vtt', 'src/content/courses/films/eng.lines.sequencing.en.vtt', 'src/content/courses/films/eng.lines.sequencing.jpg', 'src/content/courses/films/eng.lines.plc.nl.vtt', 'src/content/courses/films/eng.lines.plc.en.vtt', 'src/content/courses/films/eng.lines.plc.jpg', 'src/content/courses/films/eng.lines.oee_auto.nl.vtt', 'src/content/courses/films/eng.lines.oee_auto.en.vtt', 'src/content/courses/films/eng.lines.oee_auto.jpg',
  'src/content/courses/films/eng.switchgear.selectivity.html', 'src/content/courses/films/eng.gridplanning.storage.html', 'src/content/courses/films/eng.gridplanning.redundancy.html', 'src/content/courses/pictures/eng.switchgear.js',
  'src/content/courses/films/eng.maintenance.condition.html', 'src/content/courses/pictures/eng.maintenance.js', 'src/content/courses/films/eng.quality.variation.html', 'src/content/courses/films/eng.quality.capability.html', 'src/content/courses/pictures/eng.quality.js', 'src/content/courses/films/eng.spc.tampering.html', 'src/content/courses/films/eng.spc.tampering.nl.vtt', 'src/content/courses/films/eng.spc.tampering.en.vtt', 'src/content/courses/films/eng.spc.tampering.jpg', 'src/content/courses/pictures/eng.spc.js',
  'src/content/courses/films/eng.mechanics.strength.nl.vtt', 'src/content/courses/films/eng.mechanics.strength.en.vtt', 'src/content/courses/films/eng.mechanics.strength.jpg', 'src/content/courses/films/eng.mechanics.stress.nl.vtt', 'src/content/courses/films/eng.mechanics.stress.en.vtt', 'src/content/courses/films/eng.mechanics.stress.jpg', 'src/content/courses/films/eng.power.motors.nl.vtt', 'src/content/courses/films/eng.power.motors.en.vtt', 'src/content/courses/films/eng.power.motors.jpg',
  'src/content/courses/films/eng.maintenance.condition.nl.vtt', 'src/content/courses/films/eng.maintenance.condition.en.vtt', 'src/content/courses/films/eng.maintenance.condition.jpg', 'src/content/courses/films/eng.quality.variation.nl.vtt', 'src/content/courses/films/eng.quality.variation.en.vtt', 'src/content/courses/films/eng.quality.variation.jpg', 'src/content/courses/films/eng.quality.capability.nl.vtt', 'src/content/courses/films/eng.quality.capability.en.vtt', 'src/content/courses/films/eng.quality.capability.jpg',
  'src/content/courses/films/eng.switchgear.devices.nl.vtt', 'src/content/courses/films/eng.switchgear.devices.en.vtt', 'src/content/courses/films/eng.switchgear.devices.jpg',
  'src/content/courses/films/eng.gridbasics.load.nl.vtt', 'src/content/courses/films/eng.gridbasics.load.en.vtt', 'src/content/courses/films/eng.gridbasics.load.jpg', 'src/content/courses/films/eng.switchgear.protection.nl.vtt', 'src/content/courses/films/eng.switchgear.protection.en.vtt', 'src/content/courses/films/eng.switchgear.protection.jpg', 'src/content/courses/films/eng.switchgear.selectivity.nl.vtt', 'src/content/courses/films/eng.switchgear.selectivity.en.vtt', 'src/content/courses/films/eng.switchgear.selectivity.jpg',
  'src/content/courses/films/eng.gridplanning.loadflow.nl.vtt', 'src/content/courses/films/eng.gridplanning.loadflow.en.vtt', 'src/content/courses/films/eng.gridplanning.loadflow.jpg', 'src/content/courses/films/eng.gridplanning.flex.nl.vtt', 'src/content/courses/films/eng.gridplanning.flex.en.vtt', 'src/content/courses/films/eng.gridplanning.flex.jpg', 'src/content/courses/films/eng.gridplanning.storage.nl.vtt', 'src/content/courses/films/eng.gridplanning.storage.en.vtt', 'src/content/courses/films/eng.gridplanning.storage.jpg', 'src/content/courses/films/eng.gridplanning.redundancy.nl.vtt', 'src/content/courses/films/eng.gridplanning.redundancy.en.vtt', 'src/content/courses/films/eng.gridplanning.redundancy.jpg',
  'src/content/courses/films/eng.transformers.principle.nl.vtt', 'src/content/courses/films/eng.transformers.principle.en.vtt', 'src/content/courses/films/eng.transformers.principle.jpg', 'src/content/courses/films/eng.moulding.cycle.nl.vtt', 'src/content/courses/films/eng.moulding.cycle.en.vtt', 'src/content/courses/films/eng.moulding.cycle.jpg', 'src/content/courses/films/eng.moulding.cooling.nl.vtt', 'src/content/courses/films/eng.moulding.cooling.en.vtt', 'src/content/courses/films/eng.moulding.cooling.jpg', 'src/content/courses/films/eng.moulding.cavities.nl.vtt', 'src/content/courses/films/eng.moulding.cavities.en.vtt', 'src/content/courses/films/eng.moulding.cavities.jpg',
  'src/content/courses/perf/kpis.nl.js', 'src/content/courses/perf/kpis.en.js', 'src/content/courses/pictures/perf.kpis.js', 'src/content/courses/models/perf.kpis.js', 'src/content/courses/banks/perf.kpis.nl.js', 'src/content/courses/banks/perf.kpis.en.js', 'src/content/courses/banks/perf.kpis.blueprint.js',
  'src/content/courses/perf/goals.nl.js', 'src/content/courses/perf/goals.en.js', 'src/content/courses/banks/perf.goals.nl.js', 'src/content/courses/banks/perf.goals.en.js', 'src/content/courses/banks/perf.goals.blueprint.js',
  'src/content/courses/perf/variation.nl.js', 'src/content/courses/perf/variation.en.js', 'src/content/courses/pictures/perf.variation.js', 'src/content/courses/banks/perf.variation.nl.js', 'src/content/courses/banks/perf.variation.en.js', 'src/content/courses/banks/perf.variation.blueprint.js',
  'src/content/courses/perf/dashboards.nl.js', 'src/content/courses/perf/dashboards.en.js', 'src/content/courses/pictures/perf.dashboards.js', 'src/content/courses/banks/perf.dashboards.nl.js', 'src/content/courses/banks/perf.dashboards.en.js', 'src/content/courses/banks/perf.dashboards.blueprint.js',
  'src/content/courses/perf/rhythm.nl.js', 'src/content/courses/perf/rhythm.en.js', 'src/content/courses/pictures/perf.rhythm.js', 'src/content/courses/banks/perf.rhythm.nl.js', 'src/content/courses/banks/perf.rhythm.en.js', 'src/content/courses/banks/perf.rhythm.blueprint.js',
  'src/content/courses/perf/behaviour.nl.js', 'src/content/courses/perf/behaviour.en.js', 'src/content/courses/pictures/perf.behaviour.js', 'src/content/courses/banks/perf.behaviour.nl.js', 'src/content/courses/banks/perf.behaviour.en.js', 'src/content/courses/banks/perf.behaviour.blueprint.js',
  'src/content/courses/perf/conversation.nl.js', 'src/content/courses/perf/conversation.en.js', 'src/content/courses/pictures/perf.conversation.js', 'src/content/courses/banks/perf.conversation.nl.js', 'src/content/courses/banks/perf.conversation.en.js', 'src/content/courses/banks/perf.conversation.blueprint.js',
];

const IN_SHELL = new Set(SHELL);
const SCOPE = new URL('./', self.location.href).href;
const LIST_KEY = `${SCOPE}shell.json?v=${LIST_SHA}`;
const GEN_KEY = `${SCOPE}__vp-gen`;
const HEX = /^[0-9a-f]{64}$/;
const RETRY_MS = 10000;

function keyUrl(path, hash) { return `${new URL(path, SCOPE).href}?v=${hash}`; }

// 'src/app.js' for a URL inside the scope, './' for the scope itself, null for anything else. The query is ignored.
function shellPath(url) {
  const at = url.origin + url.pathname;
  if (!at.startsWith(SCOPE)) return null;
  return at.slice(SCOPE.length) || './';
}

async function sha256(buf) {
  const digest = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

// The type of a shell file comes from its name, never from what a cache or the network said: a page script can
// rewrite a store entry with the right bytes and a wrong type, and the hash would not see it.
const TYPES = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  json: 'application/json; charset=utf-8', webmanifest: 'application/manifest+json; charset=utf-8', vtt: 'text/vtt; charset=utf-8',
  svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', woff2: 'font/woff2',
};
function typeOf(path) {
  return path === './' ? TYPES.html : TYPES[path.slice(path.lastIndexOf('.') + 1)] || 'application/octet-stream';
}

function stored(buf, path) {
  return new Response(buf, { status: 200, headers: { 'Content-Type': typeOf(path), 'Content-Length': String(buf.byteLength) } });
}

// One install at a time, and never a sweep during an install. Without the Locks API both just run.
function withLock(options, fn) {
  const locks = self.navigator && self.navigator.locks;
  return locks ? locks.request('vp-shell', options, fn) : fn(true);
}

// The bytes of one own-origin file, only when they have the hash asked for.
async function download(path, hash, tries) {
  const res = await fetch(keyUrl(path, hash), { cache: 'no-store', credentials: 'omit', redirect: 'error' });
  if (!res.ok || res.redirected || res.type !== 'basic') throw new Error(`sw: ${path}: status ${res.status}`);
  const buf = await res.arrayBuffer();
  if (await sha256(buf) === hash) return buf;
  if (tries > 1) {
    // a copy of the previous deploy, still at the CDN: ask once more a little later
    await new Promise((r) => setTimeout(r, RETRY_MS));
    return download(path, hash, tries - 1);
  }
  throw new Error(`sw: ${path} does not match the list`);
}

// The file from a cache of the worker before this design, when that copy has the hash asked for.
async function adopt(names, path, hash) {
  for (const name of names) {
    const res = await (await caches.open(name)).match(new URL(path, SCOPE).href);
    if (!res || !res.ok) continue;
    const buf = await res.arrayBuffer();
    if (await sha256(buf) === hash) return buf;
  }
  return null;
}

// { path: hash } for exactly the SHELL list of this worker; throws on anything else.
function readList(text) {
  const list = JSON.parse(text);
  const files = list && list.files;
  if (!files || list.cache !== CACHE || Object.keys(files).length !== SHELL.length) throw new Error('sw: the list is not the one of this worker');
  for (const p of SHELL) if (typeof files[p] !== 'string' || !HEX.test(files[p])) throw new Error(`sw: the list has no hash for ${p}`);
  return files;
}

// The list of this worker: from the store, else from the network. Either way it must have the hash LIST_SHA.
async function fetchList(store, tries) {
  if (!HEX.test(LIST_SHA)) throw new Error('sw: no pinned list (LIST_SHA is empty)');
  const kept = await store.match(LIST_KEY);
  if (kept) {
    const buf = await kept.arrayBuffer();
    if (await sha256(buf) === LIST_SHA) return readList(new TextDecoder().decode(buf));
    await store.delete(LIST_KEY);
  }
  const got = await download('shell.json', LIST_SHA, tries);
  const files = readList(new TextDecoder().decode(got));
  // Without room an install fails here; a worker in use goes on with the checked list it has in hand.
  await store.put(LIST_KEY, stored(got, 'shell.json')).catch((err) => { if (tries > 1) throw err; });
  return files;
}

let listOnce = null;
function loadList(store) {
  if (!listOnce) listOnce = fetchList(store, 1).catch((err) => { listOnce = null; throw err; });
  return listOnce;
}

// `size` at a time. After a failure no new item is started; what is under way finishes, so that it is kept.
async function inPool(items, size, fn) {
  let next = 0;
  let failed = null;
  const run = async () => {
    while (next < items.length && !failed) {
      try { await fn(items[next++]); } catch (err) { failed = failed || err; }
    }
  };
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, run));
  if (failed) throw failed;
}

const urlsIn = async (store) => new Set((await store.keys()).map((r) => r.url));

// Fills the store with every file of this version that it does not hold yet. Rejects when one file cannot be had
// with the right hash: the worker then never installs, and the version before it stays in use, untouched.
function installShell() {
  return withLock({}, async () => {
    const store = await caches.open(FILES);
    const takeover = !(await store.match(GEN_KEY));
    const files = await fetchList(store, 2);
    const have = await urlsIn(store);
    const old = (await caches.keys()).filter((k) => /^vantage-point-v\d+$/.test(k));
    await inPool(SHELL.filter((p) => !have.has(keyUrl(p, files[p]))), 6, async (p) => {
      const got = (await adopt(old, p, files[p])) || (await download(p, files[p], 2));
      await store.put(keyUrl(p, files[p]), stored(got, p));
    });
    const now = await urlsIn(store);
    for (const p of SHELL) if (!now.has(keyUrl(p, files[p]))) throw new Error(`sw: ${p} is missing after the install`);
    // No worker of this design was ever active here (a first visit, or a phone on the worker before it): take over
    // at once, as that worker did. After that a new version waits until the page asks (message 'vp-activate').
    if (takeover) await self.skipWaiting();
  });
}

self.addEventListener('install', (e) => { e.waitUntil(installShell()); });

// Removes what this version does not use. Skipped while another version installs or waits: it sweeps when it takes over.
function sweep(store) {
  return withLock({ ifAvailable: true }, async (lock) => {
    if (!lock) return;
    const files = await loadList(store);
    const keep = new Set([LIST_KEY, GEN_KEY, ...SHELL.map((p) => keyUrl(p, files[p]))]);
    const drop = (await store.keys()).filter((r) => !keep.has(r.url));
    // A newer version that is installing or already waits has files here that this list does not name. Asked last,
    // right before the delete: without the Locks API nothing else keeps an install out.
    const reg = self.registration;
    if (reg && (reg.installing || reg.waiting)) return;
    await Promise.all(drop.map((r) => store.delete(r)));
  });
}

// The empty cache named CACHE only names the version for tests and tools; the app does not read it. Every cache of an older worker goes,
// first: a full phone has room again for the rest.
async function activateShell() {
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k !== CACHE && k !== META && k !== FILMS && k !== FILES).map((k) => caches.delete(k)));
  const store = await caches.open(FILES);
  await store.put(GEN_KEY, new Response('2')).catch(() => {});
  await caches.delete(CACHE).catch(() => {}); // full when the worker before this design had the same name
  await caches.open(CACHE).catch(() => {});
  await sweep(store).catch(() => {});
}

self.addEventListener('activate', (e) => {
  e.waitUntil(activateShell().then(moveKeptFilms).then(() => self.clients.claim()));
});

// The page asks for the waiting version when it shows the home screen. Only when at most one window of the app is
// on screen, so that no other visible window gets files of a version it did not start with. Film frames, hidden
// windows (a forgotten tab) and pages of other sites on this origin do not count.
self.addEventListener('message', (e) => {
  if (!e.data || e.data.type !== 'vp-activate') return;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const onScreen = list.filter((c) => (c.frameType || 'top-level') === 'top-level' && String(c.url).startsWith(SCOPE) && c.visibilityState === 'visible');
    if (onScreen.length <= 1) return self.skipWaiting();
    return null;
  }));
});

// One shell file, from the store and checked against the list every time. A file that is missing or damaged is
// fetched again and kept only when its hash is right; as a last resort the network answers and nothing is kept.
async function serve(request, path) {
  try {
    const store = await caches.open(FILES);
    const files = await loadList(store);
    const key = keyUrl(path, files[path]);
    const hit = await store.match(key);
    if (hit) {
      if (request.method === 'HEAD') return new Response(null, { status: 200, headers: { 'Content-Type': typeOf(path) } });
      const buf = await hit.arrayBuffer();
      if (await sha256(buf) === files[path]) return stored(buf, path);
      await store.delete(key);
    }
    const got = await download(path, files[path], 1);
    await store.put(key, stored(got, path)).catch(() => {}); // no room: the checked bytes still answer this request
    return request.method === 'HEAD' ? new Response(null, { status: 200, headers: { 'Content-Type': typeOf(path) } }) : stored(got, path);
  } catch (err) {
    return fetch(request);
  }
}

// Films kept offline under their old Supabase address move to their R2 address, so nothing is downloaded again.
function moveKeptFilms() {
  return caches.open(FILMS).then((c) => c.keys().then((reqs) => Promise.all(reqs.map((req) => {
    const to = movedFilmUrl(req.url);
    if (!to) return null;
    return c.match(req).then((res) => (res ? c.put(to, res) : null)).then(() => c.delete(req));
  })))).catch(() => {});
}

// Shell files: from the store. Films: from the films cache. Everything else: the network, and nothing is stored.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // A film: from the films cache when it is there, cut to the asked byte range
  // (a <video> always asks for ranges); else straight from the network.
  if (e.request.method === 'GET' && isFilmUrl(e.request.url)) {
    e.respondWith(caches.open(FILMS)
      .then((c) => c.match(e.request.url))
      .then((cached) => (cached ? rangeResponse(e.request, cached) : fetch(e.request)))
      .catch(() => fetch(e.request)));
    return;
  }
  if (url.origin !== location.origin) return;
  if (e.request.method !== 'GET' && e.request.method !== 'HEAD') return;
  const path = shellPath(url);
  if (path === null || !IN_SHELL.has(path)) return;
  e.respondWith(serve(e.request, path));
});

// Daily reminder (best effort): Chrome fires periodicsync roughly daily for
// installed apps. The page stores reminderMeta() in the META cache.
const pad = (n) => String(n).padStart(2, '0');
const localDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

self.addEventListener('periodicsync', (e) => {
  if (e.tag !== 'daily-practice') return;
  e.waitUntil((async () => {
    const res = await (await caches.open(META)).match('./__meta');
    if (!res) return;
    const meta = await res.json();
    const now = new Date();
    const today = localDay(now);
    if (!meta.remind || meta.lastDay === today) return;
    // Same rule as shouldFireReminder() in src/core/reminder.js.
    if (meta.hour != null) {
      const h = now.getHours() + now.getMinutes() / 60;
      const d = Math.abs(h - meta.hour);
      if (Math.min(d, 24 - d) > 3) return;
    }
    const yesterday = localDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
    const msg = meta.lastDay === yesterday && meta.atRisk ? meta.atRisk : meta.nudge;
    if (msg) await self.registration.showNotification(msg.title, { body: msg.body, icon: 'icons/icon-192.png', tag: 'daily-practice' });
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((wins) => (wins[0] ? wins[0].focus() : self.clients.openWindow('./'))));
});
