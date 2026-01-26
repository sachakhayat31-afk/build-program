const CACHE_NAME = 'build-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/app.html',
    '/config.js',
    '/css/style.css',
    '/js/auth.js',
    '/js/app.js',
    '/manifest.json',
    '/icons/icon-192.png',
    '/icons/icon-512.png'
];

// Install
self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                return cache.addAll(ASSETS);
            })
            .then(function() {
                return self.skipWaiting();
            })
    );
});

// Activate
self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys()
            .then(function(cacheNames) {
                return Promise.all(
                    cacheNames
                        .filter(function(name) {
                            return name !== CACHE_NAME;
                        })
                        .map(function(name) {
                            return caches.delete(name);
                        })
                );
            })
            .then(function() {
                return self.clients.claim();
            })
    );
});

// Fetch - Network first, fallback to cache
self.addEventListener('fetch', function(event) {
    // Skip YouTube requests
    if (event.request.url.includes('youtube.com') || event.request.url.includes('googlevideo.com')) {
        return;
    }

    event.respondWith(
        fetch(event.request)
            .then(function(response) {
                // Clone and cache successful responses
                if (response.status === 200) {
                    const responseClone = response.clone();
                    caches.open(CACHE_NAME)
                        .then(function(cache) {
                            cache.put(event.request, responseClone);
                        });
                }
                return response;
            })
            .catch(function() {
                // Fallback to cache
                return caches.match(event.request);
            })
    );
});
