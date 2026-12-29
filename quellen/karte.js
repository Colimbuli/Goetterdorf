/* ============ KARTE: 92 x 80 Felder. Grundstuecke sind fest, Gebaeude darauf kommen und gehen. ============ */
const W=92, H=80, OX=23, OY=20;           // das alte Dorf liegt in der Mitte
const boden=new Array(W*H).fill('g'), I=(x,y)=>y*W+x;
const hs=(x,y)=>{const v=Math.sin(x*91.7+y*237.3)*24634.63;return v-Math.floor(v)};
// Gebiete muessen erst erschlossen werden. Rechtecke: x, y, Breite, Hoehe
const GEBIET={kern:{n:'Dorfkern',r:[]},nordwald:{n:'Nordwald',r:[[1,1,34,22]],holz:60,werk:4,p:46,t:'Viel mehr Holz'},bruch:{n:'Steinbruch',r:[[57,1,20,22]],holz:70,werk:6,p:44,t:'Stein zum Bauen'},
 west:{n:'Westweiden',r:[[1,23,21,38]],holz:90,werk:6,p:48,t:'Platz für Vieh und Häuser'},ost:{n:'Ostfelder',r:[[70,27,21,34]],holz:110,werk:8,p:56,t:'Neue Felder und Bauland'},
 berg:{n:'Erzberg',r:[[77,1,14,26]],holz:140,werk:14,stein:40,p:54,t:'Erz für besseres Werkzeug'},sued:{n:'Südufer',r:[[1,61,90,18]],holz:180,werk:14,stein:90,p:66,t:'Land jenseits des Flusses'}};
const gebietVon=(x,y)=>{for(const k in GEBIET)for(const[a,b,c,d]of GEBIET[k].r)if(x>=a&&x<a+c&&y>=b&&y<b+d)return k;return'kern'};
const KERN=[ // die 20 Gebaeude des alten Dorfs, Reihenfolge ist wichtig fuer alte Spielstaende
 ['haus',2,5,4,3],['haus',8,5,4,3],['schule',16,4,5,4],['heiler',24,4,5,4],['haus',34,5,4,3],['haus',40,5,4,3],
 ['haus',2,15,4,3],['baeckerei',8,15,4,3],['rathaus',20,14,5,4],['schmiede',34,15,4,3],['haus',40,15,4,3],
 ['haus',2,25,4,3],['haus',8,25,4,3],['wirtshaus',17,24,5,4],['haus',24,25,4,3],['haus',34,25,4,3],['saege',39,24,5,4],
 ['haus',8,34,4,3],['hof',17,33,5,4],['haus',34,34,4,3]];
const PLATZ=KERN.map((g,i)=>({i,x:g[1]+OX,y:g[2]+OY,w:g[3],h:g[4],geb:'kern'}));
{const neu=(x,y)=>PLATZ.push({i:PLATZ.length,x,y,w:5,h:4,geb:gebietVon(x+2,y+2)});
 for(const x of[39,45,15,21,58,64,81,86])neu(x,6);
 for(const y of[24,34,44,53])for(const x of[15,71,7,81,2,86])neu(x,y);
 for(const x of[39,45,27,57,21,63,15,70,7,81,2,86])neu(x,66);}
const FELDER=[[23+OX,32+OY,8,5],[1+OX,31+OY,6,6],[70,30,8,4],[80,40,9,4],[15,72,19,6]], TEICH=[34+OX,21+OY,4,3], FLUSS=[1,61,90,3];
const WEIDEN=[[14,30,8,4],[2,30,9,4],[14,40,8,4],[2,40,9,4],[39,72,14,6],[57,72,20,6]];
{const r=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)boden[I(i,j)]=c},streu=(x,y,w,h,c,d)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(hs(i,j)<d)boden[I(i,j)]=c};
 streu(1,1,34,22,'b',.5);streu(57,12,20,11,'M',.42);streu(57,1,20,5,'M',.6);streu(77,1,14,5,'E',.75);streu(80,12,11,14,'E',.55);
 streu(1,23,21,38,'b',.03);streu(70,27,21,34,'b',.04);streu(1,64,90,15,'b',.05);streu(35,1,22,19,'b',.14);
 for(let i=0;i<W;i++)for(let j=0;j<H;j++)if(!i||!j||i===W-1||j===H-1)boden[I(i,j)]='b';
 r(...FLUSS,'~');for(const f of FELDER)r(...f,'f');for(const f of WEIDEN)r(...f,'m');
 for(const y of[28,38,48,57,70])r(2,y,88,2,'w');r(12,10,78,2,'w');for(const x of[12,36,54,78])r(x,10,2,62,'w');
 r(16+OX,18+OY,14,6,'p');r(...TEICH,'~');r(29+OX,5+OY,2,3,'k');r(22+OX,20+OY,2,2,'B');r(27+OX,20+OY,2,2,'S');
 for(const g of PLATZ)r(g.x,g.y,g.w,g.h,'G');
 const baum=[[7,3],[13,3],[14,5],[22,2],[31,4],[32,3],[38,4],[39,2],[3,11],[6,13],[9,12],[11,11],[17,11],[18,13],[26,12],[28,14],[28,11],[34,12],[37,13],[41,11],[43,13],[2,21],[5,22],[9,21],[11,23],[43,21],[40,21],[3,30],[16,31],[29,25],[29,27],[15,33],[33,31],[36,31],[12,31],[39,31],[41,32],[43,31],[40,34],[42,35],[44,33],[44,36],[39,36]];
 for(const[x,y]of baum)if(boden[I(x+OX,y+OY)]==='g')boden[I(x+OX,y+OY)]='b';
 for(const[x,y]of[[15,12],[24,11],[7,21],[4,13],[36,11],[42,22],[10,31],[37,32],[21,31],[15,26],[23,3],[7,10],[33,5]])if(boden[I(x+OX,y+OY)]==='g')boden[I(x+OX,y+OY)]='o';
 for(let i=0;i<W*H;i++)if(boden[i]==='g'&&hs(i%W+3,(i/W|0)+7)<.02)boden[i]='o';}
