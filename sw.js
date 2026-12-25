/* Khởi Nghiệp – From Zero! · offline support.
   The network always comes first, so a new release is never hidden by an old copy; the saved copy is used only when there is no connection.
   Only the game's own page and icons are handled: version.json and every other folder on this site are left alone. */
const CACHE = 'khoinghiep-shell-1';
const BASE = new URL('./', self.location).pathname;
const PAGE = BASE + 'index.html';
const EXTRA = ['manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'].map(p => BASE + p);

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.add(PAGE), ...EXTRA.map(u => c.add(u).catch(() => {}))])));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('khoinghiep-shell-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  const page = u.pathname === BASE || u.pathname === PAGE;
  if (!page && !EXTRA.includes(u.pathname)) return;
  const key = page ? PAGE : u.pathname;
  e.respondWith(fetch(r).then(res => {
    if (res.ok && !res.redirected) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {})); }
    return res;
  }).catch(() => caches.match(key, { cacheName: CACHE }).then(m => m || Response.error())));
});
