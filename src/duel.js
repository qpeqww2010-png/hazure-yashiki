// 勝負：箱、向き、道具、とくぎ、相棒。流れは「1 コマずつ進む台本」で書く
{const{W,H,clamp,lerp}=AK,PI=Math.PI,G=AK.G,S=AK.save;
let rs=Math.random;AK.seed=f=>rs=f||Math.random;const rnd=(a=1,b)=>b===undefined?rs()*a:a+rs()*(b-a),pick=a=>a[Math.floor(rs()*a.length)],mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rs()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};AK.rnd=rnd;AK.mix=mix;
const wait=function*(n){for(let i=0;i<n;i++)yield;},IK=Object.keys(AK.ITEMS),ot=w=>w==='me'?'op':'me';
const has=(D,w,k)=>(w==='me'?D.run.cards:D.op.cards).includes(k),hd=(r,k)=>(r.hd||[]).includes(k);AK.hasW=has;AK.hd=hd;
const BX=(i,n)=>(n||(G.D?G.D.n:6))===7?49+i*50:57+i*54,BY=(i,n)=>{const c=((n||(G.D?G.D.n:6))-1)/2;return 164-Math.round(Math.cos((i-c)*.42)*7);};AK.BX=BX;AK.BY=BY;
const left=D=>D.bx.filter(b=>!b.gone),haz=D=>left(D).filter(b=>b.k).length;AK.left=left;AK.haz=haz;
AK.capOf=(D,w)=>has(D,w,'bai')?6:4;
// ---- 強さと賞金
AK.lvOf=r=>r.day?r.lv:r.endless?Math.min(10,1+Math.floor(r.win/2)):r.floor||1;
AK.bonus=r=>(r.hm||1)*(1+.03*AK.FURN.filter(f=>S.fu[f[1]]).length+.05*S.zou+(S.pe==='neko'&&S.pt.neko?AK.PART.neko[4](S.pt.neko)/100:0));
AK.pz=(r,w)=>Math.round((r.endless?500*1.6**w:AK.PRIZE[Math.min(4,w)])*(r.mult||1)*AK.bonus(r)/10)*10;
AK.foeCards=(st,r,x=0)=>{const L=AK.LV[AK.lvOf(r)],n=L.c[r.endless?Math.min(4,r.win%5):Math.min(4,r.win)]+x;return mix(Object.keys(AK.CARDS).filter(k=>AK.CARDS[k][3]&&!(k==='maki'&&AK.FOE[st].k==='nabe'))).slice(0,n);};
// 勝負の途中をまるごと書きとめる。閉じて開き直しても、同じ箱、同じゼンマイから つづく。p: これから起きること
const SF=['pill','mir','tk','rev','neb','glue','lock','iy','tate','ren'],BF=['i','k','gone','opened','hide','cut','gold','ch','lie','lz','mk'],DF=['n','load','pw','ph','rage','base','pz','hitme','used','last','turn','mg','bo','clr','fl3'];
const snap=(D,p)=>{if(!AK.keepRun||D.demo)return;const c=w=>{const o=D[w],r={hp:o.hp,it:o.it.map(q=>q.k)};for(const q of SF)if(o[q])r[q]=o[q];return r;},s={st:D.st,w:D.run.win,me:c('me'),op:c('op'),num:D.num,cons:D.cons,p:p||null,bx:D.bx.map(b=>{const r={kn:b.kn};for(const q of BF)if(b[q])r[q]=b[q];return r;})};for(const q of DF)if(D[q])s[q]=D[q];D.run.sn=s;AK.keepRun('duel',D.st);};
const back=(D,s)=>{for(const w of['me','op']){const a=D[w],b=s[w];a.hp=Math.min(a.max,b.hp);a.it=b.it.filter(k=>AK.ITEMS[k]).map(k=>({k,t:99}));for(const q of SF)a[q]=b[q]||0;}for(const q of DF)if(s[q]!==undefined)D[q]=s[q];D.num=s.num;D.cons=s.cons;D.bx=s.bx.map(b=>({k:0,y:0,o:0,rat:0,x:0,ly:0,...b,i:b.i||0,kn:b.kn||{}}));D.pend=s.p;D.res=1;};
AK.newDuel=(st,run)=>{run.cards||=[];run.hd||=[];const F=AK.FOE[st],lv=AK.lvOf(run),L=AK.LV[lv],md=run.mod||null;if(!run.fc||run.fc.st!==st)run.fc={st,c:AK.foeCards(st,run,md==='ca'?2:0)};
  const oc=run.fc.c.slice();if(F.k==='kage')for(const k of run.cards)if(AK.CARDS[k][3]&&!oc.includes(k))oc.push(k);
  const mh=hd(run,'one')?1:Math.max(1,5+S.perk[0]+(run.cards.includes('furo')?2:0)-(hd(run,'hp2')?2:0)),oh=F.hp+L.hp+(run.endless&&run.win>18?Math.floor((run.win-18)/2):0)+(md==='hp'?3:0)+(oc.includes('furo')?2:0),tm=[];if(F.k==='toki')tm.push([14,14,14,14,14,14,13,12,11,10,9][lv]);if(hd(run,'time')||md==='ti')tm.push(10);
  const p=S.pe&&S.pt[S.pe]?{k:S.pe,l:S.pt[S.pe],p:AK.PART[S.pe][4](S.pt[S.pe])/100,a:0,t:0}:null;
  const D=G.D={st,F,run,lv,n:6,op:{hp:oh,max:oh,it:[],face:0,x:0,y:0,sh:0,cards:oc},me:{hp:mh,max:mh,it:[]},bx:[],pw:1,mod:md,sm:hd(run,'gen')?1:Math.min(1,F.sm+(st>4?Math.max(0,lv-6)*.02:(lv-1)*.13)+(run.endless?run.win*.01:0)),used:0,hitme:0,num:{},cons:[],load:0,turn:'me',ui:null,say:null,fx:[],t:0,base:F.k==='nabe'||md==='pw'||hd(run,'hot')||L.b2?2:1,L:{c:1,l:1,f:0,a:1},dy:0,flash:0,over:0,rage:0,ph:1,pz:1,pa:p,tlm:tm.length?Math.min(...tm)*60:0,tl:0};
  const sn=run.sn&&run.sn.st===st&&run.sn.w===run.win&&run.sn.bx?JSON.parse(JSON.stringify(run.sn)):null;if(sn)back(D,sn);else delete run.sn;
  D.go=script(D);return D;};
