// Loads the stage and reports a failure to the render script instead of leaving it waiting.
window.addEventListener('error', (e) => { window.__error = String(e.message || e); });
window.addEventListener('unhandledrejection', (e) => { window.__error = String((e.reason && (e.reason.stack || e.reason.message)) || e.reason); });
import('./main.mjs').catch((e) => { window.__error = String(e && (e.stack || e.message) || e); });
