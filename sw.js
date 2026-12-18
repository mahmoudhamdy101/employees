const P='emp-',C=P+'v3';
const FILES=['./','index.html','xlsx.full.min.js','qrcode.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(P)&&k!==C).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate'){ // الصفحة: من النت لو متاح (عشان التحديثات) وإلا من الكاش
    const net=fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put('index.html',cp));}return r;});
    const slow=new Promise((_,rej)=>setTimeout(rej,3000)); // لو النت بطيء ما نستناش أكتر من 3 ثواني
    e.respondWith(Promise.race([net,slow]).catch(()=>caches.match('index.html',{cacheName:C}).then(c=>c||net)));return;}
  e.respondWith(caches.match(e.request,{ignoreSearch:true,cacheName:C}).then(r=>r||fetch(e.request)));});
