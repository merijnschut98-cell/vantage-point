// The model cards in the lessons (design 2026-12-23): a card with the picture of a model that a tap turns around.
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState, load } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { MODULES, loadModule, loadModels } from '../src/content/courses/index.js';
import { reelCards, firstCardOf, gated, isLastRead, onlyModels } from '../src/core/reel.js';
import { flatLesson } from '../src/core/micro.js';
import { filmIsMain } from '../src/core/course.js';
import { allModels, checkModelData, checkModuleModels } from '../src/content/courses/validatemodels.js';
import { drawing } from '../src/ui/modelshapes.js';

installFakeDom();
const { renderLesson } = await import('../src/ui/lesson.js');
const { trailModel } = await import('../src/ui/lessontrail.js');
const { FLIP_MS } = await import('../src/ui/flashcard.js');

const LIVE = ['speak.structure.first.behind', 'speak.structure.prep.steps', 'speak.structure.pick.four', 'speak.structure.pick.news', 'speak.structure.mt.build', 'speak.structure.mt.order', 'speak.structure.picture.term', 'speak.structure.picture.curse', 'speak.structure.floor.length', 'speak.structure.check.apply', 'speak.structure.tradeoff.advice', 'speak.structure.turn.start', 'speak.structure.star.steps', 'speak.structure.detail.cut', 'speak.structure.move.ask', 'speak.structure.shape.close', 'speak.structure.bridge.why', 'speak.structure.pitch.step', 'speak.structure.pitch.objection', 'speak.structure.cut.stays', 'speak.pressure.visible.inside', 'speak.pressure.visible.them', 'speak.pressure.start.stand', 'speak.pressure.blank.choose', 'speak.pressure.longday.fixed', 'speak.pressure.longday.close', 'speak.pressure.longday.repair', 'speak.pressure.choice.enough', 'speak.pressure.holding.praise', 'speak.pressure.hanger.word', 'speak.pressure.hanger.two', 'speak.pressure.impromptu.yours', 'speak.pressure.impromptu.wish', 'speak.pressure.abc.check', 'speak.pressure.floor.back', 'speak.pressure.loaded.dodge', 'speak.pressure.dontknow.split', 'speak.pressure.dontknow.trust', 'speak.pressure.claim.three', 'speak.pressure.both.nod', 'speak.pressure.both.weak', 'speak.pressure.concede.which', 'speak.pressure.yield.bend', 'speak.pressure.yield.truth', 'eng.itbasics.datamodel.star', 'eng.improve.pdca.cycle', 'pm.intake.stakeholders.map', 'eng.improve.fishbone.bones', 'eng.flow.oee.six', 'pm.intake.sipoc.whatis', 'pm.approach.route.phases', 'eng.safety.risk.strategy', 'eng.improve.vsm.symbols', 'pm.close.report.pyramid', 'eng.flow.changeover.smed', 'eng.maintenance.failure.bathtub', 'speak.words.tone.build', 'pm.run.status.melon', 'pm.approach.families.example', 'pm.approach.tailor.size', 'pm.land.training.twi', 'pm.land.training.check', 'pm.land.sdca.two', 'pm.land.change.models', 'pm.land.sustain.dip', 'pm.land.standardwork.wip', 'pm.land.skills.iluo', 'pm.land.change.adkar', 'pm.land.tiered.escalate', 'pm.land.benefits.owner', 'pm.land.audits.design', 'pm.land.yokoten.copy', 'pm.land.hansei.aar', 'pm.lead.power.sources', 'pm.lead.persuade.seven', 'pm.lead.influence.map', 'pm.lead.coalition.rings', 'pm.lead.feedback.sbi', 'pm.lead.candor.quadrants', 'pm.lead.difficult.three', 'pm.lead.triggers.three', 'pm.lead.listen.pies', 'pm.lead.kata.shape', 'pm.lead.kata.roles', 'pm.lead.situational.styles', 'pm.lead.situational.grow', 'pm.lead.stages.five', 'pm.lead.teams.pyramid', 'pm.lead.safety.zones', 'pm.measure.flowbasics.times', 'pm.measure.little.law', 'pm.measure.metrics.balancing', 'pm.measure.metrics.percentile', 'pm.analyse.funnel.funnel', 'pm.analyse.constraint.kingman', 'pm.analyse.valueadd.classes', 'pm.measure.walk.eight', 'pm.measure.map.lanes', 'pm.measure.plan.table', 'pm.analyse.pareto.vital', 'pm.analyse.traps.third', 'pm.analyse.evidence.scatter', 'pm.analyse.choose.matrix', 'world.how.burn.triangle', 'world.how.convert.chain', 'world.how.heatclaim.ladder', 'world.how.sky.front', 'world.how.forecast.codes', 'world.how.chaos.plume', 'world.how.climate.worlds', 'world.how.body.circuit', 'world.how.claims.ladder', 'world.how.claims.risk', 'world.how.web.route', 'world.how.gps.distances', 'world.how.chips.chain', 'world.how.ai.nextword', 'world.how.ai.questions', 'eng.improve.whys.chain', 'eng.improve.isisnot.distinction', 'eng.improve.breakdown.gap', 'eng.improve.system.rules', 'eng.flow.toc.steps', 'eng.flow.toc.subordinate', 'eng.flow.batch.eoq', 'eng.flow.wheel.wheel', 'eng.flow.wheel.matrix', 'eng.flow.precedence.diagram', 'eng.flow.takt.lead', 'eng.flow.balance.yamazumi', 'eng.improve.a3.sheet', 'eng.improve.8d.steps', 'eng.improve.kaizen.shape', 'eng.flow.teep.teep', 'eng.quality.sigma.rty', 'eng.quality.fmea.levers', 'eng.quality.controlplan.plan', 'pm.consult.trust.equation', 'pm.consult.pricing.forms', 'pm.consult.roles.block', 'pm.consult.roles.schein', 'pm.consult.humble.levels', 'pm.consult.scale.maister', 'pm.consult.scale.leverage', 'pm.stuck.diagnose.kinds', 'pm.stuck.facts.triangulate', 'pm.stuck.rootcause.iceberg', 'pm.stuck.cynefin.chaos', 'pm.stuck.blocker.levels', 'pm.stuck.turf.clash', 'pm.stuck.smallwins.principle', 'eng.quality.sigma.shift', 'eng.quality.chartchoice.tree', 'eng.quality.eightd.whys', 'eng.quality.tolerance.nominal', 'eng.quality.stackup.rss', 'eng.quality.datatools.histogram', 'eng.quality.spcpractice.precontrol', 'pm.negotiate.interests.position', 'pm.negotiate.batna.theirs', 'pm.negotiate.concede.pattern', 'pm.negotiate.package.value', 'pm.negotiate.package.meso', 'pm.negotiate.no.yesnoyes', 'pm.negotiate.assert.modes', 'pm.negotiate.prepare.sheet', 'pm.negotiate.anchor.anchor', 'pm.negotiate.senior.fvr', 'pm.negotiate.escalate.bridge', 'pm.outside.humility.trap', 'pm.outside.fail.premortem', 'pm.outside.estimates.reference', 'pm.outside.decide.doors', 'pm.outside.keep.three', 'pm.outside.time.drivers', 'pm.outside.learnfast.contribute', 'world.earth.globe.latitude', 'world.earth.projection.choose', 'world.earth.projection.time', 'world.earth.chokepoints.gulf', 'world.earth.chokepoints.price', 'world.earth.lens.use', 'world.earth.zones.seasons', 'world.earth.zones.belts', 'world.earth.greenhouse.more', 'world.earth.greenhouse.bath', 'world.earth.delta.soft', 'world.earth.delta.rise', 'world.earth.outlook.sort', 'world.earth.sources.reserve', 'world.earth.critical.where', 'world.earth.critical.why', 'world.earth.scarcity.close', 'world.earth.scarcity.water', 'world.earth.scarcity.food', 'world.earth.curse.risk', 'world.earth.curse.curse', 'world.earth.curse.manage', 'world.earth.population.define', 'world.earth.ageing.why', 'world.earth.migration.paradox', 'world.earth.migration.both', 'world.earth.migration.kinds', 'world.earth.demography.ratio', 'world.earth.demography.births', 'world.earth.demography.places', 'world.earth.demography.forecast', 'pm.plan.wbs.tree', 'pm.plan.scope.a4', 'pm.plan.products.external', 'pm.plan.control.rolling', 'pm.plan.network.backward', 'pm.plan.compress.two', 'pm.plan.estimate.range', 'pm.plan.techniques.bottomup', 'pm.plan.spread.confidence', 'pm.plan.chain.buffer', 'pm.plan.chain.fever', 'pm.plan.raci.letters', 'pm.plan.capacity.histogram', 'pm.plan.riskvalue.respons', 'eng.spc.measerror.width', 'eng.spc.attribute.errors', 'eng.spc.limits.short', 'eng.spc.ppk.stable', 'eng.spc.capspec.manager', 'eng.spc.patterns.split', 'eng.spc.patterns.ocap', 'eng.spc.msa.truth', 'eng.spc.uncertainty.guard', 'eng.spc.charts.freeze', 'eng.spc.smallshift.cusum', 'eng.spc.smallshift.price', 'eng.spc.nonnormal.why', 'pm.agile.whyagile.rounds', 'pm.agile.whyagile.lean', 'pm.agile.scrumbasics.sprint', 'pm.agile.scrumbasics.factory', 'pm.agile.events.planning', 'pm.agile.artefacts.increment', 'pm.agile.refine.mistakes', 'pm.agile.stories.criteria', 'pm.agile.points.velocity', 'pm.formats.session.room', 'pm.formats.workshop.agenda', 'pm.formats.decide.weight', 'pm.run.workstreams.split', 'pm.run.earned.read', 'pm.run.exception.eac', 'pm.run.steerco.nemawashi', 'pm.run.scope.goal', 'pm.run.issues.log', 'pm.run.tiers.feedback', 'pm.close.runchart.limits', 'pm.close.lessonbank.loops', 'pm.close.attribution.did', 'pm.close.stop.money', 'pm.close.formats.tension', 'pm.close.formats.close', 'pm.close.evaluation.limits', 'pm.devops.pipeline.wall', 'pm.devops.tests.debate', 'pm.devops.trunk.trunk', 'pm.devops.cdflow.window', 'pm.devops.fourkeys.together', 'pm.devops.metricsuse.jcurve', 'pm.devops.flags.kinds', 'pm.devops.strategies.pick', 'pm.devops.sla.priority', 'pm.devops.incident.change', 'pm.devops.leanops.andon', 'pm.itproject.mvp.term', 'pm.itproject.mvp.whole', 'pm.itproject.scopegov.reserve', 'pm.itproject.selection.matrix', 'pm.itproject.selection.demo', 'pm.itproject.tco.hours', 'pm.itproject.rollout.timing', 'pm.itproject.uat.keyusers', 'pm.itproject.fitgap.custom', 'pm.itproject.cutover.clock', 'pm.scaled.wsjf.scale', 'pm.scaled.stagegate.cost', 'pm.scaled.longlead.purchasing', 'pm.scaled.hybridgov.ownership', 'pm.scaled.descale.links', 'pm.scaled.budgets.rails12', 'eng.reliability.mechanisms.load', 'eng.reliability.rca.levels', 'eng.reliability.criticality.matrix', 'eng.reliability.redundancy.parallel', 'eng.reliability.assetmgmt.criteria', 'eng.reliability.mtbf.const', 'eng.reliability.lcc.replace', 'eng.reliability.fmeca.scoring', 'eng.reliability.riskbased.case', 'eng.reliability.functions.case', 'eng.reliability.rcm.start', 'eng.reliability.rcm.task', 'eng.reliability.program.cycle', 'eng.reliability.availability.lever', 'pm.portfolio.programme.dependencies', 'pm.portfolio.msp.benefits', 'pm.portfolio.dependencies.merge', 'pm.portfolio.tranches.review', 'pm.portfolio.prioritise.saynot', 'pm.portfolio.capacity.availability', 'pm.portfolio.costofdelay.cod', 'pm.portfolio.balance.zombies', 'pm.portfolio.gates.authority', 'pm.portfolio.boardroom.prewire', 'pm.portfolio.benefitsmap.phases', 'pm.portfolio.realism.iron', 'eng.cost.costprice.practice', 'eng.cost.abc.practice', 'eng.cost.shouldcost.learning', 'eng.cost.contribution.breakeven', 'eng.cost.pricing.gap', 'eng.cost.profitability.cts', 'eng.cost.makebuy.practice', 'eng.cost.capex.payback', 'eng.cost.capex.npv', 'eng.cost.waste.practice', 'eng.cost.vsc.box', 'eng.cost.savings.proof', 'eng.ot.levels.case', 'eng.ot.purdue.meaning', 'eng.ot.hierarchy.names', 'eng.ot.hierarchy.case', 'eng.ot.beyond.case', 'eng.ot.orderflow.backflush', 'eng.ot.historian.spike', 'eng.ot.opcua.companion', 'eng.ot.mqtt.case', 'eng.ot.uns.case', 'eng.ot.change.online', 'eng.ot.governance.models', 'eng.itbasics.saas.shared', 'eng.itbasics.backup.cost', 'eng.itbasics.backup.rule', 'eng.itbasics.tables.oneplace', 'eng.itbasics.sql.join', 'eng.itbasics.datamodel.fanout', 'eng.itbasics.clientserver.practice', 'eng.itbasics.integration.queue', 'eng.itbasics.releases.version', 'eng.itbasics.releases.otap', 'eng.industry40.dimensions.measure', 'eng.industry40.pipeline.latency', 'eng.industry40.pipeline.elt', 'eng.industry40.pipeline.store', 'eng.industry40.ownership.roles', 'eng.industry40.twin.kinds', 'eng.industry40.powerbi.star', 'eng.industry40.ml.overfit', 'eng.fluids.flow.laminar', 'eng.fluids.friction.rough', 'eng.fluids.sizing.power', 'eng.fluids.pumps.bep', 'eng.fluids.speed.laws', 'eng.fluids.cavitation.fixes', 'eng.fluids.pumpsystem.efficiency', 'eng.fluids.transfer.modes', 'eng.fluids.heat.flow', 'eng.cyber.cia.priority', 'eng.cyber.iec62443.depth', 'eng.cyber.iec62443.purchase', 'eng.cyber.zones.layout', 'eng.cyber.seclevels.levels', 'eng.cyber.reporting.progress', 'eng.cyber.ircycle.learn', 'eng.lines.errors.see', 'eng.lines.safety.pl', 'eng.lines.detection.escapes', 'eng.lines.plc.scan', 'eng.lines.autobasics.quality', 'eng.machining.toollife.taylor', 'eng.machining.toolcost.levers', 'eng.joining.wps.coordinator', 'eng.joining.choosejoint.galvanic', 'eng.process.types.continuous', 'eng.process.diagrams.streams', 'eng.process.strategies.cascade', 'eng.process.variability.squeeze', 'eng.process.mass.balance', 'eng.process.blending.purge', 'eng.process.pinch.sankey', 'eng.process.pinch.rules', 'eng.process.scaleup.cube', 'eng.process.debottleneck.profile', 'eng.gridbasics.basics.push', 'eng.gridbasics.load.simul', 'eng.gridbasics.contract.link', 'eng.gridbasics.voltage.rise', 'eng.gridbasics.profile.curve', 'eng.gridbasics.balance.frequency', 'eng.gridops.chain.wait', 'eng.gridops.cmbasics.cycle', 'eng.power.reactive.triangle', 'eng.power.baseline.baseline', 'eng.power.motorpolicy.lcc', 'eng.power.energy.profile', 'eng.power.energy.order', 'eng.power.motors.torque', 'eng.power.harmonics.source', 'eng.drawings.views.projection', 'eng.drawings.gdt.frame', 'eng.drawings.sis.layers', 'eng.drawings.pid_control.windup', 'eng.drawings.change.steps', 'eng.drawings.dims.fits', 'eng.drawings.sis.sif', 'eng.drawings.sis.ce', 'eng.drawings.tuning.bump', 'eng.mechanics.toughness.transition', 'eng.mechanics.snlife.miner', 'eng.mechanics.designation.usage', 'eng.moulding.validation.steps', 'eng.gridplanning.demand.group', 'eng.gridplanning.forecast.layers', 'eng.gridplanning.criteria.checks', 'eng.gridplanning.investment.noregret', 'eng.gridplanning.deferral.cost', 'eng.switchgear.safety.rules', 'eng.switchgear.interruption.dc', 'eng.switchgear.substation.tripcircuit', 'eng.transformers.losses.balance', 'eng.transformers.dga.duval', 'eng.transformers.ageing.paper', 'eng.transformers.wave.waves', 'perf.data.record.rows', 'perf.data.routine.back', 'perf.data.method.ways', 'perf.data.burden.drop', 'perf.data.error.spots', 'perf.data.goodenough.choices', 'perf.data.goodenough.five', 'perf.data.extract.ask', 'perf.data.extract.edges', 'perf.data.reconcile.piles', 'perf.data.summary.three', 'world.money.money.use', 'world.money.money.bank', 'world.money.money.power', 'world.money.measure.causes', 'world.money.measure.index', 'world.money.ecb.chain', 'world.money.tradeoffs.cause', 'world.money.loan.compound', 'world.money.loan.repay', 'world.money.budget.gap', 'world.money.bonds.bond', 'world.money.bonds.price', 'world.money.bonds.panic', 'world.money.bonds.rules', 'world.money.burden.growth', 'world.money.gdp.value', 'world.money.gdp.outside', 'world.money.cycle.recession', 'world.money.cycle.jobless', 'world.money.cycle.growth', 'world.money.wages.barber', 'world.money.broad.broad', 'world.money.broad.one', 'world.money.swap.compare', 'world.money.swap.near', 'world.money.tariffs.duty', 'world.money.tariffs.block', 'world.money.tariffs.hub', 'world.money.shocks.buffer', 'world.money.shocks.kraljic', 'world.money.geo.chokepoint', 'world.money.geo.depend', 'speak.talk.summary.wrong', 'speak.talk.feeling.two', 'speak.talk.worry.under', 'speak.talk.room.invite', 'speak.talk.open.make', 'speak.talk.hook.which', 'speak.talk.funnel.precise', 'speak.talk.upward.quiet', 'speak.talk.opener.detail', 'speak.talk.exit.stop', 'speak.talk.floor.curious', 'speak.talk.business.tactic', 'speak.talk.yesand.and', 'speak.talk.build.problem', 'speak.talk.cool.stop', 'speak.talk.steer.question', 'speak.voice.pace.words', 'speak.voice.pause.keypoint', 'speak.voice.chunk.vary', 'speak.voice.pitch.flat', 'speak.voice.stress.meaning', 'speak.voice.stress.how', 'speak.voice.endings.rise', 'speak.voice.melody.weight', 'speak.voice.breath.machine', 'speak.voice.breath.lowhigh', 'speak.voice.breathpoints.places', 'speak.voice.calm.exhale', 'speak.voice.volume.loud', 'speak.voice.finish.strong', 'speak.voice.presence.together', 'eng.safety.risk.ranking', 'eng.safety.bowtie.bowtie', 'eng.safety.bowtie.barrier', 'eng.safety.bowtie.numbers', 'eng.safety.change.routine', 'eng.safety.loto.sources', 'eng.safety.loto.steps', 'eng.safety.nen3140.roles', 'eng.safety.arcflash.zones', 'eng.safety.guarding.guards', 'eng.safety.guarding.twohand', 'eng.safety.machinerisk.steps', 'eng.safety.machinerisk.stoptime', 'eng.safety.safetyfunction.four', 'eng.safety.safetyfunction.cat3', 'eng.safety.incidents.nearmiss', 'eng.safety.investigate.timeline', 'eng.safety.investigate.reason', 'eng.safety.indicators.leading', 'eng.safety.culture.safety2', 'eng.safety.culture.gap', 'eng.safety.culture.ladder', 'eng.maintenance.failure.patterns', 'eng.maintenance.failure.weibull', 'eng.maintenance.strategies.choose', 'eng.maintenance.pmreview.outcomes', 'eng.maintenance.tpm.pillars', 'eng.maintenance.cilt.standard', 'eng.maintenance.cilt.visual', 'eng.maintenance.amsteps.steps', 'eng.maintenance.pillars.pillars', 'eng.maintenance.pillars.losses', 'eng.maintenance.metrics.defs', 'eng.maintenance.metrics.repair', 'eng.maintenance.cmms.flow', 'eng.maintenance.cmms.criticality', 'eng.maintenance.cmms.backlog', 'eng.maintenance.workmix.kinds', 'eng.maintenance.workmix.planned', 'eng.maintenance.shutdown.scope', 'eng.maintenance.shutdown.growth', 'eng.maintenance.kpiset.set', 'pm.intake.problemstatement.isisnot', 'pm.intake.value.payback', 'pm.intake.sensitivity.npv', 'pm.intake.ask.layers', 'pm.intake.firsttalk.shape', 'pm.intake.firsttalk.morepies', 'pm.intake.firsttalk.leave', 'pm.intake.problemstatement.strict', 'pm.intake.issuetree.tree', 'pm.intake.issuetree.request', 'pm.intake.stakeholders.roles', 'pm.intake.start.twotracks', 'pm.intake.contracting.wants', 'pm.intake.coalition.core', 'pm.intake.coalition.informal', 'pm.intake.done.goal', 'pm.intake.done.scope', 'pm.intake.done.accept', 'pm.intake.charter.layout', 'pm.intake.phasing.change', 'pm.intake.proposal.scq', 'pm.intake.no.pushback', 'pm.intake.sensitivity.sens', 'speak.words.core.meaning', 'speak.words.trim.shape', 'speak.words.trim.cut', 'speak.words.leaveout.keep', 'speak.words.nuance.name', 'speak.words.ask.question', 'speak.words.ask.refuse', 'speak.words.hold.repeat', 'speak.words.hold.choose', 'speak.words.rank.friend', 'speak.words.spot.kinds', 'speak.words.fair.once', 'speak.words.range.build', 'speak.words.differ.two', 'speak.words.feedback.rest', 'speak.words.askortell.choose', 'speak.words.badnews.silence', 'eng.moulding.clamp.fit', 'eng.moulding.electric.multi', 'eng.moulding.materials.regrind', 'eng.moulding.drying.damage', 'eng.moulding.diagnose.fillstudy', 'eng.moulding.defectdata.sensor', 'eng.moulding.scientific.viscosity', 'eng.moulding.scientific.pressure', 'eng.moulding.newmould.dfm', 'eng.joining.wps.range', 'eng.joining.wps.welder', 'eng.joining.inspection.inside', 'eng.joining.ndt.rt', 'eng.joining.weldrca.overweld', 'eng.joining.bolts.names', 'eng.joining.bolts.stress', 'eng.joining.tightening.why', 'eng.joining.arcon.factor', 'eng.machining.holequality.tol', 'eng.machining.toolbasics.material', 'eng.machining.quality.ra', 'eng.machining.metrology.res', 'eng.machining.fixtures.error', 'eng.moulding.scientific.gate', 'eng.joining.bonding.peel', 'eng.machining.fixtures.dof', 'world.power.hague.coalition', 'world.power.law.sign', 'world.power.law.layers', 'world.power.cabinet.accord', 'world.power.cabinet.fall', 'world.power.polder.polder', 'world.power.polder.route', 'world.power.union.circles', 'world.power.brussels.summit', 'world.power.brussels.route', 'world.power.rules.two', 'world.power.enlarge.majority', 'world.power.enlarge.join', 'world.power.regimes.trias', 'world.power.regimes.president', 'world.power.voting.threshold', 'world.power.voting.college', 'world.power.voting.price', 'world.power.backslide.slow', 'world.power.backslide.measure', 'world.power.polls.sample', 'world.power.polls.band', 'world.power.polls.landscape', 'world.power.un.organs', 'world.power.un.differ', 'world.power.council.nine', 'world.power.war.puzzle', 'world.power.war.dilemma', 'world.power.war.deter', 'world.power.war.end', 'world.power.lenses.construct', 'world.power.wartypes.kinds', 'world.power.wartypes.stop', 'world.power.warnews.counts', 'world.history.takeoff.bend', 'world.history.factory.pay', 'world.history.factory.wait', 'world.history.whyeurope.colony', 'world.history.whyeurope.catch', 'world.history.count.slide', 'world.history.count.head', 'world.history.count.added', 'world.history.count.pace', 'world.history.colony.empire', 'world.history.reckoning.date', 'world.history.legacy.sentence', 'world.history.legacy.doubt', 'world.history.twowars.neutral', 'world.history.twowars.asia', 'world.history.weimar.decree', 'world.history.weimar.choice', 'world.history.debates.clark', 'world.history.analogy.test', 'world.history.blocs.words', 'world.history.blocs.end', 'world.history.proxy.proxy', 'world.history.nineties.treaty', 'world.history.nineties.readers', 'world.history.whoended.four', 'eng.gridops.promise.queues', 'eng.gridops.data.asbuilt', 'eng.gridops.control.compensation', 'eng.gridops.learn.pareto', 'eng.gridops.cmbasics.redispatch', 'eng.gridops.cmstudy.shortage', 'eng.gridops.cmdesk.baseline', 'eng.gridops.cmvalue.bridge', 'eng.mechanics.forces.lift', 'eng.mechanics.bending.section', 'eng.mechanics.calccheck.singular', 'eng.mechanics.traceability.docs', 'eng.mechanics.fracture.fatigue', 'eng.mechanics.snlife.range', 'eng.mechanics.weldfatigue.weak', 'eng.mechanics.materials.galvanic', 'eng.mechanics.selection.function', 'eng.switchgear.interruption.arc', 'eng.switchgear.faultlevel.sources', 'eng.switchgear.substation.couplers', 'eng.switchgear.shortcircuit.factor', 'eng.switchgear.studies.blinding', 'eng.switchgear.customer.station', 'eng.transformers.station.vector', 'eng.transformers.ageing.inertia', 'eng.transformers.cables.families', 'eng.transformers.faults.locate', 'eng.transformers.diagnostics.online', 'eng.transformers.rating.drying', 'eng.transformers.health.index', 'eng.transformers.voltage.band', 'eng.transformers.voltage.tapfit', 'pm.approach.route.gates', 'pm.approach.tailor.minimum', 'pm.approach.clientroute.change', 'pm.approach.dmaic.size', 'pm.approach.choose.five', 'pm.approach.choose.hybrid', 'pm.approach.translate.theatre', 'pm.approach.board.buckets', 'pm.approach.toolchoice.grid', 'pm.approach.recordof.home', 'pm.approach.recordof.double', 'pm.approach.guest.items', 'pm.approach.guest.hours', 'pm.formats.catalogue.output', 'pm.formats.kickoff.result', 'pm.formats.system.cadence', 'pm.formats.governance.invite', 'pm.formats.governance.audit', 'pm.formats.workshop.roles', 'pm.formats.facilitation.contract', 'pm.formats.diverge.blocking', 'pm.formats.diverge.silent', 'pm.formats.legitimacy.loop', 'pm.formats.interviews.who', 'pm.formats.interviews.theme', 'pm.formats.kaizenevent.follow', 'perf.kpis.steer.leadlag', 'perf.kpis.steer.views', 'perf.kpis.choose.tests', 'perf.kpis.basket.guard', 'perf.kpis.basket.standard', 'perf.kpis.basket.test', 'perf.kpis.chain.words', 'perf.kpis.predict.two', 'perf.kpis.activity.slow', 'perf.kpis.drivers.read', 'perf.kpis.tree.kinds', 'perf.kpis.strategymap.arrow', 'perf.kpis.strategymap.gaps', 'perf.kpis.meaning.fourq', 'perf.kpis.meaning.late', 'perf.kpis.kpicard.break', 'perf.kpis.change.parallel', 'perf.kpis.change.restate', 'perf.kpis.dictionary.book', 'perf.kpis.dictionary.who', 'perf.kpis.dictionary.model', 'perf.goals.smart.what', 'perf.goals.smart.words', 'perf.goals.smart.stronger', 'perf.goals.targets.works', 'perf.goals.targets.baseline', 'perf.goals.targets.range', 'perf.goals.stretch.learning', 'perf.goals.stretch.fit', 'perf.goals.stretch.team', 'perf.goals.deming.system', 'perf.goals.deming.ways', 'perf.goals.linesight.example', 'perf.goals.translate.control', 'perf.goals.translate.means', 'perf.goals.hoshin.breakthrough', 'perf.goals.hoshin.means', 'perf.goals.hoshin.catchball', 'perf.goals.hoshin.matrix', 'perf.goals.ownership.clash', 'perf.goals.onepage.page', 'perf.goals.ogsmrun.lower', 'perf.goals.ogsmfit.which', 'perf.goals.ogsmtest.proof', 'perf.goals.okrbasics.outcome', 'perf.goals.okrwrite.score', 'perf.goals.okrstretch.kinds', 'perf.goals.okrstretch.kpi', 'perf.goals.okrpay.sandbag', 'perf.goals.wig.board', 'perf.goals.wigrun.scoreboard', 'perf.goals.wigrun.session', 'perf.goals.wigfit.fit', 'perf.goals.wigfit.count', 'perf.variation.normal.words', 'perf.variation.readchart.rules', 'perf.variation.signals.limits', 'perf.variation.signals.redweek', 'perf.variation.signals.redraw', 'perf.variation.culture.why', 'perf.variation.fair.same', 'perf.variation.regress.action', 'perf.variation.regress.checks', 'perf.variation.smallcounts.count', 'perf.variation.smallcounts.group', 'perf.variation.react.three', 'perf.variation.nextdata.wait', 'perf.variation.nextdata.rule', 'perf.variation.threshold.who', 'perf.variation.pressure.lookback', 'perf.dashboards.decide.uses', 'perf.dashboards.layers.down', 'perf.dashboards.owner.not', 'perf.dashboards.question.number', 'perf.dashboards.clean.eye', 'perf.dashboards.clean.labels', 'perf.dashboards.dense.spark', 'perf.dashboards.mislead.period', 'perf.dashboards.variance.show', 'perf.dashboards.variance.notonly', 'perf.dashboards.standard.brand', 'perf.dashboards.standard.phone', 'perf.dashboards.board.red', 'perf.dashboards.board.leaders', 'perf.dashboards.alive.three', 'perf.dashboards.alive.repair', 'perf.dashboards.story.cannot', 'perf.rhythm.meetings.wrong', 'perf.rhythm.cadence.often', 'perf.rhythm.cadence.chair', 'perf.rhythm.cadence.stops', 'perf.rhythm.followup.done', 'perf.rhythm.followup.choose', 'perf.rhythm.followup.hours', 'perf.rhythm.calendar.proposal', 'perf.rhythm.leadstart.first', 'perf.rhythm.leadstart.silent', 'perf.rhythm.leadstart.long', 'perf.rhythm.leadstart.close', 'perf.rhythm.triage.all', 'perf.rhythm.moreteams.same', 'perf.rhythm.decidemonth.speeds', 'perf.rhythm.decidemonth.example', 'perf.rhythm.monthly.chart', 'perf.rhythm.monthly.exceptions', 'perf.rhythm.monthly.signal', 'perf.rhythm.monthly.counter', 'perf.rhythm.adjust.ways', 'perf.rhythm.adjust.change', 'perf.rhythm.adjust.shift', 'perf.rhythm.quarter.again', 'perf.behaviour.attention.less', 'perf.behaviour.gaming.goodhart', 'perf.behaviour.gaming.forms', 'perf.behaviour.campbell.safety', 'perf.behaviour.campbell.use', 'perf.behaviour.redesign.beside', 'perf.behaviour.redesign.page', 'perf.behaviour.fine.daycare', 'perf.behaviour.bonusread.threshold', 'perf.behaviour.recognise.work', 'perf.behaviour.recognise.choose', 'perf.behaviour.payround.yours', 'perf.behaviour.hidden.reasons', 'perf.behaviour.askred.worry', 'perf.behaviour.hidden.fix', 'perf.behaviour.blame.middle', 'perf.conversation.purpose.split', 'perf.conversation.dialogue.agreement', 'perf.conversation.dialogue.cause', 'perf.conversation.stuck.boss', 'perf.conversation.person.handover', 'perf.conversation.task.work', 'perf.conversation.teamnumbers.past', 'perf.conversation.nohelp.reasons', 'perf.conversation.coach.look', 'perf.conversation.owner.arrange', 'perf.conversation.agree.no', 'perf.conversation.agree.if', 'perf.conversation.promise.older', 'perf.conversation.peers.back'];
const kinds = (cards, part) => cards.filter((c) => c.part === part).map((c) => c.kind).join(' ');
const card = (after) => ({ id: 'x.y.z.a', after });
const lessonOf = (part) => flatLesson({ id: 'x.y.z', said: 'Said.', parts: [{ id: 'a', title: 'A', ask: [], ...part }] });

