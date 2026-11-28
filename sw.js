var C="blood-v3",F=["./","index.html","icon-192.png"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(C).then(function(c){
    return Promise.all(F.map(function(u){return fetch(u,{cache:"no-store"}).then(function(r){return c.put(u,r)}).catch(function(){})}))
  }).then(function(){return self.skipWaiting()}))
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))
});
// Open instantly from cache, refresh the cache from the network in the background.
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  var net=fetch(r,{cache:"no-store"}).then(function(res){
    if(res&&res.status===200){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}
    return res
  });
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(hit){
    if(hit){net.catch(function(){});return hit}
    return net.catch(function(){return caches.match("index.html")})
  }));
  e.waitUntil(net.catch(function(){}));
});
