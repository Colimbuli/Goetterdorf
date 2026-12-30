/* ============ VERKEHR: Fahrzeuge werden erfunden, gebaut, gefahren und gewartet ============ */
// z Epoche, ab fruehestes Jahr, w Weg, job Fahrer, kap Fracht in Talern je Jahreszeit, pers befoerderte Menschen, k Kosten, u Unterhalt je Jahreszeit, l Lebensdauer in Jahren
// soll gewuenschte Zahl, nach wird abgeloest von, geb noetiges Gebiet, bau noetige Strecke, inv Berufe der Erfinder
const FZ={
 karren:{n:'Handkarren',p:'Handkarren',z:0,ab:0,w:'str',job:'haendler',kap:12,k:{holz:8},u:{holz:.1},l:12,soll:p=>Math.min(3,Math.ceil(p/70)),nach:'pferd',t:'Eine Person zieht Waren in den Nachbarort',inv:['bau','bauer']},
 pferd:{n:'Pferdewagen',p:'Pferdewagen',z:0,ab:6,w:'str',job:'kutscher',kap:38,k:{holz:30,werk:3,taler:20},u:{holz:.3,korn:1.5},l:18,soll:p=>Math.min(6,Math.ceil(p/110)),nach:'lkw',t:'Bringt mehr Ware über Land',inv:['hirte','bau','schmied','bauer']},
 kutsche:{n:'Kutsche',p:'Kutschen',z:1,ab:30,w:'ring',job:'kutscher',kap:0,pers:14,k:{holz:35,werk:5,taler:30},u:{holz:.3,korn:1.5},l:20,soll:p=>Math.min(4,Math.ceil(p/180)),nach:'bus',t:'Fährt Menschen schneller ans Ziel',inv:['tueftler','bau','schmied']},
 ruderboot:{n:'Ruderboot',p:'Ruderboote',z:1,ab:34,w:'fluss',job:'schiffer',kap:16,geb:'sued',k:{holz:25,werk:2,taler:10},u:{holz:.3},l:14,soll:()=>2,t:'Trägt Lasten über den Fluss',inv:['holz','bau','tueftler']},
 segel:{n:'Segelschiff',p:'Segelschiffe',z:2,ab:60,w:'meer',job:'schiffer',kap:90,geb:'kueste',k:{holz:120,werk:8,tuch:8,taler:60},u:{holz:1,tuch:.2},l:25,soll:p=>1+(p>600),nach:'dampfer',t:'Handelt entlang der Küste',inv:['weber','holz','tueftler']},
 bahn:{n:'Eisenbahn',p:'Eisenbahnen',z:3,ab:102,w:'gleis',job:'lok',kap:420,bau:'gl',k:{holz:80,werk:40,taler:120},u:{holz:5,werk:.5},l:40,soll:p=>1+(p>900),t:'Verbindet das Dorf mit beiden Nachbarorten',inv:['tueftler','schmied']},
 dampfer:{n:'Dampfschiff',p:'Dampfschiffe',z:3,ab:112,w:'meer',job:'schiffer',kap:240,geb:'kueste',k:{holz:140,werk:35,taler:120},u:{holz:4,werk:.4},l:35,soll:p=>1+(p>1000),t:'Fährt auch ohne Wind',inv:['schmied','tueftler','schiffer']},
 lkw:{n:'Lastwagen',p:'Lastwagen',z:4,ab:160,w:'str',job:'fahrer',kap:130,k:{holz:20,werk:30,taler:90},u:{holz:2,werk:.4},l:18,soll:p=>Math.min(8,Math.ceil(p/160)),t:'Löst Pferdewagen und Karawanen ab',inv:['schmied','tueftler','kutscher']},
 auto:{n:'Auto',p:'Autos',z:4,ab:168,w:'privat',k:{},u:{},t:'Wer genug Taler hat, kauft sich eins',inv:['tueftler','schmied']},
 bus:{n:'Bus',p:'Busse',z:4,ab:176,w:'ring',job:'fahrer',kap:0,pers:55,k:{holz:20,werk:35,taler:100},u:{holz:2,werk:.4},l:18,soll:p=>Math.min(4,Math.ceil(p/350)),t:'Bringt viele Menschen schnell ans Ziel',inv:['tueftler','kutscher','schmied']},
 flug:{n:'Flugzeug',p:'Flugzeuge',z:5,ab:222,w:'luft',job:'pilot',kap:200,geb:'hochland',bau:'ff',k:{holz:60,werk:70,tuch:20,taler:250},u:{holz:3,werk:.8},l:25,soll:p=>1+(p>1000),t:'Fliegt eilige Fracht aus dem Tal',inv:['tueftler','schmied']},
 schweber:{n:'Schwebegleiter',p:'Schwebegleiter',z:6,ab:302,w:'schweb',job:'pilot',kap:160,pers:45,k:{werk:60,stein:30,taler:250},u:{werk:.6},l:40,soll:p=>Math.min(6,Math.ceil(p/300)),t:'Gleitet lautlos über den Straßen',inv:['tueftler','lehrer']}};