// ---- 演出の部品
const say=(D,s,n=90,face=6)=>{D.say={s,t:0,n:Math.max(n,s.length*4+30),v:D.F.v,face};};const sayWait=function*(D,s,face){say(D,s,0,face);for(let i=0;i<D.say.n;i++){if(D.skip&&i>8){D.skip=0;break;}yield;}D.say=null;};
const fx=(D,o)=>D.fx.push({t:0,...o}),T=(D,s,c='gold:3',n=70,y=96)=>{D.fx=D.fx.filter(f=>f.k!=='t'||Math.abs(f.y-y)>15);fx(D,{k:'t',x:W/2,y,s,n,c});},burst=(D,x,y,n,cs,sp=2.6)=>{for(let i=0;i<n;i++){const a=rnd(PI*2),v=rnd(.4,sp);fx(D,{k:'p',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.4,n:rnd(26,56)|0,c:cs[i%cs.length],g:.1,s:i%3?1:2});}};
const coins=(D,n,x0,y0,x1,y1)=>{for(let i=0;i<n;i++)fx(D,{k:'c',x0:x0+rnd(-14,14),y0:y0+rnd(-6,6),x1,y1,d:i*2,n:36+i*2});};
const setL=(D,to,sp=.08)=>{D.Lt={to,sp};},paw=(D,s)=>{D.pa.a=40;if(s)AK.sfx(s);};
const hop=function*(D,n=44){for(let i=0;i<n;i++){if(D.skip&&i>10){D.skip=0;return;}yield;}};
// はじめて見る物の説明。1 度だけ出す
const tip=function*(D,k){if(S.tip[k])return;S.tip[k]=1;AK.saveNow();D.tip={k,t:0};AK.sfx('peek');for(let i=0;i<420;i++){D.tip.t++;if(D.skip&&i>30){D.skip=0;break;}yield;}D.tip=null;};
// ---- 数字。うそつき花は 1 つちがう数を見せる
AK.numAt=(D,i)=>D.bx.filter(b=>!b.gone&&Math.abs(b.i-i)===1&&b.k).length;
AK.shown=(D,b)=>{const s=AK.numAt(D,b.i);if(!b.lie)return s;return s===1?(b.lz&&D.bx.filter(q=>!q.gone&&Math.abs(q.i-b.i)===1).length>1?2:0):1;};
AK.conN=(D,c)=>D.bx.filter(b=>!b.gone&&b.k&&c.s.includes(b.i)).length;
// くさりは、となりが開くと外れる
const unlock=D=>{for(const b of left(D))if(b.ch&&D.bx.some(q=>q.gone&&Math.abs(q.i-b.i)===1)){b.ch=0;b.rat=5;AK.sfx('chain');burst(D,BX(b.i),BY(b.i)-18,14,['steel:4','steel:3','steel:5']);}};
const give=(D,w,k)=>{const o=D[w];if(o.it.length>=(w==='me'?8:6))return false;o.it.push({k,t:0});AK.sfx('item');return true;},rk=o=>{let k=pick(IK);if(o.it.filter(q=>q.k===k).length>1)k=pick(IK);return k;};
const deal=function*(D,w,n,first){for(let i=0;i<n;i++){if(!give(D,w,first&&w==='me'&&i===0&&S.perk[2]?'lens':rk(D[w])))break;yield*wait(w==='me'?12:6);}};
const heal=(D,w,n=1)=>{const o=D[w];if(o.hp>=o.max)return false;o.hp=Math.min(o.max,o.hp+n);o.hpt=24;AK.sfx('heal');return true;};
// ---- 箱をくばる
const punchN=(D,n)=>{const k=D.F.k,lv=D.lv;if(D.load===1&&k==='gacha'&&lv===1)return 2;let h=pick(n===7?(lv<8?[3,3,4]:[3,4,4]):lv===1?(k==='gacha'?[2,2,3]:k==='kabo'||k==='came'?[2,3,3]:[2,3,3,4]):lv<4?[2,3,3]:lv<6?[2,3,3,4]:[3,3,4]);if(D.rage)h=Math.max(3,h);if(D.mod==='h')h++;return Math.min(n-2,h);};
const load=function*(D){D.load++;const V=AK.LV[D.lv],k=D.F.k,me=D.me,op=D.op,first=D.load===1,easy=first&&k==='gacha'&&D.lv===1;D.bx=[];D.clr=0;D.num={};D.cons=[];for(const o of[me,op])o.iy=o.tate=o.ren=0;
  const n=D.n=k==='oya'||rs()<(V.n7||0)?7:6,h=punchN(D,n),ks=mix(Array.from({length:n},(_,i)=>i<h?1:0));if(D.pw<D.base)D.pw=D.base;
  for(let i=0;i<n;i++)D.bx.push({i,k:ks[i],y:-60,o:0,kn:{},rat:0,x:0,ly:0});
  if(!easy){if(has(D,'me','kin')||rs()<V.gold)pick(D.bx).gold=1;
    if(rs()<V.ch[0])mix(D.bx).slice(0,1+Math.floor(rs()*V.ch[1])).forEach(b=>b.ch=1);
    const lp=D.mod==='li'||k==='oya'&&D.ph>1?[1,2]:V.lie;if(!hd(D.run,'nonum')&&rs()<lp[0]){const c=D.mod==='li'||k==='oya'?lp[1]:1+Math.floor(rs()*lp[1]);mix(D.bx.filter(b=>!b.k)).slice(0,Math.min(c,n-h-1)).forEach(b=>{b.lie=1;b.lz=rs()<.5;});}}
  for(let f=0;f<20+n*5;f++){D.bx.forEach((b,i)=>{const u=f-i*5;if(u<0)return;const q=Math.min(1,u/12);b.y=-170*(1-q*q);if(u===12){b.y=0;AK.sfx(b.ch?'chain':'drop');D.shake=2;}});yield;}
  const c=f=>D.bx.filter(f).length;D.card={h,s:n-h,n,gold:c(b=>b.gold),ch:c(b=>b.ch),lie:c(b=>b.lie),t:0};D.lies=D.card.lie;AK.sfx('peek');for(let i=0;i<78;i++){D.card.t++;if(D.skip&&i>14){D.skip=0;break;}yield;}D.card.t=200;
  if(D.card.gold)yield*tip(D,'gold');if(D.card.ch)yield*tip(D,'ch');if(D.card.lie)yield*tip(D,'lie');if(n===7)yield*tip(D,'n7');
  // 道具
  if(!hd(D.run,'noit'))yield*deal(D,'me',V.m[first?0:1]+(first?S.perk[1]:0)-(easy?1:0),first);if(has(D,'me','poke'))yield*deal(D,'me',1);
  yield*deal(D,'op',Math.max(0,(easy?0:V.q[first?0:1])+(D.mod==='it'?1:0)+(has(D,'op','poke')?1:0)-(has(D,'me','itazura')?1:0)));if(has(D,'op','itazura')&&me.it.length&&!hd(D.run,'noit')){const q=me.it.pop();T(D,'いたずら：'+AK.ITEMS[q.k][0]+'が 消えた','ui:7');yield*hop(D,40);}
  yield*skill(D);
  // 札と相棒の力
  if(has(D,'me','meki')&&!has(D,'op','maku')){const b=pick(D.bx);b.kn.me=1;b.rat=5;AK.sfx('peek');T(D,'目きき：'+(b.i+1)+'番は '+(b.k?'パンチ':'花'));yield*hop(D,50);}
  if(has(D,'op','meki')&&!has(D,'me','maku')){const b=pick(D.bx);b.kn.op=1;D.op.face=2;yield*wait(18);D.op.face=0;}
  if(has(D,'me','soro')){const q={w:'me',s:[0,1,2],l:'左3つ'};D.cons.push(q);AK.sfx('peek');T(D,'そろばん：左の3箱に パンチは '+AK.conN(D,q)+'つ','cyan:2');yield*hop(D,50);}if(has(D,'op','soro'))D.cons.push({w:'op',s:[0,1,2]});
  const p=D.pa;if(p&&rs()<p.p){if(p.k==='nezu'){const i=Math.floor(rs()*(n-1)),q={w:'me',s:[i,i+1]};D.cons.push(q);paw(D,'chu');T(D,'チュー太：'+(i+1)+'と'+(i+2)+'に パンチは '+AK.conN(D,q)+'つ','cyan:2');yield*hop(D,56);}
    else if(p.k==='hato'&&!hd(D.run,'noit')){const k=rk(me);if(give(D,'me',k)){paw(D,'poppo');T(D,'ポッポが '+AK.ITEMS[k][0]+'を ひろってきた','cyan:2');yield*hop(D,46);}}
    else if(p.k==='kero'&&me.hp<me.max){paw(D,'kero');heal(D,'me');T(D,'ケロ先生：ゼンマイ +1','ui:6');yield*hop(D,46);}}
  // どちらが先か
  const a=has(D,'me','haya'),z=has(D,'op','haya');D.turn=hd(D.run,'late')?'op':a!==z?(a?'me':'op'):D.load%2?'me':'op';};
