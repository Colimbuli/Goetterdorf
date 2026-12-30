/* ============ GEBAEUDE, ROHSTOFFE, VIEH ============ */
// h Holz, s Stein, wz Werkzeug, tl Taler, a Arbeitsstunden, max Anzahl, job Beruf, wenn Voraussetzung (Text oder true)
const TYP={
 haus:{n:'Haus',h:55,s:0,wz:2,tl:20,a:34,max:9999},
 schule:{n:'Schule',h:80,s:30,wz:4,tl:40,a:60,max:1,kern:1},heiler:{n:'Heilerhaus',h:80,s:30,wz:4,tl:40,a:60,max:1,kern:1},baeckerei:{n:'Bäckerei',h:80,s:20,wz:4,tl:30,a:50,max:2,kern:1},rathaus:{n:'Rathaus',h:120,s:60,wz:6,tl:60,a:90,max:1,kern:1},
 schmiede:{n:'Schmiede',h:70,s:30,wz:4,tl:30,a:50,max:2,kern:1},wirtshaus:{n:'Wirtshaus',h:90,s:20,wz:4,tl:40,a:60,max:2,kern:1},saege:{n:'Sägewerk',h:90,s:10,wz:5,tl:30,a:50,max:1,kern:1},hof:{n:'Bauernhof',h:90,s:10,wz:4,tl:30,a:50,max:2,kern:1},
 steinhuette:{n:'Steinhütte',h:60,s:0,wz:6,tl:20,a:40,max:1,geb:'bruch',job:'stein'},
 mine:{n:'Mine',h:110,s:40,wz:12,tl:40,a:80,max:1,geb:'berg',job:'berg',tech:'balg'},
 stall:{n:'Stall',h:80,s:0,wz:4,tl:40,a:45,max:3,geb:'west',job:'hirte'},
 lager:{n:'Lagerhaus',h:90,s:30,wz:4,tl:20,a:50,max:3,tech:'speicher'},
 kaeserei:{n:'Käserei',h:70,s:25,wz:4,tl:30,a:45,max:1,b:['ernaehrung',1]},
 weberei:{n:'Weberei',h:80,s:20,wz:6,tl:30,a:50,max:1,job:'weber',b:['arbeit',1]},
 markt:{n:'Markthalle',h:90,s:40,wz:4,tl:50,a:60,max:1,job:'haendler',b:['zusammenleben',1]},
 bad:{n:'Badehaus',h:70,s:70,wz:5,tl:40,a:60,max:1,tech:'seife'},
 bibliothek:{n:'Bibliothek',h:110,s:60,wz:5,tl:50,a:80,max:1,tech:'schrift'},
 tempel:{n:'Tempel',h:100,s:120,wz:8,tl:60,a:120,max:1,job:'priester'},
 theater:{n:'Theater',h:140,s:60,wz:6,tl:60,a:100,max:1,job:'kuenstler',b:['freizeit',1]},
 wache:{n:'Wache',h:70,s:40,wz:5,tl:40,a:50,max:1,job:'waechter'},
 gericht:{n:'Gericht',h:100,s:80,wz:5,tl:60,a:80,max:1,job:'richter'},
 brunnen:{n:'Brunnenhaus',h:30,s:60,wz:4,tl:30,a:40,max:9999},
 laterne:{n:'Haus zur Laterne',h:70,s:10,wz:3,tl:40,a:45,max:1,job:'gewerbe'}};
