// Service Worker מינימלי: מאפשר התקנה כאפליקציה והצגת התראות.
// אין שמירת דפים במטמון.

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

// נדרש כדי שהדפדפן יציע התקנה כאפליקציה. מעביר כל בקשה לרשת כרגיל.
self.addEventListener('fetch', function (event) {
  // בלי טיפול מיוחד
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (const c of list) {
        if ('focus' in c) {
          c.postMessage({ type: 'notification-click' });
          return c.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow('./?flash=1');
    })
  );
});