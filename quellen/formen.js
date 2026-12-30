/* ============ BAUFORMEN: wie ein erfundenes Gebaeude aussieht und wer dorthin geht ============ */
// n Name, z frueheste Epoche (Stelle in ZEITALTER), r Erkennung am Namen, wk Nutzen, t Beschreibung, v Besuch (Preis), flach liegt am Boden, zone Aufenthalt der Gaeste
const BAUFORM={
 riesenrad:{n:'Riesenrad',z:3,r:/riesenrad/,wk:'freude',t:'Trägt Gäste hoch über die Dächer',v:2,why:'Will das Dorf von oben sehen'},
 karussell:{n:'Karussell',z:1,r:/karus+el|ringelspiel/,wk:'freude',t:'Holzpferde drehen sich im Kreis',v:1,why:'Will Karussell fahren'},
 tennis:{n:'Tennisplatz',z:1,r:/tennis|federball|schlagball/,wk:'freude',t:'Zwei Leute, ein Netz und viel Ehrgeiz',v:1.5,flach:1,zone:[16,60,58,96],max:4,why:'Will eine Partie Tennis spielen'},
 fussball:{n:'Bolzplatz',z:0,r:/fus+ball|bolz|sportplatz|ballplatz/,wk:'kontakt',t:'Hier wird jeden Tag gekickt',v:0,flach:1,zone:[12,60,56,94],max:8,why:'Will mitkicken'},
 schwimmbad:{n:'Schwimmbad',s:'bad',z:2,r:/schwimm|freibad|hallenbad/,wk:'gesund',t:'Abkühlung und Bewegung für alle',v:1.5,flach:1,nass:1,zone:[10,58,40,90],max:7,why:'Will schwimmen gehen'},
 spielplatz:{n:'Spielplatz',z:0,r:/spielplatz|rutsche|schaukel/,wk:'freude',t:'Rutsche, Schaukel und Sandkasten',v:0,kind:1,zone:[14,96,56,102],max:4,why:'Will auf den Spielplatz'},
 freilicht:{n:'Freilichtbühne',s:'bühne',z:0,r:/freilicht|puppenbuehne|musikschule|konzert|\bbuehne/,wk:'freude',t:'Musik und Theater unter freiem Himmel',v:1.5,zone:[10,98,56,104],max:7,why:'Will die Aufführung sehen'},
 zirkus:{n:'Zirkuszelt',s:'zirkus',z:1,r:/zirkus|manege/,wk:'freude',t:'Gaukler und Artisten unter einer Kuppel aus Tuch',v:2,why:'Will in die Manege schauen'},
 windmuehle:{n:'Windmühle',z:0,r:/windmuehl|windrad/,wk:'brot',t:'Der Wind mahlt das Korn'},
 wassermuehle:{n:'Wassermühle',z:0,r:/wassermuehl|muehle/,wk:'brot',t:'Ein Rad im Bach treibt den Mahlstein'},
 wasserturm:{n:'Wasserturm',z:2,r:/wasserturm|wasserspeicher|zisterne/,wk:'gesund',t:'Hält sauberes Wasser für heiße Tage bereit'},
 fabrik:{n:'Fabrik',z:3,r:/fabrik|manufaktur|giesserei|werkhalle|stahlwerk|huettenwerk/,wk:'werk',t:'Viele Hände und Maschinen unter einem Dach'},
 bahnhof:{n:'Bahnhof',z:3,r:/bahnhof|bahnsteig|haltestelle/,wk:'handel',t:'Treffpunkt für Reisende und Waren'},
 tankstelle:{n:'Tankstelle',z:4,r:/tankstelle|zapfs(ae|a)ule/,wk:'handel',t:'Hier gibt es Treibstoff für neue Maschinen'},
 kraftwerk:{n:'Kraftwerk',z:4,r:/kraftwerk|stromwerk|elektrizit/,wk:'werk',t:'Macht Strom für Werkstätten und Häuser'},
 funkturm:{n:'Funkturm',z:4,r:/funkturm|sendemast|antenne|funkstation|sender/,wk:'sicher',t:'Schickt Nachrichten bis in die Nachbarorte'},
 sternwarte:{n:'Sternwarte',z:2,r:/sternwart|observator|teleskop|planetarium/,wk:'lernen',t:'Ein großes Fernrohr zeigt den Nachthimmel'},
 gewaechshaus:{n:'Gewächshaus',z:2,r:/gewaechshaus|treibhaus|glashaus/,wk:'ernte',t:'Unter Glas wächst auch im Winter etwas'},
 silo:{n:'Getreidesilo',s:'silo',z:0,r:/silo|kornspeicher|saatkammer|dreschtenne|getreidespeicher/,wk:'lager',t:'Hält Korn trocken und mäusefrei'},
 marktstaende:{n:'Marktstände',s:'markt',z:0,r:/marktst|basar|wochenmarkt|kontor/,wk:'handel',t:'Bunte Stände mit Waren aus der Umgebung'},
 brauerei:{n:'Brauerei',z:0,r:/brauerei|mosterei|kelterei|brennerei(?!.*kalk)/,wk:'freude',t:'Aus Korn und Hopfen wird Bier'},
 krankenhaus:{n:'Krankenhaus',z:2,r:/krankenhaus|klinik|spital|hospital|kurhaus/,wk:'gesund',t:'Viele Betten und saubere Räume für Kranke'},
 feuerwache:{n:'Feuerwache',z:1,r:/feuerw|spritzenhaus/,wk:'sicher',t:'Löscht Brände, bevor sie sich ausbreiten'},
 kapelle:{n:'Kapelle',z:0,r:/kapelle|kirche|muenster|\bdom\b|andacht/,wk:'glaube',t:'Ein stiller Ort für die Götter'},
 glockenturm:{n:'Glockenturm',z:0,r:/glockenturm|glockenspiel|uhrturm/,wk:'glaube',t:'Ruft das ganze Dorf zusammen'},
 museum:{n:'Museum',z:2,r:/museum|galerie|ausstellung/,wk:'lernen',t:'Zeigt, was die Vorfahren erfunden haben',v:1,why:'Will die alten Erfindungen sehen'},
 denkmal:{n:'Denkmal',s:'stein',z:0,r:/denkmal|ehrenmal|obelisk|mahnmal/,wk:'kontakt',t:'Erinnert an große Taten'},
 springbrunnen:{n:'Springbrunnen',s:'brunnen',z:1,r:/springbrunn|wasserspiel|fontaene/,wk:'freude',t:'Wasser springt aus Stein',v:0,why:'Will am Brunnen sitzen',zone:[8,100,58,104],max:5},
 park:{n:'Stadtpark',s:'park',z:0,r:/park\b|gruenanlage|biergarten/,wk:'kontakt',t:'Bäume, Bänke und ein Teich',v:0,flach:1,zone:[10,62,56,98],max:6,why:'Will im Park spazieren'},
 teile:{n:'Gebäude',z:0,r:/$^/,wk:'',t:''}};
