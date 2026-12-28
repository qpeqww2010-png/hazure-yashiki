// 入力（キー、マウス、指、コントローラー）と、毎秒 60 コマのくり返し
{const{W,H,G}=AK,M=AK.menu,cv=document.getElementById('c'),cx=cv.getContext('2d',{alpha:false}),img=cx.createImageData(W,H),buf=new Uint32Array(img.data.buffer);
const hit={},MAP={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',KeyZ:'ok',Enter:'ok',Space:'ok',KeyX:'x',Backspace:'x',Escape:'p',KeyP:'p',KeyF:'f',KeyC:'c',KeyI:'c'};
// さいごに使ったもの（指かマウスか）に合わせて、案内の文とひとやすみボタンを変える
const setTouch=v=>{AK.touch=!!v;document.body.classList.toggle('touch',AK.touch);};
const wake=()=>{try{window.focus();cv.focus({preventScroll:true});}catch(e){}if(!AK.au.ctx){try{AK.au.init();}catch(e){}}const c=AK.au.ctx;if(c&&c.state!=='running')c.resume().catch(()=>{});};
AK.canFull=!!document.fullscreenEnabled&&!matchMedia('(display-mode:standalone)').matches;AK.full=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});};
addEventListener('keydown',e=>{const k=MAP[e.code];if(!k||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();wake();setTouch(0);if(k==='f'){if(!e.repeat)AK.full();return;}if(!e.repeat||'lrud'.includes(k))hit[k]=1;});
// iPhone・iPad では指を離した瞬間でないと音が鳴り始めないので、そこでも起こす
addEventListener('pointerup',wake,true);addEventListener('touchend',wake,true);
document.addEventListener('visibilitychange',()=>{const c=AK.au.ctx;if(c)document.hidden?c.suspend():c.resume();});
setTouch(matchMedia('(pointer:coarse)').matches);let mp=null,moved=0,tap=null;const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H];};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mp=pos(e);moved=1;}});let hold=0;const stg=document.getElementById('stage');stg.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();wake();mp=pos(e);moved=1;const D=G.D;
  // 箱を長押しすると印がつく（指のとき）
  if(e.pointerType!=='mouse'&&G.scene==='duel'&&D.ui&&D.ui.mode==='pick'){const p=mp;clearTimeout(hold);hold=setTimeout(()=>{hold=0;hit.x=1;hit.xp=1;mp=p;moved=1;},380);}else tap=mp;});const end=e=>{if(hold){clearTimeout(hold);hold=0;if(e.type==='pointerup'){tap=mp=pos(e);moved=1;}}};stg.addEventListener('pointerup',end);stg.addEventListener('pointercancel',end);let lt='mouse';addEventListener('pointerdown',e=>{lt=e.pointerType;setTouch(lt!=='mouse');},true);addEventListener('contextmenu',e=>{e.preventDefault();if(lt==='mouse'){hit.x=1;hit.xp=1;mp=pos(e);moved=1;}});
const rows=(x,y,x0,y0,w,h,n)=>x>=x0&&x<x0+w&&y>=y0&&y<y0+h*n?Math.floor((y-y0)/h):-1,near=(x,l,r)=>{let b=-1,d=r;l.forEach((v,i)=>{const q=Math.abs(v-x);if(q<d){d=q;b=i;}});return b;};
// 指やマウスの場所が、いまの画面のどれを指しているか。札やドアは描いた側が AK.hot に場所を入れる
const inHot=(x,y,I)=>{for(let i=AK.hot.length-1;i>=0;i--){const[a,b,w,h,one]=AK.hot[i];if(x>=a&&x<a+w&&y>=b&&y<b+h){I.hv=i;I.one=one;return 1;}}return 0;};
// 押せる場所を自分で並べる画面。値は、ほかの所をさわったとき（-1 なにもしない、-2 もどる）
const HS={title:-1,mode:-2,floor:-2,prep:-1,pick:-1,doors:-1,gate:-2,shop:-1,gacha:-1,part:-1,room:-1,dress:-1,zou:-1,zukan:-1,lose:-1};
const at=(x,y,I)=>{const s=G.scene;let h=-1;if(s==='duel'){const D=G.D,u=D.ui;if(!u)return 1;if(u.mode==='dir')return inHot(x,y,I)?1:-2;if(u.mode==='steal'){if(y>84&&y<128){const i=near(x,D.op.it.map((_,i)=>AK.OX(i)),18);if(i>=0){I.hvR=2;I.hvI=i;return 1;}}return-2;}
    if(y>116&&y<180){const l=AK.left(D),i=near(x,l.map(b=>AK.BX(b.i)),28);if(i>=0){I.hvR=0;I.hvI=i;return 1;}}if(u.mode==='pick'&&(x<130&&y<62||x>126&&x<258&&y>28&&y<104))return 3;if(u.mode==='pick'&&y>=182){const n=D.me.it.length,i=near(x,D.me.it.map((_,i)=>AK.IX(i,n)),19);if(i>=0){I.hvR=1;I.hvI=i;return 1;}}return u.mode==='target'?-2:-1;}
  if(s in HS){if(inHot(x,y,I))return 1;return s==='title'&&AK.save.news<2||s==='gacha'&&!AK.hot.length?1:HS[s];}if(s==='pause')h=rows(x,y,107,82,170,17,3);else if(s==='opt')h=rows(x,y,76,60,232,17,6);else return 1;
  if(h>=0){I.hv=h;return 1;}return-1;};
