import { metaOf } from '../content/courses/index.js';

// Lesson paintings (gouache, 960x640 WebP). sceneFor falls back lesson -> module -> subject -> mountain.
// Add a scene here and to SHELL in sw.js. The last five of eng.reliability follow.
export const SCENES = Object.freeze({
  'eng.gridbasics.backbone': 'brand/scenes/eng.gridbasics.backbone.webp',
  'eng.gridbasics.balance': 'brand/scenes/eng.gridbasics.balance.webp',
  'eng.gridbasics.path': 'brand/scenes/eng.gridbasics.path.webp',
  'eng.gridbasics.levels': 'brand/scenes/eng.gridbasics.levels.webp',
  'eng.gridbasics.profile': 'brand/scenes/eng.gridbasics.profile.webp',
  'eng.gridbasics.voltage': 'brand/scenes/eng.gridbasics.voltage.webp',
  'eng.gridbasics.load': 'brand/scenes/eng.gridbasics.load.webp',
  'eng.gridbasics.basics': 'brand/scenes/eng.gridbasics.basics.webp',
  'eng.gridbasics.options': 'brand/scenes/eng.gridbasics.options.webp',
  'eng.gridbasics.scarcity': 'brand/scenes/eng.gridbasics.scarcity.webp',
  'eng.gridbasics.congestion': 'brand/scenes/eng.gridbasics.congestion.webp',
  'eng.gridbasics.regulation': 'brand/scenes/eng.gridbasics.regulation.webp',
  'eng.gridbasics.contract': 'brand/scenes/eng.gridbasics.contract.webp',
  'eng.gridbasics.law': 'brand/scenes/eng.gridbasics.law.webp',
  'eng.gridbasics.roles': 'brand/scenes/eng.gridbasics.roles.webp',
  'eng.flow.smed': 'brand/scenes/eng.flow.smed.webp',
  'eng.flow.changeover': 'brand/scenes/eng.flow.changeover.webp',
  'eng.flow.oeecase': 'brand/scenes/eng.flow.oeecase.webp',
  'eng.flow.teep': 'brand/scenes/eng.flow.teep.webp',
  'eng.flow.downtime': 'brand/scenes/eng.flow.downtime.webp',
  'eng.flow.oee': 'brand/scenes/eng.flow.oee.webp',
  'eng.flow.throughput': 'brand/scenes/eng.flow.throughput.webp',
  'eng.flow.toc': 'brand/scenes/eng.flow.toc.webp',
  'eng.flow.capacity': 'brand/scenes/eng.flow.capacity.webp',
  'eng.flow.bottleneck': 'brand/scenes/eng.flow.bottleneck.webp',
  'eng.flow.staffing': 'brand/scenes/eng.flow.staffing.webp',
  'eng.flow.precedence': 'brand/scenes/eng.flow.precedence.webp',
  'eng.flow.balance': 'brand/scenes/eng.flow.balance.webp',
  'eng.flow.takt': 'brand/scenes/eng.flow.takt.webp',
  'eng.gridbasics.transition': 'brand/scenes/eng.gridbasics.transition.webp',
  'eng.flow.batch': 'brand/scenes/eng.flow.batch.webp',
  'eng.flow.wheel': 'brand/scenes/eng.flow.wheel.webp',
  'eng.quality.tolerance': 'brand/scenes/eng.quality.tolerance.webp',
  'eng.quality.gauges': 'brand/scenes/eng.quality.gauges.webp',
  'eng.quality.gdt': 'brand/scenes/eng.quality.gdt.webp',
  'eng.quality.stackup': 'brand/scenes/eng.quality.stackup.webp',
  'eng.quality.variation': 'brand/scenes/eng.quality.variation.webp',
  'eng.quality.capability': 'brand/scenes/eng.quality.capability.webp',
  'eng.quality.capstudy': 'brand/scenes/eng.quality.capstudy.webp',
  'eng.quality.sigma': 'brand/scenes/eng.quality.sigma.webp',
  'eng.quality.datatools': 'brand/scenes/eng.quality.datatools.webp',
  'eng.quality.spc': 'brand/scenes/eng.quality.spc.webp',
  'eng.quality.chartchoice': 'brand/scenes/eng.quality.chartchoice.webp',
  'eng.quality.spcpractice': 'brand/scenes/eng.quality.spcpractice.webp',
  'eng.quality.nonconform': 'brand/scenes/eng.quality.nonconform.webp',
  'eng.quality.fmea': 'brand/scenes/eng.quality.fmea.webp',
  'eng.process.batch': 'brand/scenes/eng.process.batch.webp',
  'eng.process.pinch': 'brand/scenes/eng.process.pinch.webp',
  'eng.process.blending': 'brand/scenes/eng.process.blending.webp',
  'eng.process.energy': 'brand/scenes/eng.process.energy.webp',
  'eng.process.mass': 'brand/scenes/eng.process.mass.webp',
  'eng.process.variability': 'brand/scenes/eng.process.variability.webp',
  'eng.process.strategies': 'brand/scenes/eng.process.strategies.webp',
  'eng.process.loops': 'brand/scenes/eng.process.loops.webp',
  'eng.process.variables': 'brand/scenes/eng.process.variables.webp',
  'eng.process.continuous': 'brand/scenes/eng.process.continuous.webp',
  'eng.process.diagrams': 'brand/scenes/eng.process.diagrams.webp',
  'eng.process.types': 'brand/scenes/eng.process.types.webp',
  'eng.quality.eightd': 'brand/scenes/eng.quality.eightd.webp',
  'eng.quality.controlplan': 'brand/scenes/eng.quality.controlplan.webp',
  'eng.process.scheduling': 'brand/scenes/eng.process.scheduling.webp',
  'eng.process.scaleup': 'brand/scenes/eng.process.scaleup.webp',
  'eng.spc.charts': 'brand/scenes/eng.spc.charts.webp',
  'eng.spc.limits': 'brand/scenes/eng.spc.limits.webp',
  'eng.spc.uncertainty': 'brand/scenes/eng.spc.uncertainty.webp',
  'eng.spc.attribute': 'brand/scenes/eng.spc.attribute.webp',
  'eng.spc.msa': 'brand/scenes/eng.spc.msa.webp',
  'eng.spc.measerror': 'brand/scenes/eng.spc.measerror.webp',
  'eng.process.debottleneck': 'brand/scenes/eng.process.debottleneck.webp',
  'eng.process.buffers': 'brand/scenes/eng.process.buffers.webp',
  'eng.spc.tampering': 'brand/scenes/eng.spc.tampering.webp',
  'eng.spc.floor': 'brand/scenes/eng.spc.floor.webp',
  'eng.spc.capspec': 'brand/scenes/eng.spc.capspec.webp',
  'eng.spc.nonnormal': 'brand/scenes/eng.spc.nonnormal.webp',
  'eng.spc.ppk': 'brand/scenes/eng.spc.ppk.webp',
  'eng.spc.capread': 'brand/scenes/eng.spc.capread.webp',
  'eng.spc.shortrun': 'brand/scenes/eng.spc.shortrun.webp',
  'eng.spc.smallshift': 'brand/scenes/eng.spc.smallshift.webp',
  'eng.spc.patterns': 'brand/scenes/eng.spc.patterns.webp',
  'eng.spc.programme': 'brand/scenes/eng.spc.programme.webp',
  'eng.reliability.mechanisms': 'brand/scenes/eng.reliability.mechanisms.webp',
  'eng.reliability.weibull': 'brand/scenes/eng.reliability.weibull.webp',
  'eng.reliability.rca': 'brand/scenes/eng.reliability.rca.webp',
  'eng.reliability.lifedata': 'brand/scenes/eng.reliability.lifedata.webp',
  'eng.reliability.criticality': 'brand/scenes/eng.reliability.criticality.webp',
  'eng.reliability.fmeca': 'brand/scenes/eng.reliability.fmeca.webp',
  'eng.reliability.redundancy': 'brand/scenes/eng.reliability.redundancy.webp',
  'eng.reliability.riskbased': 'brand/scenes/eng.reliability.riskbased.webp',
  'eng.reliability.functions': 'brand/scenes/eng.reliability.functions.webp',
  'eng.reliability.rcm': 'brand/scenes/eng.reliability.rcm.webp',
  'eng.reliability.program': 'brand/scenes/eng.reliability.program.webp',
  'eng.reliability.assetmgmt': 'brand/scenes/eng.reliability.assetmgmt.webp',
  'eng.reliability.mtbf': 'brand/scenes/eng.reliability.mtbf.webp',
  'eng.reliability.availability': 'brand/scenes/eng.reliability.availability.webp',
  'eng.reliability.spares': 'brand/scenes/eng.reliability.spares.webp',
  'eng.reliability.lcc': 'brand/scenes/eng.reliability.lcc.webp',
});

