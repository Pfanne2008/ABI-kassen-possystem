// Netz zuerst, bei Funkloch die gespeicherte App
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.json')||u.pathname.includes('/api/')||u.pathname.endsWith('/admin'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('kasse').then(x=>x.put(u.pathname,c));}return r;}).catch(()=>caches.match(u.pathname)));
});