// ---- 住人のとくぎ（箱が来るたび）
const skill=function*(D){const k=D.F.k,op=D.op,me=D.me;
  if(k==='gacha'&&(D.load>1||D.lv>1)){op.face=2;say(D,'ガチャ、まわすであります！',50);AK.sfx('crank',3);yield*wait(22);AK.sfx('crank',6);yield*wait(20);const r=rs();if(r<.4){const q=rk(op);if(give(D,'op',q))T(D,'ガチャ：'+AK.ITEMS[q][0]+'が 出た！','ui:7');}else if(r<.6&&!op.pill){op.pill=1;AK.sfx('heal');T(D,'ガチャ：まくらが 出た！','ui:7');}else if(r<.75&&heal(D,'op'))T(D,'ガチャ：油が 出た！ ゼンマイ +1','ui:7');else{AK.sfx('no');op.face=4;T(D,'ガチャ：はずれ','ui:4');}yield*hop(D,44);op.face=0;}
  if(k==='came'){if(has(D,'me','maku')){say(D,'む？ まっくろで 見えん！',60,4);yield*hop(D,60);op.face=0;return;}for(let i=0;i<(D.lv>3?2:1);i++){const l=D.bx.filter(b=>!b.kn.op);if(!l.length)break;pick(l).kn.op=1;op.face=2;say(D,'カシャッ',40);D.flash=5;AK.sfx('peek');yield*wait(36);}op.face=3;yield*wait(22);op.face=0;}
  if(k==='buta'){const q=rk(op);op.face=7;say(D,'これも 買うブヒ！',50,7);AK.sfx('coin');yield*wait(24);if(give(D,'op',q))T(D,AK.ITEMS[q][0]+'を 買いこんだ！','ui:7');yield*hop(D,36);op.face=0;}
  if(k==='gabu')for(let i=0;i<(D.lv>8&&D.load===1?2:1)&&me.it.length;i++){const j=Math.floor(rs()*me.it.length),q=me.it[j],x=AK.IX?AK.IX(j,me.it.length):W/2;me.it.splice(j,1);op.face=6;fx(D,{k:'i',i:q.k,x0:x,y0:200,x1:W/2,y1:D.F.y+16,n:22});AK.sfx('swish');yield*wait(22);op.face=7;AK.sfx('bite');D.shake=5;burst(D,W/2,D.F.y+16,12,['gold:3','ui:5','brass:4']);T(D,'ガブリ！ '+AK.ITEMS[q.k][0]+'を 食べられた','ui:7');yield*hop(D,44);op.face=0;}
};
// ---- 箱を開ける。もどり値は、だれに当たったか
const openBox=function*(D,b,to,by){snap(D,{t:'box',w:by,b:b.i,to});const tx=W/2-BX(b.i),ty=(to==='op'?146:158)-BY(b.i),pw=D.pw,me=D.me,op=D.op;D.focus=b;D.aimTo=to;setL(D,{c:.32,l:.42,a:.72,f:0});AK.au.duck(.25);b.top=1;for(let i=1;i<=16;i++){const e=1-(1-i/16)**3;b.x=lerp(0,tx,e);b.ly=lerp(0,ty,e)-Math.sin(i/16*PI)*16;yield;}
  op.face=to==='op'?4:b.k&&b.kn.op?3:to==='me'&&by==='op'?3:2;const clicks=3+Math.floor(rnd(4));for(let i=0;i<clicks;i++){b.cr=(b.cr||0)+1;AK.sfx('crank',i);if(i%2===0)AK.sfx('heart');b.rat=4;yield*wait(clicks-i<3?20:12);}
  if(rs()<.22){AK.sfx('creak');b.o=1;yield*wait(26);b.o=0;AK.sfx('drop');yield*wait(30+rnd(20)|0);}AK.sfx('roll');const sus=34+rnd(38)|0;for(let i=0;i<sus;i++){b.rat=2+i/sus*4;b.trem=1;if(i%26===0)AK.sfx('heart');yield;}b.trem=0;
  AK.sfx('creak');b.o=1;yield*wait(5);b.gone=1;b.opened=1;let who=null;
  if(!b.k){if(!hd(D.run,'nonum'))D.num[b.i]=1;S.stat.flower++;if(b.lie){S.stat.liar=(S.stat.liar||0)+1;if(S.stat.liar>=10)AK.ach('liar');}
    AK.sfx('pon');D.L.l=1.1;setL(D,{c:1,l:1,a:1,f:0});for(const o of[2,3,4,5]){b.o=o;yield;}b.pop='flower';b.pt=0;burst(D,W/2,BY(b.i)+b.ly-24,34,b.lie?['purp:4','purp:3','pink:2','purp:5']:['pink:2','gold:3','cyan:1','ui:5','leaf:4']);for(let i=0;i<46;i++){b.pt++;yield;}
    if(b.gold){if(by==='me'){const q=Math.max(10,Math.round(AK.pz(D.run,D.run.win)*(has(D,'me','kin')?.2:.1)/10)*10);D.run.ex=(D.run.ex||0)+q;S.stat.coin++;if(S.stat.coin>=20)AK.ach('gold');coins(D,9,W/2,BY(b.i)+b.ly-24,20,196);AK.sfx('coin');T(D,'金貨を ひろった！ +'+AK.big(q),'gold:3',70,114);}else T(D,'金貨は 相手が もっていった','ui:4',60,114);}
    if(to===by){const o=D[by];if(by==='me'){D.fl3=(D.fl3||0)+1;if(D.fl3>=3)AK.ach('flow3');}
      if(has(D,by,'iyasi')&&!o.iy&&heal(D,by)){o.iy=1;T(D,(by==='me'?'':'相手の ')+'花のいやし：ゼンマイ +1','ui:6',70,114);}
      let up=1+(D.rage&&by==='op'?1:0);if(by==='me'&&D.pa&&D.pa.k==='hi'&&rs()<D.pa.p){up++;paw(D,'fwoo');T(D,'ボウが あおる！ さらに +1','cyan:2',70,132);}
      op.face=by==='op'?0:2;const cap=AK.capOf(D,by);if(D.pw<cap)D.pw=Math.min(cap,D.pw+up);D.pwt=20;AK.sfx('power');T(D,'ゼンマイが 巻かれた！  パンチ ×'+D.pw);if(by==='op')say(D,pick(D.F.safe),70);
      if(has(D,by,'hane')&&rs()<.5){const k=rk(o);if(give(D,by,k)&&by==='me')T(D,'花ひろい：'+AK.ITEMS[k][0],'cyan:2',70,132);}yield*wait(40);}
    else{op.face=to==='op'?7:0;T(D,'なにも おこらなかった','ui:4',60);yield*wait(34);}}
  else{D.pw=D.base;for(const o of[2,3,4,5]){b.o=o;yield;}
    while(D[to].mir){yield*glove(D,b,to,1,1);D[to].mir=0;AK.sfx('boing');AK.sfx('pon');T(D,'鏡で はね返した！','cyan:2',70,92);burst(D,W/2,to==='op'?70:130,26,['cyan:2','glass:3','ui:5']);if(to==='me')AK.ach('mirror');D.gl=null;yield*wait(16);to=ot(to);D.aimTo=to;}
    const v=D[to],w=ot(to);if(to==='me'&&D.pa&&D.pa.k==='inu'&&rs()<D.pa.p){yield*glove(D,b,to,1,1);D.gl=null;paw(D,'bark');burst(D,W/2,130,26,['brass:4','brass:5','ui:5']);T(D,'ガウが かばってくれた！','cyan:2',80,92);yield*wait(50);}
    else if(v.pill){if(to==='me')AK.ach('guard');AK.sfx('swish');yield*glove(D,b,to,1,1);v.pill=0;AK.sfx('boing');burst(D,W/2,to==='op'?70:120,30,['white:5','white:4','pink:3']);T(D,to==='me'?'まくらで ふせいだ！':'相手は まくらで ふせいだ！','cyan:2',70,92);yield*wait(50);}
    else{let dm=pw,nt=[];if(b.gold){dm++;nt.push('金の箱 +1');}if(has(D,w,'yubi'))dm++;if(D[w].rev){dm+=2;D[w].rev=0;nt.push('しかえし +2');}if(has(D,w,'hono')&&D[w].hp<=2){dm+=2;nt.push('さいごの火 +2');}if(has(D,to,'ishi'))dm=Math.max(1,dm-1);if(has(D,to,'tate')&&!v.tate&&dm>1){v.tate=1;dm=Math.ceil(dm/2);nt.push('鉄の盾で 半分');}
      if(to==='me'){D.hitme++;D.run.hits=(D.run.hits||0)+1;}else S.stat.punch++;if(has(D,to,'kaeshi'))v.rev=1;let n=Math.min(dm,v.hp),nb=0;if(n>=v.hp&&has(D,to,'nebari')&&!v.neb){v.neb=1;n=Math.max(0,v.hp-1);nb=1;}D.last=dm;if(nt.length)T(D,nt.slice(0,2).join('　'),'ui:7',70,132);
      for(let h=0;h<n;h++){yield*glove(D,b,to,0,n-h,h);v.hp--;v.hpt=24;}if(nb){if(!n)yield*glove(D,b,to,0,1,0);T(D,(to==='me'?'':'相手の ')+'ねばり腰：ふみとどまった！','gold:3',80,114);AK.sfx('power');}who=to;
      if(D.F.k==='buta'){if(to==='me'){D.pz=Math.max(.3,D.pz-.15);coins(D,8,40,190,W/2,D.F.y);AK.sfx('coin');T(D,'賞金を うばわれた！','ui:7',70,150);}else{D.pz=Math.min(2,D.pz+.12);coins(D,10,W/2,D.F.y,40,190);AK.sfx('coin');T(D,'貯金が こぼれた！ 賞金アップ','gold:3',70,150);}}
      setL(D,{c:1,l:1,a:1,f:0});if(to==='op'){op.face=5;op.sh=20;say(D,pick(D.F.hit),70,5);}else{op.face=7;AK.sfx('laugh',D.F.v);say(D,pick(D.F.hitme),70,7);}yield*wait(56);}}
  D.gl=null;b.pop=null;for(let i=0;i<10;i++){b.ly+=4+i*2;yield;}b.hide=1;D.focus=null;D.aimTo=null;setL(D,{c:1,l:1,a:1,f:0});AK.au.duck(1);op.face=0;unlock(D);return who;};
