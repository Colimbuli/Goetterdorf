/* ============ GRAFIK ============ */
const SP={
d:["................",".....333333.....","....3HHHHHH3....","...3HHHHHHHH3...","...3HHHHHHHH3...","...3HFFFFFFH3...","...3F3FFFF3F3...","...3F3FFFF3F3...","....3FFFFFF3....","...33SSSSSS33...","..3FSSSSSSSSF3..","..3FSSSSSSSSF3..","..33SSSSSSSS33..","....33333333....","....31133113....","....333..333...."],
u:["................",".....333333.....","....3HHHHHH3....","...3HHHHHHHH3...","...3HHHHHHHH3...","...3HHHHHHHH3...","...3HHHHHHHH3...","...3HHHHHHHH3...","....3HHHHHH3....","...33SSSSSS33...","..3FSSSSSSSSF3..","..3FSSSSSSSSF3..","..33SSSSSSSS33..","....33333333....","....31133113....","....333..333...."],
l:["................","....333333......","...3HHHHHH33....","...3HHHHHHHH3...","..3HHHHHHHHH3...","...3FFHHHHHH3...","...3F3FHHHHH3...","...3F3FHHHH3....","....3FFFFHH3....","....33SSSS3.....","....3SSFFSS3....","....3SSFFSS3....","....3SSS3SS3....",".....333333.....",".....311113.....",".....33333......"]};
const ICON={herz:["1.1.1","11111",".111.","..1.."].map(x=>x),rede:[".....","1.1.1","....."],idee:[".111.","11111",".111.",".111.","..1.."],wut:["1...1",".1.1.","..1..",".1.1.","1...1"],note:["..11.","..1.1","..1..","111..","111.."],gebet:["..1..","11111","..1..","..1..","..1.."],krank:[".111.","1.1.1","11111",".111.",".1.1."],tod:["..1..",".111.","..1..","..1..","....."],stern:["..1..",".111.","11111",".111.",".1.1."]};
ICON.herz=[".1.1.","11111","11111",".111.","..1.."];
const SCHILD={schule:["1111111","1..1..1","1..1..1","1..1..1","1111111"],heiler:["..111..","..111..","1111111","..111..","..111.."],rathaus:["1.1.1.1","1111111",".11111.",".11111.","1111111"],schmiede:["111111.",".111111","..111..","..111..",".11111."],wirtshaus:["11111..","1.1.111","1.1.1.1","1.1.111","11111.."],saege:["1111111","1111111","1.1.1.1",".......","......."],hof:["1..1..1",".1.1.1.","..111..","...1...","...1..."],baeckerei:[".11111.","1.1.1.1","1111111","1111111",".11111."]};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cache=new Map();
function figur(n,w,pal,pk,schritt,dir=n.dir){const a=alter(w,n),gr=a<6?0:a<15?1:2,alt=a>=60;
 const key=[pk,dir,schritt,gr,alt|0,n.look.hair,n.look.skin,n.look.shirt,n.look.hc,n.look.sc,n.look.kc,n.sex,n.job,n.krank?1:0].join();let c=cache.get(key);if(c)return c;
 if(cache.size>1500)cache.clear();
 let r=[...SP[dir===1?'u':dir>1?'l':'d']];
 if(n.sex==='f'&&dir<2){r[8]="...3HFFFFFFH3...";if(dir===1)r[8]="...3HHHHHHHH3...";r[9]="...3HSSSSSSH3..."}else if(n.sex==='f'){r[8]="....3FFFHHH3....";r[9]="....33SSHHH3...."}
 if(schritt){if(dir>1){r[14]="....3113.3113...";r[15]="....333...333..."}else if(schritt===1){r[14]="....31133333....";r[15]="....3333........"}else{r[14]="....33333113....";r[15]="........3333...."}}
 if(gr<2){const kopf=r.slice(1,9),k=[...kopf,r[9],r[11],r[13],r[14],r[15]];if(!gr)k.splice(9,1);while(k.length<16)k.unshift("................");r=k}
 else if(!alt||n.job){const o=(y,s)=>{r[y]=[...r[y]].map((ch,i)=>s[i]&&s[i]!==' '?s[i]:ch).join('')};
  if(n.job==='bauer'){o(2,'    31111113    ');o(3,'  333111111333  ');o(4,'  311111111113  ')}
  if(n.job==='baecker'){o(0,'    33333333    ');o(1,'   3000000003   ');o(2,'   3000000003   ');o(3,'    33333333    ')}
  if(n.job==='meister'){o(0,'    33333333    ');o(1,'    32222223    ');o(2,'    31111113    ');o(3,'  333333333333  ')}
  if(n.job&&n.job[0]==='x'){o(0,'         332    ');o(1,'    3333333     ');o(2,'   311111113    ');o(3,'  333333333333  ')}
  if(n.job==='heiler'){o(1,'    33333333    ');o(2,'   3000330003   ');o(3,'   3000000003   ')}
  if(n.job==='holz'){o(2,'    32323233    ');o(3,'   3333333333   ')}
  if((n.job==='schmied'||n.job==='wirt')&&dir!==1){o(10,'     000000     ');o(11,'     000000     ');o(12,'     000000     ')}
  if(n.job==='tueftler'&&dir===0){o(6,'   33333333333  '.slice(0,16));o(7,'   3 303303 3   ')}
  if(n.job==='lehrer'){o(1,'   3333333333   ');o(2,'   3222222223   ')}}
 c=mk(16,16);const g=c.getContext('2d'),m={H:alt?0:n.look.hair,S:n.look.shirt,F:n.krank?1:n.look.skin},B=pal.f&&{H:pal.f(alt?'#dfe1ea':HAARF[n.look.hc]),S:pal.f(KLEIDF[n.look.kc]),F:pal.f(n.krank?'#c3d79a':HAUTF[n.look.sc])},hut=pal.f&&(n.job&&n.job[0]==='x'?HUT.x:HUT[n.job]);
 r.forEach((z,y)=>[...z].forEach((ch,x)=>{if(ch==='.')return;g.fillStyle=B?B[ch]||(ch==='3'?pal[3]:y>12?pal.f(gr<2?'#7a5a48':'#5b4a5e'):hut?pal.f(hut[+ch]):pal[+ch]):pal[ch in m?m[ch]:+ch];g.fillRect(dir===3?15-x:x,y,1,1)}));
 cache.set(key,c);return c}

const rnd2=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5;return v-Math.floor(v)};
/* ---------- Boden: je Jahreszeit einmal gemalt, Gebaeude liegen als eigene Bilder darueber ---------- */
const bodenLager=new Map();
function waldRest(w,x,y){return x<1||y<1||x>=W-1||y>=H-1||hs(x+5,y+2)<.25+w.wald*.95}
function boden_(w,nacht){const s=saison(w),ver=Object.keys(w.offen).length+'|'+Math.round(w.wald*6)+'|'+w.tech.map(t=>t.lebt?1:0).join('')+w.seed,key=s+(nacht?'n':'t'),da=bodenLager.get(key);if(da&&da.ver===ver)return da.c;
 const c=da?da.c:mk(W*16,H*16),g=c.getContext('2d'),P=palette(s,nacht);if(!da&&bodenLager.size>5)bodenLager.delete(bodenLager.keys().next().value);bodenLager.set(key,{ver,c});
 const f=(x,y,w,h,k)=>{g.fillStyle=fuell(P,k);g.fillRect(x,y,w,h)},c_=(k,h)=>fb(P,k,h);
 const gras=c_(0,['#93d36e','#83c85f','#c9bd62','#f1f6fa']),halm=c_(1,['#63b24f','#57a245','#a48c40','#cbdae6']),bluete=[c_(1,['#fbe85c','#f58ab2','#d8752e','#d6e3ec']),c_(1,['#ffffff','#fbe85c','#c25a2c','#d6e3ec'])],weg=c_(1,['#dfc18c','#e2c48c','#d3ae78','#dcd8d2']),wegH=c_(0,['#efdcb0','#f0dcae','#e3c493','#f7f7f6']),wegR=c_(2,['#ae8d5c','#b08e5a','#96703f','#aeabae']),
  platz=c_(0,['#e2dccd','#e6dfcd','#dccfb8','#eef0f3']),fuge=c_(1,['#bdb4a3','#c0b59f','#b09d84','#c3c8d2']),holz=c_(2,'#8d6038'),holzH=c_(0,'#c4935a'),holzD=c_(3,'#5b3c28'),was=c_(s===3?0:1,['#4fa6e8','#3f9ce6','#4a92cc','#cbe6f4']),welle=c_(s===3?1:0,['#a8dbfa','#a0d8fa','#94c6ea','#ffffff']),ufer=c_(2,['#2f72b4','#2b6db0','#2f6494','#8fb8d2']),
  erde=c_(s===3?0:1,['#b27a46','#b07c42','#a9713c','#eef0f4']),furche=c_(2,['#855532','#85582f','#7a4c2b','#c6ccd6']),spross=c_(3,'#3f9a3c'),halmK=c_(3,'#7da536'),halmK2=c_(2,'#b9b53a'),aehre=c_(0,'#ffd23f'),aehreS=c_(3,'#b8842a'),fels=c_(2,'#8b91a0'),felsH=c_(1,s===3?'#eef3f8':'#bcc2ce'),erzF=c_(0,'#f08a3c'),erzB=c_(2,'#80695e'),erzBH=c_(1,s===3?'#eef3f8':'#a88d7e'),
  stamm=c_(2,'#8d5c36'),laub=[['#43984a','#358541','#dc7a2c','#8198a8'],['#4da550','#3d8f42','#e8a336','#8fa4b2'],['#3b8d52','#2f7c45','#c4502f','#768d9f']].map(h=>c_(2,h)),laubH=[['#7dcb62','#63b455','#f5ae45','#f4f8fb'],['#8ad46a','#6cbd58','#fccf5c','#f4f8fb'],['#6cc06c','#54a75c','#e47a45','#f4f8fb']].map(h=>c_(s===3?0:1,h)),tanne=c_(2,['#2f8259','#2a7650','#2f7a50','#3f7a66']),beere=c_(2,['#4aa050','#3f9248','#a8783a','#9fb0bc']),frucht=c_(s===2?1:0,'#d8434a'),stein=c_(0,'#d5d8e0'),gruen=c_(1,'#8cc46c'),dach=c_(2,'#c9523c');
 f(0,0,W*16,H*16,gras);
 const an=(x,y,z)=>x<0||y<0||x>=W||y>=H||z.includes(boden[I(x,y)]);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x*16,Y=y*16,b=boden[I(x,y)],r=rnd2(x,y);
  if(b==='w'||b==='p'||b==='B'||b==='S'){const br=b==='w'&&y>=FLUSS[1]&&y<FLUSS[1]+FLUSS[3];f(X,Y,16,16,b==='w'?weg:b==='B'?platz:platz);
   if(br){f(X,Y,16,16,holzH);for(let i=0;i<16;i+=4)f(X,Y+i+3,16,1,holz);if(!an(x-1,y,'w'))f(X,Y,2,16,holzD);if(!an(x+1,y,'w'))f(X+14,Y,2,16,holzD)}
   else if(b==='w'){if(r<.5)f(X+3+r*14|0,Y+4+r*9|0,2,1,wegH);if(r>.6)f(X+4,Y+11,1,1,wegR);if(!an(x,y-1,'wpBS'))f(X,Y,16,1,wegR);if(!an(x,y+1,'wpBS'))f(X,Y+15,16,1,wegR);if(!an(x-1,y,'wpBS'))f(X,Y,1,16,wegR);if(!an(x+1,y,'wpBS'))f(X+15,Y,1,16,wegR)}
   else{f(X,Y+15,16,1,fuge);f(X,Y+7,16,1,fuge);f(X+(y%2?3:11),Y,1,7,fuge);f(X+(y%2?11:3),Y+8,1,7,fuge)}}
  else if(b==='~'){f(X,Y,16,16,was);f(X+2+r*6|0,Y+4,5,1,welle);f(X+7,Y+10,5,1,welle);if(!an(x,y-1,'~w'))f(X,Y,16,2,ufer);if(!an(x,y+1,'~w'))f(X,Y+14,16,2,ufer);if(!an(x-1,y,'~w'))f(X,Y,2,16,ufer);if(!an(x+1,y,'~w'))f(X+14,Y,2,16,ufer)}
  else if(b==='f'||b==='k'){f(X,Y,16,16,erde);const d=b==='f'&&w.tech[TI.pflug].lebt;for(let i=0;i<16;i+=4){f(X,Y+i+3,16,1,furche);if(s===3)continue;for(let j=1;j<16;j+=d?3:4){if(s===0)f(X+j,Y+i+1,1,2,spross);else if(s===1){f(X+j,Y+i,1,3,halmK);f(X+j+1,Y+i+1,1,1,halmK2)}else{f(X+j,Y+i,2,2,aehre);f(X+j,Y+i+2,1,1,aehreS)}}}}
  else if(b==='M'||b==='E'){f(X+1,Y+5,14,10,3);f(X+3,Y+2,9,12,3);const F1=b==='E'?erzB:fels,F2=b==='E'?erzBH:felsH;f(X+2,Y+6,12,8,F1);f(X+4,Y+3,7,10,F1);f(X+4,Y+4,4,4,F2);f(X+3,Y+8,3,2,F2);if(b==='E'){f(X+9,Y+6,2,2,erzF);f(X+7,Y+10,2,2,erzF);f(X+11,Y+10,1,1,erzF)}else f(X+9,Y+11,4,1,F2)}
  else{if(s===3){if(r<.3)f(X+3+r*20|0,Y+6,2,1,halm)}else{if(r<.4){const a=X+2+(r*22|0),q=Y+3+(r*17|0);f(a,q,1,2,halm);f(a+2,q+1,1,2,halm);f(a+4,q,1,2,halm)}if(r>.78){f(X+10,Y+11,1,2,halm);if(bunt)f(X+10,Y+10,1,1,bluete[1]);f(X+12,Y+12,1,1,bluete[0]);if(bunt){f(X+11,Y+13,3,1,bluete[0]);f(X+12,Y+14,1,1,bluete[0])}}}
   if(b==='m'){if(s!==3){f(X+4,Y+8,1,2,c_(2,'#4f9a48'));f(X+11,Y+4,1,2,c_(2,'#4f9a48'))}if(!an(x,y-1,'m')){f(X,Y+2,16,1,holzD);f(X,Y+5,16,1,holzD);f(X+7,Y,2,7,holzD)}if(!an(x-1,y,'m')){f(X+1,Y,1,16,holzD);f(X,Y+6,3,2,holzD)}if(!an(x+1,y,'m')){f(X+14,Y,1,16,holzD);f(X+13,Y+6,3,2,holzD)}}
   if(b==='o'){if(s===3)f(X+5,Y+6,5,3,halm);else for(const[a,d]of[[3,4],[10,8],[5,11]]){f(X+a-1,Y+d,3,1,beere);f(X+a,Y+d-1,1,3,beere);f(X+a,Y+d,1,1,frucht)}}}}
 for(const p of PLATZ){for(const[a,b]of[[2,4],[p.w*16-4,4],[2,p.h*16-5],[p.w*16-4,p.h*16-5]]){f(p.x*16+a,p.y*16+b,2,5,holzD);f(p.x*16+a,p.y*16+b,2,1,holzH)}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(boden[I(x,y)]==='b'){const X=x*16,Y=y*16-6,k=(x*7+y*3)%3===0;
  if(!waldRest(w,x,y)){f(X+4,Y+15,8,6,3);f(X+5,Y+16,6,4,holzH);f(X+7,Y+17,2,2,stamm);continue}
  f(X+6,Y+17,4,5,3);f(X+7,Y+17,2,4,stamm);const L=laub[(x*5+y*11)%3],LH=laubH[(x*5+y*11)%3];
  if(k){for(let i=0;i<9;i++){const h=1+i*.85|0;f(X+8-h-1,Y+i*2,h*2+2,2,3);f(X+8-h,Y+i*2,h*2,2,s===3&&i%3===0?0:tanne)}f(X+5,Y+8,2,1,c_(1,'#5fb583'));f(X+4,Y+13,3,1,c_(1,'#5fb583'))}
  else{f(X+3,Y,10,18,3);f(X+1,Y+3,14,12,3);f(X+4,Y+1,8,16,L);f(X+2,Y+4,12,10,L);f(X+4,Y+3,5,4,LH);f(X+3,Y+9,3,2,bunt?LH:1);f(X+10,Y+8,3,3,LH)}}
 g.save();g.translate(OX*16,OY*16);
 {let X=22*16,Y=20*16;f(X+3,Y+12,26,18,3);f(X+5,Y+14,22,14,stein);f(X+8,Y+15,16,8,3);f(X+9,Y+16,14,6,c_(2,'#4fa6e8'));f(X+4,Y+2,2,14,3);f(X+26,Y+2,2,14,3);f(X+1,Y-3,30,8,3);f(X+3,Y-2,26,5,dach);
  X=27*16;f(X+4,Y+22,24,9,3);f(X+5,Y+23,22,6,c_(1,'#b9bfcb'));f(X+9,Y-8,14,30,3);f(X+10,Y-7,12,29,stein);f(X+12,Y-3,3,3,3);f(X+17,Y-3,3,3,3);f(X+13,Y+4,6,2,3);f(X+15,Y+10,2,8,c_(2,'#e2a92c'));f(X+12,Y+13,8,2,c_(2,'#e2a92c'));
  X=37*16+18;Y=16*16+18;f(X-2,Y-4,11,4,3);f(X+1,Y,5,3,3);f(X-1,Y+3,9,3,3);
  if(w.tech[TI.speicher].lebt){X=16*16-2;Y=33*16;f(X+1,Y+2,15,30,3);f(X+2,Y+3,13,28,c_(0,'#d9b27a'));f(X+2,Y,13,4,dach);for(let i=8;i<30;i+=6)f(X+2,Y+i,13,1,c_(1,'#a87c48'));f(X+6,Y+22,5,9,3)}
  if(w.tech[TI.gatter].lebt){X=38*16-4;Y=26*16+8;for(const[a,b]of[[0,14],[8,14],[4,7]]){f(X+a,Y+b,8,8,3);f(X+a+1,Y+b+1,6,6,holzH);f(X+a+3,Y+b+3,2,2,3)}}
  if(w.tech[TI.schrift].lebt){X=15*16+1;Y=7*16;f(X+6,Y+6,3,10,3);f(X,Y-2,14,10,3);f(X+1,Y-1,12,8,0);for(const i of[1,3,5])f(X+3,Y+i-1,8,1,c_(2,'#8d6038'))}}
 g.restore();
 // Noch nicht erschlossene Gebiete liegen im Schatten
 const mu=mk(4,4),q=mu.getContext('2d');q.fillStyle=fb(P,2,['#3f7a58','#3b7050','#7a6248','#8aa2b8']);for(const[a,b]of[[0,0],[2,2],[2,0],[0,2]])q.fillRect(a,b,1,1);q.fillStyle=P[3];q.fillRect(1,3,1,1);const pt=g.createPattern(mu,'repeat');
 for(const k in GEBIET)if(!w.offen[k])for(const[x,y,a,b]of GEBIET[k].r){g.fillStyle=pt;g.fillRect(x*16,y*16,a*16,b*16)}
 return c}

