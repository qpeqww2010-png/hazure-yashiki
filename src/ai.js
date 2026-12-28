// 考える頭：見えている数字に合う箱の並びを全部ためし、おたがい最善に打つものとして先を読む
{const bits=m=>{let c=0;while(m){m&=m-1;c++;}return c;},ot=w=>w==='me'?'op':'me';
// ゼンマイの値打ち。のこりが少ないほど 1 つが重い
const U=h=>h<=0?-6:3*Math.sqrt(h);AK.U=U;
// w が知っていることに合う並びの一覧。並びは、のこりの箱を 1 ビットずつにした数
AK.worlds=(D,w)=>{const l=AK.left(D),n=l.length,h=AK.haz(D),q=[],cmp=[];
  for(const b of D.bx)if(b.gone&&D.num[b.i]){let a=0;l.forEach((x,j)=>{if(Math.abs(x.i-b.i)===1)a|=1<<j;});if(a)q.push([a,AK.numAt(D,b.i)]);}
  for(const c of D.cons)if(c.w===w){const side=a=>{let k=0,m=0;for(const i of a){const b=D.bx.find(x=>x.i===i);if(!b)continue;if(b.gone)k+=b.k;else m|=1<<l.indexOf(b);}return[k,m];};cmp.push([side(c.cmp[0]),side(c.cmp[1]),c.cmp[2]]);}
  let km=0,kv=0;l.forEach((b,j)=>{if(b.kn[w]){km|=1<<j;if(b.k)kv|=1<<j;}});const o=[],all=[];
  for(let m=0;m<1<<n;m++){if(bits(m)!==h)continue;all.push(m);if((m&km)!==kv)continue;let ok=1;for(const[a,v]of q)if(bits(m&a)!==v){ok=0;break;}for(const[a,b,v]of cmp)if(Math.sign(a[0]+bits(m&a[1])-b[0]-bits(m&b[1]))!==v)ok=0;if(ok)o.push(m);}return o.length?o:all;};
// 箱ごとのパンチの確率
AK.prob=(D,w)=>{const l=AK.left(D),W=AK.worlds(D,w),o={};l.forEach((b,j)=>{let c=0;for(const m of W)c+=m>>j&1;o[b.i]=W.length?c/W.length:0;});return o;};
// 先読みに使う局面。0 が自分（w）、1 が相手。からくり札が効くのは 'me' の側だけ
AK.pos=(D,w)=>{const A=D[w],B=D[ot(w)],l=AK.left(D),H=k=>[AK.hasW(D,w,k)?1:0,AK.hasW(D,ot(w),k)?1:0],yu=H('yubi'),sh=o=>(o.mir?2:0)|(o.pill?1:0);
  return{D,w,l,n:l.length,nb:l.map(b=>{const a=[];l.forEach((q,j)=>{if(Math.abs(q.i-b.i)===1)a.push(j);});return a;}),base:D.base,add:[yu[1]+(B.rev?2:0),yu[0]+(A.rev?2:0)],ishi:H('ishi'),neb:H('nebari'),
    W:AK.worlds(D,w),pw:D.pw,h:[A.hp,B.hp],f:sh(A)|sh(B)<<2|(A.lock?16:0)|(B.lock?32:0)|(A.tk?64:0)|(B.tk?128:0)|(A.neb?1024:0)|(B.neb?2048:0),memo:new Map(),cnt:0};};
const E=(a,b)=>U(a)-U(b);
// パンチが to に当たったあとの局面の値
const punch=(C,op,W,pw,t,to,ha,hb,f,d)=>{let v=to;while(f>>(v*2+1)&1){f&=~(2<<v*2);v=1-v;}if(f>>v*2&1){f&=~(1<<v*2);return next(C,op,W,C.base,t,ha,hb,f,d);}
  let dm=pw+C.add[v];if(C.ishi[v])dm=Math.max(1,dm-1);let h=(v?hb:ha)-dm;if(h<=0&&C.neb[v]&&!(f>>(10+v)&1)){f|=1024<<v;h=1;}if(v)hb=h;else ha=h;if(h<=0)return E(ha,hb);return next(C,op,W,C.base,t,ha,hb,f,d);};
// 番を渡す（もう1回券、南京錠）
const next=(C,op,W,pw,t,ha,hb,f,d)=>{if(f>>(6+t)&1)return val(C,op,W,pw,t,ha,hb,f&~(64<<t),d);const u=1-t;if(f>>(4+u)&1)return val(C,op,W,pw,t,ha,hb,f&~(16<<u),d);return val(C,op,W,pw,u,ha,hb,f,d);};
// 花が出たときに見える数字で、ありうる並びを分ける
const split=(C,op,F,j)=>{const G=[[],[],[]],a=C.nb[j];for(const m of F){let s=0;for(const e of a)if(!(op>>e&1))s+=m>>e&1;G[s].push(m);}return G;};
const val=(C,op,W,pw,t,ha,hb,f,d)=>{const m0=W[0]&~op;if(!m0)return E(ha,hb);let h1=op*31+pw,h2=ha*17+hb+f*7;for(let i=0;i<W.length;i++){h1=Math.imul(h1,31)+Math.imul(W[i]+1,40503)|0;h2=Math.imul(h2,37)+Math.imul(W[i]+1,60493)|0;}h1=Math.imul(h1,31)+(ha*64+hb)*8+pw+t*4099+f*8209+d*65537|0;const key=(h1>>>0)*2097152+((h2^f*131^op*8191^t*77^d*911)&2097151),c=C.memo.get(key);if(c!==undefined)return c;C.cnt++;
  const N=W.length,sg=t?-1:1;let best=-1e9;
  if(d<=0){let mp=0;for(let j=0;j<C.n;j++){if(op>>j&1)continue;let k=0;for(const m of W)k+=m>>j&1;if(k>mp)mp=k;}const dm=mp/N*(pw+C.add[1-t])*.55;const r=E(ha,hb)+sg*dm*3/Math.sqrt(Math.max(1,t?ha:hb))*.7;C.memo.set(key,r);return r;}
  for(let j=0;j<C.n;j++){if(op>>j&1)continue;const v=move(C,op,W,pw,t,ha,hb,f,d,j);if(v[0]*sg>best)best=v[0]*sg;if(v[1]*sg>best)best=v[1]*sg;}
  const r=best*sg;C.memo.set(key,r);return r;};
// 箱 j を [自分に, 相手に] 向けて開けたときの値
const move=(C,op,W,pw,t,ha,hb,f,d,j)=>{const P=[],F=[];for(const m of W)(m>>j&1?P:F).push(m);const N=W.length,p=P.length/N,o2=op|1<<j;let a=0,b=0;
  if(P.length){a+=p*punch(C,o2,P,pw,t,t,ha,hb,f,d-1);b+=p*punch(C,o2,P,pw,t,1-t,ha,hb,f,d-1);}
  if(F.length)for(const q of split(C,o2,F,j))if(q.length){const w=q.length/N;a+=w*val(C,o2,q,Math.min(4,pw+1),t,ha,hb,f,d-1);b+=w*next(C,o2,q,pw,t,ha,hb,f,d-1);}return[a,b];};
const V=(C,o={},d=4)=>val(C,0,o.W||C.W,o.pw||C.pw,0,...C.h,o.f===undefined?C.f:o.f,d);
// いちばん良い開け方。{b, to, p: パンチの確率}
AK.bestMove=(C,d=7)=>{let o=null;for(let j=0;j<C.n;j++){const v=move(C,0,C.W,C.pw,0,...C.h,C.f,d,j);let k=0;for(const m of C.W)k+=m>>j&1;for(const i of[0,1]){const q=v[i]+AK.rnd()*.01;if(!o||q>o.v)o={b:C.l[j],to:i?ot(C.w):C.w,v:q,p:k/C.W.length};}}return o;};
// 道具を使うと、どれだけ得をするか。いちばん得なものを返す
AK.bestItem=(C,need=.3)=>{const D=C.D,o=D[C.w],e=D[ot(C.w)],n=C.n,W=C.W,N=W.length,dp=n>=6?3:4,v0=V(C,{},dp),F=C.f;let best=null;const put=(i,g,b)=>{if(g>need&&(!best||g>best.g))best={it:i,g,b};},grp=f=>{const g=new Map();for(const m of W){const k=f(m);(g.get(k)||g.set(k,[]).get(k)).push(m);}let s=0;for(const q of g.values())s+=q.length/N*V(C,{W:q},dp);return s;},seen={},un=[];for(let j=0;j<n;j++){let k=0;for(const m of W)k+=m>>j&1;if(k&&k<N)un.push(j);}
  o.it.forEach((q,i)=>{const k=q.k;if(seen[k])return;seen[k]=1;
    if(k==='oil'){if(o.hp<o.max)put(i,U(o.hp+1)-U(o.hp)+.4);}
    else if(k==='wkey'){if(D.pw<4)put(i,V(C,{pw:C.pw+1},dp)-v0);}
    else if(k==='lock'){if(!e.lock)put(i,V(C,{f:F|32},dp)-v0);}
    else if(k==='tick'){if(!o.tk)put(i,V(C,{f:F|64},dp)-v0);}
    else if(k==='pill'){if(!o.pill&&!o.mir)put(i,V(C,{f:F|1},dp)-v0);}
    else if(k==='mirror'){if(!o.mir)put(i,V(C,{f:F|2},dp)-v0);}
    else if(k==='lens'){for(const j of un)put(i,grp(m=>m>>j&1)-v0,C.l[j]);}
    else if(k==='horn'){let a=0,b=0;C.l.forEach((x,j)=>{if(x.i<3)a|=1<<j;else b|=1<<j;});put(i,grp(m=>Math.sign(bits(m&a)-bits(m&b)))-v0);}
    else if(k==='card'){for(let j=0;j<n;j++){const A=[],B=[];for(const m of W)(m>>j&1?A:B).push(m^1<<j);let s=0;for(const q2 of[A,B])if(q2.length)s+=q2.length/N*V(C,{W:q2},dp);put(i,s-v0,C.l[j]);}}
    else if(k==='mag'){if(e.it.length)put(i,.75);}});
  return best;};
// 相手（w）の次の一手。かしこさ sm の割合で先読み、のこりは思いつき
AK.think=(D,w='op',sm)=>{const o=D[w],e=D[ot(w)],rs=AK.rnd,l=AK.left(D),any=a=>a[Math.floor(rs()*a.length)];if(sm===undefined)sm=D.rage?Math.max(.75,D.sm):D.sm;
  if(rs()<sm){const C=AK.pos(D,w);if(o.it.length){const q=AK.bestItem(C,.32-.05*Math.max(0,o.it.length-3));if(q)return q;}const m=AK.bestMove(C);return{b:m.b,to:m.to,s:m.p>.98||m.p<.02,p:m.p};}
  // 思いつき：数字を見ずに、のこりの割合だけで決める
  const h=AK.haz(D),kh=l.filter(b=>b.kn[w]&&b.k).length,un=l.filter(b=>!b.kn[w]),P=b=>b.kn[w]?b.k:un.length?(h-kh)/un.length:0,at=k=>o.it.findIndex(q=>q.k===k),ok=()=>rs()<.3+sm*.5;
  if(o.it.length){if(at('oil')>=0&&o.hp<o.max&&ok())return{it:at('oil')};if(at('mag')>=0&&e.it.length&&ok())return{it:at('mag')};if(at('lens')>=0&&un.length>1&&ok())return{it:at('lens'),b:any(un)};if(at('wkey')>=0&&D.pw<4&&ok())return{it:at('wkey')};if(at('lock')>=0&&!e.lock&&ok())return{it:at('lock')};if(at('pill')>=0&&!o.pill&&ok())return{it:at('pill')};if(at('mirror')>=0&&!o.mir&&ok())return{it:at('mirror')};if(at('tick')>=0&&!o.tk&&rs()<.3)return{it:at('tick')};}
  const s=l.slice().sort((a,b)=>P(a)-P(b)+(rs()-.5)*.1),lo=s[0],hi=s[s.length-1];if(P(hi)>.98)return{b:hi,to:ot(w),s:1};if(P(lo)<.02&&lo.kn[w])return{b:lo,to:w,s:1};const b=any(l);return{b,to:P(b)>=.5||rs()<.5?ot(w):w};};
}