// パンチが飛ぶ
const glove=function*(D,b,to,soft,rest,h=0){const y0=BY(b.i)+b.ly-26;if(to==='op'){const x1=W/2+D.op.x+(h%2?7:-7)*(h?1:0),y1=D.F.y-2;AK.sfx('swish');for(let i=1;i<=4;i++){D.gl={k:'op',x:lerp(W/2,x1,i/4),y:lerp(y0,y1,i/4),x0:W/2,y0};yield;}if(soft)return;AK.sfx('punch');D.op.face=5;D.op.kx=h%2?-14:14;D.op.ky=-9;if(!h)D.flash=3;D.shake=9;D.star={x:x1,y:y1,t:0};burst(D,x1,y1,22,['gold:3','ui:5','brass:4','steel:4'],3.6);D.fx=D.fx.filter(f=>f.k!=='big');fx(D,{k:'big',s:pick(AK.PUN&&AK.PUN()||['ドガッ','バキッ','ゴンッ','ボカッ']),x:W/2+(h%2?-84:84),y:34+h*8,n:34});yield*wait(rest>1?5:10);for(let i=0;i<6;i++){D.op.kx*=.7;D.op.ky*=.7;D.gl.y=lerp(y1,y1+22,i/6);yield;}}
  else{AK.sfx('swish');for(let i=0;i<6;i++){D.gl={k:'me',f:i,x:W/2+(h%2?-18:18)*(h?1:0),y:lerp(y0,112,i/5)};if(i<3)yield;yield;}if(soft)return;AK.sfx('punch');AK.sfx('bigp');if(!h)D.flash=4;D.shake=18;D.dy=26;D.hurt=50;yield*wait(3);D.gl=null;D.fx=D.fx.filter(f=>f.k!=='big');fx(D,{k:'big',s:pick(['ドガァン!!','バッコーン!!','ズドォン!!']),x:W/2,y:84,n:40,z:4});burst(D,W/2,120,30,['ui:5','gold:3','red:4'],5);yield*wait(rest>1?9:16);}};
