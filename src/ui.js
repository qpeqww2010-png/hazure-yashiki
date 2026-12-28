// 画面：色ちがい、共通の部品、卓の上、勝負のまわりの場面
{const{W,H,clamp,lerp,mod,hash,hx,hex,R,draw,text,tw,rect,dith,px}=AK,G=AK.G,S=AK.save,PI=Math.PI,PI2=PI*2,big=AK.big;
const C0=(n,i)=>AK.pal[R[n][i]],cs={};const CS=s=>cs[s]||(cs[s]=(()=>{const[a,b]=s.split(':');return C0(a,+b);})());AK.CS=CS;
const C=AK.C={o:CS('ui:0'),d:CS('ui:1'),m:CS('ui:2'),n:CS('ui:3'),l:CS('ui:4'),w:CS('ui:5'),g:CS('ui:6'),r:CS('ui:7'),y:CS('gold:3'),y2:CS('gold:2'),c:CS('cyan:2'),b:CS('brass:4'),b1:CS('brass:2')};
// ---- 記録。古い版の記録も、足りない所だけ足して引きつぐ
const KEY=AK.KEY='hazure-1',DEF=JSON.stringify(S);AK.NEWS=3;AK.saveNow=()=>{if(AK.stale)return;try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
AK.loadSave=()=>{const d0=JSON.parse(DEF);for(const k in S)delete S[k];Object.assign(S,d0);try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o){for(const k in S){if(!(k in o)||typeof o[k]!==typeof S[k])continue;const a=S[k],b=o[k];if(Array.isArray(a)){if(!Array.isArray(b))continue;if(a.length)a.forEach((v,i)=>{if(typeof b[i]===typeof v)a[i]=b[i];});else S[k]=b;}else if(a&&typeof a==='object'){if(b&&typeof b==='object')Object.assign(a,b);}else S[k]=b;}
    if(!(o.ver>=3))upgrade(o);}else S.news=AK.NEWS;}catch(e){}if(!isFinite(S.bank))S.bank=0;AK.au.mv=S.mv/10;AK.au.sv=S.sv/10;};
// 前の版の記録を、いまの形に直す。お金は へらさない。なくした品は 買ったねだんで返す
const GONE={0:[[4,60000],[5,600000]],1:[[4,40000]],3:[[1,8000],[2,60000],[3,500000]],4:[[1,250000]],5:[[1,120000],[2,2500000]]};
const upgrade=o=>{const v2=o.ver===2,p=(Array.isArray(o.perk)?o.perk:[]).map(v=>+v||0),q=i=>p[i]||0;let back=0;S.ver=3;S.news=v2?2:0;S.perk=[Math.min(3,q(0)),Math.min(3,q(1)),Math.min(1,q(2)),v2?Math.min(3,q(6)):0,v2?Math.min(3,q(7)):0];
  if(v2)for(const i in GONE)for(const[l,c]of GONE[i])if(q(+i)>=l)back+=c;
  const k=S.run,r=k&&k.run;if(k&&!r)S.run=null;else if(r){back+=(+r.bet||0)+(+r.ex||0);if(r.day||!['duel','pick','doors'].includes(k.s)){back+=+r.pot||0;S.run=null;}
    else{r.cards=(r.cards||[]).filter(c=>AK.CARDS[c]);const f=r.endless?null:r.floor>5?AK.URA:AK.OMOTE;r.floor=r.floor||1;r.mult=r.endless?(r.cards.includes('shobai')?1.4:1):(r.mult||1)*(r.hm||1);if(r.endless)r.dg=0;if(!AK.MODS[r.mod])r.mod=null;for(const c of['hd','hm','foes','rr','fc','dr','pk','sn','bet','all','ex','pz'])delete r[c];if(k.s==='duel')k.st=f?f[Math.min(4,r.win)]:k.st%10;else if(r.pre){k.s='duel';k.st=f?f[0]:0;}delete r.pre;}}
  S.bank+=back;S.rf=back;};
