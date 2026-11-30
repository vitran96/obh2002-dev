// Service worker of the web-static build: cache-first for the game's own files (relative scope, works under /repo-name/).
// mx2lqz4y and ["./","LICENSE","THIRD-PARTY-LICENSES.txt","assets.json","index.html","obh-assets-0.data","obh-assets-0.js","obh.js","obh.wasm"] are filled in by scripts/web-package.mjs; a new build gets a new cache and drops the old one.
const CACHE = 'obh-__VERSION__';
const FILES = __FILES__;
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('obh-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
