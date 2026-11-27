importScripts('version.js');
// TournoiTerrain — fonctionnement hors ligne au gymnase. La version (version.js) renouvelle le cache à chaque mise à jour.
const CACHE='tournoiterrain-v'+APP_VERSION;
const SHELL=['./','./index.html','./manifest.json','./version.js','./nouveautes.js','./nouveautes.json','./footer.js','./lib/qrcode.js','./lib/jsQR.js','./lib/qr-tools.js','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  // Page, version et nouveautés : réseau d'abord (mises à jour), copie locale si hors ligne
  if(req.mode==='navigate'||/(version\.js|nouveautes\.json)$/.test(url.pathname)){
    e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(req.mode==='navigate'?'./index.html':req,cp));return r}).catch(()=>caches.match(req.mode==='navigate'?'./index.html':req)));
    return;
  }
  // Autres fichiers : cache d'abord
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok&&url.origin===location.origin){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return r})));
});