Object.assign(SCHILD,{steinhuette:["..111..",".11111.","1111111","1111111",".11111."],mine:["1.....1",".1...1.","..1.1..","...1...","..1.1.."],stall:["1.....1","1111111",".1.1.1.",".11111.","..111.."],lager:["1111111","1..1..1","1111111","1..1..1","1111111"],kaeserei:["....111","..11111","11.1111","1111.11","1111111"],weberei:["1.1.1.1","1111111","1.1.1.1","1111111","1.1.1.1"],
 markt:["...1...","1111111","1..1..1",".1...1.","..111.."],bad:["..1....",".1.1.1.","1.1.1.1",".......","1111111"],bibliothek:["1.1.11.","1.1.11.","1.1.11.","1.1.11.","1111111"],tempel:["...1...",".11111.","...1...","...1...","..111.."],theater:["1111111","1.1.1.1","1111111",".1...1.","..111.."],wache:["1111111","1111111",".11111.","..111..","...1..."],gericht:["...1...","1111111","1..1..1","11.1.11","..111.."],laterne:["..111..",".1...1.",".1.1.1.",".1...1.","..111.."]});
const BZEICHEN={ernaehrung:["..1.1..",".11111.","1111111","1111111",".11111."],arbeit:["..1.1..",".11111.","11...11",".11111.","..1.1.."],freizeit:["...111.","...1.1.","...1...",".111...",".111..."],glaube:SCHILD.tempel,gesundheit:SCHILD.heiler,bauen:["1111111","1..1..1","1111111","..1..1.","1111111"],zusammenleben:["11...11","11...11","1111111",".11.11.","..1.1.."]};
const bauLager=new Map();const HOCH=30;
function bauBild(w,b,P,pk,nacht){const s=saison(w),bp=b.fertig&&!b.um?9:Math.floor((b.p||0)*6),key=[pk,b.art,b.w,b.st,bp,b.um?1:0,b.i%6,b.art==='haus'&&w.tech[TI.ofen].lebt?1:0].join();let c=bauLager.get(key);if(c)return c;if(bauLager.size>420)bauLager.clear();
 const B=b.w*16,Hh=b.h*16,pub=b.art!=='haus',klein=!pub&&b.w>4,br=klein?64:B,x0=klein?8:0;c=mk(B+4,Hh+HOCH+4);const g=c.getContext('2d'),f=(x,y,w,h,k)=>{g.fillStyle=fuell(P,k);g.fillRect(x+x0,y,w,h)};
 const hoehe=(pub?(b.h>3?64:48):48)+(b.st-1)*10,Y=Hh+HOCH-hoehe,rh=(pub&&b.h>3?32:26),tx=(b.w>>1)*16-x0,U=Hh+HOCH,Ty=pub?typ(w,b.art):null,dF=pub?GEBF[b.art]||BERF[Ty.erf&&Ty.erf.b]||'#9a7a45':HAUSF[b.i%6],dA=fb(P,pub?(b.i%2?1:2):2,dF),dD=fb(P,3,P.f?dunkler(dF,.74):'#000000'),holzig=['hof','saege','stall','lager','mine'].includes(b.art),steinig=b.st>1||['gericht','tempel','bibliothek','steinhuette'].includes(b.art),wand=fb(P,0,holzig?WANDF.holz:b.art==='heiler'?WANDF.weiss:steinig&&pub?WANDF.stein:WANDF.putz[b.i%4]),strich=fb(P,1,holzig?'#a87a46':steinig&&pub?'#a4a9b8':'#d4bd98'),sockel=fb(P,1,'#b7a892'),tuer_=fb(P,2,pub?dunkler(dF,.8):'#94603a');if(P.f&&!P.weich)P.weich='rgba(24,28,56,.3)';
 f(2,U-1,br-2,3,P.weich||2);f(3,Y+rh-4,br-6,U-Y-rh+4,3);f(4,Y+rh-3,br-8,U-Y-rh+2,wand);
 if(['hof','saege','stall','lager','mine'].includes(b.art))for(let i=8;i<br-6;i+=6)f(i,Y+rh,1,U-Y-rh-1,strich);else if(b.st>1||['gericht','tempel','bibliothek'].includes(b.art))for(let y=Y+rh+2,k=0;y<U-2;y+=4,k++)for(let x=6+(k%2?4:0);x<br-8;x+=9)f(x,y,4,1,strich);else f(4,U-5,br-8,3,sockel);
 for(let i=0;i<rh;i++){const e=Math.max(0,7-i>>1);f(e,Y+i,br-e*2,1,i<1||i===rh-1?3:(i%6===5?dD:s===3&&i<9?0:dA));f(e,Y+i,1,1,3);f(br-e-1,Y+i,1,1,3)}
 if(s!==3)for(let i=0;i<rh-6;i+=6)for(let j=(i%12?4:8);j<br-6;j+=10)f(j,Y+i+3,1,3,dD);
 f(tx+1,U-16,14,16,3);f(tx+3,U-14,10,14,tuer_);f(tx+10,U-7,1,2,fb(P,0,'#ffd95e'));
 const fe=(x,y)=>{f(x,y,11,9,3);f(x+1,y+1,9,7,P.f?(nacht?'#ffdc62':'#8fd3f0'):nacht?0:1);if(P.f&&!nacht)f(x+2,y+2,2,2,'#e3f6ff');f(x+5,y+1,1,7,3)};for(const wx of pub&&br>70?[8,tx-16,tx+20,br-20]:[9,br-19])if(Math.abs(wx-tx)>=13)fe(wx,U-15);
 if(b.st>2)for(const wx of[9,br-20])fe(wx,U-28);
 if(!pub&&b.i%3===1||['schmiede','baeckerei','kaeserei'].includes(b.art)||!pub&&w.tech[TI.ofen].lebt){f(br-17,Y-5,8,12,3);f(br-16,Y-4,6,10,fb(P,1,'#b0705a'))}
 if(pub){const T=typ(w,b.art),z=SCHILD[b.art]||(T.erf&&BZEICHEN[T.erf.b])||SCHILD.lager;f(tx,Y+rh-13,17,12,3);f(tx+1,Y+rh-12,15,10,0);z.forEach((q,j)=>[...q].forEach((ch,i)=>{if(ch==='1')f(tx+5+i,Y+rh-10+j,1,1,P.f?dD:3)}))}
 if(b.art==='rathaus'||b.art==='gericht'){f(br/2-1,Y-14,2,16,3);f(br/2+1,Y-13,12,7,3);f(br/2+1,Y-12,11,5,fb(P,1,b.art==='rathaus'?'#e0434f':'#d8b13a'))}
 if(b.art==='tempel'){f(br/2-5,Y-13,10,14,3);f(br/2-4,Y-12,8,13,0);f(br/2-1,Y-9,2,6,3);f(br/2-7,Y-16,14,4,3)}
 if(bp<9){if(!b.um){const ab=U-Math.max(5,Math.round((U-Y)*(b.p||0)));g.clearRect(0,0,c.width,ab)}const t0=b.um?Y-2:U-40;for(const x of[1,br>>1,br-3])f(x,t0,2,U-t0,fb(P,3,'#6b4529'));for(let y=t0+6;y<U;y+=14)f(0,y,br,2,fb(P,2,'#a8743f'));f(4,U-4,10,4,fb(P,1,'#c9995f'))}
 bauLager.set(key,c);return c}
const TIER={schaf:["..........",".11111....","1000001.3.","10000013333","1000001333.",".11111.....",".3...3....."],kuh:["...........","3.......3..","30033003330","330033003333","0033003333.","3003300333.",".3..3.3..3."]};
const tierLager={};
function tierBild(a,P,pk){const k=a+pk;if(tierLager[k])return tierLager[k];const c=mk(13,8),g=c.getContext('2d');TIER[a].forEach((z,y)=>[...z].forEach((ch,x)=>{if(ch!=='.'){g.fillStyle=fb(P,+ch,a==='kuh'?['#fffaf0','','','#6b3f2a'][+ch]:['#fffdf6','#d3cbbd','','#4a3a3a'][+ch]);g.fillRect(x,y,1,1)}}));return tierLager[k]=c}

