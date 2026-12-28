importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDkDePdQxErBZhZZr9JPt6-m4_3Sxy-DKw",
  authDomain: "carritos-ganaderia.firebaseapp.com",
  databaseURL: "https://carritos-ganaderia-default-rtdb.firebaseio.com",
  projectId: "carritos-ganaderia",
  storageBucket: "carritos-ganaderia.firebasestorage.app",
  messagingSenderId: "619865104066",
  appId: "1:619865104066:web:a791fbccc27e6a13d5655b"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const data = payload.data || {};
  const sentido = data.sentido === "bajando" ? "bajando" : "subiendo";
  const title = payload.notification?.title || data.title || "Carritos Ganadería ↔ Turmero";
  const body = payload.notification?.body || data.body || "Hay pasajeros esperando en la parada.";

  self.registration.showNotification(title, {
    body,
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag: "carritos-" + sentido,
    renotify: true,
    requireInteraction: true,
    vibrate: [250, 120, 250, 120, 250],
    data: { url: "./", sentido }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "./";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
