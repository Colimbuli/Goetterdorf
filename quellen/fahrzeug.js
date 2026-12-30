/* ============ BILDER DER FAHRZEUGE: alle blicken nach links, fuer rechts gespiegelt ============ */
const fzLager=new Map(),AUTOF=['rot','blau','gelb','gruen','weiss','orange','tuerkis','lila'];
const FZG={karren:[27,19],pferd:[44,24],kutsche:[42,25],ruderboot:[28,14],segel:[50,54],dampfer:[78,48],lok:[42,28],wagen:[32,21],gueter:[32,21],lkw:[44,25],bus:[44,25],auto:[25,16],flug:[60,32],schweber:[36,18],auto_v:[14,18],bus_v:[17,27],kutsche_v:[16,29]};
function fzBild(a,P,pk,fr=0,nr=0){const nacht=pk>3,key=[a,pk,bunt?1:0,fr,nr].join();let c=fzLager.get(key);if(c)return c;if(fzLager.size>400)fzLager.clear();const[bb,hh]=FZG[a],K=K_,m=formMaler(bb,hh,1,0,0,255,K.k),{E,L,B,T,rand,g}=m,
  R=(x,y,w,h,q)=>{B(x,y,w,h,K.k);B(x+1,y+1,w-2,h-2,q)},Li=nacht?LICHT:K.glas,rad=(x,y,r,s)=>{E(x,y,r,r,K.k);E(x,y,r-1.2,r-1.2,s?K.stahl:K.holz);if(r>3){if(fr){B(x-r+1,y-.5,2*r-2,1,K.k);B(x-.5,y-r+1,1,2*r-2,K.k)}else{L(x-r*.6,y-r*.6,x+r*.6,y+r*.6,.4,K.k);L(x+r*.6,y-r*.6,x-r*.6,y+r*.6,.4,K.k)}}},
  pferd=(x,y,f)=>{for(const[i,d]of[[3,fr?-1:1],[6,fr?1:-1],[12,fr?-1:1],[15,fr?1:-1]])L(x+i,y+9,x+i+d,y+15,.9,f);E(x+9,y+7,7,3.6,f);L(x+4,y+6,x+2,y+1,1.9,f);E(x,y+1.4,2.6,1.6,f);B(x+2,y-2,1.6,2.4,f);L(x+5,y,x+7,y+4,.9,K.holzD);L(x+16,y+6,x+18,y+11,.8,K.holzD);B(x+1,y+.6,1,1,K.k)},
  fa=K[AUTOF[nr%AUTOF.length]];
 const F={
  karren(){L(1,9,9,7,.8,K.holzD);R(8,5,17,6,K.holz);B(9,8,15,1,K.holzD);for(const[x,q]of[[11.5,K.sand],[16.5,nr%2?K.gruen:K.orange],[21.5,K.hell]]){E(x,4.4,2.9,2.8,K.k);E(x,4.4,2,1.9,q)}B(9,6,15,2,K.holz);rad(17,13,4.4)},
  pferd(){pferd(3,6,nr%2?K.holz:K.holzD);L(16,12,23,14,.7,K.k);R(21,9,22,8,K.holz);B(22,12,20,1,K.holzD);const w=[[K.sand,K.sand,K.hell],[K.holz,K.holzD,K.holz],[K.gruen,K.orange,K.rot]][nr%3];for(let i=0;i<3;i++){E(25+i*6.5,8,3.4,3,K.k);E(25+i*6.5,8,2.5,2.2,w[i])}rad(27,18.5,4.4);rad(38,18.5,4.4)},
  kutsche(){pferd(3,7,K.holzD);L(16,13,23,15,.7,K.k);R(22,4,18,14,nr%2?K.blauD:K.rotD);B(21,2,20,3,K.k);B(22,2.6,18,1.4,K.gold);R(25,7,5,6,Li);R(32,7,5,6,Li);B(30.7,8,1,9,K.gold);R(18,9,5,5,K.holz);rad(26,19.5,4.2);rad(37,19.5,4.6)},
  ruderboot(){T([1,6,27,6,22,13],K.k);T([1,6,22,13,6,13],K.k);T([3,7,25,7,21,12],K.holz);T([3,7,21,12,7,12],K.holz);B(4,8.4,20,1,K.holzD);L(12,6,fr?6:17,12,.6,K.holzD);R(17,2,6,5,K.sand)},
  segel(){T([3,40,47,40,39,52],K.k);T([3,40,39,52,10,52],K.k);T([5,41,45,41,38,51],K.holz);T([5,41,38,51,11,51],K.holz);B(8,44,34,1.4,K.weiss);B(25,3,2,38,K.holzD);T([28,4,28,34,46+fr,34],K.k);T([29,7,29,33,43+fr,33],K.weiss);T([24,8,24,34,7,34],K.k);T([23,12,23,33,10,33],nr%2?K.rot:K.blau);B(27,1,6,3,K.rot)},
  dampfer(){T([2,30,76,30,68,46],K.k);T([2,30,68,46,12,46],K.k);T([5,31,74,31,67,45],K.dunkel);T([5,31,67,45,13,45],K.dunkel);B(12,40,57,3,K.rot);R(18,21,44,10,K.weiss);for(let i=0;i<7;i++)R(21+i*5.7,24,4,4,Li);R(22,14,13,8,K.weiss);B(23,16,11,3,Li);for(const x of[40,51]){R(x,4,8,18,K.rot);B(x+1,5,6,3,K.k);B(x+1,10,6,2,K.weiss)}B(8,18,1.2,12,K.k);B(9,18,6,4,K.blau)},
  lok(){R(3,9,22,11,K.gruenD);E(5,14.5,3,5,K.k);E(5,14.5,2,4,K.stahlD);B(9,10,2,9,K.gold);B(17,10,2,9,K.gold);R(6,1,6,9,K.dunkel);B(5,0,8,2.4,K.k);E(18,8,3,3,K.gold);R(24,3,16,17,K.gruenD);B(23,2,18,3,K.k);R(28,7,8,7,Li);B(2,20,38,3,K.rotD);T([0,26,6,19,6,26],K.stahlD);for(const x of[10,19,28])rad(x,22.5,4.2,1);rad(36,23.5,3,1);L(fr?9:12,22.5,fr?27:30,22.5,.8,K.stahl);E(3,10,1.8,1.8,LICHT)},
  wagen(){R(1,3,30,13,nr%2?K.rotD:K.blauD);B(0,1.5,32,3,K.k);B(1,2,30,1.4,K.stein);for(let i=0;i<4;i++)R(4+i*6.6,6,5,5,Li);B(2,12.4,28,1.2,K.gold);rad(8,17.5,2.8,1);rad(24,17.5,2.8,1)},
  gueter(){R(1,7,30,9,nr%2?K.holz:K.stahlD);for(let i=0;i<5;i++)E(5+i*5.6,7,3.4,3,K.k);for(let i=0;i<5;i++)E(5+i*5.6,7,2.5,2.2,nr%2?K.holzD:K.sand);for(let i=0;i<4;i++)B(7+i*6,8,1,7,K.k);rad(8,17.5,2.8,1);rad(24,17.5,2.8,1)},
  lkw(){R(14,2,29,16,[K.weiss,K.gelb,K.tuerkis][nr%3]);B(15,8,27,3,[K.rot,K.blau,K.orange][nr%3]);R(2,6,13,13,fa);R(4,8,7,5,Li);B(2,18,41,2,K.k);E(3,16,1.3,1.3,LICHT);for(const x of[8,31,38]){E(x,20,3.8,3.8,K.k);E(x,20,1.8,1.8,K.stahl)}},
  bus(){R(1,3,42,17,nr%2?K.gelb:K.rot);B(2,4,40,2,K.weiss);R(2,7,6,7,Li);for(let i=0;i<4;i++)R(9+i*6.4,7,6,6,Li);R(35,7,6,12,Li);B(2,15,32,1.4,K.k);E(3,17,1.3,1.3,LICHT);for(const x of[11,33]){E(x,20.5,3.8,3.8,K.k);E(x,20.5,1.8,1.8,K.stahl)}},
  auto(){E(13,6,8,5,K.k);E(13,6,6.8,4,fa);R(1,6,23,7,fa);B(7,3.6,5,4,Li);B(14,3.6,5,4,Li);E(2.4,9,1.2,1.2,LICHT);for(const x of[6,19]){E(x,12.6,3,3,K.k);E(x,12.6,1.3,1.3,K.stahl)}},
  flug(){L(8,18,52,15,5.4,K.k);T([44,14,58,17,57,1],K.k);T([47,14,56,15,55.6,4],K.rot);L(8,18,52,15,4.3,K.weiss);L(14,20,52,16.6,1,K.rot);T([22,18,38,18,48,29],K.k);T([24.5,18.6,36,18.6,45,27],K.stahl);T([24,13,34,13,40,5],K.k);T([26,13,33,13,38,7],K.stahlD);for(let i=0;i<4;i++)B(17+i*6,15.4-i*.4,2.4,2.4,Li);T([5,16,12,13,12,17],Li);B(2.4,fr?11:14,1.4,fr?14:8,K.k);L(16,22,15,27,.7,K.k);L(33,21,34,27,.7,K.k);E(15,28,2.2,2.2,K.k);E(34,28,2.2,2.2,K.k)},
  schweber(){E(18,11,17,4.6,K.k);E(18,10.6,15.8,3.6,fa);E(18,7,9.4,6,K.k);E(18,7,8.2,5,Li);B(4,10.6,28,1,K.weiss);for(const x of[9,18,27])E(x,15,3,fr?1.6:1.1,nacht||fr?LICHT:K.wasserH)},
  auto_v(){R(1,3,12,13,fa);R(3,5,8,4,Li);if(fr!==1)R(3,11,8,3,Li);B(0,5,2,4,K.k);B(12,5,2,4,K.k);B(0,12,2,4,K.k);B(12,12,2,4,K.k);if(fr===1){E(3.4,15,1.1,1.1,LICHT);E(10.6,15,1.1,1.1,LICHT)}},
  bus_v(){R(1,2,15,23,nr%2?K.gelb:K.rot);B(3,4,11,10,K.weiss);R(3,fr===1?16:15,11,6,fr===1?Li:K.stahl);B(0,6,2,4,K.k);B(15,6,2,4,K.k);B(0,18,2,5,K.k);B(15,18,2,5,K.k);if(fr===1){E(3.6,23,1.1,1.1,LICHT);E(13.4,23,1.1,1.1,LICHT)}},
  kutsche_v(){if(fr===1){R(2,1,12,12,nr%2?K.blauD:K.rotD);R(4,4,8,5,Li)}else R(2,15,12,12,nr%2?K.blauD:K.rotD);const y=fr===1?19:9;E(8,y,3.6,6,K.k);E(8,y,2.6,5,K.holzD);E(8,fr===1?y+5:y-5,1.8,2,K.holzD);B(0,fr===1?6:19,2.4,7,K.k);B(13.6,fr===1?6:19,2.4,7,K.k)}};
 F[a]();rand();c=mk(bb,hh);const o=c.getContext('2d');for(let y=0;y<hh;y++)for(let x=0;x<bb;x++){const v=g[y*bb+x];if(v===255)continue;o.fillStyle=v===LICHT?(P.f?'#ffdc62':P[0]):fb(P,...FF[FN[v]]);o.fillRect(x,y,1,1)}
 fzLager.set(key,c);return c}