test('a model card stands after its block, after the example or after the film, before the questions', () => {
  const teach = ['One.', 'Two.'];
  const example = { kind: 'worked', text: 'Ex.' };
  assert.equal(kinds(reelCards(lessonOf({ teach, model: card(0) })), 0), 'teach model teach quiz');
  assert.equal(kinds(reelCards(lessonOf({ teach, example, model: card(1) })), 0), 'teach teach model example quiz');
  assert.equal(kinds(reelCards(lessonOf({ teach, example, model: card('example') })), 0), 'teach teach example model quiz');
  assert.equal(kinds(reelCards(lessonOf({ teach, film: true, model: card(1) }), { filmMain: true }), 0), 'film model quiz');
  const long = Array.from({ length: 12 }, () => 'Ten words stand in this sentence to make it long.').join(' ');
  assert.equal(kinds(reelCards(lessonOf({ teach: [long], model: card(0) })), 0), 'teach teach model quiz', 'after the last piece of a split text');
});

test('a model card asks nothing, and the text card before it stays the last read card', () => {
  const cards = reelCards(lessonOf({ teach: ['One.', 'Two.'], model: card(1) }));
  assert.deepEqual(cards.map((c, i) => isLastRead(cards, i)), [false, true, false, false, false, false]);
  assert.equal(cards[2].kind, 'model');
  assert.equal(gated(cards[2]), false);
});

