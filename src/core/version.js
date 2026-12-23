// The version line on the Settings screen: the number of the running code, then whether the app works offline.
// VERSION is the number of CACHE in sw.js; a bump changes both (tests/versionline.test.js).
export const VERSION = 777;

// Files without which the app cannot start offline. All are in the SHELL list of sw.js.
export const CORE = ['./', 'index.html', 'styles.css', 'src/ui/home.js', 'src/core/version.js'];

// Is the shell of this version stored? A failed install leaves an empty cache under the new name, so the name alone
// says nothing. Adapt this when sw.js keeps its files elsewhere. keys() comes first: open() would create the cache.
export async function shellReady(cachesApi) {
  const name = `vantage-point-v${VERSION}`;
  if (!(await cachesApi.keys()).includes(name)) return false;
  const cache = await cachesApi.open(name);
  const hits = await Promise.all(CORE.map((u) => cache.match(u, { ignoreSearch: true, ignoreVary: true })));
  return hits.every(Boolean);
}

// Only the name of an error may reach the screen, and only when it is letters.
export function errorName(err) {
  const name = err && err.name;
  return typeof name === 'string' && /^[A-Za-z]{1,40}$/.test(name) ? name : 'Error';
}

// { id, name? }: ready, notReady, installing, unsupported, storage (refused) or failed (registration).
export async function offlineState({ nav, cachesApi, swReg, swError }) {
  try {
    if (!('serviceWorker' in nav)) return { id: 'unsupported' };
    const sw = nav.serviceWorker; // throws SecurityError when the browser blocks site storage
    if (!cachesApi) return { id: 'storage', name: 'NotSupportedError' };
    const stored = await shellReady(cachesApi);
    if (stored && sw.controller) return { id: 'ready' };
    if (swError) return { id: 'failed', name: errorName({ name: swError }) };
    const reg = swReg || await sw.getRegistration();
    return { id: reg && (reg.installing || reg.waiting) ? 'installing' : 'notReady' };
  } catch (err) {
    return { id: 'storage', name: errorName(err) };
  }
}
