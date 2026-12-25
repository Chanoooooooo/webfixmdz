const C='fixmdz-v7';
const LOCAL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./fixmdz%20marca%20de%20agua_2.png'].map(u=>new URL(u,self.location).href);
const CDN=['https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js','https://cdn.tailwindcss.com/3.4.17','https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'];
const FONTS=['fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled([...LOCAL,...CDN].map(u=>{const r=new Request(u,u.startsWith(self.location.origin)?{cache:'reload'}:{mode:u.includes('jsdelivr')?'cors':'no-cors'});return fetch(r).then(x=>c.put(u,x))}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fixmdz-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  // Nunca tocar API, auth ni pedidos con credenciales
  if(r.method!=='GET'||r.headers.has('authorization')||u.hostname.endsWith('.supabase.co')||/\/(rest|auth|storage|realtime|functions)\//.test(u.pathname))return;
  if(!LOCAL.includes(u.origin+u.pathname)&&!CDN.includes(u.href)&&!FONTS.includes(u.host))return;
  e.respondWith(fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:u.origin===location.origin})));
});