test('a card that cannot be shown leaves the lesson as it was without it', () => {
  const l = lessonOf({ teach: ['One.'], model: card(0) });
  assert.equal(onlyModels(l, () => true), l);
  assert.equal(kinds(reelCards(onlyModels(l, () => false)), 0), 'teach quiz');
  assert.ok(l.parts[0].model, 'the lesson itself is not touched');
});

test('the cards are each in one lesson, nl and en; every other lesson has the cards it had', async () => {
  for (const lang of ['nl', 'en']) {
    const found = [];
    for (const m of MODULES.filter((x) => !x.coming)) {
      for (const lesson of (await loadModule(m.subject, m.id, lang)).lessons) {
        const filmMain = filmIsMain(lesson);
        const cards = reelCards(lesson, { filmMain });
        const mine = cards.filter((c) => c.kind === 'model');
        found.push(...mine.map((c) => c.id));
        assert.deepEqual(cards.filter((c) => c.kind !== 'model'), reelCards(onlyModels(lesson, () => false), { filmMain }), lesson.id);
        // half way: whatever is done, he comes back at the first card of the next micro lesson, never on a model card
        const parts = lesson.parts || [];
        if (mine.length) for (let k = 0; k <= parts.length; k += 1) {
          const rec = { opened: 1, parts: Object.fromEntries(parts.slice(0, k).map((p) => [p.id, { ts: 1, ok: true }])), ...(k === parts.length ? { passed: 1 } : {}) };
          const state = { courses: { [m.subject]: { lessons: { [lesson.id]: rec } } } };
          const trail = trailModel(state, m, lesson, { filmMain });
          assert.equal(trail.start, k && k < parts.length ? firstCardOf(cards, k) : 0);
          assert.notEqual(cards[trail.start].kind, 'model');
          assert.equal(trail.stops.filter((s) => s.state === 'done').length, k, 'nothing finished becomes unfinished');
        }
      }
    }
    assert.deepEqual(found.sort(), [...LIVE].sort());
  }
});

