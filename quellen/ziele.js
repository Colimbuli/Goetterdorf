/* ============ FREIE TEILZIELE: Inhalt frei erfunden, das Spiel kennt nur den Ablauf eines Versuchs ============ */
// Ortsnamen fuer Plaene. Wert: Name, feste Orte oder Gebaeudeart, Ersatz, falls es den Ort noch nicht gibt
const STELLE={platz:['Dorfplatz'],wald:['Wald'],teich:['Teich'],ufer:['Flussufer',0,'teich'],schrein:['Schrein'],feld:['Feld'],weide:['Weide',0,'feld'],garten:['Kräutergarten'],bruch:['Steinbruch',0,'amboss'],berg:['Erzberg',0,'amboss'],amboss:['Schmiede'],
 saege:['Sägewerk',1,'wald'],hof:['Bauernhof',1,'feld'],baeckerei:['Bäckerei',1,'platz'],wirtshaus:['Wirtshaus',1,'platz'],schule:['Schule',1,'schulhof'],heiler:['Heilerhaus',1,'garten'],rathaus:['Rathaus',1,'platz'],stall:['Stall',1,'feld'],theater:['Theater',1,'platz'],bibliothek:['Bibliothek',1,'schulhof'],tempel:['Tempel',1,'schrein'],markt:['Markthalle',1,'platz'],zuhause:['Zuhause']};
const stelleDa=(w,o)=>o==='zuhause'||(STELLE[o]&&STELLE[o][1]?alle(o).length>0:(ORT[o]||[]).some(s=>w.offen[SPOTS[s].geb]));
const stelleOrt=(w,n,o)=>{if(o==='zuhause')return't'+n.home;if(!STELLE[o])return'platz';if(!stelleDa(w,o))o=STELLE[o][2]||'platz';return STELLE[o]&&STELLE[o][1]?tuer(o,n):o};
const stellen=w=>Object.keys(STELLE).filter(o=>stelleDa(w,o));
const gleich=(a,b)=>{const x=falten(a),y=falten(b);return x===y||x.length>4&&y.length>4&&(x.includes(y)||y.includes(x))};
const besitzt=(n,s)=>(n.besitz||[]).some(b=>gleich(b.n,s));
// Ist jeder benoetigte Gegenstand vorher gewonnen worden? Liefert die Luecken.
function planLuecken(n,teile,ab=0){const da=(n.besitz||[]).map(b=>b.n),l=[];teile.forEach((p,j)=>{if(p.k!=='frei')return;if(j>=ab)for(const b of p.b||[])if(!da.some(d=>gleich(d,b)))l.push([p,b]);if(p.gew)da.push(p.gew)});return l}
function flickePlan(n,teile){for(const[p,b]of planLuecken(n,teile))p.b=p.b.filter(x=>x!==b);return teile}
const planVerbunden=t=>t.length<3||t.some(p=>p.k==='frei'&&(p.b||[]).length);

/* ---------- Berufe, die erst im Spiel entstehen ---------- */
const ERTRAG={fleisch:'Fleisch',korn:'Korn',brot:'Brot',holz:'Holz',stein:'Stein',erz:'Erz',werk:'Werkzeug',medizin:'Medizin',milch:'Milch',wolle:'Wolle',tuch:'Tuch',freude:'Freude',glaube:'Glaube',wissen:'Wissen',taler:'Taler'};
const EMENGE={fleisch:1.3,korn:.8,brot:.9,holz:1,stein:.7,erz:.45,werk:.12,medizin:.1,milch:1.2,wolle:.4,tuch:.4};
const FESTB=Object.keys(JOBS);
function ladeBerufe(w){for(const o of[JOBS,JOBSF,JOBZ])for(const k in o)if(!FESTB.includes(k))delete o[k];for(const b of w.berufe||[]){JOBS[b.id]=b.m;JOBSF[b.id]=b.f;JOBZ[b.id]=b.m}}
const berufVon=(w,j)=>(w.berufe||[]).find(b=>b.id===j);
function findeBeruf(name){return Object.keys(JOBZ).find(k=>falten(JOBS[k])===falten(name)||falten(JOBSF[k])===falten(name))}
function gruendeBeruf(w,n,e){const da=findeBeruf(e.m)||findeBeruf(e.f);if(da)return da;if(w.berufe.length>=14){const alt=w.berufe.find(b=>!w.npc.some(m=>m.job===b.id));if(!alt)return null;w.berufe.splice(w.berufe.indexOf(alt),1)}
 const b={id:'x'+(++w.lfd),m:e.m,f:e.f,o:e.o,e:e.e,g:e.g||'fleiss',von:n.name,seit:w.t};w.berufe.push(b);ladeBerufe(w);chronik(w,`Ein neuer Beruf entsteht: ${n.sex==='f'?b.f:b.m}. ${n.name} ist die erste Person, die ihn ausübt.`,3,[n]);return b.id}
