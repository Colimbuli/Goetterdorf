/* ============ ENDLOSE ERFINDUNGEN ============ */
const GENJ=25;                            // eine Generation in Jahren
const BEREICH={ernaehrung:{n:'Ernährung',w:['ernte','brot','vieh','lager'],p:['korn','krank','holz']},arbeit:{n:'Arbeit',w:['werk','holz','stein','erz','ernte'],p:['erz','unfall','laerm','holz']},freizeit:{n:'Freizeit',w:['freude','kontakt'],p:['traege','laerm','holz']},
 glaube:{n:'Glaube',w:['glaube','freude','sicher'],p:['stein','neid','traege']},gesundheit:{n:'Gesundheit',w:['gesund','waerme'],p:['korn','zweifel','holz']},bauen:{n:'Bauen',w:['bau','lager','waerme'],p:['stein','holz','unfall']},zusammenleben:{n:'Zusammenleben',w:['sicher','handel','lernen','kontakt'],p:['neid','traege','zweifel']}};
const WK={ernte:'mehr Korn',brot:'mehr Brot',holz:'mehr Holz',stein:'mehr Stein',erz:'mehr Erz',vieh:'mehr Vieh, Milch und Wolle',werk:'mehr Werkzeug',bau:'schnelleres Bauen',gesund:'weniger Krankheit',freude:'mehr Freude',kontakt:'mehr Geselligkeit',glaube:'stärkerer Glaube',lernen:'schnelleres Lernen',lager:'größere Lager',handel:'mehr Handel',sicher:'weniger Vergehen',waerme:'wärmere Häuser'};
const PK={holz:'verbraucht Holz',stein:'verbraucht Stein',erz:'verbraucht Erz',korn:'verbraucht Korn',krank:'macht öfter krank',neid:'weckt Neid',laerm:'macht Lärm',traege:'macht träge',zweifel:'weckt Zweifel am Glauben',unfall:'verursacht Unfälle'};
const ZEITALTER=[['Handwerk',0,['Doppel','Falt','Weiden','Kerben','Klapp','Rund']],['Mechanik',30,['Hebel','Kurbel','Ketten','Feder','Rollen','Zahnrad']],['Wasser und Wind',60,['Wasser','Wind','Pump','Schleusen','Segel','Turbinen']],['Dampf',100,['Dampf','Kessel','Druck','Kolben','Ventil','Heißluft']],['Funken',160,['Funken','Draht','Magnet','Glüh','Strom','Spulen']],['Denkmaschinen',220,['Rechen','Loch','Signal','Schalt','Takt','Speicher']],['Sternenzeit',300,['Licht','Stern','Schwebe','Kristall','Äther','Traum']]];
const zeitalter=w=>{let z=ZEITALTER[0];for(const x of ZEITALTER)if(w.t/TPY>=x[1])z=x;return z};
// Groessere Orte haben mehr Koepfe zum Erfinden
const genMax=w=>3+Math.min(5,w.npc.length/150|0);
const gen=w=>w.t/(TPY*GENJ)|0;
const gross=s=>s[0].toUpperCase()+s.slice(1);
const erfWirkung=e=>gross(Object.keys(e.w).map(k=>WK[k]).join(', '))+', aber '+Object.keys(e.p).map(k=>PK[k]).join(' und ')+'.';
const CAPW=.8, CAPP=.6;
const bonus=(w,k)=>CAPW*(1-Math.exp(-((w.bon&&w.bon[k])||0)/CAPW));
const last_=(w,k)=>CAPP*(1-Math.exp(-((w.lad&&w.lad[k])||0)/CAPP));
const namenDa=w=>new Set([...w.erf.map(e=>falten(e.n)),...w.ideen.map(e=>falten(e.n)),...w.erfNamen,...TECH.map(t=>falten(t.n))]);
const falten=s=>String(s).toLowerCase().replace(/[^a-zäöüß0-9]/g,'');
// Welcher Bereich ist dran? Der am laengsten vernachlaessigte, gewichtet nach Not.
function naechsterBereich(w){const L=w.lager,p=w.npc.length,not={ernaehrung:L.brot<p*2?1.5:.3,gesundheit:w.npc.filter(n=>n.krank).length/p*8,zusammenleben:w.taten.filter(t=>w.t-t.t<TPY*5).length*.25,bauen:w.wunsch?.6:.2,freizeit:.4,glaube:.3,arbeit:.4};
 let b=null,s=-9;for(const k in BEREICH){const l=[...w.erf,...w.ideen].filter(e=>e.b===k),z=l.length?Math.max(...l.map(e=>e.erst||w.t)):-TPY*50,v=(w.t-z)/(TPY*40)+not[k]*.4-l.length*.12+R(w)*.3-(w.ideen.some(e=>e.b===k)?3:0);if(v>s){s=v;b=k}}return b}
