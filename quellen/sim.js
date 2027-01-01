/* ============ SIMULATION (ohne Grafik, laeuft auch in Node) ============ */
const TPH=12, TPD=288, TPY=1152;            // Ticks pro Stunde / Tag / Jahr (1 Jahr = 4 Tage, je Jahreszeit einer)
const ZEITEN=['Frühling','Sommer','Herbst','Winter'];
const GUTE=['fleiss','klug','neugier','gesellig','robust','fromm'], MAKEL=['neid','gier','jaehzorn','untreu'], GENE=[...GUTE,...MAKEL];
const GENNAME={fleiss:'Fleiß',klug:'Klugheit',neugier:'Neugier',gesellig:'Geselligkeit',robust:'Robustheit',fromm:'Frömmigkeit',neid:'Neid',gier:'Gier',jaehzorn:'Jähzorn',untreu:'Untreue'};
const NEEDS=['satt','wach','kontakt','freude','sinn'];
const NEEDNAME={satt:'Sättigung',wach:'Energie',kontakt:'Kontakt',freude:'Freude',sinn:'Sinn'};
const JOBS={bauer:'Bauer',baecker:'Bäcker',holz:'Holzfäller',schmied:'Schmied',wirt:'Wirt',lehrer:'Lehrer',heiler:'Heiler',meister:'Bürgermeister',tueftler:'Tüftler',bau:'Baumeister',stein:'Steinmetz',berg:'Bergmann',hirte:'Hirte',weber:'Weber',haendler:'Händler',priester:'Priester',kuenstler:'Schauspieler',waechter:'Wächter',richter:'Richter',kutscher:'Kutscher',schiffer:'Schiffer',lok:'Lokführer',fahrer:'Fahrer',pilot:'Pilot',gewerbe:'Gastgeber'};
const JOBSF={bauer:'Bäuerin',baecker:'Bäckerin',holz:'Holzfällerin',schmied:'Schmiedin',wirt:'Wirtin',lehrer:'Lehrerin',heiler:'Heilerin',meister:'Bürgermeisterin',tueftler:'Tüftlerin',bau:'Baumeisterin',stein:'Steinmetzin',berg:'Bergfrau',hirte:'Hirtin',weber:'Weberin',haendler:'Händlerin',priester:'Priesterin',kuenstler:'Schauspielerin',waechter:'Wächterin',richter:'Richterin',kutscher:'Kutscherin',schiffer:'Schifferin',lok:'Lokführerin',fahrer:'Fahrerin',pilot:'Pilotin',gewerbe:'Gastgeberin'};
// Berufe, die als Ziel oder in Anfragen an die KI vorkommen duerfen
const JOBZ=Object.fromEntries(Object.entries(JOBS).filter(([k])=>k!=='gewerbe'));
const ZIELE={familie:'Eine Familie gründen',reich:'Reich werden',meister:'Meister im Beruf werden',erfinder:'Etwas erfinden',beliebt:'Gute Freunde finden',fromm:'Den Göttern nahe sein',beruf:'Einen Beruf ergreifen',heirat:'Eine Person heiraten'};
const MENGE={familie:['Kinder',1,1,8],reich:['Taler',100,10,2000],beliebt:['Freunde',5,1,15],erfinder:['Erfindungen',1,1,5]}; // Einheit, Standard, min, max
// Eigene Ziele bestehen aus Teilzielen. Jeder Baustein ist etwas, das die Simulation messen kann.
const ORTE={platz:'Dorfplatz',wald:'Wald',teich:'Teich',schrein:'Schrein',feld:'Feld',schulhof:'Schulhof',amboss:'Amboss',garten:'Kräutergarten',wirtshaus:'Wirtshaus',rathaus:'Rathaus'};
const ortSpot=o=>ORT[o]?o:tuer(o);
const GUT={korn:['Korn','bauer',20,160],brot:['Brot','baecker',20,200],holz:['Holz','holz',20,160],werk:['Werkzeug','schmied',5,40],medizin:['Medizin','heiler',3,18]};
const TEIL={ // Name, Einheit, Standard, min, max, Mindestalter
 frei:['Eigener Schritt','Erfolge',3,1,8,6],
 zeit:['Zeit an einem Ort verbringen','Besuche',4,1,20,6],gebete:['Beten','Gebete',5,1,30,6],freund:['Sich mit einer Person befreunden',0,0,0,0,6],beliebt:['Gute Freunde finden','Freunde',3,1,15,6],
 koennen:['Etwas lernen','von 100 Können',40,10,95,14],erfinder:['Etwas erfinden','Erfindungen',1,1,5,14],vorrat:['Vorrat für das Dorf schaffen','im Lager',0,0,0,14],
 beruf:['Einen Beruf ergreifen',0,0,0,0,16],reich:['Taler sparen','Taler',60,10,2000,16],familie:['Eine Familie gründen','Kinder',1,1,8,18],heirat:['Eine Person heiraten',0,0,0,0,18]};
const RANG=[1,.6,.35];                    // Gewicht von Ziel 1, 2, 3 bei jeder Entscheidung
const zmenge=z=>z.m||(MENGE[z.k]||[0,(TEIL[z.k]||[0,0,1])[2]])[1];
const aktiv=n=>n.ziele.map(z=>z.k==='eigen'?z.teile[z.i]||{}:z);  // beim eigenen Ziel zaehlt das laufende Teilziel
const zg=(n,k)=>{const i=aktiv(n).findIndex(z=>z.k===k);return i<0?0:RANG[i]};
const zielVon=(n,k)=>aktiv(n).find(z=>z.k===k);
function zielText(w,n,z){const m=zmenge(z);return{familie:m>1?`Eine Familie mit ${m} Kindern gründen`:'Eine Familie gründen',reich:`${m} Taler besitzen`,meister:ZIELE.meister,erfinder:m>1?`${m} Dinge erfinden`:'Etwas erfinden',beliebt:m>1?`${m} gute Freunde haben`:'Einen guten Freund haben',fromm:ZIELE.fromm,beruf:`${(n.sex==='f'?JOBSF:JOBS)[z.j]} werden`,heirat:`${N(w,z.p)?N(w,z.p).name:'Jemanden'} heiraten`,eigen:`„${z.txt}“`,koennen:`${(n.sex==='f'?JOBSF:JOBS)[z.j]}: Können ${m} von 100`,zeit:`${m}-mal Zeit an diesem Ort verbringen: ${ORTE[z.o]}`,gebete:`${m}-mal beten`,frei:`${m}-mal Erfolg, Ort: ${(STELLE[z.o]||['Dorf'])[0]}`,freund:`Freundschaft mit ${N(w,z.p)?N(w,z.p).name:'jemandem'}`,vorrat:`${m} ${GUT[z.g]?GUT[z.g][0]:''} im Dorflager`}[z.k]||''}
function erreicht(w,n,z){const m=zmenge(z);switch(z.k){case'familie':return!!n.partner&&n.kinder.length>=m;case'reich':return n.taler>=m;case'meister':return!!n.job&&(n.skill[n.job]||0)>=.9;case'erfinder':return n.erf-(z.vor||0)>=m;case'beliebt':return freunde(n)>=m;case'fromm':return n.glaube>=.9;case'beruf':return n.job===z.j;case'heirat':return n.partner===z.p;
 case'eigen':return z.i>=z.teile.length;case'koennen':return(n.skill[z.j]||0)*100>=m;case'frei':case'zeit':case'gebete':return(z.n||0)>=m;case'freund':return(n.rel[z.p]||0)>.5;case'vorrat':return w.lager[z.g]>=m}return false}
const stand=(w,n,z)=>{const m=zmenge(z);return klemm({frei:(z.n||0)/m,zeit:(z.n||0)/m,gebete:(z.n||0)/m,freund:(n.rel[z.p]||0)/.5,koennen:(n.skill[z.j]||0)*100/m,vorrat:(w.lager[z.g]||0)/m,reich:n.taler/m,beliebt:freunde(n)/m,erfinder:(n.erf-(z.vor||0))/m,familie:n.kinder.length/m}[z.k]||0)};
function hindernis(w,n,z){if(z.k==='eigen'){const p=z.teile[z.i];return p?hindernis(w,n,p):''}if(erreicht(w,n,z))return'Bereits erfüllt.';if(z.k==='freund'&&!N(w,z.p))return'Diese Person lebt nicht mehr.';const a=alter(w,n);
 if(z.k==='heirat'){const m=N(w,z.p);if(!m)return'Diese Person lebt nicht mehr.';if(n.partner)return'Ist selbst schon verheiratet.';if(m.partner)return`${m.name} ist vergeben.`;if(!passt(w,n,m,1))return`${m.name} kommt nicht infrage.`}
 
 if(z.k==='erfinder'&&!n.job)return'Erfinden geht nur mit einem Beruf.';
 if(z.k==='beruf'&&z.j==='meister'&&w.npc.some(m=>m.job==='meister'))return'Das Amt ist besetzt.';
 if(z.k==='familie'&&n.kinder.length<zmenge(z)){const f=n.sex==='f'?n:n.partner&&N(w,n.partner);if(f&&f.sex==='f'&&alter(w,f)>43)return'Für weitere Kinder ist es zu spät.'}
 if(z.k==='meister'&&!n.job)return'Hat keinen Beruf.';return''}
const TECH=[
 {k:'felder',n:'Dreifelderwirtschaft',job:'bauer',d:2.9,t:'Mehr Getreide je Arbeitsstunde'},
 {k:'gatter',n:'Sägegatter',job:'holz',d:3.1,holz:20,t:'Mehr Holz je Arbeitsstunde'},
 {k:'balg',n:'Blasebalg',job:'schmied',d:3.1,holz:10,t:'Mehr Werkzeug je Arbeitsstunde'},
 {k:'speicher',n:'Kornspeicher',job:'bauer',d:3.6,holz:40,t:'Vorräte verderben kaum noch'},
 {k:'ofen',n:'Kachelofen',job:'bau',d:4.2,holz:15,t:'Häuser brauchen halb so viel Brennholz'},
 {k:'seife',n:'Seife',job:'heiler',d:4.7,t:'Krankheiten stecken seltener an'},
 {k:'muehle',n:'Windmühle',job:'baecker',d:5.2,holz:50,werk:3,t:'Mehr Brot je Arbeitsstunde und Korn'},
 {k:'tinktur',n:'Kräutertinktur',job:'heiler',d:5.2,vor:'seife',t:'Kranke werden schneller gesund'},
 {k:'pflug',n:'Eisenpflug',job:'bauer',d:6.3,vor:'balg',holz:15,werk:5,t:'Deutlich mehr Getreide'},
 {k:'schrift',n:'Schrift',job:'lehrer',d:8.1,t:'Wissen wird archiviert und geht nicht mehr verloren'}];
const TI={};TECH.forEach((t,i)=>TI[t.k]=i);
const NM=['Alwin','Bertram','Conrad','Dietmar','Eckart','Falk','Gero','Hanno','Ingo','Jost','Kaspar','Lorenz','Merten','Norwin','Ottmar','Poldi','Ruppert','Sixtus','Tilo','Ulf','Veit','Wendel','Arno','Bodo','Emmerich','Frieder','Gunther','Henner','Kuno','Ludolf'];
const NF=['Adela','Berta','Clara','Dorte','Edda','Frida','Gerda','Hedwig','Ida','Jutta','Käthe','Lina','Mathilde','Nele','Ottilie','Pia','Rosa','Senta','Thea','Uta','Vera','Wilma','Anneke','Bruna','Elsbeth','Gisela','Hilda','Irma','Kunigund','Liesel'];

const jobOrt=(w,n,j)=>({bauer:'feld',holz:'wald',schmied:'amboss',heiler:'garten',...Object.fromEntries((w.berufe||[]).map(b=>[b.id,stelleOrt(w,n,b.o)])),tueftler:alle('bibliothek').length&&n.id%2?tuer('bibliothek'):'schulhof',stein:'bruch',berg:'berg',hirte:'weide',priester:'schrein',kutscher:'platz',fahrer:'platz',schiffer:w.offen.kueste?'hafen':'teich',lok:w.vk.gl>=1&&w.offen[SPOTS[ORT.bahnsteig[0]].geb]?'bahnsteig':'platz',pilot:w.vk.ff>=1&&w.offen.hochland?'flugplatz':'platz'})[j]||
 (j==='bau'?(baustelle()?'t'+baustelle().i:'platz'):j==='waechter'?(n.id+(w.t/TPD|0)&1?tuer('wache'):'platz'):tuer({baecker:'baeckerei',wirt:'wirtshaus',lehrer:'schule',meister:'rathaus',weber:'weberei',haendler:'markt',kuenstler:'theater',richter:'gericht',gewerbe:'laterne'}[j],n));

