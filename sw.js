const C='js-v5',F=['./','index.html','features.js','features.css','firebase-config.js','assets/jeevansetu-icon.png','assets/jeevansetu-logo.png','assets/footer-bg.jpg'];
const CDN=/cdnjs\.cloudflare\.com|www\.gstatic\.com\/firebasejs/;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(f=>c.add(f)))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||(u.origin!=location.origin&&!CDN.test(u.href)))return;
e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