// ---- 道具
const useItem=function*(D,w,idx,tb){snap(D,{t:'item',w,i:idx,...(typeof tb==='number'?{j:tb}:tb?{b:tb.i}:{})});const o=D[w],e=D[ot(w)],it=o.it.splice(idx,1)[0],k=it.k,me=w==='me';AK.sfx('ok');D.use={k,t:0,w};for(let i=0;i<26;i++){D.use.t++;yield;}const c1=me?'cyan:2':'ui:7',N=AK.ITEMS[k][0],t=(s,c=c1,n=80)=>T(D,s,c,n);
  if(k==='lens'){tb.kn[w]=1;AK.sfx('peek');if(me){t(tb.k?'パンチだ！':'花だ',tb.k?'ui:7':'ui:6');yield*wait(56);}else{D.op.face=2;t((tb.i+1)+'番を のぞかれた');yield*wait(34);D.op.face=tb.k?3:0;yield*wait(20);}}
  if(k==='horn'){const L=left(D).filter(b=>b.i<3),R=left(D).filter(b=>b.i>=D.n-3),a=L.filter(b=>b.k).length,c=R.filter(b=>b.k).length;D.cons.push({w,s:[],cmp:[L.map(b=>b.i),R.map(b=>b.i),Math.sign(a-c)]});if(me){AK.sfx('peek');D.horn={s:a>c?-1:a<c?1:0,t:120};t(a>c?'パンチが多いのは 左の3つ':a<c?'パンチが多いのは 右の3つ':'左と右 おなじ数');yield*wait(66);}else yield*wait(30);}
  if(k==='oil'){heal(D,w);t(me?'ゼンマイが 1つ なおった':'相手の ゼンマイが 1つ なおった',me?'ui:6':'ui:7');yield*wait(30);}
  if(k==='wkey'){D.pw=Math.max(D.pw,Math.min(AK.capOf(D,w),D.pw+1));D.pwt=20;AK.sfx('power');t('次のパンチ ×'+D.pw,'gold:3');yield*wait(36);}
  if(k==='lock'){e.lock=1;AK.sfx('lock');t(me?'相手は 1回休み':'つぎは 1回休み！');yield*wait(36);}
  if(k==='pill'){o.pill=1;AK.sfx('heal');t(me?'まくらを かまえた':'相手が まくらを かまえた');yield*wait(30);}
  if(k==='card'){tb.k=tb.k?0:1;AK.sfx('crank',5);tb.rat=8;tb.spin=20;delete tb.kn[ot(w)];if(!has(D,ot(w),'maku'))tb.kn[w]=1;D.cons=D.cons.filter(c=>!c.cmp);t(me?'ひっくり返した：パンチが '+haz(D)+'つに なった':'相手が '+(tb.i+1)+'番を すりかえた！');yield*wait(44);}
  if(k==='mirror'){o.mir=1;AK.sfx('peek');t(me?'鏡を かまえた':'相手が 鏡を かまえた！');yield*wait(30);}
  if(k==='tick'){o.tk=1;AK.sfx('coin');t(me?'この番のあと もう1回':'相手は この番のあと もう1回！');yield*wait(34);}
  if(k==='mag'){if(e.it.length){let j=me?tb??0:0;if(!me){const pr=['mirror','lens','hasami','tick','lock','tama','wkey','pill','card','oil','nori','baku','sai','horn','kuji','mag'];j=e.it.map((q,i)=>[pr.indexOf(q.k),i]).sort((a,b)=>a[0]-b[0])[0][1];}const q=e.it.splice(j,1)[0];o.it.push({k:q.k,t:0});AK.sfx('item');t((me?'うばった！ ':'とられた！ ')+AK.ITEMS[q.k][0],me?'ui:6':'ui:7');}else t('うばう物が ない');yield*wait(40);}
  if(k==='hasami'){AK.sfx('snip');for(let i=0;i<16;i++){tb.rat=4;yield;}AK.sfx('snip');tb.gone=1;tb.opened=1;tb.cut=1;if(!tb.k&&!hd(D.run,'nonum'))D.num[tb.i]=1;for(let i=0;i<12;i++){tb.ly+=3+i*2;yield;}tb.hide=1;burst(D,BX(tb.i),BY(tb.i)-14,18,tb.k?['red:3','red:4','ui:5']:['pink:2','gold:3','ui:5']);t((me?'':'相手が ')+(tb.i+1)+'番を すてた：'+(tb.k?'パンチだった':'花だった'));unlock(D);yield*wait(46);}
  if(k==='tama'){const s=left(D).filter(b=>Math.abs(b.i-tb.i)<2).map(b=>b.i),q={w,s};D.cons.push(q);AK.sfx('peek');if(me)t(s.map(i=>i+1).join('と')+'に パンチは '+AK.conN(D,q)+'つ');else t('相手が 水晶玉を のぞいた');yield*wait(56);}
  if(k==='nori'){e.glue=2;AK.sfx('glue');t(me?'相手の道具が ベタベタに なった':'道具が ベタベタで 使えない！');yield*wait(44);}
  if(k==='baku'){AK.sfx('punch');D.shake=8;D.flash=3;burst(D,W/2,me?D.F.y+20:150,34,['gold:3','red:4','ui:5','red:3'],4);const g=[e.mir&&'鏡',e.pill&&'まくら',e.tk&&'券'].filter(q=>q);e.mir=e.pill=e.tk=0;t(g.length?g.join('と')+'を 吹きとばした！':'なにも なかった');yield*wait(46);}
  if(k==='sai'){AK.sfx('roll');const l=left(D);for(let i=0;i<40;i++){l.forEach((b,j)=>{b.rat=5;b.ly=-Math.abs(Math.sin(i*.3+j))*8;});yield;}const ks=mix(l.map(b=>b.k));l.forEach((b,i)=>{b.k=ks[i];b.kn={};b.mk=0;b.ly=0;});D.cons=[];AK.sfx('drop');t('箱が まぜなおされた！');yield*wait(40);}
  if(k==='kuji'){AK.sfx('roll');yield*wait(26);const r=rs();if(r<.12){AK.sfx('win');heal(D,w,2);t('大吉！ ゼンマイ +2','gold:3',90);}else if(r<.37){t('中吉！ 道具を 2つ','gold:3',90);yield*wait(10);for(let i=0;i<2;i++){give(D,w,rk(o));yield*wait(10);}}else if(r<.62){if(rs()<.5)o.mir=1;else o.pill=1;AK.sfx('heal');t(o.mir?'吉：鏡が 出た':'吉：まくらが 出た','cyan:2',90);}else if(r<.82){D.pw=Math.max(D.pw,Math.min(AK.capOf(D,w),D.pw+1));D.pwt=20;AK.sfx('power');t('小吉：パンチ ×'+D.pw,'cyan:2',90);}else if(o.hp>1){o.hp--;o.hpt=24;AK.sfx('punch');D.shake=8;t('凶…… ゼンマイ -1','ui:7',90);}else{AK.sfx('no');t('凶…… でも ふみとどまった','ui:4',90);}yield*wait(60);}
  if(has(D,w,'mott')&&rs()<1/3&&give(D,w,k)){t((me?'もったいない：':'相手の もったいない：')+N+'が もどった','gold:3');yield*wait(24);}
  D.use=null;};
