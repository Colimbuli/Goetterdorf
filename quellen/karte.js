/* ============ KARTE: 184 x 160 Felder. Grundstuecke sind fest, Gebaeude darauf kommen und gehen. ============ */
const W=184, H=160, QX=46, QY=40;          // das fruehere Tal (92 x 80) liegt in der Mitte
const OX=23+QX, OY=20+QY;                  // darin der alte Dorfkern
const boden=new Array(W*H).fill('g'), I=(x,y)=>y*W+x;
const hs=(x,y)=>{const v=Math.sin(x*91.7+y*237.3)*24634.63;return v-Math.floor(v)};
// Gebiete muessen erst erschlossen werden. Rechtecke: x, y, Breite, Hoehe. Die Reihenfolge entscheidet bei Ueberlappung.
const GEBIET={kern:{n:'Dorfkern',r:[]},nordwald:{n:'Nordwald',r:[[47,41,34,22]],holz:60,werk:4,p:46,t:'Viel mehr Holz'},bruch:{n:'Steinbruch',r:[[103,41,20,22]],holz:70,werk:6,p:44,t:'Stein zum Bauen'},
 west:{n:'Westweiden',r:[[47,63,21,38]],holz:90,werk:6,p:48,t:'Platz für Vieh und Häuser'},ost:{n:'Ostfelder',r:[[116,67,21,34]],holz:110,werk:8,p:56,t:'Neue Felder und Bauland'},
 berg:{n:'Erzberg',r:[[123,41,14,26]],holz:140,werk:14,stein:40,p:54,t:'Erz für besseres Werkzeug'},sued:{n:'Südufer',r:[[47,101,90,18]],holz:180,werk:14,stein:90,p:66,t:'Land jenseits des Flusses'},
 ebene:{n:'Westebene',r:[[1,40,46,79]],holz:200,werk:16,stein:60,p:85,t:'Große Felder und viel Bauland'},hochland:{n:'Hochland',r:[[137,40,46,79]],holz:220,werk:18,stein:80,p:105,t:'Weites, flaches Land mit Feldern'},
 see:{n:'Seeland',r:[[1,1,64,39]],holz:240,werk:20,stein:100,p:125,t:'Wasser, Fisch und Bauland'},gebirge:{n:'Gebirge',r:[[65,1,118,39]],holz:280,werk:30,stein:140,p:140,t:'Stein, Erz und tiefe Wälder'},
 kueste:{n:'Küste',r:[[1,119,182,40]],holz:320,werk:30,stein:180,p:165,t:'Strand, Hafenplatz und Bauland'}};
const gebietVon=(x,y)=>{for(const k in GEBIET)for(const[a,b,c,d]of GEBIET[k].r)if(x>=a&&x<a+c&&y>=b&&y<b+d)return k;return'kern'};
const KERN=[ // die 20 Gebaeude des alten Dorfs, Reihenfolge ist wichtig fuer alte Spielstaende
 ['haus',2,5,4,3],['haus',8,5,4,3],['schule',16,4,5,4],['heiler',24,4,5,4],['haus',34,5,4,3],['haus',40,5,4,3],
 ['haus',2,15,4,3],['baeckerei',8,15,4,3],['rathaus',20,14,5,4],['schmiede',34,15,4,3],['haus',40,15,4,3],
 ['haus',2,25,4,3],['haus',8,25,4,3],['wirtshaus',17,24,5,4],['haus',24,25,4,3],['haus',34,25,4,3],['saege',39,24,5,4],
 ['haus',8,34,4,3],['hof',17,33,5,4],['haus',34,34,4,3]];
const PLATZ=KERN.map((g,i)=>({i,x:g[1]+OX,y:g[2]+OY,w:g[3],h:g[4],geb:'kern'}));
{const neu=(x,y)=>PLATZ.push({i:PLATZ.length,x:x+QX,y:y+QY,w:5,h:4,geb:gebietVon(x+QX+2,y+QY+2)});
 for(const x of[39,45,15,21,58,64,81,86])neu(x,6);
 for(const y of[24,34,44,53])for(const x of[15,71,7,81,2,86])neu(x,y);
 for(const x of[39,45,27,57,21,63,15,70,7,81,2,86])neu(x,66);}
const q_=([x,y,w,h])=>[x+QX,y+QY,w,h];
const FELDER=[[23+OX,32+OY,8,5],[1+OX,31+OY,6,6],...[[70,30,8,4],[80,40,9,4],[15,72,19,6]].map(q_),
 [18,52,16,6],[18,80,16,6],[18,90,16,5],[4,90,10,5],[142,52,15,6],[142,80,16,6],[160,80,16,6],[142,90,16,5],[104,116,18,7],[60,116,20,7],[8,31,24,5]],
 TEICH=[34+OX,21+OY,4,3], FLUSS=[1,101,182,3], SEE=[47,22.5,9,5.5], MEER=148;
