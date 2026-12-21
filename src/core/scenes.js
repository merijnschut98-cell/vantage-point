// Lesson paintings (gouache, 960x640 WebP). sceneFor falls back lesson -> module -> mountain.
// Add a scene here and to SHELL in sw.js. 'eng.gridbasics.transition' follows.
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
});

export const FALLBACK_SCENE = 'brand/mountain.webp';

export function sceneFor(moduleId, lessonId, scenes = SCENES) {
  for (const key of [lessonId, moduleId]) {
    if (typeof key === 'string' && Object.hasOwn(scenes, key)) return scenes[key];
  }
  return FALLBACK_SCENE;
}