AK.pay=v=>{if(S.bank<v)return false;S.bank-=v;S.stat.spent+=v;AK.saveNow();return true;};
AK.earn=v=>{S.bank+=v;S.stat.earn+=v;if(S.bank>=1e6)AK.ach('mil');if(S.bank>=1e8)AK.ach('oku');AK.saveNow();};
AK.ach=k=>{if(S.ach[k]||!AK.ACH[k])return;S.ach[k]=1;const v=AK.ACH[k][2];S.bank+=v;S.stat.earn+=v;(G.toast||=[]).push({k,t:0});AK.saveNow();};
// ---- 小さな印
const mk=AK.mkS=(n,rows,key)=>{AK.spr[n]=rows.map(r=>{const g=r.trim().split('\n'),w=g[0].length,h=g.length,d=new Uint8Array(w*h);g.forEach((s,y)=>[...s].forEach((c,x)=>{if(c!=='.')d[y*w+x]=key[c];}));return{x:-(w>>1),y:-(h>>1),w,h,d};});};
mk('hp',['.OOOOO.\nOyyyyyO\nOyOOOyO\nOyyyyyO\n.OOyOO.\n..OyO..\n.OyyyO.\n..OyOO.\n.OyyyO.\n..OOO..','.OOOOO.\nOdddddO\nOdOOOdO\nOdddddO\n.OOdOO.\n..OdO..\n.OdddO.\n..OdOO.\n.OdddO.\n..OOO..'],{O:R.ui[0],y:R.gold[2],d:R.ui[2]});
mk('fist',['..OOOOO..\n.OrrrrrO.\nOprrrrrrO\nOrrrrrrrO\nOrOOOOrrO\nOrrrrrrOO\n.OrrrrrO.\n..OwwwO..\n..OOOOO..'],{O:R.ui[0],r:R.red[3],p:R.red[5],w:R.cream[3]});
mk('hana',['...OOO...\n..OpppO..\n.OOpppOO.\nOwwOyOwwO\nOwwyyywwO\nOwwOyOwwO\n.OOpppOO.\n..OpppO..\n...OOO...'],{O:R.ui[0],p:R.pink[2],w:R.white[4],y:R.gold[3]});
mk('ar',['1....\n11...\n111..\n1111.\n111..\n11...\n1....'],{1:R.ui[5]});mk('al',['....1\n...11\n..111\n.1111\n..111\n...11\n....1'],{1:R.ui[5]});mk('up',['...O...\n..OyO..\n.OyyyO.\nOyyyyyO\nOOOyOOO\n..OyO..\n..OOO..'],{O:R.ui[0],y:R.gold[3]});mk('dn',['..OOO..\n..OyO..\nOOOyOOO\nOyyyyyO\n.OyyyO.\n..OyO..\n...O...'],{O:R.ui[0],y:R.gold[3]});
mk('coin',['..OOO..\n.OyyyO.\nOywydyO\nOywydyO\nOywydyO\n.OyyyO.\n..OOO..','..OO..\n.OyyO.\n.OwdO.\n.OwdO.\n.OwdO.\n.OyyO.\n..OO..','..O..\n.OwO.\n.OwO.\n.OwO.\n.OwO.\n.OwO.\n..O..','..OO..\n.OyyO.\n.OdwO.\n.OdwO.\n.OdwO.\n.OyyO.\n..OO..'],{O:R.brass[1],y:R.gold[3],w:R.gold[5],d:R.gold[2]});
mk('star',['..O..\n.OyO.\nOyyyO\n.OyO.\nOyOyO','..O..\n.OdO.\nOdddO\n.OdO.\nOdOdO'],{O:R.ui[0],y:R.gold[3],d:R.ui[2]});
// 絵を小さく（大きく）して置く
AK.zdraw=(n,f,x,y,z,pal)=>{const l=AK.spr[n],s=l[(f|0)%l.length],P=pal||AK.pal,w=Math.max(1,Math.round(s.w*z)),h=Math.max(1,Math.round(s.h*z)),X=Math.round(x+s.x*z),Y=Math.round(y+s.y*z),fb=AK.fb;for(let j=0;j<h;j++){const yy=Y+j;if(yy<0||yy>=H)continue;const q=Math.min(s.h-1,Math.floor((j+.5)/z))*s.w;for(let i=0;i<w;i++){const xx=X+i;if(xx<0||xx>=W)continue;const c=s.d[q+Math.min(s.w-1,Math.floor((i+.5)/z))];if(c)fb[yy*W+xx]=P[c];}}};
const out=AK.out=(s,x,y,c,o)=>text(s,x,y,c,{o:C.o,...o}),num=AK.num=big;
const panel=AK.panel=(x,y,w,h,a)=>{x=Math.round(x);y=Math.round(y);dith(x+2,y+2,w,h,C.o,.6);rect(x,y,w,h,CS('brass:1'));rect(x+1,y+1,w-2,h-2,a?C.y:CS('brass:3'));rect(x+1,y+1,w-2,1,CS('brass:5'));rect(x+2,y+2,w-4,h-4,C.o);rect(x+3,y+3,w-6,h-6,a?hx('#3a2452'):hx('#1d1636'));};
const wrap=AK.wrap=(s,n,f)=>{const o=[];let l='';for(const w of s.match(/[^ 、。]*[ 、。]?/g)){if(l&&tw((l+w).trimEnd(),f)>n){o.push(l.trimEnd());l='';}l+=w;}if(l)o.push(l.trimEnd());return o;};
// 押せる場所。one=1 は、指でも 1 度さわれば決まる
const hot=AK.hotAt=(x,y,w,h,one)=>{AK.hot.push([x,y,w,h,one?1:0]);return AK.hot.length-1;};
// ボタン。もどり値は、いま選ばれているか
AK.btn=(s,x,y,w,h,o={})=>{const i=hot(x,y,w,h,o.one!==0),on=G.menuI()===i,dis=o.dis;panel(x,y,w,h,on);const f=o.f||'f12',lh=f==='f12'?12:10;if(o.ic)AK.zdraw(o.ic,0,x+13,y+h/2,o.z||.5);const cx=x+w/2+(o.ic?9:0);if(o.s2){out(s,cx,y+h/2-11,dis?C.n:on?C.y:C.w,{al:.5,f});out(o.s2,cx,y+h/2+1,dis?C.r:o.c2||C.l,{al:.5});}else out(s,cx,y+h/2-lh/2+(on&&G.t>>3&1?-1:0),dis?C.n:on?C.y:C.w,{al:.5,f});return i;};
// ---- 箱・パンチ・花の色ちがい
const rgbs=c=>typeof c==='string'?R[c].map(i=>AK.PAL[i-1].c):c.map(v=>typeof v==='string'?hex(v):v),hsv=(h,s,v)=>{const f=n=>{const k=(n+h*6)%6;return 255*(v-v*s*Math.max(0,Math.min(k,4-k,1)));};return[f(5),f(3),f(1)];};
const setR=(o,m,l,f)=>{const t=R[m],n=t.length;l=rgbs(l);t.forEach((ix,j)=>{const c=l[n<2?0:Math.min(l.length-1,Math.round(j*(l.length-1)/(n-1)))],q=f?f(c):c;o[ix]=AK.rgb(...q.map(v=>clamp(Math.round(v),0,255)));});},DK=c=>[c[0]*.5,c[1]*.44,c[2]*.6];
const NE=[['#0c5c7c','#18a0c4','#3cdcf0','#a0fcf8','#ffffff'],['#7c1058','#c8208c','#fc50bc','#ffa8e0','#ffffff'],['#38780c','#6cc820','#a8fc50','#dcffa8','#ffffff'],['#8c5400','#e09410','#ffd040','#fff0a0','#ffffff'],['#4c1c9c','#7c3cec','#a87cff','#d8c0ff','#ffffff'],['#8c1c1c','#e83c30','#ff7c5c','#ffc0a4','#ffffff'],['#0c5c7c','#18a0c4','#3cdcf0','#a0fcf8','#ffffff']];
const GOLDR=['#5c3a30','#9c6430','#d89c38','#f8cc50','#ffec98','#fffcdc','#ffffff'],bp={};
const boxPal=AK.boxPal=(i,dk,gold,th)=>{th=th===undefined?S.eq.b:th;const t=AK.SKIN.b[th]||AK.SKIN.b[0],rb=t[2]==='rainbow',ph=rb?(G.t>>3)%40:0,k=th+'|'+i%7+'|'+(dk?1:0)+(gold?2:0)+'|'+ph;if(bp[k])return bp[k];const o=AK.mkpal(dk?DK:null);
  const body=gold?GOLDR:rb?[.18,.34,.52,.7,.86,.96,1].map((v,j)=>hsv(((i%7)/7+ph/40)%1,j>4?.75-(j-4)*.24:.8,v)):t[2][i%7],mt=gold?['#7a3a2c','#b85c30','#e8a040','#fff0a0','#ffffff']:t[3]==='neon'?NE[i%7]:t[3];if(!(th===0&&i%7===0&&!gold))setR(o,'red',body,dk?DK:null);if(mt!=='brass')setR(o,'brass',mt,dk?DK:null);return bp[k]=o;};