const WEIDEN=[[14,30,8,4],[2,30,9,4],[14,40,8,4],[2,40,9,4],[39,72,14,6],[57,72,20,6]].map(q_).concat([[18,59,16,5],[160,52,14,6]]);
// Freigehalten fuer Bahnlinie und Flugfeld
const GLEIS=42, FLUGFELD=[143,113,37,5];
const NACHBAR=[{n:'Erlenbach',seite:-1,x:4,y:71,h:[[3,71,4,3,0],[9,71,4,3,3],[3,82,4,3,4],[9,81,5,4,1]]},{n:'Hohenfels',seite:1,x:172,y:71,h:[[170,71,4,3,2],[176,71,4,3,5],[176,82,4,3,1],[169,81,5,4,4]]}];
const SW=[16,36,58,82,100,124,140,166], ZW=[14,30,68,78,88,97,110,126,140];
{const r=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)boden[I(i,j)]=c},ro=(x,y,w,h,c)=>r(x+QX,y+QY,w,h,c),
 streu=(x,y,w,h,c,d)=>{for(let j=y+QY;j<y+QY+h;j++)for(let i=x+QX;i<x+QX+w;i++)if(hs(i-QX,j-QY)<d)boden[I(i,j)]=c};
 streu(1,1,34,22,'b',.5);streu(57,12,20,11,'M',.42);streu(57,1,20,5,'M',.6);streu(77,1,14,5,'E',.75);streu(80,12,11,14,'E',.55);
 streu(1,23,21,38,'b',.03);streu(70,27,21,34,'b',.04);streu(1,64,90,15,'b',.05);streu(35,1,22,19,'b',.14);
 // Neues Land: Wald, Fels und Erz werden mit weichen Raendern gestreut
 const weich=(x,y)=>{const f=(a,b)=>hs(Math.floor(x/a)+50,Math.floor(y/b)+20);return f(7,6)*.6+f(13,11)*.4};
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=gebietVon(x,y),v=weich(x,y),z=hs(x,y);
  if(k==='gebirge'){if(v>.56&&z<.62)boden[I(x,y)]=x>130?'E':'M';else if(v<.42&&z<.62)boden[I(x,y)]='b';else if(z<.06)boden[I(x,y)]='b'}
  else if(k==='see'){if(v>.62&&z<.55)boden[I(x,y)]='b';else if(z<.05)boden[I(x,y)]='b'}
  else if(k==='ebene'||k==='hochland'){if(v>.7&&z<.4)boden[I(x,y)]='b';else if(z<.03)boden[I(x,y)]='b'}
  else if(k==='kueste'){if(y<143&&v>.64&&z<.5)boden[I(x,y)]='b';else if(y<143&&z<.05)boden[I(x,y)]='b'}}
 for(let i=0;i<W;i++)for(let j=0;j<H;j++)if(!i||!j||i===W-1||j===H-1)boden[I(i,j)]='b';
 for(let y=1;y<H;y++)for(let x=0;x<W;x++){const ufer_=MEER+Math.sin(x/9)*1.6+Math.sin(x/23+2)*1.8;if(y>ufer_)boden[I(x,y)]='~';else if(y>ufer_-3)boden[I(x,y)]='s';
  if(((x-SEE[0])/SEE[2])**2+((y-SEE[1])/SEE[3])**2<1)boden[I(x,y)]='~'}
 r(...FLUSS,'~');r(1,GLEIS-1,W-2,4,'g');r(...FLUGFELD,'g');for(const o of NACHBAR)r(o.x-3,68,16,18,'g');
 for(const f of FELDER)r(...f,'f');for(const f of WEIDEN)r(...f,'m');
 for(const y of ZW)r(y<20?8:2,y,y<20?168:W-4,2,'w');ro(12,10,78,2,'w');for(const x of SW)r(x,x===16||x===166?14:6,2,137,'w');
 ro(16+23,18+20,14,6,'p');r(...TEICH,'~');r(29+OX,5+OY,2,3,'k');r(22+OX,20+OY,2,2,'B');r(27+OX,20+OY,2,2,'S');
 for(const g of PLATZ)r(g.x,g.y,g.w,g.h,'G');for(const o of NACHBAR)for(const[x,y,w,h]of o.h)r(x,y,w,h,'G');
 // Neue Grundstuecke liegen immer direkt ueber einer Strasse
 const NEU=['ebene','hochland','see','kueste','gebirge'],passt_=(x,y)=>{for(let j=y;j<y+4;j++)for(let i=x-1;i<x+6;i++)if(!'gbME'.includes(boden[I(i,j)]))return false;return NEU.includes(gebietVon(x+2,y+2))&&!NACHBAR.some(o=>x+5>o.x-3&&x<o.x+13&&y+4>68&&y<86)&&!(y<GLEIS+3&&y+4>GLEIS-1)&&!(x+5>FLUGFELD[0]&&x<FLUGFELD[0]+FLUGFELD[2]&&y+4>FLUGFELD[1]&&y<FLUGFELD[1]+FLUGFELD[3])},l=[];
 for(const y of ZW)for(let x=3;x<W-8;x++)if(boden[I(x+2,y)]==='w'&&passt_(x,y-4)&&hs(x+1,y+3)<(gebietVon(x+2,y-2)==='gebirge'?.25:.8)){l.push([x,y-4]);r(x,y-4,5,4,'G');x+=6}
 // Zweite Reihe unterhalb der Strasse, mit Tuer zur Wiese
 for(const y of ZW)for(let x=3;x<W-8;x++)if(boden[I(x+2,y+1)]==='w'&&passt_(x,y+3)&&gebietVon(x+2,y+5)!=='gebirge'&&[0,1,2].every(i=>'gbo'.includes(boden[I(x+i,y+7)]))&&'gbo'.includes(boden[I(x-1,y+7)])&&hs(x+9,y+3)<.8){l.push([x,y+3]);r(x,y+3,5,4,'G');for(let j=0;j<5;j++)boden[I(x-1,y+3+j)]='g';for(let i=0;i<3;i++)if('bo'.includes(boden[I(x+i,y+7)])||boden[I(x+i,y+7)]==='g')boden[I(x+i,y+7)]='g';x+=6}
 for(const k of NEU)for(const[x,y]of l)if(gebietVon(x+2,y+2)===k){PLATZ.push({i:PLATZ.length,x,y,w:5,h:4,geb:k});r(x,y,5,4,'G')}
 const baum=[[7,3],[13,3],[14,5],[22,2],[31,4],[32,3],[38,4],[39,2],[3,11],[6,13],[9,12],[11,11],[17,11],[18,13],[26,12],[28,14],[28,11],[34,12],[37,13],[41,11],[43,13],[2,21],[5,22],[9,21],[11,23],[43,21],[40,21],[3,30],[16,31],[29,25],[29,27],[15,33],[33,31],[36,31],[12,31],[39,31],[41,32],[43,31],[40,34],[42,35],[44,33],[44,36],[39,36]];
 for(const[x,y]of baum)if(boden[I(x+OX,y+OY)]==='g')boden[I(x+OX,y+OY)]='b';
 for(const[x,y]of[[15,12],[24,11],[7,21],[4,13],[36,11],[42,22],[10,31],[37,32],[21,31],[15,26],[23,3],[7,10],[33,5]])if(boden[I(x+OX,y+OY)]==='g')boden[I(x+OX,y+OY)]='o';
 for(let i=0;i<W*H;i++)if(boden[i]==='g'&&hs(i%W+3,(i/W|0)+7)<.02)boden[i]='o';}
