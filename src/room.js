// 部屋：材料と 4 種類の明るさから、毎コマの灯りで色を決める
{const{W,H,fb,hash,clamp,lerp,rgb,hx,PAL,R}=AK,names=Object.keys(R),B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const raw=n=>R[n].map(i=>PAL[i-1].c);const WL=[null,['#1c0f1c','#3a1728','#5e2234','#84323c','#a9504c','#cc7c68','#eeb490'],['#0e1a2c','#152a40','#1f4054','#2f5a68','#4c7a80','#7ba09a','#b8ccb4'],['#13211f','#1c3630','#2a5040','#3f6e50','#628e64','#93b080','#ccd4a4'],['#0c0c24','#14163a','#1e2352','#2e366c','#465288','#6a7aa6','#a2b0c8']];
const flat=[];const build=rm=>{const o=new Uint32Array(names.length*16),n=new Uint8Array(names.length);names.forEach((k,m)=>{let c=raw(k);if(k==='wall'&&WL[rm])c=WL[rm].map(AK.hex);n[m]=c.length;for(let i=0;i<16;i++)o[m*16+i]=rgb(...c[Math.min(i,c.length-1)]);});return{o,n};};
const cache={};const L=AK.light={c:1,l:1,f:0,a:1,red:0};const skyI=names.indexOf('sky'),ONE=170;
const DT=Float32Array.from(B4,v=>((v+.5)/16-.5)*.62);
const pass=(rm,pl,t,y0,y1,dy)=>{const p=cache[rm]||(cache[rm]=build(rm)),[M,A,C,S,F]=AK.rooms[pl],fl=.92+.08*Math.sin(t*9)+.05*Math.sin(t*23+1)+.04*(hash(t*14|0,2)-.5),kc=L.c*fl/ONE,kl=L.l/ONE,kf=L.f/ONE,ka=L.a/ONE;
  for(let y=y0;y<y1;y++){const Y=y+dy;if(Y<0||Y>=H)continue;for(let x=0,i=y*W,o=Y*W,q=(Y&3)<<2;x<W;x++,i++,o++){const m=M[i];if(m===255)continue;const n=p.n[m];let v=(A[i]*ka+C[i]*kc+S[i]*kl+F[i]*kf)*n+DT[q|x&3];v=v<0?0:v>=n?n-1:v|0;fb[o]=p.o[m*16+v];}}};
const flame=(x,y,t,i)=>{if(L.c<.12)return;const h=5+Math.sin(t*11+i*2.1)*1.2,s=Math.sin(t*7+i)*1.1;const c=[hx('#ff9438'),hx('#ffd664'),hx('#fffbd0')];for(let j=0;j<h;j++){const u=j/h,w=u<.25?1:u<.7?1.6:.6;const X=x+s*u*u;for(let k=-w;k<=w;k++)AK.px(Math.round(X+k),Math.round(y-j),Math.abs(k)<.6&&u<.6?c[2]:u<.65?c[1]:c[0]);}if(L.c>.5)AK.glow(x,y-2,11,c[1],.32*L.c);};
AK.room=(rm,t,dy=0)=>{pass(rm,rm,t,0,H,dy);const M=AK.rooms[rm][0];
  // 窓の外：雨、星、稲光
  for(let i=0;i<150;i++){const x=hash(i,1)*W|0;if(rm===0||rm===3){const y=((hash(i,2)*116+t*170)%116)|0;for(let k=0;k<4;k++){const X=x-(k>>1),Y=y+k;if(X>=0&&Y<H&&M[Y*W+X]===skyI)AK.px(X,Y+dy,hx('#8fb0c8'));}}else if(rm===4){const y=hash(i,2)*112|0;if(M[y*W+x]===skyI&&(hash(i,3)>.3||Math.sin(t*3+i)>0))AK.px(x,y+dy,i%4?hx('#8fb0c8'):0xffffffff);}}
  if(rm===4){for(let y=-17;y<=17;y++)for(let x=-17;x<=17;x++)if(x*x+y*y<=290){const X=231+x,Y=30+y;if(M[Y*W+X]===skyI)AK.px(X,Y+dy,(x*x+y*y>250||Math.hypot(x+5,y+3)<4||Math.hypot(x-6,y-5)<3)?hx('#d8d0c4'):hx('#fff8e0'));}}
  if(rm===1){const lit=L.c>.3;for(let y=72;y<107;y++)for(let x=291;x<338;x++){const u=(107-y)/30,w=1-Math.abs(x-314)/23,n=hash(x>>1,(y+t*46|0)>>1,1)*.35+hash(x>>2,(y+t*30|0)>>2,2)*.5;const v=w*1.25-u*.85+n*.55-.12;AK.px(x,y+dy,!lit?hx('#1a1026'):v>.78?hx('#fffbd0'):v>.6?hx('#ffd664'):v>.44?hx('#ff9438'):v>.32?hx('#e0502c'):hx('#24142c'));}AK.rect(300,103+dy,28,3,hx('#4a2834'));AK.rect(303,100+dy,22,3,hx('#7a463a'));}
  AK.ART.m.pos[rm].forEach(([x,y],i)=>{if((rm===1&&i===5)||(rm===3&&i===2))return;flame(x,y+dy,t,i);});};
AK.table=(rm,t,dy=0)=>pass(rm,5,t,108,H,dy);
}