// 停電：灯りが消えて、箱がまざる
const blackout=function*(D){say(D,D.F.k==='haku'?'ククク…… 灯りを けそう':D.F.k==='kabo'?'おや 停電で ございます':'む、停電か',60,3);yield*wait(50);D.say=null;AK.sfx('dark');AK.au.duck(.1);for(let i=0;i<10;i++){D.L.c=D.L.l=D.L.a=1-i/10;yield;}D.black=1;yield*wait(20);for(let i=0;i<7;i++){AK.sfx('drop');yield*wait(6+rnd(5)|0);}const l=left(D),ks=mix(l.map(b=>b.k));l.forEach((b,i)=>{b.k=ks[i];b.kn={};b.mk=0;});D.cons=[];AK.sfx('thunder');D.L.f=1.2;yield*wait(5);D.L.f=0;yield*wait(8);D.L.f=.9;yield*wait(4);D.L.f=0;D.black=0;for(let i=0;i<14;i++){D.L.c=D.L.l=D.L.a=i/13;yield;}AK.au.duck(1);T(D,'箱が まぜられた！','ui:7',80);yield*wait(46);};
// ---- 自分の番：画面からの入力を待つ
const ask=function*(D){while(!D.act){if(D.tlm){if(--D.tl<=0){D.ui=null;return{t:'out'};}if(D.tl%60===0)AK.sfx(D.tl<=240?'tock':'tick');}yield;}const a=D.act;D.act=null;return a;};
const AIM=['lens','card','hasami','tama'];
const myTurn=function*(D){const me=D.me,op=D.op,no=s=>{AK.sfx('no');T(D,s,'ui:4',60);};op.face=2;if(has(D,'me','maki')&&D.pw<2){D.pw=2;D.mg='me';D.pwt=20;}D.tl=D.tlm;D.act=null;
  for(;;){snap(D);D.ui={mode:'pick'};const a=yield*ask(D);if(a.t==='out')return yield*late(D);if(a.t==='mark'){a.b.mk=((a.b.mk||0)+1)%3;AK.sfx('cur');continue;}
    if(a.t==='item'){const k=me.it[a.i].k;let tb=null;if(me.glue){no('ベタベタで 使えない（あと '+me.glue+'回）');continue;}
      if((k==='lens'||k==='tama'||k==='horn')&&has(D,'op','maku')){no('相手の 黒めがねで のぞけない');continue;}
      if(AIM.includes(k)){if(k==='hasami'&&left(D).length<2){no('のこり1つは すてられない');continue;}D.ui={mode:'target',k,i:a.i};const q=yield*ask(D);if(q.t==='out')return yield*late(D);if(q.t!=='box')continue;tb=q.b;if(k==='lens'&&tb.kn.me){no('その箱は もう わかっている');continue;}}
      else if(k==='mag'){if(!op.it.length){no('相手は 道具を もっていない');continue;}D.ui={mode:'steal',i:a.i};const q=yield*ask(D);if(q.t==='out')return yield*late(D);if(q.t!=='steal')continue;tb=q.i;}
      else if(k==='oil'&&me.hp>=me.max){no('ゼンマイは 満タン');continue;}else if((k==='wkey'&&D.pw>=AK.capOf(D,'me'))||(k==='lock'&&op.lock)||(k==='pill'&&me.pill)||(k==='mirror'&&me.mir)||(k==='tick'&&me.tk)||(k==='nori'&&op.glue)||(k==='baku'&&!op.mir&&!op.pill&&!op.tk)){no('いまは つかえない');continue;}
      D.ui=null;D.used++;D.run.used=(D.run.used||0)+1;if(D.used>=5)AK.ach('item5');yield*useItem(D,'me',a.i,tb);if(!haz(D)||me.hp<=0)return false;continue;}
    if(a.t==='box'){if(a.b.ch){no('くさりで 開かない。となりを 開けると 外れる');a.b.rat=4;AK.sfx('chain');continue;}D.ui={mode:'dir',b:a.b};const q=yield*ask(D);if(q.t==='out')return yield*late(D);if(q.t!=='dir')continue;D.ui=null;const b=a.b,hit=yield*openBox(D,b,q.to,'me');return again(D,'me',b,q.to,hit);}}};