let gp={};const pad=I=>{const g=(navigator.getGamepads?.()||[]).find(p=>p);if(!g)return;const b=i=>g.buttons[i]?.pressed,n={u:b(12)||g.axes[1]<-.5,d:b(13)||g.axes[1]>.5,l:b(14)||g.axes[0]<-.5,r:b(15)||g.axes[0]>.5,a:b(0),b:b(1),p:b(9)},e=k=>n[k]&&!gp[k]?1:0;I.px=I.px||e('r')-e('l');I.py=I.py||e('d')-e('u');if(e('a'))I.ok=1;if(e('b'))I.back=1;if(e('p'))I.pause=1;gp=n;};
const input=()=>{const I={px:(hit.r?1:0)-(hit.l?1:0),py:(hit.d?1:0)-(hit.u?1:0),ok:hit.ok,back:hit.x,pause:hit.p,info:hit.c},xp=hit.xp;if(G.scene!=='duel'&&hit.p)I.back=1;for(const k in hit)hit[k]=0;pad(I);if(moved&&mp){moved=0;const r=at(mp[0],mp[1],I),u=G.scene==='duel'&&G.D.ui;if(xp&&u&&u.mode==='pick'&&I.hvR!==0)I.back=0;cv.style.cursor=r===3||r>0&&(I.hv!==undefined||I.hvR!==undefined)?'pointer':'default';if(tap){tap=null;const first=AK.touch&&(G.scene in HS?I.hv!==undefined&&!I.one&&I.hv!==M.i:u&&u.mode==='pick'&&I.hvR===1&&!(M.row===1&&M.i===I.hvI));if(r===3)I.info=1;else if(G.scene==='opt'&&I.hv<2){M.i=I.hv;I.px=mp[0]>200?(mp[0]-200)/9>AK.save[I.hv?'sv':'mv']?1:-1:-1;}else if(r===1){if(!first)I.ok=1;}else if(r===-2)I.back=1;}}return I;};
const fit=()=>{const r=devicePixelRatio||1,vw=innerWidth,vh=innerHeight,full=Math.min(vw/W,vh/H)*r;let k=Math.max(1,Math.floor(full+.001));if(k/full<.86)k=full;cv.style.width=W*k/r+'px';cv.style.height=H*k/r+'px';};addEventListener('resize',()=>{fit();setTimeout(fit,300);});addEventListener('orientationchange',()=>setTimeout(fit,300));document.addEventListener('fullscreenchange',fit);fit();
document.getElementById('bp').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();wake();hit.p=1;});
AK.boot();let last=performance.now(),acc=0;const loop=now=>{requestAnimationFrame(loop);if(AK.manual)return;acc+=Math.min(100,now-last);last=now;let n=0;while(acc>=16.6&&n<4){acc-=16.667;AK.frame(input());n++;}if(acc>50)acc=0;if(n){buf.set(AK.fb);cx.putImageData(img,0,0);document.body.classList.toggle('duel',G.scene==='duel');}AK.au.tick();};requestAnimationFrame(loop);setInterval(()=>AK.au.tick(),60);
}