/* ---------- Hilfen ---------- */
const klemm=(v,a=0,b=1)=>v<a?a:v>b?b:v;
let fx=()=>{};
function R(w){let t=w.rng=(w.rng+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const wahl=(w,a)=>a[R(w)*a.length|0];
const gauss=w=>(R(w)+R(w)+R(w)+R(w)-2)*1.0;
const alter=(w,n)=>(w.t-n.born)/TPY;
const stunde=w=>(w.t%TPD)/TPH, saison=w=>(w.t/TPD|0)%4, jahr=w=>(w.t/TPY|0)+1;
const kann=(n,k)=>(n.know>>TI[k])&1;
const beruf=(n,w)=>!n.job||!JOBS[n.job]?(alter(w,n)<16?(alter(w,n)<6?'Kleinkind':'Schulkind'):alter(w,n)>=66?'im Ruhestand':'ohne Beruf'):(n.sex==='f'?JOBSF:JOBS)[n.job];
const N=(w,id)=>w.idx[id];
function reindex(w){Object.defineProperty(w,'idx',{value:Object.fromEntries(w.npc.map(n=>[n.id,n])),configurable:true,writable:true,enumerable:false});return w}
function chronik(w,txt,wicht=1,wen){const c={t:w.t,txt,w:wicht};if(wen&&wen.some(n=>n&&n.fav))c.fav=1;w.chron.push(c);if(w.chron.length>260){const i=w.chron.findIndex(c=>c.w<2);w.chron.splice(i<0?0:i,1)}}
function merke(w,n,txt,g){n.mem.push({t:w.t,txt,g});if(n.mem.length>8){let m=0;n.mem.forEach((e,i)=>{if(Math.abs(e.g)<Math.abs(n.mem[m].g))m=i});n.mem.splice(m,1)}}
function stimmung(w,n){let s=0;for(const k of NEEDS)s+=n.need[k];s/=5;for(const m of n.mem)s+=m.g*Math.max(0,1-(w.t-m.t)/(TPY*3))*.25;return klemm(s-(n.krank?.2:0)-(1-n.hp)*.2)}
const verwandt=(a,b)=>a.eltern.includes(b.id)||b.eltern.includes(a.id)||a.eltern.some(e=>e&&b.eltern.includes(e));
const freunde=n=>Object.values(n.rel).filter(v=>v>.5).length;
const anteil=(l,k)=>{if(!l.length)return 0;let c=0;for(const n of l)c+=kann(n,k);return c/l.length};

/* ---------- Bewohner ---------- */
function neu(w,o){
 const sex=o.sex||(R(w)<.5?'m':'f'),g=o.gene||Object.fromEntries(GENE.map(k=>[k,klemm((MAKEL.includes(k)?.36:.5)+gauss(w)*.32,.05,.95)]));
 const benutzt=new Set(w.npc.map(n=>n.name));let pool=(sex==='m'?NM:NF),f=pool.filter(x=>!benutzt.has(x)),name;
 if(f.length)name=wahl(w,f);else{const b=wahl(w,pool);const z=i=>['','I','II','III','IV','V','VI','VII','VIII','IX','X'][i]||i;let i=2;while(i<4&&benutzt.has(b+' '+z(i)))i++;if(i>3){const B=['Acker','Ahorn','Amsel','Birken','Brunner','Buchner','Dachs','Eichel','Falk','Fink','Förster','Fuchs','Gerber','Habicht','Hagen','Haller','Hasel','Heid','Hofer','Holler','Imker','Kessel','Kienast','Köhler','Krüger','Lerch','Linde','Löwe','Marder','Moser','Mühl','Nagel','Otter','Quell','Rabe','Reiher','Riedel','Rot','Sattler','Schäfer','Seiler','Specht','Stark','Steiner','Stolz','Tanner','Uhl','Vogel','Wagner','Weiher','Wolf','Zeidler'];const s=R(w)*B.length|0;let j=0;while(j<B.length&&benutzt.has(b+' '+B[(s+j)%B.length]))j++;if(j<B.length)name=b+' '+B[(s+j)%B.length];else{while(benutzt.has(b+' '+z(i)))i++;name=b+' '+z(i)}}else name=b+' '+z(i)}
 const n={id:++w.lfd,name,sex,ori:R(w)<.06?1:0,born:w.t-Math.round((o.alter||0)*TPY),gene:g,look:o.look||{hair:1+(R(w)*3|0),skin:R(w)<.7?0:1,shirt:1+(R(w)*2|0)},
  need:{satt:.7,wach:.8,kontakt:.6,freude:.6,sinn:.6},hp:1,krank:0,schwer:1,immun:0,job:null,skill:{},know:0,taler:o.taler||0,home:o.home??0,partner:null,kinder:[],eltern:o.eltern||[],elternN:o.elternN||'',gen:o.gen||1,
  rel:{},mem:[],ziele:[],erf:0,idee:null,insp:0,segen:0,glaube:klemm(.25+g.fromm*.5),act:null,opt:[],x:0,y:0,px:0,py:0,dir:0,innen:true,geburt:-999};
 const s=SPOTS[n.home>=0?n.home:0];n.x=n.px=s.x;n.y=n.py=s.y;
 farbLook(n.id,n.look,...(n.eltern||[]).map(i=>w.idx[i]));w.npc.push(n);w.idx[n.id]=n;return n}
// Farben fuer das bunte Bild. Haut und Haar kommen von den Eltern, Kleidung sucht sich jeder selbst aus.
function farbLook(id,look,a,b){const h=k=>{const v=Math.sin(id*127.1+k*311.7)*43758.5;return v-Math.floor(v)},gut=(v,n)=>Number.isInteger(v)&&v>=0&&v<n,A=a&&a.look,B=b&&b.look;
 if(!gut(look.sc,5))look.sc=A&&B?klemm(Math.round((A.sc+B.sc)/2+(A.sc===B.sc?(h(1)<.08?h(2)<.5?-1:1:0):h(1)-.5)),0,4):look.skin?2+(h(1)*3|0):h(1)*2|0;
 if(!gut(look.hc,6))look.hc=A&&B&&h(3)>.06?(h(4)<.5?A:B).hc:look.hair===1?(h(3)<.7?3:5):look.hair===2?[1,2,4][h(3)*3|0]:h(3)<.6?0:1;
 if(!gut(look.kc,10))look.kc=h(5)*10|0;return look}
function erbe(w,a,b){const g={};for(const k of GENE){g[k]=klemm((R(w)<.5?a:b).gene[k]*.65+(a.gene[k]+b.gene[k])/2*.35+gauss(w)*.13+(R(w)<.04?gauss(w)*.4:0),.02,.98)}
 const p=k=>R(w)<.05?(k==='skin'?R(w)*2|0:1+(R(w)*(k==='hair'?3:2)|0)):(R(w)<.5?a:b).look[k];return{gene:g,look:{hair:p('hair'),skin:p('skin'),shirt:p('shirt')}}}
function neuesZiel(w,n){if(n.ziele.length)return;const g=n.gene,k={familie:alter(w,n)<18||n.partner&&n.kinder.length?0:.75,reich:n.taler>=100?0:g.fleiss*.9,meister:n.job&&(n.skill[n.job]||0)<.9?.3+g.fleiss*.5:0,erfinder:g.neugier*g.klug*1.9,beliebt:freunde(n)>=5?0:g.gesellig*.9,fromm:n.glaube>.9?0:g.fromm*.8};
 let b=null,s=0;for(const z in k){const v=k[z]*(.6+R(w)*.8);if(v>s){s=v;b=z}}if(b)n.ziele.push(ziel(w,n,b))}
const ziel=(w,n,k,x)=>({k,seit:w.t,vor:n.erf,...x});
function zielPruefen(w,n){for(const z of[...n.ziele]){
 if(z.k==='eigen'&&z.i<z.teile.length){const p=z.teile[z.i];
  if((p.k==='heirat'||p.k==='freund')&&!N(w,p.p)){n.ziele.splice(n.ziele.indexOf(z),1);merke(w,n,`Musste aufgeben: ${z.txt}`,-.6);chronik(w,`${n.name} gibt auf: „${z.txt}“.`,2);dingWeg(w,z.ding);continue}
  if(erreicht(w,n,p)){p.ok=w.t;z.i++;const q=z.teile[z.i];if(q){q.vor=n.erf;q.n=0}n.need.sinn=klemm(n.need.sinn+.3);merke(w,n,'Geschafft: '+(p.txt||zielText(w,n,p)),.4);fx(n,'stern');gewinne(w,n,p);if(q){z.neu='geschafft';z.letzt=`${p.txt||zielText(w,n,p)}: geschafft nach ${p.v||p.n||1} Versuchen`}
   if(q)chronik(w,`${n.name} kommt voran: ${p.txt||zielText(w,n,p)} (${z.i} von ${z.teile.length})${p.gew?`. Gewonnen: ${p.gew}`:''}.`,2,[n]);folge_(w,n,z)}
  if(z.i<z.teile.length)continue}
 if(erreicht(w,n,z)){n.need.sinn=1;n.need.freude=klemm(n.need.freude+.4);const t=zielText(w,n,z);n.ziele.splice(n.ziele.indexOf(z),1);merke(w,n,'Lebensziel erreicht: '+t,.8);const mehr=z.k==='eigen'?vollende(w,n,z):'';chronik(w,`${n.name} hat ein Lebensziel erreicht: ${t}${mehr}.`,mehr?3:1,[n]);w.stat.ziele++;fx(n,'stern')}
 else if(z.k==='heirat'&&!N(w,z.p)){n.ziele.splice(n.ziele.indexOf(z),1);merke(w,n,'Die große Liebe ist gestorben',-.7)}
 else if(!z.gott&&w.t-z.seit>TPY*15)n.ziele.splice(n.ziele.indexOf(z),1)}
 if(alter(w,n)>=16)neuesZiel(w,n)}
function einziehen(w,n,haus){n.home=haus}
function leerstesHaus(w){const c=Object.fromEntries(HAUS.map(h=>[h,0]));for(const n of w.npc)c[n.home]++;const v=h=>c[h]/(GEB[h].art==='haus'?PLATZGELD[GEB[h].st]:6);return HAUS.reduce((a,b)=>v(b)<v(a)?b:a)}

// Alles, was seit der dritten Fassung dazugekommen ist
const neueFelder=()=>({offen:{kern:1},wald:.9,vieh:{schaf:0,kuh:0},erzRest:3000,erf:[],ideen:[],erfNamen:[],genI:0,genN:0,bon:{},lad:{},taten:[],recht:{st:0},gesetze:[],satz:0,unmut:0,gewerbe:false,wunsch:'',baugeld:0,berufe:[],gedenk:[],markt:neuerMarkt(),orte:neueOrte(),vk:neuVk()});
const LAGERNEU={stein:0,erz:0,fleisch:0,milch:0,wolle:0,tuch:0,kaese:0,moebel:0,schmuck:0,salz:0,gewuerz:0};
function neueWelt(seed){
 const w={v:4,seed,rng:seed|0,t:TPH*7,lfd:0.0,npc:[],chron:[],lager:{korn:260,brot:160,holz:180,werk:24,medizin:12,...LAGERNEU},kasse:400,mana:40,archiv:0,regen:0,flut:0,tech:TECH.map(()=>({erst:0,wer:'',lebt:0,verloren:0})),hist:[],stat:{geb:0,tot:0,ziele:0,alt:[]},fokus:'',ziel:{},frei:false,dinge:[],...neueFelder(),geb:kernGeb()};
 reindex(w);nutzeKarte(w);let h=0;
 for(let i=0;i<11;i++){const home=HAUS[h++%12],al=22+R(w)*24,a=neu(w,{sex:'m',alter:al+R(w)*4,home,taler:25}),b=neu(w,{sex:'f',alter:al,home,taler:25});a.ori=b.ori=0;a.partner=b.id;b.partner=a.id;a.rel[b.id]=b.rel[a.id]=.8;
  const k=i<8?2:1;for(let j=0;j<k&&w.npc.length<46;j++){const c=neu(w,{...erbe(w,a,b),alter:Math.max(1,Math.min(15,al-20-j*3)*R(w)+1),home,eltern:[a.id,b.id],elternN:a.name+' und '+b.name,gen:2});a.kinder.push(c.id);b.kinder.push(c.id);for(const e of[a,b])c.rel[e.id]=e.rel[c.id]=.7}}
 while(w.npc.length<50)neu(w,{alter:w.npc.length%2?58+R(w)*10:17+R(w)*8,home:HAUS[11-(w.npc.length%4)],taler:30});
 for(const n of w.npc)for(let i=0;i<4;i++){const o=wahl(w,w.npc);if(o!==n&&!(o.id in n.rel))n.rel[o.id]=o.rel[n.id]=.15+R(w)*.3}
 w.lager.tuch=12;w.lager.moebel=4;for(let i=0;i<60;i++)berufe(w);
 for(const n of w.npc){if(n.job)n.skill[n.job]=klemm(.2+R(w)*.3+alter(w,n)/150);if(alter(w,n)>=16)neuesZiel(w,n)}
 messen(w);chronik(w,'Fünfzig Menschen gründen ein Dorf im Tal.',3);return w}

/* ---------- Arbeitsmarkt: das Rathaus meldet Bedarf, Leute wechseln ---------- */
function bedarf(w){const p=w.npc.length,L=w.lager,bt=(L.brot+L.korn*.9)/(p*2),b=leute(w,'bauer'),bk=leute(w,'baecker');
 const kinder=w.npc.filter(n=>{const a=alter(w,n);return a>=6&&a<16}).length,krank=w.npc.filter(n=>n.krank).length;
 const eBauer=(1+.35*anteil(b,'felder')+.5*anteil(b,'pflug'))*(1+bonus(w,'ernte')),eBk=(1+.6*anteil(bk,'muehle'))*(1+bonus(w,'brot')),da=a=>alle(a).length,fl=GL.filter(g=>!g.fertig||g.um).length,vi=w.vieh.schaf+w.vieh.kuh;
 const land=FELDZAHL(w);return{bauer:Math.min(Math.ceil(land/3.2),Math.ceil(p*.3/eBauer*klemm(1.75-bt/6,.6,1.7)*(b.length*4.2>land?1.15:1))),baecker:Math.max(2,Math.ceil(p*.1/eBk*klemm(2-L.brot/(p*2.2),.7,1.8))),holz:Math.max(1,Math.ceil(p*.075*klemm(2-L.holz/(p*2.6),.4,2)*klemm(w.wald*2.8,.25,1))),
  schmied:Math.max(1,Math.ceil(p*.035*klemm(2-L.werk/(p*.4),.4,2))),wirt:Math.max(p>25?2:1,Math.ceil(p/60)),lehrer:kinder?Math.ceil(kinder/9):0,heiler:Math.max(krank>5||L.medizin<5?3:p>25?2:1,Math.ceil(p/65+krank/20)),meister:1,tueftler:0,bau:fl?Math.ceil(p/24)+fl:0,stein:da('steinhuette')&&L.stein<130*groesse(w)?Math.ceil(p/32):0,berg:da('mine')&&w.erzRest>0&&L.erz<80*groesse(w)?Math.ceil(p/38):0,hirte:da('stall')?Math.ceil(vi/13):0,weber:da('weberei')&&L.wolle>4&&L.tuch<p*.8?Math.ceil(p/40):0,
  haendler:da('markt')?Math.ceil(p/50):0,priester:da('tempel')?Math.max(stufe('tempel'),Math.ceil(p/110)):0,kuenstler:da('theater')?Math.max(1+stufe('theater'),Math.ceil(p/70)):0,waechter:da('wache')?Math.ceil(p/45):0,richter:da('gericht')?Math.ceil(p/300):0,...fahrerBedarf(w),...Object.fromEntries(w.berufe.map(b=>[b.id,1+(p>80&&(EMENGE[b.e]===undefined||L[b.e]<p*.4)?1:0)])),gewerbe:da('laterne')&&w.npc.some(n=>willGewerbe(w,n)||n.job==='gewerbe')?Math.ceil(p/60):0}}
const maxTueftler=w=>Math.max(3,Math.ceil(w.npc.length/70));
function berufe(w){const soll=bedarf(w);w.ziel=soll;const ist={};for(const j in JOBS)ist[j]=0;
 const erw=w.npc.filter(n=>{const a=alter(w,n);if(a>=66&&n.job&&n.job!=='meister'&&!n.fest)n.job=null;return a>=16&&a<66&&!n.fest});for(const n of w.npc)if(n.job)ist[n.job]++;
 const luecke=()=>Object.keys(soll).map(j=>[j,(soll[j]-ist[j])/Math.max(1,soll[j])*(j==='bauer'||j==='baecker'?1.6:1)]).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1])[0];
 if(!ist.meister){const abg=n=>n.abgesetzt&&w.t-n.abgesetzt<TPY*10;const will=n=>(zielVon(n,'beruf')||{}).j==='meister',beliebt=n=>Object.values(n.rel).reduce((s,v)=>s+v,0)+(will(n)?5:0),k=erw.filter(n=>(alter(w,n)>28||will(n))&&!abg(n));if(k.length){const b=k.reduce((a,c)=>beliebt(c)>beliebt(a)?c:a);if(b.job)ist[b.job]--;b.job='meister';ist.meister++;merke(w,b,'Wurde ins Bürgermeisteramt gewählt',.6);if(w.hist.length)chronik(w,`${b.name} wird ins Bürgermeisteramt gewählt.`,2)}}
 const eig={...Object.fromEntries(w.berufe.map(b=>[b.id,b.g])),bauer:'robust',baecker:'fleiss',holz:'robust',schmied:'fleiss',wirt:'gesellig',lehrer:'klug',heiler:'klug',meister:'gesellig',tueftler:'neugier',bau:'robust',stein:'robust',berg:'robust',hirte:'gesellig',weber:'fleiss',haendler:'gesellig',priester:'fromm',kuenstler:'gesellig',waechter:'robust',richter:'klug',kutscher:'gesellig',schiffer:'robust',lok:'fleiss',fahrer:'fleiss',pilot:'klug',gewerbe:'gesellig'},darf=j=>j==='gewerbe'?n=>willGewerbe(w,n):j==='richter'?n=>alter(w,n)>=28:()=>true;
 const rest=()=>ist.tueftler<maxTueftler(w)?'tueftler':Object.keys(soll).filter(j=>soll[j]>0&&!['meister','richter','gewerbe'].includes(j)).sort((a,b)=>ist[a]/soll[a]-ist[b]/soll[b])[0];
 if(ist.tueftler>maxTueftler(w)){const n=erw.filter(n=>n.job==='tueftler').sort((a,b)=>a.gene.neugier*a.gene.klug-b.gene.neugier*b.gene.klug)[0],l=luecke();if(n){ist.tueftler--;const j=l&&darf(l[0])(n)?l[0]:rest();n.job=j;ist[j]++;n.skill[j]??=.1}}
 for(let i=0;i<3+(w.npc.length/80|0);i++){const l=luecke();let j=l?l[0]:rest();
  let k=erw.filter(n=>!n.job);if(k.length&&!k.some(darf(j)))j=rest();
  if(!k.length&&l&&l[1]>.12){k=erw.filter(n=>n.job==='tueftler');if(!k.length){const u=Object.keys(soll).filter(x=>x!=='meister'&&ist[x]>soll[x]).sort((a,b)=>ist[b]-soll[b]-ist[a]+soll[a])[0];if(u)k=erw.filter(n=>n.job===u)}}
  k=k.filter(darf(j));
  if(!k.length)break;const b=k.reduce((a,c)=>((c.skill[j]||0)+c.gene[eig[j]])>((a.skill[j]||0)+a.gene[eig[j]])?c:a);
  if(b.job)ist[b.job]--;b.job=j;ist[j]++;b.skill[j]??=.1;if(w.npc.length<160)break}
 w.fokus=(luecke()||[''])[0]}

