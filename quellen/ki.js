/* ============ KI: Anfragen formulieren, Antworten pruefen, Anbieter ansprechen ============ */
const falte=s=>String(s).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
const grad=v=>v>.75?'sehr hoch':v>.58?'hoch':v>.42?'mittel':v>.25?'niedrig':'sehr niedrig';
const laune=m=>m>.7?'glänzend':m>.55?'gut':m>.4?'mäßig':m>.25?'gedrückt':'verzweifelt';
function personText(w,n){const g=GENE.filter(k=>n.gene[k]>.62||n.gene[k]<.35).map(k=>`${GENNAME[k]} ${grad(n.gene[k])}`).slice(0,3);
 return`${n.name}, ${Math.floor(alter(w,n))} Jahre, ${n.job==='gewerbe'?'Gastgeberin'.slice(0,n.sex==='f'?11:9):beruf(n,w)}. ${g.length?g.join(', ')+'. ':''}Stimmung ${laune(stimmung(w,n))}${n.krank?', krank':''}${n.need.satt<.25?', hungrig':''}.${n.ziele[0]?` Will: ${n.ziele.map(z=>z.k==='eigen'?z.txt+(z.teile[z.i]?` (gerade: ${z.teile[z.i].txt||zielText(w,n,z.teile[z.i])})`:''):zielText(w,n,z)).join('; ')}.`:''}${n.titel?` Bekannt als ${n.titel}.`:''}${(n.besitz||[]).length?` Hat errungen: ${n.besitz.slice(-4).map(b=>b.n).join(', ')}.`:''}${n.taler<4&&alter(w,n)>=16?' Hat kaum Geld.':n.taler>200?' Ist wohlhabend.':''}${n.hab&&n.hab.er.length?` Kaufte zuletzt: ${n.hab.er.slice(-2).map(i=>(w.erf.find(e=>e.id===i)||{}).n).filter(Boolean).join(', ')}.`:''}${n.mem.length?` Erinnert sich: ${n.mem.filter(e=>!/Vertrauen verletzt|untreu/.test(e.txt)).slice(-3).map(e=>e.txt).join('; ')}.`:''}`}
function lageText(w){const L=w.lager,p=w.npc.length,l=[ZEITEN[saison(w)]];if(w.duerre>w.t)l.push('es herrscht Dürre');if(w.regen>w.t)l.push('es regnet');if(L.brot<p)l.push('das Brot wird knapp');{const t=['korn','holz','werk','tuch','medizin'].filter(x=>preisVon(w,x)>grundpreis(w,x)*1.5).map(x=>warenName(w,x));if(t.length)l.push('teuer auf dem Markt: '+t.join(', '));const h=w.t%TPD;if(w.markt.kar&&!w.markt.kar.weg&&w.t-w.markt.kar.t<TPD&&h>=KAR_AN&&h<=KAR_AB)l.push('eine Karawane steht am Dorfplatz')}const k=w.npc.filter(n=>n.krank).length;if(k>3)l.push('eine Krankheit geht um');
 for(const d of w.dinge.slice(-3))l.push(d.fertig?(d.art==='bau'?`${d.name} (${FORM.bau[d.form]}) steht im Dorf`:`${d.name} (${FORM.wesen[d.form]}) lebt im Dorf`):d.art==='bau'?'es gibt eine geheimnisvolle Baustelle':'es gibt seltsame Spuren');
 const bs=GL.find(g=>!g.fertig);if(bs&&bs.art!=='laterne')l.push(`${bs.name} wird gebaut`);const ge=w.gesetze.filter(g=>!GES[g.k].ew&&w.t-g.seit<TPY*4).slice(-1)[0];if(ge)l.push(`neues Gesetz: ${GES[ge.k].n}`);if(w.unmut>.35)l.push('viele sind unzufrieden mit der Obrigkeit');const er=w.erf.filter(e=>e.lebt).slice(-1)[0];if(er&&w.t-er.erst<TPY*6)l.push(`neue Erfindung: ${er.n}`);
 const ch=[...w.chron].reverse().find(c=>c.w>2&&w.t-c.t<TPY*2&&/^(Feuer|Ein Sturm|Räuber|Der Fluss|Aufstand|Dürre|Hungersnot|Reisende)/.test(c.txt));if(ch)l.push('vor Kurzem: '+ch.txt);return l.join(', ')}