const late=function*(D){D.ui=null;AK.sfx('bell');D.shake=6;T(D,'時間ぎれ！','ui:7',80);yield*wait(56);return false;};
// 閉じる前に始まっていたことを、そのままやり直す
const redo=function*(D,p){const b=p.b===undefined?null:D.bx.find(q=>q.i===p.b),w=p.w;if(p.t==='item'){if(D[w].it[p.i])yield*useItem(D,w,p.i,p.j===undefined?b:p.j);return true;}if(!b||b.gone)return false;const hit=yield*openBox(D,b,p.to,w);return again(D,w,b,p.to,hit);};
// 番がつづくか：自分に花、または二段うち
const again=(D,w,b,to,hit)=>{if(!b.k)return to===w;if(hit===ot(w)&&has(D,w,'ren')&&!D[w].ren&&haz(D)&&D[ot(w)].hp>0){D[w].ren=1;T(D,(w==='me'?'':'相手の ')+'二段うち！ もう1回','gold:3',70);AK.sfx('power');return true;}return false;};
// ---- 相手の番
const foeTurn=function*(D){const op=D.op;op.face=2;if(has(D,'op','maki')&&D.pw<2){D.pw=2;D.mg='op';D.pwt=20;}if(rs()<.5)say(D,pick(D.F.think),64,2);yield*wait(34+rnd(26)|0);for(let g=0;g<12;g++){const a=AK.think(D);if(a.it!==undefined){op.face=3;yield*useItem(D,'op',a.it,a.b);if(!haz(D)||op.hp<=0)return false;op.face=2;yield*wait(12);continue;}
    if(a.s&&a.to==='me'){op.face=3;if(rs()<.75){say(D,pick(D.F.think2),56,3);yield*wait(46);}}D.say=null;const hit=yield*openBox(D,a.b,a.to,'op');return again(D,'op',a.b,a.to,hit);}return false;};
