const prefix='apreliy-society:'+self.registration.scope+':',key=prefix+'1.0';
const urls=['./','./index.html','./app.js','./manifest.json','./icon-192.png','./icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(urls))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);u.search='';if(e.request.method==='GET'&&urls.includes(u.href))e.respondWith(caches.open(key).then(c=>c.match(u.href)).then(hit=>hit||fetch(e.request)))})