const gp={},goldPal=AK.goldPal=()=>gp.g||(gp.g=(()=>{const o=AK.pal.slice(),l=rgbs(GOLDR);AK.PAL.forEach((p,i)=>{if(p.n==='out')return;const y=(p.c[0]*.3+p.c[1]*.55+p.c[2]*.15)/255;o[i+1]=AK.rgb(...l[clamp(Math.floor(y*7.4),0,6)]);});return o;})());
const gkPal=AK.gkPal=g=>{const t=AK.SKIN.g[g];if(!t[3])return AK.pal;return gp['g'+g]||(gp['g'+g]=(()=>{const o=AK.pal.slice();for(const m in t[3])setR(o,m,t[3][m]);return o;})());},gk=(n,g=S.eq.g)=>{const t=AK.SKIN.g[g]||AK.SKIN.g[0];return n+(t[2]?'_'+t[2]:'');};AK.gk=gk;
const flPal=AK.flPal=f=>{if(!AK.SKIN.f[f][3])return AK.pal;return gp['f'+f]||(gp['f'+f]=(()=>{const o=AK.pal.slice();setR(o,'pink',['#9c6430','#d89c38','#f8cc50','#ffec98','#ffffff']);setR(o,'white',['#9c6430','#d89c38','#f8cc50','#ffec98','#fffcdc','#ffffff']);setR(o,'leaf',GOLDR);return o;})());};
// 当たったときの音の文字も、パンチの種類で変わる
AK.PUN=()=>({te:['ゴシャッ','ズガンッ','ガツンッ'],fu:['カァーン','コォーン','グワンッ'],ne:['プニッ','ペチッ','ニャッ'],ro:['ドカーン','ボォーン','ズドンッ'],ma:['カチーン','ビタンッ','ギョギョッ']})[AK.SKIN.g[S.eq.g][2]];
const dimPal={},dp=AK.dp=k=>{k=Math.round(clamp(k,0,1)*8)/8;if(k>=1)return AK.pal;return dimPal[k]||(dimPal[k]=AK.mkpal(c=>[c[0]*(.2+.8*k),c[1]*(.17+.83*k),c[2]*(.32+.68*k)]));};
// 箱から出る花。花火だけは、上で光がひらく
const flower=AK.flowerAt=(x,y,t,f=S.eq.f)=>{const q=AK.SKIN.f[f];draw(q[2],t>>2,x,y,0,flPal(f));if(q[2]==='f_hana'){const u=t%46;if(u>6)for(let k=0;k<3;k++){const v=u-6-k*8;if(v<0||v>26)continue;const X=x+[0,-26,24][k],Y=y-22-[6,0,10][k],r=v*1.1,c=[C.y,CS('pink:2'),C.c][k];for(let i=0;i<14;i++){const a=i/14*PI2+k;if(v<20||i&1){px(X+Math.cos(a)*r,Y+Math.sin(a)*r+v*v*.012,c);if(v<16)px(X+Math.cos(a)*r*.7,Y+Math.sin(a)*r*.7,C.w);}}}}};
const drawBox=AK.drawBox=(D,b,sel,dy)=>{const X=AK.BX(b.i)+b.x,Y=AK.BY(b.i)+b.y+b.ly+dy,top=b.top&&D.focus===b,r=b.rat>0?Math.round(Math.sin(D.t*2.4+b.i)*Math.min(2.4,b.rat*.5)):0,lift=sel?3+Math.round(Math.sin(D.t*.15)):0;
  if(b.y>-90){const w=17,c=CS('felt:0');for(let j=-3;j<=4;j++)for(let i=-w-2;i<=w+2;i++)if((i/(w+2))**2+(j/4.4)**2<1&&AK.bay(X+i,Y+2+j)<.75)px(X+i,Y+2+j,c);}
  if(sel)AK.glow(X,Y-14,32,C.y,.55);if(top)AK.glow(X,Y-16,46,CS('gold:4'),.5+.1*Math.sin(D.t*.3));
  const dk=!top&&D.focus||b.gone&&!top||D.black,P=boxPal(b.i,dk);draw('box',b.o,X+r,Y-lift-12,0,P);draw('crank',(b.cr||0)*2+(b.spin||0),X+17+r,Y-lift-12,0,dk?boxPal(b.i,1):AK.pal);text(b.i+1,X+r-2,Y-lift-10,CS('brass:0'));
  if(!b.gone&&!D.focus){if(b.kn.me)draw(b.k?'fist':'hana',0,X+12,Y-34-lift+Math.round(Math.sin(D.t*.1+b.i)));else if(b.mk){const q=Math.round(Math.sin(D.t*.1+b.i));rect(X+4,Y-41-lift+q,17,13,C.o);rect(X+5,Y-40-lift+q,15,11,C.y);draw(b.mk===1?'fist':'hana',0,X+12,Y-34-lift+q);}}
  if(b.pop){const u=clamp(b.pt/8),q=Math.sin(b.pt*.32)*Math.exp(-b.pt*.07)*8,h=30*u+q;for(let i=0;i<h/6;i++)draw('coil',0,X,Y-20-i*6);flower(X,Y-28-h-lift,b.pt);}};
// 開けた場所にのこる札。花には「両どなりのパンチの数」
const token=(D,b,dy)=>{const X=AK.BX(b.i),Y=AK.BY(b.i)-10+dy;rect(X-13,Y-9,27,22,C.o);rect(X-12,Y-8,25,20,b.k?CS('cream:1'):CS('white:4'));rect(X-12,Y+10,25,2,b.k?CS('cream:0'):CS('white:2'));if(b.k){draw('fist',0,X,Y+1);return;}const n=AK.numAt(D,b.i);if(b.ln!==undefined&&b.ln!==n)b.nt=24;b.ln=n;if(b.nt>0)b.nt--;draw('hana',0,X-6,Y+1);text(n,X+2,Y-5+(b.nt>0?Math.round(Math.sin(b.nt)*2):0),n===0?hx('#1f7a4a'):n===1?hx('#b05a10'):hx('#b81f3a'),{f:'f12'});};
const drawFoe=(D,dy)=>{const o=D.op,F=D.F;if(o.gone)return;const b=(D.t%190<7&&o.face===0)?1:o.face;let f=b;if(D.say&&D.say.face===6&&D.say.t<D.say.s.length*3)f=(D.say.t>>2)&1?6:0;else if(D.say&&D.say.face!==6)f=D.say.face;if(o.face===5)f=5;const k=clamp(D.L.l*.62+D.L.c*.45+D.L.a*.12+D.L.f*.5,.08,1),br=Math.round(Math.sin(D.t*.05)*1.2),sh=o.sh>0?Math.round(Math.sin(D.t*2.2)*2):f===4?Math.round(Math.sin(D.t*1.4)):0;
  const la=f===7&&!o.out?Math.abs(Math.round(Math.sin(D.t*.32)*2)):0;if(D.rage&&!D.black&&!o.out)AK.glow(W/2+o.x,F.y+dy,66,CS('red:3'),.2+.1*Math.sin(D.t*.12));draw(F.k,f,W/2+o.x+(o.kx||0)+sh,F.y+o.y+(o.ky||0)+br-la+dy,0,D.black?dp(0):dp(k));
  if(f===4&&D.t%30<20){const X=W/2+34+o.x,Y=F.y-14+(D.t%30)/3+dy;rect(X,Y,2,3,CS('cyan:1'));px(X,Y-1,CS('cyan:2'));}if(D.locked==='op')draw('lock',0,W/2,F.y+30+dy);if(o.pill)draw('pill',0,W/2+44,100+dy);if(o.face===5&&!o.out)for(let i=0;i<4;i++){const a=D.t*.12+i*PI/2;out('★',W/2+o.x+Math.cos(a)*36-5,F.y-34+Math.sin(a)*8+o.y+dy,i&1?C.y:C.w);}};
