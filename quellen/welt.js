/* ============ GEBAEUDE, ROHSTOFFE, VIEH ============ */
// h Holz, s Stein, wz Werkzeug, tl Taler, a Arbeitsstunden, max Anzahl, job Beruf, wenn Voraussetzung (Text oder true)
const TYP={
 haus:{n:'Haus',h:55,s:0,wz:2,tl:20,a:34,max:40},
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
 laterne:{n:'Haus zur Laterne',h:70,s:10,wz:3,tl:40,a:45,max:1,job:'gewerbe'}};
// Erfindungen koennen eigene Gebaeudetypen mitbringen, Art "e<Nummer>"
const typ=(w,a)=>{if(TYP[a])return TYP[a];const e=w.erf.find(e=>'e'+e.id===a);return e&&e.geb?{n:e.geb.n,h:80,s:45,wz:6,tl:40,a:65,max:1,erf:e}:{n:'Altes Gebäude',h:60,s:20,wz:4,tl:20,a:40,max:0}};
const hatErf=(w,b)=>w.erf.filter(e=>e.b===b&&e.erst).length;
function bauHindernis(w,a){const T=typ(w,a);if(T.erf&&!T.erf.lebt)return'Das Wissen dafür fehlt.';if(T.tech&&!w.tech[TI[T.tech]].lebt)return`Braucht zuerst: ${TECH[TI[T.tech]].n}.`;if(T.b&&hatErf(w,T.b[0])<T.b[1])return`Braucht eine Erfindung im Bereich ${BEREICH[T.b[0]].n}.`;
 if(T.geb&&!w.offen[T.geb])return`Braucht das Gebiet ${GEBIET[T.geb].n}.`;if(a==='laterne'&&(!w.gewerbe||hat(w,'gewerbe_verbot')))return'Ist nicht erlaubt.';if(a==='gericht'&&w.recht.st<1)return'Braucht zuerst einen Dorfrat.';if(GL.filter(g=>g.art===a).length>=T.max)return'Steht bereits.';return''}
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
 if(frei_<9)g('haus',1.3-frei_*.05);
 for(const[k,v]of[['bruch',j>4?1:0],['west',j>7?.95:0],['nordwald',w.wald<.55||j>14?.9:0],['ost',PLATZ.filter(q=>o[q.geb]&&!GEB[q.i]).length<4||j>25?.85:0],['berg',j>20&&w.tech[TI.balg].lebt?.8:0],['sued',PLATZ.filter(q=>o[q.geb]&&!GEB[q.i]).length<3||j>60?.75:0]])if(v&&!o[k]&&p>=GEBIET[k].p)l.push({k:'gebiet',a:k,v});
 g('steinhuette',1.1);g('stall',alle('stall').length?(w.vieh.schaf+w.vieh.kuh>viehPlatz()*.8&&p>70?.5:0):1);g('mine',w.erzRest>50?.95:0);g('lager',L.korn>(w.silo||300)*.85||L.holz>380?.7:.2);g('kaeserei',alle('stall').length?.6:0);g('weberei',alle('stall').length?.6:0);g('markt',.6);g('bad',.6);g('bibliothek',.7);g('tempel',j>8&&w.npc.reduce((s,n)=>s+n.glaube,0)/p>.35?.65:0);g('theater',.6);
 g('wache',w.taten.length>3?.9:0);g('gericht',w.recht.st>=1&&w.taten.length>4?.85:0);g('laterne',.4);if(p>85){g('baeckerei',.6);g('wirtshaus',.5);g('schmiede',.4);g('hof',.4)}
 for(const e of w.erf)if(e.geb&&e.lebt)g('e'+e.id,.8);
 if(o.bruch&&hatErf(w,'bauen')>=1)for(const x of GL)if(x.fertig&&!x.um&&x.st<3&&(x.st<2||hatErf(w,'bauen')>=3))l.push({k:'stufe',g:x,v:(x.art==='haus'?(frei_<14?.75:.3):.5)-.12*x.st+(L.stein>120?.15:0)});
 return l.filter(e=>e.v>0).sort((a,b)=>b.v-a.v)}
