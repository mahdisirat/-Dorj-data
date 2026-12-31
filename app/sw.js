/* Dorj service worker: app shell precached; dictionary shards and audio cached as you use them. */
var V='dorj-v3', SHELL=['./','index.html','hark.css','hark-hero.css','hark-charts.css','hark.js','vt_data.js','fe.js','ef.js','Vazirmatn-FD-Regular.woff2','Vazirmatn-FD-Bold.woff2','icon-192.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V&&x!=='dorj-data';}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request; if(r.method!=='GET')return;
  var u=new URL(r.url);
  var data=/cdn\.jsdelivr\.net|mahdisirat\.github\.io\/-Dorj-data\/|upload\.wikimedia\.org|fonts\.(googleapis|gstatic)\.com/.test(r.url) && u.pathname.indexOf('/-Dorj-data/app/')<0;
  if(data){ // cache-first for data shards, audio and fonts
    e.respondWith(caches.open('dorj-data').then(function(c){return c.match(r).then(function(hit){return hit||fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;});});}));
    return;
  }
  if(u.origin===location.origin){ // app shell: network first, fall back to cache
    e.respondWith(fetch(r).then(function(res){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp);});return res;}).catch(function(){return caches.match(r).then(function(x){return x||caches.match('index.html');});}));
  }
});