const frei=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&'gwpfkoms'.includes(boden[I(x,y)]);
const SPOTS=[],ORT={};
const WEIT=65000,_wege=[];
function weg(s){ // Entfernungsfeld zum Ziel; Strassen sind billiger als Wiese
 if(_wege[s])return _wege[s];
 const d=new Uint16Array(W*H).fill(WEIT),b=[[I(SPOTS[s].x,SPOTS[s].y)]];d[b[0][0]]=0;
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
 const suche=(o,[x,y,w,h],n,ok)=>{const l=[];for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(frei(i,j)&&start[I(i,j)]<WEIT&&ok(i,j))l.push([i,j]);l.sort((a,b)=>hs(a[0]+9,a[1])-hs(b[0]+9,b[1]));for(const[i,j]of l.slice(0,n))s(o,i,j)};
 const nichtWeg=(x,y)=>'gs'.includes(boden[I(x,y)]);
 const S_=(o,r,n,ok)=>suche(o,r,n,ok),am=z=>(x,y)=>nichtWeg(x,y)&&nah(x,y,z);
 S_('wald',[54,44,26,19],16,am('b'));S_('bruch',[103,52,20,11],10,am('M'));S_('berg',[126,52,11,14],10,am('E'));
 for(const f of FELDER.slice(2))suche('feld',f,8,()=>true);for(const f of WEIDEN)suche('weide',f,4,()=>true);
 S_('ufer',[61,100,60,1],10,am('~'));
 S_('wald',[66,2,60,38],26,am('b'));S_('wald',[2,2,60,38],12,am('b'));S_('wald',[2,120,180,24],14,am('b'));S_('bruch',[66,2,64,38],16,am('M'));S_('berg',[131,2,50,38],16,am('E'));
 S_('ufer',[36,14,22,18],10,am('~'));S_('ufer',[4,143,176,8],20,am('~'));
 // Immer anhaengen, nie dazwischen: Spielstaende merken sich die Nummern
 for(const x of[88,91,94,97])s('bahnsteig',x,44);S_('flugplatz',[174,113,5,5],5,(x,y)=>nichtWeg(x,y));S_('hafen',[159,143,16,9],6,am('~'));
 for(const p of PLATZ)if(start[I(p.x+(p.w>>1),p.y+p.h)]>=WEIT)throw Error('Grundstück nicht erreichbar '+p.i)}