function planBau(w){const laufend=GL.filter(g=>!g.fertig||g.um);w.wunsch='';
 // Ausgediente Gebaeude und leere Haeuser
 if(R(w)<.08){const alt=GL.find(g=>g.fertig&&!g.um&&(g.art[0]==='e'&&!TYP[g.art]&&!(typ(w,g.art).erf||{}).lebt||g.art==='mine'&&w.erzRest<=0||g.art==='laterne'&&bauHindernis(w,'laterne')==='Ist nicht erlaubt.'));if(alt)return abreissen(w,alt,`${alt.name} hat ausgedient und wird abgerissen.`);
  const p=w.npc.length;if(betten()-p>26){const leer=GL.find(g=>g.art==='haus'&&g.fertig&&!g.um&&w.t-g.seit>TPY*3&&!w.npc.some(n=>n.home===g.i));if(leer)return abreissen(w,leer,`${leer.name} steht leer und wird abgerissen.`)}}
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
const WALDK=w=>w.offen.nordwald?5200:2600;
const lagerF=()=>{let s=1;for(const g of GL)if(g.art==='lager'&&g.fertig)s+=.35*g.st;return Math.min(s,2.6)};
function natur(w){const L=w.lager,V=w.vieh,p=w.npc.length,s=saison(w);
 w.wald=klemm(w.wald+.13*w.wald*(1-w.wald)+.002);
 if(!alle('stall').length){if(V.schaf+V.kuh>0){L.fleisch+=(V.schaf+V.kuh)*2;V.schaf=V.kuh=0}}
 else{const pl=viehPlatz(),ges=V.schaf+V.kuh,h=w.npc.filter(n=>n.job==='hirte').length,pflege=Math.min(1,(h+.3)/Math.max(1,ges/12)),f=1+bonus(w,'vieh');
  if(ges<2){V.schaf+=2;V.kuh+=2}const w_=.11*pflege*f*(1-ges/pl);V.schaf=Math.max(0,V.schaf*(1+w_));V.kuh=Math.max(0,V.kuh*(1+w_*.8));
  if(s===3){const fu=ges*.12;if(L.korn>fu)L.korn-=fu;else{V.schaf*=.93;V.kuh*=.93}}
  if(ges>pl*.6){const x=ges*.035;V.schaf-=x*V.schaf/ges;V.kuh-=x*V.kuh/ges;L.fleisch+=x*7}
  if(R(w)<.004){V.schaf*=.6;V.kuh*=.6;chronik(w,'Eine Viehseuche rafft viele Tiere dahin.',3)}}
 unterhalt(w);unglueck(w);const F=lagerF();L.fleisch=Math.min(80*F,L.fleisch*.93);L.milch=Math.min(80*F,L.milch*(alle('kaeserei').length?.97:.8));L.wolle=Math.min(80*F,L.wolle);L.tuch=Math.min(80*F,L.tuch);L.stein=Math.min(260*F,L.stein);L.erz=Math.min(140*F,L.erz);
 if(w.erzRest<=0&&R(w)<.012){w.erzRest=1500+R(w)*1500;chronik(w,'Im Erzberg wird eine neue Ader gefunden.',3)}}

// Gebaeude brauchen Pflege. Fehlt das Material, verfallen sie.
function unterhalt(w){const L=w.lager;let h=0,s=0;for(const g of GL)if(g.fertig){h+=.16*g.st;s+=.1*(g.st-1)*(1+g.st*.4)}h*=1-bonus(w,'bau')*.3;const arm_=L.holz<h||L.stein<s;L.holz=Math.max(0,L.holz-h);L.stein=Math.max(0,L.stein-s);
 if(L.holz>500)L.holz-=(L.holz-500)*.02;if(L.stein>200)L.stein-=(L.stein-200)*.015;if(L.korn>900)L.korn-=(L.korn-900)*.05;
 if(arm_&&R(w)<.06){const l=GL.filter(g=>g.fertig&&!g.um&&g.st>1);if(l.length){const g=wahl(w,l);g.st--;chronik(w,`${g.name} verfällt, es fehlt Material zum Ausbessern.`,2);nutzeKarte(w)}}}
function schaden(w,g,txt){if(g.st>1){g.st--;chronik(w,txt+` ${g.name} ist schwer beschädigt.`,3);nutzeKarte(w)}else if(abreissbar(w,g)){w.lager.holz+=5;abreissen(w,g,txt+` ${g.name} ist zerstört.`)}else{g.um=1;g.st=0;g.p=0;g.soll=30;chronik(w,txt+` ${g.name} muss neu gedeckt werden.`,3);nutzeKarte(w)}}
function unglueck(w){const x=R(w)/1.9,l=GL.filter(g=>g.fertig&&!g.um),j=jahr(w);if(j<6||!l.length)return;const n_=w.npc.length;
 if(x<.0045){const g=wahl(w,l);for(const n of w.npc)if(n.home===g.i&&R(w)<.3){n.hp=klemm(n.hp-.35*(1.2-n.gene.robust),.02);merke(w,n,'Überlebte ein Feuer',-.6)}schaden(w,g,'Feuer!')}
 else if(x<.007){const v=Math.min(w.wald,.25);w.wald=Math.max(.05,w.wald-v);w.lager.holz+=60;if(R(w)<.5)schaden(w,wahl(w,l),'Ein Sturm fegt über das Tal.');else chronik(w,'Ein Sturm wirft große Teile des Waldes um.',3)}
 else if(x<.0092){const wa=w.npc.filter(n=>n.job==='waechter').length,st=klemm(.75-.2*wa-bonus(w,'sicher')*.4,.05,.8);if(R(w)<st){const L=w.lager;for(const k of['korn','brot','werk','fleisch','tuch'])L[k]*=.55;w.kasse*=.6;for(const n of w.npc)if(R(w)<.1){n.hp=klemm(n.hp-.2,.05);n.need.freude*=.6}chronik(w,'Räuber plündern das Dorf. Vorräte und Kasse sind halb leer.',3)}else chronik(w,`Räuber werden vertrieben. ${wa?'Die Wache hielt stand.':'Das Dorf hielt zusammen.'}`,2)}
 else if(x<.0108&&w.offen.sued){const s=l.filter(g=>PLATZ[g.i].geb==='sued');w.lager.korn*=.75;if(s.length)schaden(w,wahl(w,s),'Der Fluss tritt über die Ufer.');else chronik(w,'Der Fluss tritt über die Ufer und nimmt Korn mit.',3)}
 else if(x<.0118&&n_>70){for(let i=0;i<6;i++)anstecken(w,wahl(w,w.npc),1,1.7);chronik(w,'Reisende bringen eine unbekannte Krankheit mit.',3)}}