/* ============ ZUSTAND ============ */
{const $=i=>document.getElementById(i),cv=$('bild'),cx=cv.getContext('2d'),KEY='goetterdorf1';
let altHtml='',pause=false,dsel=null,reg=null,abfrage=null,w,tempo=4.5,acc=0,sel=null,geb=null,folge=true,cam={x:46*16,y:41*16},zoom=2,arm=null,tab='person',eff=[],gedrueckt=false,neuFrage=0,letzteChr=0,boxT=0;
const HAND={sammeln:'Sucht Beeren und Fische',essen:'Essen',schlafen:'Schlafen',heilen:'Zum Heiler',lernen:'Zur Schule',spielen:'Spielen',arbeiten:'Arbeiten',plaudern:'Plaudern',feiern:'Ins Wirtshaus',beten:'Beten',tuefteln:'Forscht im Beruf',werben:'Umwerben',ueben:'Üben',verweilen:'Zeit am Ort',helfen:'Mithelfen',besuchen:'Besuch machen',staunen:'Staunen gehen',theater:'Ins Theater',laterne:'Zerstreuung suchen',stehlen:'Stehlen',raechen:'Rache nehmen',heimlich:'Heimliches Treffen',haft:'Im Arrest',versuchen:'Arbeitet am eigenen Ziel'};
function speichern(){w.zeit=Date.now();try{localStorage.setItem(KEY,JSON.stringify(w));return true}catch{return false}}
const lokal=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
let war=false;
function start(hot){let d=ladeWelt(hot)||ladeWelt(lokal(KEY));war=!!d;if(d)setzeWelt(d);else neuesDorf();
 sage(war?`Willkommen zurück. Im Dorf leben ${w.npc.length} Menschen.`:'Du bist der Gott dieses Tals. Tippe auf Menschen und lies ihre Gedanken.',9);
 requestAnimationFrame(bild);verbinde()}
function setzeWelt(d){w=d;eff=[];geb=dsel=reg=null;arm=null;folge=true;letzteChr=w.t;acc=0;altHtml='';const b=w.npc.find(n=>n.job==='tueftler')||w.npc.find(n=>n.job==='heiler')||w.npc[0];sel=b?b.id:null;tab='person';malTabs()}
function neuesDorf(){const d=neueWelt(Date.now()&0x7fffffff);for(let i=0;i<TPH*2.5;i++)tick(d);setzeWelt(d)}
fx=(n,art)=>{if(tempo>100&&!['idee','tod','stern'].includes(art))return;eff.push({id:n.id,x:n.x*16,y:n.y*16,i:n.innen,art,t:performance.now()});if(eff.length>40)eff.shift()};

function sage(t,sek=5,wahl,dann=traum){const b=$('box');b.textContent=t;b.hidden=false;boxT=performance.now()+sek*1000;if(wahl){if(dann===traum)boxT=1/0;const d=document.createElement('div');for(const[k,l]of wahl){const e=document.createElement('button');e.textContent=l;e.onclick=ev=>{ev.stopPropagation();dann(k)};d.append(e)}b.append(d)}}
$('box').onclick=()=>{$('box').hidden=true;if(arm){arm=null;malKraft()}};

/* ---------- Zeichnen ---------- */
let zuletzt=0,uiT=0,saveT=0;
// Hinter einem Fenster steht die Karte still. Rechnet eine KI auf demselben Geraet, laeuft das Spiel gedrosselt, damit Chrome antwortet.
const drossel=()=>kiLaeuft&&ki.art==='homedroid';
function bild(t){if(fart){zuletzt=t;return void setTimeout(()=>requestAnimationFrame(bild),120)}const eng=drossel();if(t-zuletzt<(eng?70:FASSUNG==='homedroid'?30:0))return void requestAnimationFrame(bild);
 const dt=Math.min(.1,(t-zuletzt)/1000);zuletzt=t;
 acc+=pause?0:dt*(eng?Math.min(tempo,120):tempo);let k=Math.min(60,acc|0);acc-=acc|0;while(k--)tick(w);
 male(t);if(t-uiT>(eng?900:300)){uiT=t;malUI()}if(t-saveT>15000){if(saveT)speichern();saveT=t}
 if(boxT<t)$('box').hidden=true;requestAnimationFrame(bild)}
function herde(t){const l=[],n=Math.min(30,Math.round(w.vieh.schaf+w.vieh.kuh)),ku=Math.min(n,Math.round(w.vieh.kuh*n/Math.max(1,w.vieh.schaf+w.vieh.kuh))),wd=WEIDEN.filter(f=>w.offen[gebietVon(f[0]+1,f[1]+1)]);if(!wd.length)return l;for(let i=0;i<n;i++){const f=wd[i%wd.length],a=rnd2(i,3),b=rnd2(i,7),x=(f[0]+.6+a*(f[2]-1.8))*16+Math.sin(t/4200+i*2.1)*9,y=(f[1]+.5+b*(f[3]-1.4))*16+Math.cos(t/5300+i)*5;l.push([{tier:i<ku?'kuh':'schaf'},x,y])}return l}
function male(t){const dpr=Math.min(3,devicePixelRatio||1),B=cv.clientWidth,Hh=cv.clientHeight;if(!B)return;
 if(cv.width!==Math.round(B*dpr)||cv.height!==Math.round(Hh*dpr)){cv.width=Math.round(B*dpr);cv.height=Math.round(Hh*dpr)}
 const z=Math.max(1,Math.round(zoom*dpr)),h=stunde(w),nacht=tempo<100&&(h>=20.5||h<5.5),s=saison(w),P=palette(s,nacht),pk=s+(nacht?4:0),f=tempo<100?acc:1;
 const lage=n=>[(n.px+(n.x-n.px)*f)*16,(n.py+(n.y-n.py)*f)*16];
 const vh0=cv.height/z,S=sel&&N(w,sel);if(folge&&dsel){const d=w.dinge.find(d=>d.id===dsel);if(d){cam.x+=(d.x*16+8-cam.x)*.1;cam.y+=(d.y*16-cam.y)*.1}}if(folge&&S){const[x,y]=lage(S),e=tempo>100?.05:.12;cam.x+=(x+8-cam.x)*e;const bx=$('box');cam.y+=(y+8+(bx.hidden||vh0>300?0:bx.offsetHeight/2/(z/dpr))-cam.y)*e}
 const vw=cv.width/z,vh=cv.height/z;const kl=(c,v,m)=>v>=m?m/2:klemm(c,v/2,m-v/2);cam.x=kl(cam.x,vw,W*16);cam.y=kl(cam.y,vh,H*16);
 const ox=Math.round((cam.x-vw/2)*z)/z,oy=Math.round((cam.y-vh/2)*z)/z;
 cx.imageSmoothingEnabled=false;cx.setTransform(1,0,0,1,0,0);cx.fillStyle=fb(P,2,['#4c9a50','#43904a','#a88a48','#c3d4e0']);cx.fillRect(0,0,cv.width,cv.height);cx.setTransform(z,0,0,z,-ox*z,-oy*z);
 cx.drawImage(boden_(w,nacht),0,0);
 const schat=P.f?'rgba(24,28,56,.3)':2,rot_=P.f?'#e8304f':3;const F=(x,y,a,b,c)=>{cx.fillStyle=fuell(P,c);cx.fillRect(x,y,a,b)};
 // Windmuehle
 const df=tempo<100?((w.t%10)+acc)/10:1,da=[...w.npc.filter(n=>!n.innen).map(n=>[n,...lage(n)]),...w.dinge.map(d=>[d,(d.px+(d.x-d.px)*df)*16,(d.py+(d.y-d.py)*df)*16+(d.art==='bau'||!d.fertig?16:0)]),...GL.filter(b=>b.x*16<ox+vw&&(b.x+b.w)*16>ox&&b.y*16-HOCH<oy+vh&&(b.y+b.h)*16>oy).map(b=>[b,b.x*16,(b.y+b.h-1)*16-2]),...herde(t)].sort((a,b)=>a[2]-b[2]);
 for(const[n,x,y]of da){if(n.tier){cx.drawImage(tierBild(n.tier,P,pk),Math.round(x),Math.round(y+6));continue}if(n.soll!==undefined||n.st!==undefined){cx.drawImage(bauBild(w,n,P,pk,nacht),n.x*16,n.y*16-HOCH);if(geb===n.i)F(n.x*16+(n.w*8)-3,n.y*16-HOCH-2+Math.round(Math.sin(t/200)),6,3,rot_);continue}if(n.art){const d=n,fr=(t/(d.art==='bau'?350:420)+d.id|0)%2,b=dingBild(d,P,pk,fr),hoch=d.fertig&&d.art==='wesen'&&fliegt(d)?10+Math.round(Math.sin(t/500+d.id)*3):0,X=Math.round(x+8+(d.art==='bau'?(d.gr-1)*8:0)-b.width/2),Y=Math.round(y+16-b.height-hoch);if(X>ox+vw||Y>oy+vh||X+b.width<ox||Y+b.height<oy)continue;if(hoch)F(X+(b.width>>2),y+13,b.width>>1,3,schat);if(d.dir===1){cx.save();cx.translate(X+b.width,Y);cx.scale(-1,1);cx.drawImage(b,0,0);cx.restore()}else cx.drawImage(b,X,Y);if(d.fertig&&d.zug.includes('leuchten'))for(let i=0;i<4;i++){const q=(t/900+i*.27)%1;F(X+rnd2(i,d.id)*b.width|0,Y+b.height*(1-q)|0,1,q<.5?3:1,0)}if(dsel===d.id)F(X+(b.width>>1)-3,Y-5+Math.round(Math.sin(t/200)),6,2,rot_);continue}if(x<ox-20||y<oy-20||x>ox+vw+4||y>oy+vh+4)continue;const geht=n.act&&!n.act.da&&(n.x!==n.px||n.y!==n.py),st=geht&&tempo?(f%1<.5?0:(n.x+n.y)&1?1:2):0;
  const ar=n.act&&n.act.da&&n.act.k==='arbeiten'&&tempo&&(t/350+n.id|0)%2;F(Math.round(x)+3,Math.round(y)+14,10,2,schat);
  cx.drawImage(figur(n,w,P,pk,st),Math.round(x*z)/z,Math.round((y-1)*z)/z+(ar?1:0));
  if(n.fav&&n!==S){const X=Math.round(x)+4,Y=Math.round(y)-9;['...3...','..303..','3330333','3000003','.30003.','.30303.','.33.33.'].forEach((q,j)=>[...q].forEach((c,i)=>{if(c!=='.')F(X+i,Y+j,1,1,P.f&&c==='0'?'#ffd23f':+c)}))}
  if(n.segen>w.t&&(t/200+n.id|0)%4===0)F(x+1+(t/90|0)%14,y-2,1,2,P.f?'#ffe27a':0)}
 if(S&&!S.innen){const[x,y]=lage(S),o=Math.round(Math.sin(t/200));F(x+4,y-8+o,8,2,rot_);F(x+5,y-6+o,6,2,rot_);F(x+6,y-4+o,4,1,rot_);F(x+7,y-3+o,2,1,rot_)}
 else if(S&&S.act){const b=GEB[SPOTS[S.act.s].g];if(b){const x=b.x*16+(b.w>>1)*16,y=b.y*16+b.h*16-20,o=Math.round(Math.sin(t/200));F(x+4,y-8+o,8,2,rot_);F(x+5,y-6+o,6,2,rot_);F(x+6,y-4+o,4,2,rot_)}}
 if(w.tech[TI.muehle].lebt){const b=GEB[GI('baeckerei')],mx=b.x*16+14,my=(b.y+b.h)*16-42-(b.st-1)*10,a=t/900;for(let i=0;i<4;i++)for(let r=2;r<17;r++){const q=a+i*Math.PI/2,x=Math.round(mx+Math.cos(q)*r),y=Math.round(my+Math.sin(q)*r);F(x-1,y-1,3,3,3);if(r>5)F(x,y,1,1,0)}F(mx-2,my-2,5,5,3)}
 // Rauch
 for(const b of GL)if(b.fertig)if((b.art==='schmiede'||b.art==='baeckerei')&&h>6&&h<18||b.art==='haus'&&w.tech[TI.ofen].lebt&&s>=2)for(let i=0;i<3;i++){const p=(t/2600+i/3+b.i*.17)%1;F(Math.round(b.x*16+(b.art==='haus'&&b.w>4?72:b.w*16)-14+Math.sin(p*5+b.i)*3),Math.round((b.y+b.h)*16-56-(b.st-1)*10-p*20),4-p*2|0,4-p*2|0,nacht?1:0)}
 if(nacht)for(const b of GL)if(b.art==='haus'&&w.npc.some(n=>n.innen&&n.act&&n.act.k==='schlafen'&&n.act.s===b.i))for(let i=0;i<2;i++){const p=(t/2500+i/2+b.i*.13)%1,x=Math.round(b.x*16+20+p*8),y=Math.round(b.y*16-p*14);F(x,y,4,1,0);F(x+2,y+1,1,1,0);F(x+1,y+2,1,1,0);F(x,y+3,4,1,0)}
 eff=eff.filter(e=>t-e.t<2200);
 for(const e of eff){const n=N(w,e.id);let x=e.x,y=e.y;if(n&&!n.innen)[x,y]=lage(n);else if(e.i)y-=26;x=Math.round(x);y=Math.round(y)-14-Math.min(3,(t-e.t)/80|0);F(x+3,y,11,11,3);F(x+2,y+1,13,9,3);F(x+3,y+1,11,9,0);F(x+7,y+11,3,1,3);ICON[e.art].forEach((q,j)=>[...q].forEach((c,i)=>{if(c==='1')F(x+6+i,y+(ICON[e.art].length===3?4:3)+j,1,1,P.f?({herz:'#e8304f',idee:'#d99a12',wut:'#d8432e',note:'#3f74d1',gebet:'#c08a1c',krank:'#5f9a3a',stern:'#d99a12'}[e.art]||3):3)}))}
 // Wetter
 if(w.regen>w.t||s===3){const re=w.regen>w.t&&s!==3;for(let i=0;i<70;i++){const a=rnd2(i,1),b=rnd2(i,2),v=re?1.6:.18,y=(b+t/1000*v*(.7+a*.6))%1,x=(a+(re?-y*.1:Math.sin(t/900+i)*.02)+1)%1;F(ox+x*vw|0,oy+y*vh|0,re?1:2,re?6:2,P.f?(re?'#5b93dc':nacht?'#dbe6fa':i%3?'#ffffff':'#b4cbe4'):re?2:0)}}}

/* ---------- Bedienung der Karte ---------- */
const zeiger=new Map();let weit=0,abst=0;
const welt=e=>{const r=cv.getBoundingClientRect(),dpr=Math.min(3,devicePixelRatio||1),z=Math.max(1,Math.round(zoom*dpr))/dpr;return[cam.x+(e.clientX-r.left-r.width/2)/z,cam.y+(e.clientY-r.top-r.height/2)/z,z]};
cv.onpointerdown=e=>{zeiger.set(e.pointerId,[e.clientX,e.clientY]);if(zeiger.size===1)weit=0;try{cv.setPointerCapture(e.pointerId)}catch{}};
cv.onpointermove=e=>{const p=zeiger.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];zeiger.set(e.pointerId,[e.clientX,e.clientY]);
 if(zeiger.size===2){const[a,b]=[...zeiger.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(abst)setZoom(zoom*d/abst);abst=d;weit=99;return}
 weit+=Math.abs(dx)+Math.abs(dy);if(weit>8){folge=false;const z=welt(e)[2];cam.x-=dx/z;cam.y-=dy/z}};
const los=e=>{if(!zeiger.delete(e.pointerId))return;abst=0;if(e.type==='pointerup'&&weit<=8&&!zeiger.size)tippe(e)};cv.onpointerup=los;cv.onpointercancel=los;
cv.onwheel=e=>{e.preventDefault();setZoom(zoom*(e.deltaY<0?1.15:.87))};
cv.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();folge=false;cam.x+=d[0]*24;cam.y+=d[1]*24}};
function setZoom(z){zoom=klemm(z,.7,6)}$('zp').onclick=()=>setZoom(zoom*1.4);$('zm').onclick=()=>setZoom(zoom/1.4);
function tippe(e){const[x,y,z]=welt(e);let b=null,d=Math.max(12,22/z);for(const n of w.npc)if(!n.innen){const q=Math.hypot(n.x*16+8-x,n.y*16+7-y);if(q<d){d=q;b=n}}
 const D=w.dinge.map(d=>{const g=d.gr*10+6;return[Math.hypot(d.x*16+8+(d.art==='bau'?(d.gr-1)*8:0)-x,d.y*16-(fliegt(d)?6:0)-y),g,d]}).filter(e=>e[0]<e[1]).sort((a,b)=>a[0]-b[0])[0];if(D&&!arm&&D[0]<d){dsel=D[2].id;sel=geb=reg=null;folge=true;tab='person';return malTabs()}
 if(b)return waehle(b.id);const g=GL.find(g=>x>=g.x*16&&x<(g.x+g.w)*16&&y>=g.y*16-6&&y<(g.y+g.h)*16)||PLATZ.find(g=>w.offen[g.geb]&&x>=g.x*16&&x<(g.x+g.w)*16&&y>=g.y*16&&y<(g.y+g.h)*16);if(arm)return;const rg=gebietVon(x/16|0,y/16|0);if(!g&&w.offen[rg])return;geb=g?g.i:null;reg=g?null:rg;sel=dsel=null;tab='person';$('blatt').scrollTop=0;malTabs()}
function waehle(id){const n=N(w,id);if(!n)return;sel=id;geb=dsel=reg=null;folge=true;if(arm)return kraftAuf(n);if(tab!=='person'){tab='person'}malTabs();$('blatt').scrollTop=0}

/* ---------- Kraefte ---------- */
$('kraefte').innerHTML=KRAFT.map(k=>`<button data-k="${k.k}" title="${k.t}">${k.n}<small>${k.c}</small></button>`).join('');
$('kraefte').onclick=e=>{const b=e.target.closest('button');if(!b)return;const K=KRAFT.find(k=>k.k===b.dataset.k);if(arm===K.k){arm=null;$('box').hidden=true;return malKraft()}
 if(!w.frei&&w.mana<K.c){arm=null;malKraft();return sage(`${K.n} kostet ${K.c} Glaube. Glaube wächst, wenn Menschen beten.`)}
 if(!K.ziel){arm=null;malKraft();return sage(wirke(w,K.k))}
 arm=K.k;malKraft();const S=N(w,sel);sage(`${K.n}: ${K.t} Tippe auf eine Person${S?`, auch noch einmal auf ${S.name}`:''}.`,60)};
function kraftAuf(n){if(arm==='traum')return sage(`Wovon soll ${n.name} träumen?`,0,Object.entries(ZIELE).filter(([k])=>k!=='beruf'&&k!=='heirat'&&(k!=='familie'||alter(w,n)>=18)));const r=wirke(w,arm,n);arm=null;malKraft();sage(r);tab='person';malTabs()}
function traum(k){const n=N(w,sel);arm=null;malKraft();sage(n?wirke(w,'traum',n,k):'Diese Person lebt nicht mehr.');tab='person';malTabs()}
function malKraft(){for(const b of $('kraefte').children){const K=KRAFT.find(k=>k.k===b.dataset.k);b.className=arm===K.k?'arm':!w.frei&&w.mana<K.c?'zu':''}$('gz').textContent=w.frei?'unbegrenzt':Math.floor(w.mana)+' von 100';$('glaube').querySelector('b').style.width=(w.frei?100:w.mana)+'%'}

/* ---------- Tempo und Tabs ---------- */
$('tempo').onclick=e=>{const b=e.target.closest('button');if(b){tempo=+b.dataset.v;malUI()}};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.dataset.t;$('blatt').scrollTop=0;malTabs()}};
function malTabs(){for(const b of $('tabs').children)b.setAttribute('aria-selected',b.dataset.t===tab);malUI()}
const bl=$('blatt');bl.addEventListener('pointerdown',()=>gedrueckt=true);for(const e of['pointerup','pointercancel'])addEventListener(e,()=>setTimeout(()=>gedrueckt=false,60));
bl.onclick=e=>{const fs=e.target.closest('[data-stern],[data-filter],[data-gesch]');if(fs){const d=fs.dataset;if(d.stern)return sternKlick(+d.stern);if(d.gesch){gesch=d.gesch;return malUI(true)}return filterKlick(d.filter)}const b=e.target.closest('[data-id],[data-a],[data-ding]');if(!b){const x=e.target.closest('[data-bau],[data-ges],[data-geb]');if(!x)return;if(x.dataset.geb){geb=+x.dataset.geb;sel=dsel=reg=null;folge=false;const p=PLATZ[geb];cam.x=(p.x+p.w/2)*16;cam.y=(p.y+p.h/2)*16;tab='person';bl.scrollTop=0;malTabs();return}if(!w.schoepfer)return;if(x.dataset.bau){const a=x.dataset.bau;if(geb!==null&&!GEB[geb]&&!bauHindernis(w,a)){const g=baue(w,geb,a);fertigBauen(w,g)}}if(x.dataset.ges){const k=x.dataset.ges;if(!GES[k])return;if(hat(w,k))hebeAuf(w,k,`Eine göttliche Stimme hebt ein Gesetz auf: ${GES[k].n}.`);else{if(w.recht.st<1)w.recht.st=1;erlasse(w,k,0,0,'');const g=w.gesetze.find(g=>g.k===k);if(g)g.gott=1}letzteChr=w.t;sage(w.chron.at(-1).txt,5)}speichern();return malUI(true)}if(b.dataset.ding){dsel=+b.dataset.ding;sel=geb=reg=null;folge=true;tab='person';malTabs();return}if(b.dataset.id)return waehle(+b.dataset.id);
 const a=b.dataset.a;if(a==='folge')folge=!folge;if(a==='save')return oeffneStaende();
 if(a==='frei')w.frei=!w.frei;if(a==='klassisch')schalteFarben();if(a==='schoepfer')w.schoepfer=!w.schoepfer;if(a==='gewerbe')schalteGewerbe(w,!w.gewerbe);if(a==='autoki'){ki.auto=!ki.auto;kiSichern()}if(a==='ideeki'){holeIdeen(true);return}if(a==='planneu'){const n=N(w,sel),z=n&&n.ziele.find(z=>z.k==='eigen'&&z.neu);if(z)planAnpassen(n,z,true);return}if(a==='recht'){tab='recht';bl.scrollTop=0;return malTabs()}if(w.schoepfer){if(a==='g_offen'&&reg&&!w.offen[reg])erschliesse(w,reg);const G=geb!==null&&GEB[geb];if(G&&a==='b_fertig')fertigBauen(w,G);if(G&&a==='b_stufe'&&G.st<3&&!G.um){starteAusbau(w,G);fertigBauen(w,G)}if(G&&a==='b_weg'&&abreissbar(w,G)){if(abfrage==='weg'+geb){abfrage=null;abreissen(w,G)}else abfrage='weg'+geb}else abfrage=null}if(a==='edit')return oeffneEditor();if(a==='ki')return oeffneKI();if(a==='hoer'){const n=N(w,sel),g=n&&partnerVon(n);return g&&oeffneDialog(n,g)}if(a==='suche'){const l=w.npc.filter(n=>partnerVon(n));if(!l.length)return sage('Gerade unterhält sich niemand. Tagsüber und am Abend klappt es besser.');const n=l[Math.random()*l.length|0];return waehle(n.id)}if(a==='neu'){if(Date.now()-neuFrage<5000){neuFrage=0;neuesDorf();speichern();cloudFrei=true;sage('Ein neues Dorf entsteht.');return}neuFrage=Date.now()}malUI(true)};

