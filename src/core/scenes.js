// Lesson paintings (gouache, 960x640 WebP). sceneFor falls back lesson -> module -> mountain.
// Add a scene here and to SHELL in sw.js. eng.quality controlplan and eightd follow.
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
});

export const FALLBACK_SCENE = 'brand/mountain.webp';

export function sceneFor(moduleId, lessonId, scenes = SCENES) {
  for (const key of [lessonId, moduleId]) {
    if (typeof key === 'string' && Object.hasOwn(scenes, key)) return scenes[key];
  }
  return FALLBACK_SCENE;
}
