// Fa que l'app es pugui instal·lar i que s'obri encara que la connexió vagi lenta.
// (Més endavant també rebrà les notificacions.)
const CAU = "app-v2";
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