/* ---------- Seiten ---------- */
const bar=(n,v,x='',t)=>`<div class="z ${x}"><span>${n}</span><i><b style="width:${Math.round(klemm(v)*100)}%"></b></i><span>${t??Math.round(v*100)}</span></div>`;
const chip=(n,z)=>`<button data-id="${n.id}">${n.name}${z?` <small>${z}</small>`:''}</button>`;
const wann=t=>`Jahr ${(t/TPY|0)+1}, ${ZEITEN[(t/TPD|0)%4]}`;
const SEITE={
person(){if(dsel){const d=w.dinge.find(d=>d.id===dsel);if(!d){dsel=null;return'<h2>Verschwunden</h2>'}const F_=FORM[d.art][d.form],W_=N(w,d.vonId);
  return d.fertig?`<h2>${d.name}</h2><p>${F_}. ${d.zug.length?'Merkmale: '+d.zug.map(z=>ZUG[z]).join(', ')+'. ':''}${WIRK[d.wirk]}.</p><h3>Herkunft</h3><p>${d.von} hat das Ziel „${d.txt}“ erreicht, ${wann(d.fertig)}.</p>${W_?`<div class="chips">${chip(W_,beruf(W_,w))}</div>`:''}<p class="leise" style="margin-top:8px">${w.npc.filter(n=>(n.sah||[]).includes(d.id)).length} von ${w.npc.length} Menschen haben es schon gesehen.</p>`:`<h2>${d.art==='bau'?'Eine Baustelle':'Seltsame Spuren'}</h2><p>Hier geschieht etwas. ${d.von} verfolgt das Ziel „${d.txt}“.</p>${bar('Fortschritt',d.stufe,'rot',Math.round(d.stufe*100)+' %')}${W_?`<div class="chips" style="margin-top:8px">${chip(W_,beruf(W_,w))}</div>`:''}`}
 if(reg){const G=GEBIET[reg],k={holz:G.holz||0,werk:G.werk||0,stein:G.stein||0},f=fehlt(w,k);return w.offen[reg]?`<h2>${G.n}</h2>`:`<h2>${G.n}</h2><p>Noch nicht erschlossen. ${G.t}.</p><h3>Dafür braucht das Dorf</h3><p>${kostenText(k)} und mindestens ${G.p} Menschen.${f.length?` Es fehlen: ${f.join(', ')}.`:''}</p>${w.schoepfer?`<div class="chips" style="margin-top:10px"><button data-a="g_offen">Sofort erschließen</button></div>`:'<p class="leise" style="margin-top:8px">Das Rathaus entscheidet, wann es so weit ist. Im Schöpfermodus geht es sofort.</p>'}`}
 if(geb!==null&&!GEB[geb])return`<h2>Freies Grundstück</h2><p class="leise">${GEBIET[PLATZ[geb].geb].n}</p>${w.schoepfer?`<h3>Bauen</h3><div class="chips">${[...Object.keys(TYP),...w.erf.filter(e=>e.geb&&e.lebt).map(e=>'e'+e.id)].filter(a=>!bauHindernis(w,a)&&(!typ(w,a).geb||typ(w,a).geb===PLATZ[geb].geb||typ(w,a).geb==='west')).map(a=>`<button data-bau="${a}">${typ(w,a).n}</button>`).join('')}</div><p class="leise" style="margin-top:8px">Im Schöpfermodus kostet das nichts und steht sofort.</p>`:'<p style="margin-top:8px">Hier kann das Rathaus bauen lassen. Im Schöpfermodus baust du selbst.</p>'}`;
 if(geb!==null){const g=GEB[geb],T=typ(w,g.art),drin=w.npc.filter(n=>n.innen&&n.act&&n.act.s===geb),wo=w.npc.filter(n=>n.home===geb),j={schule:'lehrer',heiler:'heiler',rathaus:'meister',baeckerei:'baecker',schmiede:'schmied',wirtshaus:'wirt',saege:'holz',hof:'bauer'}[g.art]||T.job,ar=w.npc.filter(n=>n.job===j&&j),k=g.st<3?kosten(w,g.art,g.st+1):null;
  return`<h2>${g.name}</h2><p class="leise">${g.art==='haus'?`Platz für ${PLATZGELD[g.st]||0} Menschen. `:''}Stufe ${g.st} von 3${T.erf?`, entstanden aus der Erfindung ${T.erf.n}`:''}.</p>
  ${!g.fertig||g.um?`<div style="margin-top:8px">${bar(g.fertig?'Ausbau':'Im Bau',g.p,'rot',Math.round(g.p*100)+' %')}</div>`:''}
  ${T.erf?`<p style="margin-top:6px">${erfWirkung(T.erf)}</p>`:''}
  ${g.fertig?`<h3>Gerade drinnen</h3>${drin.length?`<div class="chips">${drin.map(n=>chip(n,HAND[n.act.k])).join('')}</div>`:'<p class="leise">Niemand.</p>'}`:''}
  ${g.art==='haus'?`<h3>Hier wohnen</h3><div class="chips">${wo.map(n=>chip(n,Math.floor(alter(w,n))+' J.')).join('')||'<p class="leise">Das Haus steht leer.</p>'}</div>`:j?`<h3>Hier arbeiten</h3><div class="chips">${ar.map(n=>chip(n)).join('')||'<p class="leise">Niemand.</p>'}</div>`:''}
  ${k&&g.fertig&&!g.um?`<h3>Nächste Stufe</h3><p>${kostenText(k)}. Es gehört eine Erfindung im Bereich Bauen dazu.</p>`:''}
  ${w.schoepfer?`<h3>Schöpfermodus</h3><div class="chips">${!g.fertig||g.um?'<button data-a="b_fertig">Sofort fertigstellen</button>':g.st<3?'<button data-a="b_stufe">Sofort ausbauen</button>':''}${abreissbar(w,g)?`<button data-a="b_weg">${abfrage==='weg'+geb?'Wirklich abreißen?':'Abreißen'}</button>`:''}</div>${abreissbar(w,g)?'':'<p class="leise">Dieses Gebäude ist unverzichtbar.</p>'}`:''}`}
 const n=N(w,sel);if(!n)return favLeiste()+'<h2>Niemand ausgewählt</h2><p>Tippe auf der Karte auf einen Menschen oder ein Gebäude. Alle Menschen stehen im Tab Leute.</p>';
 const A=n.act,m=stimmung(w,n),p=n.partner&&N(w,n.partner),el=n.eltern.map(e=>N(w,e)).filter(Boolean),ki=n.kinder.map(e=>N(w,e)).filter(Boolean);
 const rel=Object.entries(n.rel).map(([i,v])=>[N(w,i),v]).filter(e=>e[0]&&e[0]!==p&&!el.includes(e[0])&&!ki.includes(e[0])).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,6),mx=Math.max(.01,...n.opt.map(o=>o.v)),kw=TECH.filter(t=>kann(n,t.k));
 return`${favLeiste()}<div class="wer"><canvas id="port" width="16" height="16"></canvas><div><h2>${n.name}</h2><p>${n.titel?`${n.titel}<br>`:''}${Math.floor(alter(w,n))} Jahre, ${beruf(n,w)}<br><span class="leise">Generation ${n.gen}, ${Math.floor(n.taler)} Taler, Stimmung ${m>.7?'glänzend':m>.55?'gut':m>.4?'mäßig':m>.25?'gedrückt':'verzweifelt'}${n.krank?', krank':''}${n.segen>w.t?', gesegnet':''}</span></p></div><div class="wk">${stern(n)}<button class="knopf" data-a="folge">${folge?'Folgt':'Folgen'}</button></div></div><button class="knopf" data-a="edit" style="margin-top:10px">Person bearbeiten</button> ${(()=>{const g=partnerVon(n);return g?`<button class="knopf voll" data-a="hoer" style="margin-top:10px">Zuhören: mit ${g.name}</button>`:`<button class="knopf" data-a="suche" style="margin-top:10px">Gespräch suchen</button>`})()}
 <div class="tun"><b>${A?((A.k==='werben'||A.k==='besuchen')&&N(w,A.x)?(A.k==='werben'?'Umwirbt ':'Besucht ')+N(w,A.x).name:HAND[A.k])+(A.da?'':', noch unterwegs'):'Überlegt'}</b>${A?A.why+'.':''}</div>
 <h3>Abgewogen</h3>${n.opt.map((o,i)=>bar(HAND[o.k],o.v/mx,i?'':'erst rot',o.v.toFixed(2).replace('.',','))).join('')}
 <h3>Bedürfnisse</h3>${NEEDS.map(k=>bar(NEEDNAME[k],n.need[k],n.need[k]<.3?'rot':'')).join('')}${bar('Gesundheit',n.hp,n.hp<.5?'rot':'')}${bar('Glaube',n.glaube)}
 ${n.ziele.length||ideePasst(w,n)?`<h3>Lebensziele und Ideen</h3>${n.ziele.map((z,i)=>{const h=hindernis(w,n,z);return`<p>${n.ziele.length>1?i+1+'. ':''}${zielText(w,n,z)}${h?` <span class="leise">${h}</span>`:''}</p>${z.k==='eigen'?z.teile.map((p,j)=>j<z.i?`<div class="teil ok">✓ ${p.txt||zielText(w,n,p)}</div>`:j===z.i?`<div class="teil"><b>${p.txt||zielText(w,n,p)}</b>${bar(p.k==='frei'?`${p.n||0} von ${p.m} gelungen, ${p.v||0} ${p.v===1?'Versuch':'Versuche'}, Ort: ${STELLE[p.o][0]}`:zielText(w,n,p),stand(w,n,p),'rot zwei')}${p.gew?`<span class="leise">Bringt: ${p.gew}</span>`:''}</div>`:`<div class="teil leise">${p.txt||zielText(w,n,p)}${p.b&&p.b.length?` (braucht: ${p.b.join(', ')})`:''}</div>`).join('')+(z.ende||z.erg?`<div class="teil leise">Am Ende: ${n.name} ${endeText(w,n,z)}.</div>`:'')+(z.plan&&z.i<z.teile.length-1?`<p class="leise">${planLaeuft===n.id?'Die KI denkt den Plan neu …':ki.art==='aus'?'':'Spätere Schritte sind ein Entwurf und können sich ändern.'}</p>`:'')+(z.plan&&z.neu&&planLaeuft!==n.id&&ki.art!=='aus'&&(ki.art==='claude'||!ki.auto)?`<button class="knopf" data-a="planneu">Plan an das Geschehen anpassen</button>`:''):''}`}).join('')}${ideePasst(w,n)?(o=>bar(ideeName(w,n),o.fo||0,'',Math.round((o.fo||0)*100)+' %')+(o.fehlt&&o.fo>=.99?`<p class="leise">Es fehlt an: ${o.fehlt}.</p>`:''))(ideeStand(w,n)):''}`:''}
 ${(n.besitz||[]).length?`<h3>Errungen</h3><p>${n.besitz.map(b=>b.n).join(', ')}</p>`:''}
 <h3>Charakter</h3>${GUTE.map(k=>bar(GENNAME[k],n.gene[k])).join('')}<h3>Schattenseiten</h3>${MAKEL.map(k=>bar(GENNAME[k],n.gene[k],n.gene[k]>.6?'rot':'')).join('')}${bar('Ansehen',n.ruf??.6)}${bar('Unmut',n.unmut||0,(n.unmut||0)>.4?'rot':'')}
 <h3>Familie</h3>${p||el.length||ki.length?`<div class="chips">${p?chip(p,'Ehe'):''}${el.map(e=>chip(e,'Elternteil')).join('')}${ki.map(e=>chip(e,'Kind, '+Math.floor(alter(w,e))+' J.')).join('')}</div>`:'<p class="leise">Keine lebenden Angehörigen.</p>'}${n.elternN?`<p class="leise">Kind von ${n.elternN}.</p>`:''}
 ${rel.length?`<h3>Beziehungen</h3><div class="chips">${rel.map(([o,v])=>chip(o,v>.5?'enge Freundschaft':v>.2?'mag sich':v>-.1?'bekannt':'zerstritten')).join('')}</div>`:''}
 ${n.mem.length?`<h3>Erinnerungen</h3>${[...n.mem].reverse().map(e=>`<div class="zeile"><time>${wann(e.t)}</time>${e.txt}</div>`).join('')}`:''}
 ${kw.length||(n.kn||[]).length?`<h3>Beherrscht</h3><p>${[...kw.map(t=>t.n),...w.erf.filter(e=>e.lebt&&(n.kn||[]).includes(e.id)).map(e=>e.n)].join(', ')}</p>`:''}`},
dorf(){const L=w.lager,p=w.npc.length,j={};for(const n of w.npc)if(n.job)j[n.job]=(j[n.job]||0)+1;
 return`<h2>${p} Menschen in ${GL.filter(g=>g.fertig).length} Gebäuden</h2><p class="leise">${w.stat.geb} Geburten und ${w.stat.tot} Todesfälle seit der Gründung. ${w.fokus?`Das Rathaus sucht dringend: ${JOBS[w.fokus]}.`:'Kein Mangel an Arbeitskräften.'}</p>
 <h3>Bauen</h3>${GL.filter(g=>!g.fertig||g.um).map(g=>`${bar(g.name,g.p,'rot',Math.round(g.p*100)+' %')}`).join('')||'<p class="leise">Gerade keine Baustelle.</p>'}${w.wunsch?`<p>Nächster Plan: ${w.wunsch}.</p>`:''}<div class="chips" style="margin-top:6px">${GL.filter(g=>g.art!=='haus').map(g=>`<button data-geb="${g.i}">${g.name}${g.st>1?` <small>Stufe ${g.st}</small>`:''}</button>`).join('')}</div><p class="leise" style="margin-top:6px">${alle('haus').length} Häuser mit ${betten()} Betten. ${Object.keys(GEBIET).filter(k=>!w.offen[k]).length?'Noch unerschlossen: '+Object.keys(GEBIET).filter(k=>!w.offen[k]).map(k=>GEBIET[k].n).join(', ')+'.':'Das ganze Tal ist erschlossen.'}</p>
 <h3>Vorräte</h3>${bar('Brot',L.brot/(p*6),L.brot<p?'rot':'',Math.floor(L.brot))}${bar('Korn',L.korn/(w.silo||300),L.korn<p?'rot':'',Math.floor(L.korn))}${bar('Holz',L.holz/(400*lagerF()),L.holz<60?'rot':'',Math.floor(L.holz))}${bar('Stein',L.stein/(260*lagerF()),'',Math.floor(L.stein))}${w.offen.berg?bar('Erz',L.erz/(140*lagerF()),'',Math.floor(L.erz)):''}${bar('Werkzeug',L.werk/(60*lagerF()),'',Math.floor(L.werk))}${bar('Medizin',L.medizin/20,'',Math.floor(L.medizin))}${alle('stall').length||L.fleisch>.5?bar('Fleisch',L.fleisch/60,'',Math.floor(L.fleisch)):''}${alle('stall').length?bar('Milch',L.milch/60,'',Math.floor(L.milch))+bar('Wolle',L.wolle/80,'',Math.floor(L.wolle))+bar('Tuch',L.tuch/80,'',Math.floor(L.tuch))+bar('Vieh',(w.vieh.schaf+w.vieh.kuh)/Math.max(1,viehPlatz()),'',Math.floor(w.vieh.schaf+w.vieh.kuh)):''}${bar('Waldbestand',w.wald,w.wald<.3?'rot':'',Math.round(w.wald*100)+' %')}${w.offen.berg?bar('Erzader',w.erzRest/3000,'',Math.round(w.erzRest)):''}${bar('Dorfkasse',w.kasse/600,'',Math.floor(w.kasse))}
 <h3>Berufe</h3><p>${Object.keys(JOBS).filter(k=>j[k]).map(k=>`${JOBS[k]} ${j[k]}`).join(', ')}</p>${w.berufe.length?`<p class="leise" style="margin-top:4px">Im Dorf entstanden: ${w.berufe.map(b=>`${b.m} (durch ${b.von}, Jahr ${(b.seit/TPY|0)+1}, bringt ${ERTRAG[b.e]})`).join(', ')}.</p>`:''}
 ${w.dinge.length?`<h3>Besonderes im Dorf</h3><div class="chips">${w.dinge.map(d=>`<button data-ding="${d.id}">${d.fertig?d.name:d.art==='bau'?'Baustelle':'Spuren'} <small>${d.fertig?FORM[d.art][d.form]:Math.round(d.stufe*100)+' %'}</small></button>`).join('')}</div>`:''}
 <h3>Spiel</h3><label class="sch"><input type="checkbox" data-a="klassisch" ${bunt?'':'checked'}>Klassisch, vier Farben</label><label class="sch"><input type="checkbox" id="frei" data-a="frei" ${w.frei?'checked':''}>Unbegrenzter Glaube</label><label class="sch"><input type="checkbox" id="schoepfer" data-a="schoepfer" ${w.schoepfer?'checked':''}>Schöpfermodus: Personen, Gebäude und Gesetze frei bearbeiten</label><label class="sch"><input type="checkbox" id="gewerbe" data-a="gewerbe" ${w.gewerbe?'checked':''}>Themen ab 18: Prostitution als Gewerbe zulassen</label><div class="chips"><button data-a="save">Spielstände</button><button data-a="ki">KI: ${KI_NAMEN[ki.art]}</button><button data-a="neu">${Date.now()-neuFrage<5000?'Wirklich? Dieses Dorf geht verloren':'Neues Dorf'}</button></div>`},
