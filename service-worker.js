const CACHE='demo-studio-v6';
const CORE=['./','./index.html','./css/tokens.css','./css/style.css','./js/app.js','./js/store.js','./js/i18n.js','./js/prompt-builder.js','./js/ui-builder.js','./js/ui-vault.js','./js/ui-pages.js','./js/qa-assistant.js','./js/file-guard.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./assets/channel-avatar-ui.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('demo-studio-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(url.pathname.includes('/data/')&&url.pathname.endsWith('.json')){
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
 }else{
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match('./index.html'))));
 }
});