// Erfindungen koennen eigene Gebaeudetypen mitbringen, Art "e<Nummer>"
const typ=(w,a)=>{if(TYP[a])return TYP[a];const i=+a.slice(1),e=w.erf.find(e=>e.id===i);return e&&e.geb?{n:e.geb.n,h:80,s:45,wz:6,tl:40,a:65,max:1,erf:e}:{n:'Altes Gebäude',h:60,s:20,wz:4,tl:20,a:40,max:0}};
// So viele Leute versorgt ein Gebaeude, bevor ein weiteres noetig wird
const BEDARFBAU={baeckerei:85,wirtshaus:85,schmiede:110,hof:85,schule:130,heiler:130,markt:240,wache:200,tempel:240,theater:240,lager:110,saege:150,stall:110,weberei:240,bad:260};
const stufeMax=(w,g)=>g.art==='haus'?(jahr(w)>90?5:4):3;
// Trinkwasser: Brunnen und Gewaesser versorgen nur eine bestimmte Zahl von Menschen
const WASSERLAND={see:150,sued:70,ebene:40,hochland:30,gebirge:60,kueste:30};
function wasserKap(w){let s=150;for(const k in WASSERLAND)if(w.offen[k])s+=WASSERLAND[k];for(const g of alle('brunnen'))s+=30+30*g.st;return Math.round(s*(w.duerre>w.t?.85:1))}
const groesse=w=>Math.max(1,w.npc.length/120);
const hatErf=(w,b)=>w.erf.filter(e=>e.b===b&&e.erst).length;
function bauHindernis(w,a){const T=typ(w,a);if(T.erf&&!T.erf.lebt)return'Das Wissen dafür fehlt.';if(T.tech&&!w.tech[TI[T.tech]].lebt)return`Braucht zuerst: ${TECH[TI[T.tech]].n}.`;if(T.b&&hatErf(w,T.b[0])<T.b[1])return`Braucht eine Erfindung im Bereich ${BEREICH[T.b[0]].n}.`;
 if(T.geb&&!w.offen[T.geb])return`Braucht das Gebiet ${GEBIET[T.geb].n}.`;if(a==='laterne'&&(!w.gewerbe||hat(w,'gewerbe_verbot')))return'Ist nicht erlaubt.';if(a==='gericht'&&w.recht.st<1)return'Braucht zuerst einen Dorfrat.';if(GL.filter(g=>g.art===a).length>=Math.max(T.max,Math.floor((BEDARFBAU[a]||0)&&w.npc.length/BEDARFBAU[a])))return'Steht bereits.';return''}
const kosten=(w,a,st=1)=>{const T=typ(w,a),f=st>1?.7+.5*st:1;return{holz:Math.round(T.h*f),stein:Math.round(T.s*f+(st>1?25*st:0)),werk:Math.round(T.wz*f),taler:Math.round(T.tl*f)}};
const LN={holz:'Holz',stein:'Stein',werk:'Werkzeug',taler:'Taler',erz:'Erz'};
const fehlt=(w,k)=>Object.keys(k).filter(x=>(x==='taler'?w.kasse:w.lager[x]||0)<k[x]).map(x=>`${Math.ceil(k[x]-(x==='taler'?w.kasse:w.lager[x]||0))} ${LN[x]}`);
const kostenText=k=>Object.keys(k).filter(x=>k[x]).map(x=>`${k[x]} ${LN[x]}`).join(', ');
function bezahle(w,k){for(const x in k)if(x==='taler'){w.kasse-=k[x];w.baugeld=(w.baugeld||0)+k[x]}else{w.lager[x]-=k[x];dorfkauf(w,x,k[x])}}
const freiePlaetze=(w,a)=>PLATZ.filter(p=>!GEB[p.i]&&w.offen[p.geb]&&(!typ(w,a).geb||p.geb===typ(w,a).geb||typ(w,a).geb==='west'));
function hausName(){let k=1;const s=new Set(GL.map(g=>g.name));while(s.has('Haus '+k))k++;return'Haus '+k}
function baue(w,i,a){const p=PLATZ[i],T=typ(w,a),g={i,art:a,x:p.x,y:p.y,w:p.w,h:p.h,name:a==='haus'?hausName():T.n,st:1,fertig:0,p:0,soll:T.a,seit:w.t};w.geb.push(g);nutzeKarte(w);return g}
function fertigBauen(w,g){if(g.um){g.st++;g.um=0;g.p=1;chronik(w,`${g.name} ist ausgebaut, jetzt Stufe ${g.st}.`,2)}else{g.fertig=1;g.p=1;g.seit=w.t;chronik(w,g.art==='haus'?`${g.name} ist bezugsfertig.`:`Neues Gebäude: ${g.name} ist fertig.`,g.art==='haus'?2:3);if(g.art==='stall'){w.vieh.schaf+=6;w.vieh.kuh+=4;chronik(w,'Das Dorf kauft Schafe und Kühe.',2)}}nutzeKarte(w);
 if(w.baugeld>0){const b=w.npc.filter(n=>n.job==='bau'),l=b.length?b:w.npc.filter(n=>n.job);for(const n of l)n.taler+=w.baugeld/l.length;if(!l.length)w.kasse+=w.baugeld;w.baugeld=0}}