// パンチがなくなったら、のこりは全部花。まとめて開けて次の箱へ
const clear=function*(D){const l=left(D);D.say=null;T(D,'パンチは もうない！ 新しい箱を くばるよ','ui:6',86,171);yield*wait(18);for(const b of l){b.gone=1;b.opened=1;b.ch=0;b.o=5;b.pop='flower';b.pt=0;AK.sfx('pon');burst(D,BX(b.i),BY(b.i)-30,10,['pink:2','gold:3','ui:5']);for(let i=0;i<6;i++){l.forEach(q=>{if(q.pop)q.pt++;});yield;}}for(let i=0;i<34;i++){l.forEach(q=>q.pt++);yield;}for(let i=0;i<10;i++){D.bx.forEach(b=>{b.ly+=3+i*2;});D.clr=1;yield;}};
// ---- 勝負の台本
const script=function*(D){const F=D.F,k=F.k,run=D.run,me=D.me,op=D.op,last=!run.endless&&run.win===4,song=k==='oya'?'last':last?'boss':D.st>4?'ura':'duel';let ag=false;
  if(D.res){D.L={c:0,l:0,f:0,a:.25};setL(D,{c:1,l:1,a:1,f:0},.06);AK.au.play(song);yield*wait(24);T(D,'つづきから','ui:6',70);yield*wait(50);}
  else{S.stat.duel++;D.L={c:0,l:0,f:0,a:.25};op.y=130;op.hideHud=1;yield*wait(20);AK.sfx('thunder');D.L.f=1.3;yield*wait(5);D.L.f=.1;yield*wait(7);D.L.f=1;yield*wait(4);D.L.f=0;setL(D,{c:1,l:1,a:1,f:0},.05);for(let i=0;i<34;i++){const u=i/33;op.y=130*(1-u)**2-Math.sin(u*PI)*10;yield;}
  for(const w of['me','op'])if(has(D,w,'makura'))D[w].pill=1;AK.sfx('boing');op.y=0;op.face=7;AK.sfx('laugh',F.v);AK.au.play(song);D.name={t:0};yield*wait(98);op.hideHud=0;op.face=0;
  if(!S.ot[k]||S.beat[D.st]<3)for(const s of F.in)yield*sayWait(D,s,6);S.ot[k]=1;
  if(k==='gacha'&&S.seen<2){for(const s of['6つの箱に パンチが かくれてます','相手か 自分に向けて 開けます','自分に向けて 花が出たら もう1回！','しかも パンチが 1段 強くなる！','花の数字は 両どなりのパンチの数','数字で 安全な箱を 見やぶるのです','道具は 番のあいだ 何個でも使えます','では 勝負であります！'])yield*sayWait(D,s,6);S.seen=2;AK.saveNow&&AK.saveNow();}
  op.face=0;if(op.cards.length){D.fcp={t:0};AK.sfx('swish');for(let i=0;i<200;i++){D.fcp.t++;if(D.skip&&i>20){D.skip=0;break;}yield;}D.fcp=null;}
  for(const w of['me','op'])if(has(D,w,'sente')){const e=D[ot(w)];if(e.hp>1){T(D,w==='me'?'先制の一発！':'相手の 先制の一発！',w==='me'?'gold:3':'ui:7',70);AK.sfx('punch');D.shake=10;D.flash=3;burst(D,W/2,w==='me'?F.y:150,26,['gold:3','red:4','ui:5'],4);if(w==='me'){op.face=5;op.sh=14;}else D.hurt=36;e.hp--;e.hpt=24;yield*wait(50);op.face=0;}}}
  while(me.hp>0&&op.hp>0){
    if(k==='haku'&&!D.rage&&op.hp<=Math.ceil(op.max/2)){D.rage=1;op.face=7;AK.sfx('laugh',F.v);D.shake=10;yield*sayWait(D,'本気の パンチを 見せてやろう！',7);D.pw=Math.max(D.pw,Math.min(4,D.pw+1));D.pwt=20;AK.sfx('power');}
    if(k==='oya'){const p=op.hp<=Math.ceil(op.max/3)?3:op.hp<=Math.ceil(op.max*2/3)?2:1;if(p>D.ph){D.ph=p;op.face=7;AK.sfx('laugh',F.v);AK.sfx('thunder');D.shake=16;D.flash=4;yield*sayWait(D,p===2?'第2の すがた！ うその花園じゃ':'第3の すがた！ 灯りよ 消えよ',7);if(p===3){D.base=2;D.pw=Math.max(2,D.pw);D.rage=1;}}}
    const pd=D.pend,rz=D.res&&haz(D);D.pend=null;D.res=0;if(pd||rz){if(pd)D.turn=pd.w;ag=true;}else if(!haz(D)){if(left(D).length)yield*clear(D);yield*load(D);D.bo=0;ag=false;}
    {const dk=hd(run,'dark')||k==='oya'&&D.ph>2,q=dk?1:D.mod==='bo'?.7:k==='kabo'?(D.load>1||D.lv>1?.34:0):k==='haku'?.3:0;if(q&&!pd&&!rz&&!D.bo&&left(D).length>3&&rs()<q){D.bo=1;yield*blackout(D);}}
    const w=D.turn,o=D[w];if(!ag&&o.lock){o.lock=0;T(D,w==='me'?'南京錠で うごけない！':'相手は 南京錠で うごけない！','steel:5',80);AK.sfx('lock');D.locked=w;yield*wait(64);D.locked=null;D.turn=ot(w);continue;}
    if(!ag)D.fl3=0;if(D.mg&&D.mg!==w){if(D.pw===2)D.pw=D.base;D.mg=0;}D.tb={w,t:0};if(w==='me'&&!ag)AK.sfx('ok');ag=pd?yield*redo(D,pd):w==='me'?yield*myTurn(D):yield*foeTurn(D);D.ui=null;const go=haz(D)&&me.hp>0&&op.hp>0;if(!ag&&o.glue)o.glue--;if(!ag&&o.tk&&go){o.tk=0;ag=true;T(D,'もう1回券！','gold:3',60);AK.sfx('coin');yield*wait(36);}if(!ag)D.turn=ot(w);yield*wait(12);}
  D.ui=null;D.say=null;AK.au.play(null);AK.au.duck(1);
  if(op.hp<=0){op.face=5;yield*sayWait(D,pick(F.lose),5);AK.sfx('boing');yield*wait(10);D.shake=14;AK.sfx('fly');op.out=1;let vy=-3;for(let i=0;i<46;i++){vy-=.55;op.y+=vy;op.x+=Math.sin(i*.5)*1.4;if(i<20)burst(D,W/2+op.x,F.y+60+op.y,2,['smoke:2','smoke:3','brass:4'],1.4);yield;}D.tw=1;yield*wait(56);AK.sfx('win');S.beat[D.st]++;S.stat.win++;AK.ach('win1');if(!D.hitme)AK.ach('nohit');if(!D.used)AK.ach('noitem');if(D.last>=4)AK.ach('x4');if(AK.ACH[k])AK.ach(k);if(hd(run,'one')&&run.win>=2)AK.ach('one');D.over=1;yield*wait(40);}
  else{op.face=7;AK.sfx('laugh',F.v);D.out=1;setL(D,{c:.15,l:.15,a:.4,f:0},.03);AK.sfx('lose');yield*sayWait(D,pick(F.win),7);yield*wait(30);D.over=2;}for(;;)yield;};
AK.stepDuel=D=>{D.t++;if(D.Lt){let far=0;for(const k in D.Lt.to){const d=D.Lt.to[k]-D.L[k];D.L[k]+=d*D.Lt.sp;far=Math.max(far,Math.abs(d));}if(far<.01)D.Lt=null;}D.go.next();if(D.skip>0)D.skip--;if(D.say){D.say.t++;if(D.say.t>D.say.n)D.say=null;}
  for(const f of D.fx){f.t++;if(f.k==='p'){f.vy+=f.g;f.x+=f.vx;f.y+=f.vy;}}D.fx=D.fx.filter(f=>f.t<f.n);if(D.shake>0)D.shake=Math.max(0,D.shake-.7);if(D.flash>0)D.flash--;if(D.hurt>0)D.hurt--;D.dy=Math.abs(D.dy)>.6?D.dy*-.72:0;if(D.star&&++D.star.t>14)D.star=null;if(D.pwt>0)D.pwt--;if(D.card)D.card.t++;if(D.name&&++D.name.t>96)D.name=null;if(D.tb&&++D.tb.t>52)D.tb=null;if(D.horn&&--D.horn.t<=0)D.horn=null;for(const o of[D.me,D.op]){if(o.hpt>0)o.hpt--;for(const q of o.it)q.t++;}if(D.op.sh>0)D.op.sh--;if(D.pa){D.pa.t++;if(D.pa.a>0)D.pa.a--;}
  for(const b of D.bx){if(b.spin>0)b.spin--;if(b.rat>0&&!b.trem)b.rat-=.35;}
  // ときどき箱が動く。パンチの箱は 2 倍動きやすい
  if(D.ui&&D.ui.mode==='pick'&&D.t%110===0&&rs()<.75){const l=left(D),w=l.map(b=>b.k?2:has(D,'me','gata')?0:1),s=w.reduce((a,b)=>a+b,0);let r=rs()*s;for(let i=0;i<l.length;i++){r-=w[i];if(r<=0){l[i].rat=5;AK.sfx('rattle');break;}}}};
}
