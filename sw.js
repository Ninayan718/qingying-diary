/* 轻盈日记 · 网络优先，保证更新后立即生效；断网时回退缓存 */
const C='qingying-diary-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(
    fetch(e.request).then(res=>{
      if(res&&res.status===200&&res.type==='basic'){
        const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy));
      }
      return res;
    }).catch(()=>caches.match(e.request))
  );
});