function starteAusbau(w,g){g.um=1;g.p=0;g.soll=Math.round(typ(w,g.art).a*(.6+.4*g.st))}
function abreissen(w,g,txt){const k=kosten(w,g.art,g.st);w.lager.holz+=k.holz*.4;w.lager.stein+=k.stein*.5;w.geb.splice(w.geb.indexOf(g),1);nutzeKarte(w);
 for(const n of w.npc){if(n.home===g.i)n.home=leerstesHaus(w);if(n.act&&n.act.s===g.i)n.act=null}
 for(const n of w.npc)if(n.job&&typ(w,g.art).job===n.job&&!alle(g.art).length)n.job=null;chronik(w,txt||`${g.name} wird abgerissen.`,2)}
const abreissbar=(w,g)=>g.art==='haus'?HAUS.length>1:!(TYP[g.art]&&TYP[g.art].kern&&alle(g.art).length<2);
function erschliesse(w,k){w.offen[k]=1;chronik(w,`${GEBIET[k].n} ist erschlossen. ${GEBIET[k].t}.`,3)}

/* ---------- Was das Rathaus bauen will ---------- */
function wuensche(w){const p=w.npc.length,L=w.lager,frei_=betten()-p,l=[],j=jahr(w),o=w.offen;
 const g=(a,v)=>{if(!bauHindernis(w,a))l.push({k:'neu',a,v})};
 const FP=PLATZ.filter(q=>o[q.geb]&&!GEB[q.i]).length,eng=FP<5+p/40,bn=leute(w,'bauer').length,land=FELDZAHL(w)<bn*4.6,wa=wasserKap(w);
 if(frei_<Math.max(9,p*.08))g('haus',1.3-frei_/Math.max(20,p*.16));if(p>wa*.82)g('brunnen',1.15);
 for(const[k,v]of[['bruch',j>4?1:0],['west',j>7?.95:0],['nordwald',w.wald<.55||j>14?.9:0],['ost',PLATZ.filter(q=>o[q.geb]&&!GEB[q.i]).length<4||j>25?.85:0],['berg',j>20&&w.tech[TI.balg].lebt?.8:0],['sued',eng||j>60?.9:0],['ebene',eng||land?.97:0],['hochland',o.ebene&&(eng||land)?.96:0],['see',p>wa*.85||o.hochland&&eng?.95:0],['gebirge',o.hochland&&(eng||w.wald<.35||L.stein<60)?.9:0],['kueste',o.see&&eng?.9:0]])if(v&&!o[k]&&p>=GEBIET[k].p)l.push({k:'gebiet',a:k,v});
 g('steinhuette',1.1);g('stall',alle('stall').length?(w.vieh.schaf+w.vieh.kuh>viehPlatz()*.8&&p>70?.5:0):1);g('mine',w.erzRest>50?.95:0);g('lager',L.korn>(w.silo||300)*.85||L.holz>380?.7:.2);g('kaeserei',alle('stall').length?.6:0);g('weberei',alle('stall').length?.6:0);g('markt',.6);g('bad',.6);g('bibliothek',.7);g('tempel',j>8&&w.npc.reduce((s,n)=>s+n.glaube,0)/p>.35?.65:0);g('theater',.6);
 g('wache',w.taten.length>3?.9:0);g('gericht',w.recht.st>=1&&w.taten.length>4?.85:0);g('laterne',.4);for(const a in BEDARFBAU){const T=TYP[a],n=alle(a).length;if(n&&n<Math.floor(p/BEDARFBAU[a])||T.kern&&n<T.max&&p>85&&T.max>1)g(a,.62-.02*n)}
 for(const e of w.erf)if(e.geb&&e.lebt)g('e'+e.id,FP<4&&!fehlt(w,kosten(w,'e'+e.id)).length?1.35:.8);
 if(o.bruch&&hatErf(w,'bauen')>=1)for(const x of GL)if(x.fertig&&!x.um&&x.st<stufeMax(w,x)&&(x.st<2||hatErf(w,'bauen')>=(x.st<3?3:4)))l.push({k:'stufe',g:x,v:(x.art==='haus'?(frei_<Math.max(14,p*.1)?.75+(eng?.3:0):.3):.5)-.12*x.st+(L.stein>120?.15:0)});
 return l.filter(e=>e.v>0).sort((a,b)=>b.v-a.v)}