function promptDialog(w,a,b,zeilen,bisher){const v=a.rel[b.id]||0,bez=a.partner===b.id?'verheiratet':verwandt(a,b)?'nah verwandt':v>.5?'eng befreundet':v>.2?'mögen sich':v>-.1?'kennen sich flüchtig':'zerstritten',jung=alter(w,a)<18||alter(w,b)<18;
 return`Schreibe ein kurzes Gespräch zwischen zwei Menschen in einem kleinen Dorf im Mittelalter.

Person 1: ${personText(w,a)}
Person 2: ${personText(w,b)}
Beziehung: ${bez}.
Lage im Dorf: ${lageText(w)}.
${bisher?`\nBisher gesagt:\n${bisher}\n\nSetze das Gespräch fort, ohne etwas zu wiederholen.\n`:''}
Regeln:
- Genau ${zeilen} Zeilen, abwechselnd, einfaches lebendiges Deutsch, je Zeile höchstens 20 Wörter.
- Jede Person spricht passend zu Alter, Charakter und Stimmung und reagiert auf das zuletzt Gesagte.
- Jugendfrei, keine modernen Dinge.${jung?' Keine Romantik.':''}
- Danach drei Schlusszeilen wie unten.

Format:
${a.name}: ...
${b.name}: ...
WIRKUNG: besser oder gleich oder schlechter
MERKT ${a.name}: was sich diese Person merkt, höchstens 8 Wörter
MERKT ${b.name}: was sich diese Person merkt, höchstens 8 Wörter`}
const putz=s=>sauber(String(s).replace(/<[^>]*>/g,'')).replace(/[*_#`]/g,'').replace(/^["„“\s]+|["„“\s]+$/g,'').replace(/\s+/g,' ').trim();
function leseDialog(t,a,b){const r={zeilen:[],wirk:0,merkt:{}},wer=s=>{const f=falte(putz(s)).trim();return f===falte(a.name)||f==='person 1'?a:f===falte(b.name)||f==='person 2'?b:null};
 for(const z of ohneDenken(t).split('\n')){const m=z.replace(/[*_#]/g,'').match(/^\s*[-–]?\s*([^:]{1,44}):\s*(.+)$/);if(!m)continue;const k=falte(m[1]).trim();
  if(k==='wirkung'){r.wirk=/besser/.test(falte(m[2]))?1:/schlecht/.test(falte(m[2]))?-1:0;continue}
  if(k.startsWith('merkt')){const p=wer(m[1].replace(/^\s*merkt\s*/i,''));if(p){const x=putz(m[2]).slice(0,80);if(x.length>3&&x!=='...')r.merkt[p.id]=x}continue}
  const p=wer(m[1].replace(/\(.*?\)/g,''));if(p){const x=putz(m[2]).slice(0,260);if(x&&x!=='...')r.zeilen.push({id:p.id,name:p.name,t:x})}}
 return r}
const ohneDenken=t=>String(t).replace(/<think>[\s\S]*?(<\/think>|$)/g,'').replace(/<\|channel\|?>[\s\S]*?<\|?channel\|>/g,'');
function wirkeDialog(w,a,b,r){if(!N(w,a.id)||!N(w,b.id)||r.zeilen.length<2)return;const v=klemm((a.rel[b.id]||0)+r.wirk*.1+.02,-1,1);a.rel[b.id]=b.rel[a.id]=+v.toFixed(3);
 for(const[n,m]of[[a,b],[b,a]]){n.need.kontakt=klemm(n.need.kontakt+.15);if(r.merkt[n.id])merke(w,n,`Gespräch mit ${m.name}: ${r.merkt[n.id]}`,r.wirk<0?-.3:.3)}}

const FORMALIAS={drache:/drach|lindwurm|wyvern/,vogel:/vogel|greif|adler|phoenix|eule|rabe|taube/,vierbeiner:/pferd|einhorn|wolf|woelf|hund|katze|baer|loewe|hirsch|kuh|schaf|tier|vierbein|fuchs/,schlange:/schlange|wurm|drachenwurm/,geist:/geist|gespenst|engel|\bfee|\belfe/,riese:/riese|troll|golem|ritter|held|zwerg/,fisch:/fisch|wal\b|hai\b|nixe|karpfen/,turm:/turm|burg|schloss|kirche|leuchtturm|tempel/,statue:/statue|denkmal|standbild/,baum:/baum|eiche|wald/,garten:/garten|blume|park|beet/,schiff:/schiff|boot|floss/,tor:/\btor\b|bruecke|bogen|mauer|portal/,haus:/haus|huette|schule|laden|zelt|muehle|bibliothek/};
function errateForm(t){const f=falte(t),b=formAusName(t);if(b&&b!=='park')return b;for(const k in FORMALIAS)if(k==='turm'&&b)return b;else if(FORMALIAS[k].test(f)||f.includes(k))return k;return null}
const artVon=f=>FORM.wesen[f]?'wesen':'bau';
function errateErg(txt){const f=errateForm(txt)||'statue';return pruefeErg({art:artVon(f),form:f,gr:/klein/.test(falte(txt))?1:/gross|riesig|maechtig/.test(falte(txt))||f==='drache'?3:2,zug:f==='drache'?['fluegel']:/einhorn/.test(falte(txt))?['hoerner']:[],name:FORM[artVon(f)][f],wirk:'freude'})}
/* ---------- Eigene Ziele: erst bewerten, dann Schritte frei erfinden, spaeter anpassen ---------- */
const RATEORT=[['berg',/\berz|\bberg|mine|hoehle|gipfel/],['bruch',/steinbruch|\bstein|fels/],['amboss',/schmied|amboss|eisen|klinge/],['saege',/saege|schnitz|bretter|holz bearbeit|bogen bau/],['teich',/teich|schwimm|angel/],['ufer',/fluss|ufer|bach|boot|fisch/],['garten',/kraeut|garten|blume|pflanz/],['weide',/weide|schaf|kuh|pferd|reit/],['feld',/feld|acker|korn|saen|ernte/],['tempel',/tempel/],['schrein',/schrein|bet|gebet|goett|segen|opfer/],['bibliothek',/bibliothek|buch|schrift|lesen lern/],['schule',/schule|lern|unterricht|lehr/],['wirtshaus',/wirt|trink|fest|erzaehl/],['rathaus',/rathaus|buergermeister|antrag|recht/],['baeckerei',/back|brot|teig|kuchen/],['theater',/theater|auftritt|buehne|tanz|sing|musik/],['markt',/markt|verkauf|handel/],['heiler',/heil|krank|trank|salbe/],['zuhause',/zuhause|daheim|naeh/],['wald',/wald|spur|faehrte|jaeg|jag|wild|baum|holz|pilz|drach|tier|hirsch/]];
const rateOrt=t=>{const f=falte(t);return(RATEORT.find(([,r])=>r.test(f))||['platz'])[0]};
const RATEGABE=[['fromm',/bet|goett|segen|opfer|heilig/],['robust',/jaeg|jag|erleg|kaempf|kletter|trag|mut|zaehm|reit|wander|schwimm|besieg|suchen/],['gesellig',/ueberzeug|freund|gewinn.*(hilfe|vertrau)|red|auftritt|sing|fest|verkauf|hilfe/],['neugier',/spur|erkund|beobacht|entdeck|such|probier|forsch/],['klug',/lern|les|plan|zeichn|berechn|studier|versteh|rezept/]];
const rateGabe=t=>{const f=falte(t);return(RATEGABE.find(([,r])=>r.test(f))||['fleiss'])[0]};
const sucheIn=(o,t,nam=x=>Array.isArray(x)?x[0]:x)=>{const f=falte(t||'').trim();if(f.length<2)return null;const K=Object.keys(o);return K.find(k=>f===k||f===falte(nam(o[k])))||K.filter(k=>f.includes(falte(nam(o[k])))||f.includes(k)).sort((a,b)=>f.indexOf(falte(nam(o[a])))-f.indexOf(falte(nam(o[b]))))[0]||null};
const zeileKV=z=>{const m=z.replace(/[*_`#]/g,'').replace(/^\s*(?:[-–•]|\d+[.)])\s*/,'').match(/^\s*([A-Za-zÄÖÜäöüß]+)\s*\d*\s*[:|=]\s*(.*)$/);return m?[falte(m[1]),putz(m[2])]:null};
const nichts=s=>!s||/^(-+|\.+|nichts|kein\w*|ohne|niemand|leer|\(.*\))$/i.test(s.trim());
const personZiel=(w,n)=>`${personText(w,n)} ${GUTE.map(k=>`${GENNAME[k]} ${Math.round(n.gene[k]*100)}`).join(', ')}.`;

function promptArt(w,n,txt){return`Du bewertest ein Lebensziel in einem Dorf-Spiel im Mittelalter. Fantastische Ziele sind erlaubt.

ZIEL: ${txt}
PERSON: ${personZiel(w,n)}

Was steht am Ende dieses Ziels?
BERUF = die Person übt danach einen Beruf aus, zum Beispiel Köchin oder Imker werden.
WESEN = ein Tier oder Fabelwesen lebt danach im Dorf.
BAU = ein Bauwerk steht danach im Dorf.
TITEL = die Person selbst hat etwas geschafft oder ist dafür bekannt.

Antworte nur mit diesen Zeilen auf Deutsch:
ART: BERUF oder WESEN oder BAU oder TITEL
MACHBAR: ja oder teilweise oder nein
EIGNUNG: Zahl von 1 bis 10
GRUND: ein kurzer Satz über diese Person und dieses Ziel
NAME: bei BERUF die ${n.sex==='f'?'weibliche':'männliche'} Form, sonst ein Eigenname oder der Titel
ORT: wo der Beruf ausgeübt wird (${stellen(w).map(o=>STELLE[o][0]).join(', ')})
ERTRAG: was der Beruf bringt (${Object.values(ERTRAG).join(', ')})
FORM: nur bei WESEN oder BAU (${[...Object.values(FORM.wesen),...Object.values(FORM.bau)].join(', ')})
MERKMALE: nur bei WESEN oder BAU (${Object.values(ZUG).join(', ')} oder keine)`}

const BERUFWORT=/(?:^|\s)(?:will\s+|moechte\s+)?(?:eine?\s+)?(?:\w+e[rs]?\s+)?([\wäöüÄÖÜß-]{3,24})\s+(?:werden|sein)\b/i;
function leseArt(w,n,txt,antwort){const r={machbar:'',eignung:0,grund:'',ende:null,erg:null},o={};for(const z of ohneDenken(antwort).split('\n')){const k=zeileKV(z);if(k&&!(k[0]in o))o[k[0]]=k[1]}
 let a=falte(o.art||'');r.machbar=(falte(o.machbar||'').match(/ja|teilweise|nein/)||[''])[0];r.eignung=klemm(+(o.eignung||'').match(/\d+/)?.[0]||0,0,10);r.grund=(o.grund||'').slice(0,180);
 const ft=falte(txt),bw=ft.match(BERUFWORT),nam=nichts(o.name)?'':o.name.split(/[,/(]/)[0].trim().slice(0,28);
 // Das Ziel selbst entscheidet, wenn die Antwort fehlt oder ihm klar widerspricht
 const wort=bw&&!errateForm(bw[1])&&/(in|er|or|ist|wirt|hirt|arzt|koch|mann|frau|schmied|bauer|hexe|nonne|amme|magd|moench)$/.test(bw[1])&&!/besser|groesser|schoener|reicher|staerker|beruehmter|sicher/.test(bw[1]);
 let t=/beruf/.test(a)?'beruf':/wesen/.test(a)?'wesen':/\bbau/.test(a)?'bau':/titel/.test(a)?'titel':'';if(wort)t='beruf';if(!t)t=errateForm(txt)?artVon(errateForm(txt)):'titel';
 if(t==='beruf'){const roh=wort?(txt.match(BERUFWORT)||[])[1]:nam;const f=n.sex==='f';r.ende=pruefeEnde(w,{k:'beruf',[f?'f':'m']:roh,[f?'m':'f']:'',o:sucheIn(STELLE,o.ort)||rateOrt(txt),e:sucheIn(ERTRAG,o.ertrag,x=>x)||rateErtrag(txt),g:rateGabe(txt)})}
 if(t==='wesen'||t==='bau'){let f=errateForm(txt);if(!f||artVon(f)!==t){const g=errateForm(o.form||'')||errateForm(o.name||'');if(g)f=g}if(!f)f=t==='bau'?'haus':'vierbeiner';r.erg=pruefeErg({art:artVon(f),form:f,gr:/klein/.test(ft)?1:/gross|riesig|maechtig/.test(ft)||f==='drache'?3:2,zug:(o.merkmale||'').split(/[,/ ]+/).map(x=>sucheIn(ZUG,x)).filter(Boolean),name:nam||'',wirk:/schutz|wach|mauer|burg/.test(ft)?'schutz':/tempel|kirche|engel|goett/.test(ft)?'glaube':'freude'})}
 if(!r.ende&&!r.erg)r.ende=pruefeEnde(w,{k:'titel',t:nam&&!falte(nam).includes(falte(n.name))?nam:rateTitel(n,txt)});
 return r}
const rateErtrag=t=>{const f=falte(t);return([['fleisch',/jaeg|jag|fisch|metzg|fleisch/],['brot',/baeck|koch|koech|kuech|pilz/],['korn',/bauer|muell/],['medizin',/heil|arzt|kraeut|hebamme|apothek/],['werk',/schmied|zimmer|schrein|tischl|handwerk/],['tuch',/schneid|naeh|schust/],['wissen',/gelehrt|stern|forsch|schreib|karto/],['glaube',/priest|prophet|moench|nonne|seher/],['taler',/haendl|kauf/],['holz',/foerst/]].find(([,r])=>r.test(f))||['freude'])[0]};
const rateTitel=n=>n.sex==='f'?'die Beharrliche':'der Beharrliche';
const endeText=(w,n,z)=>z.ende?.k==='beruf'?`arbeitet als ${n.sex==='f'?z.ende.f:z.ende.m} (Ort: ${STELLE[z.ende.o][0]})`:z.ende?.k==='titel'?`ist bekannt als ${z.ende.t}`:z.erg?(z.erg.art==='wesen'?`${z.erg.name} (${FORM.wesen[z.erg.form]}) lebt im Dorf`:`${z.erg.name} (${FORM.bau[z.erg.form]}) steht im Dorf`):'hat das Ziel erreicht';

function bekannte(w,n){const a=alter(w,n);return w.npc.filter(m=>m!==n&&(alter(w,m)>=18)===(a>=18)).sort((x,y)=>(n.rel[y.id]||0)-(n.rel[x.id]||0)).slice(0,6)}
const SCHRITTFORMAT=`SCHRITT: was die Person tut, 2 bis 6 Wörter
ORT: ein Ort aus der Liste
HILFT: eine Eigenschaft aus der Liste
ANZAHL: wie oft es gelingen muss, 1 bis 5
BRAUCHT: was sie dafür aus früheren Schritten braucht, oder nichts
BRINGT: was sie dadurch gewinnt, 1 bis 3 Wörter (Gegenstand, Wissen oder Hilfe)
PECH: was beim Scheitern passiert, höchstens 10 Wörter`;
const BSP=[['Will die größte Glocke gießen',`SCHRITT: Den richtigen Lehm finden
ORT: Teich
HILFT: Neugier
ANZAHL: 2
BRAUCHT: nichts
BRINGT: Formlehm
PECH: Der Lehm ist voller Kiesel

SCHRITT: Eine Glockenform brennen
ORT: Schmiede
HILFT: Fleiß
ANZAHL: 3
BRAUCHT: Formlehm
BRINGT: Glockenform
PECH: Die Form bekommt Risse`],['Will Imker werden',`SCHRITT: Einen Bienenschwarm aufspüren
ORT: Wald
HILFT: Neugier
ANZAHL: 2
BRAUCHT: nichts
BRINGT: Bienenschwarm
PECH: Die Bienen stechen und fliegen davon

SCHRITT: Einen Korb für die Bienen flechten
ORT: Dorfplatz
HILFT: Fleiß
ANZAHL: 3
BRAUCHT: Bienenschwarm
BRINGT: Bienenkorb
PECH: Der Korb fällt auseinander`]];
const bsp=t=>BSP[/glock|giess/i.test(falte(t))?1:0];
const planListen=(w,n)=>`Orte: ${stellen(w).map(o=>STELLE[o][0]).join(', ')}
Eigenschaften: ${GUTE.map(k=>GENNAME[k]).join(', ')}
Personen, die helfen können: ${bekannte(w,n).map(m=>m.name).join(', ')||'niemand'} (nur wenn nötig, dann als Zeile PERSON: Name)`;
function promptSchritte(w,n,z,fehler=''){const b=bsp(z.txt);return`Du erfindest einen Weg zu einem Lebensziel in einem Dorf-Spiel im Mittelalter. Jugendfrei.

ZIEL: ${z.txt}
AM ENDE: ${n.name} ${endeText(w,n,z)}.
PERSON: ${personZiel(w,n)}${(n.besitz||[]).length?`\nHAT SCHON: ${n.besitz.map(b=>b.n).join(', ')}`:''}

Erfinde 3 bis 5 Schritte, die genau zu diesem Ziel gehören.
- Jeder Schritt ist eine konkrete Tat und bringt der Person etwas Neues.
- Spätere Schritte brauchen, was frühere gebracht haben. BRAUCHT nennt es mit genau demselben Wort wie BRINGT.
- Der letzte Schritt erreicht das Ziel.
${planListen(w,n)}

Format je Schritt:
${SCHRITTFORMAT}

Beispiel für ein anderes Ziel ("${b[0]}"), nur der Anfang:
${b[1]}
${fehler?`\nDein letzter Versuch hatte einen Fehler: ${fehler}\n`:''}
Antworte nur mit den Schritten für "${z.txt}", auf Deutsch. Übernimm nichts aus dem Beispiel.`}
function promptWeiter(w,n,z,max){const f=z.teile.slice(0,z.i),r=z.teile.slice(z.i);return`Ein Dorf-Spiel im Mittelalter. ${n.name} verfolgt ein Lebensziel. Passe den restlichen Plan an das an, was passiert ist. Jugendfrei.

ZIEL: ${z.txt}
AM ENDE: ${n.name} ${endeText(w,n,z)}.
PERSON: ${personZiel(w,n)}
GESCHAFFT: ${f.map(p=>p.txt).join('; ')||'noch nichts'}
HAT JETZT: ${(n.besitz||[]).map(b=>b.n).join(', ')||'nichts Besonderes'}
ZULETZT: ${z.letzt||'nichts'}
LAGE IM DORF: ${lageText(w)}
BISHERIGER PLAN: ${r.map(p=>p.txt).join('; ')}

${z.neu==='pech'?'Der erste Schritt im Plan klappt so nicht. Erfinde einen anderen Weg.':'Prüfe, ob der Plan noch passt, und nutze, was die Person jetzt hat.'} Schreibe ${max===1?'genau einen letzten Schritt':`1 bis ${max} Schritte`}. Der letzte erreicht das Ziel.
BRAUCHT darf nur nennen, was die Person hat oder ein früherer Schritt bringt, mit genau demselben Wort.
${planListen(w,n)}

Format je Schritt:
${SCHRITTFORMAT}

Antworte nur mit den Schritten, auf Deutsch.`}
const ohneArtikel=s=>gross(s.replace(/^(der|die|das|den|dem|ein|eine|einen|einem|einer|seine?n?|ihre?n?)\s+/i,'').replace(/\.+$/,'').trim());
function leseSchritte(w,n,antwort,ziel='',a=alter(w,n)){const roh=[];let s=null,offen_=false;const bs=falte(BSP.map(b=>b[1]).join('\n')).split('\n').filter(z=>z.startsWith('schritt')).map(z=>z.slice(9)),nam=bekannte(w,n);
 for(const z of ohneDenken(antwort).split('\n')){const k=zeileKV(z);if(!k){const t=putz(z.replace(/^\s*(?:[-–•]|\d+[.)])\s*/,''));if(offen_&&t.length>2&&t.length<90){s.txt=t;offen_=false}else if(/^\s*[*#]*\s*schritt\s*\d*\s*[*#]*$/i.test(z)){roh.push(s={});offen_=true}continue}
  if(/^(schritt|teilziel)$/.test(k[0])){roh.push(s={txt:k[1]});offen_=!k[1];continue}if(!s)continue;offen_=false;const x={ort:'o',hilft:'g',eigenschaft:'g',anzahl:'m',braucht:'b',bringt:'gew',pech:'pech',person:'p'}[k[0]];if(x&&!(x in s))s[x]=k[1]}
 const l=[];for(const p of roh){if(!p.txt||bs.includes(falte(p.txt)))continue;const h=nichts(p.p)?null:nam.find(m=>falte(p.p).split(/[^a-z]+/).includes(falte(m.name)));
  const q=pruefeTeil(w,n,{k:'frei',txt:gross(p.txt),o:sucheIn(STELLE,p.o)||rateOrt(p.txt),g:sucheIn(Object.fromEntries(GUTE.map(k=>[k,GENNAME[k]])),p.g,x=>x)||rateGabe(p.txt),m:Math.min(5,+(p.m||'').match(/\d+/)?.[0]||2),b:nichts(p.b)?[]:p.b.split(/,|;|\s+und\s+/).map(b=>b.trim()).filter(b=>!nichts(b)).map(ohneArtikel),gew:nichts(p.gew)?'':ohneArtikel(p.gew.split(/[.,;]/)[0].trim()),pech:nichts(p.pech)?'':p.pech,p:h?h.id:undefined},a);
  if(q&&!l.some(x=>gleich(x.txt,q.txt)))l.push(q)}
 return l.slice(0,6)}
// Sagt, was an einem Plan nicht stimmt. Leerer Text heisst: in Ordnung.
function planFehler(n,teile,ab=0,min=3){const neu=teile.slice(ab);if(neu.length<min)return`Es kamen nur ${neu.length} brauchbare Schritte.`;const l=planLuecken(n,teile,ab);if(l.length)return`Der Schritt "${l[0][0].txt}" braucht "${l[0][1]}", aber kein früherer Schritt bringt das.`;if(ab===0&&!planVerbunden(teile))return'Kein Schritt braucht etwas aus einem früheren Schritt.';if(neu.slice(0,-1).some(p=>!p.gew))return'Bei einem Schritt fehlt die Zeile BRINGT.';return''}
function reparierePlan(n,teile){flickePlan(n,teile);if(!planVerbunden(teile)){const l=teile.at(-1),v=teile.slice(0,-1).reverse().find(p=>p.gew);if(v)l.b=[v.gew]}return teile}
/* Zwei kurze Anfragen, bei einem Bruch im Plan genau eine Nachfrage */
async function planeZiel(w,n,txt,melde=()=>{},gilt=()=>true){melde('Schritt 1 von 2: Das Ziel wird bewertet …');const r=leseArt(w,n,txt,await frageKI(promptArt(w,n,txt),{max:260}).catch(e=>{if(e.leer)return'';throw e}));if(!gilt())throw Error('abbruch');
 const z={txt,ende:r.ende,erg:r.erg},hole=async(f,k)=>{const t=await frageKI(promptSchritte(w,n,z,f),{max:700,onText:t=>{const c=(t.match(/SCHRITT/gi)||[]).length;melde(`${k} ${c?`${c} ${c===1?'Schritt':'Schritte'} bisher …`:'Der Weg wird erfunden …'}`)}});return leseSchritte(w,n,t,txt)};
 let l=await hole('','Schritt 2 von 2:'),f=planFehler(n,l);if(!gilt())throw Error('abbruch');if(f){melde('Der Plan passt noch nicht zusammen, die KI bessert nach …');let l2=[];try{l2=await hole(f,'Nachbesserung:')}catch(e){if(!e.klar||!l.length)throw e}if(!planFehler(n,l2)||l2.length>=3&&l.length<3||l2.length>=l.length&&planLuecken(n,l2).length<planLuecken(n,l).length)l=l2}
 return{...r,teile:reparierePlan(n,l)}}
async function passeAn(w,n,z){const max=klemm(z.teile.length-z.i+1,1,Math.max(1,Math.min(4,8-z.i))),i0=z.i,art=z.neu,l=leseSchritte(w,n,await frageKI(promptWeiter(w,n,z,max),{max:560}),z.txt).slice(0,max);
 if(!N(w,n.id)||!n.ziele.includes(z)||z.i!==i0||!z.teile[i0])return false;z.neu=0;if(!l.length)return false;
 // Ein schon begonnener Schritt bleibt stehen, ausser er ist gescheitert
 const ab=art==='pech'||!z.teile[i0].v?i0:i0+1;let neu=l;if(ab>i0&&gleich(l[0].txt,z.teile[i0].txt))neu=l.slice(1);if(!neu.length)return false;const vorher=z.teile.slice(i0).map(p=>p.txt).join();const alle_=reparierePlan(n,[...z.teile.slice(0,ab),...neu].slice(0,9));z.teile=alle_;return alle_.slice(i0).map(p=>p.txt).join()!==vorher}

function promptErf(w){const L=w.lager,p=w.npc.length,z=zeitalter(w)[0],not=[];if(L.brot<p*1.5)not.push('zu wenig Brot');if(L.holz<120)not.push('zu wenig Holz');if(L.stein<40)not.push('zu wenig Stein');if(L.werk<15)not.push('zu wenig Werkzeug');if(w.npc.filter(n=>n.krank).length>3)not.push('viele Kranke');if(w.taten.filter(t=>w.t-t.t<TPY*4).length>2)not.push('viele Vergehen');if(w.unmut>.3)not.push('Unmut im Volk');
 const j1=naechsterBeruf(w),j2=naechsterBeruf(w,[j1]),J=[j1,j2].filter(Boolean),alt=[...w.erf.filter(e=>e.lebt),...w.ideen].slice(-14).map(e=>e.n).join(', ');
 const zeig=j=>{const l=ausuebende(w,j),b=berufVon(w,j),o=jobOrt(w,l[0],j),s=ortText(w,j,o),da=w.erf.filter(e=>e.j===j).slice(-3).map(e=>e.n);return`- ${JOBS[j]}: ${l.length} ${l.length===1?'Person':'Personen'}, Arbeitsort ${s}${b?`, bringt dem Dorf ${ERTRAG[b.e]}`:''}.${da.length?` Aus diesem Beruf gibt es schon: ${da.join(', ')}.`:''}`};
 const bs=J.includes('wirt')?`ERFINDUNG | ${JOBS.bauer} | Vogelklapper | Der Wind schlägt Hölzer zusammen und hält Krähen vom Korn fern. | ernte | laerm | keins | keine`:`ERFINDUNG | ${JOBS.wirt} | Murmeltresen | Kugeln rollen durch Rinnen im Tresen, die schnellste gewinnt ein Bier. | freude, kontakt | laerm | keins | keine`;
 return`Du erfindest Neues für ein kleines Dorf in einem Aufbauspiel. Zeitalter: ${z}. Einwohner: ${p}. Probleme: ${not.join(', ')||'keine großen'}.

Diese Berufe denken gerade über Verbesserungen nach:
${J.map(zeig).join('\n')}

Schon bekannt: ${alt||'fast nichts'}.

Denke dir ${J.length===2?'zwei neue, originelle Erfindungen aus, für jeden der beiden Berufe eine':'eine neue, originelle Erfindung für diesen Beruf aus'}. Jede Erfindung muss aus der täglichen Arbeit dieses Berufs entstehen: ein Werkzeug, ein Verfahren, ein Erzeugnis oder eine Regel, die genau diese Leute brauchen. Sie passt zum Zeitalter, ist konkret und jugendfrei. Keine Waffen.

Mögliche Nutzen: ${Object.keys(WK).join(', ')}
Mögliche Nachteile: ${Object.keys(PK).join(', ')}
Etwa jede zweite Erfindung darf ein eigenes Gebäude haben. Mögliche Bauformen dafür: ${formenFrei(w).map(k=>BAUFORM[k].n).join(', ')}. Passt keine, nenne Teile, zum Beispiel Halle mit Turm, Kuppel, Schornstein oder Vordach.

Format, je Erfindung eine Zeile:
ERFINDUNG | Beruf | Name | Beschreibung in höchstens 14 Wörtern | Nutzen | Nachteil | neues Gebäude oder keins | Bauform oder keine

Beispiel:
${bs}

Antworte nur mit ${J.length===2?'genau zwei solchen Zeilen':'genau einer solchen Zeile'} auf Deutsch, für ${J.map(j=>JOBS[j]).join(' und ')}. Nimm nicht das Beispiel.`}
function ortText(w,j,o){const b=berufVon(w,j);if(b)return STELLE[b.o][0];if(ORTE[o])return ORTE[o];if(o==='bruch'||o==='berg'||o==='weide')return STELLE[o][0];const g=/^t\d+$/.test(o)&&GEB[+o.slice(1)];return g?g.name:'Dorf'}
// Nur Berufe, die gerade jemand ausuebt. Weibliche Form und Mehrzahl zaehlen auch.
function leseBeruf(w,s){const f=falte(s||'').replace(/[^a-z]/g,'');if(f.length<3)return null;const l=Object.keys(JOBZ).filter(j=>w.npc.some(n=>n.job===j)),fo=j=>[JOBS[j],JOBSF[j]].map(x=>falte(x).replace(/[^a-z]/g,''));
 return l.find(j=>fo(j).includes(f))||l.filter(j=>fo(j).some(x=>f.startsWith(x))).sort((a,b)=>fo(b)[0].length-fo(a)[0].length)[0]||null}
function leseErf(w,t){const r=[],li=(s,o)=>falte(s||'').split(/[^a-z]+/).filter(x=>o[x]);
 for(const z of ohneDenken(t).split('\n')){const p=z.replace(/[*_`#]/g,'').replace(/^\s*(?:[-–•]|\d+[.)])\s*/,'').replace(/^\s*ERFINDUNG\s*\d*\s*:/i,'ERFINDUNG |').split(/\s*\|\s*/).map(x=>x.trim());if(!/^erfindung/i.test(p[0]))continue;const j=leseBeruf(w,p[1]);if(!j||!p[2]||/^(murmeltresen|vogelklapper)$/i.test(p[2]))continue;const g=putz(p[6]||'');r.push({j,n:putz(p[2]),t:putz(p[3]||''),wk:li(p[4],WK),pk:li(p[5],PK),geb:/^(kein|-|nein|ohne)/i.test(g)?'':g,form:/^(kein|-|nein|ohne)/i.test(p[7]||'')?'':putz(p[7]||'').slice(0,60),q:'ki'})}return r.slice(0,3)}
const promptGesetz=(w,k)=>`In einem kleinen Dorf wurde ein Gesetz beschlossen: ${GES[k].n}. Inhalt: ${GES[k].t}. Formuliere dieses Gesetz in genau einem feierlichen, leicht altertümlichen Satz auf Deutsch mit höchstens 25 Wörtern. Ändere den Inhalt nicht. Antworte nur mit dem Satz.`;

/* ---------- Anbieter. Jeder liefert den ganzen Text und meldet unterwegs den Zwischenstand. ---------- */
const FASSUNG='artefakt';
const KI_NAMEN={aus:'Keine KI',homedroid:'Homedroid',perchance:'Perchance',claude:'Claude'};
const KI_WAHL={artefakt:['aus','claude'],homedroid:['aus','homedroid'],perchance:['aus','perchance']}[FASSUNG];
const ki={art:{artefakt:'aus',homedroid:'homedroid',perchance:'perchance'}[FASSUNG],url:'',key:'',modell:'',zeilen:6,live:false,auto:true};
const KIKEY='goetterdorf-ki';
try{const d=JSON.parse(localStorage.getItem(KIKEY));if(d)for(const k in ki)if(typeof d[k]===typeof ki[k])ki[k]=d[k];if(!KI_WAHL.includes(ki.art))ki.art='aus'}catch{}
if(FASSUNG==='perchance'&&location.hostname.endsWith('github.io'))ki.art='aus'; // direkt auf GitHub Pages gibt es keine KI
const kiSichern=()=>{try{localStorage.setItem(KIKEY,JSON.stringify(ki))}catch{}};
const kiFehler=t=>Object.assign(Error(t),{klar:t});
const kiAdresse=()=>((FASSUNG==='homedroid'&&location.protocol.startsWith('http')&&/:8090\b/.test(ki.url)?'':ki.url.trim())||(location.protocol.startsWith('http')?location.origin+'/v1':'http://127.0.0.1:8090/v1')).replace(/\/+$/,'');
const ANBIETER={
async homedroid(prompt,{onText,signal,max}){const u=kiAdresse(),kopf={'Content-Type':'application/json'};if(ki.key.trim())kopf.Authorization='Bearer '+ki.key.trim();
 const hole=async(p,o)=>{let r;try{r=await fetch(u+p,{...o,headers:kopf,signal})}catch(e){if(signal?.aborted)throw e;let da=false;try{await fetch(u+'/models',{mode:'no-cors'});da=true}catch{}
   throw kiFehler(da?'Der KI-Server antwortet, lässt aber keine Anfragen von Webseiten zu. Öffne das Spiel über die Götterdorf-App auf Homedroid, nicht über den www-Ordner.':`Keine Verbindung zu ${u}. Läuft Homedroid und stimmt die Adresse?`)}
  if(r.ok)return r;let t='';try{const j=await r.json();t=typeof j.error==='string'?j.error:j.error?.message||''}catch{}
  throw kiFehler({401:/wrong/i.test(t)?'Der Schlüssel stimmt nicht.':'Der Schlüssel fehlt. Du findest ihn in Homedroid unter AI.',404:/model/i.test(t)?'Dieses Modell gibt es nicht. Lass das Feld Modell leer.':'Unter dieser Adresse gibt es keine KI. Öffne das Spiel über die Götterdorf-App auf Homedroid.',429:'Zu viele Versuche mit falschem Schlüssel. Bitte einige Minuten warten.',503:'In Homedroid läuft noch kein Modell. Lade und starte eines unter AI.',502:'Homedroid erreicht das Modell nicht. Vielleicht lädt es noch.'}[r.status]||`Fehler ${r.status} vom KI-Server. ${sauber(t).slice(0,140)}`)};
 let modell=ki.modell.trim();if(!modell){const l=((await(await hole('/models')).json()).data||[]).map(m=>m.id);modell=l.find(m=>m.startsWith('local/'))||l[0];if(!modell)throw kiFehler('In Homedroid ist kein Modell eingerichtet. Lade eines unter AI, zum Beispiel Gemma 4 E2B.')}
 const r=await hole('/chat/completions',{method:'POST',body:JSON.stringify({model:modell,stream:true,max_tokens:max,temperature:.8,chat_template_kwargs:{enable_thinking:false},messages:[{role:'user',content:prompt}]})});
 if(!/event-stream/.test(r.headers.get('content-type')||'')){const j=await r.json(),t=j.choices?.[0]?.message?.content||'';onText?.(t);return t}
 const le=r.body.getReader(),de=new TextDecoder;let puf='',t='';for(;;){const{done,value}=await le.read();if(done)break;puf+=de.decode(value,{stream:true});const zl=puf.split('\n');puf=zl.pop();for(const z of zl){if(!z.startsWith('data:'))continue;const d=z.slice(5).trim();if(d==='[DONE]')continue;let j;try{j=JSON.parse(d)}catch{continue}if(j.error)throw kiFehler('Das Modell meldet: '+sauber(String(j.error.message||j.error)).slice(0,140));const c=j.choices?.[0]?.delta?.content;if(c){t+=c;onText?.(t)}}}
 return t},
async perchance(prompt,{onText,signal}){let p=null;try{p=typeof ai!=='undefined'?ai:null}catch{}p=p||window.ai||(window.root&&window.root.ai);if(!p)throw kiFehler('Das KI-Plugin fehlt. In den Listen-Editor gehört die Zeile: ai = {import:ai-text-plugin}');
 const tx=x=>x==null?'':typeof x==='string'?x:x.generatedText||x.fullText||x.text||x.output||(x instanceof String?String(x):'');
 const alsObjekt=live=>new Promise((ok,nein)=>{const o={instruction:prompt,onFinish:d=>ok(tx(d))};if(live)o.onChunk=d=>onText?.(d.fullTextSoFar||'');try{const r=p(o);if(r&&r.then)r.then(x=>{const t=tx(x);if(t)ok(t)},nein)}catch(e){nein(e)}});
 const lauf=ki.live?alsObjekt(true).catch(()=>p(prompt)):Promise.resolve().then(()=>p(prompt)).then(x=>tx(x)||alsObjekt(false)).catch(()=>alsObjekt(false));
 const t=tx(await Promise.race([lauf,new Promise((_,n)=>{setTimeout(()=>n(kiFehler('Perchance hat nach 2 Minuten nicht geantwortet.')),120000);signal?.addEventListener('abort',()=>n(Error('abbruch')))})]));
 if(!ki.live)for(let i=0;i<t.length&&!signal?.aborted;i+=4){onText?.(t.slice(0,i));await new Promise(r=>setTimeout(r,16))}return t},
async claude(prompt,{onText,signal}){const s=window.claude?.use?await window.claude.use('sample'):null;if(!s)throw kiFehler('Claude ist in dieser Ansicht nicht verfügbar.');
 try{return(await s(prompt,{cache:false,signal,onText:({text})=>onText?.(text)})).text}catch(e){if(e.code==='cancelled')throw e;throw kiFehler({not_granted:'Du hast Claude für dieses Spiel nicht erlaubt.',rate_limited:'Dein Claude-Limit ist erreicht oder es laufen zu viele Anfragen. Versuch es später noch einmal.',refused:'Claude möchte das nicht beantworten. Formuliere es anders.',sampling_disabled:'Claude ist für dein Konto hier nicht verfügbar.',session_expired:'Bitte melde dich neu bei Claude an.'}[e.code]||'Claude hat nicht geantwortet. Versuch es noch einmal.')}}};
let kiLaeuft=null; // immer nur eine Anfrage
async function frageKI(prompt,{onText,max=420}={}){if(ki.art==='aus')throw kiFehler('Es ist keine KI eingerichtet.');kiStop();const c=kiLaeuft=new AbortController();try{const t=await ANBIETER[ki.art](prompt,{onText:t=>{if(!c.signal.aborted)onText?.(t)},signal:c.signal,max});if(c.signal.aborted)throw Error('abbruch');if(!String(t).trim())throw Object.assign(kiFehler('Die KI hat eine leere Antwort geschickt.'),{leer:1});return String(t)}finally{if(kiLaeuft===c)kiLaeuft=null}}
function kiStop(){kiLaeuft?.abort();kiLaeuft=null}
const abbruch=e=>!e?.klar;
