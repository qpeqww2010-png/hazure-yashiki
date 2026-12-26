// ホーム画面版だけの処理：電波がなくても遊べるようにする・たて持ちのときは「よこ向きに」を出す
if(globalThis.navigator&&navigator.serviceWorker){const sw=navigator.serviceWorker,had=!!sw.controller;addEventListener('load',()=>sw.register('sw.js').catch(()=>{}));
// 新しい版がとどいたら、題名の画面にいるときに切りかえる（記録は端末に残る）
let nw=0;sw.addEventListener('controllerchange',()=>{if(had)nw=1;});setInterval(()=>{if(nw&&AK.G.scene==='title'&&!AK.G.fade){nw=0;location.reload();}},700);}
if(globalThis.matchMedia){const f=AK.frame,mq=matchMedia('(orientation:portrait) and (max-width:600px)');let t=0;
AK.frame=I=>{if(!mq.matches)return f(I);t++;AK.hot=[];AK.fb.fill(0xff200a0e);const b=Math.round(Math.sin(t*.08)*3);AK.draw('box',2,192,92);AK.draw('pfront',0,192,62+b);
AK.out('よこ向きに',192,122,AK.CS('gold:3'),{al:.5,f:'f12'});AK.out('してね',192,140,AK.CS('gold:3'),{al:.5,f:'f12'});AK.out('画面の回転ロックは はずしてね',192,166,AK.CS('white:3'),{al:.5,f:'f12'});};}
