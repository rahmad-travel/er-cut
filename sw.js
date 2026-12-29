const CACHE="er-cut-v6";
const ASET=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE)
  .then(c=>Promise.allSettled(ASET.map(a=>c.add(a)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys()
  .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(fetch(e.request).then(res=>{
    if(res.ok){const c=res.clone();caches.open(CACHE).then(k=>k.put(e.request,c))}
    return res;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})
    .then(r=>r||caches.match("./index.html",{ignoreSearch:true}))));
});