wissen(){const akt=w.erf.filter(e=>e.lebt),st=TECH.filter((t,i)=>w.tech[i].lebt),z=zeitalter(w),g=gen(w);
 return`<h2>${(w.stat.erf||0)+w.tech.filter(t=>t.erst).length} Erfindungen bisher</h2><p>Zeitalter: <b>${z[0]}</b>, Generation ${g+1}. In dieser Generation: ${w.genN}, noch ${Math.max(0,Math.ceil((g+1)*GENJ-w.t/TPY))} Jahre.</p><p class="leise">Wissen steckt in Köpfen. Stirbt der letzte Kenner, ist es verloren, außer es wurde aufgeschrieben.</p>
 <h3>Daran arbeiten die Berufe</h3>${w.genN>=3?`<p class="leise">Diese Generation hat genug Neues gebracht. Neue Ideen ruhen noch ${Math.max(1,Math.ceil((g+1)*GENJ-w.t/TPY))} Jahre, nur am Grundwissen wird weiter geforscht.</p>`:''}${[...TECH.map((t,i)=>({n:t.n,t:t.t,j:t.job,fo:w.tech[i].fo||0,fehlt:w.tech[i].fehlt,i,zu:w.tech[i].lebt||t.vor&&!w.tech[TI[t.vor]].lebt||!(w.tech[i].fo>0)})),...w.ideen].filter(e=>!e.zu).sort((a,b)=>b.fo-a.fo).map(e=>{const l=ausuebende(w,e.j),d=l.filter(n=>n.idee&&(e.id?n.idee.e===e.id:n.idee.i===e.i));return`<div class="zeile"><b>${e.n}</b> <span class="leise">${JOBS[e.j]||'Beruf ausgestorben'}${e.q==='ki'?', von der KI':''}</span><br>${e.t}.${bar('Fortschritt',e.fo,'rot',Math.round(e.fo*100)+' %')}${e.fehlt&&e.fo>=.99?`<span class="warn">Es fehlt an: ${e.fehlt}.</span>`:''}${d.length?`<div class="chips" style="margin-top:4px">${d.slice(0,6).map(n=>chip(n)).join('')}</div>`:`<span class="leise">${l.length?`${l.length} ${l.length===1?'Person könnte':'Personen könnten'} daran arbeiten.`:'Niemand übt den Beruf aus. Die Idee verfällt bald.'}</span>`}</div>`}).join('')||'<p class="leise">Gerade nichts.</p>'}
 ${ki.art==='aus'?'<p class="leise" style="margin-top:8px">Mit einer KI (Tab Dorf) kommen die Ideen von ihr. Ohne denkt sich das Spiel selbst welche aus.</p>':`<div class="chips" style="margin-top:8px"><button data-a="ideeki">${ideenLaeuft?'Die KI denkt nach …':'Neue Ideen von der KI holen'}</button></div>${ki.art==='claude'?'':`<label class="sch"><input type="checkbox" id="autoki" data-a="autoki" ${ki.auto?'checked':''}>KI liefert laufend neue Ideen</label>`}${ideenMeld?`<p class="warn">${ideenMeld}</p>`:''}`}
 ${Object.keys(BEREICH).map(b=>{const l=akt.filter(e=>e.b===b).reverse();return l.length?`<h3>${BEREICH[b].n}</h3>${l.map(e=>`<div class="zeile"><b>${e.n}</b>${e.geb?` <span class="leise">mit ${e.geb.n}</span>`:''}<br>${e.t}.<br>${erfWirkung(e)}${e.aus?` <span class="warn">${e.aus}.</span>`:''}<br><span class="leise">${Math.round(e.v*100)} % kennen es. Jahr ${(e.erst/TPY|0)+1}, ${e.wer}${e.j&&JOBS[e.j]?` (Beruf: ${JOBS[e.j]})`:''}${e.q==='ki'?', Idee der KI':''}.</span></div>`).join('')}`:''}).join('')}
 <h3>Grundwissen</h3>${TECH.map((t,i)=>{const T=w.tech[i],k=w.npc.filter(n=>n.know>>i&1).length;return`<div class="zeile ${T.lebt?'':'leise'}"><b>${t.n}</b><br>${t.t}.<br><span class="leise">${T.erst?`${T.lebt?`${k} ${k===1?'Mensch beherrscht':'Menschen beherrschen'} es.`:'Verloren.'} Jahr ${(T.erst/TPY|0)+1}, ${T.wer}.`:`Noch unbekannt, Sache der Berufsgruppe ${JOBS[t.job]}`+(t.vor?`, braucht zuerst ${TECH[TI[t.vor]].n}.`:'.')}</span></div>`}).join('')}
 ${w.erf.some(e=>!e.lebt)?`<h3>Vergangenes</h3><p class="leise">${w.erf.filter(e=>!e.lebt).slice(-24).reverse().map(e=>`${e.n} (${e.alt?'überholt':'vergessen'})`).join(', ')}</p>`:''}`},
recht(){const st=w.recht.st,m=w.npc.find(n=>n.job==='meister'),r=w.npc.find(n=>n.job==='richter'),haft=w.npc.filter(n=>n.haft>w.t),t=[...w.taten].reverse().slice(0,10),satz=hat(w,'kopfsteuer')||hat(w,'einkommensteuer');
 return`<h2>${RECHT[st]}</h2><p>${RECHTT[st]}.${st<4?` <span class="leise">${['Nach einigen Vergehen gründet sich ein Dorfrat.','Als Nächstes braucht es ein Gericht.','Als Nächstes: Schrift und zwei Gesetze.','Als Nächstes: fünf Gesetze und zwei Erfindungen fürs Zusammenleben.'][st]}</span>`:''}</p>
 ${m||r?`<div class="chips" style="margin-top:8px">${m?chip(m,beruf(m,w)):''}${r?chip(r,beruf(r,w)):''}</div>`:''}
 <h3>Stimmung im Volk</h3>${bar('Unmut',w.unmut/.6,w.unmut>.35?'rot':'',Math.round(w.unmut*100))}${bar('Ungleichheit',(w.kluft||0)/.6,'',Math.round((w.kluft||0)*100))}${bar('Abschreckung',furcht(w),'',Math.round(furcht(w)*100))}${w.unmut>.4?'<p class="warn">Es liegt ein Aufstand in der Luft.</p>':''}
 <h3>Steuern</h3><p>${satz?`${hat(w,'kopfsteuer')?'Kopfsteuer':'Einkommensteuer'}, Satz ${Math.round(w.satz*100)} %. ${w.steuerLetzt?`Letztes Jahr kamen ${w.steuerLetzt} Taler zusammen.`:''}`:'Es werden keine Steuern erhoben.'} In der Dorfkasse liegen ${Math.floor(w.kasse)} Taler.</p>
 <h3>Gesetze</h3>${w.gesetze.map(g=>`<div class="zeile"><b>${GES[g.k].n}</b><br>${g.txt||GES[g.k].t+'.'}<br><span class="leise">${g.von?`${g.ja} dafür, ${g.nein} dagegen, vorgeschlagen von ${g.von}, `:'Göttlich verkündet, '}${wann(g.seit)}.</span>${w.schoepfer?`<div class="chips" style="margin-top:4px"><button data-ges="${g.k}">Aufheben</button></div>`:''}</div>`).join('')||'<p class="leise">Es gibt noch keine Gesetze.</p>'}
 ${w.schoepfer?`<h3>Gesetz verkünden</h3><div class="chips">${Object.keys(GES).filter(k=>!hat(w,k)&&(!GES[k].ew||w.gewerbe)).map(k=>`<button data-ges="${k}">${GES[k].n}</button>`).join('')}</div>`:''}
 ${haft.length?`<h3>Im Arrest</h3><div class="chips">${haft.map(n=>chip(n)).join('')}</div>`:''}
 <h3>Letzte Vergehen</h3>${t.map(x=>`<div class="zeile"><time>${wann(x.t)}</time>${TAT[x.art]}: ${x.wer}${x.opfer?` gegen ${x.opfer}`:''}. ${x.urteil}</div>`).join('')||'<p class="leise">Bisher ist alles friedlich.</p>'}
 <p class="leise" style="margin-top:8px">${w.stat.taten||0} entdeckte Vergehen seit der Gründung.</p>`},
evo_(){const h=w.hist,a=h[0],e=h.at(-1);let g=GENE[0];for(const k of GENE)if(Math.abs(e[k]-a[k])>Math.abs(e[g]-a[g]))g=k;const df=Math.round((e[g]-a[g])*100);
 const linie=(k,mi,ma)=>{const p=h.map((m,i)=>`${(i/Math.max(1,h.length-1)*100).toFixed(1)},${(34-klemm(((m[k]??0)-mi)/(ma-mi))*32).toFixed(1)}`);const y0=34-klemm((a[k]-mi)/(ma-mi))*32;return`<svg viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ${y0}H100" stroke="#a9a69c" vector-effect="non-scaling-stroke"/><polyline points="${p.join(' ')}" fill="none" stroke="#9c1c56" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`};
 const mg=w.npc.reduce((s,n)=>Math.max(s,n.gen),1);
 return`<h2>${Math.abs(df)<3?'Noch hat sich das Erbgut kaum verändert':`${GENNAME[g]} ist um ${Math.abs(df)} Punkte ${df>0?'gestiegen':'gesunken'}`}</h2><p class="leise">Durchschnitt aller Bewohner seit Jahr ${a.j}, jüngste Generation: ${mg}. Kinder erben von beiden Eltern, mit kleinen Mutationen. Die graue Linie ist der Startwert.</p>
 ${GENE.map((k,i)=>`${i===GUTE.length?'<h3>Schattenseiten</h3>':''}<div class="gen"><span>${GENNAME[k]}</span>${MAKEL.includes(k)?linie(k,.1,.6):linie(k,.3,.7)}<span><b>${Math.round(e[k]*100)}</b><br><small>${e[k]>=a[k]?'+':'−'}${Math.abs(Math.round((e[k]-a[k])*100))}</small></span></div>`).join('')}
 <h3>Dorf</h3><div class="gen"><span>Einwohner</span>${linie('p',0,130)}<span><b>${e.p}</b></span></div><div class="gen"><span>Erfindungen</span>${linie('e',0,Math.max(10,e.e))}<span><b>${e.e}</b></span></div>`},
geschichte(){return`<div class="chips fl" style="margin-bottom:12px">${[['chronik','Chronik'],['evo','Evolution']].map(([k,t])=>`<button data-gesch="${k}" aria-pressed="${gesch===k}">${t}</button>`).join('')}</div>${gesch==='evo'?SEITE.evo_():`<h2>Chronik</h2>${[...w.chron].reverse().slice(0,120).map(c=>`<div class="zeile w${c.w}"><time>${wann(c.t)}</time>${c.fav?'★ ':''}${c.txt}</div>`).join('')}`}`}};
let gesch='chronik';
/* ---------- Leute, Favoriten, Gedenken ---------- */
const FILTER={fav:['★ Favoriten',n=>n.fav],kind:['Kinder',n=>alter(w,n)<16,'a'],erw:['Erwachsene',n=>alter(w,n)>=16&&alter(w,n)<60,'a'],alt:['Alte',n=>alter(w,n)>=60,'a'],frei:['Ohne Beruf',n=>!n.job&&alter(w,n)>=16],krank:['Krank',n=>n.krank],ledig:['Ledig',n=>!n.partner&&alter(w,n)>=18],arm:['Arm',n=>alter(w,n)>=16&&n.taler<10],taten:['Straffällig',n=>n.taten||n.haft>w.t],ziel:['Eigenes Ziel',n=>n.ziele.some(z=>z.k==='eigen')]};
const SORT={name:['Name',(a,b)=>a.name.localeCompare(b.name,'de')],alter:['Alter',(a,b)=>a.born-b.born],laune:['Stimmung',(a,b)=>stimmung(w,b)-stimmung(w,a)],taler:['Vermögen, reichste zuerst',(a,b)=>b.taler-a.taler],arm:['Vermögen, ärmste zuerst',(a,b)=>(alter(w,a)<16)-(alter(w,b)<16)||a.taler-b.taler],ruf:['Ansehen',(a,b)=>(b.ruf??.6)-(a.ruf??.6)],glaube:['Glaube',(a,b)=>b.glaube-a.glaube]};
const LK='goetterdorf-leute',lf={f:[],job:'',sort:'name',such:''};
try{const d=JSON.parse(localStorage.getItem(LK));if(d){lf.f=(Array.isArray(d.f)?d.f:[]).filter(k=>FILTER[k]);if(SORT[d.sort])lf.sort=d.sort}}catch{}
const lfSichern=()=>{try{localStorage.setItem(LK,JSON.stringify({f:lf.f,sort:lf.sort}))}catch{}};
const kopfLager=new Map();
function kopfBild(n){const s=saison(w),c=figur(n,w,palette(s),s,0,0);let u=kopfLager.get(c);if(!u){if(kopfLager.size>400)kopfLager.clear();u=c.toDataURL();kopfLager.set(c,u)}return`<img src="${u}" alt="" width="40" height="40">`}
const stern=n=>`<button class="stern" data-stern="${n.id}" aria-pressed="${!!n.fav}" aria-label="${n.name} ${n.fav?'aus den Favoriten nehmen':'zu den Favoriten'}">${n.fav?'★':'☆'}</button>`;
const stimmungswort=m=>m>.7?'glänzend':m>.55?'gut':m>.4?'mäßig':m>.25?'gedrückt':'verzweifelt';
function gefiltert(){const alters=lf.f.filter(k=>FILTER[k][2]),rest=lf.f.filter(k=>!FILTER[k][2]),q=falte(lf.such).trim();
 return w.npc.filter(n=>(!alters.length||alters.some(k=>FILTER[k][1](n)))&&rest.every(k=>FILTER[k][1](n))&&(!lf.job||n.job===lf.job)&&(!q||falte(n.name).includes(q))).sort((a,b)=>(b.fav?1:0)-(a.fav?1:0)||SORT[lf.sort][1](a,b)||a.id-b.id)}
const SORTWERT={ruf:n=>`Ansehen ${Math.round((n.ruf??.6)*100)}`,glaube:n=>`Glaube ${Math.round(n.glaube*100)}`};
function listeHtml(){const l=gefiltert(),zeigGedenk=w.gedenk.length&&!lf.such&&!lf.job&&lf.f.every(k=>k==='fav');
 return`<p class="leise">${l.length===w.npc.length?`${l.length} Menschen`:`${l.length} von ${w.npc.length} Menschen`}</p>${l.map(n=>`<div class="lz">${stern(n)}<button data-id="${n.id}">${kopfBild(n)}<span><b>${n.name}</b>, ${Math.floor(alter(w,n))}, ${beruf(n,w)}<small>${n.act?HAND[n.act.k]:'Überlegt'}, Stimmung ${stimmungswort(stimmung(w,n))}${n.krank?', krank':''}${SORTWERT[lf.sort]?', '+SORTWERT[lf.sort](n):''}</small></span><em>${Math.floor(n.taler)}<small>Taler</small></em></button></div>`).join('')||`<p style="margin-top:8px">${lf.f.includes('fav')&&!w.npc.some(n=>n.fav)?'Noch keine Favoriten. Tippe bei einer Person auf den Stern.':'Niemand passt zu dieser Auswahl.'}</p>`}
 ${zeigGedenk?`<h3>Im Gedenken</h3>${[...w.gedenk].reverse().map(g=>`<div class="zeile"><b>${g.name}</b>, ${g.beruf}<br><span class="leise">${g.von<1?'geboren vor der Gründung':`geboren in Jahr ${g.von}`}, gestorben in Jahr ${g.bis} mit ${g.alter} Jahren (${g.grund}). ${g.kinder} ${g.kinder===1?'Kind':'Kinder'}${g.erf?`, ${g.erf} ${g.erf===1?'Erfindung':'Erfindungen'}`:''}.</span></div>`).join('')}`:''}`}
SEITE.leute=()=>{const j={};for(const n of w.npc)if(n.job)j[n.job]=1;if(lf.job)j[lf.job]=1;return`<h2>Leute</h2><div class="lk"><input id="lsuch" type="search" placeholder="Name suchen" aria-label="Name suchen" autocomplete="off"><select id="ljob" aria-label="Beruf"><option value="">Alle Berufe</option>${opt(Object.keys(JOBS).filter(k=>j[k]).sort((a,b)=>JOBS[a].localeCompare(JOBS[b],'de')).map(k=>[k,JOBS[k]]),lf.job)}</select><select id="lsort" aria-label="Sortieren">${opt(Object.entries(SORT).map(([k,s])=>[k,s[0].includes(',')?s[0]:'Nach '+s[0]]),lf.sort)}</select></div>
 <div class="chips fl">${Object.entries(FILTER).map(([k,f])=>`<button data-filter="${k}" aria-pressed="${lf.f.includes(k)}">${f[0]}</button>`).join('')}${lf.f.length||lf.job?'<button data-filter="">Zurücksetzen</button>':''}</div><div id="lliste"></div>`};
let listeT=0,listeAlt='';
function malListe(neu){const o=$('lliste');if(!o)return;const i=$('lsuch');if(neu&&i&&i.value!==lf.such&&document.activeElement!==i)i.value=lf.such;const t=performance.now();if(!neu&&o.innerHTML&&t-listeT<2000)return;listeT=t;const h=listeHtml();if(neu||h!==listeAlt){listeAlt=h;o.innerHTML=h}}
bl.addEventListener('input',e=>{if(e.target.id==='lsuch'){lf.such=e.target.value;malListe(true)}});
bl.addEventListener('change',e=>{if(e.target.id==='ljob')lf.job=e.target.value;else if(e.target.id==='lsort')lf.sort=e.target.value;else return;lfSichern();malUI(true)});
function filterKlick(k){if(!k){lf.f=[];lf.job=lf.such='';const i=$('lsuch');if(i)i.value=''}else lf.f=lf.f.includes(k)?lf.f.filter(x=>x!==k):[...lf.f,k];lfSichern();malUI(true)}
function sternKlick(id){const n=N(w,id);if(!n)return;if(n.fav)delete n.fav;else n.fav=1;speichern();malUI(true);malListe(true)}
const favLeiste=()=>{const l=w.npc.filter(n=>n.fav).sort((a,b)=>a.name.localeCompare(b.name,'de'));return l.length?`<div class="favs" role="group" aria-label="Favoriten">${l.map(n=>`<button data-id="${n.id}" aria-pressed="${n.id===sel}">${kopfBild(n)}<small>${n.name}</small></button>`).join('')}</div>`:''};
function favTod(){const t=w.favTot;if(!t)return;delete w.favTot;const k=t.kinder.map(i=>N(w,i)).filter(Boolean);if(!k.length||arm)return;sage(`${t.name} ist gestorben. Soll ein Kind an die Stelle in deinen Favoriten treten?`,30,[...k.map(n=>[n.id,`★ ${n.name}, ${Math.floor(alter(w,n))}`]),['','Nein, danke']],id=>{$('box').hidden=true;const n=id&&N(w,id);if(n){n.fav=1;speichern();waehle(n.id)}})}