const BAUTEIL={halle:'Halle',turm:'Turm',kuppel:'Kuppel',schornstein:'Schornstein',vordach:'Vordach'};
Object.assign(FORM.bau,Object.fromEntries(Object.entries(BAUFORM).filter(([k])=>k!=='teile').map(([k,v])=>[k,v.n])));
// Was ein Beruf ohne KI von sich aus baut
const KATALOG={bauer:['gewaechshaus','silo','wassermuehle'],baecker:['windmuehle','wassermuehle'],holz:['wassermuehle','spielplatz'],schmied:['fabrik','kraftwerk'],wirt:['brauerei','fussball','tennis','karussell'],lehrer:['spielplatz','fussball','museum','sternwarte'],heiler:['park','schwimmbad','krankenhaus'],meister:['park','springbrunnen','feuerwache','bahnhof'],tueftler:['windmuehle','karussell','wasserturm','riesenrad','sternwarte','kraftwerk','funkturm'],bau:['wasserturm','schwimmbad','bahnhof'],stein:['denkmal','springbrunnen','museum'],berg:['wasserturm','kraftwerk'],hirte:['windmuehle','silo'],weber:['zirkus','fabrik'],haendler:['marktstaende','bahnhof','tankstelle'],priester:['kapelle','glockenturm'],kuenstler:['freilicht','karussell','zirkus','riesenrad','museum'],waechter:['feuerwache','funkturm'],richter:['denkmal','park']};
const glatt=s=>String(s).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
const epoche=w=>ZEITALTER.indexOf(zeitalter(w));
const formAusName=s=>{const f=glatt(s);for(const k in BAUFORM)if(BAUFORM[k].r.test(f)||k!=='teile'&&f===glatt(BAUFORM[k].n))return k;return null};
const formenFrei=w=>Object.keys(BAUFORM).filter(k=>k!=='teile'&&BAUFORM[k].z<=epoche(w));
function teileAus(s,id){const f=glatt(s),l=Object.keys(BAUTEIL).filter(k=>f.includes(k)&&k!=='halle');if(l.length)return['halle',...l].slice(0,4);
 if(/back|ofen|brenn|giess|koehl|glas|ziegel|kalk|schmelz|kessel|schleif|faerb/.test(f))return['halle','schornstein',...(id%2?['vordach']:[])];if(/wach|tor|signal|schacht|spaeh/.test(f))return['halle','turm'];
 if(/rat|archiv|muenz|schule|kur|apothek|gericht|akadem/.test(f))return['halle','kuppel',...(id%2?['vordach']:[])];if(/laden|konditor|herberg|stube|post/.test(f))return['halle','vordach',...(id%3?[]:['turm'])];
 return[['halle','vordach'],['halle','turm'],['halle','schornstein'],['halle','kuppel'],['halle','turm','vordach']][id%5]}