/* ---------- Druck: wie dringend braucht das Dorf eine Erfindung? ---------- */
function druck(w,t){const L=w.lager,p=w.npc.length,kr=w.npc.filter(n=>n.krank).length/p,hung=klemm(1.6-(L.brot+L.korn)/(p*8),0,1);
 return.4+({felder:hung,pflug:hung,muehle:klemm(1.5-L.brot/(p*2)),speicher:klemm(L.korn/350),gatter:klemm(1.4-L.holz/150),ofen:klemm(1.4-L.holz/170),balg:klemm(1.4-L.werk/25),seife:klemm(kr*6+.2),tinktur:klemm(kr*6+.1),schrift:klemm(w.tech.filter(x=>x.erst).length/7)}[t.k]||0)}
function ideeFinden(w,n){n.idee=null;if(!n.job)return;let b=null,s=0;TECH.forEach((t,i)=>{if(!techFrei(w,n,i))return;const v=(druck(w,t)+(w.tech[i].fo||0))*1.3/Math.sqrt(t.d)*(.5+R(w));if(v>s){s=v;b={i}}});
 if(w.genN<genMax(w))for(const e of w.ideen)if(e.j===n.job){const v=(.55+.5*ERFDRUCK(w,e)+e.fo)/Math.sqrt(e.d)*(.5+R(w));if(v>s){s=v;b={e:e.id}}}n.idee=b}
const TEMPO=1.15;
const ERFDRUCK=(w,e)=>{const L=w.lager,p=w.npc.length;let s=0;for(const k in e.w)s+={ernte:klemm(1.5-L.korn/(p*3)),brot:klemm(1.5-L.brot/(p*2)),holz:klemm(1.4-L.holz/150),stein:klemm(1.2-L.stein/80),werk:klemm(1.3-L.werk/25),gesund:w.npc.filter(n=>n.krank).length/p*6,sicher:klemm(w.taten.length/10)}[k]??.4;return klemm(s)}
const ideePasst=(w,n)=>!!n.idee&&(n.idee.e?(ideeVon(w,n)||{}).j===n.job&&!!n.job:techFrei(w,n,n.idee.i));
function tuefteln(w,n,h){if(!ideePasst(w,n))ideeFinden(w,n);if(!n.idee)return;
 const E=n.idee.e?ideeVon(w,n):null,t=E?{d:E.d,...E.kost}:TECH[n.idee.i],o=ideeStand(w,n),g=n.gene;let v=TEMPO*(alle('bibliothek').length?1.3:1)*(1+bonus(w,'lernen')*.5)*h/3*(.015+.17*g.klug*g.neugier*(.6+(n.skill[n.job]||0)))*(E?.7+.5*ERFDRUCK(w,E):druck(w,t))/t.d;if(n.insp>w.t)v*=4;
 o.fo=(o.fo||0)+v;if(o.fo<1)return;
 const fe_=['holz','werk','stein'].find(k=>(t[k]||0)>w.lager[k]);if(fe_){o.fo=.99;o.fehlt=LN[fe_];return}w.lager.stein-=t.stein||0;
 w.lager.holz-=t.holz||0;w.lager.werk-=t.werk||0;if(E){n.idee=null;return erfinde(w,n,E)}const T=o,wieder=T.erst>0;T.fo=0;delete T.fehlt;
 if(!wieder){T.erst=w.t;T.wer=n.name}T.lebt=1;n.know|=1<<n.idee.i;n.erf++;n.idee=null;n.need.sinn=1;merke(w,n,'Erfand: '+t.n,1);fx(n,'idee');
 chronik(w,wieder?`${n.name} entdeckt verlorenes Wissen wieder: ${t.n}.`:`Erfindung! ${n.name} entwickelt: ${t.n}. ${t.t}.`,3)}
function lehre(w,a,b,p){if(a.kn&&a.kn.length){const i=a.kn[R(w)*a.kn.length|0];if(!(b.kn??=[]).includes(i)&&R(w)<p*4*(.5+b.gene.klug)*(1+bonus(w,'lernen')))b.kn.push(i)}const d=a.know&~b.know;if(!d)return;for(let i=0;i<TECH.length;i++)if(d>>i&1&&R(w)<p*(.5+b.gene.klug)){b.know|=1<<i;fx(b,'note');return}}

