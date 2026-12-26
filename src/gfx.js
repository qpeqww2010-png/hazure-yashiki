// 画面：384×216 ドット。1 ドットずつ色を置き、最後にそのまま拡大して見せる

{const W=AK.W=384,H=AK.H=216,fb=AK.fb=new Uint32Array(W*H);
const rgb=AK.rgb=(r,g,b)=>(255<<24|b<<16|g<<8|r)>>>0,hex=AK.hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],hx=AK.hx=h=>rgb(...hex(h));
AK.clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;AK.lerp=(a,b,t)=>a+(b-a)*t;AK.mod=(a,n)=>((a%n)+n)%n;
AK.hash=(x,y,s=0)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1274126177)|0;h=Math.imul(h^h>>>13,1103515245);h=Math.imul(h^h>>>15,2246822519);return((h^h>>>16)>>>0)/4294967296;};
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];AK.bay=(x,y)=>(B4[(y&3)<<2|x&3]+.5)/16;
// 小さな解凍器（deflate）
const inflate=(src,n)=>{const out=new Uint8Array(n);let p=0,o=0,bb=0,bn=0;const bits=k=>{while(bn<k){bb|=src[p++]<<bn;bn+=8;}const v=bb&(1<<k)-1;bb>>>=k;bn-=k;return v;};
  const tree=l=>{const c=new Uint16Array(16),s=new Uint16Array(l.length),f=new Uint16Array(16);for(const v of l)c[v]++;c[0]=0;for(let i=1;i<16;i++)f[i]=f[i-1]+c[i-1];for(let i=0;i<l.length;i++)if(l[i])s[f[l[i]]++]=i;return{c,s};};
  const sym=t=>{let code=0,first=0,idx=0;for(let i=1;i<16;i++){if(!bn){bb=src[p++];bn=8;}code|=bb&1;bb>>>=1;bn--;const c=t.c[i];if(code-c<first)return t.s[idx+code-first];idx+=c;first=first+c<<1;code<<=1;}throw Error('inflate');};
  const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  let last;do{last=bits(1);const ty=bits(2);if(ty===0){bb=bn=0;const L=src[p]|src[p+1]<<8;p+=4;out.set(src.subarray(p,p+L),o);p+=L;o+=L;continue;}let lt,dt;if(ty===1){const a=new Uint8Array(288);a.fill(8,0,144);a.fill(9,144,256);a.fill(7,256,280);a.fill(8,280);lt=tree(a);dt=tree(new Uint8Array(30).fill(5));}else{const nl=bits(5)+257,nd=bits(5)+1,nc=bits(4)+4,cl=new Uint8Array(19),or=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];for(let i=0;i<nc;i++)cl[or[i]]=bits(3);const ct=tree(cl),l=new Uint8Array(nl+nd);let i=0;while(i<nl+nd){const s=sym(ct);if(s<16)l[i++]=s;else{let pv=0,r;if(s===16){pv=l[i-1];r=3+bits(2);}else if(s===17)r=3+bits(3);else r=11+bits(7);while(r--)l[i++]=pv;}}lt=tree(l.subarray(0,nl));dt=tree(l.subarray(nl));}
    for(;;){const s=sym(lt);if(s<256)out[o++]=s;else if(s===256)break;else{const L=LB[s-257]+bits(LX[s-257]),ds=sym(dt),d=DB[ds]+bits(DX[ds]);for(let i=0;i<L;i++,o++)out[o]=out[o-d];}}}while(!last);return out;};
{const A=AK.ART,s=atob(A.z),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);const D=inflate(b,A.n),M=A.m;A.z='';
  AK.spr={};for(const k in M.spr)AK.spr[k]=M.spr[k].map(([x,y,w,h,o])=>({x,y,w,h,d:D.subarray(o,o+w*h)}));
  AK.rooms=M.rooms.map(o=>[0,1,2,3,4].map(k=>D.subarray(o+k*82944,o+(k+1)*82944)));
  AK.font={};for(const f in M.font){AK.font[f]={};for(const c in M.font[f]){const[w,h,o]=M.font[f][c];AK.font[f][c]={w,h,d:D.subarray(o,o+w*h)};}}
  AK.PAL=M.pal.map(([c,n,i,em])=>({c:hex(c),n,i,em}));AK.R={};AK.PAL.forEach((p,i)=>(AK.R[p.n]||=[]).push(i+1));}
