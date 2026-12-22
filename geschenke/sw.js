const C='geschenke-4',F=['./','manifest.webmanifest','outfit-500.woff2','outfit-600.woff2','outfit-700.woff2','outfit-800.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('geschenke-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method=='GET')e.respondWith(fetch(e.request.url,{cache:'no-cache'}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
