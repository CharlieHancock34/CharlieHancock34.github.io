const C='life-1',SHELL=['./','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('/ver.json'))return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)||u.pathname.endsWith('/data.bin')&&u.origin===location.origin){
  e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r.url);if(h)return h;const x=await fetch(r.url,u.origin===location.origin?{}:{mode:'cors',credentials:'omit'});if(x.ok){await c.put(r.url,x.clone());if(u.pathname.endsWith('/data.bin')){const old=(await c.keys()).filter(k=>/\/data\.bin/.test(k.url)&&k.url!==r.url).slice(0,-1);old.forEach(k=>c.delete(k))}}return x}));return}
 if(u.origin===location.origin){const key=r.mode==='navigate'?'./':r.url;e.respondWith(caches.open(C).then(async c=>{const h=await c.match(key),n=fetch(r).then(x=>{if(x.ok)c.put(key,x.clone());return x});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))}});
