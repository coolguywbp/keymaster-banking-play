// Банк Ключника — service worker (версия 790f496c65)
const VERSION = "790f496c65";
const CACHE = "kb-play-" + VERSION;
const PRECACHE = ["index.html","manifest.webmanifest","assets/game.fbdb87ad72.js","assets/fonts.dc7aa024d2.css","assets/ambal-portrait.4d79a9a71c.jpg","assets/ambient-village.9df012c545.mp3","assets/anbal-voice.24dc8b313f.mp3","assets/bank-terem-bg.06cb2da443.jpg","assets/mg-assemble-counter.5dd60172b1.jpg","assets/mg-chase-rats.aca883e3a7.jpg","assets/mg-clear-logs.0a19c5bfda.jpg","assets/mg-forge-lock.0e43d4edf1.jpg","assets/mg-lay-floor.4057839fe4.jpg","assets/mg-rip-planks.a980bbdce6.jpg","assets/mg-stoke-stove.ae8a55fa6b.jpg","assets/mg-sweep-cobwebs.6070621a6a.jpg","assets/mg-wipe-mica.9e8a5d235b.jpg","assets/sfx-sprite.84b87acef4.mp3","apple-touch-icon.png","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("kb-play-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    event.respondWith(caches.open(CACHE).then((c) => c.match("index.html")).then((hit) => hit || fetch(req)));
    return;
  }
  event.respondWith(caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((hit) => hit || fetch(req)));
});