function planBau(w){for(let i=0;i<=Math.min(3,w.npc.length/350|0);i++)planBau_(w)}
// Bekannte Bauwerke bleiben stehen, auch wenn ihre Erfindung ueberholt ist. Weg muessen sie erst, wenn der Platz fuer neue fehlt.
function altZuViel(w){const o=PLATZ.filter(q=>w.offen[q.geb]),f=o.filter(q=>!GEB[q.i]).length,b=GL.filter(g=>g.art[0]==='e'&&!TYP[g.art]).length;return b>Math.max(8,o.length*.18)||f<1&&w.erf.some(e=>e.lebt&&e.geb&&!GL.some(g=>g.art==='e'+e.id))}
function planBau_(w){const laufend=GL.filter(g=>!g.fertig||g.um);w.wunsch='';
 // Ausgediente Gebaeude und leere Haeuser
 if(R(w)<.08){const alt=GL.find(g=>g.fertig&&!g.um&&(g.art[0]==='e'&&!TYP[g.art]&&!(typ(w,g.art).erf||{}).lebt&&((formVon(w,g)||{f:'teile'}).f==='teile'||altZuViel(w))||g.art==='mine'&&w.erzRest<=0||g.art==='laterne'&&bauHindernis(w,'laterne')==='Ist nicht erlaubt.'));if(alt)return abreissen(w,alt,`${alt.name} hat ausgedient und wird abgerissen.`);
  const p=w.npc.length;if(betten()-p>26+p*.12){const leer=GL.find(g=>g.art==='haus'&&g.fertig&&!g.um&&w.t-g.seit>TPY*3&&!w.npc.some(n=>n.home===g.i));if(leer)return abreissen(w,leer,`${leer.name} steht leer und wird abgerissen.`)}}
 if(laufend.length>w.npc.length/55)return;
 for(const e of wuensche(w).slice(0,4)){if(e.v<.25)break;
  if(e.k==='gebiet'){const G=GEBIET[e.a],k={holz:G.holz,werk:G.werk,stein:G.stein||0},f=fehlt(w,k);if(f.length){w.wunsch=w.wunsch||`${G.n} erschließen. Es fehlen: ${f.join(', ')}`;if(e.v>.9)return;continue}bezahle(w,k);return erschliesse(w,e.a)}
  const a=e.k==='neu'?e.a:e.g.art,k=kosten(w,a,e.k==='neu'?1:e.g.st+1),f=fehlt(w,k),nm=e.k==='neu'?`${typ(w,a).n} bauen`:`${e.g.name} ausbauen`;
  if(e.k==='neu'&&!freiePlaetze(w,a).length)continue;
  if(f.length){w.wunsch=w.wunsch||`${nm}. Es fehlen: ${f.join(', ')}`;if(e.v>1)return;continue}
  bezahle(w,k);if(e.k==='stufe'){starteAusbau(w,e.g);return}
  const pl=freiePlaetze(w,a),m=PLATZ[8],T=typ(w,a);pl.sort((x,y)=>(Math.abs(x.x-m.x)+Math.abs(x.y-m.y)+(T.geb&&x.geb!==T.geb?200:0)+(a==='haus'&&(x.geb==='bruch'||x.geb==='berg')?60:0))-(Math.abs(y.x-m.x)+Math.abs(y.y-m.y)+(T.geb&&y.geb!==T.geb?200:0)+(a==='haus'&&(y.geb==='bruch'||y.geb==='berg')?60:0)));
  const g=baue(w,pl[0].i,a);chronik(w,`Baubeginn: ${g.name}.`,1);return}}
const baustelle=()=>GL.find(g=>!g.fertig||g.um);

