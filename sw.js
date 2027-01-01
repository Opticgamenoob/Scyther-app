const C="scyther-v10",F=["./","config.js","manifest.json","scyther-192.png","scyther-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
 if(u.href.startsWith("https://www.gstatic.com/firebasejs/")){e.respondWith(caches.open(C).then(async c=>(await c.match(e.request))||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r})));return}
 if(u.origin!==location.origin)return;
 const key=e.request.mode==="navigate"?"./":e.request;
 const net=fetch(e.request.url,{cache:"no-cache"}).then(async r=>{if(r.ok)await(await caches.open(C)).put(key,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(key).then(h=>h||net))});
