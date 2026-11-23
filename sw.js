const VERSION = 'yiju-pages-shell-v1-57e3b6f926a224';
const CORE = ['./', './styles.css', './app.bundle.js', './dictionary-worker.js', './dictionary-cache.js', './dictionary-search.js', './dictionary/manifest.json'];
const OPTIONAL = ["./index.html","./manifest.webmanifest","./install.webmanifest","./icons/app-icon-v4.svg","./icons/icon-192-v4.png","./icons/icon-512-v4.png","./icons/apple-touch-icon-v4.png","./icons/favicon-32-v4.png","./icons/brand-symbol-v2.svg","./icons/brand-symbol-dark-v2.svg","./dictionary/common.json","./ECDICT-LICENSE.txt"];
// startup-assets:start
const STARTUP = ["./startup/v2/320x568-2x-portrait-light.png","./startup/v2/320x568-2x-portrait-dark.png","./startup/v2/320x568-2x-landscape-light.png","./startup/v2/320x568-2x-landscape-dark.png","./startup/v2/375x667-2x-portrait-light.png","./startup/v2/375x667-2x-portrait-dark.png","./startup/v2/375x667-2x-landscape-light.png","./startup/v2/375x667-2x-landscape-dark.png","./startup/v2/414x736-3x-portrait-light.png","./startup/v2/414x736-3x-portrait-dark.png","./startup/v2/414x736-3x-landscape-light.png","./startup/v2/414x736-3x-landscape-dark.png","./startup/v2/375x812-3x-portrait-light.png","./startup/v2/375x812-3x-portrait-dark.png","./startup/v2/375x812-3x-landscape-light.png","./startup/v2/375x812-3x-landscape-dark.png","./startup/v2/390x844-3x-portrait-light.png","./startup/v2/390x844-3x-portrait-dark.png","./startup/v2/390x844-3x-landscape-light.png","./startup/v2/390x844-3x-landscape-dark.png","./startup/v2/393x852-3x-portrait-light.png","./startup/v2/393x852-3x-portrait-dark.png","./startup/v2/393x852-3x-landscape-light.png","./startup/v2/393x852-3x-landscape-dark.png","./startup/v2/402x874-3x-portrait-light.png","./startup/v2/402x874-3x-portrait-dark.png","./startup/v2/402x874-3x-landscape-light.png","./startup/v2/402x874-3x-landscape-dark.png","./startup/v2/414x896-2x-portrait-light.png","./startup/v2/414x896-2x-portrait-dark.png","./startup/v2/414x896-2x-landscape-light.png","./startup/v2/414x896-2x-landscape-dark.png","./startup/v2/414x896-3x-portrait-light.png","./startup/v2/414x896-3x-portrait-dark.png","./startup/v2/414x896-3x-landscape-light.png","./startup/v2/414x896-3x-landscape-dark.png","./startup/v2/420x912-3x-portrait-light.png","./startup/v2/420x912-3x-portrait-dark.png","./startup/v2/420x912-3x-landscape-light.png","./startup/v2/420x912-3x-landscape-dark.png","./startup/v2/428x926-3x-portrait-light.png","./startup/v2/428x926-3x-portrait-dark.png","./startup/v2/428x926-3x-landscape-light.png","./startup/v2/428x926-3x-landscape-dark.png","./startup/v2/430x932-3x-portrait-light.png","./startup/v2/430x932-3x-portrait-dark.png","./startup/v2/430x932-3x-landscape-light.png","./startup/v2/430x932-3x-landscape-dark.png","./startup/v2/440x956-3x-portrait-light.png","./startup/v2/440x956-3x-portrait-dark.png","./startup/v2/440x956-3x-landscape-light.png","./startup/v2/440x956-3x-landscape-dark.png","./startup/v2/744x1133-2x-portrait-light.png","./startup/v2/744x1133-2x-portrait-dark.png","./startup/v2/744x1133-2x-landscape-light.png","./startup/v2/744x1133-2x-landscape-dark.png","./startup/v2/768x1024-2x-portrait-light.png","./startup/v2/768x1024-2x-portrait-dark.png","./startup/v2/768x1024-2x-landscape-light.png","./startup/v2/768x1024-2x-landscape-dark.png","./startup/v2/810x1080-2x-portrait-light.png","./startup/v2/810x1080-2x-portrait-dark.png","./startup/v2/810x1080-2x-landscape-light.png","./startup/v2/810x1080-2x-landscape-dark.png","./startup/v2/820x1180-2x-portrait-light.png","./startup/v2/820x1180-2x-portrait-dark.png","./startup/v2/820x1180-2x-landscape-light.png","./startup/v2/820x1180-2x-landscape-dark.png","./startup/v2/834x1112-2x-portrait-light.png","./startup/v2/834x1112-2x-portrait-dark.png","./startup/v2/834x1112-2x-landscape-light.png","./startup/v2/834x1112-2x-landscape-dark.png","./startup/v2/834x1194-2x-portrait-light.png","./startup/v2/834x1194-2x-portrait-dark.png","./startup/v2/834x1194-2x-landscape-light.png","./startup/v2/834x1194-2x-landscape-dark.png","./startup/v2/834x1210-2x-portrait-light.png","./startup/v2/834x1210-2x-portrait-dark.png","./startup/v2/834x1210-2x-landscape-light.png","./startup/v2/834x1210-2x-landscape-dark.png","./startup/v2/1024x1366-2x-portrait-light.png","./startup/v2/1024x1366-2x-portrait-dark.png","./startup/v2/1024x1366-2x-landscape-light.png","./startup/v2/1024x1366-2x-landscape-dark.png","./startup/v2/1032x1376-2x-portrait-light.png","./startup/v2/1032x1376-2x-portrait-dark.png","./startup/v2/1032x1376-2x-landscape-light.png","./startup/v2/1032x1376-2x-landscape-dark.png"];
// startup-assets:end
const base = new URL('./', self.location);
const assetURLs = new Set([...CORE, ...OPTIONAL].map(path => new URL(path, base).href));
const startupURLs = new Set(STARTUP.map(path => new URL(path, base).href));
function validAsset(url, response) {
  if (!response.ok || response.redirected || response.type === 'opaque' || new URL(response.url).origin !== base.origin) return false;
  const type=response.headers.get('content-type')||'';
  if(url.pathname.endsWith('.js'))return /javascript|ecmascript/.test(type);
  if(url.pathname.endsWith('.css'))return type.includes('text/css');
  if(url.pathname.endsWith('.json')||url.pathname.endsWith('.webmanifest'))return /application\/(json|manifest\+json)/.test(type);
  if(url.pathname.endsWith('.png'))return type.includes('image/png');
  if(url.pathname.endsWith('.svg'))return type.includes('image/svg+xml');
  if(url.pathname.endsWith('.txt'))return type.includes('text/plain');
  return false;
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    const pending=[...CORE];
    await Promise.all(Array.from({length:4},async()=>{
      while(pending.length){
        const path=pending.shift(),url=new URL(path,base);
        const response=await fetch(url,{cache:'reload',credentials:'same-origin'});
        if(path==='./'){
          if(!response.ok||response.redirected||new URL(response.url).origin!==base.origin||!response.headers.get('content-type')?.includes('text/html')||!(await response.clone().text()).includes('<script type="module" src="./app.bundle.js">'))throw new Error('不能将登录页缓存为应用。');
        }else if(!validAsset(url,response))throw new Error('应用资源未完整下载，保留现有离线版本。');
        await cache.put(url,response);
      }
    }));
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith('yiju-pages-shell-') && name !== VERSION) await caches.delete(name);
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => { if (event.data === 'ACTIVATE_UPDATE') self.skipWaiting(); });
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== base.origin) return;
  if (url.pathname.startsWith('/api/')) return; // Private records are never in Cache Storage.
  // Auth endpoints and non-application requests are never cached or intercepted.
  if (request.mode === 'navigate' && url.href === base.href) {
    event.respondWith((async () => (await caches.open(VERSION)).match(base.href).then(cached => cached || fetch(request)))());
  } else if (startupURLs.has(url.href)) {
    event.respondWith((async()=>{
      const cache=await caches.open(VERSION),cached=await cache.match(url);if(cached)return cached;
      const response=await fetch(request);
      if(response.ok&&!response.redirected&&response.type!=='opaque'&&new URL(response.url).origin===base.origin&&response.headers.get('content-type')?.includes('image/png')&&!/private|no-store/i.test(response.headers.get('cache-control')||'')){
        try{await cache.put(url,response.clone());}catch{/* Optional artwork caching must never break a successful network response. */}
      }
      return response;
    })());
  } else if (assetURLs.has(url.href)) {
    event.respondWith((async()=>{
      const cache=await caches.open(VERSION),cached=await cache.match(url);if(cached)return cached;
      const response=await fetch(request);
      if(validAsset(url,response)&&!/private|no-store/i.test(response.headers.get('cache-control')||''))try{await cache.put(url,response.clone());}catch{/* A full cache must not block online use. */}
      return response;
    })());
  }
});
