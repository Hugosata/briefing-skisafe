// Service worker minimal : rend l'appli installable, ne met rien en cache
// (les pisteurs ont toujours la dernière version et les données à jour).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
