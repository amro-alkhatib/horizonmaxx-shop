// Storefront service worker — offline shell cache
const V='hmx-shop-v29';
const SHELL=['./','./index.html','./landing.html','./manifest.json','./assets/fonts/fonts.css','./assets/js/firebase-app-compat.js','./assets/js/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // Orders and price checks (POST to the order API) always go straight to the network
  if(e.request.method!=='GET'||u.hostname.endsWith('workers.dev')) return;
  // Never cache Firestore / Google API calls — always live
  if(u.hostname.includes('googleapis.com')||u.hostname.includes('gstatic.com')||u.hostname.includes('firebase')) return;
  // Product images: cache-first (they rarely change)
  if(u.pathname.includes('/img/')){
    e.respondWith(caches.open(V).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{c.put(e.request,res.clone());return res;}))));
    return;
  }
  // Page navigations: always fetch fresh from network (bypass HTTP cache) so updates show immediately; fall back to cache only when offline
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(new Request(e.request.url,{cache:'no-store'})).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp));return res;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
    return;
  }
  // Other shell assets: network-first, fall back to cache offline
  e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp));return res;}).catch(()=>caches.match(e.request)));
});
