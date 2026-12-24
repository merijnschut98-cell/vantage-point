// The version line on the Settings screen: the number of the running code, then whether the app works offline.
// VERSION is the number of CACHE in sw.js; a bump changes both (tests/versionline.test.js).
export const VERSION = 809;

// Files without which the app cannot start offline. All are in the SHELL list of sw.js.
export const CORE = ['./', 'index.html', 'styles.css', 'src/ui/home.js', 'src/core/version.js'];

// Is the app stored? The worker answers from any cache (caches.match), so this looks the same way: after a failed
// update the older worker keeps working offline from its own cache. An empty cache adds nothing; match() creates none.
export async function shellReady(cachesApi) {
  const hits = await Promise.all(CORE.map((u) => cachesApi.match(u, { ignoreSearch: true, ignoreVary: true })));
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
    if (!sw) return { id: 'unsupported' }; // there in name only: some private windows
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
