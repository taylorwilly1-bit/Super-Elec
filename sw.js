// Généré par source/construire.py : ne pas modifier à la main
const C='atelier-1.0.0-9cf941d536',F=["./", "index.html", "mise-a-jour.js", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "lib/three.min.js", "lib/OrbitControls.js", "lib/pdf.min.js", "lib/pdf.worker.min.js", "lib/archivo.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('atelier-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data=='activer')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('/catalogue.json'))return;
 e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode=='navigate'?c.match('index.html'):null)||fetch(e.request))))});
