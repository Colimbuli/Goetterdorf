/* ============ WESEN UND BAUWERKE: aus Formen zusammengesetzt, dann umrandet ============ */
function formMaler(bb,hh,s,vx=0,vy=0,leer=9,randF=3){const g=new Uint8Array(bb*hh).fill(leer),set=(x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<bb&&y<hh)g[y*bb+x]=c};
 const E=(x,y,a,b,c)=>{x=(x+vx)*s;y=(y+vy)*s;a=Math.max(.8,a*s);b=Math.max(.8,b*s);for(let j=Math.floor(y-b);j<=y+b;j++)for(let i=Math.floor(x-a);i<=x+a;i++)if(((i+.5-x)/a)**2+((j+.5-y)/b)**2<=1)set(i,j,c)};
 const L=(x1,y1,x2,y2,r,c)=>{const n=Math.ceil(Math.hypot(x2-x1,y2-y1)*s)+1;for(let i=0;i<=n;i++)E(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,r,r,c)};
 const B=(x,y,w_,h,c)=>{x+=vx;y+=vy;for(let j=Math.round(y*s);j<Math.round((y+h)*s);j++)for(let i=Math.round(x*s);i<Math.round((x+w_)*s);i++)set(i,j,c)};
 const T=(p,c)=>{const q=p.map((v,i)=>(v+(i%2?vy:vx))*s),f=(a,b,x,y)=>(q[b]-q[a])*(y-q[a+1])-(q[b+1]-q[a+1])*(x-q[a]);for(let y=Math.floor(Math.min(q[1],q[3],q[5]));y<=Math.max(q[1],q[3],q[5]);y++)for(let x=Math.floor(Math.min(q[0],q[2],q[4]));x<=Math.max(q[0],q[2],q[4]);x++){const a=f(0,2,x+.5,y+.5),b=f(2,4,x+.5,y+.5),d=f(4,0,x+.5,y+.5);if(a>=0&&b>=0&&d>=0||a<=0&&b<=0&&d<=0)set(x,y,c)}};
 const rand=()=>{const k=g.slice();for(let y=0;y<hh;y++)for(let x=0;x<bb;x++)if(k[y*bb+x]===leer&&((x&&k[y*bb+x-1]!==leer)||(x<bb-1&&k[y*bb+x+1]!==leer)||(y&&k[y*bb+x-bb]!==leer)||(y<hh-1&&k[y*bb+x+bb]!==leer)))g[y*bb+x]=randF};
 return{E,L,B,T,rand,set,g}}
