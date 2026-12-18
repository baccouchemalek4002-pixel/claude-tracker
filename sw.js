self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));

self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});

// Réception des notifications Web Push natives en arrière-plan
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'Claude Tracker', body: 'Compte disponible !' };
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: 'https://cdn-icons-png.flaticon.com/512/12222/12222588.png',
      badge: 'https://cdn-icons-png.flaticon.com/512/12222/12222588.png',
      vibrate: [200, 100, 200]
    })
  );
});

// Ouverture de l'appli au clic sur la notification
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      if (list.length > 0) return list[0].focus();
      return clients.openWindow('./index.html');
    })
  );
});