/* ---------- Begegnung zweier Bewohner ---------- */
function begegnung(w,a,b,werben){
 let u=0;for(const k of GUTE)u+=Math.abs(a.gene[k]-b.gene[k]);const pass=1-u/6*1.6,laune=(stimmung(w,a)+stimmung(w,b))/2,alt=a.rel[b.id]||0;
 let d=.03+(pass-.55)*.12+(laune-.5)*.08+gauss(w)*.05;const streit=R(w)<.05*(1.4-laune)*(alt<.2?1.5:.5)*(.7+(a.gene.jaehzorn+b.gene.jaehzorn)*.6+last_(w,'neid'));
 if(streit){d=-.22;merke(w,a,'Streit mit '+b.name,-.3);merke(w,b,'Streit mit '+a.name,-.3);fx(a,'wut');for(const n of[a,b])n.need.freude=klemm(n.need.freude-.15);
  const j=a.gene.jaehzorn>b.gene.jaehzorn?a:b,o=j===a?b:a;if(j.gene.jaehzorn>.58&&alter(w,j)>=16&&alter(w,o)>=16&&!(j.letzte&&w.t-j.letzte<TPY)&&R(w)<.45*(1-furcht(w)*.7)){j.letzte=w.t;j.hp=klemm(j.hp-.08,.05);o.hp=klemm(o.hp-.14,.05);tat(w,'pruegelei',j,o)}}
 else{for(const n of[a,b]){n.need.kontakt=klemm(n.need.kontakt+.42*(1+bonus(w,'kontakt')*.4));n.need.freude=klemm(n.need.freude+.1)}lehre(w,a,b,.14);lehre(w,b,a,.14);
  const g=(a.glaube+b.glaube)/2;a.glaube+=(g-a.glaube)*.06;b.glaube+=(g-b.glaube)*.06;fx(a,werben?'herz':'rede')}
 if(werben&&!streit)d+=zielVon(a,'heirat')?.12:.08;
 const v=klemm(alt+d,-1,1);a.rel[b.id]=b.rel[a.id]=+v.toFixed(3);
 const nur=(n,m)=>{const z=zielVon(n,'heirat');return!z||z.p===m.id};if(!streit&&v>.5&&passt(w,a,b)&&nur(a,b)&&nur(b,a)){a.partner=b.id;b.partner=a.id;const h=leerstesHaus(w);for(const n of[a,b]){merke(w,n,'Heirat mit '+(n===a?b:a).name,.9);for(const k of n.kinder){const c=N(w,k);if(c&&alter(w,c)<16)c.home=h}einziehen(w,n,h)}fx(a,'herz');fx(b,'herz');chronik(w,`${a.name} und ${b.name} heiraten.`,1,[a,b])}
 if(a.krank&&!b.krank)anstecken(w,b,.12,a.schwer);else if(b.krank&&!a.krank)anstecken(w,a,.12,b.schwer)}
function passt(w,a,b,weit){const x=alter(w,a),y=alter(w,b);return!a.partner&&!b.partner&&x>=18&&y>=18&&Math.abs(x-y)<(weit||(zielVon(a,'heirat')||{}).p===b.id||(zielVon(b,'heirat')||{}).p===a.id?30:14)&&!verwandt(a,b)&&(a.ori?a.sex===b.sex:a.sex!==b.sex)&&(b.ori?a.sex===b.sex:a.sex!==b.sex)}
function anstecken(w,n,p,schwer=1){if(n.krank||n.immun>w.t)return;const e=w.npc,s=(1-.6*anteil(e,'seife'))*(wirkt(w,'schutz')?.6:1)*(alle('bad').length?.75:1)*(1-bonus(w,'gesund')*.7)*(1+last_(w,'krank'));if(R(w)<p*(1.35-n.gene.robust)*s*(n.segen>w.t?.2:1)){n.krank=3+R(w)*2;n.schwer=schwer;fx(n,'krank')}}

const lernziel=n=>{const b=zielVon(n,'beruf'),k=zielVon(n,'koennen');return b&&b.j!==n.job?b:k&&k.j!==n.job?k:null};

/* ---------- Folgen eigener Ziele, sichtbar in der Welt ---------- */
const FORM={wesen:{drache:'Drache',vogel:'Vogel',vierbeiner:'Vierbeiner',schlange:'Schlange',geist:'Geist',riese:'Riese',fisch:'Fisch'},bau:{turm:'Turm',statue:'Statue',baum:'Baum',garten:'Garten',schiff:'Schiff',tor:'Tor',haus:'Haus'}};
const ZUG={fluegel:'Flügel',feuer:'Feuer',hoerner:'Hörner',krone:'Krone',streifen:'Streifen',leuchten:'Leuchten'};
const WIRK={freude:'Hebt die Stimmung im Dorf',glaube:'Stärkt den Glauben',ernte:'Lässt das Korn besser wachsen',schutz:'Schützt vor Krankheiten',angst:'Verbreitet Angst'};
const wirkt=(w,k)=>w.dinge.some(d=>d.fertig&&d.wirk===k);
const fliegt=d=>d.form==='vogel'||d.form==='geist'||d.zug.includes('fluegel');
function platzFuer(w,b,h){const l=[];for(let y=OY-4;y<OY+44-h;y++)for(let x=OX-6;x<OX+52-b;x++){let ok=true;for(let j=0;ok&&j<h;j++)for(let i=0;i<b;i++)if(boden[I(x+i,y+j)]!=='g'){ok=false;break}
  if(ok&&!SPOTS.some(s=>s.x>=x&&s.x<x+b&&s.y>=y&&s.y<y+h)&&!w.dinge.some(d=>Math.abs(d.hx-x)<4&&Math.abs(d.hy-y)<4))l.push([x,y])}return l.length?wahl(w,l):h>2?platzFuer(w,b,2):b>1?platzFuer(w,1,h):[OX+13,OY+11]}
function dingWeg(w,id,txt){const i=w.dinge.findIndex(d=>d.id===id);if(i>=0){if(txt)chronik(w,txt(w.dinge[i]),2);w.dinge.splice(i,1)}}
function folge_(w,n,z){const e=z.erg;if(!e)return;let d=w.dinge.find(d=>d.id===z.ding);
 if(!d){const gr=e.gr||2,[x,y]=e.form==='fisch'?[TEICH[0]+1,TEICH[1]+1]:platzFuer(w,gr>2?3:gr>1?2:1,gr>1?3:2);let sp=0,bd=1e9;SPOTS.forEach((s,i)=>{const q=Math.abs(s.x-x)+Math.abs(s.y-y);if(s.g<0&&q<bd){bd=q;sp=i}});
  d={id:++w.lfd,...e,zug:[...e.zug],von:n.name,vonId:n.id,txt:z.txt,t:w.t,hx:x,hy:y,x,y,px:x,py:y,spot:sp,stufe:0,fertig:0};z.ding=d.id;w.dinge.push(d);
  chronik(w,e.art==='bau'?`Eine Baustelle entsteht: ${n.name} hat Großes vor.`:'Seltsame Spuren sind im Dorf aufgetaucht.',3);
  if(w.dinge.length>10){const a=w.dinge.find(x=>x.fertig&&x!==d);if(a)dingWeg(w,a.id,a=>a.art==='bau'?`${a.name} ist verfallen.`:`${a.name} zieht weiter.`)}}
 d.stufe=z.i/z.teile.length;if(z.i>=z.teile.length){d.fertig=w.t;d.stufe=1;chronik(w,d.art==='bau'?`${d.name} ist vollendet! Erbaut von ${n.name}.`:`${d.name} lebt nun im Dorf! ${n.name} hat es möglich gemacht.`,3);n.sah=[...(n.sah||[]),d.id]}}
function dingTick(w){for(const d of w.dinge){d.px=d.x;d.py=d.y;if(!d.fertig||d.art!=='wesen'||R(w)<.35)continue;
  if(!d.ziel||d.x===d.ziel[0]&&d.y===d.ziel[1]||R(w)<.03){const r=fliegt(d)?12:7;d.ziel=[klemm(d.hx+Math.round((R(w)-.5)*2*r),2,W-4),klemm(d.hy+Math.round((R(w)-.5)*2*r),3,H-4)];if(d.form==='fisch')d.ziel=[TEICH[0]+(R(w)*TEICH[2]|0),TEICH[1]+(R(w)*TEICH[3]|0)]}
  const dx=Math.sign(d.ziel[0]-d.x),dy=Math.sign(d.ziel[1]-d.y),x=dx&&(R(w)<.5||!dy)?d.x+dx:d.x,y=x===d.x?d.y+dy:d.y;
  if(d.form==='fisch'?boden[I(x,y)]==='~':fliegt(d)||frei(x,y)){if(x!==d.x)d.dir=x<d.x?-1:1;d.x=x;d.y=y}else d.ziel=null}}

/* ---------- ENTSCHEIDUNG: Utility-KI ---------- */
const _offen=new Map();
function freierSpot(w,o,n){const L=ORT[o];if(L.length===1)return L[0];const k=o+Object.keys(w.offen).length;let l=_offen.get(k);if(!l||l.w!==w.offen){l=L.filter(s=>w.offen[SPOTS[s].geb]);l.w=w.offen;_offen.set(k,l)}
 // Nahe und freie Plaetze zuerst, mit etwas Zufall
 const z=belegt(w);let b=l[0],bd=1e9;for(let i=0;i<9;i++){const s=l[R(w)*l.length|0],d=(n?Math.abs(SPOTS[s].x-n.x)+Math.abs(SPOTS[s].y-n.y):0)+z[s]*25;if(d<bd){bd=d;b=s}}return b}
