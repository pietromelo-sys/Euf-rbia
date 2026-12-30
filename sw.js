const C='ficha-v1';
const FORA=['cdn.tailwindcss.com','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* rede primeiro: atualizações do GitHub chegam na hora; sem internet, usa a cópia */
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||(u.origin!==location.origin&&!FORA.includes(u.hostname)))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();e.waitUntil(caches.open(C).then(k=>k.put(r,c)));}return res;})
    .catch(()=>caches.match(r).then(m=>m||Response.error())));});