test('every card file is in the shell, and draws only safe attributes', async () => {
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const f of ['src/ui/modelcard.js', 'src/ui/modelshapes.js', 'src/ui/modeldraw.js', 'src/ui/modelscenes.js', 'src/ui/modelcharts.js', 'src/ui/modellean.js', 'src/ui/modelworld.js', 'src/ui/modelproject.js', 'src/ui/modelquality.js', 'src/ui/modeltalk.js', 'src/ui/modelplan.js', 'src/ui/modelearth.js', 'src/ui/modelclimate.js', 'src/ui/modelresources.js', 'src/ui/modelpeople.js', 'src/ui/modelpower.js', 'src/ui/modelpower2.js', 'src/ui/modelspc.js', 'src/ui/modelagile.js', 'src/ui/modelrun.js', 'src/ui/modeldevops.js', 'src/ui/modelit.js', 'src/ui/modelrel.js', 'src/ui/modelportfolio.js', 'src/ui/modelcost.js', 'src/ui/modelot.js', 'src/ui/modelplant.js', 'src/ui/modelfluids.js', 'src/ui/modelsecure.js', 'src/ui/modelshop.js', 'src/ui/modelspeak.js', 'src/ui/modelprocess.js', 'src/ui/modelgrid.js', 'src/ui/modeldrawings.js', 'src/ui/modelstation.js', 'src/ui/modelupkeep.js', 'src/ui/modelguard.js', 'src/ui/modelwords.js', 'src/ui/modelintake.js', 'src/ui/modelhistory.js', 'src/ui/modelhistory2.js', 'src/content/courses/models/world.history.js', 'src/ui/modelsite.js', 'src/ui/modelbench.js', 'src/ui/modelroute.js', 'src/ui/modelmeet.js', 'src/ui/modelkpi.js', 'src/ui/modelgoals.js', 'src/ui/modelvariation.js', 'src/ui/modeldash.js', 'src/ui/modelrhythm.js', 'src/ui/modelbehaviour.js', 'src/ui/modelperftalk.js']) assert.ok(sw.includes(`'${f}'`), f);
  for (const [mod, cards] of Object.entries(await allModels(fs))) {
    assert.ok(sw.includes(`'src/content/courses/models/${mod}.js'`), mod);
    for (const [id, m] of Object.entries(cards)) for (const lang of ['nl', 'en']) {
      const walk = (n) => { assert.ok(/^(g|path|line|polygon|rect|circle|ellipse|text)$/.test(n.tag), n.tag); assert.ok(!Object.keys(n.attrs).some((k) => k === 'style' || k === 'href' || k.startsWith('on')), id); (n.kids || []).forEach(walk); };
      drawing(m, lang)[0].forEach(walk);
    }
  }
});

