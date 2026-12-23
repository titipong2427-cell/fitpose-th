const CACHE_NAME = "fitpose-th-v4";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./images/squat_3d.jpg",
  "./images/lat_pulldown_3d.jpg",
  "./images/chest_press_3d.jpg",
  "./images/leg_press_3d.jpg",
  "./images/shoulder_press_3d.jpg",
  "./images/jumping_jacks_3d.jpg",
  "./images/cable_crunch_3d.jpg",
  "./images/bicep_curl_3d.jpg",
  "./images/plank_3d.jpg",
  "./images/dumbbell_row_3d.jpg",
  "./images/glute_bridge_3d.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