function entscheide(w,n){
 if(n.haft>w.t){n.opt=[];n.act={k:'haft',s:+tuer(alle('wache').length?'wache':'rathaus').slice(1),why:'Sitzt eine Strafe ab',x:0,da:0,rest:TPH*6};return}
 const q=n.need,g=n.gene,h=stunde(w),a=alter(w,n),z=k=>zg(n,k),L=w.lager,o=[],nacht=h>=21||h<5.5,abend=h>=17&&h<21,kind=a<16,klein=a<6;
 const baeck=+tuer('baeckerei',n).slice(1);const add=(k,v,why,ort,x)=>{if(v>.02)o.push({k,v:v+R(w)*.08,why,ort,x})};
 add('essen',(1-q.satt)**1.6*3+(q.satt<.25?1:0),q.satt<.3?'Der Magen knurrt laut':'Eine Mahlzeit wäre gut',abend&&n.taler>8&&!kind&&!z('reich')?tuer('wirtshaus',n):!nacht&&weg(baeck)[I(n.x,n.y)]<weg(n.home)[I(n.x,n.y)]?'t'+baeck:'t'+n.home);
 if(L.brot<3&&L.korn<4){o.pop();if(!klein)add('sammeln',(1-q.satt)**1.3*2.2,'Es gibt kein Brot mehr',R(w)<.6?'teich':'wald');else add('essen',(1-q.satt)*2,'Weint vor Hunger','t'+n.home)}
 add('schlafen',(1-q.wach)**1.5*1.9+(nacht?1:0)-(h>8&&h<17?.3:0),nacht?'Es ist Nacht':'Völlig erschöpft','t'+n.home);
 if(n.krank||n.hp<.5)add('heilen',.5+(1-n.hp)*1.6,'Fühlt sich krank',tuer('heiler'));
 if(!klein&&kind&&h>=7&&h<(hat(w,'schulpflicht')?16:13))add('lernen',.9+(hat(w,'schulpflicht')?.3:0)+g.klug*.3,'Schulzeit',tuer('schule'));
 if(kind)add('spielen',(1-q.freude)*.9+.3-(nacht?1:0),'Will toben',R(w)<.5?'teich':'platz');
 if(n.job&&h>=6.5&&h<17+3*z('reich')){const ruhe=hat(w,'ruhetag')&&(w.t/TPD|0)%4===1?.6:0,dienst=n.dienst>w.t?.5:0,dringend=w.fokus===n.job||((n.job==='bauer'||n.job==='baecker')&&L.brot<w.npc.length)?.5:0;add('arbeiten',.62+g.fleiss*.45+(1-q.sinn)*.35+dringend+.2*Math.max(z('reich'),z('meister'),(zielVon(n,'koennen')||{}).j===n.job?z('koennen'):0)+((GUT[(zielVon(n,'vorrat')||{}).g]||[])[1]===n.job?.35*z('vorrat'):0)-(n.krank?.7:0)-ruhe+dienst-last_(w,'traege')*.3,dienst?'Leistet Arbeitsdienst':z('reich')&&z('reich')>=z('meister')?'Will Taler verdienen':z('meister')?'Will im Beruf besser werden':dringend?'Das Dorf braucht dringend Nachschub':'Pflichtgefühl und Arbeitszeit',jobOrt(w,n,n.job))}
 if(!klein)add('plaudern',(1-q.kontakt)*(.5+.8*g.gesellig)+(abend?.15:0)+.2*z('beliebt')-(nacht?.8:0),q.kontakt<.35?'Fühlt sich einsam':'Hat Lust auf Gesellschaft',R(w)<.8?'platz':'teich');
 if(!kind&&h>=7&&h<20&&!n.krank&&!(n.kauft&&w.t-n.kauft<TPD*.45)){const wu=wunschVon(w,n);if(wu)add('einkaufen',.18+wu.v*.95-(h<9||h>17?.1:0)-(n.kauft&&w.t-n.kauft<TPD*.6?.35:0),wu.why,alle('markt').length?tuer('markt',n):'platz')}
 if(!kind)add('feiern',(1-q.freude)*.85+(abend?.25:-.25)-(n.taler<4?.6:0)-.25*z('reich')-(nacht?.7:0),'Will den Alltag vergessen',tuer('wirtshaus',n));
 if(!klein&&alle('theater').length&&!nacht)add('theater',(1-q.freude)*.8+(abend?.35:-.3)-(n.taler<2&&!kind?.4:0),'Freut sich auf die Bühne',tuer('theater'));
 if(!klein&&!nacht&&h>=8&&h<21&&!n.krank){const l=freizeitOrte(w);if(l.length){let b=null,s=-9;for(let i=0;i<4;i++){const x=wahl(w,l),v=R(w)*.3+(x.F.kind?(kind?.3:-.5):0)-(x.x?0:Math.abs(PLATZ[+x.o.slice(1)].x-n.x)*.003);if(v>s){s=v;b=x}}add('vergnuegen',(1-q.freude)*.85+(abend?.12:kind?.02:-.18)+(kind?.12:0)+(b.F.kind&&!kind?-.5:0)-(b.F.v&&n.taler<b.F.v&&!kind?.6:0)-(n.vg&&w.t-n.vg<TPD?.4:0),b.F.why,b.o,b.x||0)}}
 if(a>=ERW&&alle('laterne').length&&w.gewerbe&&n.job!=='gewerbe'&&(abend||nacht)&&h>6)add('laterne',(1-q.freude)*.5+(n.partner?g.untreu*.5-.45:.12)-g.fromm*.45-(n.taler<7?.6:0),'Sucht Zerstreuung',tuer('laterne'));
 if(!klein)add('beten',n.glaube*(.5+.45*g.fromm)+(n.krank||q.satt<.2?.3:0)+(hat(w,'glaubenspflicht')?.2:hat(w,'glaubensfreiheit')?-.08:0)+.3*z('fromm')-(nacht?.7:0)-(n.gebet&&w.t-n.gebet<TPD?.45*(1-z('gebete')):0)+.6*z('gebete'),n.krank?'Bittet um Heilung':q.satt<.2?'Bittet um Brot':'Sucht Nähe zu den Göttern',alle('tempel').length&&n.id%2?tuer('tempel'):'schrein');
 if(n.job&&ideeMoeglich(w,n))add('tuefteln',(abend?.08:0)+g.neugier*(.4+.7*g.klug)+.3*z('erfinder')+(n.insp>w.t?.8:0)-(nacht?.6:0)-(q.wach<.3?.3:0),n.insp>w.t?'Ein göttlicher Einfall lässt nicht los':ideePasst(w,n)?'Arbeitet an: '+ideeName(w,n):'Eine Frage aus der Arbeit lässt nicht los',jobOrt(w,n,n.job));
 const lern=lernziel(n);if(lern&&a>=14&&h>=6.5&&h<20)add('ueben',.3+.75*Math.max(z('beruf'),z('koennen'))+(a<16?0:.1)-(n.krank?.6:0),lern.txt||`Will ${(n.sex==='f'?JOBSF:JOBS)[lern.j]} werden`,jobOrt(w,n,lern.j));
 const zt=zielVon(n,'zeit'),zv=zielVon(n,'vorrat'),zf=zielVon(n,'freund');
 if(zt&&ORTE[zt.o]&&!nacht)add('verweilen',.35+.7*z('zeit')-(n.krank?.5:0),zt.txt||'Hat hier etwas vor',ortSpot(zt.o));
 if(zv&&GUT[zv.g]&&GUT[zv.g][1]!==n.job&&a>=14&&h>=7&&h<18)add('helfen',.3+.7*z('vorrat')-(n.krank?.6:0),zv.txt||'Will den Vorrat füllen',jobOrt(w,n,GUT[zv.g][1]));
 if(zf&&N(w,zf.p)&&h>9&&h<21)add('besuchen',.35+.65*z('freund'),zf.txt||`Mag ${N(w,zf.p).name} besser kennenlernen`,null,zf.p);
 for(const d of w.dinge)if(d.fertig&&w.t-d.fertig<TPD*3&&a>=4&&!nacht&&!(n.sah||[]).includes(d.id))add('staunen',.4+.6*g.neugier,`Will ${d.name} sehen`,SPOTS[d.spot].o,d.id);
 if(a>=18&&!n.partner&&(h>10&&h<21)){const zh=zielVon(n,'heirat');let b=null,s=-1;const wahl_=zh?[N(w,zh.p)].filter(Boolean):w.npc.length<90?w.npc:[...Object.keys(n.rel).map(i=>w.idx[i]).filter(Boolean),...Array.from({length:22},()=>wahl(w,w.npc))];for(const m of wahl_)if(m!==n&&passt(w,n,m)){const v=(n.rel[m.id]||0)+R(w)*.3;if(v>s){s=v;b=m}}if(b)add('werben',.5+klemm(s)*.4+.35*Math.max(z('familie'),z('heirat')*1.2)+(abend?.2:0),`Denkt oft an ${b.name}`,null,b.id)}
 const zx=zielVon(n,'frei');if(zx&&a>=6&&!nacht&&h>6)add('versuchen',.45+.75*z('frei')-(n.krank?.7:0)-(q.satt<.25?.4:0),zx.txt,stelleOrt(w,n,zx.o));
 lasterWahl(w,n,add,a,nacht);
 for(const e of o){if(e.k==='staunen'||e.k==='vergnuegen'&&e.x)e.s=w.dinge.find(d=>d.id===e.x).spot;else if(e.x&&!e.ort){const m=N(w,e.x);e.s=m.act?m.act.s:m.home}else e.s=freierSpot(w,e.ort,n);e.v-=Math.min(.22,weg(e.s)[I(n.x,n.y)]/2*.004)}
 o.sort((x,y)=>y.v-x.v);const b=o[0]||{k:'schlafen',v:0,why:'Nichts zu tun',s:n.home};
 n.opt=o.slice(0,4).map(e=>({k:e.k,v:+e.v.toFixed(2),why:e.why}));
 const dauer={einkaufen:.75,versuchen:2,theater:2,vergnuegen:1.5,laterne:1,stehlen:1,raechen:1,heimlich:1.5,verweilen:1.5,helfen:2.5,besuchen:1,staunen:1,ueben:2.5,sammeln:2,essen:.5,schlafen:3,heilen:1.5,lernen:3,spielen:1.5,arbeiten:2.5,plaudern:1,feiern:1.5,beten:.75,tuefteln:2.5,werben:1}[b.k];
 n.act={k:b.k,s:b.s,why:b.why,x:b.x||0,da:0,rest:Math.round(dauer*TPH)}}

/* ---------- Wirkung einer abgeschlossenen Handlung ---------- */
function fertig(w,n){const A=n.act,q=n.need,g=n.gene,L=w.lager,S=SPOTS[A.s],ort=S.o;
 switch(A.k){
 case'essen':essen(w,n,ort);break;
 case'einkaufen':n.kauft=w.t;if(!einkaufen(w,n))q.freude=klemm(q.freude-.02);break;
 case'haft':q.satt=Math.max(q.satt,.55);q.wach=klemm(q.wach+.3);q.freude=klemm(q.freude-.08);if(!(n.haft>w.t)){n.haft=0;merke(w,n,'Kam aus dem Arrest frei',.2)}break;
 case'theater':{const z=versorger(w,n);if(z)dienst(w,z,z===n?1.5:.7,'kuenstler')}q.freude=klemm(q.freude+.55);q.kontakt=klemm(q.kontakt+.15);break;
 case'vergnuegen':vergnuege(w,n,A);break;
 case'laterne':{if(alter(w,n)<ERW)break;const l=leute(w,'gewerbe');if(!l.length||n.taler<5)break;const b=hat(w,'gewerbe_regeln')?1.5:.5;aus(n,5,'Vergnügen');w.kasse+=b;ein(wahl(w,l),5-b,'Verkauf');q.freude=klemm(q.freude+.35);if(R(w)<(hat(w,'gewerbe_regeln')?.01:.03))anstecken(w,n,1);const p=n.partner&&N(w,n.partner);if(p&&R(w)<.12){p.rel[n.id]=n.rel[p.id]=+klemm((p.rel[n.id]||0)-.3,-1,1).toFixed(3);merke(w,p,`${n.name} hat das Vertrauen verletzt`,-.5)}break}
 case'stehlen':case'raechen':case'heimlich':lasterTat(w,n,A);break;
 case'sammeln':q.satt=klemm(q.satt+.3+.1*g.robust);L.korn+=.3;break;
 case'schlafen':q.wach=klemm(q.wach+.48);if(!n.krank)n.hp=klemm(n.hp+.05);break;
 case'heilen':{const t=leute(w,'heiler');if(L.medizin>=1&&t.length){{const z=versorger(w,n);if(!z||!kaufe(w,z,'medizin',1,'Heilung')){L.medizin--;dorfkauf(w,'medizin',1)}}n.hp=klemm(n.hp+.12+.12*anteil(t,'tinktur'));if(n.krank)n.krank=Math.max(0,n.krank-.5-1.0*anteil(t,'tinktur'));if(!n.krank)n.immun=w.t+TPD*40}else{n.hp=klemm(n.hp+.05);q.freude=klemm(q.freude-.05)}break}
 case'lernen':{q.sinn=klemm(q.sinn+.2);q.kontakt=klemm(q.kontakt+.2);const t=leute(w,'lehrer');if(t.length){lehre(w,wahl(w,t),n,.12);if(w.archiv)lehre(w,{know:w.archiv},n,.1)}const m=wahl(w,w.npc);if(m!==n&&Math.abs(alter(w,m)-alter(w,n))<5)begegnung(w,n,m);break}
 case'spielen':case'plaudern':{q.freude=klemm(q.freude+(A.k==='spielen'?.4:.08));const l=nahe(w,n.x,n.y,9).filter(m=>m!==n&&!m.innen&&m.act&&m.act.da&&m.act.k!=='arbeiten');if(l.length)begegnung(w,n,wahl(w,l));else q.kontakt=klemm(q.kontakt+.08);break}
 case'feiern':{dienst(w,n,2,'wirt');q.freude=klemm(q.freude+.45);const l=amOrt(w,A.s).filter(m=>m!==n&&m.act&&m.act.s===A.s&&w.idx[m.id]);if(l.length)begegnung(w,n,wahl(w,l));break}
 case'werben':{const m=N(w,A.x);if(m){if(Math.abs(m.x-n.x)+Math.abs(m.y-n.y)<9||R(w)<.4)begegnung(w,n,m,1);else q.freude=klemm(q.freude-.03)}break}
 case'beten':{n.gebet=w.t;const zz=zielVon(n,'gebete');if(zz)zz.n=(zz.n||0)+1;}q.sinn=klemm(q.sinn+.2);n.glaube=klemm(n.glaube+.012);w.mana=Math.min(100,w.mana+.9*n.glaube);fx(n,'gebet');if(S.o===tuer('tempel')&&n.taler>12)dienst(w,n,.4,'priester');break;
 case'versuchen':versuche(w,n);break;
 case'verweilen':{const zz=zielVon(n,'zeit');if(zz&&ortSpot(zz.o)===ort)zz.n=(zz.n||0)+1;q.sinn=klemm(q.sinn+.2);q.freude=klemm(q.freude+.1);break}
 case'helfen':{const zz=zielVon(n,'vorrat');if(zz&&GUT[zz.g]){const eig=n.job;n.job=GUT[zz.g][1];n.skill[n.job]??=.1;arbeit(w,n,2.5);n.job=eig}break}
 case'besuchen':{const m=N(w,A.x);if(m&&(Math.abs(m.x-n.x)+Math.abs(m.y-n.y)<9||R(w)<.4)){begegnung(w,n,m);const v=klemm((n.rel[m.id]||0)+.06,-1,1);n.rel[m.id]=m.rel[n.id]=+v.toFixed(3)}break}
 case'staunen':{const d=w.dinge.find(d=>d.id===A.x);n.sah=[...(n.sah||[]),A.x].slice(-12);if(d){const angst=d.wirk==='angst';merke(w,n,(angst?'Erschrak vor ':'Staunte über ')+d.name,angst?-.35:.45);q.freude=klemm(q.freude+(angst?-.1:.3));n.glaube=klemm(n.glaube+.05);fx(n,angst?'wut':'stern')}break}
 case'ueben':{const zb=lernziel(n);if(!zb)break;const j=zb.j,al=n.skill[j]||0;n.skill[j]=klemm(al+.035*(.5+g.klug));q.sinn=klemm(q.sinn+.2);const t=w.npc.filter(x=>x.job===j&&x!==n);if(t.length){lehre(w,wahl(w,t),n,.1);n.skill[j]=klemm(n.skill[j]+.01)}
  if(zb.k==='beruf'&&alter(w,n)>=16&&n.skill[j]>=.3&&!(j==='meister'&&t.length)){n.job=j;n.fest=1;fx(n,'stern');merke(w,n,'Neuer Beruf: '+(n.sex==='f'?JOBSF:JOBS)[j],.5)}break}
 case'tuefteln':q.sinn=klemm(q.sinn+.15);q.freude=klemm(q.freude+.06);tuefteln(w,n,2.5);break;
 case'arbeiten':arbeit(w,n,2.5)}
 n.act=null}
