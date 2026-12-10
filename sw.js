/* Keeps this recovery tool on the device so it opens without internet. It stores only the tool's own files, never a
   backup, a passphrase, a code or any journal text, and it sends nothing anywhere. Version 1.0.0. */
const V = "journal-recovery-1.0.0";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.png", "FORMAT.txt"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)).catch(() => caches.match("index.html")));
});
