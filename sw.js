const C='fixmdz-v4',HOSTS=['cdn.tailwindcss.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
const CDN=['https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js','https://cdn.tailwindcss.com/3.4.17','https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['./','./manifest.webmanifest','./icon-192.png',...CDN].map(u=>{const r=new Request(u,u.startsWith('http')?{mode:'no-cors'}:{});return fetch(r).then(x=>c.put(r,x))}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||(u.origin!==location.origin&&!HOSTS.includes(u.host)))return;
  e.respondWith(fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r)));
});
