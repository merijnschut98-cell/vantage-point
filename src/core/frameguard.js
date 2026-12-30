import { isFramed, refuseFrame } from './framed.js';
// Imported first by src/app.js: throwing here stops every module after it from being evaluated.
if (isFramed()) { refuseFrame(); throw new Error('framed'); }