function arbeitNeu(w,n,b,erz,h){const L=w.lager;if(EMENGE[b.e]!==undefined){liefere(w,n,b.e,EMENGE[b.e]*erz);return}
 if(b.e==='freude')for(let i=0;i<3;i++){const m=wahl(w,w.npc);m.need.freude=klemm(m.need.freude+.12);if(m!==n&&m.taler>8&&alter(w,m)>=16)ein(n,gebuehr(w,aus(m,.8,'Vergnügen')),'Verkauf')}else if(b.e==='glaube'){w.mana=Math.min(100,w.mana+.2*h);const m=wahl(w,w.npc);m.glaube=klemm(m.glaube+.02);if(m!==n&&m.taler>8&&alter(w,m)>=16)ein(n,aus(m,.7,'Spenden'),'Verkauf')}else if(b.e==='wissen')tuefteln(w,n,h);else{const m=wahl(w,w.npc);if(m!==n&&m.taler>10&&alter(w,m)>=16)ein(n,gebuehr(w,aus(m,1.6,'Einkäufe')),'Verkauf')}}
function tagBerufe(w){for(const b of[...w.berufe])if(!w.npc.some(n=>n.job===b.id||n.spaeter===b.id||(n.skill[b.id]||0)>.15)){w.berufe.splice(w.berufe.indexOf(b),1);ladeBerufe(w);chronik(w,`Niemand kennt mehr den Beruf ${b.m}. Er ist ausgestorben.`,2)}
 for(const n of w.npc)if(n.spaeter&&alter(w,n)>=16){if(JOBS[n.spaeter]){n.job=n.spaeter;n.fest=1;n.skill[n.job]=Math.max(n.skill[n.job]||0,.4)}delete n.spaeter}}

/* ---------- Versuch, Fortschritt, Abschluss ---------- */
const chance=(w,n,p)=>klemm(.28+.55*(n.gene[p.g]??.5)+.1*(p.v||0)*(p.n?0:1)+(n.segen>w.t?.2:0)+(p.p&&(n.rel[p.p]||0)>.4?.12:0)-(n.krank?.2:0),.12,.95);
function versuche(w,n){const z=n.ziele.find(z=>z.k==='eigen'&&z.i<z.teile.length&&z.teile[z.i].k==='frei');if(!z)return;const p=z.teile[z.i],q=n.need,m=p.p&&N(w,p.p);p.v=(p.v||0)+1;q.sinn=klemm(q.sinn+.15);
 if(m)begegnung(w,n,m);
 if(R(w)<chance(w,n,p)){p.n=(p.n||0)+1;p.f=0;q.freude=klemm(q.freude+.08);fx(n,'stern')}
 else{p.f=(p.f||0)+1;q.freude=klemm(q.freude-.05);fx(n,'wut');if(p.pech&&p.f===1&&R(w)<.6)merke(w,n,p.pech,-.2);if(p.f===3){z.neu='pech';z.letzt=`${p.txt}: dreimal misslungen${p.pech?` (${p.pech})`:''}`;if(p.pech)chronik(w,`${n.name}: ${p.pech}.`,1,[n])}}}
function gewinne(w,n,p){if(!p.gew||besitzt(n,p.gew))return;(n.besitz??=[]).push({n:p.gew,t:w.t});if(n.besitz.length>14)n.besitz.shift()}
function vollende(w,n,z){const e=z.ende;if(!e)return'';if(e.k==='titel'){n.titel=e.t;return` und heißt nun ${n.name}, ${e.t}`}
 if(e.k==='beruf'){const j=gruendeBeruf(w,n,e);if(!j)return'';n.skill[j]=Math.max(n.skill[j]||0,.45);if(alter(w,n)<16){n.spaeter=j;return` und wird mit 16 ${(n.sex==='f'?JOBSF:JOBS)[j]}`}if(j==='meister'&&w.npc.some(m=>m.job==='meister'))return'';n.job=j;n.fest=1;n.act=null;return` und arbeitet nun als ${(n.sex==='f'?JOBSF:JOBS)[j]}`}return''}
function pruefeEnde(w,e){if(!e)return null;if(e.k==='titel'){const t=sauber(String(e.t||'')).trim().slice(0,28);return t.length>2?{k:'titel',t}:null}
 if(e.k!=='beruf')return null;const r=s=>gross(sauber(String(s||'')).replace(/[^A-Za-zÄÖÜäöüß\- ]/g,'').trim().slice(0,24)||' ').trim();let m=r(e.m),f=r(e.f);if(!m&&!f)return null;if(!f||f===m)f=/in$/.test(m)?m:m.replace(/e$/,'')+'in';if(/^(Hexe|Nonne|Magd|Amme)in$/.test(f))f=f.slice(0,-2);if(f==='Kochin')f='Köchin';if(f==='Arztin')f='Ärztin';if(!m)m=f.replace(/e?in$/,x=>x==='ein'?'e':'').replace(/^(Hexe|Nonne|Amme)$/,x=>x.slice(0,-1));if(/in$/.test(m)&&m===f)m=f.replace(/in$/,'');
 m={'Köch':'Koch','Ärzt':'Arzt','Hex':'Hexer','Nonn':'Mönch','Amm':'Amme','Magd':'Knecht','Bäuer':'Bauer'}[m]||m.replace(/köch$/,'koch').replace(/ärzt$/,'arzt');if(m.length<3||/prostit|gastgeber|hure|zuh[aä]lter/i.test(m))return null;return{k:'beruf',m,f,o:STELLE[e.o]?e.o:'platz',e:ERTRAG[e.e]?e.e:'freude',g:GUTE.includes(e.g)?e.g:'fleiss'}}
