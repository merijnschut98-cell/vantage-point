// "Wereld nu": the live packs, one line each: { id: 'world.now.dYYYYMMDD', published, expires }.
// A pack is the file dYYYYMMDD.js beside this one. It is written in the weekly work session
// (docs/superpowers/content/briefs/world-now-weekly.md) and listed in SHELL in sw.js. At most 6 packs;
// a pack leaves this list and SHELL when all its items have expired, or when a seventh is added.
export default [];