/* ---------- Laufende Plaene an das Geschehen anpassen ---------- */
let planLaeuft=0,planPech=0,planPause=0;
const offenerPlan=()=>{for(const n of[...w.npc].sort((a,b)=>(b.fav?1:0)-(a.fav?1:0))){const z=n.ziele.find(z=>z.k==='eigen'&&z.plan&&z.neu&&z.i<z.teile.length);if(z)return[n,z]}return null};
async function planAnpassen(n,z,gefragt){if(planLaeuft||kiLaeuft||ki.art==='aus')return;planLaeuft=n.id;if(gefragt)malUI(true);const welt_=w;
 try{const anders=await passeAn(w,n,z);planPech=0;if(w===welt_&&anders){chronik(w,`${n.name} ändert den Plan. Nächster Schritt: ${z.teile[z.i].txt}.`,1,[n]);speichern()}else if(gefragt&&!anders)sage('Der Plan bleibt, wie er ist.')}
 catch(e){if(e&&e.klar){planPech++;planPause=performance.now()+Math.min(6,planPech)*30000;if(planPech>2){z.neu=0;planPech=0}if(gefragt)sage(e.klar,8)}}finally{planLaeuft=0;planPause=Math.max(planPause,performance.now()+(ki.art==='homedroid'?12000:5000));malUI(true)}}

function malUI(z){$('datum').innerHTML=`Jahr ${jahr(w)}, ${ZEITEN[saison(w)]} <br><span class="leise">${String(stunde(w)|0).padStart(2,'0')} Uhr, ${w.npc.length} Menschen${w.duerre>w.t?', Dürre':''}</span>`;
 for(const b of $('tempo').children)b.setAttribute('aria-pressed',+b.dataset.v===tempo);malKraft();
 if(sel&&!N(w,sel)){const c=w.chron.findLast(c=>c.txt.includes('stirbt'));sel=null;if(arm)arm=null;if(c)sage(c.txt)}
 const neu=w.chron.filter(c=>c.t>letzteChr&&(c.w>=3||c.fav));letzteChr=w.t;if(neu.length&&!arm&&!(z===true))sage((neu.findLast(c=>c.fav)||neu.at(-1)).txt,6);if(!fart)favTod();
 if(gedrueckt&&z!==true)return;const h=SEITE[tab]();if(h!==altHtml&&!(tab==='leute'&&bl.contains(document.activeElement)&&/INPUT|SELECT/.test(document.activeElement.tagName)&&z!==true)){altHtml=h;const fx_=bl.querySelector('.favs,.fl')?.scrollLeft||0;bl.innerHTML=h;const f=bl.querySelector('.favs,.fl');if(f&&fx_)f.scrollLeft=fx_;listeAlt='';if(tab==='leute')malListe(true)}else if(tab==='leute')malListe();
 const p=$('port'),n=N(w,sel);if(p&&n){const g=p.getContext('2d');g.clearRect(0,0,16,16);g.drawImage(figur(n,w,palette(saison(w)),saison(w),0,0),0,0)}}

/* ============ FENSTER: Editor und Spielstaende ============ */
const fe=$('fenster'),fi=$('finhalt'),ff=$('ffuss');let fart=null,klickFest=null,vorher=null;
function auf(titel,art){vorher=document.activeElement;$('ftitel').textContent=titel;fart=art;fe.hidden=false;pause=true;fi.scrollTop=0;$('fzu').focus()}
function zu(){kiStop();if(fart==='dialog'&&dlg){const d=dlg;dlg=null;wirkeDialog(w,d.a,d.b,d.r);speichern()}fe.hidden=true;fart=null;pause=false;klickFest=null;fi.innerHTML=ff.innerHTML='';malUI(true);vorher?.isConnected&&vorher.focus();if(beimZu){const f=beimZu;beimZu=null;f()}else if(offen)frageNeuer()}
$('fzu').onclick=zu;addEventListener('keydown',e=>{if(e.key==='Escape'&&fart)zu()});

/* ---------- Personen-Editor ---------- */
let ed=null,edId=0;const pz=v=>Math.round(v*100);
function oeffneEditor(){const n=N(w,sel);if(!n)return;if(!w.schoepfer){const b=$('box');sage(`Bearbeiten kostet keinen Glauben und geht nur im Schöpfermodus.`,30);const d=document.createElement('div');for(const[t,f]of[['Einschalten',()=>{w.schoepfer=true;b.hidden=true;oeffneEditor()}],['Abbrechen',()=>b.hidden=true]]){const e=document.createElement('button');e.textContent=t;e.onclick=x=>{x.stopPropagation();f()};d.append(e)}b.append(d);return}
 edId=n.id;ed={name:n.name,alter:Math.floor(alter(w,n)),look:{...n.look},job:n.job,fest:!!n.fest,koennen:n.skill[n.job]||0,gene:{...n.gene},need:{...n.need},hp:n.hp,taler:Math.floor(n.taler),ziele:n.ziele.map(z=>z.k==='eigen'?JSON.parse(JSON.stringify(z)):({...z,m:z.k in MENGE?zmenge(z):undefined}))};
 auf(n.name+' bearbeiten','editor');malEditor();ff.innerHTML='<button class="knopf" id="eab">Abbrechen</button><button class="knopf voll" id="eok">Übernehmen</button>';
 $('eab').onclick=zu;$('eok').onclick=()=>{lies();const n=N(w,edId);if(!n)return zu();const offen_=ed.ziele.find(z=>z.k==='eigen'&&!pruefeEigen(w,n,z));if(offen_){offen_.meld=offen_.txt.trim()?'Diesem Ziel fehlen noch Teilziele.':'Schreib zuerst, was die Person erreichen will.';malEditor();return fi.querySelector('.warn')?.scrollIntoView({block:'center'})}const was=forme(w,n,ed);speichern();zu();sage(was.length?`${n.name} wurde verändert: ${was.join(', ')}.`:`${n.name}: übernommen.`)}}
const opt=(l,v)=>l.map(([k,t])=>`<option value="${k}" ${String(k)===String(v??'')?'selected':''}>${t}</option>`).join('');
const regler=(id,t,v,mi=0,ma=100)=>`<div class="f"><label for="${id}">${t}</label><input type="range" id="${id}" min="${mi}" max="${ma}" value="${pz(v)}"><output>${pz(v)}</output></div>`;
function kandidaten(n){const a=ed.alter;return w.npc.filter(m=>m!==n&&alter(w,m)>=18&&Math.abs(alter(w,m)-a)<30&&!verwandt(n,m)&&(n.ori?m.sex===n.sex:m.sex!==n.sex)&&(m.ori?m.sex===n.sex:m.sex!==n.sex)).sort((x,y)=>(x.partner?1:0)-(y.partner?1:0)||(n.rel[y.id]||0)-(n.rel[x.id]||0))}
function malEditor(){const n=N(w,edId),[mi,ma]=alterGrenzen(w,n),jung=ed.alter<16,Ja=n.sex==='f'?JOBSF:JOBS,J=Object.fromEntries(Object.entries(Ja).filter(([k])=>k!=='gewerbe')),JE=w.gewerbe&&ed.alter>=ERW?Ja:J,ok=erlaubteZiele(w,n,ed.alter),y=fi.scrollTop;
 ed.ziele=ed.ziele.filter(z=>z.k==='eigen'||ok.includes(z.k));
 fi.innerHTML=`<h3>Lebensziele</h3><p class="leise">Ziel 1 zählt am meisten, Ziel 3 am wenigsten. Hunger und Müdigkeit gehen trotzdem vor.</p>
 ${ed.ziele.map((z,i)=>{if(z.k==='eigen')return eigenHtml(z,i,n);const G=MENGE[z.k],frei=ok.filter(k=>k===z.k||!ed.ziele.some(e=>e.k===k)),ka=z.k==='heirat'?kandidaten(n):[];const h=z.k==='heirat'&&!ka.length?'':hindernis(w,n,z);
  return`<div class="zz"><div><b>${i+1}.</b><select id="zk${i}" data-neu aria-label="Ziel ${i+1}">${opt(frei.map(k=>[k,ZIELE[k]]),z.k)}</select><button class="knopf" data-hoch="${i}" aria-label="Ziel ${i+1} wichtiger machen" ${i?'':'disabled'}>↑</button><button class="knopf" data-weg="${i}" aria-label="Ziel ${i+1} entfernen">✕</button></div>
  ${G?`<div><input type="number" inputmode="numeric" id="zm${i}" min="${G[2]}" max="${G[3]}" value="${z.m??G[1]}" style="width:7em" aria-label="Menge"><span>${G[0]}, ${G[2]} bis ${G[3]}</span></div>`:''}
  ${z.k==='beruf'?`<div><select id="zj${i}" data-neu aria-label="Gewünschter Beruf">${opt(Object.entries(J),z.j)}</select></div>`:''}
  ${z.k==='heirat'?(ka.length?`<div><select id="zp${i}" data-neu aria-label="Wen heiraten">${opt(ka.map(m=>[m.id,`${m.name}, ${Math.floor(alter(w,m))}${m.partner?' (vergeben)':''}`]),z.p)}</select></div>`:'<p class="warn">Derzeit gibt es niemand Passenden im Dorf.</p>'):''}
  ${h?`<p class="leise">${h}</p>`:''}</div>`}).join('')}
 ${ed.ziele.length<3?`<button class="knopf" id="zplus">Ziel hinzufügen</button> <button class="knopf" id="zeigen">Eigenes Ziel schreiben</button>`:''}${ed.ziele.length?'':'<p class="leise">Ohne Vorgabe sucht sich die Person ab 16 selbst ein Ziel.</p>'}
 <h3>Identität</h3><div class="f breit"><label for="ename">Name</label><input id="ename" maxlength="24" autocomplete="off" value="${ed.name}"></div>
 <div class="f"><label for="ealter">Alter</label><input type="range" id="ealter" data-neu min="${mi}" max="${ma}" value="${ed.alter}"><output>${ed.alter}</output></div>${mi>1||ma<90?`<p class="leise">Möglich sind ${mi} bis ${ma} Jahre, passend zu Ehe, Eltern und Kindern.</p>`:''}
 <div class="f breit"><label for="lhair">Haare</label><select id="lhair">${opt(bunt?['Schwarz','Dunkelbraun','Braun','Blond','Rot','Hellblond'].map((t,i)=>[i,t]):[[1,'Hell'],[2,'Mittel'],[3,'Dunkel']],bunt?ed.look.hc:ed.look.hair)}</select></div>
 <div class="f breit"><label for="lskin">Haut</label><select id="lskin">${opt(bunt?['Sehr hell','Hell','Mittel','Braun','Dunkel'].map((t,i)=>[i,t]):[[0,'Hell'],[1,'Dunkel']],bunt?ed.look.sc:ed.look.skin)}</select></div>
 <div class="f breit"><label for="lshirt">Kleidung</label><select id="lshirt">${opt(bunt?['Rot','Blau','Grün','Gelb','Violett','Orange','Türkis','Rosa','Weiß','Braun'].map((t,i)=>[i,t]):[[1,'Hell'],[2,'Dunkel']],bunt?ed.look.kc:ed.look.shirt)}</select></div>
 <h3>Beruf</h3>${jung?'<p class="leise">Berufe gibt es ab 16 Jahren.</p>':`<div class="f breit"><label for="ejob">Beruf</label><select id="ejob" data-neu>${opt([['','Ohne Beruf'],...Object.entries(JE)],ed.job)}</select></div>${ed.job?regler('ekoennen','Können',ed.koennen):''}
 <label class="sch"><input type="checkbox" id="efest" ${ed.fest?'checked':''}>Beruf festhalten, das Rathaus teilt nicht um</label>`}
 <h3>Charakter</h3><p class="leise">Künftige Kinder erben diese Werte.</p>${GENE.map(k=>regler('g_'+k,GENNAME[k],ed.gene[k],2,98)).join('')}
 <h3>Zustand</h3>${NEEDS.map(k=>regler('n_'+k,NEEDNAME[k],ed.need[k])).join('')}${regler('ehp','Gesundheit',ed.hp,5)}
 <div class="f breit"><label for="etaler">Taler</label><input type="number" inputmode="numeric" id="etaler" min="0" max="9999" value="${ed.taler}"></div>`;fi.scrollTop=y}
function lies(){const v=i=>$(i)?$(i).value:null,p=(i,o,k)=>{if($(i)&&+v(i)!==pz(o[k]))o[k]=+v(i)/100};
 ed.name=sauber(v('ename'));ed.alter=+v('ealter');for(const[k,f]of[['hair','hc'],['skin','sc'],['shirt','kc']])ed.look[bunt?f:k]=+v('l'+k);if($('ejob')){const j=v('ejob')||null;if(j!==ed.job){ed.job=j;ed.fest=true;ed.koennen=(N(w,edId).skill[j])||.3;if($('efest'))$('efest').checked=true}else{p('ekoennen',ed,'koennen');ed.fest=$('efest').checked}}
 for(const k of GENE)p('g_'+k,ed.gene,k);for(const k of NEEDS)p('n_'+k,ed.need,k);p('ehp',ed,'hp');ed.taler=+v('etaler')||0;
 ed.ziele.forEach((z,i)=>{if(z.k==='eigen')return liesEigen(z,i,v);const k=v('zk'+i);if(k!==z.k){ed.ziele[i]=neuZ(k);return}if($('zm'+i))z.m=+v('zm'+i)||undefined;if($('zj'+i)&&v('zj'+i)!==z.j)Object.assign(z,{j:v('zj'+i),seit:w.t});if($('zp'+i)&&+v('zp'+i)!==z.p)Object.assign(z,{p:+v('zp'+i),seit:w.t})})}
function neuZ(k){const n=N(w,edId),z=ziel(w,n,k,{gott:1});if(MENGE[k])z.m=MENGE[k][1];if(k==='beruf')z.j=Object.keys(JOBZ).find(j=>j!==n.job);if(k==='heirat')z.p=(kandidaten(n)[0]||{}).id;return z}
fi.addEventListener('input',e=>{if(fart==='editor'&&e.target.type==='range')e.target.nextElementSibling.textContent=e.target.value});
fi.addEventListener('change',e=>{if(fart==='editor'&&'neu'in e.target.dataset){const id=e.target.id;lies();malEditor();$(id)?.focus({preventScroll:true})}});

/* ---------- Eigenes Ziel im Editor ---------- */
const mitName=n=>w.npc.filter(m=>m!==n&&(ed.alter<18)===(alter(w,m)<18)).sort((a,b)=>(n.rel[b.id]||0)-(n.rel[a.id]||0));
const feld=(id,t,v,max,pl='')=>`<label>${t}<input id="${id}" maxlength="${max}" autocomplete="off" value="${v||''}" placeholder="${pl}"></label>`;
function teilHtml(p,i,j,n){const T=TEIL[p.k],J=Object.fromEntries(Object.entries(n.sex==='f'?JOBSF:JOBS).filter(([k])=>k!=='gewerbe')),er=erlaubteTeile(ed.alter),id=`${i}_${j}`;if(p.ok)return`<div class="tz"><div><span style="flex:1">✓ ${p.txt||zielText(w,n,p)}</span></div></div>`;
 const kopf=`<div><b>${j+1}.</b><input id="tt${id}" maxlength="70" placeholder="${p.k==='frei'?'Was tut die Person?':'Beschreibung'}" aria-label="Schritt ${j+1}" value="${p.txt||''}"><button class="knopf" data-ez="weg" data-i="${i}" data-j="${j}" aria-label="Schritt ${j+1} entfernen">✕</button></div>`,art=`<select id="tk${id}" data-neu aria-label="Art von Schritt ${j+1}">${opt(er.map(k=>[k,k==='frei'?'Frei erfunden':'Fest: '+TEIL[k][0]]),p.k)}</select>`;
 if(p.k==='frei'){const auf_=ed.auf===id;return`<div class="tz">${kopf}<p class="leise">${STELLE[p.o][0]}, es hilft ${GENNAME[p.g]}, ${p.m}-mal${p.b&&p.b.length?`. Braucht: ${p.b.join(', ')}`:''}${p.gew?`. Bringt: ${p.gew}`:''}${p.p&&N(w,p.p)?`. Mit ${N(w,p.p).name}`:''}.${p.pech?` Bei Pech: ${p.pech}.`:''}</p><button class="knopf" data-ez="auf" data-i="${i}" data-j="${j}" aria-expanded="${auf_}">${auf_?'Fertig':'Einzelheiten ändern'}</button>
 ${auf_?`<div class="paar"><label>Ort<select id="to${id}">${opt(stellen(w).concat(stelleDa(w,p.o)?[]:p.o).map(k=>[k,STELLE[k][0]]),p.o)}</select></label><label>Es hilft<select id="th${id}">${opt(GUTE.map(k=>[k,GENNAME[k]]),p.g)}</select></label>${feld('tb'+id,'Braucht',(p.b||[]).join(', '),60,'nichts')}${feld('tw'+id,'Bringt',p.gew,28)}<label>Erfolge nötig<input type="number" inputmode="numeric" id="tm${id}" min="1" max="8" value="${p.m}"></label><label>Mit Person<select id="tq${id}">${opt([['','Allein'],...mitName(n).map(m=>[m.id,m.name])],p.p)}</select></label></div><div class="ein">${feld('tx'+id,'Bei Pech passiert',p.pech,80)}</div><div class="ein"><label>Art${art}</label></div>`:''}</div>`}
 return`<div class="tz">${kopf}<div>${art}</div>
 <div>${p.k==='zeit'?`<select id="to${id}" aria-label="Ort">${opt(Object.entries(ORTE),p.o)}</select>`:''}${p.k==='koennen'||p.k==='beruf'?`<select id="tj${id}" aria-label="Beruf">${opt(Object.entries(J),p.j)}</select>`:''}${p.k==='vorrat'?`<select id="tg${id}" data-neu aria-label="Gut">${opt(Object.entries(GUT).map(([k,g])=>[k,g[0]]),p.g)}</select>`:''}${p.k==='freund'||p.k==='heirat'?`<select id="tp${id}" aria-label="Person">${opt((p.k==='heirat'?kandidaten(n):mitName(n)).map(m=>[m.id,m.name]),p.p)}</select>`:''}${T[1]||p.k==='vorrat'?`<input type="number" inputmode="numeric" id="tm${id}" value="${p.m??T[2]}" style="width:6em;flex:none" aria-label="Menge">${p.k==='zeit'||p.k==='vorrat'?'':`<span>${T[1]}</span>`}`:''}</div></div>`}
