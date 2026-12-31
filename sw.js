const C="scyther-app",F=["./","manifest.json","icon-512.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=="GET")return;
 const key=e.request.mode==="navigate"?"./":e.request;
 const net=fetch(e.request.url,{cache:"no-cache"}).then(async r=>{if(r.ok)await(await caches.open(C)).put(key,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(key).then(h=>h||net))});
