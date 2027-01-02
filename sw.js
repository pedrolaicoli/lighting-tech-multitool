// Lighting Tech Multitool: funciona sin conexión. pwa.js pone el número de versión.
var V='ltm-v33',PDFC='ltm-pdf-3.11.174',OTROS=['manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
// Todo o nada: si falta un archivo, o index.html no es de esta versión, la instalación falla y sigue la versión anterior.
function baja(f){return fetch(f,{cache:'reload'}).then(function(r){if(!r.ok||r.redirected)throw Error(f);return r})}
self.addEventListener('install',function(e){
 e.waitUntil(Promise.all([baja('index.html').then(function(r){
  return r.clone().text().then(function(t){if(t.indexOf("APPV='"+V+"'")<0||t.indexOf('</html>')<0)throw Error('index.html no es '+V);return r});
 })].concat(OTROS.map(baja))).then(function(a){
  return caches.open(V).then(function(c){return Promise.all([c.put('./',a[0].clone()),c.put('index.html',a[0])].concat(OTROS.map(function(f,i){return c.put(f,a[i+1])})))});
 }).catch(function(x){return caches.delete(V).then(function(){throw x})}).then(function(){return self.skipWaiting()}));
});
// Solo borra versiones viejas de esta app: el lector de PDF y lo de otras webs del mismo dominio se quedan.
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('ltm-')===0&&k!==V&&k!==PDFC}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
 var r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 e.respondWith(caches.open(V).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(m){
  return m||fetch(r).catch(function(x){if(r.mode!=='navigate')throw x;return c.match('index.html').then(function(i){if(!i)throw x;return i})});
 })}));
});
