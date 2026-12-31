/* kill switch only: clears saved copies, unregisters, reloads onto the single app */
function wipe(){return caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k).catch(function(){})}))}).catch(function(){})}
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(wipe())});
self.addEventListener('activate',function(e){
  e.waitUntil(wipe().then(function(){return self.clients.matchAll({type:'window',includeUncontrolled:true}).catch(function(){return []})}).then(function(cs){
    var target='https://mohamedfhelal7181.github.io/tashtybate2027/?k='+Date.now();
    var nav=Promise.all(cs.map(function(c){try{return c.navigate(target).catch(function(){})}catch(err){return null}}));
    return self.registration.unregister().catch(function(){}).then(function(){return nav});
  }).catch(function(){}));
});
