const CACHE='bau-bau-v1';
const FILES=["./", "index.html", "manifest.webmanifest", "art/donut.png", "art/icon-192.png", "art/icon-512.png", "art/left-blink.png", "art/left-talk.png", "art/left-talkblink.png", "art/left.png", "art/right-blink.png", "art/right-talk.png", "art/right-talkblink.png", "art/right.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