const dingCache=new Map();
function dingBild(d,P,pk,fr){const st=d.fertig?1:d.stufe<.5?0:.5,key=[pk,d.art,d.form,d.gr,d.zug,st,d.fertig?1:Math.round(d.stufe*6),fr].join();let c=dingCache.get(key);if(c)return c;if(d.art==='bau'&&BAUFORM[d.form])return formBild({f:d.form,id:d.id,st:1,p:d.fertig?1:d.stufe},P,pk,[.45,.65,.85][d.gr-1],d.fertig?fr:0);if(dingCache.size>300)dingCache.clear();
 const bau=d.art==='bau',s=bau?[.5,.85,1.25][d.gr-1]:[.55,.85,1.25][d.gr-1],vx=!bau&&d.zug.includes('feuer')?6:0,vy=d.zug.includes('krone')||d.zug.includes('hoerner')?bau?4:9:0,bb=Math.ceil((37+vx)*s),hh=Math.ceil(((bau?46:33)+vy)*s),m=formMaler(bb,hh,s,vx,vy),{E,L,B,T,rand,set,g}=m,z=x=>d.zug.includes(x),px=(x,y,c)=>set(Math.round((x+vx)*s),Math.round((y+vy)*s),c);
 if(!bau&&!d.fertig){if(d.form==='fisch'){E(12,24,4,2,0);E(22,28,3,1.5,0);rand()}else if(!st){for(const[x,y]of[[6,30],[13,26],[20,29],[27,24]]){E(x,y,2.4,1.8,4);L(x-2,y-3,x-2,y-3,.6,2);L(x,y-4,x,y-4,.6,2);L(x+2,y-3,x+2,y-3,.6,2)}}else{E(18,28,13,5,4);E(18,26,10,3,1);E(18,21,5,7,0);rand();px(16,18,2);px(20,22,2);px(17,24,2)}}
 else if(!bau){const f=fr?3:0;let kx=7,ky=9;
  if(d.form==='drache'){L(25,22,33,15,1.8,2);T([33,11,36,16,31,16],2);L(14,26,13,31,1.6,2);L(23,26,24,31,1.6,2);E(18,22,9,6,2);E(16,24,6,3.5,1);L(12,19,9,11,2.6,2);E(8,9,4.5,3.6,2);E(4,10.5,3,2.2,2);T([20,16,23,13,25,17],3);T([15,17,17,13,19,17],3);if(!z('hoerner'))L(10,6,13,3,.9,1);ky=8}
  else if(d.form==='vogel'){L(17,26,17,31,.8,2);L(21,26,21,31,.8,2);T([24,18,34,14+f,33,21],2);E(18,20,8,6,1);E(10,12,5,4.6,1);T([6,10,6,14,1,13],0);T([14,17,27,16,22,26-f],2);kx=10;ky=11}
  else if(d.form==='vierbeiner'){L(26,17,32,11+f,1.4,2);for(const x of[11,15,23,27])L(x,24,x-(fr&&x%2?1:0),31,1.6,2);E(19,20,10,5.6,1);L(12,18,9,12,3,1);E(8,11,5,4,1);E(4,12.5,2.6,2.2,0);T([8,8,9,3,11,8],2);T([11,8,13,4,13,9],2);kx=8;ky=10}
  else if(d.form==='schlange'){for(let i=0;i<=40;i++)E(8+i*.62,27+Math.sin(i*.32+(fr?.8:0))*3.2,2.6,2.6,i%6<3?2:1);L(8,26,8,15,2.8,2);E(7,12,4.6,3.6,2);L(3,13,0,13,.6,3);kx=7;ky=11}
  else if(d.form==='geist'){E(17,14,10,10,0);B(7,14,20,12,0);for(const x of[9,16,23])E(x+(fr?1:0),26,3.4,4,0);E(17,24,5,2,1);kx=14;ky=12}
  else if(d.form==='riese'){B(11,24,5,8,2);B(20,24,5,8,2);B(9,13,18,12,1);L(8,15,5,23-f,2.4,0);L(28,15,31,23+f-3,2.4,0);E(18,8,6,6,0);B(9,22,18,2,3);kx=15;ky=8}
  else{T([25,20,34,14+f,34,27-f],2);E(17,20,11,6.5,1);E(16,23,8,3,0);T([14,14,20,9,22,15],2);kx=9;ky=18}
  if(z('fluegel')&&d.form!=='vogel'){T([16,18,20,1+f*3,34,6+f*3],1);T([16,18,34,6+f*3,27,18],1);L(20,2+f*3,17,17,.6,2);L(28,4+f*3,20,18,.6,2)}
  if(z('streifen'))for(let y=0;y<hh;y++)for(let x=0;x<bb;x++)if((g[y*bb+x]===1||g[y*bb+x]===2)&&(x+(y>>1))%6<2)g[y*bb+x]=3-g[y*bb+x];
  if(z('hoerner')){L(kx+1,ky-3,kx+4,ky-9,1,0);L(kx-2,ky-3,kx-3,ky-8,.9,0)}
  if(z('krone')){B(kx-4,ky-6,9,3,0);for(const i of[-3,0,3])L(kx+i,ky-6,kx+i,ky-8.5,.8,0)}
  rand();
  const e=Math.round((kx+vx)*s)-1,ey=Math.round((ky-1+vy)*s);set(e,ey,3);set(e,ey+1,3);if(d.gr>1){set(e-1,ey,0);set(e-1,ey+1,0)}if(d.form==='geist'||d.form==='riese'){set(e+Math.round(6*s),ey,3);set(e+Math.round(6*s),ey+1,3)}
  if(z('feuer')&&fr){for(const[x,y,r,c_]of[[-1,11,2.6,1],[-3.5,12,2,1],[-1,11,1.3,0],[-4.6,9,1,1]])E(x,y,r,r,c_)}}
 else{
  if(d.form==='turm'){B(9,14,18,32,1);B(6,8,24,8,1);for(const x of[6,14,23])B(x,4,6,5,1);for(let y=18;y<44;y+=5)for(let x=11+(y%2?0:4);x<26;x+=8)B(x,y,3,1,2);B(16,20,4,6,3);B(14,36,8,10,3);B(15,37,6,9,2)}
  else if(d.form==='statue'){B(6,36,24,10,1);B(9,32,18,5,0);B(13,18,10,15,0);E(18,12,5,5,0);L(12,20,8,28,1.8,0);L(24,20,29,12,1.8,0);B(12,39,12,3,2)}
  else if(d.form==='baum'){B(14,28,8,18,4);L(18,34,8,24,2,4);L(18,32,28,22,2,4);E(18,14,13,11,2);E(9,20,8,7,2);E(27,20,8,7,2);E(14,10,6,4,1);E(24,16,5,3,1);E(8,18,3,2,1)}
  else if(d.form==='garten'){B(2,30,32,16,1);for(let y=32;y<45;y+=5)for(let x=5;x<33;x+=6){L(x,y+2,x,y,.7,2);E(x,y-1,1.8,1.6,(x+y)%4?5:2)}}
  else if(d.form==='schiff'){T([3,34,33,34,27,45],4);T([3,34,27,45,9,45],4);B(17,8,2,27,4);T([20,9,20,31,33,29],0);T([16,13,16,31,5,29],1)}
  else if(d.form==='tor'){B(3,14,9,32,1);B(24,14,9,32,1);B(3,8,30,9,1);T([1,9,35,9,18,1],2);B(6,22,3,4,3);B(27,22,3,4,3)}
  else{B(5,24,26,22,0);T([1,26,35,26,18,8],2);B(14,33,8,13,2);B(24,30,4,4,1);B(8,30,4,4,1)}
  if(z('krone')||z('hoerner'))T([14,3,22,3,18,-3],0);
  if(z('streifen'))for(let y=0;y<hh;y++)for(let x=0;x<bb;x++)if(g[y*bb+x]===1&&y%6<2)g[y*bb+x]=0;
  rand();
  if(!d.fertig){const ab=Math.round(hh*(1-Math.max(.2,d.stufe)));for(let y=0;y<ab;y++)for(let x=0;x<bb;x++)g[y*bb+x]=9;for(const x of[1,bb>>1,bb-2])for(let y=hh*.3|0;y<hh;y++)g[y*bb+x]=3;for(const y of[hh*.4|0,hh*.7|0])for(let x=1;x<bb-1;x++)g[y*bb+x]=2}
  if(z('feuer')&&d.fertig){E(18,4,fr?2.4:1.8,3,0);E(18,5,1,1.6,2)}}
 const D=dingPalette(P,d),v_=v=>v===4?fb(P,2,'#8d5c36'):v===5?fb(P,0,d.id%2?'#f58ab2':'#ffd84a'):D[v];c=mk(bb,hh);const q=c.getContext('2d');for(let y=0;y<hh;y++)for(let x=0;x<bb;x++)if(g[y*bb+x]<9){q.fillStyle=v_(g[y*bb+x]);q.fillRect(x,y,1,1)}
 dingCache.set(key,c);return c}
