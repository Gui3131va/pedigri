const C="pedigri-201daa9878";
const F=["./","index.html","manifest.json","icono-180.png","icono-192.png","icono-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.mode==="navigate"){ // con señal trae la versión nueva; sin señal usa la guardada
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put("index.html",cp));return r}).catch(()=>caches.match("index.html")));
  } else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