const hpRow=(o,x,y)=>{const m=o.max>14,g=m?7:9;for(let i=0;i<o.max;i++){const on=i<o.hp,c=m?i%16:i,r=m?i/16|0:0;draw('hp',on?0:1,x+c*g,y+r*11+(o.hpt>0&&(on?i===o.hp-1:i===o.hp)?Math.round(Math.sin(o.hpt)*2):0));}};
const isp=n=>n>6?26:n>5?30:34;AK.IX=(i,n)=>(n>6?205:198)-(n-1)*isp(n)/2+i*isp(n)|0;AK.OX=i=>i<3?26+i*32:294+(i-3)*32;
AK.drawDuel=()=>{const D=G.D,t=D.t/60,dy=Math.round(D.dy),me=D.me,op=D.op;Object.assign(AK.light,{c:D.L.c,l:D.L.l,f:D.L.f,a:D.L.a});AK.room(D.F.room,t,dy);if(!op.out||op.y>-200)drawFoe(D,dy);if(D.tw){const k=op.tt=(op.tt||0)+1;if(k<40){const n=k<20?k/2:(40-k)/2;for(let i=-n;i<=n;i++){px(W/2+i,12,C.w);px(W/2,12+i,C.w);}AK.glow(W/2,12,n+4|0,C.y,.7);}}
  AK.table(D.F.room,t,dy);const M=AK.menu,ui=D.ui,m=ui&&ui.mode;
  op.it.forEach((q,i)=>{const X=AK.OX(i),Y=104+dy+(q.t<10?-(10-q.t)*2:0),on=m==='steal'&&M.i===i;if(on)AK.glow(X,Y,20,C.y,.6);draw(q.k,0,X,Y-(on?3:0),0,D.focus||D.black?dp(.3):AK.pal);});
  const sel=b=>(m==='pick'&&M.row===0||m==='target')&&AK.left(D)[M.i]===b||(m==='dir'&&ui.b===b);
  for(const b of D.bx)if(b.hide&&b.opened&&!D.clr)token(D,b,dy);for(const b of D.bx)if(!b.hide&&D.focus!==b)drawBox(D,b,sel(b),dy);
  if(D.horn)for(let i=0;i<2;i++){const on=D.horn.s===(i?1:-1)||D.horn.s===0;if(on&&D.t%20<14)dith(i?196:30,176+dy,158,3,D.horn.s?C.r:C.c,.7);}
  if(D.focus&&!D.focus.hide)drawBox(D,D.focus,0,dy);
  if(D.focus&&D.aimTo&&!D.focus.opened){const u=D.t%24;for(let i=0;i<3;i++){const q=(u/24+i/3)%1,Y=D.aimTo==='op'?112-q*18:176+q*18;draw(D.aimTo==='op'?'up':'dn',0,W/2,Y+dy);}}
  // パンチ
  const g=D.gl;if(g){const P=gkPal(S.eq.g);if(g.k==='op'){const n=Math.ceil(Math.hypot(g.x-g.x0,g.y-g.y0)/6);for(let i=1;i<n;i++)draw('coil',0,lerp(g.x0,g.x,i/n)+Math.sin(i+D.t)*.8,lerp(g.y0,g.y,i/n)+dy);draw(gk('pback'),0,g.x,g.y+dy,0,P);}else{if(g.f>1)for(let i=0;i<40;i++){const a=hash(i,g.f)*PI2,r0=40+g.f*20,r1=r0+60;AK.line(W/2+Math.cos(a)*r0,108+Math.sin(a)*r0*.7,W/2+Math.cos(a)*r1,108+Math.sin(a)*r1*.7,C.w,2);}draw(gk('pfront'),g.f,g.x,g.y+dy,0,P);}}
  if(D.star){const s=D.star,n=12;for(let i=0;i<n;i++){const a=i/n*PI2+.2,r0=16+s.t*3,r1=r0+(14-s.t)*2.4;AK.line(s.x+Math.cos(a)*r0,s.y+Math.sin(a)*r0+dy,s.x+Math.cos(a)*r1,s.y+Math.sin(a)*r1+dy,i&1?C.w:C.y,2);}}
  for(const f of D.fx){if(f.k==='p')f.s>1?rect(f.x,f.y+dy,2,2,CS(f.c)):px(f.x,f.y+dy,CS(f.c));}
  if(D.hurt>0){const k=D.hurt/50;for(let y=0;y<H;y++){const v=Math.abs(y-H/2)/(H/2);for(let x=0;x<W;x+=1){const e=Math.max(v,Math.abs(x-W/2)/(W/2));if(e>.62&&(e-.62)*2.4*k>AK.bay(x,y))px(x,y,CS('red:2'));}}}
  if(D.flash>0){if(D.flash>2)AK.fb.fill(0xffffffff);else dith(0,0,W,H,C.w,.5);}
  if(D.shake>=1&&S.shake)shift(Math.round((Math.random()*2-1)*Math.min(7,D.shake*.6)),Math.round((Math.random()*2-1)*Math.min(5,D.shake*.5)));
  // ---- 文字と数
  if(!op.hideHud){out(D.F.n,6,4,C.w,{f:'f12'});hpRow(op,10,24);if(op.lock)draw('lock',0,W/2+52,60,0);if(op.mir)draw('mirror',0,W/2-46,96+dy);if(op.tk)draw('tick',0,W/2+48,78+dy);}
  hpRow(me,10,206);out('あなた',6,189,C.w);{let x=40;for(const[q,k]of[['pill','まくら'],['mir','鏡'],['tk','券'],['lock','休み']])if(me[q]){out(k,x,189,q==='lock'?C.r:C.c);x+=tw(k)+4;}}
  (D.run.cards||[]).forEach((k,i)=>{const X=6+(i%9)*8,Y=177-(i/9|0)*10;rect(X,Y,7,10,C.o);rect(X+1,Y+1,5,8,CS('gold:2'));rect(X+2,Y+2,3,6,CS('red:3'));});if(me.it.length&&!D.focus&&m!=='dir'&&me.it.length<6)out('道具',AK.IX(0,me.it.length)-39,196,m==='pick'?C.y:C.n);
  {const h=AK.haz(D),n=AK.left(D).length;if(D.bx.length){panel(W-74,3,71,20);draw('fist',0,W-63,13);out(h,W-54,8,C.r);draw('hana',0,W-34,13);out(n-h,W-25,8,C.g);}}
  {const x=W-70,p=D.pwt>0?Math.round(Math.sin(D.pwt)*2):0;out('パンチ',x,189,C.l);out('×'+D.pw,W-7,186+p,D.pw>2?C.r:D.pw>1?C.y:C.w,{al:1,f:'f12'});for(let i=0;i<4;i++){rect(x+i*16,202,14,8,C.o);rect(x+1+i*16,203,12,6,i<D.pw?[C.g,C.y,CS('red:4'),C.r][i]:C.d);if(i<D.pw)rect(x+1+i*16,203,12,1,C.w);}}
  if(!D.focus&&!D.name){const n=me.it.length;if(m!=='dir')me.it.forEach((q,i)=>{const on=(m==='pick'&&M.row===1&&M.i===i)||(ui&&ui.i===i&&m!=='pick'&&m!=='steal'||m==='steal'&&ui.i===i),X=AK.IX(i,n),Y=200-(on?4:0)+(q.t<12?(12-q.t)*3:0);if(on)AK.glow(X,Y,20,C.y,.6);draw(q.k,0,X,Y);});}
  if(m==='pick'){const it=M.row===1&&me.it[M.i];const s=it?AK.ITEMS[it.k][0]+'：'+AK.ITEMS[it.k][1]+(AK.touch?'   もう1度で 使う':''):(Object.keys(D.num).length?'どの箱？  花の数字＝両どなりの パンチの数':'どの箱を 開ける？')+(AK.touch?'   長押し：印':'   X：印');out(s,W/2,171,C.w,{al:.5});}
  if(m==='target')out(ui.k==='lens'?'どの箱を のぞく？':'どの箱を ひっくり返す？',W/2,171,C.c,{al:.5});if(m==='steal')out('どれを うばう？',W/2,171,C.c,{al:.5});
  if(m==='dir'){AK.dim(.5,0,H);AK.drawDir(D,ui);}
  if(D.card&&D.card.t<86){const u=D.card.t,y=u<10?lerp(-60,40,u/10):u>74?lerp(40,-60,(u-74)/12):40;panel(W/2-76,y,152,52,1);out('この6箱の なかみは',W/2,y+7,C.w,{al:.5});for(let i=0;i<6;i++)draw(i<D.card.h?'fist':'hana',0,W/2-55+i*22,y+27+(u>12+i*4?0:30));out('パンチ '+D.card.h+'     花 '+D.card.s,W/2,y+36,C.y,{al:.5});}
  if(D.use){const u=D.use.t,X=W/2,Y=D.use.w==='me'?lerp(190,84,clamp(u/12)):lerp(80,100,clamp(u/12));AK.glow(X,Y,26,C.y,.7);draw(D.use.k,0,X,Y);if(u<26)out((D.use.w==='me'?'':'相手の ')+AK.ITEMS[D.use.k][0],X,Y+20,C.w,{al:.5,f:'f12'});}
  if(D.say&&!D.focus){const s=D.say.s.slice(0,Math.floor(D.say.t/2.4)),w=tw(D.say.s)+14,x=clamp(W/2+30,4,W-w-4),y=74;if(D.say.t%7===1&&s.length<D.say.s.length)AK.sfx('talk',D.say.v*(1+hash(D.say.t,3)*.2));rect(x-1,y-1,w+2,20,C.o);rect(x,y,w,18,CS('white:4'));rect(x,y+16,w,2,CS('white:2'));for(let i=0;i<6;i++)rect(x+16+i,y-6+i,7-i,1,CS('white:4'));text(s,x+7,y+4,CS('ui:1'));}
  if(D.name){const k=D.name.t,x=k<14?lerp(-W,0,k/14):k>80?lerp(0,W,(k-80)/16):0,r=D.run,n=r.win+1;AK.dim(.4,82,34);rect(0,82,W,1,C.b);rect(0,115,W,1,C.b);out(r.endless?'夜ふかし '+n+'人目':r.floor+'階　'+(n===5?'さいごの相手':n+'人目'),W/2+x,86,C.y,{al:.5});out(D.F.n,W/2+x,98,C.w,{al:.5,f:'f12'});}
  if(D.tb&&!D.focus&&m!=='dir'){const k=D.tb.t,a=k<8?lerp(-140,0,k/8):k>40?lerp(0,W,(k-40)/12):0;out(D.tb.w==='me'?'あなたの番':'相手の番',W/2+a,84,D.tb.w==='me'?C.g:C.r,{al:.5,f:'f12',s:2});}
  for(const f of D.fx){if(f.k==='t'){const w=tw(f.s,'f12');rect(W/2-w/2-6,f.y-2,w+12,17,C.o);out(f.s,f.x,f.y,CS(f.c),{al:.5,f:'f12'});}if(f.k==='big'){const z=(f.z||3)+(f.t<4?1:0),X=f.x+(f.t<12?Math.round(Math.random()*4-2):0);out2(f.s,X,f.y,z);}}
};
const out2=AK.out2=(s,x,y,z)=>{const w=tw(s,'f12')*z;x=clamp(x,w/2+4,W-w/2-4);for(const[a,b]of[[-3,0],[3,0],[0,-3],[0,3],[2,2],[-2,2],[2,-2],[-2,-2],[3,4]])text(s,x-w/2+a,y+b,C.o,{f:'f12',s:z});for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]])text(s,x-w/2+a,y+b,CS('red:3'),{f:'f12',s:z});text(s,x-w/2,y,v=>v<.4?C.w:v<.7?C.y:C.y2,{f:'f12',s:z});};
const tmp=new Uint32Array(W*H);const shift=(a,b)=>{const fb=AK.fb;tmp.set(fb);for(let y=0;y<H;y++){const Y=clamp(y+b,0,H-1)*W;for(let x=0;x<W;x++)fb[y*W+x]=tmp[Y+clamp(x+a,0,W-1)];}};
// ---- 画面のきりかえ
const M=AK.menu={i:0,row:0,t:0};G.menuI=()=>M.i;const go=AK.go=(s,o={})=>{if(G.fade)return;G.fade={t:0,to:s,o};};
const SONG={title:'title',gate:'shop',shop:'shop',gacha:'shop',part:'room',room:'room',dress:'room',zou:'room',mode:'title',floor:'title',zukan:'title',end:'end'};
const setS=AK.setS=(s,o={})=>{G.scene=s;M.i=o.i||0;M.row=0;M.t=0;G.st=0;if(SONG[s]){AK.au.play(SONG[s]);AK.au.duck(1);}if(s==='title')AK.tcx=null;if(s==='duel'){if(o.run)G.run=o.run;AK.newDuel(o.st,G.run);}AK.onScene&&AK.onScene(s,o);};
const nav=AK.nav=(I,n)=>{if(I.hv!==undefined&&I.hv<n&&I.hv!==M.i){M.i=I.hv;AK.sfx('cur');}if(I.py){M.i=mod(M.i+I.py,n);AK.sfx('cur');}};
// 押せる場所どうしを、矢印キーの向きで いちばん近い所へ移る
AK.geo=I=>{if(G.st<2)return;const L=AK.hotP||[];if(M.i>=L.length)M.i=Math.max(0,L.length-1);if(I.hv!==undefined&&I.hv!==M.i&&I.hv<L.length){M.i=I.hv;AK.sfx('cur');return;}if(!I.px&&!I.py||!L[M.i])return;const c=q=>[q[0]+q[2]/2,q[1]+q[3]/2],[x,y]=c(L[M.i]);let b=-1,bd=1e9;L.forEach((q,i)=>{if(i===M.i)return;const[a,d]=c(q),dx=a-x,dy=d-y,f=I.px?dx*I.px:dy*I.py,s=Math.abs(I.px?dy:dx);if(f<=2)return;const k=f+s*2.4;if(k<bd){bd=k;b=i;}});if(b>=0){M.i=b;AK.sfx('cur');}};
// 題名のうしろ：伯爵と箱
let tb=null;const titleBg=AK.titleBg=(k=1)=>{const t=G.t/60,c=t%9,f=c>7&&c<7.12||c>7.26&&c<7.34?1.3:0;if(f&&!tb){tb=1;AK.sfx('thunder');}if(!f)tb=null;const s=.5+.12*Math.sin(t*1.3);Object.assign(AK.light,{c:.9*k,l:s*k,f,a:.8*k});AK.room(4,t);const fc=c>7&&c<8.4?7:c>4&&c<4.15?1:c>5&&c<6.4?3:0;draw('haku',fc,AK.hx0||W/2,76+Math.round(Math.sin(t*2)*1.5),0,dp((f?1:.72)*k));AK.table(4,t);};
AK.pbox=(i,x,y,o=0,th)=>{draw('box',o,x,y,0,boxPal(i,0,0,th));draw('crank',(G.t>>3)+i,x+17,y-1);text(i+1,x-2,y+2,CS('brass:0'));};const pbox=AK.pbox;
const sync=D=>{const u=D.ui;if(!u||D.um===u)return;D.um=u;M.i=u.mode==='pick'?clamp(D.pi||0,0,AK.left(D).length-1):0;if(u.mode==='pick')M.row=0;};
// ---- 勝ったとき、負けたとき
// つぎに勝ったときの賞金。前の版から つづけた挑戦でも、いまの賞金より へることはない
AK.next=(r,dg)=>Math.max(r.pot||0,AK.pz(dg?{...r,dg:(r.dg||0)+dg}:r,r.win));
// 夜ふかしで持てる札には かぎりがある
AK.full=r=>!!r.endless&&r.cards.length>=AK.EN.card;
const won=D=>{const r=G.run;D.over=3;r.pot=AK.next(r);r.win++;r.ls=D.st;if(r.mod){S.danger++;if(S.danger>=3)AK.ach('dan3');r.mod=null;}S.reach=Math.max(S.reach,r.win);if(r.endless){S.night=Math.max(S.night||0,r.win);if(r.win>=10)AK.ach('night10');if(r.win>=20)AK.ach('night20');}
  if(r.endless||r.win<5){AK.keepRun(AK.full(r)?'doors':'pick');G.scene='prize';G.st=0;M.i=0;return;}
  const f=r.floor;S.clear=1;G.got={tot:r.pot,un:0};if(f<=5){if(f>=S.floor&&f<5){S.floor=f+1;G.got.un=f+1;}if(f===5)AK.ach('fl5');}else{const u=f-5;if(u>=S.ufl&&u<5){S.ufl=u+1;G.got.un=f+1;}if(f===10)AK.ach('fl10');}S.hr[f]=S.hr[f]??0;
  if(!r.hits)AK.ach('perf');if(r.cont)AK.ach('cont');if(r.pot>=3000)AK.ach('home');S.best=Math.max(S.best,r.pot);AK.earn(r.pot);AK.keepRun(null);go('end');};
