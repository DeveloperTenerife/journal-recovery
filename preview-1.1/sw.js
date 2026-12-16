/* Keeps this recovery tool on the device so it opens without internet. It stores only the tool's own files, never a
   backup, a passphrase, a code or any journal text, and it sends nothing anywhere. Version 1.1.0, folder "preview-1.1".
   From 1.1 each copy (the tool at the site's root, an older version kept in its own folder, a preview) has its own cache
   and removes only its own older caches: installing one never removes another's offline copy (the browser keeps one set
   of caches for the whole site). */
const V = "journal-recovery-1.1.0-preview-1.1";
const MINE = new RegExp("^journal-recovery-\\d+\\.\\d+\\.\\d+" + "-preview-1.1".replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$");
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.png", "FORMAT.txt"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && MINE.test(k)).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)).catch(() => caches.open(V).then(c => c.match("index.html"))));
});
