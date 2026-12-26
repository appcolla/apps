// Fa que l'app es pugui instal·lar, que s'obri encara que la connexió vagi lenta i que rebi els avisos (Firebase).
const CAU = "app-v3";
const FITXERS = ["./", "index.html", "manifest.webmanifest", "icones/icona-192.png", "icones/icona-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CAU).then(c => c.addAll(FITXERS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CAU).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;            // l'app de Google no es toca
  // Sempre la versió més nova de GitHub (sense fer servir la memòria del navegador); la desada, només si no hi ha connexió
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const c = r.clone(); caches.open(CAU).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});

/* ---------- avisos (notificacions) ---------- */
// En tocar un avís: s'obre l'app a l'actuació o notícia de l'avís (si ja era oberta, es fa servir aquella finestra)
self.addEventListener("notificationclick", e => {
  const d = (e.notification && e.notification.data) || {};
  const link = d.link || (d.FCM_MSG && d.FCM_MSG.notification && d.FCM_MSG.notification.click_action) || (d.FCM_MSG && d.FCM_MSG.fcmOptions && d.FCM_MSG.fcmOptions.link) || "./";
  e.notification.close();
  e.stopImmediatePropagation();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(ws => {
    const w = ws.find(x => x.url.indexOf(self.registration.scope) === 0);
    if (w) return w.navigate(link).then(x => (x || w).focus()).catch(() => clients.openWindow(link));
    return clients.openWindow(link);
  }));
});
try {
  importScripts("../avisos-config.js");
  if (self.FIREBASE_CONFIG && FIREBASE_CONFIG.apiKey && !/ENGANXA/.test(FIREBASE_CONFIG.apiKey)) {
    importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
    firebase.initializeApp(FIREBASE_CONFIG);
    firebase.messaging();        // amb l'app tancada, Firebase mostra l'avís sol
  }
} catch (err) { /* sense avisos: l'app funciona igual */ }