const FZA=Object.keys(FZ),neuVk=()=>({t:{},f:[],gl:0,asph:0,ff:0,q:[],eig:null,ersatz:0});
const RITT={kutsche:3,bus:4,auto:4,schweber:5},FAHRBERUF=['kutscher','schiffer','lok','fahrer','pilot'];
// Wie legt jemand einen weiten Weg zurueck? Kurze Strecken immer zu Fuss.
function reist(w,n,d){if(d<60)return null;if(n.auto)return'auto';const q=w.vk.q;if(!q.length)return null;const h=n.id*37%100;for(const[a,c]of q)if(h<c)return a;return null}
const fzSoll=(w,a)=>{const F=FZ[a],V=w.vk;if(!F.soll||!V.t[a]||!V.t[a].erst||F.geb&&!w.offen[F.geb]||F.bau&&V[F.bau]<1)return 0;const N_=F.nach&&V.t[F.nach];if(N_&&N_.erst&&w.t-N_.erst>TPY*8&&V.f.some(f=>f.a===F.nach&&f.an))return 0;return F.soll(w.npc.length)};
const fzZahl=(w,a,an)=>{let s=0;for(const f of w.vk.f)if(f.a===a&&(!an||f.an))s++;return s};
const fahrerBedarf=w=>{const o={};for(const j of FAHRBERUF)o[j]=0;for(const f of w.vk.f){const j=FZ[f.a].job;if(j in o)o[j]++}return o};
const genug=(w,k,f=1.6)=>Object.keys(k).every(x=>(x==='taler'?w.kasse:w.lager[x]||0)>=k[x]*f);
function forscheVk(w){const V=w.vk,j=w.t/TPY,a=FZA.find(a=>!(V.t[a]&&V.t[a].erst)&&j>=FZ[a].ab&&epoche(w)>=FZ[a].z);if(!a)return;const F=FZ[a],T=V.t[a]??={fo:0,erst:0,wer:''};let l=w.npc.filter(n=>F.inv.includes(n.job));if(!l.length)return;
 T.fo+=(a==='karren'?.5:(.022+.006*Math.min(10,l.length)))*(.6+R(w)*.8)*(j-F.ab>25?2.5:1);if(T.fo<1)return;const n=l.reduce((a,b)=>b.gene.klug*b.gene.neugier+R(w)*.2>a.gene.klug*a.gene.neugier?b:a);T.fo=1;T.erst=w.t;T.wer=n.name;n.erf++;w.stat.erf=(w.stat.erf||0)+1;merke(w,n,'Erfand: '+F.n,1);fx(n,'idee');chronik(w,`Erfindung! ${n.name}, ${beruf(n,w)}, baut den Prototyp: ${F.n}. ${F.t}.`,3,[n])}
function baueWege(w){const V=w.vk,da=a=>V.t[a]&&V.t[a].erst,zahl=(k,f)=>{if(!genug(w,k,2))return false;bezahle(w,k);f();return true};
 if(da('bahn')&&V.gl<1)zahl({holz:16,stein:10,werk:2},()=>{if(!V.gl)chronik(w,'Baubeginn der Eisenbahn: Die ersten Gleise liegen.',3);V.gl=Math.min(1,+(V.gl+.07).toFixed(2));if(V.gl>=1)chronik(w,'Die Bahnstrecke reicht nun bis in beide Nachbarorte.',3)});
 if((da('lkw')||da('auto'))&&V.asph<200)zahl({stein:12},()=>{if(!V.asph)chronik(w,'Der Dorfplatz bekommt die erste geteerte Straße.',2);V.asph=Math.min(200,V.asph+6)});
 if(da('flug')&&w.offen.hochland&&V.ff<1)zahl({stein:22,holz:10},()=>{V.ff=Math.min(1,+(V.ff+.1).toFixed(2));if(V.ff>=1)chronik(w,'Das Flugfeld im Hochland ist fertig.',3)})}
