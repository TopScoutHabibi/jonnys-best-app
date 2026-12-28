// Nur die App selbst wird für offline abgelegt. Rezepte und Schlüssel laufen nie über diesen Speicher.
const CACHE='jonnys-best-34b9c0029f',DATEIEN=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(DATEIEN.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('jonnys-best-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const lokal=()=>caches.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true});
 // Neueste Fassung, bei schlechtem Netz nach 3 Sekunden die gespeicherte
 e.respondWith((async()=>{const c=await lokal();
  try{const r=await fetch(e.request,c?{signal:AbortSignal.timeout(3000)}:{});return r.ok||!c?r:c}catch(f){if(c)return c;throw f}})());
});
