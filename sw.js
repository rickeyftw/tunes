const C='tunes-v3',I='tunes-img',F=['./','index.html','icon.png','manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==I).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET')return;
 if(new URL(r.url).origin!==location.origin){
  if(r.destination==='image')e.respondWith(caches.open(I).then(c=>c.match(r).then(h=>h||fetch(r).then(x=>{c.put(r,x.clone()).catch(()=>{});return x}))));
  return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>{
  const n=fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>h||(r.mode==='navigate'?caches.match('index.html'):Response.error()));
  return h||n}))});
