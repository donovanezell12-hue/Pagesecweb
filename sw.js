// PageSecretary — Service Worker
// Added 2026-08-19 (Phase 1). Replaces the old inline blob-URL service worker,
// which registered a fetch handler that called caches.match() but never put
// anything into the cache — so it always missed and fell through to network,
// meaning the app did NOT actually work offline despite the UI implying it did.
// This version pre-caches the app shell on install so the app can genuinely
// open and be used (existing data, existing UI) with no connection.

const CACHE_NAME = 'pagesecretary-shell-v14-netfirst';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './config.js',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
     .then(() => self.clients.matchAll({ type: 'window' }))
     .then((wins) => wins.forEach((w) => { try { w.navigate(w.url); } catch (e) {} }))
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = req.url;

  // Never intercept AI, Google, email or other API calls.
  if (url.includes('workers.dev') || url.includes('googleapis.com') || url.includes('googleusercontent.com') || url.includes('accounts.google.com') || url.includes('onrender.com') || url.includes('emailjs') || url.includes('api.anthropic.com') || new URL(url).pathname === '/ai') {
    return;
  }
  if (req.method !== 'GET' || !url.startsWith(self.location.origin)) return;

  // Network-first: always try the live file, keep a copy, fall back to cache offline.
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((c) => c || new Response('', { status: 503, statusText: 'Offline' })))
  );
});
