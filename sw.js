const CACHE_NAME = "studyhub-shell-v29";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./sw.js",
  "./api/mentor.js",
  "./css/style.css",
  "./js/ai-mentor.js",
  "./js/app.js",
  "./js/auth.js",
  "./js/data.js",
  "./js/ecosystem.js",
  "./js/labs.js",
  "./js/offline-desmos.js",
  "./js/optional-integrations.js",
  "./js/planner.js",
  "./js/profile.js",
  "./js/quizzes.js",
  "./js/sim-chemistry.js",
  "./js/sim-math.js",
  "./js/sim-physics.js",
  "./js/simulations.js",
  "./js/subscriptions.js",
  "./js/supabase-config.js",
  "./js/theme.js",
  "./data/9/azerbaycan-dili/unit-1-mekteb-ve-ferd.json",
  "./data/9/riyaziyyat/b1-kok-rasional-ust.json",
  "./data/10/fizika/1-1-mexaniki-hereket.json",
  "./data/10/fizika/1-2-yol-ve-yerdeyisme.json",
  "./data/10/fizika/1-3-duzxetli-berabersuretli.json",
  "./data/10/fizika/1-4-deyisensuretli-tecil.json",
  "./data/10/riyaziyyat/1-1-funksiya-verilme-usullari.json",
  "./data/10/riyaziyyat/1-2-funksiyalarin-xasseleri.json",
  "./data/10/riyaziyyat/b1-funksiyalar.json",
  "./data/11/azerbaycan-dili/unit-1-dil-ve-unsiyyet.json",
  "./data/11/fizika/1-1-elektrik-yuku.json",
  "./data/11/fizika/1-2-elektrostatik-sahe.json",
  "./data/11/riyaziyyat/1-1-coxhadliler-esas-anlayislar.json",
  "./data/11/riyaziyyat/1-2-coxhadlinin-bolunmesi.json",
  "./data/11/riyaziyyat/b1-coxhadliler.json",
  "./data/11/kimya/ch1-spirtler-fenollar.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS.map((url) => `${url}?shell=${CACHE_NAME}`)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith("studyhub-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(event.request, { ignoreSearch: true });
    if (cachedResponse) return cachedResponse;
    try {
      const networkResponse = await fetch(event.request);
      if (networkResponse.ok && networkResponse.type === "basic") {
        await cache.put(event.request, networkResponse.clone());
      }
      return networkResponse;
    } catch (error) {
      if (event.request.mode === "navigate") {
        const offlinePage = await cache.match("./index.html");
        if (offlinePage) return offlinePage;
      }
      return new Response("Oflayn rejimdə bu resurs keşdə yoxdur.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
