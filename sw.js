const revision='fb9e48fa08cb9e',assets=["index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"]
const root=self.registration.scope,prefix='juandr:'+root+':',cacheName=prefix+revision
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(file=>new Request(new URL(file,root),{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url)
 url.search='';url.hash=''
 if(url.href===root)url.pathname+='index.html'
 if(!assets.some(file=>new URL(file,root).href===url.href))return
 e.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(url.href))||fetch(e.request)))
})
