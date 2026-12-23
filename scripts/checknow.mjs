// Checks one "Wereld nu" pack that is not in the live index yet: node scripts/checknow.mjs <file>
// First the text (data only, no code), then the format. Whether it is true is for the two checkers
// (docs/superpowers/content/briefs/world-now-weekly.md).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { packSourceProblems, checkNowPack } from '../src/content/courses/validatenow.js';

const file = process.argv[2];
if (!file) { console.error('usage: node scripts/checknow.mjs <pack.js>'); process.exit(2); }
let problems = packSourceProblems(fs.readFileSync(file, 'utf8'));
if (!problems.length) problems = checkNowPack((await import(pathToFileURL(path.resolve(file)).href)).default, { today: new Date().toLocaleDateString('sv-SE') });
console.log(problems.length ? problems.join('\n') : 'the pack passes the format check');
process.exit(problems.length ? 1 : 0);