const frei=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&'gwpfkom'.includes(boden[I(x,y)]);
const SPOTS=[],ORT={};
const _wege=[];
function weg(s){ // Entfernungsfeld zum Ziel; Strassen sind billiger als Wiese
 if(_wege[s])return _wege[s];
 const d=new Int32Array(W*H).fill(1e6),b=[[I(SPOTS[s].x,SPOTS[s].y)]];d[b[0][0]]=0;
 for(let c=0;c<b.length;c++){for(const p of b[c]||[]){if(d[p]!==c)continue;const x=p%W,y=p/W|0,k=c+('wp'.includes(boden[p])?2:3);
  if(frei(x+1,y)&&k<d[p+1]){d[p+1]=k;(b[k]??=[]).push(p+1)}if(frei(x-1,y)&&k<d[p-1]){d[p-1]=k;(b[k]??=[]).push(p-1)}if(frei(x,y+1)&&k<d[p+W]){d[p+W]=k;(b[k]??=[]).push(p+W)}if(frei(x,y-1)&&k<d[p-W]){d[p-W]=k;(b[k]??=[]).push(p-W)}}b[c]=0}
 return _wege[s]=d}
{const s=(o,x,y,g=-1)=>{if(!frei(x,y))throw Error('Spot '+o+x+','+y);(ORT[o]??=[]).push(SPOTS.length);SPOTS.push({o,x,y,g,geb:g>=0?PLATZ[g].geb:gebietVon(x,y)})};
 for(const g of PLATZ)s('t'+g.i,g.x+(g.w>>1),g.y+g.h,g.i);                 // Tuer i gehoert zu Grundstueck i
 const k=(o,l)=>{for(const[x,y]of l)s(o,x+OX,y+OY)};
 k('feld',[[24,33],[26,34],[28,33],[30,35],[25,36],[27,32],[29,36],[23,35],[2,32],[4,33],[5,35],[3,36],[6,32]]);
 k('wald',[[40,31],[42,32],[41,34],[43,34],[40,36],[41,35],[42,31]]);
 k('platz',[[18,20],[19,22],[20,20],[21,23],[24,22],[25,20],[25,23],[17,22],[20,23],[24,19],[18,18],[26,18],[21,19],[16,20],[28,23],[23,23]]);
 k('teich',[[33,21],[33,23],[38,22],[35,24],[36,20],[38,21]]);k('amboss',[[38,17],[38,16],[33,17]]);k('garten',[[29,6],[30,5],[30,7]]);
 k('schrein',[[27,22],[28,22],[26,20],[26,21],[29,21]]);k('schulhof',[[21,7],[22,6],[23,7],[22,5]]);
 const start=weg(8),nah=(x,y,c)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>c.includes(boden[I(x+a,y+b)]));
 const suche=(o,[x,y,w,h],n,ok)=>{const l=[];for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(frei(i,j)&&start[I(i,j)]<1e6&&ok(i,j))l.push([i,j]);l.sort((a,b)=>hs(a[0]+9,a[1])-hs(b[0]+9,b[1]));for(const[i,j]of l.slice(0,n))s(o,i,j)};
 const nichtWeg=(x,y)=>boden[I(x,y)]==='g';
 suche('wald',[8,3,26,20],16,(x,y)=>nichtWeg(x,y)&&nah(x,y,'b'));suche('bruch',[57,12,20,11],10,(x,y)=>nichtWeg(x,y)&&nah(x,y,'M'));suche('berg',[80,12,11,14],10,(x,y)=>nichtWeg(x,y)&&nah(x,y,'E'));
 for(const f of FELDER.slice(2))suche('feld',f,8,()=>true);for(const f of WEIDEN)suche('weide',f,4,()=>true);
 suche('ufer',[15,60,60,1],10,(x,y)=>nichtWeg(x,y)&&nah(x,y,'~'));}

/* ---------- Gebaeude der gerade aktiven Welt ---------- */
let GEB=[],GL=[],HAUS=[],kartenWelt=null;
function nutzeKarte(w){kartenWelt=w;ladeBerufe(w);GL=w.geb;GEB=[];for(const g of GL)GEB[g.i]=g;HAUS=GL.filter(g=>g.art==='haus'&&g.fertig).map(g=>g.i);if(!HAUS.length&&GL.length)HAUS=[GL.find(g=>g.fertig).i]}
const alle=a=>GL.filter(g=>g.art===a&&g.fertig);
const GI=a=>{const g=GL.find(g=>g.art===a&&g.fertig);return g?g.i:-1};
const tuer=(a,n)=>{const l=alle(a);return l.length?'t'+l[n?n.id%l.length:0].i:'platz'};
const stufe=a=>{let m=0;for(const g of GL)if(g.art===a&&g.fertig&&g.st>m)m=g.st;return m};
const PLATZGELD=[0,6,9,13];               // Betten je Hausstufe
const betten=()=>{let s=0;for(const g of GL)if(g.art==='haus'&&g.fertig)s+=PLATZGELD[g.st];return s};
const kernGeb=()=>{let k=1;return KERN.map((g,i)=>({i,art:g[0],x:PLATZ[i].x,y:PLATZ[i].y,w:g[3],h:g[4],name:g[0]==='haus'?'Haus '+k++:TYP[g[0]].n,st:1,fertig:1,p:1,seit:0}))};
