const CACHE_NAME = "apnamarket-v7";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", event => event.waitUntil((async()=>{const c=await caches.open(CACHE_NAME);await c.addAll(CORE);await self.skipWaiting()})()));
self.addEventListener("activate", event => event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith("apnamarket-")&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener("fetch", event => {
 const r=event.request,u=new URL(r.url); if(r.method!=="GET"||u.origin!==self.location.origin)return;
 if(r.mode==="navigate"||u.pathname.endsWith("/index.html")||u.pathname.endsWith("/")){
  event.respondWith((async()=>{try{const fresh=await fetch(r,{cache:"no-store"});const c=await caches.open(CACHE_NAME);c.put("./index.html",fresh.clone());return fresh}catch(e){return (await caches.match(r))||(await caches.match("./index.html"))}})());return;
 }
 event.respondWith((async()=>{const cached=await caches.match(r);if(cached)return cached;try{const fresh=await fetch(r);const c=await caches.open(CACHE_NAME);c.put(r,fresh.clone());return fresh}catch(e){return cached||Response.error()}})());
});
