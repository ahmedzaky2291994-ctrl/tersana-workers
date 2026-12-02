// sw-test.js - service worker للتثبيت فقط. مفيش كاش، عشان أي تعديل في الصفحة يظهر على طول.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){ /* network passthrough: no cached copy */ });