function arbeit(w,n,h){const j=n.job,L=w.lager,q=n.need,s=n.skill[j]||0;if(!j)return;
 const team=leute(w,j),erz=(.75+.45*(n.hab?n.hab.wz:.5))*(.7+.6*s)*(.7+.3*n.hp)*(n.segen>w.t?1.3:1)*(1-last_(w,'traege')*.4)*h,B=k=>1+bonus(w,k),ST=a=>1+.15*(Math.max(1,stufe(a))-1);
 q.sinn=klemm(q.sinn+.18);q.wach=klemm(q.wach-.05);n.skill[j]=klemm(s+.0035*(.5+n.gene.fleiss)*(1.05-s)*h);
 lohnAus(w,n,h,s);
 if(j==='bauer'){const f=[.95,1.3,1.75,.3][saison(w)]*(w.regen>w.t?1.6:1)*(wirkt(w,'ernte')?1.15:1)*(w.duerre>w.t?.35:1)*(1+.35*anteil(team,'felder')+.5*anteil(team,'pflug'));liefere(w,n,'korn',.92*erz*f*B('ernte')*ST('hof')*Math.min(1,FELDZAHL(w)/(team.length*4.2))**.85)}
 if(j==='baecker'){const mu=anteil(team,'muehle'),m=Math.min(L.korn,3*erz*(1+.6*mu)*B('brot')*ST('baeckerei'),Math.max(0,w.npc.length*6-L.brot));rohstoff(w,n,'korn',m);liefere(w,n,'brot',m*(1+.25*mu));L.holz=Math.max(0,L.holz-m*.03)}
 if(j==='holz'){const m=1.75*erz*(1+.6*anteil(team,'gatter'))*B('holz')*ST('saege')*klemm((w.wald-.1)*2.2,.05,1)*(hat(w,'waldschutz')?.6:1);liefere(w,n,'holz',m);w.wald=Math.max(.01,w.wald-m/WALDK(w))}
 if(j==='stein'&&alle('steinhuette').length)liefere(w,n,'stein',1.1*erz*B('stein')*ST('steinhuette'));
 if(j==='berg'&&w.erzRest>0){const m=Math.min(w.erzRest,.7*erz*B('erz')*ST('mine'));w.erzRest-=m;liefere(w,n,'erz',m);if(w.erzRest<=0)chronik(w,'Die Erzader ist erschöpft.',3);if(R(w)<.01)n.hp=klemm(n.hp-.25,.05)}
 if(j==='hirte'){liefere(w,n,'milch',.7*erz*B('vieh')*Math.min(1,w.vieh.kuh/8));liefere(w,n,'wolle',.2*erz*B('vieh')*Math.min(1,w.vieh.schaf/8))}
 if(j==='weber'){const m=Math.min(L.wolle,.6*erz*ST('weberei'));rohstoff(w,n,'wolle',m);liefere(w,n,'tuch',m*1.5)}
 if(j==='haendler'){if(L.brot+L.korn<w.npc.length&&w.kasse>20){w.kasse-=4;L.korn+=9}}
 if(j==='priester'){w.mana=Math.min(100,w.mana+.35*h);for(let i=0;i<2;i++){const m=wahl(w,w.npc);m.glaube=klemm(m.glaube+.015*ST('tempel'))}}
 if(j==='bau'){const g=baustelle();if(g){g.p+=erz*1.5*B('bau')/g.soll;if(g.p>=1)fertigBauen(w,g)}}
 if(last_(w,'unfall')>.02&&R(w)<last_(w,'unfall')*.02)n.hp=klemm(n.hp-.2,.05);
 if(j==='schmied'&&L.holz>2){rohstoff(w,n,'holz',.4*h);const e=L.erz>1;if(e)rohstoff(w,n,'erz',.3*h);liefere(w,n,'werk',(L.werk<w.npc.length*.7?1:.3)*.17*erz*(e?1.7:1)*(1+.6*anteil(team,'balg'))*B('werk')*ST('schmiede'))}
 {const b=berufVon(w,j);if(b)arbeitNeu(w,n,b,erz,h)}
 if(j==='heiler')liefere(w,n,'medizin',Math.min(.12*erz*ST('heiler'),Math.max(0,(20+10*stufe('heiler'))*groesse(w)-L.medizin)));
 nebenher(w,n,erz);
 if(j==='tueftler'){tuefteln(w,n,h*1.0)}else if(R(w)<.25*n.gene.neugier)tuefteln(w,n,h*.6);
 const k=wahl(w,team);if(k&&k!==n){lehre(w,k,n,.14);if(R(w)<.3)begegnung(w,n,k)}}

/* ---------- Tageswechsel ---------- */
function stirb(w,n,grund){w.npc.splice(w.npc.indexOf(n),1);delete w.idx[n.id];w.stat.tot++;(w.stat.grund??={})[grund]=(w.stat.grund[grund]||0)+1;const al=alter(w,n);w.stat.alt.push(Math.round(al));if(w.stat.alt.length>60)w.stat.alt.shift();
 if(n.home!==undefined&&hat(w,'erbsteuer')){w.kasse+=n.taler*.25;n.taler*=.75}const e=n.kinder.map(k=>N(w,k)).filter(Boolean),p=n.partner&&N(w,n.partner),l=p?[p]:e;if(n.fav){w.gedenk.push({name:n.name+(n.titel?', '+n.titel:''),von:Math.floor(n.born/TPY)+1,bis:jahr(w),alter:Math.floor(al),beruf:beruf(n,w),grund,erf:n.erf,kinder:n.kinder.length});if(w.gedenk.length>30)w.gedenk.shift();w.favTot={t:w.t,name:n.name,kinder:n.kinder.filter(k=>N(w,k)&&!N(w,k).fav).slice(0,4)}}if(l.length&&n.hab){const x=l[0],h=habe(w,x);h.sm+=n.hab.sm;h.mb=Math.max(h.mb,n.hab.mb)}if(l.length)for(const x of l)x.taler+=n.taler/l.length;else w.kasse+=n.taler;
 if(p)p.partner=null;for(const m of w.npc){const v=m.rel[n.id]||0;if(m===p||e.includes(m)||n.eltern.includes(m.id)||v>.6){merke(w,m,'Verlor '+n.name,m===p||e.includes(m)||n.eltern.includes(m.id)?-.9:-.5);m.need.freude=klemm(m.need.freude-.4);if(grund!=='Altersschwäche')m.glaube=klemm(m.glaube-.06)}delete m.rel[n.id]}
 chronik(w,grund==='verbannt'?`${n.name} muss das Dorf für immer verlassen.`:`${n.name} stirbt mit ${Math.floor(al)} Jahren (${grund}).`,grund==='verbannt'?2:1,[n]);fx(n,'tod')}
function waisen(w){for(const n of w.npc)if(alter(w,n)<16&&!w.npc.some(m=>m.home===n.home&&alter(w,m)>=16)){const p=n.eltern.map(e=>N(w,e)).find(Boolean)||wahl(w,w.npc.filter(m=>alter(w,m)>=18));if(p){n.home=p.home;if(!n.eltern.includes(p.id)){n.rel[p.id]=p.rel[n.id]=.4;chronik(w,`${p.name} nimmt das Waisenkind ${n.name} auf.`)}}}}
// Niemand kennt tausend Leute: Nur die staerksten 40 Beziehungen bleiben, Familie immer
function kuerzeBez(w){for(const n of w.npc){const l=Object.keys(n.rel);if(l.length<=46)continue;const f=new Set([n.partner,...n.eltern,...n.kinder].map(String));l.sort((a,b)=>Math.abs(n.rel[b])-Math.abs(n.rel[a]));for(const k of l.slice(40))if(!f.has(k))delete n.rel[k];n.rel={...n.rel}}}
function tag(w){const L=w.lager,s=saison(w),d=w.t/TPD|0;
 const sp=.06*(1-.8*anteil(leute(w,'bauer'),'speicher'));const LF=lagerF()*(1+bonus(w,'lager'))*groesse(w),silo=(120+w.npc.length*2/groesse(w)+500*anteil(leute(w,'bauer'),'speicher'))*LF;w.silo=Math.round(silo);if(L.korn>silo){const zuviel=(L.korn-silo)*.7;L.korn-=zuviel}L.korn*=1-sp;L.brot*=1-sp*1.3;L.holz=Math.min(L.holz,400*LF);L.werk=Math.min(L.werk,60*LF);natur(w);tagMarkt(w);tagErf(w);tagRecht(w);planBau(w);tagBerufe(w);
 const heiz=[.25,0,.35,1][s]*w.npc.length*(1-.5*anteil(w.npc,'ofen'))*(1-bonus(w,'waerme')*.6)*(1-.2*w.npc.reduce((x,n)=>x+(n.hab?n.hab.kl:0),0)/w.npc.length);const kalt=heiz>0&&L.holz<heiz;heizkosten(w,Math.min(L.holz,heiz));L.holz=Math.max(0,L.holz-heiz);L.holz*=.995;
 if(kalt&&s===3)chronik(w,'Das Brennholz ist aus. Die Häuser bleiben kalt.',2);
 if(s===1&&R(w)<.13&&w.regen<w.t){w.duerre=w.t+TPD*2;chronik(w,'Dürre! Das Korn verdorrt auf den Feldern.',3)}
 const hungrig=w.npc.filter(n=>n.need.satt<.12).length;
 if(hungrig>w.npc.length*.25&&(w.hungerT||0)<w.t){chronik(w,'Hungersnot. Viele gehen ohne Brot ins Bett.',3);w.hungerT=w.t+TPD*6}
 // Seuchen
 if(R(w)<.05&&w.npc.length)anstecken(w,wahl(w,w.npc),1);
 for(const n of w.npc.filter(n=>n.krank))for(const m of w.npc)if(m!==n&&m.home===n.home)anstecken(w,m,.2,n.schwer);
 for(const d of[...w.dinge])if(!d.fertig&&!w.npc.some(n=>n.ziele.some(z=>z.ding===d.id)))dingWeg(w,d.id,d=>`Die ${d.art==='bau'?'Baustelle':'Spuren'} von ${d.von} ${d.art==='bau'?'verfällt':'verwehen'}.`);
 const fr=(wirkt(w,'freude')?.05:0)-(wirkt(w,'angst')?.04:0)+bonus(w,'freude')*.12-last_(w,'laerm')*.12-last_(w,'neid')*.08+(hat(w,'ruhetag')&&d%4===1?.15:0),gl=(wirkt(w,'glaube')||wirkt(w,'angst')?.008:0)+bonus(w,'glaube')*.01-last_(w,'zweifel')*.012;if(fr||gl)for(const n of w.npc){n.need.freude=klemm(n.need.freude+fr);n.glaube=klemm(n.glaube+gl)}
 if(w.npc.length>wasserKap(w)){for(const n of w.npc)if(R(w)<.02)anstecken(w,n,.5);if(R(w)<.08)chronik(w,'Das Trinkwasser ist knapp und unsauber. Das Dorf braucht neue Brunnen.',2)}
 const tot=[],hz={};for(const n of w.npc)hz[n.home]=(hz[n.home]||0)+1;
 for(const n of[...w.npc]){const a=alter(w,n),q=n.need;
  if(n.krank){n.hp-=.42*n.schwer*(1.3-n.gene.robust)*(a<5||a>58?1.4:1)*(n.segen>w.t?.3:1);n.krank-=1;if(n.krank<=0){n.krank=0;n.schwer=1;n.immun=w.t+TPD*40}}
  if(q.satt<.05)n.hp-=.13;if(kalt&&s>=2)n.hp-=.08*(1.3-n.gene.robust);if(!n.krank&&q.satt>.3)n.hp=klemm(n.hp+.06);
  n.glaube+=(n.gene.fromm*.6+.05-n.glaube)*.012;
  if(n.hp<=0){tot.push([n,n.krank?'Krankheit':q.satt<.1?'Hunger':'Krankheit']);continue}
  if(a>45&&R(w)<.0011*Math.exp((a-50)*.145)*(1.5-n.gene.robust)*(n.segen>w.t?.4:1)){tot.push([n,'Altersschwäche']);continue}
  if(a>=16||n.ziele.length)zielPruefen(w,n);
  for(const k in n.rel){n.rel[k]=+(n.rel[k]*.997).toFixed(3);if(Math.abs(n.rel[k])<.03||!w.idx[k])delete n.rel[k]}
  if(a>=20&&!n.partner&&hz[n.home]>(GEB[n.home]&&GEB[n.home].art==='haus'?PLATZGELD[GEB[n.home].st]:3))n.home=leerstesHaus(w)}
 for(const[n,g]of tot)stirb(w,n,g);waisen(w);
 // Geburten
 const p=w.npc.length,ka=wasserKap(w),platz=Math.min(klemm((betten()+4-p)/(12+p*.12),0,1.25),klemm((ka*1.04-p)/(ka*.14),0,1.25)),satt=klemm((L.brot+L.korn)/(p*3+1),.15,1.1);
 for(const n of[...w.npc])if(n.sex==='f'&&n.partner&&w.t-n.geburt>TPD*5){const a=alter(w,n),m=N(w,n.partner);if(a<18||a>43||!m||m.sex!=='m')continue;
  if(R(w)<.068*platz*satt*(.5+stimmung(w,n))*(n.segen>w.t||m.segen>w.t?2.5:1)*(n.kinder.length>4?.4:1)){n.geburt=w.t;const c=neu(w,{...erbe(w,n,m),home:n.home,eltern:[m.id,n.id],elternN:m.name+' und '+n.name,gen:Math.max(n.gen,m.gen)+1});
   for(const e of[n,m]){e.kinder.push(c.id);c.rel[e.id]=e.rel[c.id]=.7;merke(w,e,c.name+' wurde geboren',.8)}w.stat.geb++;chronik(w,`${n.name} und ${m.name} bekommen ein Kind: ${c.name}.`,1,[n,m]);fx(n,'herz')}}
 if(p<28&&R(w)<.35){const h=leerstesHaus(w),a=neu(w,{alter:20+R(w)*10,home:h,taler:20,sex:'m'}),b=neu(w,{alter:20+R(w)*8,home:h,taler:20,sex:'f'});a.ori=b.ori=0;a.partner=b.id;b.partner=a.id;a.rel[b.id]=b.rel[a.id]=.8;for(const n of[a,b])neuesZiel(w,n);chronik(w,`${a.name} und ${b.name} ziehen von außerhalb zu.`,2)}
 tagOrte(w);kuerzeBez(w);tagVerkehr(w);if(w.t/TPD===LAMPJAHR*4)chronik(w,'Am Dorfplatz brennen die ersten Straßenlaternen.',3);for(let i=0;i<2;i++)berufe(w);neuIndex();
 // Wissen
 if(anteil(leute(w,'lehrer'),'schrift')>0)for(const n of w.npc)w.archiv|=n.know;
 TECH.forEach((t,i)=>{const T=w.tech[i],k=w.npc.filter(n=>n.know>>i&1).length+(w.archiv>>i&1?1:0);if(T.lebt&&!k){T.lebt=0;T.verloren++;chronik(w,`Wissen verloren: Niemand beherrscht mehr ${t.n}.`,3)}});
 if(d%4===0)messen(w)}
