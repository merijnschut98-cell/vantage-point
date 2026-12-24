// Where the anatomy skill's kit lives, for the film and figure build files: ANATOMY_SKILL if set, else the newest
// synced plugin copy. The plugin folder's name changes per machine, so no path is written into a build file.
import fs from 'node:fs';
import path from 'node:path';

const SYNCED = '/root/.claude/plugins/synced';

export function anatomySkill({ env = process.env, root = SYNCED } = {}) {
  if (env.ANATOMY_SKILL) return env.ANATOMY_SKILL;
  const found = (fs.existsSync(root) ? fs.readdirSync(root) : [])
    .map((name) => path.join(root, name, 'anatomy', 'skills', 'anatomy'))
    .filter((dir) => fs.existsSync(dir))
    .map((dir) => ({ dir, at: fs.statSync(dir).mtimeMs }))
    .sort((a, b) => b.at - a.at);
  if (!found.length) throw new Error(`No anatomy skill under ${root}/*/anatomy/skills/anatomy: set ANATOMY_SKILL to its folder.`);
  return found[0].dir;
}
