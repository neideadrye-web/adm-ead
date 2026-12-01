const CACHE = 'adm-florence-shell-v3';
const ROOT = new URL('./', self.location.href).href;
const ASSETS = ['index.html','manifest.json','icon-192.png','icon-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('adm-florence-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{ const r=e.request; if(r.method!=='GET'||!r.url.startsWith(ROOT))return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(ASSETS[0],res.clone());}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match(ASSETS[0]))));return;}
 if(ASSETS.includes(r.url)) e.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match(r)))); });