function messen(w){const m={j:jahr(w),p:w.npc.length,e:w.tech.filter(t=>t.erst).length+(w.stat.erf||0),g:GL.length,u:w.unmut};for(const k of GENE)m[k]=+(w.npc.reduce((s,n)=>s+n.gene[k],0)/(w.npc.length||1)).toFixed(3);w.hist.push(m);if(w.hist.length>300)w.hist=w.hist.filter((_,i)=>i===0||i%2)}

/* ---------- Ein Tick ---------- */
function tick(w){if(kartenWelt!==w)nutzeKarte(w);w.t++;const nacht=stunde(w)<6||stunde(w)>21;
 for(const n of w.npc){const q=n.need,sl=n.act&&n.act.k==='schlafen'&&n.act.da;
  q.satt=klemm(q.satt-(sl?.5:1)*(.85+.3*n.gene.robust)/TPD*1.0);if(!sl)q.wach=klemm(q.wach-1/TPD*1.25);q.kontakt=klemm(q.kontakt-(.25+n.gene.gesellig*.45)/TPD);q.freude=klemm(q.freude-.42/TPD);q.sinn=klemm(q.sinn-.4/TPD);
  n.px=n.x;n.py=n.y;
  if(!n.act)entscheide(w,n);const A=n.act,S=SPOTS[A.s];
  if(A.da){if(--A.rest<=0)fertig(w,n);continue}
  if(n.x===S.x&&n.y===S.y){A.da=1;n.innen=S.g>=0;n.dir=S.g>=0?1:0;continue}
  n.innen=false;const f=weg(A.s);let p=I(n.x,n.y);const oben=(n.id+w.t)&1;
  const rt=f[p]>=60&&reist(w,n,f[p]);for(let s=rt?RITT[rt]:f[p]>50?2:1;s>0;s--){let b=f[p],q_=p;if(oben){if(f[p+1]<b){b=f[p+1];q_=p+1}if(f[p-1]<b){b=f[p-1];q_=p-1}if(f[p+W]<b){b=f[p+W];q_=p+W}if(f[p-W]<b)q_=p-W}else{if(f[p+W]<b){b=f[p+W];q_=p+W}if(f[p-W]<b){b=f[p-W];q_=p-W}if(f[p+1]<b){b=f[p+1];q_=p+1}if(f[p-1]<b)q_=p-1}p=q_}
  const nx=p%W,ny=p/W|0;n.dir=nx<n.x?2:nx>n.x?3:ny<n.y?1:0;n.x=nx;n.y=ny}
 if(w.t%10===0)dingTick(w);if(w.t%TPH===0)abrechnen(w);{const h=w.t%TPD;if(h===KAR_AN)karawaneLos(w);if(h===KAR_AN+KARWEG)karawane(w)}if(w.t%TPD===0)tag(w)}

/* ---------- Gotteskraefte ---------- */
const KRAFT=[{k:'regen',n:'Regen',c:20,t:'Zwei Tage gute Ernte. Bei nassem Boden droht Flut.'},{k:'segen',n:'Segen',c:10,ziel:1,t:'Heilt, schützt und macht fruchtbar.'},{k:'insp',n:'Einfall',c:15,ziel:1,t:'Beschleunigt eine Idee stark.'},{k:'traum',n:'Traum',c:10,ziel:1,t:'Pflanzt ein neues Lebensziel.'},{k:'seuche',n:'Seuche',c:25,ziel:1,t:'Steckt eine Person schwer an.'}];
function wirke(w,k,n,z){const K=KRAFT.find(e=>e.k===k);if(!w.frei){if(w.mana<K.c)return'Zu wenig Glaube. Er wächst, wenn Menschen beten.';w.mana-=K.c}
 const nah=(f,r=99)=>{for(const m of w.npc)if(!n||Math.abs(m.x-n.x)+Math.abs(m.y-n.y)<r)f(m)};
 if(k==='regen'){if(w.regen>w.t){w.lager.korn*=.5;w.regen=w.t+TPD;nah(m=>{m.glaube=klemm(m.glaube-.08)});chronik(w,'Zu viel Regen. Eine Flut vernichtet die Hälfte des Korns.',3);return'Flut! Die Hälfte des Korns ist verdorben.'}
  const d=w.duerre>w.t;w.duerre=0;w.regen=w.t+TPD*2;nah(m=>{m.glaube=klemm(m.glaube+(d?.18:.04));if(d)merke(w,m,'Regen beendete die Dürre',.5)});chronik(w,d?'Regen aus heiterem Himmel beendet die Dürre.':'Warmer Regen fällt auf die Felder.',2);return'Es regnet. Die Felder tragen mehr.'}
 if(k==='segen'){n.hp=1;if(n.krank)n.immun=w.t+TPD*40;n.krank=0;n.segen=w.t+TPD*8;n.glaube=klemm(n.glaube+.3);merke(w,n,'Wurde von den Göttern gesegnet',.8);nah(m=>{m.glaube=klemm(m.glaube+.05)},8);fx(n,'stern');chronik(w,`${n.name} wird gesegnet.`,2);return n.name+' ist zwei Jahre lang gesegnet.'}
 if(k==='insp'){n.insp=w.t+TPD*6;if(!ideePasst(w,n))ideeFinden(w,n);if(n.idee){const o=ideeStand(w,n);o.fo=Math.min(.98,(o.fo||0)+.35)}n.glaube=klemm(n.glaube+.1);fx(n,'idee');chronik(w,`${n.name} hat einen göttlichen Einfall.`,2);return n.idee?`${n.name} grübelt nun über: ${ideeName(w,n)}.`:`${n.name} ist inspiriert, aber für diesen Beruf liegt gerade keine Idee in der Luft.`}
 if(k==='traum'){const Z=ziel(w,n,z,{gott:1}),zt=zielText(w,n,Z);n.ziele=[Z,...n.ziele.filter(e=>e.k!==z)].slice(0,3);merke(w,n,'Träumte von einer Aufgabe: '+zt,.5);n.glaube=klemm(n.glaube+.08);fx(n,'gebet');chronik(w,`Ein Traum gibt ${n.name} ein neues Ziel: ${zt}.`,2);return`${n.name} hat ein neues Lebensziel.`}
 n.krank=5;n.schwer=1.7;n.immun=0;nah(m=>{if(m!==n){anstecken(w,m,.55,1.5);m.glaube=klemm(m.glaube-.04)}},5);fx(n,'krank');chronik(w,`Eine Seuche bricht aus. ${n.name} erkrankt zuerst.`,3);return'Die Seuche ist im Dorf.'}
