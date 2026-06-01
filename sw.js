const CACHE = 'puppy-chase-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/gif/happy-humming.gif',
  '/gif/bored.gif',
  '/gif/close-up.gif',
  '/gif/happy-run.gif',
  '/gif/happy.gif',
  '/gif/super-happy.gif',
  '/gif/gift-flower.gif',
  '/gif/cry.gif',
  '/gif/stop-tantrum.gif',
  '/gif/wait-ball.gif'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(() => {})));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      const fetched = fetch(e.request).then(res => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || fetched;
    })
  );
});
