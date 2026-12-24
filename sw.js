const CACHE_NAME = "fitpose-th-v10";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=10",
  "./app.js?v=10",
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
  "./images/superman_3d.jpg",
  "./images/dumbbell_row_3d.jpg",
  "./images/glute_bridge_3d.jpg",
  "./images/hip_thrust_3d.jpg"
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

// Network-first so updates always appear immediately online, with offline cache fallback
self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
