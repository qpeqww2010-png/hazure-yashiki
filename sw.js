// 一度開いたファイルを端末にしまって、電波がなくても遊べるようにする
const V='hazure-c001fc9a',F=['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'data/art.js', 'src/ai.js', 'src/audio.js', 'src/base.js', 'src/cards.js', 'src/data.js', 'src/duel.js', 'src/gfx.js', 'src/home.js', 'src/main.js', 'src/pwa.js', 'src/room.js', 'src/shop.js', 'src/ui.js'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hazure-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&new URL(e.request.url).origin===location.origin){const c=n.clone();caches.open(V).then(k=>k.put(e.request,c));}return n;})));});
