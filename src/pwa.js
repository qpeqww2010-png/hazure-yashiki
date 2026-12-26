// ホーム画面版だけの処理：電波がなくても遊べるようにする・たて持ちのときは「よこ向きに」を出す
if(globalThis.navigator&&navigator.serviceWorker)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
if(globalThis.matchMedia){const f=AK.frame,mq=matchMedia('(orientation:portrait) and (max-width:600px)');let t=0;
AK.frame=I=>{if(!mq.matches)return f(I);t++;AK.hot=[];AK.fb.fill(0xff200a0e);const b=Math.round(Math.sin(t*.08)*3);AK.draw('box',2,192,92);AK.draw('pfront',0,192,62+b);
AK.out('よこ向きに',192,122,AK.CS('gold:3'),{al:.5,f:'f12'});AK.out('してね',192,140,AK.CS('gold:3'),{al:.5,f:'f12'});AK.out('画面の回転ロックは はずしてね',192,166,AK.CS('white:3'),{al:.5,f:'f12'});};}