/* ---------- Vieh, Wald, Lager ---------- */
const viehPlatz=()=>{let s=0;for(const g of GL)if(g.art==='stall'&&g.fertig)s+=8+8*g.st;return s};
const WALDLAND={nordwald:2600,ebene:900,hochland:900,see:1900,kueste:1400,gebirge:4200};
const WALDK=w=>{let s=2600;for(const k in WALDLAND)if(w.offen[k])s+=WALDLAND[k];return s};
const lagerF=()=>{let s=1;for(const g of GL)if(g.art==='lager'&&g.fertig)s+=.35*g.st;return Math.min(s,2.6)};
function natur(w){const L=w.lager,V=w.vieh,p=w.npc.length,s=saison(w);
 w.wald=klemm(w.wald+.13*w.wald*(1-w.wald)+.002);
 if(!alle('stall').length){if(V.schaf+V.kuh>0){L.fleisch+=(V.schaf+V.kuh)*2;V.schaf=V.kuh=0}}
 else{const pl=viehPlatz(),ges=V.schaf+V.kuh,h=w.npc.filter(n=>n.job==='hirte').length,pflege=Math.min(1,(h+.3)/Math.max(1,ges/12)),f=1+bonus(w,'vieh');
  if(ges<2){V.schaf+=2;V.kuh+=2}const w_=.11*pflege*f*(1-ges/pl);V.schaf=Math.max(0,V.schaf*(1+w_));V.kuh=Math.max(0,V.kuh*(1+w_*.8));
  if(s===3){const fu=ges*.12;if(L.korn>fu)L.korn-=fu;else{V.schaf*=.93;V.kuh*=.93}}
  if(ges>pl*.6){const x=ges*.035;V.schaf-=x*V.schaf/ges;V.kuh-=x*V.kuh/ges;L.fleisch+=x*7}
  if(R(w)<.004){V.schaf*=.6;V.kuh*=.6;chronik(w,'Eine Viehseuche rafft viele Tiere dahin.',3)}}
 unterhalt(w);unglueck(w);const F=lagerF()*groesse(w);L.fleisch=Math.min(80*F,L.fleisch*.93);L.milch=Math.min(80*F,L.milch*(alle('kaeserei').length?.97:.8));L.wolle=Math.min(80*F,L.wolle);L.tuch=Math.min(80*F,L.tuch);L.stein=Math.min(260*F,L.stein);L.erz=Math.min(140*F,L.erz);
 if(w.erzRest<=0&&R(w)<.012){w.erzRest=(1500+R(w)*1500)*(w.offen.gebirge?2.5:1);chronik(w,'Im Erzberg wird eine neue Ader gefunden.',3)}}

// Gebaeude brauchen Pflege. Fehlt das Material, verfallen sie.
function unterhalt(w){const L=w.lager;let h=0,s=0;for(const g of GL)if(g.fertig){h+=.16*g.st;s+=.1*(g.st-1)*(1+g.st*.4)}h*=1-bonus(w,'bau')*.3;const arm_=L.holz<h||L.stein<s;L.holz=Math.max(0,L.holz-h);L.stein=Math.max(0,L.stein-s);
 {const g=groesse(w);if(L.holz>500*g)L.holz-=(L.holz-500*g)*.02;if(L.stein>200*g)L.stein-=(L.stein-200*g)*.015;if(L.korn>900*g)L.korn-=(L.korn-900*g)*.05}
 if(arm_&&R(w)<.06){const l=GL.filter(g=>g.fertig&&!g.um&&g.st>1);if(l.length){const g=wahl(w,l);g.st--;chronik(w,`${g.name} verfällt, es fehlt Material zum Ausbessern.`,2);nutzeKarte(w)}}}
function schaden(w,g,txt){if(g.st>1){g.st--;chronik(w,txt+` ${g.name} ist schwer beschädigt.`,3);nutzeKarte(w)}else if(abreissbar(w,g)){w.lager.holz+=5;abreissen(w,g,txt+` ${g.name} ist zerstört.`)}else{g.um=1;g.st=0;g.p=0;g.soll=30;chronik(w,txt+` ${g.name} muss neu gedeckt werden.`,3);nutzeKarte(w)}}
function unglueck(w){const x=R(w)/1.9,l=GL.filter(g=>g.fertig&&!g.um),j=jahr(w);if(j<6||!l.length)return;const n_=w.npc.length;
 if(x<.0045){const g=wahl(w,l);for(const n of w.npc)if(n.home===g.i&&R(w)<.3){n.hp=klemm(n.hp-.35*(1.2-n.gene.robust),.02);merke(w,n,'Überlebte ein Feuer',-.6)}schaden(w,g,'Feuer!')}
 else if(x<.007){const v=Math.min(w.wald,.25);w.wald=Math.max(.05,w.wald-v);w.lager.holz+=60;if(R(w)<.5)schaden(w,wahl(w,l),'Ein Sturm fegt über das Tal.');else chronik(w,'Ein Sturm wirft große Teile des Waldes um.',3)}
 else if(x<.0092){const wa=w.npc.filter(n=>n.job==='waechter').length,st=klemm(.75-.2*wa-bonus(w,'sicher')*.4,.05,.8);if(R(w)<st){const L=w.lager;for(const k of['korn','brot','werk','fleisch','tuch'])L[k]*=.55;w.kasse*=.6;for(const n of w.npc)if(R(w)<.1){n.hp=klemm(n.hp-.2,.05);n.need.freude*=.6}chronik(w,'Räuber plündern das Dorf. Vorräte und Kasse sind halb leer.',3)}else chronik(w,`Räuber werden vertrieben. ${wa?'Die Wache hielt stand.':'Das Dorf hielt zusammen.'}`,2)}
 else if(x<.0108&&w.offen.sued){const s=l.filter(g=>PLATZ[g.i].geb==='sued');w.lager.korn*=.75;if(s.length)schaden(w,wahl(w,s),'Der Fluss tritt über die Ufer.');else chronik(w,'Der Fluss tritt über die Ufer und nimmt Korn mit.',3)}
 else if(x<.0118&&n_>70){for(let i=0;i<6;i++)anstecken(w,wahl(w,w.npc),1,1.7);chronik(w,'Reisende bringen eine unbekannte Krankheit mit.',3)}}