function privatAutos(w){const V=w.vk,L=w.lager,p=w.npc.length;if(!(V.t.auto&&V.t.auto.erst))return;let z=0;for(const n of w.npc)if(n.auto)z++;const hd=leute(w,'haendler'),sm=leute(w,'schmied');
 for(const n of w.npc){if(n.auto){const b=aus(n,1.5,'Auto');teile_(w,hd,b,'Handel');if(b<1.4||R(w)<.012){delete n.auto;if(b<1.4)merke(w,n,'Konnte sich das Auto nicht mehr leisten',-.2)}}
  else if(n.taler>130&&z<p*.35&&alter(w,n)>=18&&L.werk>p*.2+6&&R(w)<.12){L.werk-=5;const b=aus(n,80,'Auto');teile_(w,sm,b*.7,'Verkauf');w.kasse+=b*.3;n.auto=1;z++;n.need.freude=klemm(n.need.freude+.3);merke(w,n,'Kaufte ein Auto',.4);if(!V.auto1){V.auto1=1;chronik(w,`${n.name} fährt das erste eigene Auto.`,3,[n])}}}}
function tagVerkehr(w){const V=w.vk,L=w.lager,p=w.npc.length;forscheVk(w);baueWege(w);
 // Alter, Wartung, Neubau
 V.f=V.f.filter(f=>w.t-f.seit<FZ[f.a].l*TPY*(.8+f.id%5*.1));for(const f of V.f){const u=FZ[f.a].u;f.ok=genug(w,u,1)?1:0;if(f.ok)for(const k in u)L[k]-=u[k]}
 for(let i=0;i<=p/400;i++){const l=FZA.filter(a=>FZ[a].soll).map(a=>[a,fzZahl(w,a),fzSoll(w,a)]).filter(x=>x[1]<x[2]&&genug(w,FZ[x[0]].k)).sort((a,b)=>a[1]/a[2]-b[1]/b[2]||FZA.indexOf(b[0])-FZA.indexOf(a[0]))[0];if(!l)break;const a=l[0];bezahle(w,FZ[a].k);V.f.push({id:++w.lfd,a,seit:w.t,ok:1,an:0});const T=V.t[a];if(!T.da){T.da=1;chronik(w,`${FZ[a].n}: Die erste Fahrt beginnt.`,3)}}
 if(!V.f.length&&!V.t.karren)V.q=[];
 // Wer faehrt? Neue Fahrzeuge zuerst
 const frei_={};for(const f of[...V.f].sort((a,b)=>FZA.indexOf(b.a)-FZA.indexOf(a.a))){const j=FZ[f.a].job;frei_[j]??=leute(w,j).length+(j==='haendler'?1:0);f.an=f.ok&&frei_[j]>0?1:0;if(f.an)frei_[j]--}
 let c=0;V.q=[];for(const a of['schweber','bus','kutsche']){const s=fzZahl(w,a,1)*FZ[a].pers;if(s){c=Math.min(90,c+100*s/p);V.q.push([a,Math.round(c)])}}
 privatAutos(w);
 // Eigener Handel mit dem Ort, aus dem heute keine Karawane kommt
 let kap=0;const fl=new Set();for(const f of V.f)if(f.an&&FZ[f.a].kap){kap+=FZ[f.a].kap;fl.add(FZ[f.a].job)}
 const modern=V.f.some(f=>f.an&&['bahn','lkw','schweber','flug'].includes(f.a)),e=modern&&kap>=p*1.2?1:V.ersatz&&kap>=p*.7?1:0;const still=V.meld&&w.t-V.meld<TPY*10;if(e!==V.ersatz&&!still)V.meld=w.t;if(still);else if(e&&!V.ersatz)chronik(w,'Die Karawanen haben ausgedient. Das Dorf fährt seine Waren jetzt selbst.',3);else if(!e&&V.ersatz)chronik(w,'Es fehlt an Fahrzeugen. Die Karawanen kommen wieder.',2);V.ersatz=e;
 if(kap>0){const i=((w.t/TPD|0)+1)%w.orte.length;V.eig={t:w.t,ort:i,kap,ex:[],im:[]};handel(w,V.eig,w.orte[i],kap,[...fl].flatMap(j=>leute(w,j)))}else V.eig=null}
function hebeVk(d){const V=d.vk;if(!heil(V)||!heil(V.t)||!Array.isArray(V.f)){d.vk=neuVk();return}for(const k in V.t)if(!Object.hasOwn(FZ,k)||!heil(V.t[k])||!Number.isFinite(V.t[k].fo)||!Number.isFinite(V.t[k].erst))delete V.t[k];V.f=V.f.filter(f=>heil(f)&&Object.hasOwn(FZ,f.a)&&FZ[f.a].soll&&Number.isFinite(f.id)&&Number.isFinite(f.seit)).slice(0,200);
 for(const k of['gl','asph','ff','ersatz'])if(!Number.isFinite(V[k]))V[k]=0;V.q=(Array.isArray(V.q)?V.q:[]).filter(q=>Array.isArray(q)&&RITT[q[0]]&&Number.isFinite(q[1]));if(V.eig&&!(Array.isArray(V.eig.ex)&&Array.isArray(V.eig.im)&&d.orte[V.eig.ort]))V.eig=null}
