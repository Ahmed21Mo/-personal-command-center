// يلغي أي كاش قديم ويجبر المتصفح يسحب النسخة الجديدة فوراً
self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', () => {
    // مفيش كاش مؤقتاً عشان دايماً يفتح أحدث نسخة من index.html
});