const C='quiz-v8',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(f=>c.add(new Request(f,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
if(u.pathname.endsWith('/admin.html'))return;
const upd=()=>caches.open(C).then(c=>fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))c.put(r,x.clone());return x}));
if(u.pathname.endsWith('.json')){e.respondWith(Promise.race([upd(),new Promise((_,j)=>setTimeout(j,4000))]).catch(()=>caches.match(r,{ignoreSearch:true})).then(x=>x||Response.error()));return}
const n=upd().catch(()=>null);e.waitUntil(n);
e.respondWith((async()=>{const c=await caches.open(C);let m=await c.match(r,{ignoreSearch:true});if(!m&&r.mode==='navigate')m=await c.match('index.html');
return m||(await n)||(r.mode==='navigate'?await c.match('index.html'):null)||Response.error()})())});
