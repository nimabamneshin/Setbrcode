const C='barcode-set-v2';
self.addEventListener('install',e=>{
e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html']).then(()=>c.add('./zxing.js').catch(()=>{}))));
self.skipWaiting()
});
self.addEventListener('activate',e=>{
e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))
});
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET')return;
const net=new Promise((ok,no)=>{
const t=setTimeout(no,4000);
fetch(e.request).then(r=>{clearTimeout(t);const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));ok(r)},no)
});
e.respondWith(net.catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))
});
