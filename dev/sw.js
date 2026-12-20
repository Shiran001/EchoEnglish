/* Echo English service worker: keeps the app usable offline and will show reminder notifications. */
const CACHE = 'echo-dev-v32-shop1';
const PFX = 'echo-dev-v'; /* only this copy's caches are cleaned up (the /dev/ copy uses 'echo-dev-v') */
const SHELL = ['./', './index.html', '../manifest.webmanifest', '../icons/icon-192.png', '../icons/icon-512.png', '../icons/apple-touch-icon.png', '../icons/badge-96.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PFX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Pages: network first, so updates arrive at once; cache when offline. Other files: cache first. */
self.addEventListener('fetch', e => {
  const req = e.request;
  const u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin) return;
  /* the /dev/ test copy has its own service worker; never mix its pages into this cache */
  if (u.pathname.startsWith(new URL('./dev/', self.registration.scope).pathname)) return;
  if (req.mode === 'navigate') {
    /* each page is cached under its own address (the privacy page must never replace the app) */
    const app = u.pathname === new URL('./', self.registration.scope).pathname || u.pathname.endsWith('/index.html');
    const key = app ? './index.html' : req;
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return r; })
      .catch(() => caches.match(key).then(hit => hit || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
/* Reminders (used once the reminder server is connected) */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'אקו מחכה לך! 🦜', {
    body: d.body || 'שיעור אחד קצר ושומרים על הרצף.',
    icon: '../icons/icon-192.png',
    badge: '../icons/badge-96.png',
    lang: 'he', dir: 'rtl',
    data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if (w.url.startsWith(self.registration.scope) && 'focus' in w) return w.focus();
    return self.clients.openWindow(url);
  }));
});
