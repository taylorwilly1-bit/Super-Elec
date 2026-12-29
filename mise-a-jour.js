// Installation hors connexion, mises à jour de l'application et du catalogue
(()=>{const A=window.atelier;let reg=null,go=0;
 function bar(t,b,fn){let e=document.getElementById('maj');e?.remove();e=document.createElement('div');e.id='maj';e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;top:104px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:8px 8px 8px 16px;border-radius:8px;z-index:20;display:flex;gap:10px;align-items:center;max-width:94vw';e.append(t);
  const k=document.createElement('button');k.textContent=b;k.style.cssText='background:var(--ye);color:#111;font-weight:700';k.onclick=()=>{e.remove();fn()};const x=document.createElement('button');x.textContent='Plus tard';x.onclick=()=>e.remove();e.append(k,x);document.body.append(e)}
 const ready=w=>bar('Nouvelle version de l’application','Installer',async()=>{await A.putLib();go=1;w.postMessage('activer')});
 async function catal(){const r=await fetch('catalogue.json',{cache:'no-store'});if(!r.ok)throw 0;const t=await r.text(),o=JSON.parse(t);if(!o.v||o.v===A.CAT.v)return 0;
  bar('Catalogue du '+o.v+' disponible','Mettre à jour',()=>{try{const m=A.readCat(t);A.CAT.v=o.v;A.saveCat();A.render();A.toast(m)}catch{A.toast('Catalogue en ligne illisible : rien n’a été modifié')}});return 1}
 window.ATL.check=async()=>{if(!navigator.onLine){A.toast('Hors connexion : connectez la tablette ou importez un fichier');return}A.toast('Recherche…');let n=0;try{if(reg){await reg.update();if(reg.installing)await new Promise(r=>{const w=reg.installing;w.addEventListener('statechange',()=>w.state!='installing'&&r())});if(reg.waiting){ready(reg.waiting);return}}n=await catal();if(!n)A.toast('Application '+window.ATL.v+' et catalogue à jour')}catch{A.toast('Serveur de mise à jour injoignable')}};
 if('serviceWorker' in navigator&&/^http/.test(location.protocol)){navigator.serviceWorker.addEventListener('controllerchange',()=>{if(go)location.reload()});
  navigator.serviceWorker.register('sw.js').then(r=>{reg=r;if(r.waiting&&navigator.serviceWorker.controller)ready(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w.addEventListener('statechange',()=>{if(w.state=='installed'){if(navigator.serviceWorker.controller)ready(w);else A.toast('Application prête à fonctionner hors connexion')}})})}).catch(()=>A.toast('Mode hors connexion indisponible à cette adresse'));
  if(navigator.onLine)catal().catch(()=>{})}
 navigator.storage?.persist?.().catch(()=>{});
 let ip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e;bar('Installer l’Atelier sur cet appareil','Installer',()=>ip.prompt())});
})();
