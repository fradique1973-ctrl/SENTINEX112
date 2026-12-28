const V="sentinex-app-v2",FILES=["/app/", "/assets/symbol.png", "/assets/sxmap.js", "/assets/sxmap.css", "/assets/fonts/fonts.css", "/assets/fonts/space-grotesk-500.woff2", "/assets/fonts/space-grotesk-600.woff2", "/assets/fonts/space-grotesk-700.woff2", "/assets/fonts/ibm-plex-sans-400.woff2", "/assets/fonts/ibm-plex-sans-500.woff2", "/assets/fonts/ibm-plex-sans-600.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(r,c));return x}).catch(()=>caches.match(r).then(m=>m||caches.match("/app/"))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(r,c));return x})))});