// Prueft eine Idee, egal ob von der KI oder vom Spiel. Staerke legt immer das Spiel fest.
function pruefeErf(w,e){if(!e||!JOBZ[e.j])return null;const W=[...new Set(e.wk||[])].filter(k=>WK[k]);e={...e,wk:W.length?W:[wahl(w,berufIdee(w,e.j)[0])]};e.b=bereichVon(e.wk);const n=sauber(String(e.n||'')).replace(/["„“*#]/g,'').trim().slice(0,34);if(n.length<3||namenDa(w).has(falten(n)))return null;
 const wk=[...new Set(e.wk||[])].filter(k=>WK[k]).slice(0,2),pk=[...new Set(e.pk||[])].filter(k=>PK[k]).slice(0,2);if(!wk.length)wk.push(wahl(w,BEREICH[e.b].w));if(!pk.length)pk.push(wahl(w,BEREICH[e.b].p));
 if(pk.includes('erz')&&!w.offen.berg)pk[pk.indexOf('erz')]='holz';if(pk.includes('stein')&&!w.offen.bruch)pk[pk.indexOf('stein')]='holz';
 const x={id:++w.lfd,n,t:sauber(String(e.t||berufIdee(w,e.j)[4])).trim().slice(0,150).replace(/[.\s]+$/,''),b:e.b,j:e.j,fo:0,w:{},p:{},d:2.6+R(w)*1.6,kost:{holz:15+R(w)*30|0},gen:gen(w),q:e.q==='ki'?'ki':'spiel',erst:0,wer:'',lebt:0,v:0};
 wk.forEach((k,i)=>x.w[k]=+((i?.09:.17)+R(w)*.05).toFixed(2));[...new Set(pk)].forEach((k,i)=>x.p[k]=+((i?.05:.09)+R(w)*.04).toFixed(2));if(w.offen.bruch&&R(w)<.5)x.kost.stein=10+R(w)*25|0;
 const g=e.geb&&sauber(String(e.geb)).replace(/["„“*#]/g,'').trim().slice(0,26);if(g&&g.length>2&&!Object.values(TYP).some(t=>falten(t.n)===falten(g))&&!w.erf.some(o=>o.geb&&falten(o.geb.n)===falten(g))){const f=waehleForm(w,g,e.form,x.id);if(f){x.geb={n:g,...f};const k=BAUFORM[f.f].wk;if(k&&!x.w[k])x.w[k]=.08}}return x}
// Jede Idee stammt aus einem Beruf: Nutzen, Vorsilben, Kernwoerter, Gebaeude, Beschreibung (fuer Ideen ohne KI)
const BERUFIDEE={
 bauer:[['ernte','lager'],['Furchen','Saat','Garben','Dresch','Rüben','Hafer'],['egge','sichel','wender','sieb','karren','walze','hacke'],['Dreschtenne','Saatkammer'],'Erleichtert die Arbeit auf dem Feld'],
 baecker:[['brot','freude'],['Teig','Sauer','Knet','Honig','Nuss','Malz'],['trog','zopf','schieber','laib','kringel','zwieback','ofen'],['Backstube','Konditorei'],'Bringt mehr und Besseres aus der Backstube'],
 holz:[['holz','bau'],['Spalt','Stamm','Rücke','Schäl','Harz','Zug'],['keil','säge','schlitten','winde','rampe','haken'],['Köhlerei','Holzlager'],'Holt mehr Holz mit weniger Mühe aus dem Wald'],
 schmied:[['werk','erz'],['Glut','Doppel','Schleif','Stahl','Biege','Niet'],['hammer','zange','esse','feile','amboss','gebläse'],['Gießerei','Schleiferei'],'Lässt besseres Werkzeug entstehen'],
 wirt:[['kontakt','freude','brot'],['Most','Kräuter','Gewürz','Würfel','Stammtisch','Honig'],['fass','krug','eintopf','abend','bier','zapfhahn'],['Brauerei','Mosterei'],'Hält die Gäste länger am Tisch'],
 lehrer:[['lernen','kontakt'],['Rechen','Merk','Schiefer','Buchstaben','Reim','Landkarten'],['tafel','spiel','stab','fibel','kreis','kasten'],['Lesestube','Schreibschule'],'Macht das Lernen leichter'],
 heiler:[['gesund'],['Wickel','Wurzel','Minz','Salben','Schwitz','Moor'],['kur','tee','salbe','verband','bad','pflaster','krücke'],['Apotheke','Kurhaus','Hebammenstube'],'Lindert Leiden und beugt vor'],
 meister:[['sicher','kontakt','handel'],['Rats','Bürger','Amts','Siegel','Boten','Fest'],['buch','glocke','ordnung','tafel','stunde','liste'],['Ratsstube','Poststube'],'Bringt Ordnung in die Geschäfte des Dorfes'],
 tueftler:[['werk','holz','stein','bau'],['Hebel','Kurbel','Feder','Rollen','Zahnrad','Klapp'],['winde','presse','getriebe','uhr','pumpe','greifer','kran'],['Werkhalle','Erfinderstube'],'Ein Gerät, das anderen die Kraft ersetzt'],
 bau:[['bau','waerme'],['Fachwerk','Bogen','Gewölbe','Pfahl','Keller','Giebel'],['gerüst','dach','kran','treppe','fenster','balken'],['Bauhütte','Glashütte'],'Lässt Häuser besser und schneller entstehen'],
 stein:[['stein','bau'],['Mörtel','Ziegel','Quader','Keil','Kalk','Platten'],['meißel','schlitten','mauer','form','brenner','hebel'],['Ziegelei','Kalkbrennerei'],'Macht mehr aus jedem Stein'],
 berg:[['erz','sicher'],['Stollen','Gruben','Schacht','Erz','Kipp','Stütz'],['lampe','winde','lore','hacke','pumpe','leiter'],['Erzwäsche','Schachthaus'],'Bringt mehr Erz sicherer ans Licht'],
 hirte:[['vieh','ernaehr'],['Weide','Schur','Melk','Hüte','Käse','Woll'],['zaun','schere','eimer','pfeife','tränke','stab'],['Käserei','Schäferei'],'Hält die Herde gesund und beisammen'],
 weber:[['waerme','handel'],['Webe','Garn','Färbe','Spinn','Filz','Muster'],['stuhl','rad','kessel','rahmen','decke','schiffchen'],['Färberei','Seilerei'],'Gibt warmes Tuch mit weniger Arbeit'],
 haendler:[['handel','lager'],['Tausch','Waren','Münz','Markt','Zunft','Fracht'],['waage','buch','wagen','stand','schein','kiste'],['Münze','Kontor'],'Bringt Waren leichter zu den Leuten'],
 priester:[['glaube'],['Segens','Ahnen','Kerzen','Glocken','Pilger','Morgen'],['lied','pfad','feuer','kalender','prozession','brunnen'],['Kapelle','Glockenturm','Pilgerherberge'],'Gibt dem Glauben eine neue Form'],
 kuenstler:[['freude','kontakt'],['Schatten','Masken','Tanz','Reim','Puppen','Flöten'],['spiel','bühne','reigen','umzug','lied','posse'],['Musikschule','Puppenbühne'],'Bringt das Publikum zum Staunen'],
 waechter:[['sicher'],['Nacht','Horn','Signal','Runden','Tor','Späh'],['laterne','ruf','turm','plan','glocke','riegel'],['Wachstube','Torhaus'],'Hält Diebe vom Dorf fern'],
 richter:[['sicher','lernen'],['Zeugen','Schieds','Urteils','Schwur','Los','Eid'],['buch','spruch','waage','tafel','stein','siegel'],['Archiv','Schiedsstube'],'Lässt Streit gerechter enden']};
Object.assign(BERUFIDEE,{
 kutscher:[['handel','vieh'],['Zug','Sattel','Huf','Reise','Post','Zügel'],['geschirr','decke','peitsche','laterne','sitz','bremse'],['Poststation'],'Macht das Reisen leichter'],
 schiffer:[['handel','lager'],['Anker','Segel','Ruder','Netz','Lotsen','Hafen'],['winde','tau','boje','karte','kiste','laterne'],['Bootshaus'],'Hilft auf dem Wasser'],
 lok:[['handel','werk'],['Gleis','Weichen','Signal','Schienen','Fahrplan','Kohle'],['hebel','pfeife','uhr','tafel','bremse','schaufel'],['Lokschuppen'],'Hält die Züge pünktlich'],
 fahrer:[['handel','sicher'],['Reifen','Motor','Straßen','Lade','Hupen','Tank'],['heber','plan','rampe','kasten','karte','spiegel'],['Werkstatt'],'Hält den Verkehr am Laufen'],
 pilot:[['sicher','lernen'],['Wolken','Flug','Wetter','Höhen','Wind','Funk'],['karte','messer','uhr','brille','buch','kompass'],['Flugschule'],'Macht das Fliegen sicherer']});
BERUFIDEE.hirte[0]=['vieh','waerme'];
// Neue Berufe leiten ihre Ideen aus dem ab, was sie dem Dorf bringen
const ERTRAGIDEE={fleisch:[['vieh','lager'],['Lock','Pirsch','Räucher','Fell','Fährten','Köder'],['pfeife','netz','kammer','messer','stand','beutel']],korn:[['ernte'],0,0,'bauer'],brot:[['brot'],['Küchen','Pfannen','Kräuter','Schmor','Würz','Pilz'],['topf','mörser','löffel','pastete','suppe','rost']],holz:[['holz'],0,0,'holz'],stein:[['stein'],0,0,'stein'],erz:[['erz'],0,0,'berg'],werk:[['werk'],0,0,'schmied'],medizin:[['gesund'],0,0,'heiler'],milch:[['vieh'],0,0,'hirte'],wolle:[['waerme'],0,0,'weber'],tuch:[['waerme'],0,0,'weber'],freude:[['freude','kontakt'],0,0,'kuenstler'],glaube:[['glaube'],0,0,'priester'],wissen:[['lernen'],0,0,'lehrer'],taler:[['handel'],0,0,'haendler']};
function berufIdee(w,j){if(BERUFIDEE[j])return BERUFIDEE[j];const b=berufVon(w,j),e=ERTRAGIDEE[b?b.e:'freude'],v=e[3]?BERUFIDEE[e[3]]:null;return[e[0],e[1]||v[1],e[2]||v[2],[],`Hilft allen, die als ${b?b.m:'Handwerker'} arbeiten`]}
const bereichVon=wk=>Object.keys(BEREICH).find(b=>BEREICH[b].w[0]===wk[0])||Object.keys(BEREICH).find(b=>BEREICH[b].w.includes(wk[0]))||'arbeit';
const ausuebende=(w,j)=>leute(w,j);
// Welcher ausgeuebte Beruf ist dran? Lange ohne Neues, mehrere Leute, passend zur Not im Dorf.
function naechsterBeruf(w,ohne=[]){const zahl={};for(const n of w.npc)if(n.job&&JOBZ[n.job])zahl[n.job]=(zahl[n.job]||0)+1;const ber=naechsterBereich(w);let b=null,s=-99;
 for(const j in zahl){if(ohne.includes(j))continue;const l=w.erf.filter(e=>e.j===j),z=l.length?Math.max(...l.map(e=>e.erst)):-TPY*30,wk=berufIdee(w,j)[0],v=Math.min(1,(w.t-z)/(TPY*60))+.16*Math.min(4,zahl[j])+(wk.some(k=>BEREICH[ber].w.includes(k))?.45:0)+R(w)*.5-(w.ideen.some(e=>e.j===j)?3:0);if(v>s){s=v;b=j}}return b}
function erzeugeIdee(w){const j=naechsterBeruf(w);if(!j)return;const[W,V,Kw,G,T]=berufIdee(w,j),za=zeitalter(w)[2],da=namenDa(w),kat=(KATALOG[j]||[]).filter(k=>BAUFORM[k].z<=epoche(w)&&!w.erf.some(e=>e.lebt&&e.geb&&e.geb.f===k)&&GL.filter(g=>{const f=formVon(w,g);return f&&f.f===k}).length<1+w.npc.length/500&&!w.ideen.some(e=>e.geb&&e.geb.f===k));
 // Bekannte Bauwerke: beim ersten Mal unter ihrem Namen, spaeter mit Vorsilbe
 if(kat.length&&R(w)<.42)for(let i=0;i<20;i++){const f=wahl(w,kat),F=BAUFORM[f],v=wahl(w,i%2?za:V),n=da.has(falten(F.n))?v+(F.s||F.n).toLowerCase():F.n;if(glatt(F.n).startsWith(glatt(v)))continue;const x=pruefeErf(w,{j,n,t:F.t,wk:[wahl(w,W)],geb:n,form:F.n,q:'spiel'});if(x){w.ideen.push(x);return x}}

 for(let i=0;i<60;i++){const v=R(w)<.4?wahl(w,za):wahl(w,V),k=wahl(w,Kw);let n=v+k;if(i>25)n+=' '+(2+(R(w)*(i>45?90:7)|0));const wk=[wahl(w,W)];if(R(w)<.4)wk.push(wahl(w,W));
  const x=pruefeErf(w,{j,n,t:T,wk,geb:G.length&&R(w)<.3?wahl(w,G):'',q:'spiel'});if(x){w.ideen.push(x);return x}}}
// Der Fortschritt haengt an der Idee, nicht am Kopf: Kollegen koennen weitermachen
const ideeStand=(w,n)=>n.idee?n.idee.e?w.ideen.find(e=>e.id===n.idee.e):w.tech[n.idee.i]:null;
const techFrei=(w,n,i)=>{const t=TECH[i];return t.job===n.job&&!w.tech[i].lebt&&!(t.vor&&!w.tech[TI[t.vor]].lebt)};
const ideeMoeglich=(w,n)=>!!n.job&&(TECH.some((t,i)=>techFrei(w,n,i))||w.genN<genMax(w)&&w.ideen.some(e=>e.j===n.job));
const ideeVon=(w,n)=>n.idee?n.idee.e?w.ideen.find(e=>e.id===n.idee.e):TECH[n.idee.i]:null;
const ideeName=(w,n)=>(ideeVon(w,n)||{n:'etwas Neues'}).n;
function erfinde(w,n,e){w.ideen.splice(w.ideen.indexOf(e),1);e.erst=w.t;e.wer=n.name;e.werId=n.id;e.lebt=1;delete e.fo;delete e.fehlt;e.gen=gen(w);w.erf.push(e);w.erfNamen.push(falten(e.n));if(w.erfNamen.length>500)w.erfNamen.shift();(n.kn??=[]).push(e.id);n.erf++;n.need.sinn=1;merke(w,n,'Erfand: '+e.n,1);fx(n,'idee');w.genN++;w.stat.erf=(w.stat.erf||0)+1;
 for(const m of w.npc)if(m.idee&&m.idee.e===e.id)m.idee=null;
 chronik(w,`Erfindung! ${n.name}, ${beruf(n,w)}, entwickelt: ${e.n}. ${erfWirkung(e)}`,3,[n]);
 const alt=w.erf.filter(x=>x.lebt&&x.b===e.b);if(alt.length>4){const a=alt[0];a.lebt=0;a.alt=1;chronik(w,`${a.n} gilt als überholt, seit es ${e.n} gibt.`,2)}
 const tot=w.erf.filter(x=>!x.lebt);if(tot.length>45){const x=tot.find(x=>!GL.some(g=>g.art==='e'+x.id));if(x)w.erf.splice(w.erf.indexOf(x),1)}}
function tagErf(w){const g=gen(w),L=w.lager,p=w.npc.length;if(g!==w.genI){w.genI=g;w.genN=0}
 const akt=w.erf.filter(e=>e.lebt),ids=new Set(akt.map(e=>e.id)),z={};let erw=0;for(const n of w.npc){if(n.kn&&n.kn.length)n.kn=n.kn.filter(i=>ids.has(i));if(alter(w,n)<14)continue;erw++;if(n.kn)for(const i of n.kn)z[i]=(z[i]||0)+1}
 const schrift=w.npc.some(n=>n.job==='lehrer'&&kann(n,'schrift'));w.bon={};w.lad={};
 for(const e of akt){const c=z[e.id]||0;e.v=+(c/Math.max(1,erw)).toFixed(3);if(schrift&&c)e.arch=1;if(!c&&!e.arch){e.lebt=0;chronik(w,`Wissen verloren: Niemand beherrscht mehr ${e.n}.`,3);continue}
  const h=e.geb?GL.find(x=>x.art==='e'+e.id&&x.fertig):null;e.aus=e.geb&&!h?'Das Gebäude fehlt noch':'';if(e.aus)continue;const v=Math.min(1,e.v*1.6)*(h?1+.2*(h.st-1):1);
  for(const k in e.p)if(L[k]!==undefined){const m=e.p[k]*v*p*.09;if(L[k]<m)e.aus='Es fehlt an '+LN2[k];else L[k]-=m}if(e.aus)continue;
  for(const k in e.w)w.bon[k]=(w.bon[k]||0)+e.w[k]*v;for(const k in e.p)if(L[k]===undefined)w.lad[k]=(w.lad[k]||0)+e.p[k]*v}
 // Stirbt der Beruf aus, verfaellt die Idee nach einem Jahr
 for(const e of[...w.ideen]){if(ausuebende(w,e.j).length){delete e.ohne;continue}e.ohne??=w.t;if(!JOBZ[e.j]||w.t-e.ohne>TPY){w.ideen.splice(w.ideen.indexOf(e),1);if(e.fo>.2)chronik(w,`${e.n} wird nie fertig: Niemand übt den Beruf ${JOBS[e.j]||'dahinter'} mehr aus.`,2)}}
 while(w.ideen.filter(e=>!e.ohne).length<3&&w.ideen.length<8&&erzeugeIdee(w));
 // Keine Generation ohne Neues: zum Ende hin kommt der Geistesblitz, aber nur bei denen, die den Beruf ausueben
 const rest=(g+1)*GENJ-w.t/TPY;if(!w.genN&&rest<4){const e=w.ideen.filter(e=>!e.ohne).sort((a,b)=>b.fo-a.fo)[0];if(e){const n=ausuebende(w,e.j).reduce((a,n)=>{const f=x=>x.gene.klug*x.gene.neugier+(x.skill[e.j]||0)+(x.idee&&x.idee.e===e.id?.5:0);return f(n)>f(a)?n:a});n.idee={e:e.id};e.fo+=.1;if(rest<.6||e.fo>=1){n.idee=null;erfinde(w,n,e);w.stat.blitz=(w.stat.blitz||0)+1}}}}
const LN2={holz:'Holz',stein:'Stein',erz:'Erz',korn:'Korn'};

/* ============ VERGEHEN ============ */
const TAT={diebstahl:'Diebstahl',pruegelei:'Prügelei',betrug:'Betrug',rache:'Rache',steuer:'Steuerhinterziehung',bestechung:'Bestechung'};
let _fu={t:-1};const furcht=w=>{if(_fu.t!==w.t||_fu.w!==w)_fu={t:w.t,w,v:furcht_(w)};return _fu.v};
const furcht_=w=>klemm(.08*w.recht.st+.09*leute(w,'waechter').length+(hat(w,'eigentum')?.15:0)+(hat(w,'strafe_hart')?.22:hat(w,'strafe_mild')?.1:0)+bonus(w,'sicher')*.6,0,.95);
function erwischt(w){return R(w)<.3+.09*leute(w,'waechter').length+bonus(w,'sicher')*.3}
function tat(w,art,t,o){t.ruf=klemm((t.ruf??.6)-.15);t.taten=(t.taten||0)+1;t.letzte=w.t;w.stat.taten=(w.stat.taten||0)+1;const x={t:w.t,art,wer:t.name,id:t.id,opfer:o?o.name:'',urteil:''};w.taten.push(x);if(w.taten.length>30)w.taten.shift();
 if(o){o.rel[t.id]=t.rel[o.id]=+klemm((o.rel[t.id]||0)-.45,-1,1).toFixed(3);merke(w,o,`${TAT[art]} durch ${t.name}`,-.5)}
 for(let i=0;i<5;i++){const m=wahl(w,w.npc);if(m!==t){m.rel[t.id]=t.rel[m.id]=+klemm((t.rel[m.id]||0)-.08,-1,1).toFixed(3)}}
 x.urteil=urteil(w,t,o,art);chronik(w,`${TAT[art]}: ${t.name}${o?` gegen ${o.name}`:''}. ${x.urteil}`,art==='pruegelei'?1:2,[t,o])}
function trennung(w,a,b,grund){a.partner=b.partner=null;a.rel[b.id]=b.rel[a.id]=-.3;for(const[n,m]of[[a,b],[b,a]])merke(w,n,`Trennung von ${m.name}`,-.7);b.home=leerstesHaus(w);chronik(w,`${a.name} und ${b.name} trennen sich${grund?`, ${grund}`:''}.`,2)}
function lasterWahl(w,n,add,a,nacht){const g=n.gene;if(a<16||n.krank||n.haft>w.t)return;const f=furcht(w),pause=n.letzte&&w.t-n.letzte<TPY*1.5?.5:0;
 add('stehlen',.42*g.gier+.2*g.neid+(n.taler<3?.22:0)+last_(w,'neid')*.3+(nacht?.08:0)-.3*f-.22*g.fromm-.12*g.fleiss-.12-pause,g.neid>g.gier?'Gönnt anderen den Reichtum nicht':n.taler<3?'Hat nichts mehr':'Will mehr haben','platz');
 if(n.groll&&N(w,n.groll)&&!nacht)add('raechen',.25+.55*g.jaehzorn-.35*f-.25*g.fromm-pause,`Will es ${N(w,n.groll).name} heimzahlen`,null,n.groll);
 if(a>=18&&n.partner&&g.untreu>.5){let m=null;for(const i in n.rel)if(n.rel[i]>.25&&+i!==n.partner){const x=w.idx[i];if(x&&x!==n&&alter(w,x)>=18&&(n.ori?x.sex===n.sex:x.sex!==n.sex)&&(x.ori?x.sex===n.sex:x.sex!==n.sex)&&!verwandt(n,x)){m=x;break}}if(m)add('heimlich',.75*(g.untreu-.45)+(1-n.need.kontakt)*.2-.2*g.fromm-pause,'Hat ein Geheimnis',null,m.id)}}
function lasterTat(w,n,A){const g=n.gene,q=n.need;
 if(A.k==='stehlen'){const l=w.npc.filter(m=>m!==n&&m.home!==n.home&&m.taler>4&&alter(w,m)>=16);if(!l.length)return;const o=[wahl(w,l),wahl(w,l),wahl(w,l)].reduce((a,b)=>b.taler>a.taler?b:a),b=Math.min(o.taler*.35,4+18*g.gier);n.letzte=w.t;o.taler-=b;n.taler+=b;if(erwischt(w)){o.taler+=Math.min(n.taler,b);n.taler=Math.max(0,n.taler-b);tat(w,'diebstahl',n,o)}else{merke(w,n,'Bestahl heimlich '+o.name,.1);merke(w,o,'Wurde bestohlen',-.4);if(R(w)<.4)chronik(w,`${o.name} wurde bestohlen. Niemand weiß, von wem.`,1)}}
 if(A.k==='raechen'){const o=N(w,A.x);n.letzte=w.t;n.groll=0;if(!o)return;const s=Math.min(o.taler,6);o.taler-=s;o.need.freude=klemm(o.need.freude-.2);q.sinn=klemm(q.sinn+.1);fx(n,'wut');if(erwischt(w))tat(w,'rache',n,o);else merke(w,o,'Jemand hat ihm oder ihr geschadet',-.3)}
 if(A.k==='heimlich'){const m=N(w,A.x),p=n.partner&&N(w,n.partner);if(!m||alter(w,m)<18||alter(w,n)<18)return;n.letzte=w.t;q.freude=klemm(q.freude+.25);q.kontakt=klemm(q.kontakt+.3);
  if(p&&R(w)<.22){p.rel[n.id]=n.rel[p.id]=+klemm((p.rel[n.id]||0)-.55,-1,1).toFixed(3);merke(w,p,`${n.name} war untreu`,-.8);fx(p,'wut');if(p.gene.jaehzorn>.55)p.groll=m.id;if(p.rel[n.id]<.35||R(w)<.35)trennung(w,p,n,'weil ein Geheimnis ans Licht kam');else chronik(w,`${p.name} verzeiht ${n.name} einen Vertrauensbruch.`,1)}}}
