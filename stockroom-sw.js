// Stockroom moved to ../MallSoft/mallsort/. This worker replaces the old one only to let go: it deletes the old offline
// copy (the stockroom-* caches) and unregisters itself, and pages it controlled load from the network again.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('stockroom-')).map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then(cs => cs.forEach(c => c.navigate(c.url))));
});