const endeArt=z=>z.ende?z.ende.k:z.erg?z.erg.art:'';
function endeHtml(z,i,n){const a=endeArt(z),e=z.erg,b=z.ende;return`<b>Am Ende</b><div><select id="ea${i}" data-neu aria-label="Was am Ende steht">${opt([['','Nichts weiter'],['beruf','Neuer Beruf'],['titel','Ein Beiname'],['wesen','Ein Wesen im Dorf'],['bau','Ein Bauwerk im Dorf']],a)}</select></div>
 ${a==='beruf'?`<div class="paar">${feld('bn'+i,'Name des Berufs',n.sex==='f'?b.f:b.m,24)}<label>Arbeitsort<select id="bo${i}">${opt(Object.entries(STELLE).map(([k,s])=>[k,s[0]]),b.o)}</select></label></div><div class="ein"><label>Bringt dem Dorf<select id="be${i}">${opt(Object.entries(ERTRAG),b.e)}</select></label></div>`:''}
 ${a==='titel'?`<div class="ein">${feld('bt'+i,'Beiname',b.t,28,'die Mutige')}</div>`:''}
 ${e?`<div><select id="ef${i}" aria-label="Form">${opt(Object.entries(FORM[e.art]),e.form)}</select><select id="eg${i}" aria-label="Größe">${opt([[1,'Klein'],[2,'Mittel'],[3,'Groß']],e.gr)}</select></div><div><input id="en${i}" maxlength="24" placeholder="Name" aria-label="Name des Ergebnisses" value="${e.name}"></div><div><select id="ew${i}" aria-label="Wirkung">${opt(Object.entries(WIRK),e.wirk)}</select></div><div style="flex-wrap:wrap">${Object.entries(ZUG).map(([k,t])=>`<label class="sch" style="gap:6px;margin-right:8px"><input type="checkbox" id="ez${i}_${k}" ${e.zug.includes(k)?'checked':''}>${t}</label>`).join('')}</div>`:''}`}
function eigenHtml(z,i,n){const l=ed.alter>=6?planLuecken(n,z.teile,z.i||0):[];
 return`<div class="zz"><div><b>${i+1}.</b><span style="flex:1;font-weight:700">Eigenes Ziel</span><button class="knopf" data-hoch="${i}" aria-label="Ziel ${i+1} wichtiger machen" ${i?'':'disabled'}>↑</button><button class="knopf" data-weg="${i}" aria-label="Ziel ${i+1} entfernen">✕</button></div>
 <textarea id="et${i}" rows="2" maxlength="90" placeholder="Zum Beispiel: Will Drachen zähmen" aria-label="Eigenes Ziel">${z.txt}</textarea>
 ${ed.alter<6?'<p class="warn">Eigene Ziele gibt es ab 6 Jahren.</p>':z.i?'':`<button class="knopf voll" data-ez="ki" data-i="${i}">${z.laeuft?'Abbrechen':z.teile.length?'Neuen Weg erfinden lassen':'KI bewerten und Weg erfinden lassen'}</button>`}
 ${z.laeuft?`<p class="leise" id="zlauf${i}" role="status">${z.lauf||'Die KI denkt nach …'}</p>`:''}${z.meld?`<p class="warn" role="status">${z.meld}</p>`:''}${z.note?`<p class="urteil">${z.note}</p>`:''}
 ${z.teile.length?'<b>Schritte, der Reihe nach</b>':''}${z.teile.map((p,j)=>teilHtml(p,i,j,n)).join('')}
 ${l.length?`<p class="warn">„${l[0][0].txt}“ braucht „${l[0][1]}“, aber kein früherer Schritt bringt das.</p>`:''}
 ${z.teile.length<9&&ed.alter>=6?`<button class="knopf" data-ez="plus" data-i="${i}">Schritt hinzufügen</button>`:''}
 ${z.teile.length?`${ki.art==='aus'?'':`<label class="sch"><input type="checkbox" id="ep${i}" ${z.plan?'checked':''}>KI darf spätere Schritte an das Geschehen anpassen</label>`}${endeHtml(z,i,n)}`:''}</div>`}
function liesEigen(z,i,v){if(!$('et'+i))return;z.txt=sauber(v('et'+i));if($('ep'+i))z.plan=$('ep'+i).checked?1:0;const n=N(w,edId);
 z.teile.forEach((p,j)=>{const d=`${i}_${j}`;if(p.ok||!$('tt'+d))return;p.txt=sauber(v('tt'+d));if(p.k==='frei'&&$('th'+d)){p.o=v('to'+d);p.g=v('th'+d);p.b=sauber(v('tb'+d)).split(',').map(x=>x.trim()).filter(x=>!nichts(x)).slice(0,2);p.gew=sauber(v('tw'+d)).trim();p.pech=sauber(v('tx'+d)).trim();p.m=klemm(Math.round(+v('tm'+d))||1,1,8);p.p=+v('tq'+d)||undefined}
  const k=$('tk'+d)?v('tk'+d):p.k;if(k!==p.k){z.teile[j]={...neuT(k),txt:p.txt};ed.auf=k==='frei'?d:'';return}if(p.k==='frei')return;
  if($('to'+d))p.o=v('to'+d);if($('tj'+d))p.j=v('tj'+d);if($('tp'+d))p.p=+v('tp'+d);if($('tm'+d))p.m=+v('tm'+d)||undefined;if($('tg'+d)&&v('tg'+d)!==p.g){p.g=v('tg'+d);p.m=GUT[p.g][2]*3}});
 if($('ea'+i)){const a=v('ea'+i);if(a!==endeArt(z)){z.ende=z.erg=null;if(a==='beruf')z.ende=pruefeEnde(w,{k:'beruf',[n.sex==='f'?'f':'m']:n.sex==='f'?'Gelehrte':'Gelehrter',o:rateOrt(z.txt),e:rateErtrag(z.txt),g:rateGabe(z.txt)});if(a==='titel')z.ende={k:'titel',t:rateTitel(n)};if(a==='wesen'||a==='bau'){const e=errateErg(z.txt);z.erg=e.art===a?e:pruefeErg({art:a,form:a==='bau'?'haus':'vierbeiner',gr:2,zug:[],name:'',wirk:'freude'})}}
  else if(a==='beruf'&&$('bn'+i)){const nm=sauber(v('bn'+i)).trim(),f=n.sex==='f',x=nm===(f?z.ende.f:z.ende.m)?z.ende:{k:'beruf',[f?'f':'m']:nm};z.ende=pruefeEnde(w,{...x,o:v('bo'+i),e:v('be'+i),g:z.ende.g})||z.ende}
  else if(a==='titel'&&$('bt'+i))z.ende=pruefeEnde(w,{k:'titel',t:v('bt'+i)})||z.ende;
  else if(z.erg&&$('ef'+i))z.erg=pruefeErg({art:a,form:v('ef'+i),gr:+v('eg'+i),name:v('en'+i),wirk:v('ew'+i),zug:Object.keys(ZUG).filter(k=>$(`ez${i}_${k}`).checked)})}}
function neuT(k){const n=N(w,edId),p={k,txt:'',m:TEIL[k][2]||undefined};if(k==='frei')Object.assign(p,{o:'platz',g:'fleiss',m:2,b:[],gew:'',pech:''});if(k==='zeit')p.o='wald';if(k==='koennen'||k==='beruf')p.j=Object.keys(JOBZ).find(j=>j!==n.job);if(k==='vorrat'){p.g='holz';p.m=150}if(k==='freund')p.p=(mitName(n)[0]||{}).id;if(k==='heirat')p.p=(kandidaten(n)[0]||{}).id;return p}
function eigenKlick(b){const i=+b.dataset.i,z=ed.ziele[i],a=b.dataset.ez;if(!z)return;z.meld='';if(a==='weg')z.teile.splice(+b.dataset.j,1);if(a==='auf'){const d=`${i}_${b.dataset.j}`;ed.auf=ed.auf===d?'':d}if(a==='plus'){z.teile.push(neuT('frei'));ed.auf=`${i}_${z.teile.length-1}`;if(!z.erg&&!z.ende&&z.txt){const r=leseArt(w,N(w,edId),z.txt,'');z.ende=r.ende;z.erg=r.erg}}if(a==='ki'){if(z.laeuft){kiStop();z.laeuft=false}else return zerlege(z)}malEditor()}
async function zerlege(z){const n=N(w,edId),i=()=>ed?ed.ziele.indexOf(z):-1,meinEd=ed;if(z.txt.trim().length<4){z.meld='Schreib zuerst, was die Person erreichen will.';return malEditor()}
 if(ki.art==='aus'){z.meld='Es ist keine KI eingerichtet. Das geht im Tab Dorf unter KI. Schritte kannst du auch selbst anlegen.';return malEditor()}
 for(const x of ed.ziele)x.laeuft=false;z.laeuft=true;z.lauf='';ed.auf='';malEditor();const da=()=>fart==='editor'&&ed===meinEd&&i()>=0&&z.laeuft;
 try{const r=await planeZiel(w,n,z.txt.trim(),t=>{z.lauf=t;const e=da()&&$('zlauf'+i());if(e)e.textContent=t},da);
  if(!da())return;lies();z.laeuft=false;if(!r.teile.length)z.meld='Die KI hat keine brauchbaren Schritte geliefert. Versuch es noch einmal oder lege sie selbst an.';else{z.teile=r.teile;z.erg=r.erg;z.ende=r.ende;z.i=0;z.plan=1;z.neu=0}
  z.note=[r.machbar&&{ja:'Machbar.',teilweise:'Teilweise machbar.',nein:'Kaum machbar.'}[r.machbar],r.eignung&&`Eignung: ${r.eignung} von 10.`,r.grund].filter(Boolean).join(' ')}
 catch(e){if(!da())return;lies();z.laeuft=false;if(!abbruch(e))z.meld=e.klar;else z.meld='Die Anfrage wurde unterbrochen.'}malEditor()}

/* ---------- Gespraeche belauschen ---------- */
const REDEN=['plaudern','spielen','feiern','werben','besuchen','arbeiten','essen','staunen','lernen','verweilen'];
function partnerVon(n){const A=n.act;if(!A||!A.da||!REDEN.includes(A.k)||alter(w,n)<4||n.job==='gewerbe'&&A.k==='arbeiten')return null;if(A.x&&A.k!=='staunen'){const m=N(w,A.x);if(m&&(!m.act||m.act.k!=='schlafen'))return m}
 let b=null,s=-1;for(const m of w.npc){if(m===n||!m.act||!m.act.da||!REDEN.includes(m.act.k)||alter(w,m)<4)continue;if(m.job==='gewerbe'&&m.act.k==='arbeiten')continue;if(n.innen?m.act.s!==A.s:m.innen||Math.abs(m.x-n.x)+Math.abs(m.y-n.y)>5)continue;const v=Math.abs(n.rel[m.id]||0)+(m.act.k===A.k?.3:0);if(v>s){s=v;b=m}}return b}
let dlg=null;
function oeffneDialog(a,b){if(ki.art==='aus')return oeffneKI('Zum Zuhören braucht das Spiel eine KI.');auf(`${a.name} und ${b.name}`,'dialog');dlg={a,b,fest:[],r:{zeilen:[],wirk:0,merkt:{}},laeuft:false};sprich()}
async function sprich(){const d=dlg;if(!d)return;d.fest=d.r.zeilen;d.laeuft=true;d.fehler='';malDialog();
 const nimm=t=>{if(dlg!==d)return;const r=leseDialog(t,d.a,d.b);d.r={zeilen:[...d.fest,...r.zeilen],wirk:r.wirk||d.r.wirk,merkt:{...d.r.merkt,...r.merkt}};malDialog()};
 try{nimm(await frageKI(promptDialog(w,d.a,d.b,ki.zeilen,d.fest.slice(-8).map(z=>z.name+': '+z.t).join('\n')),{max:90+ki.zeilen*45,onText:nimm}));if(dlg===d&&d.r.zeilen.length===d.fest.length)d.fehler='Die KI hat kein Gespräch geliefert. Versuch es noch einmal.'}
 catch(e){if(dlg!==d)return;d.fehler=e.klar||(d.gestoppt?'':'Das Gespräch wurde unterbrochen.')}d.gestoppt=false;d.laeuft=false;malDialog()}
function malDialog(){const d=dlg;if(!d||fart!=='dialog')return;const unten=fi.scrollHeight-fi.scrollTop-fi.clientHeight<80;
 fi.innerHTML=d.r.zeilen.map(z=>`<div class="wort ${z.id===d.a.id?'':'r'}"><canvas width="16" height="16" data-p="${z.id}"></canvas><p>${z.t}</p></div>`).join('')+(d.laeuft?`<p class="leise" role="status" style="margin-top:12px">${d.r.zeilen.length>d.fest.length?'…':'Du lauschst …'}</p>`:'')+(d.fehler?`<p class="warn" role="alert" style="margin-top:12px">${d.fehler}</p>`:'')+(!d.laeuft&&d.r.zeilen.length>1?`<p class="leise">${d.r.wirk>0?'Das Gespräch bringt beide einander näher.':d.r.wirk<0?'Das Gespräch hinterlässt einen Riss.':'Zwischen beiden bleibt alles beim Alten.'}</p>`:'');
 for(const c of fi.querySelectorAll('canvas')){const n=N(w,+c.dataset.p);if(n)c.getContext('2d').drawImage(figur(n,w,palette(saison(w)),saison(w),0,0),0,0)}
 const fz=d.laeuft?'stopp':d.r.zeilen.length?'weiter':'neu';if(ff.dataset.z!==fz||!ff.children.length){ff.dataset.z=fz;ff.innerHTML=d.laeuft?'<button class="knopf" id="dst">Stopp</button>':`<button class="knopf" id="dki">KI einstellen</button><button class="knopf voll" id="dwe">${d.r.zeilen.length?'Weiter zuhören':'Noch einmal'}</button>`;if($('dst'))$('dst').onclick=()=>{d.gestoppt=true;kiStop()};if($('dwe'))$('dwe').onclick=sprich;if($('dki'))$('dki').onclick=()=>{zu();oeffneKI()}}
 if(unten)fi.scrollTop=fi.scrollHeight}

