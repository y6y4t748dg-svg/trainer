const C='trainer-1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// πρώτα δίκτυο για να έρχονται οι νέες εκδόσεις, αλλιώς το αποθηκευμένο
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
  const old=()=>caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(m=>m||(e.request.mode==='navigate'?caches.match('./'):undefined));
  const slow=new Promise(ok=>setTimeout(ok,3500)).then(old).then(m=>m||net);
  e.respondWith(Promise.race([net,slow]).catch(async()=>await old()||Response.error()))});
