"""Construit l'application (racine du dépôt) à partir de source/index.html. Usage : python3 source/construire.py VERSION"""
import sys,re,json,hashlib,pathlib
R=pathlib.Path(__file__).resolve().parent;D=R.parent;v=sys.argv[1]
h=(R/'index.html').read_text('utf8')
def r(a,b):
    global h
    assert h.count(a)==1,a;h=h.replace(a,b)
r('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..112,400..800&display=swap">','<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icone-180.png"><link rel="icon" href="icone-192.png"><meta name="theme-color" content="#0b45c4"><meta name="apple-mobile-web-app-title" content="Atelier"><meta name="mobile-web-app-capable" content="yes"><style>@font-face{font-family:Archivo;src:url(lib/archivo.woff2) format("woff2");font-weight:100 900;font-stretch:62% 125%;font-display:swap}</style><script>window.ATL={v:"'+v+'"}</script>')
r('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','lib/three.min.js')
r('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js','lib/OrbitControls.js')
r('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','lib/pdf.min.js')
r('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js','lib/pdf.worker.min.js')
r('</body></html>','<script src="mise-a-jour.js"></script></body></html>')
assert not re.search(r'(src|href)="https?:|lib\(\'https',h)
(D/'index.html').write_text(h,'utf8')
fs=['./','index.html','mise-a-jour.js','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png','lib/three.min.js','lib/OrbitControls.js','lib/pdf.min.js','lib/pdf.worker.min.js','lib/archivo.woff2']
k=hashlib.sha256(b''.join((D/f).read_bytes() for f in fs[1:])).hexdigest()[:10]
(D/'sw.js').write_text("""// Généré par source/construire.py : ne pas modifier à la main
const C='atelier-%s-%s',F=%s;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('atelier-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data=='activer')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('/catalogue.json'))return;
 e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode=='navigate'?c.match('index.html'):null)||fetch(e.request))))});
"""%(v,k,json.dumps(fs)),'utf8')
print('version',v)
