/* Service worker for the admin app. Keeps only the page itself for offline opening.
   Lead data (the inquiry Worker) is never stored here. */
const CACHE="marcus-admin-v1";
const SHELL=["admin.html","js/config.js","admin.webmanifest","images/admin/icon-192.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("marcus-admin-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  const path=u.pathname.replace(/\/admin$/,"/admin.html");
  const name=SHELL.find(f=>path.endsWith("/"+f));
  if(!name)return;
  /* network first, so updates show at once; saved copy only when offline */
  e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(name,copy)))}return res}).catch(()=>caches.match(name)));
});