/* ---------- Gebaeude der gerade aktiven Welt ---------- */
let GEB=[],GL=[],HAUS=[],kartenWelt=null;
function nutzeKarte(w){kartenWelt=w;_nah.clear();_alle={};neuIndex();ladeBerufe(w);GL=w.geb;GEB=[];for(const g of GL)GEB[g.i]=g;HAUS=GL.filter(g=>g.art==='haus'&&g.fertig).map(g=>g.i);if(!HAUS.length&&GL.length)HAUS=[GL.find(g=>g.fertig).i]}
let _alle={};
const alle=a=>_alle[a]??=GL.filter(g=>g.art===a&&g.fertig);
const GI=a=>{const g=GL.find(g=>g.art===a&&g.fertig);return g?g.i:-1};
const _nah=new Map();
const tuer=(a,n)=>{const l=alle(a);if(!l.length)return'platz';if(!n||l.length<2)return't'+l[0].i;const h=PLATZ[n.home]||PLATZ[0],k=a+h.i;let m=_nah.get(k);if(!m)_nah.set(k,m=[...l].sort((p,q)=>Math.abs(p.x-h.x)+Math.abs(p.y-h.y)-Math.abs(q.x-h.x)-Math.abs(q.y-h.y)).slice(0,2).map(g=>'t'+g.i));return m[n.id%m.length]};
const stufe=a=>{let m=0;for(const g of GL)if(g.art===a&&g.fertig&&g.st>m)m=g.st;return m};
const PLATZGELD=[0,6,9,13,20,32];        // Betten je Hausstufe
const betten=()=>{let s=0;for(const g of GL)if(g.art==='haus'&&g.fertig)s+=PLATZGELD[g.st];return s};
const kernGeb=()=>{let k=1;return KERN.map((g,i)=>({i,art:g[0],x:PLATZ[i].x,y:PLATZ[i].y,w:g[3],h:g[4],name:g[0]==='haus'?'Haus '+k++:TYP[g[0]].n,st:1,fertig:1,p:1,seit:0}))};

/* ---------- Verzeichnisse: gelten fuer einen Tick, damit nicht jede Handlung alle Leute durchsucht ---------- */
let _ix={t:-1},_be=null;
function neuIndex(){_ix={t:-1};_be=null}
function verz(w){if(_ix.t===w.t&&_ix.w===w)return _ix;const j={},o={},g=new Map();for(const n of w.npc){if(n.job)(j[n.job]??=[]).push(n);if(n.act){if(n.act.da)(o[n.act.s]??=[]).push(n);if(!n.innen&&n.act.da){const k=(n.x>>3)*64+(n.y>>3);const l=g.get(k);l?l.push(n):g.set(k,[n])}}}return _ix={t:w.t,w,j,o,g}}
const leute=(w,j)=>(verz(w).j[j]||[]).filter(n=>n.job===j&&w.idx[n.id]);
const amOrt=(w,s)=>verz(w).o[s]||[];
function nahe(w,x,y,r){const l=[],g=verz(w).g;for(let a=x-r>>3;a<=x+r>>3;a++)for(let b=y-r>>3;b<=y+r>>3;b++)for(const n of g.get(a*64+b)||[])if(w.idx[n.id]&&Math.abs(n.x-x)+Math.abs(n.y-y)<r)l.push(n);return l}
// Wie viele Leute haben einen Platz als Ziel?
function belegt(w){if(_be&&_be.w===w&&w.t-_be.t<6)return _be.z;const z=new Uint16Array(SPOTS.length);for(const n of w.npc)if(n.act)z[n.act.s]++;_be={t:w.t,w,z};return z}
const FELDZAHL=w=>{let s=0;for(const[x,y,a,b]of FELDER)if(w.offen[gebietVon(x+1,y+1)])s+=a*b;return s};
