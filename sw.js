/* Service worker : garde l'appli en cache pour qu'elle s'ouvre vite, même sans réseau.
   Les cours et exercices marchent hors ligne ; l'IA et la synchro ont besoin d'internet.
   Change VERSION à chaque mise en ligne pour forcer la mise à jour. */
const VERSION = 'vamos-v12';
const FILES = ['./', 'index.html', 'manifest.json', 'css/app.css', 'css/fonts.css', 'fonts/inter-latin-6327a8.woff2', 'fonts/sora-latin-46cba0.woff2', 'js/config.js', 'js/conjugator.js', 'js/services.js', 'js/live.js', 'js/worklet.js', 'js/exercises.js', 'js/app.js',
  'vendor/supabase.js', 'data/a1.js', 'data/a2.js', 'data/b1.js', 'data/b2c.js', 'data/vocab.js', 'data/textos.js', 'data/test.js', 'data/escenarios.js', 'data/examen.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // IA, Supabase : toujours en direct
  // Réseau d'abord (pour avoir les mises à jour), cache si hors ligne.
  // On ne garde en cache que les vraies réponses réussies de ce site (pas les pages d'erreur).
  // cache: 'no-cache' : on redemande toujours au serveur s'il y a du nouveau (sinon le navigateur peut garder une vieille version 10 min).
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok && r.type === 'basic') { const c = r.clone(); caches.open(VERSION).then(ca => ca.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