// やり直しの値段。いまの賞金と つぎの賞金に合わせて、くり返すたびに 3倍
AK.contCost=r=>{const z=AK.next(r),b=Math.max(.5*(r.pot||0),r.endless?.4*z:Math.max(.2*z,10000*AK.FLM[r.floor-1]*[.06,.1,.16,.26,.4][Math.min(4,r.win)]));return Math.max(100,Math.round(b*3**(r.cont||0)*(1-.2*S.perk[4])/100)*100);};
const lost=D=>{D.over=3;G.scene='lose';G.st=0;M.i=0;const r=G.run;G.cons=Math.round((r.pot||0)*(.1+.1*S.perk[3]));S.bank+=G.cons;G.cost=AK.contCost(r);AK.keepRun(null);};
// 花火：のぼって、ひらいて、落ちる
const fireworks=(t,n)=>{for(let k=0;k<n;k++){const L=110,q=t+k*37,c=Math.floor(q/L),u=q%L,x=36+hash(c,k)*312,y=18+hash(k,c)*62,col=[C.y,CS('pink:2'),C.c,C.g,CS('pump:4'),C.w][Math.floor(hash(c+3,k)*6)];if(u<26){const Y=lerp(150,y,1-(1-u/26)**2);for(let i=0;i<5;i++)px(x,Y+i*2,i<2?C.w:col);continue;}const v=u-26;if(v<3)AK.glow(x,y,26,col,.8);if(v===1&&k%2===0)AK.sfx('drop');if(v>62)continue;const r=30*(1-Math.exp(-v*.07))+4;for(let i=0;i<26;i++){const a=i/26*PI2+c,m=i%2?1:.62,X=x+Math.cos(a)*r*m,Y=y+Math.sin(a)*r*m+v*v*.006;if(v>40&&hash(i,v>>2)>.5)continue;if(v<34)rect(X,Y,2,2,v<12?C.w:col);else px(X,Y,col);if(v<44){for(let q=2;q<8;q+=2)px(X-Math.cos(a)*q,Y-Math.sin(a)*q+q*.4,col);}}}};
const Q=AK.Q={
duel(I){const D=G.D,ui=D.ui;if(I.pause&&!G.fade){AK.drawDuel();G.scene='pause';M.p=M.i;M.i=0;AK.sfx('cur');return;}
  if(ui){const m=ui.mode;sync(D);
    if(m==='pick'){const n=M.row?D.me.it.length:AK.left(D).length;if(I.hvR!==undefined){if(I.hvR!==M.row||I.hvI!==M.i){M.row=I.hvR;M.i=I.hvI;AK.sfx('cur');}}if(I.px&&n){M.i=mod(M.i+I.px,n);AK.sfx('cur');}if(I.py>0&&M.row===0&&D.me.it.length){M.row=1;M.i=Math.min(M.i,D.me.it.length-1);AK.sfx('cur');}if(I.py<0&&M.row===1){M.row=0;M.i=Math.min(M.i,AK.left(D).length-1);AK.sfx('cur');}if(I.back&&M.row===0){const b=AK.left(D)[M.i];if(b){D.pi=M.i;D.act={t:'mark',b};}}else if(I.ok){AK.sfx('ok');if(M.row===0){const b=AK.left(D)[M.i];if(b){D.pi=M.i;D.act={t:'box',b};}}else if(D.me.it[M.i])D.act={t:'item',i:M.i};}}
    else if(m==='target'){const l=AK.left(D);if(I.hvR===0&&I.hvI!==M.i){M.i=I.hvI;AK.sfx('cur');}if(I.px){M.i=mod(M.i+I.px,l.length);AK.sfx('cur');}if(I.back)D.act={t:'x'};else if(I.ok){AK.sfx('ok');D.act={t:'box',b:l[M.i]};}}
    else if(m==='steal'){const n=D.op.it.length;if(I.hvR===2&&I.hvI!==M.i){M.i=I.hvI;AK.sfx('cur');}if(I.px){M.i=mod(M.i+I.px,n);AK.sfx('cur');}if(I.back)D.act={t:'x'};else if(I.ok){AK.sfx('ok');D.act={t:'steal',i:M.i};}}
    else if(m==='dir'){ui.t=(ui.t||0)+1;if(I.hv!==undefined&&I.hv!==M.i&&I.hv<2){M.i=I.hv;AK.sfx('cur');}if(I.py||I.px){M.i=I.py<0||I.px<0?0:1;AK.sfx('cur');}if(I.back){D.act={t:'x'};AK.sfx('cur');}else if(I.ok){AK.sfx('ok');D.act={t:'dir',to:M.i?'me':'op'};}}}
  else if(I.ok)D.skip=12;
  AK.stepDuel(D);for(let i=1;i<S.fast&&!D.ui&&!D.over;i++)AK.stepDuel(D);sync(D);AK.drawDuel();if(D.over===1&&!G.fade)won(D);else if(D.over===2&&!G.fade)lost(D);},
pause(I){AK.drawDuel();AK.dim(.45);AK.hot=[];panel(107,56,170,104);out('ひとやすみ',W/2,63,C.w,{al:.5,f:'f12'});const it=['つづける','もっている札を 見る','題名へ'];nav(I,3);it.forEach((s,i)=>out(s,W/2,84+i*17,i===M.i?C.y:C.w,{al:.5,f:'f12'}));out('あとで つづきから あそべる',W/2,142,C.l,{al:.5});if(I.pause||I.back||(I.ok&&M.i===0)){G.scene='duel';M.i=M.p||0;AK.sfx('cur');}else if(I.ok){AK.sfx('ok');if(M.i===1)AK.openInfo();else go('title');}},
home(I){titleBg(.6);AK.dim(.6);const q=G.got;panel(72,54,240,100);out('賞金を 持ち帰った！',W/2,63,C.w,{al:.5,f:'f12'});out('+'+big(q.tot),W/2,80,C.y,{al:.5,f:'f12',s:2});out('ためた お金 '+big(S.bank),W/2,112,C.l,{al:.5});if(G.st%50<34)out('つぎへ',W/2,134,C.w,{al:.5});for(let i=0;i<30;i++)draw('coin',(G.st>>2)+i&3,hash(i,1)*W,mod(hash(i,2)*260+G.st*2,260)-20);if(I.ok&&G.st>30){AK.sfx('ok');go('title');}},
lose(I){const D=G.D;AK.stepDuel(D);AK.drawDuel();AK.dim(1-Math.min(.6,G.st/50));AK.hot=[];const t=G.st,r=G.run;if(t<60)draw(gk('pside'),0,lerp(-60,W+80,t/60),108,0,gkPal(S.eq.g));if(t<=40)return;
  panel(72,34,240,142);out('はじき出された！',W/2,42,C.r,{al:.5,f:'f12'});out(r.pot?'消えた賞金 '+big(r.pot):'賞金は まだ なかった',W/2,60,C.w,{al:.5});let y=72;if(G.cons){out('ポケットに のこった '+big(G.cons),W/2,y,C.y,{al:.5});y+=12;}out('勝った数 '+r.win,W/2,y,C.l,{al:.5});
  const okC=S.bank-G.cons>=G.cost,L=[['c','ゼンマイを まきなおす'],['r','もういちど 挑戦する'],['t','題名へ']];nav(I,3);L.forEach(([k,s],i)=>{const Y=102+i*20,on=i===M.i;hot(80,Y-2,224,19,1);if(on)rect(78,Y-2,228,18,hx('#3a2452'));out(s,k==='c'?86:W/2,Y+1,k==='c'&&!okC?C.n:on?C.y:C.w,{al:k==='c'?0:.5,f:'f12'});if(k==='c')out(big(G.cost),300,Y+2,okC?C.y:C.r,{al:1});});if(M.i===0)out(okC?'この勝負を はじめから やり直す':'お金が 足りない',W/2,161,okC?C.g:C.r,{al:.5});
  if(I.ok&&t>55&&!G.fade){const k=L[M.i][0];if(k==='c'){if(!okC){AK.sfx('no');return;}S.bank-=G.cons;AK.pay(G.cost);r.cont=(r.cont||0)+1;delete r.sn;AK.sfx('cash');AK.sfx('power');go('duel',{st:D.st,run:r});}else{AK.sfx('ok');if(k==='t')go('title');else if(r.endless)AK.startNight();else AK.startRun(r.floor);}}},
help(I){titleBg(.5);AK.dim(.6);panel(14,6,356,204);const pg=G.hp||0;out(pg?'道具':'あそびかた',W/2,12,C.w,{al:.5,f:'f12'});
  if(!pg){pbox(0,40,44);out('6つの箱の どれかに パンチが入っている。',68,28,C.w);out('1つえらんで、向きを決めて 開ける。',68,40,C.w);draw('up',0,30,68);out('相手に',40,61,C.y,{f:'f12'});out('パンチなら 相手に当たる。そのあと 番が終わる。',86,63,C.w);draw('dn',0,30,88);out('自分に',40,81,C.y,{f:'f12'});out('花なら もう1回、パンチも +1 強くなる。',86,83,C.w);
   draw('hana',0,30,109);out('花の数字は、両どなりに のこっている パンチの数。',40,104,C.c);out('0なら 両どなりは 安全。となりの数と 合わせて 考えよう。',40,116,C.w);draw('fist',0,30,137);out('パンチが なくなったら、新しい箱が くばられる。',40,132,C.w);out('パンチの箱は ときどき ガタッと 動きやすい。',40,144,C.w);draw('hp',0,30,165);out('ゼンマイが 先になくなった方が 負け。',40,160,C.w);out('箱に 印をつけられる（'+(AK.touch?'長押し':'X か 右クリック')+'）。',40,172,C.w);}
  else Object.entries(AK.ITEMS).forEach(([k,[a,b]],i)=>{const x=34+(i%2)*172,y=40+(i>>1)*31;draw(k,0,x,y+6);out(a,x+20,y-6,C.y,{f:'f12'});out(b,x+20,y+8,C.w);});
  out(pg?'もどる':'つぎ：道具',W/2,192,G.t%50<36?C.g:C.l,{al:.5,f:'f12'});if(I.back){G.hp=0;go('title');}else if(I.ok){AK.sfx('cur');if(pg){G.hp=0;go('title');}else G.hp=1;}},
opt(I){titleBg(.6);AK.dim(.6);panel(72,34,240,138);out('設定',W/2,41,C.w,{al:.5,f:'f12'});out(AK.VER,304,42,C.n,{al:1});const it=[['音楽',S.mv],['効果音',S.sv],['はやさ',['','ふつう','はやい','もっと はやい'][S.fast]],['画面のゆれ',S.shake?'あり':'なし'],['全画面',AK.canFull?'切りかえ':'この端末では なし'],['もどる','']];nav(I,6);it.forEach(([a,b],i)=>{const Y=62+i*17,on=M.i===i;if(on){rect(78,Y-1,228,16,hx('#3a2452'));draw('ar',0,84+(G.t>>3&1),Y+6);}out(a,96,Y,on?C.y:C.w,{f:'f12'});if(i<2)for(let k=0;k<10;k++)rect(200+k*9,Y+3,7,8,k<b?C.g:C.m);else out(b,290,Y+1,C.l,{al:1});});if(M.i===2)out('待ち時間が 短くなる。考える時間は 変わらない',W/2,176,C.l,{al:.5});
  const d=I.px||(I.ok&&M.i>1?1:0);if(d){if(M.i===0){S.mv=clamp(S.mv+d,0,10);AK.au.mv=S.mv/10;AK.au.vol();}if(M.i===1){S.sv=clamp(S.sv+d,0,10);AK.au.sv=S.sv/10;AK.au.vol();}if(M.i===2)S.fast=mod(S.fast-1+d,3)+1;if(M.i===3)S.shake=S.shake?0:1;if(M.i===4&&I.ok)AK.canFull&&AK.full();if(M.i===4&&!AK.canFull)AK.sfx('no');else if(M.i<5){AK.sfx('cur');AK.saveNow();}}if(I.back||(I.ok&&M.i===5)){AK.sfx('cur');AK.saveNow();go('title');}},
end(I){const t=G.st,r=G.run,L=r.floor>5?AK.URA:AK.OMOTE,q=G.got;const who=AK.FOE[L[Math.floor(t/150)%5]],u=t%150,y=u<20?lerp(130,0,1-(1-u/20)**2):u>130?lerp(0,130,(u-130)/20):0,rm=who.room;Object.assign(AK.light,{c:1,l:1,f:.2,a:1});AK.room(rm,t/60);if(r.floor%5===0){AK.dim(.62);fireworks(t,r.floor>5?7:4);}draw(who.k,u>40&&u<110?7:0,W/2,who.y+y-Math.abs(Math.round(Math.sin(t*.2)*2)));AK.table(rm,t/60);for(let i=0;i<6;i++){pbox(i,AK.BX(i),AK.BY(i)-12,5);const h=Math.sin(t*.1+i)*3;for(let k=0;k<4;k++)draw('coil',0,AK.BX(i),AK.BY(i)-22-k*6);flower(AK.BX(i),AK.BY(i)-50+h,t+i*5);}
  if(t<170){AK.dim(.45,42,50);out(r.floor===10?'裏屋敷も まるごと 勝ちとった！':r.floor===5?'屋敷を まるごと 勝ちとった！':r.floor+'階を 勝ちぬいた！',W/2,47,C.w,{al:.5,f:'f12'});out('+'+big(q.tot),W/2,63,C.y,{al:.5,f:'f12',s:2});}else out(who.n,W/2,174,C.w,{al:.5,f:'f12'});
  if(q.un)out(q.un+'階が ひらいた！',W/2,188,C.y,{al:.5,f:'f12'});else if(r.floor===5&&!S.ura)out('屋敷の裏口が 見つかった……',W/2,188,C.y,{al:.5});if(t>80&&t%50<34)out('つぎへ',W/2,203,C.w,{al:.5});if(I.ok&&t>80){AK.sfx('ok');go('title');}}};
