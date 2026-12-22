const CACHE = "pleubian-3d-v3";
const FILES = ["fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-500-normal.woff2", "fonts/inter-latin-600-normal.woff2", "fonts/libre-caslon-text-latin-400-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon.png", "icons/icon-192.png", "icons/icon-512.png", "img/app_chambre.jpg", "img/app_cuisine.jpg", "img/app_sde.jpg", "img/app_sejour.jpg", "img/banquettes.jpg", "img/bar.jpg", "img/billard.jpg", "img/ch_mansarde.jpg", "img/ch_mezzanine.jpg", "img/ch_rose.jpg", "img/ch_rouge.jpg", "img/ch_turquoise.jpg", "img/cheminee.jpg", "img/comptoir.jpg", "img/couloir1.jpg", "img/couloir2.jpg", "img/cour.jpg", "img/cuisine.jpg", "img/entree.jpg", "img/passe.jpg", "img/plafond.jpg", "img/plonge.jpg", "img/priv_chambre.jpg", "img/priv_combles.jpg", "img/priv_cuisine.jpg", "img/priv_sdb.jpg", "img/reserve.jpg", "img/salle_claire.jpg", "img/salle_fauteuils.jpg", "img/salle_piano.jpg", "img/sde.jpg", "img/sde2.jpg", "img/snack.jpg", "img/snack_granit.jpg", "img/t/app_chambre.jpg", "img/t/app_cuisine.jpg", "img/t/app_sde.jpg", "img/t/app_sejour.jpg", "img/t/banquettes.jpg", "img/t/bar.jpg", "img/t/billard.jpg", "img/t/ch_mansarde.jpg", "img/t/ch_mezzanine.jpg", "img/t/ch_rose.jpg", "img/t/ch_rouge.jpg", "img/t/ch_turquoise.jpg", "img/t/cheminee.jpg", "img/t/comptoir.jpg", "img/t/couloir1.jpg", "img/t/couloir2.jpg", "img/t/cour.jpg", "img/t/cuisine.jpg", "img/t/entree.jpg", "img/t/passe.jpg", "img/t/plafond.jpg", "img/t/plonge.jpg", "img/t/priv_chambre.jpg", "img/t/priv_combles.jpg", "img/t/priv_cuisine.jpg", "img/t/priv_sdb.jpg", "img/t/reserve.jpg", "img/t/salle_claire.jpg", "img/t/salle_fauteuils.jpg", "img/t/salle_piano.jpg", "img/t/sde.jpg", "img/t/sde2.jpg", "img/t/snack.jpg", "img/t/snack_granit.jpg", "index.html", "js/OrbitControls.js", "js/i18n.js", "js/three.min.js", "manifest.webmanifest"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.mode === "navigate" || url.pathname.endsWith(".html")) {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