/* ---------- Spielstaende pruefen und angleichen ---------- */
function sauber(x){ // Spielstaende koennen von anderen stammen: keine Zeichen, die in HTML etwas bedeuten
 if(typeof x==='string')return x.replace(/[<>&"'`]/g,'').slice(0,400);if(Array.isArray(x))return x.map(sauber);
 if(x&&typeof x==='object'){const o={};for(const k in x)if(k!=='__proto__')o[k.replace(/[<>&"'`]/g,'')]=sauber(x[k]);return o}return x}
function hebeAn(d){ // alte Spielstaende auf die grosse Karte setzen
  if(d.v===1){for(const n of d.npc){n.ziele=n.ziel?[{k:n.ziel.k,seit:n.ziel.seit,vor:n.ziel.vor??n.erf}]:[];delete n.ziel}d.v=2}
  d.dinge??=[];
  if(d.v===3){d.berufe??=[];d.gedenk??=[]}
  for(const n of d.npc)if(n.idee&&n.idee.p!==undefined){const i=n.idee.i,T=d.tech[i];if(T&&!T.lebt&&TECH[i].job===n.job)T.fo=Math.max(T.fo||0,Math.min(.98,n.idee.p||0));n.idee=null}
  if(d.v===2){Object.assign(d,neueFelder(),{geb:kernGeb()});Object.assign(d.lager,LAGERNEU);for(const n of d.npc){n.x+=OX;n.y+=OY;n.px=n.x;n.py=n.y;n.act=null;for(const k of MAKEL)n.gene[k]=klemm(.36+gauss(d)*.32,.05,.95);if(!SPOTS[n.home])n.home=0}
   for(const x of d.dinge){for(const k of['x','hx','px'])x[k]+=OX;for(const k of['y','hy','py'])x[k]+=OY;x.ziel=null;let bd=1e9;SPOTS.forEach((s,i)=>{const q=Math.abs(s.x-x.hx)+Math.abs(s.y-x.hy);if(s.g<0&&s.geb==='kern'&&q<bd){bd=q;x.spot=i}})}
   for(const h of d.hist)for(const k of MAKEL)h[k]=.36;d.v=4}
  if(d.v===3){for(const n of d.npc){n.x+=QX;n.y+=QY;n.px=n.x;n.py=n.y;n.act=null}for(const x of d.dinge){for(const k of['x','hx','px'])x[k]+=QX;for(const k of['y','hy','py'])x[k]+=QY;x.ziel=null;let bd=1e9;SPOTS.forEach((s,i)=>{const q=Math.abs(s.x-x.hx)+Math.abs(s.y-x.hy);if(s.g<0&&s.geb==='kern'&&q<bd){bd=q;x.spot=i}})}d.v=4}
  if(!Array.isArray(d.orte)||d.orte.length!==2||d.orte.some(o=>!Number.isFinite(o.p)||!Array.isArray(o.will)||o.will.some(k=>!WARE[k])))d.orte=neueOrte();
  hebeMarkt(d);hebeVk(d);ersetzeWort(d);return d}
// Alte Spielstaende enthalten in Chronik und Erinnerungen noch eine fruehere Berufsbezeichnung
function ersetzeWort(o){for(const k in o){const v=o[k];if(typeof v==='string'){if(/prostit/i.test(v))o[k]=v.replace(/prostit\w{2,4}ter\b/gi,'Gastgeber').replace(/prostit\w{2,4}te\b/gi,'Gastgeberin').replace(/prostit\w*/gi,'Haus zur Laterne')}else if(v&&typeof v==='object')ersetzeWort(v)}}
function ladeWelt(d){const vorher=kartenWelt;try{if(!d||![1,2,3,4].includes(d.v)||!Array.isArray(d.npc)||!d.npc.length||d.npc.length>9000)return null;d=hebeAn(sauber(d));
  if(!Array.isArray(d.dinge)||d.dinge.some(x=>!FORM[x.art]||!FORM[x.art][x.form]||!Array.isArray(x.zug)||!SPOTS[x.spot]||![x.x,x.y,x.hx,x.hy].every(Number.isFinite)))return null;
  if(!Array.isArray(d.geb)||!d.geb.length||d.geb.some(g=>!PLATZ[g.i]||![1,2,3,4,5].includes(g.st)||typeof g.art!=='string'||typeof g.name!=='string'))return null;for(const g of d.geb)Object.assign(g,{x:PLATZ[g.i].x,y:PLATZ[g.i].y,w:PLATZ[g.i].w,h:PLATZ[g.i].h});
  if(!['erf','ideen','erfNamen','taten','gesetze'].every(k=>Array.isArray(d[k]))||d.gesetze.some(g=>!GES[g.k])||[...d.erf,...d.ideen].some(e=>!BEREICH[e.b]||Object.keys(e.w).some(k=>!WK[k])||Object.keys(e.p).some(k=>!PK[k])))return null;
  if(!RECHT[d.recht&&d.recht.st]||!Array.isArray(d.gedenk)||!Array.isArray(d.berufe)||d.berufe.some(b=>!/^x\d+$/.test(b.id)||!ERTRAG[b.e]||!STELLE[b.o]))return null;
  d.ideen=d.ideen.filter(e=>e.j&&e.j!=='gewerbe'&&Number.isFinite(e.fo)&&(FESTB.includes(e.j)||d.berufe.some(b=>b.id===e.j)));for(const e of d.erf)if(e.j&&!/^\w+$/.test(e.j))delete e.j;for(const e of[...d.erf,...d.ideen])if(e.geb){e.geb.n=sauber(String(e.geb.n||'Werkhaus')).slice(0,26);heileForm(e)}
  for(const n of d.npc)if(n.job&&!FESTB.includes(n.job)&&!d.berufe.some(b=>b.id===n.job)||n.job==='gewerbe'&&(!d.gewerbe||alter(d,n)<ERW))n.job=null;
  {const m=new Map(d.npc.map(n=>[n.id,n]));for(const n of[...d.npc].sort((a,b)=>a.id-b.id))farbLook(n.id,n.look,...(n.eltern||[]).map(i=>m.get(i)))}
  const alt=fx;fx=()=>{};try{const p=reindex(JSON.parse(JSON.stringify(d)));for(let i=0;i<(p.npc.length>250?TPH*4:TPD);i++)tick(p);if(!p.npc.every(n=>Number.isFinite(n.x)&&Number.isFinite(n.hp)))return null;for(const n of p.npc)for(const z of n.ziele)zielText(p,n,z)}finally{fx=alt}
  return reindex(d)}catch(e){if(typeof process!=='undefined')console.log(e);return null}finally{if(vorher)nutzeKarte(vorher)}}

function erlaubteTeile(a){return Object.keys(TEIL).filter(k=>a>=TEIL[k][5])}
function pruefeTeil(w,n,p,a=alter(w,n)){const T=TEIL[p&&p.k];if(!T||a<T[5])return null;const x={k:p.k,txt:sauber(String(p.txt||'')).trim().slice(0,70)};
 if(p.k==='frei'){if(x.txt.length<3)return null;x.txt=x.txt.replace(/[.\s]+$/,'');x.o=STELLE[p.o]?p.o:'platz';x.g=GUTE.includes(p.g)?p.g:'fleiss';x.b=(Array.isArray(p.b)?p.b:[]).map(b=>sauber(String(b)).trim().slice(0,28)).filter(b=>b.length>2).slice(0,2);x.gew=sauber(String(p.gew||'')).trim().slice(0,28);x.pech=sauber(String(p.pech||'')).replace(/[.\s]+$/,'').trim().slice(0,80);if(p.p&&N(w,+p.p)&&+p.p!==n.id)x.p=+p.p;if(p.v)x.v=p.v;if(p.f)x.f=p.f}
 if(T[1]&&p.k!=='vorrat')x.m=klemm(Math.round(+p.m)||T[2],T[3],T[4]);
 if(p.k==='zeit'){if(!ORTE[p.o])return null;x.o=p.o}
 if(p.k==='koennen'||p.k==='beruf'){if(!JOBZ[p.j])return null;x.j=p.j}
 if(p.k==='vorrat'){const G=GUT[p.g];if(!G)return null;x.g=p.g;x.m=klemm(Math.round(+p.m)||Math.round((G[2]+G[3])/2),G[2],G[3])}
 if(p.k==='freund'||p.k==='heirat'){const m=N(w,+p.p);if(!m||m===n)return null;if(p.k==='heirat'&&(alter(w,m)<18||a<18||verwandt(n,m)))return null;x.p=m.id}
 if(p.ok)x.ok=p.ok;if(p.n)x.n=p.n;x.vor=p.vor??n.erf;return x}
function pruefeErg(e){if(!e||!FORM[e.art]||!FORM[e.art][e.form])return null;return{art:e.art,form:e.form,gr:klemm(Math.round(+e.gr)||2,1,3),zug:(e.zug||[]).filter(z=>ZUG[z]).slice(0,3),name:sauber(String(e.name||'')).trim().slice(0,24)||FORM[e.art][e.form],wirk:WIRK[e.wirk]?e.wirk:'freude'}}
function pruefeEigen(w,n,z){const txt=sauber(String(z.txt||'')).replace(/\s+/g,' ').trim().slice(0,90),teile=(z.teile||[]).map(p=>pruefeTeil(w,n,p)).filter(Boolean).slice(0,9);if(!txt||!teile.length)return null;
 let i=0;while(i<teile.length&&teile[i].ok)i++;if(i>=teile.length)return null;for(let j=i;j<teile.length;j++)delete teile[j].ok;return{k:'eigen',txt,teile,i,erg:pruefeErg(z.erg),ende:pruefeEnde(w,z.ende),neu:z.neu||0,plan:z.plan?1:0,letzt:sauber(String(z.letzt||'')).slice(0,160),ding:z.ding,note:sauber(String(z.note||'')).slice(0,200),seit:z.seit??w.t,gott:1}}

/* ---------- Schoepfermodus: Person veraendern ---------- */
function alterGrenzen(w,n){const k=n.kinder.map(i=>N(w,i)).filter(Boolean),e=n.eltern.map(i=>N(w,i)).filter(Boolean);let a=n.partner||n.kinder.length?18:1,b=90;
 for(const c of k)a=Math.max(a,Math.ceil(alter(w,c))+16);for(const p of e)b=Math.min(b,Math.floor(alter(w,p))-16);return[Math.min(a,Math.floor(alter(w,n))),Math.max(b,Math.floor(alter(w,n)))]}
function erlaubteZiele(w,n,a=alter(w,n)){return Object.keys(ZIELE).filter(k=>a>=18||k!=='familie'&&k!=='heirat')}
function forme(w,n,e){const was=[];
 const name=sauber(String(e.name||'')).replace(/\s+/g,' ').trim().slice(0,24);
 if(name&&name!==n.name){for(const i of n.kinder){const c=N(w,i);if(c&&c.elternN)c.elternN=c.elternN.split(' und ').map(x=>x===n.name?name:x).join(' und ')}chronik(w,`Schöpfung: ${n.name} heißt nun ${name}.`,2);n.name=name}
 const[mi,ma]=alterGrenzen(w,n),al=klemm(Math.round(+e.alter)||0,mi,ma);if(al!==Math.floor(alter(w,n))){n.born=w.t-al*TPY-10;was.push('Alter')}
 if(['hair','skin','shirt','hc','sc','kc'].some(k=>e.look[k]!==n.look[k])){n.look={...e.look};was.push('Aussehen')}
 const jung=alter(w,n)<16,job=jung||e.job==='gewerbe'&&(!w.gewerbe||alter(w,n)<ERW)?null:e.job||null,fest=!jung&&e.fest?1:0;
 if(job!==n.job){if(job==='meister')for(const m of w.npc)if(m.job==='meister'){m.job=null;m.fest=0}n.job=job;was.push('Beruf')}n.fest=fest;
 if(n.job&&Math.abs(e.koennen-(n.skill[n.job]||0))>.006){n.skill[n.job]=klemm(e.koennen);if(!was.includes('Beruf'))was.push('Können')}
 if(GENE.some(k=>Math.abs(e.gene[k]-n.gene[k])>.006)){for(const k of GENE)n.gene[k]=klemm(e.gene[k],.02,.98);was.push('Charakter')}
 if(NEEDS.some(k=>Math.abs(e.need[k]-n.need[k])>.006)||Math.abs(e.hp-n.hp)>.006||Math.round(e.taler)!==Math.floor(n.taler)){for(const k of NEEDS)n.need[k]=klemm(e.need[k]);n.hp=klemm(e.hp,.05,1);if(Math.round(e.taler)!==Math.floor(n.taler))n.taler=klemm(Math.round(e.taler)||0,0,9999);was.push('Zustand')}
 const ok=erlaubteZiele(w,n),bild=l=>JSON.stringify(l.map(z=>[z.k,z.k in MENGE?zmenge(z):0,z.j,z.p,z.txt,(z.teile||[]).map(p=>[p.k,p.m,p.j,p.p,p.o,p.g,p.txt,p.b,p.gew,p.pech]),z.erg,z.ende])),neu=[];
 for(const z of e.ziele){if(z.k==='eigen'){const x=neu.length<3&&pruefeEigen(w,n,z);if(x)neu.push(x);continue}if(!ok.includes(z.k)||neu.some(x=>x.k===z.k)||neu.length>2)continue;if(z.k==='heirat'&&!N(w,z.p)||z.k==='beruf'&&!JOBZ[z.j])continue;
  const G=MENGE[z.k],x={k:z.k,seit:z.seit??w.t,vor:z.vor??n.erf,gott:1};if(G)x.m=klemm(Math.round(z.m)||G[1],G[2],G[3]);if(z.k==='beruf')x.j=z.j;if(z.k==='heirat')x.p=z.p;neu.push(x)}
 if(bild(neu)!==bild(n.ziele)){n.ziele=neu;was.push('Lebensziele')}else n.ziele=n.ziele.filter(z=>z.k==='eigen'||ok.includes(z.k));
 if(was.length){chronik(w,`Schöpfung: ${n.name} wurde verändert (${was.join(', ')}).`,2);n.act=null;fx(n,'stern')}return was}
if(typeof module!=='undefined')module.exports={FZ,FZA,fzZahl,fzSoll,BAUFORM,BAUTEIL,KATALOG,waehleForm,formAusName,formenFrei,freizeitOrte,MOEBEL,moebelDa,WARE,warenVon,warenName,geldmenge,preisVon,gruendeBeruf,planLuecken,flickePlan,planVerbunden,STELLE,ERTRAG,JOBS,GL:()=>GL,PLATZ,TYP,GEBIET,BEREICH,WK,PK,GES,RECHT,bauHindernis,wuensche,betten,schalteGewerbe,abreissen,baue,freiePlaetze,erfinde,erzeugeIdee,pruefeErf,erfWirkung,jahr,gen,zeitalter,boden,W,H,nutzeKarte,hat,pruefeEigen,pruefeTeil,FORM,ZUG,WIRK,TEIL,ORTE,GUT,JOBSF,GENNAME,N,sauber,beruf,verwandt,erlaubteTeile,pruefeErg,zmenge,ladeWelt,forme,alterGrenzen,ziel,hindernis,zielText,ZIELE,NEEDS,neueWelt,tick,TPY,TPD,TECH,GENE,alter,wirke,SPOTS,weg,frei,I,reindex,anteil,stimmung,setFx:f=>fx=f};