// Form fuer ein neues Gebaeude. Verraet der Name eine Form, die es in dieser Epoche noch nicht gibt, entsteht kein Gebaeude.
function waehleForm(w,name,wunsch,id,alt=false){const k=formAusName(name);if(k)return alt||BAUFORM[k].z<=epoche(w)?{f:k}:null;const h=wunsch?formAusName(wunsch):null;if(h&&BAUFORM[h].z<=epoche(w))return{f:h};return{f:'teile',t:teileAus(wunsch&&/halle|turm|kuppel|schornstein|vordach/.test(glatt(wunsch))?wunsch:name,id)}}
const heileForm=e=>{const g=e.geb;if(!g||g.f&&Object.hasOwn(BAUFORM,g.f)&&(g.f!=='teile'||Array.isArray(g.t)&&g.t.length<6&&g.t.every(x=>Object.hasOwn(BAUTEIL,x))))return;delete g.t;Object.assign(g,waehleForm(null,g.n,'',+e.id||0,true))};
let _fo={};const formVon=(w,g)=>{if(g.art[0]!=='e'||TYP[g.art])return null;if(_fo.a!==_alle||_fo.w!==w)_fo={a:_alle,w,m:{}};return _fo.m[g.art]??=(e=>e&&e.geb.f?e.geb:false)(typ(w,g.art).erf)};
// Ziele fuer die Freizeit: erfundene Gebaeude und Bauwerke aus Lebenszielen
let _fz={t:-1};
function freizeitOrte(w){const t=w.t/TPH|0;if(_fz.t===t&&_fz.w===w&&_fz.d===w.dinge.length&&_fz.g===w.geb.length)return _fz.l;const l=[];for(const g of GL)if(g.fertig&&!g.um){const f=formVon(w,g);if(f&&BAUFORM[f.f].why)l.push({F:BAUFORM[f.f],o:'t'+g.i,n:g.name,j:typ(w,g.art).erf.j})}
 for(const d of w.dinge)if(d.fertig&&d.art==='bau'&&BAUFORM[d.form]&&BAUFORM[d.form].why)l.push({F:BAUFORM[d.form],o:SPOTS[d.spot].o,x:d.id,n:d.name,wer:d.vonId});_fz={t,w,l,d:w.dinge.length,g:w.geb.length};return l}
