// اسم ذاكرة التخزين المؤقت (Cache)
const CACHE_NAME = 'my-app-cache-v1';

// قائمة بالملفات التي سيتم تخزينها مؤقتاً عند التثبيت
const urlsToCache = [
    '/',
    '/index.html',
    'https://cdn.tailwindcss.com',
    'https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap'
];

// حدث التثبيت (Install Event)
self.addEventListener('install', event => {
    // تخزين الملفات مؤقتاً عند تثبيت Service Worker
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => {
            console.log('Opened cache');
            return cache.addAll(urlsToCache);
        })
    );
});

// حدث الجلب (Fetch Event)
self.addEventListener('fetch', event => {
    // الرد بملف من ذاكرة التخزين المؤقت إذا كان متاحاً
    event.respondWith(
        caches.match(event.request)
        .then(response => {
            // إذا كان الملف موجوداً في الذاكرة المؤقتة، قم بإرجاعه
            if (response) {
                return response;
            }
            // إذا لم يكن موجوداً، قم بجلبه من الشبكة
            return fetch(event.request);
        })
    );
});