export const FALLBACK_SCENE = 'brand/mountain.webp';

// The round pictures of the start screen (192 px crops, made from the paintings). A subject to come (World knowledge) adds one line here.
export const SUBJECT_PICTURES = Object.freeze({
  speak: 'brand/subjects/speak.webp',
  eng: 'brand/subjects/eng.webp',
  pm: 'brand/subjects/pm.webp',
  perf: 'brand/subjects/perf.webp',
});

// A subject's own painting, for its modules without one (before the mountain). Spreken: the village hall,
// Engineering: the takt line, Projecten: the bridge being built, Prestaties: the wheelhouse.
export const SUBJECT_SCENES = Object.freeze({
  speak: 'brand/scenes/speak.webp',
  eng: 'brand/scenes/eng.flow.takt.webp',
  pm: 'brand/scenes/pm.webp',
  perf: 'brand/scenes/perf.webp',
});

export function sceneFor(moduleId, lessonId, scenes = SCENES) {
  for (const key of [lessonId, moduleId]) {
    if (typeof key === 'string' && Object.hasOwn(scenes, key)) return scenes[key];
  }
  // A speaking drill has no module: the subject's own name asks for its painting.
  const meta = metaOf(moduleId);
  const subject = meta ? meta.subject : moduleId;
  return Object.hasOwn(SUBJECT_SCENES, subject) ? SUBJECT_SCENES[subject] : FALLBACK_SCENE;
}