function vergnuege(w,n,A){const S=SPOTS[A.s],o=freizeitOrte(w).find(o=>A.x?o.x===A.x:o.o===S.o),q=n.need;n.vg=w.t;if(!o)return;const p=o.F.v*(alter(w,n)<16?.5:1);
 if(p){const z=versorger(w,n);if(!z||z.taler<p){q.freude=klemm(q.freude-.03);return}aus(z,p,'Vergnügen');const b=gebuehr(w,p),l=o.wer?[N(w,o.wer)].filter(Boolean):o.j?leute(w,o.j):[];if(l.length)teile_(w,l,b,'Verkauf');else w.kasse+=b;w.stat.eintritt=+((w.stat.eintritt||0)+p).toFixed(1)}
 q.freude=klemm(q.freude+.45);q.kontakt=klemm(q.kontakt+.12);if(o.F.nass||o.F===BAUFORM.tennis||o.F===BAUFORM.fussball)n.hp=klemm(n.hp+.02);const l=amOrt(w,A.s).filter(m=>m!==n&&m.act&&m.act.s===A.s&&w.idx[m.id]);if(l.length)begegnung(w,n,wahl(w,l))}

/* ---------- Strassenmoebel: stehen am Wegrand, wo kein Grundstueck ist ---------- */
const MOEBEL=[];{const mx=92,my=80,ok=(x,y)=>'gob'.includes(boden[I(x,y)])&&!SPOTS.some(s=>s.x===x&&s.y===y);
 for(const y of ZW)for(const x of SW)if(ok(x-1,y-1))MOEBEL.push({m:'weiser',x:x-1,y:y-1});
 for(const y of ZW)for(let x=4;x<W-4;x++)if(x%7===3&&boden[I(x,y)]==='w'){const o=(x/7|0)%2?y-1:y+2;if(ok(x,o)&&!MOEBEL.some(m=>Math.abs(m.x-x)<3&&Math.abs(m.y-o)<3))MOEBEL.push({m:(x/7|0)%3===1?'bank':'lampe',x,y:o})}
 for(const x of SW)for(let y=8;y<MEER-6;y++)if(y%8===2&&Math.abs(y-GLEIS)>3&&boden[I(x,y)]==='w'){const o=(y/8|0)%2?x-1:x+2;if(ok(o,y)&&!MOEBEL.some(m=>Math.abs(m.x-o)<3&&Math.abs(m.y-y)<3))MOEBEL.push({m:(y/8|0)%4===1?'bank':'lampe',x:o,y})}
 for(const m of MOEBEL){m.d=Math.abs(m.x-mx)+Math.abs(m.y-my);m.g=gebietVon(m.x,m.y)}MOEBEL.sort((a,b)=>a.d-b.d);const z={};for(const m of MOEBEL)m.r=z[m.m]=(z[m.m]||0)+1}
// Wegweiser gibt es von Anfang an, Baenke ab Jahr 10, Laternen ab der Dampfzeit. Jedes Jahr kommen ein paar dazu, von der Mitte aus.
const LAMPJAHR=ZEITALTER[3][1],moebelDa=(w,m)=>w.offen[m.g]&&m.r<=(m.m==='weiser'?999:m.m==='bank'?(w.t/TPY-10)*2:(w.t/TPY-LAMPJAHR)*4+3*(w.t>=LAMPJAHR*TPY));
