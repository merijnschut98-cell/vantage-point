// Fixture: the worker as it was before 2026-12-22-sw-update, with a short list. Used by e2e/swupdate.mjs. Do not edit.
// App-shell cache. Bump CACHE when shipping changes so clients pick them up.
// The meta cache keeps its old name on purpose (it only holds reminder data).
// Classic (non-module) worker on purpose: switching an installed worker to a
// module does not upgrade reliably. Reminder texts are precomputed by the page.

const META = 'spraakwater-meta';
const CACHE = 'vantage-point-v1';
// Films (v14b): MP4s from the public Supabase bucket, put here by the page after
// a first full view (src/ui/film.js, cacheFilm). Never precached; kept across
// shell versions.
const FILMS = 'vantage-films';
importScripts('src/core/filmrange.js');
const SHELL = [
  './', 'index.html', 'styles.css', 'manifest.webmanifest', 'src/app.js', 'src/i18n.js',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' bypasses the HTTP cache so a new version never stores old files.
  const requests = SHELL.map((u) => new Request(u, { cache: 'reload' }));
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(requests)).then(() => self.skipWaiting()));
});

// Deletes every other cache, including the old spraakwater-v* shells.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== META && k !== FILMS).map((k) => caches.delete(k))))
    .then(moveKeptFilms)
    .then(() => self.clients.claim()));
});

// Films kept offline under their old Supabase address move to their R2 address, so nothing is downloaded again.
function moveKeptFilms() {
  return caches.open(FILMS).then((c) => c.keys().then((reqs) => Promise.all(reqs.map((req) => {
    const to = movedFilmUrl(req.url);
    if (!to) return null;
    return c.match(req).then((res) => (res ? c.put(to, res) : null)).then(() => c.delete(req));
  })))).catch(() => {});
}

// Same-origin: cache first, refresh in the background. Everything else: network.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // A film: from the films cache when it is there, cut to the asked byte range
  // (a <video> always asks for ranges); else straight from the network.
  if (e.request.method === 'GET' && isFilmUrl(e.request.url)) {
    e.respondWith(caches.open(FILMS)
      .then((c) => c.match(e.request.url))
      .then((cached) => (cached ? rangeResponse(e.request, cached) : fetch(e.request)))
      .catch(() => fetch(e.request)));
    return;
  }
  if (url.origin !== location.origin) return;
  // HEAD (does this figure page exist?): answer from the cache, so it works offline.
  if (e.request.method === 'HEAD') {
    e.respondWith(caches.match(e.request, { ignoreSearch: true, ignoreMethod: true })
      .then((cached) => (cached ? new Response(null, { status: cached.status, headers: cached.headers }) : fetch(e.request)))
      .catch(() => fetch(e.request)));
    return;
  }
  if (e.request.method !== 'GET') return;
  const refresh = fetch(e.request, { cache: 'no-cache' }).then(async (res) => {
    // Redirected responses can't be served for navigations; never cache them.
    // One entry per path: ?retry=N and ?theme=... variants share it (matching ignores the search).
    if (res.ok && !res.redirected) await (await caches.open(CACHE)).put(url.origin + url.pathname, res.clone());
    return res;
  });
  e.waitUntil(refresh.catch(() => {}));
  e.respondWith(caches.match(e.request, { ignoreSearch: true })
    .then((cached) => cached || refresh)
    .catch(() => refresh));
});

// Daily reminder (best effort): Chrome fires periodicsync roughly daily for
// installed apps. The page stores reminderMeta() in the META cache.
const pad = (n) => String(n).padStart(2, '0');
const localDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

self.addEventListener('periodicsync', (e) => {
  if (e.tag !== 'daily-practice') return;
  e.waitUntil((async () => {
    const res = await (await caches.open(META)).match('./__meta');
    if (!res) return;
    const meta = await res.json();
    const now = new Date();
    const today = localDay(now);
    if (!meta.remind || meta.lastDay === today) return;
    // Same rule as shouldFireReminder() in src/core/reminder.js.
    if (meta.hour != null) {
      const h = now.getHours() + now.getMinutes() / 60;
      const d = Math.abs(h - meta.hour);
      if (Math.min(d, 24 - d) > 3) return;
    }
    const yesterday = localDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
    const msg = meta.lastDay === yesterday && meta.atRisk ? meta.atRisk : meta.nudge;
    if (msg) await self.registration.showNotification(msg.title, { body: msg.body, icon: 'icons/icon-192.png', tag: 'daily-practice' });
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((wins) => (wins[0] ? wins[0].focus() : self.clients.openWindow('./'))));
});
