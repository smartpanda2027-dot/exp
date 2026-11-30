// غيّر رقم النسخة عند كل تحديث لملفات الموقع حتى تتحمّل الجديدة
const VER = 'expiry-v2';
const FILES = ['./', './index.html', './config.js', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== location.origin) return; // بيانات Supabase والمكتبات لا تُخزَّن هنا
  // الشبكة أولاً (بدون كاش المتصفح) حتى تكون الصفحات دائماً حديثة، والكاش فقط عند انقطاع الإنترنت
  e.respondWith(fetch(e.request, {cache: 'no-store'}).then(r => {
    const cp = r.clone(); caches.open(VER).then(c => c.put(e.request, cp)); return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
