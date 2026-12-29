const cacheName="taraaz-705cd79bfececd",files=["/192.png","/512.png","/Inter_400Regular.51b6ad87261f18b6433ec52871ddfabc.ttf","/Inter_700Bold.6e237de4f1f413afa2fcc45c77ac343a.ttf","/Vazirmatn_400Regular.de3af78a57898bf4295e1345d7e135ac.ttf","/Vazirmatn_700Bold.3b473f8b485ac4832f58cbc616e504da.ttf","/html2canvas-pro-68961771ae5438f1ddbdab0f35654309.js","/index-ef81fe6cef29883022a141f53862c751.js","/","/manifest.webmanifest","/register.js"];
self.addEventListener("install",e=>e.waitUntil((async()=>{
const c=await caches.open(cacheName);
await c.addAll(files.map(f=>new Request(f,{cache:"reload"})));
await self.skipWaiting()
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
await Promise.all((await caches.keys()).filter(n=>n.startsWith("taraaz-")&&n!==cacheName).map(n=>caches.delete(n)));
await self.clients.claim()
})()));
self.addEventListener("fetch",e=>{
const u=new URL(e.request.url);
if(e.request.method!=="GET"||u.origin!==location.origin)return;
const key=u.pathname;
if(files.includes(key))e.respondWith(caches.open(cacheName).then(c=>c.match(key)).then(r=>r||fetch(e.request)))
});