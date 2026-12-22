const C='geschenke-1',F=['./','manifest.webmanifest','lilita.woff2','nunito-600.woff2','nunito-800.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('geschenke-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method=='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
