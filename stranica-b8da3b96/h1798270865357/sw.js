// сайт открывается из памяти телефона, если сети нет или она обрывается
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
const mine=async(q)=>{const pre="english:"+new URL("./",self.location).pathname+":";for(const k of await caches.keys())if(k.startsWith(pre)){const r=await(await caches.open(k)).match(q,{ignoreSearch:true});if(r)return r}};
self.addEventListener("fetch",e=>{const u=new URL(e.request.url),dir=new URL("./",self.location);if(e.request.method!="GET"||!u.href.startsWith(dir.href))return;
 if(e.request.mode=="navigate"){e.respondWith((async()=>{const saved=await mine(dir.href);const net=fetch(e.request).then(r=>{if(!r.ok&&saved)throw 0;return r});net.catch(()=>{});
  if(!saved)return net;try{return await Promise.race([net,new Promise((_,x)=>setTimeout(x,3500))])}catch(_){return saved}})());return}
 e.respondWith((async()=>await mine(e.request)||fetch(e.request))())});