/* ---------- Nachbarorte: nur grob gerechnet, aber mit eigenem Bedarf ---------- */
const neueOrte=()=>NACHBAR.map((o,i)=>({n:o.n,p:120+i*45,zu:0,weg:0,will:[],t:0}));
const WILL=['holz','stein','erz','werk','tuch','kaese','moebel','schmuck','korn','wolle','fleisch','medizin'];
function tagOrte(w){const L=w.lager,p=w.npc.length,food=L.brot+L.korn,ka=wasserKap(w);
 for(const o of w.orte){o.p=Math.max(40,o.p*(1+(R(w)-.47)*.004*(1-o.p/900)));if(!o.will.length||w.t-o.t>TPY*(6+R(w)*6)){o.t=w.t;const l=[...WILL];o.will=[];for(let i=0;i<3;i++)o.will.push(l.splice(R(w)*l.length|0,1)[0])}}
 // Abwanderung bei Mangel. Lieblinge der Goetter bleiben.
 const enge=p-betten()-6,grund=food<p*1.1?'es gibt zu wenig zu essen':p>ka*1.06?'das Trinkwasser reicht nicht':enge>0?'es fehlt an Wohnraum':'';
 if(grund&&p>40){let zahl=Math.ceil(p*(food<p*.5?.012:.005));const l=w.npc.filter(n=>{const a=alter(w,n);return a>=18&&a<62&&!n.fav&&n.job!=='meister'&&!n.segen}).map(n=>[n,(n.unmut||0)*1.2-n.taler/200+(n.job?0:.5)-stimmung(w,n)*.6+R(w)*.8]).sort((a,b)=>b[1]-a[1]);
  for(const[n]of l){if(zahl<=0)break;if(!w.idx[n.id])continue;zahl-=ziehtWeg(w,n,grund)}}
 // Zuzug, wenn es dem Dorf gut geht
 else if(betten()-p>12&&food>p*4.5&&p<ka*.9&&p>=28&&R(w)<.03){const o=wahl(w,w.orte);if(o.p>70){const h=leerstesHaus(w),s=['m','f'].map(x=>neu(w,{alter:20+R(w)*10,home:h,taler:20,sex:x}));const[a,b]=s;a.ori=b.ori=0;a.partner=b.id;b.partner=a.id;a.rel[b.id]=b.rel[a.id]=.8;for(const n of s)neuesZiel(w,n);o.p-=2;o.zu+=2;chronik(w,`${a.name} und ${b.name} ziehen aus ${o.n} zu.`,1)}}}
function ziehtWeg(w,n,grund){const f=[n],p=n.partner&&N(w,n.partner);if(p){if(p.fav||p.job==='meister')return 0;f.push(p)}for(const x of[n,p])if(x)for(const k of x.kinder){const c=N(w,k);if(c&&alter(w,c)<16&&!f.includes(c)){if(c.fav)return 0;f.push(c)}}
 const o=wahl(w,w.orte);for(const x of f){w.npc.splice(w.npc.indexOf(x),1);delete w.idx[x.id];for(const m of w.npc)if(m.partner===x.id)m.partner=null}o.p+=f.length;o.weg+=f.length;w.stat.weg=(w.stat.weg||0)+f.length;for(const m of w.npc)if((m.rel[n.id]||0)>.6)merke(w,m,`${n.name} zog nach ${o.n}`,-.3);
 if((w.wegT||0)<w.t){w.wegT=w.t+TPD*2;chronik(w,`${f.length>1?`${n.name} zieht mit ${f.length-1===1?'einer Person':f.length-1+' Angehörigen'}`:`${n.name} zieht`} nach ${o.n}: ${grund}.`,2)}neuIndex();return f.length}