/* ---------- KI einrichten ---------- */
let kiMeld='';
function oeffneKI(t=''){kiMeld=t;auf('KI einrichten','ki');malKI()}
function malKI(){const h=ki.art==='homedroid';fi.innerHTML=`<p style="margin-top:12px">Die KI schreibt Gespräche und zerlegt eigene Ziele. Das Dorf selbst läuft auch ohne sie.</p>${kiMeld?`<p class="warn" role="status" style="margin-top:8px">${kiMeld}</p>`:''}
 <h3>Anbieter</h3><select id="kart" aria-label="Anbieter">${opt(KI_WAHL.map(k=>[k,KI_NAMEN[k]]),ki.art)}</select>
 ${ki.art==='claude'?'<p class="leise" style="margin-top:6px">Jede Anfrage zählt auf dein Claude-Limit. Beim ersten Mal fragt Claude um Erlaubnis.</p>':''}
 ${ki.art==='perchance'?`<label class="sch"><input type="checkbox" id="klive" ${ki.live?'checked':''}>Text direkt beim Entstehen zeigen (Versuch)</label>`:''}
 ${h?`<h3>Verbindung</h3><div class="f breit"><label for="kkey">Schlüssel</label><input id="kkey" type="password" autocomplete="off" value="${ki.key.replace(/"/g,'&quot;')}" placeholder="leer, wenn in der App hinterlegt"></div><div class="f breit"><label for="kurl">Adresse</label><input id="kurl" autocomplete="off" autocapitalize="off" spellcheck="false" value="${ki.url.replace(/"/g,'&quot;')}" placeholder="${kiAdresse()}"></div><div class="f breit"><label for="kmod">Modell</label><input id="kmod" autocomplete="off" autocapitalize="off" spellcheck="false" value="${ki.modell.replace(/"/g,'&quot;')}" placeholder="automatisch"></div><p class="leise">Der Schlüssel bleibt in diesem Browser und kommt nie in Spielstände oder Dateien.</p>`:''}
 ${ki.art==='aus'?'':`<h3>Gespräche</h3><div class="f"><label for="kzl">Zeilen</label><input type="range" id="kzl" min="2" max="10" step="2" value="${ki.zeilen}"><output>${ki.zeilen}</output></div><button class="knopf voll" id="ktest" style="margin-top:10px">Verbindung testen</button><p id="kerg" role="status" style="margin-top:10px"></p>`}`;
 ff.innerHTML='';if($('ktest'))$('ktest').onclick=testeKI}
function liesKI(){const uf=$('kurl');if(uf&&FASSUNG==='homedroid'&&location.protocol.startsWith('http')&&/:8090\b/.test(uf.value)){uf.value='';const o=$('kerg');if(o){o.className='';o.textContent='Die Adresse mit Port 8090 habe ich entfernt. Das Feld bleibt leer, die App leitet selbst weiter.'}}const v=(i,k)=>{if($(i))ki[k]=$(i).value};v('kkey','key');v('kurl','url');v('kmod','modell');if($('kzl'))ki.zeilen=+$('kzl').value;if($('klive'))ki.live=$('klive').checked;kiSichern()}
fi.addEventListener('change',e=>{if(fart!=='ki')return;liesKI();if(e.target.id==='kart'){ki.art=e.target.value;kiMeld='';kiSichern();malKI()}});
fi.addEventListener('input',e=>{if(fart==='ki'&&e.target.type==='range')e.target.nextElementSibling.textContent=e.target.value});
async function testeKI(){liesKI();await new Promise(r=>setTimeout(r,20));const o=$('kerg'),t0=performance.now();let t1=0;o.className='';o.textContent='Teste …';try{const t=await frageKI('Schreibe drei kurze, fröhliche Sätze auf Deutsch über ein kleines Dorf.',{max:120,onText:()=>{t1||=performance.now();o.textContent='Die KI antwortet …'}}),e=performance.now(),ges=Math.max(.1,(e-(t1||t0))/1000),tk=t.length/3.6;
  o.textContent=`Verbindung steht. Erste Antwort nach ${((t1||e)-t0)/1000<10?(((t1||e)-t0)/1000).toFixed(1).replace('.',','):Math.round(((t1||e)-t0)/1000)} Sekunden${ki.art==='homedroid'&&ges>.4?`, danach etwa ${Math.round(tk/ges)} Tokens pro Sekunde`:''}. Die KI schreibt: ${putz(t).slice(0,220)}`}catch(e){o.className='warn';o.textContent=e.klar||'Der Test wurde unterbrochen.'}}

/* ---------- Die KI erfindet im Hintergrund ---------- */
let ideenLaeuft=false,ideenMeld='',ideenPech=0,ideenPause=0;
async function holeIdeen(gefragt){if(ideenLaeuft||kiLaeuft||ki.art==='aus')return;ideenLaeuft=true;ideenMeld='';if(gefragt)malUI(true);const welt_=w;
 try{const ge=!gefragt&&w.gesetze.find(g=>!g.txt&&!GES[g.k].ew);
  if(ge&&w.ideen.filter(e=>e.q==='ki').length>1){const t=putz(ohneDenken(await frageKI(promptGesetz(w,ge.k),{max:110})).split('\n').find(z=>z.trim().length>12)||'');if(w===welt_&&t.length>12)ge.txt=t.slice(0,220)}
  else{const l=leseErf(w,await frageKI(promptErf(w),{max:330}));if(w!==welt_)return;let n=0;for(const e of l){const x=pruefeErf(w,e);if(!x)continue;const i=w.ideen.findIndex(o=>o.q!=='ki'&&o.fo<.1);if(i>=0)w.ideen.splice(i,1);if(w.ideen.length<6){w.ideen.push(x);n++}}if(!n)throw kiFehler('Die KI hat keine brauchbare Idee geliefert.')}ideenPech=0}
 catch(e){if(e&&e.klar){ideenPech++;ideenPause=performance.now()+Math.min(6,ideenPech)*60000;if(gefragt||ideenPech>2)ideenMeld=e.klar}}finally{ideenLaeuft=false;if(gefragt)malUI(true)}}
let hgPause=0; // Abstand zwischen Anfragen im Hintergrund, damit das Handy zwischendurch Luft hat
setInterval(()=>{const t=performance.now();if(!w||document.hidden||pause||!tempo||!ki.auto||ki.art==='claude'||ki.art==='aus'||kiLaeuft)return;const p=t>planPause&&offenerPlan();if(p)return void planAnpassen(...p);
 if(t<ideenPause||t<hgPause)return;if(w.ideen.filter(e=>e.q==='ki').length<2||w.gesetze.some(g=>!g.txt&&!GES[g.k].ew)){hgPause=t+(ki.art==='homedroid'?75000:20000);holeIdeen()}},4000);

/* ---------- Spielstaende: in der Ablage des Artefakts, sonst in diesem Browser ---------- */
let db=null,uid=null,dl=null,plaetze={},cloudFrei=false,cloudLaeuft=false,cloudT=-1,cloudZeit=0,meldung='',verb='Verbinde mit dem Speicher …';
const IDS=['p1','p2','p3','p4','p5'],doc=i=>db.doc(`data/users/${uid}/${i}`),mitZeit=(p,s=12000)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(Error('Zeit')),s))]);
async function packe(s){if(!self.CompressionStream)return'j:'+s;const b=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());let t='';for(let i=0;i<b.length;i+=8192)t+=String.fromCharCode(...b.subarray(i,i+8192));return'g:'+btoa(t)}
async function entpacke(s){if(s.startsWith('j:'))return JSON.parse(s.slice(2));const b=Uint8Array.from(atob(s.slice(2)),c=>c.charCodeAt(0));return JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text())}
async function paket(name){speichern();const t=w.t,k={name,jahr:jahr(w),saison:saison(w),p:w.npc.length,zeit:w.zeit};k.daten=await packe(JSON.stringify(w));return[k,t]}
const pruefe=(i,d)=>d&&typeof d.daten==='string'?{name:sauber(String(d.name||'')),jahr:+d.jahr||0,saison:(+d.saison||0)%4,p:+d.p||0,zeit:+d.zeit||0,daten:d.daten}:null;
async function verbinde(){for(const i of IDS){const d=pruefe(i,lokal(KEY+'-'+i));if(d)plaetze[i]={...d,hier:1}}
 try{const c=window.claude;if(!c?.use)throw 0;c.use('downloads').then(d=>{dl=d;if(fart==='staende')malStaende()}).catch(()=>{});
  const[d,u]=await Promise.all([c.use('db'),c.use('user')]);const id=d&&u?await u.id():null;if(!id)throw 0;db=d;uid=id;await holePlaetze()}catch{if(!uid)db=null;verb=db?'Der gemeinsame Speicher antwortet nicht. Spielstände liegen vorerst nur in diesem Browser.':'Spielstände liegen hier nur in diesem Browser. Zum Umziehen sichere sie als Datei.';if(db)db=null}
 if(fart==='staende')malStaende()}
async function holePlaetze(){const s=await mitZeit(db.collection('data/users/'+uid).get());const c={};s.docs.forEach(d=>{const x=pruefe(d.id,d.data());if(x)c[d.id]=x});
 for(const i of IDS)if(plaetze[i]?.hier&&!c[i]){const{hier,...x}=plaetze[i];try{await doc(i).set(x);localStorage.removeItem(KEY+'-'+i);c[i]=x}catch{c[i]=plaetze[i]}}
 plaetze=c;verb='Spielstände liegen bei diesem Artefakt und sind auf allen deinen Geräten verfügbar.';
 const a=c.auto;if(!a||cloudFrei||war&&a.zeit<=(w.zeit||0)+5000){cloudFrei=true;return}
 if(!war&&!fart&&performance.now()<9000){const d=ladeWelt(await entpacke(a.daten));if(d){setzeWelt(d);war=true;cloudFrei=true;speichern();sage(`Dein Dorf von einem anderen Gerät: Jahr ${jahr(w)}, ${w.npc.length} Menschen.`,7)}return}
 offen=a;if(!fart)frageNeuer()}
let offen=null;
function frageNeuer(){const a=offen;offen=null;auf('Zwei Stände gefunden','frage');fi.innerHTML=`<p style="margin-top:14px">Auf einem anderen Gerät hast du zuletzt am ${datum(a.zeit)} gespielt: <b>Jahr ${a.jahr}, ${a.p} Menschen</b>.</p><p style="margin-top:10px">Hier läuft: <b>Jahr ${jahr(w)}, ${w.npc.length} Menschen</b>.</p><p class="leise" style="margin-top:10px">Spielst du hier weiter, wird der andere Stand auf einen freien Speicherplatz gelegt.</p>`;
 ff.innerHTML='<button class="knopf" id="fhier">Hier weiterspielen</button><button class="knopf voll" id="fdort">Anderen Stand laden</button>';let gewaehlt=false;
 const hier=async()=>{if(gewaehlt)return;gewaehlt=true;const i=IDS.find(i=>!plaetze[i]);if(!i){sage('Kein Platz frei. Der andere Stand bleibt unberührt, dafür wird hier nur im Browser automatisch gespeichert.',10);return}try{const k={...a,name:'Anderes Gerät'};await mitZeit(doc(i).set(k));plaetze[i]=k;cloudFrei=true;sage(`Der andere Stand liegt jetzt auf Platz ${i[1]}.`)}catch{sage('Der andere Stand konnte nicht umgelegt werden und bleibt unberührt.')}};
 beimZu=hier;$('fhier').onclick=zu;$('fdort').onclick=()=>{gewaehlt=true;ladePlatz('auto')}}
let beimZu=null;
async function cloudAuto(){if(!db||!cloudFrei||cloudLaeuft||w.t===cloudT)return;cloudLaeuft=true;try{const[k,t]=await paket('Automatisch');await doc('auto').set(k);cloudT=t;plaetze.auto=k}catch{}cloudLaeuft=false}
setInterval(cloudAuto,60000);
async function sichere(i,name){const[k]=await paket(name);if(db){await mitZeit(doc(i).set(k));plaetze[i]=k}else{localStorage.setItem(KEY+'-'+i,JSON.stringify(k));plaetze[i]={...k,hier:1}}}
async function ladePlatz(i){try{let r=plaetze[i];if(db&&!r?.hier){const s=await mitZeit(doc(i).get());r=pruefe(i,s.data())}const d=r&&ladeWelt(await entpacke(r.daten));if(!d)throw 0;if(fart)zu();setzeWelt(d);war=true;cloudFrei=true;speichern();sage(`Geladen: ${r.name}, Jahr ${jahr(w)}.`)}catch{melde('Dieser Spielstand lässt sich nicht laden.')}}
function melde(t){meldung=t;if(fart==='staende')malStaende();else sage(t)}
const datum=z=>new Date(z).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
function oeffneStaende(){meldung='';auf('Spielstände','staende');fi.innerHTML='';malStaende()}
$('standknopf').onclick=oeffneStaende;
function malStaende(){const nm=$('sname')?$('sname').value:`Dorf im Jahr ${jahr(w)}`,y=fi.scrollTop,knopf=(a,i,t,fr)=>`<button data-s="${a}" data-i="${i}">${klickFest===a+i?fr:t}</button>`;
 const A=lokal(KEY),auto=plaetze.auto||(A&&A.zeit?{name:'Automatisch',jahr:(A.t/TPY|0)+1,saison:(A.t/TPD|0)%4,p:A.npc.length,zeit:A.zeit,nurLokal:1}:null);
 const zeile=(d,i,t)=>`<div class="platz"><b>${t}${d?': '+d.name:''}</b><br>${d?`<span class="leise">Jahr ${d.jahr}, ${ZEITEN[d.saison]}, ${d.p} Menschen. Gespeichert am ${datum(d.zeit)}${d.hier&&db?', nur in diesem Browser':''}.</span>`:'<span class="leise">Leer</span>'}<div class="chips">${d&&!d.nurLokal?knopf('laden',i,'Laden','Laden? Jetziges Dorf geht verloren'):''}${i==='auto'?'':d?knopf('sichern',i,'Überschreiben','Wirklich überschreiben?')+knopf('weg',i,'Löschen','Wirklich löschen?'):knopf('sichern',i,'Hier speichern','')}</div></div>`;
 fi.innerHTML=`<p style="margin-top:12px">Jetzt: Jahr ${jahr(w)}, ${ZEITEN[saison(w)]}, ${w.npc.length} Menschen.</p>${meldung?`<p class="warn" role="status">${meldung}</p>`:''}
 <h3>Speichern unter</h3><input id="sname" maxlength="30" autocomplete="off" aria-label="Name des Spielstands"><h3>Speicherplätze</h3>${IDS.map((i,x)=>zeile(plaetze[i],i,'Platz '+(x+1))).join('')}${auto?zeile({...auto,name:''},'auto','Automatischer Stand').replace('Stand: <','Stand<'):''}
 <p class="leise" style="margin-top:10px">${verb}</p>
 <h3>Datei</h3><div class="chips">${dl||FASSUNG!=='artefakt'?'<button data-s="export" data-i="">Als Datei sichern</button>':''}<button data-s="import" data-i="">Datei laden</button></div><input type="file" id="sdatei" accept=".json,application/json" hidden>${dl||FASSUNG!=='artefakt'?'':'<p class="leise">Sichern als Datei ist in dieser Ansicht nicht verfügbar.</p>'}`;$('sname').value=nm;fi.scrollTop=y}
let beschaeftigt=false;
fi.addEventListener('click',async e=>{
 if(fart==='editor'){const b=e.target.closest('button');if(!b)return;lies();if(b.id==='zplus'){const f=erlaubteZiele(w,N(w,edId),ed.alter).find(k=>!ed.ziele.some(z=>z.k===k));if(f)ed.ziele.push(neuZ(f))}
  if(b.id==='zeigen')ed.ziele.push({k:'eigen',txt:'',teile:[],i:0,erg:null,ende:null,note:'',seit:w.t});if(b.dataset.ez)return eigenKlick(b);
  if(b.dataset.hoch){const i=+b.dataset.hoch;[ed.ziele[i-1],ed.ziele[i]]=[ed.ziele[i],ed.ziele[i-1]]}if(b.dataset.weg)ed.ziele.splice(+b.dataset.weg,1);return malEditor()}
 const b=e.target.closest('[data-s]');if(!b||beschaeftigt)return;const{s,i}=b.dataset;meldung='';
 if(s==='import')return $('sdatei').click();
 if((s==='laden'||s==='weg'||s==='sichern'&&plaetze[i])&&klickFest!==s+i){klickFest=s+i;return malStaende()}
 klickFest=null;beschaeftigt=true;
 try{if(s==='sichern'){const n=sauber($('sname').value).trim()||`Dorf im Jahr ${jahr(w)}`;await sichere(i,n);melde(`Gespeichert auf Platz ${i[1]}.`)}
  if(s==='laden')await ladePlatz(i);
  if(s==='weg'){if(db&&!plaetze[i].hier)await mitZeit(doc(i).delete());try{localStorage.removeItem(KEY+'-'+i)}catch{}delete plaetze[i];melde(`Platz ${i[1]} ist leer.`)}
  if(s==='export'){w.zeit=Date.now();const fn=`Goetterdorf-Jahr-${jahr(w)}.json`,dt=JSON.stringify(w);if(dl)await dl.save({filename:fn,data:dt});else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([dt],{type:'application/json'}));a.download=fn;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}melde('Datei gesichert.')}
 }catch(x){melde(x?.code==='declined'?'Nicht gesichert.':s==='export'?'Die Datei konnte nicht gesichert werden.':'Das hat nicht geklappt. Bitte noch einmal versuchen.')}
 beschaeftigt=false});
fi.addEventListener('change',async e=>{if(e.target.id!=='sdatei')return;const f=e.target.files[0];if(!f)return;try{if(f.size>5e6)throw 0;const d=ladeWelt(JSON.parse(await f.text()));if(!d)throw 0;dateiWelt=d;melde('');fi.insertAdjacentHTML('afterbegin',`<div class="zz" style="margin-top:12px"><b>Datei: Jahr ${jahr(d)}, ${d.npc.length} Menschen</b><p>Das jetzige Dorf geht verloren, wenn es nicht gespeichert ist.</p><div class="chips"><button id="dja">Dieses Dorf laden</button><button id="dnein">Abbrechen</button></div></div>`);fi.scrollTop=0;
  $('dja').onclick=()=>{zu();setzeWelt(dateiWelt);war=true;cloudFrei=true;speichern();sage(`Dorf aus Datei geladen: Jahr ${jahr(w)}.`)};$('dnein').onclick=()=>malStaende()}catch{melde('Diese Datei enthält kein gültiges Götterdorf.')}});
let dateiWelt=null;

document.addEventListener('visibilitychange',()=>{if(document.hidden&&w){speichern();cloudAuto()}});addEventListener('pagehide',()=>w&&speichern());
window.claude?.hot?.snapshot?.(()=>w);
window.__dorf={holeIdeen,get w(){return w},set tempo(v){tempo=v},waehle,cam};
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data);}
</script></body></html>