/* ---------- Wo faehrt was? Orte folgen allein aus der Verkehrsuhr, nichts davon steht im Spielstand ---------- */
const FZTEMPO={karren:.8,pferd:1.3,lkw:2.4,bus:2,kutsche:1.5,ruderboot:.7,segel:.8,dampfer:1.1,bahn:3,flug:4,schweber:3.2};
const RINGE=[[58,68,100,88],[82,68,124,110],[36,78,82,97],[100,68,140,88]].map(([x,y,a,b])=>({x,y,b:a-x,h:b-y,l:2*(a-x+b-y)}));
const STEIGX=[86,99];
const pendel=(s,L_,r)=>{const u=((s%(2*(L_+r)))+2*(L_+r))%(2*(L_+r));return u<L_?{p:u,d:1}:u<L_+r?{p:L_,d:1,st:1}:u<2*L_+r?{p:2*L_+r-u,d:-1}:{p:0,d:-1,st:1}};
// Liefert Bilder mit Fussmitte x und Fusslinie y in Feldern. d Blick: -1 links, 1 rechts, 'h' hinauf, 'r' herunter
function verkehrListe(w,u){const l=[],nr={};for(const f of w.vk.f){const a=f.a,F=FZ[a],i=nr[a]=(nr[a]??-1)+1;if(!f.an)continue;const s=u*FZTEMPO[a]+i*61+FZA.indexOf(a)*37,n=f.id%24;
  if(F.w==='str'){const q=pendel(s,75,16),west=i%2===0,x=west?83-q.p:98+q.p,li=west===(q.d>0);l.push({a,x,y:li?79:80,d:li?-1:1,st:q.st,nr:n})}
  else if(F.w==='ring'){const R_=RINGE[i%RINGE.length];let k=((s%R_.l)+R_.l)%R_.l,x,y,d;if(k<R_.b){x=R_.x+k;y=R_.y+1;d=1}else if((k-=R_.b)<R_.h){x=R_.x+R_.b+.5;y=R_.y+1+k;d='r'}else if((k-=R_.h)<R_.b){x=R_.x+R_.b-k;y=R_.y+R_.h+2;d=-1}else{k-=R_.b;x=R_.x+1.5;y=R_.y+R_.h+1-k;d='h'}l.push({a,x:x+(d===1||d===-1?.5:0),y,d,nr:n})}
  else if(F.w==='fluss'){const q=pendel(s,58,14);l.push({a,x:62+q.p+i*3,y:102.6+i%2*.9,d:q.d,st:q.st,nr:n,wasser:1})}
  else if(F.w==='meer'){const q=pendel(s+i*90,172,30),x=-8+q.p;l.push({a,x:Math.min(x,162-i*6),y:155.4+(i%2)*2.6+(a==='segel'?1:0),d:q.d,st:q.st||x>162-i*6,nr:n,wasser:1})}
  else if(F.w==='gleis'){const T_=260+40,z=((s*1+i*150)%(T_*2)+T_*2)%(T_*2),hin=z<T_,k=z%T_,p=k<110?k:k<150?110:k-40,x=hin?-10+p:194-p;l.push({a,x,y:43,d:hin?1:-1,st:k>=110&&k<150,nr:n,zug:3+(w.npc.length>500)+(w.npc.length>900)})}
  else if(F.w==='schweb'){const q=pendel(s,76,20),west=i%2===0,x=west?84-q.p:98+q.p;l.push({a,x,y:77.6+i%3*1.1,d:(west===(q.d>0))?-1:1,nr:n,hoch:10})}
  else if(F.w==='luft'){const Z=((s+i*330)%660+660)%660;let x,h=0,d=1,st=0;if(Z<170){x=-22+Z;h=Math.max(0,Math.min(74,(146-x)*1.1))}else if(Z<186)x=148+(Z-170);else if(Z<330){x=164;st=1;d=Z<270?1:-1}else if(Z<346){x=164-(Z-330);d=-1}else if(Z<520){x=148-(Z-346);d=-1;h=Math.max(0,Math.min(74,(146-x)*.95))}else continue;l.push({a,x,y:116,d,h,st,nr:n,luft:1})}}
 return l}