// 立体のかたまりの色表。f(色, 材料, 段) で染める
AK.mkpal=f=>{const o=new Uint32Array(256);AK.PAL.forEach((p,i)=>{const c=f&&!p.em?f(p.c,p.n,p.i):p.c;o[i+1]=rgb(...c.map(v=>AK.clamp(Math.round(v),0,255)));});return o;};
AK.white=new Uint32Array(256).fill(0xffffffff);
AK.pal=AK.mkpal();
// ドット絵を置く
AK.blit=(s,x,y,flip,pal)=>{x=Math.round(x);y=Math.round(y);pal=pal||AK.pal;const w=s.w,h=s.h,d=s.d;let X=flip?x-s.x-w:x+s.x,Y=y+s.y;const a=Math.max(0,(AK.cx0||0)-X),b=Math.min(w,(AK.cx1||W)-X),j0=Math.max(0,-Y),j1=Math.min(h,(AK.cy1||H)-Y);if(a>=b)return;for(let j=j0;j<j1;j++){let o=(Y+j)*W+X+a;if(flip){let q=j*w+w-1-a;for(let i=a;i<b;i++,o++,q--){const c=d[q];if(c)fb[o]=pal[c];}}else{let q=j*w+a;for(let i=a;i<b;i++,o++,q++){const c=d[q];if(c)fb[o]=pal[c];}}}};
AK.draw=(n,f,x,y,flip,pal)=>{const s=AK.spr[n];if(!s)throw Error("絵がない "+n);AK.blit(s[(f|0)%s.length],x,y,flip,pal);};
AK.px=(x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<W&&y<H)fb[y*W+x]=c;};
AK.rect=(x,y,w,h,c)=>{x=Math.round(x);y=Math.round(y);const x1=Math.min(W,x+w),y1=Math.min(H,y+h);for(let j=Math.max(0,y);j<y1;j++)for(let i=Math.max(0,x);i<x1;i++)fb[j*W+i]=c;};
AK.dim=(k,y0=0,h=H,x0=0,w=W)=>{k=Math.round(k*16)*16;for(let y=y0;y<y0+h;y++)for(let i=y*W+x0;i<y*W+x0+w;i++){const c=fb[i];fb[i]=(255<<24|((c>>16&255)*k>>8)<<16|((c>>8&255)*k>>8)<<8|(c&255)*k>>8)>>>0;}};
// 網目で半分だけ塗る（すける影や光に使う）。k: 0〜1
AK.dith=(x,y,w,h,c,k)=>{x=Math.round(x);y=Math.round(y);const x1=Math.min(W,x+w),y1=Math.min(H,y+h);for(let j=Math.max(0,y);j<y1;j++)for(let i=Math.max(0,x);i<x1;i++)if((B4[(j&3)<<2|i&3]+.5)/16<k)fb[j*W+i]=c;};
AK.line=(x0,y0,x1,y1,c,w=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);if(w<2)AK.px(x,y,c);else AK.rect(x-(w>>1),y-(w>>1),w,w,c);}};
AK.ring=(cx,cy,r,c,k=1)=>{const n=Math.max(8,Math.ceil(r*6.4));for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r);if(k>=1||AK.bay(x,y)<k)AK.px(x,y,c);}};
// まるい光。網目の濃さで弱くなる
AK.glow=(cx,cy,r,c,k=1)=>{cx=Math.round(cx);cy=Math.round(cy);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const e=1-Math.hypot(x,y)/r;if(e>0&&e*k>AK.bay(cx+x,cy+y))AK.px(cx+x,cy+y,c);}};
// 文字（1 ドットずつの文字だけを使う）
AK.tw=(s,f='f10')=>{let w=0;for(const c of String(s)){const g=AK.font[f][c];w+=g?g.w:c===' '?5:0;}return w;};
AK.text=(s,x,y,c,o={})=>{const F=AK.font[o.f||'f10'];s=String(s);if(o.al)x-=Math.round(AK.tw(s,o.f)*o.al);x=Math.round(x);y=Math.round(y);const k=o.s||1;const pass=(dx,dy,col)=>{let cx=x+dx;for(const ch of s){const g=F[ch];if(!g){cx+=5*k;continue;}for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++)if(g.d[j*g.w+i]){if(k===1)AK.px(cx+i,y+dy+j,typeof col==='function'?col(j/g.h):col);else AK.rect(cx+i*k,y+dy+j*k,k,k,typeof col==='function'?col(j/g.h):col);}cx+=g.w*k;}};
  if(o.o!==undefined){for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,1],[1,-1],[-1,-1]])pass(a,b,o.o);}else if(o.sh!==undefined)pass(1,1,o.sh);pass(0,0,c);};
}