test('the lesson screen loads the card code only when a lesson has a card', () => {
  const src = fs.readFileSync(new URL('../src/ui/lesson.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /^import[^;]*modelcard\.js/m);
  assert.match(src, /import\('\.\/modelcard\.js'\)/);
});

// ---- the checker
const L = (nl, en = nl) => ({ nl, en });
const good = () => ({
  shape: 'loop', name: L('Kring', 'Ring'), by: L('Naar X', 'After X'), source: 'https://example.org/x', alt: L('Kring van drie.', 'Ring of three.'),
  draw: { steps: [L('een', 'one'), L('twee', 'two'), L('drie', 'three'), L('vier', 'four')] },
  parts: [[L('Een', 'One'), L('Eerst dit.', 'This first.')], [L('Twee', 'Two'), L('Dan dit.', 'Then this.')], [L('Drie', 'Three'), L('En dit.', 'And this.')]],
  work: L('Probeer het.', 'Try it.'),
});
const errsOf = (change) => { const m = good(); change(m); const errs = []; checkModelData(m, 'card', errs); return errs.join('\n'); };
const words = (n) => Array.from({ length: n }, () => 'woord').join(' ');

test('the checker: a broken card stops the push', () => {
  assert.equal(errsOf(() => {}), '');
  assert.match(errsOf((m) => { m.shape = 'spiral'; }), /shape must be one of/);
  assert.match(errsOf((m) => { m.name.en = ''; }), /both languages: name/);
  assert.match(errsOf((m) => { delete m.draw.steps[1].nl; }), /both languages: label/);
  assert.match(errsOf((m) => { delete m.parts[2][1].en; }), /both languages: part 2/);
  assert.match(errsOf((m) => { delete m.work; }), /both languages: work/);
  assert.match(errsOf((m) => { delete m.by; }), /no maker/);
  assert.equal(errsOf((m) => { delete m.by; delete m.source; m.own = true; }), '');
  assert.match(errsOf((m) => { delete m.source; }), /without a source/);
  assert.match(errsOf((m) => { m.parts.pop(); }), /2 parts/);
  assert.match(errsOf((m) => { m.parts[0][1] = L(words(19)); }), /19 words \(max 18\)/);
  assert.match(errsOf((m) => { m.work = L(words(36)); }), /36 words \(max 35\)/);
  assert.match(errsOf((m) => { m.alt = L(words(31)); }), /31 words \(max 30\)/);
  assert.match(errsOf((m) => { m.shape = 'curve'; m.draw = { x: L('x'), y: L('y'), line: [[0, 0], [100, 100]], zones: Array.from({ length: 9 }, (_, i) => ({ to: (i + 1) * 11, label: L(`s${i}`) })) }; }), /11 labels/);
  assert.match(errsOf((m) => { m.draw.steps.pop(); }), /steps: exactly 4/);
  assert.match(errsOf((m) => { delete m.draw; }), /does not fit/);
  assert.match(errsOf((m) => { m.draw.steps[1] = L('verantwoordelijkheidsgevoel'); }), /"verantwoordelijkheidsgevoel" does not fit in the drawing/);
  assert.match(errsOf((m) => { m.shape = 'curve'; m.draw = { x: L('x'), y: L('y'), line: [[0, 0], [100, 100]], zones: [{ to: 10, label: L('aanlooptijd') }, { to: 20, label: L('gewoon') }] }; }), /"aanlooptijd" stands over "gewoon"/);
  assert.match(errsOf((m) => { m.draw = { stepz: m.draw.steps }; }), /does not fit/);
  assert.match(errsOf((m) => { m.draw.link = { from: 0, label: L('band') }; }), /does not fit/);
  assert.match(errsOf((m) => { m.draw.title = L('kop', 'head'); }), /"kop" is not drawn/);
});

test('the checker: a card and its lesson belong together', () => {
  const file = (model, extra = {}) => ({ lessons: [{ id: 'm.n.a', teach: [], parts: [{ id: 'p', teach: ['Een, twee, drie, vier. One, two, three, four.'], ...(model ? { model } : {}), ...extra }] }] });
  const at = { id: 'm.n.a.p', after: 0 };
  const run = (nl, en = nl, models = { 'm.n.a.p': good() }) => checkModuleModels(en, nl, models, 'm.n').join('\n');
  assert.equal(run(file(at)), '');
  assert.match(run(file(at), file(null)), /differ between en and nl/);
  assert.match(run(file(at), file({ ...at, after: 'example' }, { example: { text: 'x' } })), /differ between en and nl/);
  assert.match(run(file({ ...at, id: 'm.n.b' })), /m\.n\.b is not in models\/m\.n\.js/);
  assert.match(run(file({ ...at, after: 1 })), /model\.after/);
  assert.match(run(file(null)), /no lesson shows it/);
  assert.match(run(file(at, { seeModel: ['m.n.zz'] })), /seeModel m\.n\.zz does not exist/);
  const two = file(at); two.lessons.push({ ...two.lessons[0], id: 'm.n.b' });
  assert.match(run(two), /2 micro lessons own it/);
  const other = good(); other.draw.steps[0] = L('vijf', 'five');
  assert.match(run(file(at), file(at), { 'm.n.a.p': other }), /"vijf" occurs neither/);
});

test('the cards in the app pass', async () => {
  const models = await allModels(fs);
  const known = new Set(Object.values(models).flatMap(Object.keys));
  for (const m of MODULES.filter((x) => models[x.id])) assert.deepEqual(checkModuleModels(await loadModule(m.subject, m.id, 'en'), await loadModule(m.subject, m.id, 'nl'), models[m.id], m.id, known), []);
});

// ---- what a drawing has to get right
const live = async (id) => (await allModels(fs))[id.split('.').slice(0, 2).join('.')][id];
const drawn = (m, lang = 'nl') => drawing(m, lang)[0];
const ofClass = (nodes, c, tag) => nodes.filter((n) => (n.attrs.class || '').split(' ').includes(c) && (!tag || n.tag === tag));
const texts = (nodes) => nodes.map((n) => n.text).filter(Boolean);

test('strip: the work is on the scale of the bar, twice: in its place and pushed together', async () => {
  const m = await live('pm.measure.flowbasics.times');
  const [bar] = ofClass(drawn(m), 'mc-cell', 'rect');
  const wide = ofClass(drawn(m), 'mc-head', 'rect').reduce((n, r) => n + r.attrs.width, 0);
  assert.equal(m.draw.pieces.length, 4);
  assert.ok(Math.abs(wide / 2 / bar.attrs.width - 8 / 160) < 0.001);
});

test('pipe: as many blocks as weeks', async () => {
  const m = await live('pm.measure.little.law');
  assert.equal(ofClass(drawn(m), 'mc-cell', 'rect').length, 4 + 2);
  for (const p of m.draw.pipes) assert.equal(parseInt(p.time.nl, 10), p.open / m.draw.rate);
});

test('curve: the points of the queue are on utilisation / (1 - utilisation)', async () => {
  for (const { x, y, tick, value } of (await live('pm.analyse.constraint.kingman')).draw.marks) {
    const u = parseInt(tick, 10);
    assert.equal(Math.round((u / (100 - u)) * 100) / 100, Number(value));
    assert.deepEqual([x, y], [(u - 50) * 2, value * 5]);
  }
});

test('tiles: the eight wastes in the order of the lesson, only the last one marked as added later', async () => {
  const m = await live('pm.measure.walk.eight');
  assert.equal(m.draw.tiles.length, 8);
  assert.deepEqual(m.draw.tiles.map((t) => !!t.later), [false, false, false, false, false, false, false, true]);
  for (const lang of ['nl', 'en']) {
    const text = (await loadModule('pm', 'pm.measure', lang)).lessons.find((l) => l.id === 'pm.measure.walk').parts.find((p) => p.id === 'eight').teach[1].toLowerCase();
    const at = m.draw.tiles.map((t) => text.indexOf(t.label[lang]));
    assert.ok(at.every((n, i) => n >= 0 && (!i || n > at[i - 1])), `${lang} ${at}`);
    assert.equal(texts(drawn(m, lang)).length, 9);
  }
  assert.equal(ofClass(drawn(m), 'mc-arc').length, 0, 'no arrows');
});

test('lanes: every crossing is marked where the lanes meet, and a step in the same lane is refused', async () => {
  const m = await live('pm.measure.map.lanes');
  const marks = ofClass(drawn(m), 'mc-warn');
  assert.equal(marks.length, m.draw.steps.length - 1 + 1, 'one per arrow, and one in the legend');
  const borders = ofClass(drawn(m), 'mc-lane').map((r) => r.attrs.y - 1.5);
  marks.slice(0, -1).forEach((c) => assert.ok(borders.includes(c.attrs.cy), String(c.attrs.cy)));
  const errs = [];
  checkModelData({ ...m, draw: { ...m.draw, steps: m.draw.steps.map((s) => ({ ...s, lane: 0 })) } }, 'card', errs);
  assert.match(errs.join(), /same lane/);
});

test('pareto: high to low, the line ends at 100 percent and starts on top of the first bar', async () => {
  const m = await live('pm.analyse.pareto.vital');
  const nodes = drawn(m);
  const bars = [...ofClass(nodes, 'mc-cell-on', 'rect'), ...ofClass(nodes, 'mc-cell', 'rect')];
  assert.equal(m.draw.bars.reduce((a, b) => a + b, 0), 200);
  assert.equal(ofClass(nodes, 'mc-cell-on', 'rect').length, m.draw.few);
  assert.equal(bars.length, 7);
  bars.forEach((b, i) => assert.ok(!i || b.attrs.height <= bars[i - 1].attrs.height));
  const dots = ofClass(nodes, 'mc-run-dot');
  assert.ok(Math.abs(dots[0].attrs.cy - bars[0].attrs.y) < 0.2);
  assert.deepEqual(texts(nodes).filter((t) => t.endsWith('%')), ['34%', '61%', '76%', '87%', '93%', '97%', '100%']);
});

test('fork: two arrows from the top, and the line between the two has no arrow', async () => {
  const nodes = drawn(await live('pm.analyse.traps.third'));
  assert.equal(nodes.filter((n) => n.tag === 'polygon').length, 2);
  assert.equal(ofClass(nodes, 'mc-dash').length, 1);
});

test('scatter: one cloud leans, the other has no direction, and drawing twice gives the same', async () => {
  const m = await live('pm.analyse.evidence.scatter');
  const r = ({ dots }) => {
    const mean = (k) => dots.reduce((n, d) => n + d[k], 0) / dots.length;
    const [a, b] = [mean(0), mean(1)];
    const s = (f) => dots.reduce((n, d) => n + f(d), 0);
    return s((d) => (d[0] - a) * (d[1] - b)) / Math.sqrt(s((d) => (d[0] - a) ** 2) * s((d) => (d[1] - b) ** 2));
  };
  assert.ok(r(m.draw.panels[0]) > 0.95);
  assert.ok(Math.abs(r(m.draw.panels[1])) < 0.1);
  assert.deepEqual(drawn(m), drawn(m));
});

test('sheet: the totals are score times weight, added up, and the two highest stand out', async () => {
  const m = await live('pm.analyse.choose.matrix');
  const shown = texts(drawn(m));
  for (const t of ['× 10 = 90', '× 5 = 15', '105', '95', '25']) assert.ok(shown.includes(t), t);
  assert.equal(ofClass(drawn(m), 'mc-cell-on', 'rect').length, 2);
  const plan = await live('pm.measure.plan.table');
  assert.equal(plan.draw.rows.length, 5);
});

test('data that would draw something false is refused with a clear message', async () => {
  const wrong = async (id, change, message) => {
    const m = await live(id);
    const errs = [];
    checkModelData({ ...m, draw: { ...m.draw, ...change(m.draw) } }, 'card', errs);
    assert.match(errs.join(), message, id);
  };
  await wrong('pm.analyse.pareto.vital', () => ({ bars: [54, 68, 30, 22, 12, 8, 6] }), /from high to low/);
  await wrong('pm.analyse.pareto.vital', () => ({ few: 7 }), /few/);
  await wrong('pm.measure.map.lanes', (d) => ({ steps: [...d.steps.slice(0, 4), { ...d.steps[4], lane: 4 }] }), /lane that is not there/);
  await wrong('pm.measure.walk.eight', (d) => ({ tiles: d.tiles.map((t) => ({ ...t, sign: 'boat' })) }), /no sign boat/);
  await wrong('pm.measure.little.law', (d) => ({ pipes: [{ ...d.pipes[0], open: 100 }, d.pipes[1]] }), /whole blocks/);
  await wrong('pm.measure.flowbasics.times', () => ({ pieces: [{ at: 159, size: 2 }] }), /leave the bar/);
  await wrong('pm.analyse.evidence.scatter', (d) => ({ panels: [{ ...d.panels[0], dots: [[8, 120]] }, d.panels[1]] }), /outside 0 to 100/);
  await wrong('pm.analyse.choose.matrix', (d) => ({ rows: [{ cells: d.rows[0].cells.slice(0, 2) }] }), /cells/);
});

// ---- pm.run and pm.close (modelrun.js)
test('mesh: every pair has one line, and the number of lines is n(n-1)/2', async () => {
  const m = await live('pm.run.workstreams.split');
  assert.deepEqual(m.draw.teams, [3, 6]);
  for (const lang of ['nl', 'en']) {
    const nodes = drawn(m, lang);
    const lines = ofClass(nodes, 'mc-arc', 'line');
    assert.equal(lines.length, 3 + 15);
    assert.equal(new Set(lines.map((l) => [l.attrs.x1, l.attrs.y1, l.attrs.x2, l.attrs.y2].join())).size, 18, 'no line twice');
    assert.equal(ofClass(nodes, 'mc-node-on', 'circle').length, 3 + 6);
    for (const n of m.draw.teams) assert.ok(texts(nodes).includes(`${(n * (n - 1)) / 2} ${m.draw.lines[lang]}`), lang);
  }
});

test('earned: planned, earned and spent are three lines from the data, and SPI and CPI follow from them', async () => {
  const m = await live('pm.run.earned.read');
  const { pv, ev, ac, now } = m.draw;
  const nodes = drawn(m);
  const [p, e, a] = ['mc-dash', 'mc-curve', 'mc-run'].map((c) => ofClass(nodes, c, 'path')[0]);
  const last = (n) => Number(n.attrs.d.split(/[ML]/).pop().split(' ')[1]);
  const y0 = Number(ofClass(nodes, 'mc-axis', 'line')[0].attrs.y1);
  assert.equal(a.attrs.d.split('L').length, now + 1);
  for (const [node, v] of [[e, ev.at(-1)], [a, ac.at(-1)]]) assert.ok(Math.abs((y0 - last(node)) / (y0 - last(p)) - v / pv.at(-1)) < 0.01);
  const shown = texts(nodes).join(' | ');
  assert.match(shown, /SPI = 60 \/ 100 = 0,6/);
  assert.match(shown, /CPI = 60 \/ 80 = 0,75/);
  // Each dot has the colour of its line.
  for (const [cls, node] of [['mc-head-on', p], ['mc-run-dot', a], ['mc-head', e]]) {
    const cy = Number(ofClass(nodes, cls, 'circle')[0].attrs.cy);
    assert.ok(node.attrs.d.includes(` ${cy}`), cls);
  }
  assert.equal(ev[now] / pv[now], 0.6);
  assert.equal(ev[now] / ac[now], 0.75);
});

test('road: the work so far stays inside the edges, the forecast crosses one', async () => {
  const m = await live('pm.run.exception.eac');
  const nodes = drawn(m);
  const [hi, lo] = ofClass(nodes, 'mc-stop', 'line').map((l) => l.attrs.y1);
  const ys = (n) => n.attrs.d.slice(1).split('L').map((q) => Number(q.split(' ')[1]));
  assert.ok(ys(ofClass(nodes, 'mc-curve', 'path')[0]).every((y) => y > hi && y < lo));
  assert.ok(ys(ofClass(nodes, 'mc-dash', 'path')[0]).at(-1) < hi);
});

test('runchart: the median of the weeks before, and after the change at least six in a row under it', async () => {
  const m = await live('pm.close.runchart.limits');
  const s = [...m.draw.before].sort((a, b) => a - b);
  const median = (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2;
  assert.ok(m.draw.after.length >= 6 && m.draw.after.every((v) => v < median));
  const nodes = drawn(m);
  assert.equal(ofClass(nodes, 'mc-head', 'circle').length + ofClass(nodes, 'mc-head-on', 'circle').length, m.draw.before.length + m.draw.after.length);
  assert.ok(texts(nodes).includes(`${m.draw.after.length} op rij`));
});

test('did: the effect is your fall minus the other fall, and the distance to where your line would have ended', async () => {
  const m = await live('pm.close.attribution.did');
  const [a, b] = m.draw.yours;
  const [c, d] = m.draw.other;
  const nodes = drawn(m);
  const shown = texts(nodes);
  for (const t of [`${a} − ${b} = ${a - b}`, `${c} − ${d} = ${c - d}`, `${a - b} − ${c - d} = ${a - b - (c - d)}`]) assert.ok(shown.some((x) => x.includes(t)), t);
  // Without the project your line runs parallel to the other one, and the effect is the gap that is left at the end.
  const slope = (cls) => { const l = ofClass(nodes, cls, 'line')[0].attrs; return l.y2 - l.y1; };
  assert.ok(Math.abs(slope('mc-lost') - slope('mc-dash')) < 0.2);
  assert.equal(a - (c - d) - b, a - b - (c - d));
  // A dot has the colour of its line: yours are mc-head, the other line's mc-head-on.
  const ends = (cls) => { const l = ofClass(nodes, cls, 'line')[0].attrs; return [l.y1, l.y2]; };
  assert.deepEqual(ofClass(nodes, 'mc-head', 'circle').map((o) => o.attrs.cy), ends('mc-curve'));
  assert.deepEqual(ofClass(nodes, 'mc-head-on', 'circle').map((o) => o.attrs.cy), ends('mc-dash'));
});

test('sunk: two equal choices, neither filled as if it were the right one', async () => {
  const nodes = drawn(await live('pm.close.stop.money'));
  assert.equal(ofClass(nodes, 'mc-ext-solid', 'rect').length, 2);
  assert.equal(ofClass(nodes, 'mc-cell-on', 'rect').length, 0);
});

test('nemawashi: one tree stands in the ground with a trench around it, the other hangs above its new hole', async () => {
  const m = await live('pm.run.steerco.nemawashi');
  const nodes = drawn(m);
  const [first, second] = ofClass(nodes, 'mc-go', 'ellipse');
  assert.ok(second.attrs.cy < first.attrs.cy, 'the second tree is lifted');
  assert.equal(ofClass(nodes, 'mc-head', 'circle').length, 2 * m.draw.members, 'each member alone, then all at the table');
});

test('nps: eleven boxes from 0 to 10 in the groups 0-6, 7-8 and 9-10, promoters minus detractors', async () => {
  const m = await live('pm.close.evaluation.limits');
  const nodes = drawn(m);
  const boxes = nodes.filter((n) => n.tag === 'rect' && /mc-(cell|cell-on|halt)$/.test(n.attrs.class));
  assert.deepEqual(['mc-halt', 'mc-cell', 'mc-cell-on'].map((c) => boxes.filter((b) => b.attrs.class === c).length), [7, 2, 2]);
  assert.deepEqual(m.draw.groups.map((g) => [g.from, g.to]), [[0, 6], [7, 8], [9, 10]]);
  assert.match(texts(nodes).join(' '), /% promotors − % critici/);
});

test('modelrun: data that would draw something false is refused', async () => {
  const wrong = async (id, change, message) => {
    const m = await live(id);
    const errs = [];
    checkModelData({ ...m, draw: { ...m.draw, ...change(m.draw) } }, 'card', errs);
    assert.match(errs.join(), message, id);
  };
  await wrong('pm.run.workstreams.split', () => ({ teams: [3, 9] }), /teams/);
  await wrong('pm.run.earned.read', (d) => ({ ev: d.ev.map((v) => v * 2) }), /behind and over/);
  await wrong('pm.run.earned.read', (d) => ({ ac: d.ac.slice(1) }), /one value/);
  await wrong('pm.run.exception.eac', () => ({ forecast: 5 }), /forecast/);
  await wrong('pm.run.exception.eac', () => ({ path: [0, 12] }), /inside/);
  await wrong('pm.run.steerco.nemawashi', () => ({ members: 1 }), /members/);
  await wrong('pm.run.scope.goal', () => ({ parcels: 0 }), /parcels/);
  await wrong('pm.run.issues.log', (d) => ({ sides: [d.sides[0]] }), /two sides/);
  await wrong('pm.run.tiers.feedback', (d) => ({ walls: d.walls.slice(1) }), /walls/);
  await wrong('pm.close.runchart.limits', (d) => ({ after: d.after.slice(0, 5) }), /six/);
  await wrong('pm.close.runchart.limits', () => ({ after: [9, 9, 9, 9, 9, 9] }), /six/);
  await wrong('pm.close.attribution.did', () => ({ other: [30, 10] }), /above/);
  await wrong('pm.close.attribution.did', () => ({ yours: [24, 23] }), /yours more/);
  await wrong('pm.close.stop.money', (d) => ({ ways: [d.ways[0]] }), /two ways/);
  await wrong('pm.close.formats.tension', (d) => ({ boxes: d.boxes.slice(1) }), /four/);
  await wrong('pm.close.evaluation.limits', (d) => ({ groups: [{ ...d.groups[0], to: 5 }, d.groups[1], d.groups[2]] }), /0-6/);
});

test('a model card has no perspective of its own: Chrome painted the back askew after the turn', () => {
  assert.match(fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8'), /\n\.fc\.mc \{[^}]*perspective: none;/);
});

// ---- perf.kpis (modelkpi.js)
test('modelkpi: every shape refuses data with a part missing or a part too few', async () => {
  const kpi = await import('../src/ui/modelkpi.js');
  const cards = Object.values((await import('../src/content/courses/models/perf.kpis.js')).default);
  const refused = (m, draw) => { const errs = []; checkModelData({ ...m, draw }, 'card', errs); return /does not fit shape/.test(errs.join()); };
  for (const name of Object.keys(kpi)) {
    const m = cards.find((c) => c.shape === name);
    assert.ok(m, `a card for ${name}`);
    for (const [k, v] of Object.entries(m.draw)) {
      const rest = { ...m.draw };
      delete rest[k];
      assert.ok(refused(m, rest), `${name} without ${k}`);
      if (Array.isArray(v)) {
        assert.ok(refused(m, { ...rest, [k]: v.slice(1) }), `${name}: ${k} one too few`);
        assert.ok(refused(m, { ...rest, [k]: [...v, v[0]] }), `${name}: ${k} one too many`);
      }
    }
  }
});

test('modelkpi: no other drawing file has a shape of the same name, which would quietly win', async () => {
  const names = Object.keys(await import('../src/ui/modelkpi.js'));
  const dir = new URL('../src/ui/', import.meta.url);
  for (const f of fs.readdirSync(dir).filter((n) => /^model\w+\.js$/.test(n) && n !== 'modelkpi.js')) {
    const src = fs.readFileSync(new URL(f, dir), 'utf8');
    for (const n of names) assert.doesNotMatch(src, new RegExp(`function ${n}\\(|\\b${n}: \\w+\\.`), `${n} in ${f}`);
  }
});

test('the drawing files stay small', () => {
  for (const f of ['modelshapes', 'modelscenes', 'modelcharts', 'modellean', 'modelworld', 'modelproject', 'modelquality', 'modeltalk', 'modelplan', 'modelspc', 'modelagile', 'modelrun', 'modeldevops', 'modelit', 'modelrel', 'modelportfolio', 'modelplant', 'modelcost', 'modelfluids', 'modelsecure', 'modelshop', 'modelspeak', 'modelstation', 'modelrecords', 'modelmoney', 'modeltrade', 'modelpower', 'modelpower2', 'modelupkeep', 'modelguard', 'modelwords', 'modelintake', 'modelhistory', 'modelhistory2', 'modelkpi', 'modeldash', 'modelperftalk']) assert.ok(fs.statSync(new URL(`../src/ui/${f}.js`, import.meta.url)).size <= 25 * 1024, f);
});

// ---- in the lesson
const stops = [];
afterEach(() => { while (stops.length) stops.pop()(); });
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const media = async (re, fn) => { const mm = window.matchMedia; window.matchMedia = (q) => ({ matches: re.test(q) }); try { return await fn(); } finally { window.matchMedia = mm; } };
const cur = (root) => [...root.querySelectorAll('.reel-card')].find((c) => c.getAttribute('aria-hidden') == null);
async function open({ state = defaultState(), lang = 'nl', extra = {} } = {}) {
  const mod = await loadModule('eng', 'eng.maintenance', lang);
  const app = { t: translator(lang), lang, state, navSeq: 1, today: () => '2026-12-24', go() {}, setSubject() {}, setState(s) { this.state = s; }, openModuleTerms: async () => mod, startSayIt() {}, ...extra };
  const root = document.createElement('div');
  stops.push(renderLesson(app, { subject: 'eng', moduleId: 'eng.maintenance', lessonId: 'eng.maintenance.failure' }, root));
  for (let i = 0; i < 50 && !root.querySelector('.trail-go'); i++) await tick(5);
  root.querySelector('.trail-go').click();
  return { app, root };
}
// The lesson has parts done: straight to a card by the arrow buttons.
const seen = () => { const s = defaultState(); s.courses.eng.lessons = { 'eng.maintenance.failure': { opened: 1, parts: { bathtub: { ts: 1, ok: true } } } }; return s; };
const toModel = (root) => { for (let i = 0; i < 9 && !cur(root).classList.contains('model-card'); i++) { const b = cur(root).querySelector('.reel-prev'); assert.ok(b); b.click(); } return cur(root); };

test('a tap turns the card and turns it back; the arrows, a double tap and nothing else do that', () => media(/reduce/, async () => {
  const { root } = await open({ state: seen() });
  const c = toModel(root);
  assert.ok(c.querySelector('.mc-front'));
  assert.equal(c.querySelector('.mc-svg').getAttribute('role'), 'img');
  assert.ok(c.querySelector('.mc-svg').getAttribute('aria-label').startsWith('Lijn in de vorm'));
  assert.equal(c.querySelector('.reel-next').hidden, false, 'never locked');
  assert.equal(c.querySelector('.mc-turn').getAttribute('aria-label'), 'Draai om: wat betekent het?');
  assert.equal(c.querySelector('.fc-title').textContent, 'Badkuipkromme: de tekening');
  c.click();
  assert.ok(c.querySelector('.mc-back'));
  assert.equal(c.querySelector('.mc-front'), null, 'the side that is not showing is not in the page');
  assert.ok(c.textContent.includes('Op je werk'));
  assert.equal(c.querySelector('.fc-title').textContent, 'Badkuipkromme: wat het betekent');
  assert.equal(c.querySelector('.mc-turn').getAttribute('aria-label'), 'Terug naar de tekening');
  c.click();
  assert.ok(c.querySelector('.mc-back'), 'a quick second tap does not turn it back');
  await tick(2 * FLIP_MS + 20);
  c.dispatch('click', { target: c.querySelector('.reel-prev') });
  assert.ok(c.querySelector('.mc-back'), 'an arrow does not turn');
  c.querySelector('.mc-turn').click();
  assert.ok(c.querySelector('.mc-front'));
}));

test('with motion the front goes out first, and a second tap during the turn does nothing', async () => {
  const { root } = await open({ state: seen() });
  const c = toModel(root);
  c.click();
  await tick(10);
  assert.ok(c.querySelector('.mc-front').classList.contains('fc-out'));
  c.click();
  await tick(FLIP_MS + 60);
  assert.ok(c.querySelector('.mc-back').classList.contains('fc-in'));
});

test('one hint at a time: tap first, the swipe after the first turn, and never again on this phone', () => media(/reduce|coarse/, async () => {
  const { root, app } = await open({ state: seen() });
  const c = toModel(root);
  const tip = c.querySelector('.mc-tip');
  assert.equal(tip.hidden, false);
  assert.equal(tip.textContent, 'Tik om te draaien');
  assert.equal(root.querySelector('.swipe-tip').hidden, true);
  c.click();
  assert.equal(app.state.ui.turnSeen, true);
  assert.equal(tip.hidden, true);
  assert.equal(root.querySelector('.swipe-tip').hidden, false);
  const again = await open({ state: { ...app.state, courses: seen().courses } });
  assert.equal(toModel(again.root).querySelector('.mc-tip').hidden, true);
}));

test('without the card file the lesson runs as before', async () => {
  const counts = [];
  for (const extra of [{}, { loadModels: async () => { throw new Error('offline'); } }, { loadModels: async () => ({ 'eng.maintenance.failure.bathtub': { shape: 'later' } }) }, { loadModels: async () => ({ 'eng.maintenance.failure.bathtub': { shape: 'curve', draw: { later: 1 } } }) }]) {
    const { root } = await open({ state: seen(), extra });
    counts.push([...root.querySelectorAll('.reel-card')].length);
    stops.pop()();
  }
  assert.equal(counts[1], counts[0] - 3, 'the three cards of this lesson');
  assert.equal(counts[2], counts[0] - 3, 'a drawing this version does not know');
  assert.equal(counts[3], counts[0] - 3, 'data this version cannot draw');
});

test('only the value true of the hint mark survives in storage', () => {
  const from = (turnSeen) => load({ getItem: () => JSON.stringify({ ...defaultState(), ui: { turnSeen } }), setItem() {} }).ui;
  assert.equal(from(true).turnSeen, true);
  assert.equal('turnSeen' in from('<b>'), false);
});

// World knowledge is about home and leisure as much as work, so its cards call the example an example.
test('the example on the back is headed "At work", and "Example" in World knowledge', async () => {
  const { modelCard } = await import('../src/ui/modelcard.js');
  const heading = async (subject, lang, moduleId) => {
    const [model] = Object.values(await loadModels(moduleId));
    const surface = document.createElement('div');
    surface.append(modelCard({ t: translator(lang), lang }, model, { surface, subject }));
    surface.querySelector('.mc-turn').click();
    for (let i = 0; i < 50 && !surface.querySelector('.mc-back'); i++) await tick(20);
    return surface.querySelector('.mc-work-title').textContent;
  };
  assert.equal(await heading('world', 'nl', 'world.how'), 'Voorbeeld');
  assert.equal(await heading('world', 'en', 'world.how'), 'Example');
  assert.equal(await heading('eng', 'nl', 'eng.maintenance'), 'Op je werk');
  assert.equal(await heading('speak', 'en', 'speak.words'), 'At work');
  assert.match(fs.readFileSync(new URL('../src/ui/lesson.js', import.meta.url), 'utf8'), /modelCard\(app, models\.cards\[c\.id\], \{ surface: el, subject,/, 'the lesson tells the card its subject');
});

test('loadModels gives the cards of a module', async () => {
  assert.ok(Object.keys(await loadModels('speak.words')).includes('speak.words.tone.build'));
});