// 箱のふたがしまるように切りかえる
const curtain=u=>{const h=Math.round(H/2*u),c=CS('red:2'),c2=CS('red:3'),b=CS('brass:4');for(let y=0;y<h;y++)for(let x=0;x<W;x++){const s=((x+y)>>3)%2;px(x,h-1-y+0,s?c:c2);px(x,H-h+y,s?c:c2);}if(h>0){rect(0,h-4,W,4,b);rect(0,H-h,W,4,b);rect(0,h-1,W,1,C.o);rect(0,H-h,W,1,C.o);}};
AK.frame=I=>{G.t++;G.st++;const f=G.fade;AK.hotP=AK.hot||[];AK.hot=[];Q[G.scene](f?{}:I);AK.toast();if(f){f.t++;curtain(f.t<18?(f.t/18)**2:1-((f.t-18)/18)**2);if(f.t===18){AK.sfx('drop');setS(f.to,f.o);}if(f.t>=36)G.fade=null;}};
// 同じゲームを 2 つの画面で開いたときは、あとから開いた方だけを動かす（お金が 食いちがわないように）
Q.stale=I=>{AK.fb.fill(C.o);panel(52,66,280,80,1);out('ほかの画面で 遊んでいます',W/2,78,C.y,{al:.5,f:'f12'});out('記録が まざらないように ここは 止めました',W/2,97,C.w,{al:.5});if(G.st%50<36)out(AK.touch?'さわると こちらで つづける':'Z で こちらで つづける',W/2,122,C.g,{al:.5,f:'f12'});if(I.ok&&G.st>20)AK.boot();};
AK.halt=()=>{if(AK.stale)return;AK.stale=1;G.fade=null;G.toast=[];G.scene='stale';G.st=0;AK.au.play(null);};
AK.boot=()=>{AK.stale=0;G.run=null;G.D=null;AK.loadSave();setS('title');};
}
