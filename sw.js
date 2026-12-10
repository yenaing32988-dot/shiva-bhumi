const C='shiva-bhumi-v2-shakti-tithi-table-20261210';
const root=new URL(self.registration.scope), index=new URL('index.html',root).href;
const assets=['index.html','manifest.webmanifest','icon.png','icon-v42.png','apple-touch-icon-v42.png'].map(x=>new URL(x,root).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(assets.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>( /^shiva-bhumi-v\d+(?:-release-\d+)?$/.test(k)||k==='rasi-v793')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==root.origin)return;
if(e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===new URL(index).pathname)){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);if(!r.headers.get('content-type')?.includes('text/html'))return r;const copy=r.clone();return caches.open(C).then(c=>c.put(index,copy)).catch(()=>{}).then(()=>r)}).catch(()=>caches.open(C).then(c=>c.match(index).then(r=>r||new Response('Offline: cached app unavailable. Reconnect and reload.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})))));return}
if(assets.includes(u.href))e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});
