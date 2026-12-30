/* ============ MARKT: Waren im Lager gehoeren ihren Herstellern. Geld fliesst erst beim Verkauf. ============ */
// Name, Grundpreis, Vorrat je Einwohner (ab dem die Ware als reichlich gilt)
const WARE={korn:['Korn',.9,7],brot:['Brot',1.4,3],fleisch:['Fleisch',1.5,.2],milch:['Milch',.8,.3],kaese:['Käse',2.4,.25],holz:['Holz',.8,2.6],stein:['Stein',1.3,1.1],erz:['Erz',2,.7],werk:['Werkzeug',7,.35],medizin:['Medizin',4,.14],wolle:['Wolle',1.1,.3],tuch:['Tuch',4,.35],moebel:['Möbel',11,.07],schmuck:['Schmuck',18,.06],salz:['Salz',3,.2],gewuerz:['Gewürze',6,.14]};
const FERN=['salz','gewuerz'];
const neuerMarkt=()=>({p:Object.fromEntries(Object.entries(WARE).map(([k,v])=>[k,v[1]])),an:{},hist:{},vk:{},vkL:{},geb:.1,kar:null,arm:0,armL:0,umsatz:0,umsatzL:0,einfuhr:0,ausfuhr:0,einfuhrL:0,ausfuhrL:0});
const neuerBesitz=(w,a)=>({kl:.4+R(w)*.6,wz:.4+R(w)*.6,mb:a>25?.3+R(w)*.4:0,sm:0,er:[]});
// Erfindungen, die man kaufen kann: alles fuers Leben, was kein Gebaeude ist
const kaufbar=e=>!e.geb&&!!e.j&&['freizeit','gesundheit','ernaehrung'].includes(e.b);
const warenVon=w=>[...Object.keys(WARE),...w.erf.filter(e=>e.lebt&&kaufbar(e)).map(e=>'e'+e.id)];
const erfVon=(w,k)=>WARE[k]?null:w.erf.find(e=>'e'+e.id===k);
const warenName=(w,k)=>WARE[k]?WARE[k][0]:(erfVon(w,k)||{n:'Altes Gerät'}).n;
const grundpreis=(w,k)=>WARE[k]?WARE[k][1]:6+3*((erfVon(w,k)||{}).d||3);
const vorratZiel=(w,k)=>Math.max(2,w.npc.length*(WARE[k]?WARE[k][2]:.06));
const preisVon=(w,k)=>w.markt.p[k]??=grundpreis(w,k);
const geldmenge=w=>w.npc.reduce((s,n)=>s+n.taler,w.kasse+Object.values(w.markt.q||{}).reduce((s,e)=>s+e[1],0));
const erwachsen=(w,n)=>alter(w,n)>=16;
const habe=(w,n)=>n.hab??=neuerBesitz(w,alter(w,n));

/* ---------- Geld bewegen und Buch fuehren ---------- */
function ein(n,b,art){if(!(b>0))return;n.taler+=b;(n.ein??={})[art]=(n.ein[art]||0)+b}
function aus(n,b,art){b=Math.min(b,n.taler);if(!(b>0))return 0;n.taler-=b;(n.aus??={})[art]=(n.aus[art]||0)+b;return b}
function teile_(w,l,b,art){if(!l.length){w.kasse+=b;return}for(const n of l)ein(n,b/l.length,art)}
function gebuehr(w,b){const g=b*w.markt.geb,hd=leute(w,'haendler');if(hd.length){teile_(w,hd,g*.35,'Handel');w.kasse+=g*.65}else w.kasse+=g;return b-g}
// Eine Dienstleistung bezahlen, zum Beispiel den Wirt
function dienst(w,n,b,job){if(n.taler<b)return false;aus(n,b,'Vergnügen');teile_(w,leute(w,job),gebuehr(w,b),'Verkauf');return true}
function liefere(w,n,k,m){if(!(m>0))return;w.lager[k]=(w.lager[k]||0)+m;const a=w.markt.an[k]??={};a[n.id]=(a[n.id]||0)+m}
// Der Erloes geht anteilig an alle, von denen Ware im Lager liegt. 0 steht fuer die Karawane.
// In grossen Doerfern wird einmal je Stunde abgerechnet, nicht bei jedem Laib Brot.
function erloes(w,k,m,b,frei){const M=w.markt;M.vk[k]=(M.vk[k]||0)+m;M.umsatz+=b;if(w.npc.length<250)return teileErloes(w,k,m,b,frei);const e=(M.q??={})[k+(frei?'!':'')]??=[0,0];e[0]+=m;e[1]+=b}
function abrechnen(w){const q=w.markt.q;if(!q)return;delete w.markt.q;for(const k in q)teileErloes(w,k.replace('!',''),q[k][0],q[k][1],k.endsWith('!'))}
function teileErloes(w,k,m,b,frei){const M=w.markt,a=M.an[k]||{};let s=0;for(const i in a)s+=a[i];if(!frei)b=gebuehr(w,b);
 const E=erfVon(w,k);if(E){const x=w.idx[E.werId];if(x){ein(x,b*.12,'Erfindung');b*=.88}}
 if(s<=0){w.kasse+=b;return}const f=Math.min(1,m/s);
 for(const i in a){const t=b*a[i]/s;if(i==='0'){M.einfuhr+=t;teile_(w,leute(w,'haendler').slice(0,9),t*.25,'Handel');if(!w.npc.some(n=>n.job==='haendler'))w.kasse-=t*.25}else if(w.idx[i])ein(w.idx[i],t,'Verkauf');else w.kasse+=t;a[i]*=1-f;if(a[i]<.005)delete a[i]}}
function kaufe(w,n,k,m,art='Einkäufe'){const b=preisVon(w,k)*m;if((w.lager[k]||0)<m||n.taler<b)return false;w.lager[k]-=m;aus(n,b,art);erloes(w,k,m,b);return true}
// Handwerker kaufen Rohstoffe. Reicht das Geld nicht, bekommt der Lieferant weniger.
function rohstoff(w,n,k,m){m=Math.min(m,w.lager[k]||0);if(m<=0)return 0;w.lager[k]-=m;const a=w.markt.an[k];if(a&&a[n.id]&&Object.keys(a).length===1){a[n.id]=Math.max(0,a[n.id]-m);return m}erloes(w,k,m,aus(n,Math.min(n.taler*.6,preisVon(w,k)*m),'Rohstoffe'));return m}
// Das Dorf nimmt Material aus dem Lager und zahlt aus der Kasse, was sie hergibt
function dorfkauf(w,k,m){if(!(m>0)||!WARE[k])return;const b=Math.max(0,Math.min(preisVon(w,k)*m*.5,w.kasse*.2));w.kasse-=b;erloes(w,k,m,b,1)}

/* ---------- Essen ---------- */
const versorger=(w,n)=>erwachsen(w,n)?n:n.eltern.map(i=>w.idx[i]).filter(Boolean).sort((a,b)=>b.taler-a.taler)[0]||null;
function essen(w,n,ort){const L=w.lager,q=n.need,m0=alter(w,n)<6?.6:1,z=versorger(w,n);let m=Math.min(L.brot,m0);
 if(m>.3&&z){const bei=['fleisch','kaese','milch'].find(k=>L[k]>(k==='milch'&&alle('kaeserei').length?6:k==='kaese'?6:1)&&z.taler>preisVon(w,'brot')*m+preisVon(w,k)*.3+2);if(bei&&kaufe(w,z,bei,.3,'Essen')){m*=.62;q.freude=klemm(q.freude+.05)}
  if(L.salz>1&&z.taler>25&&R(w)<.3&&kaufe(w,z,'salz',.05,'Essen'))q.freude=klemm(q.freude+.02);
  if(kaufe(w,z,'brot',m,'Essen')){q.satt=klemm(q.satt+.72);q.kontakt=klemm(q.kontakt+.06);if(ort===tuer('wirtshaus',n)&&n===z&&n.taler>3)dienst(w,n,.8,'wirt');return}}
 // Grundessen: einfacher Brei aus dem Dorflager, bezahlt aus der Dorfkasse
 if(L.korn>1||L.brot>.5){const k=L.korn>1?'korn':'brot';L[k]-=k==='korn'?1:.5;dorfkauf(w,k,1);q.satt=klemm(q.satt+.6);q.freude=klemm(q.freude-.04);if(z&&m0===1)w.markt.arm++;return}
 q.satt=klemm(q.satt+.07);if(R(w)<.2)merke(w,n,'Stand vor leeren Regalen',-.4);fx(n,'wut')}

/* ---------- Konsum: was jemand als Naechstes haben will ---------- */
const sparsam=n=>klemm(.25+.35*n.gene.klug+.2*n.gene.fleiss-.35*n.gene.gier+.6*zg(n,'reich'));
function wunschVon(w,n){const h=habe(w,n),g=n.gene,L=w.lager,rest=n.taler-3-14*sparsam(n);if(rest<=0)return null;let b=null,s=.12;
 const nehme=(k,v,why)=>{if((L[k]||0)<1)return;const p=preisVon(w,k);if(p>rest)return;v*=klemm(1.25-p/(rest*1.4),.15,1);if(v>s){s=v;b={k,v,why}}};
 nehme('tuch',(1-h.kl)**1.4*1.1,'Die Kleidung ist verschlissen');if(n.job)nehme('werk',(1-h.wz)**1.4*1.15,'Das Werkzeug taugt nichts mehr');nehme('moebel',(1-h.mb)**1.5*.6,'Das Haus ist kahl');
 nehme('kaese',.16+.2*(1-n.need.freude),'Hat Lust auf etwas Gutes');nehme('gewuerz',.1+.25*g.neugier+Math.min(.2,n.taler/500),'Will etwas Fremdes schmecken');
 let nb=0,fr=null;const bek=[];for(const i in n.rel){const m=w.idx[i];if(m&&m.hab){bek.push(m);if(m.hab.sm>nb){nb=m.hab.sm;fr=m}}}nehme('schmuck',.05+Math.min(.75,n.taler/280)+(nb>h.sm?.35*g.neid:0)+.12*g.gier-.05*Math.min(8,h.sm),nb>h.sm&&g.neid>.5?`Neidet ${fr.name} den Schmuck`:'Will zeigen, was möglich ist');
 for(const e of w.erf)if(e.lebt&&kaufbar(e)&&!h.er.includes(e.id)){if((L['e'+e.id]||0)<1)continue;const l=bek.filter(m=>m.hab.er.includes(e.id));nehme('e'+e.id,.22+.3*g.neugier+(l.length?.4*g.neid:0),l.length&&g.neid>g.neugier?`Will auch haben, was ${l[0].name} hat`:`Ist neugierig auf ${e.n}`)}
 return b}
function einkaufen(w,n){const h=habe(w,n),q=n.need;for(let i=0;i<3;i++){const b=wunschVon(w,n);if(!b||!kaufe(w,n,b.k,1))return i;const k=b.k;fx(n,'muenze');
  if(k==='tuch'){h.kl=1;q.freude=klemm(q.freude+.1)}else if(k==='werk')h.wz=1;else if(k==='moebel'){h.mb=klemm(h.mb+.6);q.freude=klemm(q.freude+.15)}else if(k==='kaese')q.freude=klemm(q.freude+.12);else if(k==='gewuerz')q.freude=klemm(q.freude+.2);
  else if(k==='schmuck'){h.sm++;q.sinn=klemm(q.sinn+.15);q.freude=klemm(q.freude+.2);n.ruf=klemm((n.ruf??.6)+.04);merke(w,n,'Leistete sich Schmuck',.3)}else{const e=erfVon(w,k);h.er.push(e.id);if(h.er.length>12)h.er.shift();q.freude=klemm(q.freude+.25);if(!(n.kn??=[]).includes(e.id)&&R(w)<.3)n.kn.push(e.id);merke(w,n,'Kaufte: '+e.n,.3)}}return 3}

/* ---------- Was ausser dem Hauptprodukt entsteht ---------- */
const AMT={lehrer:1,waechter:1,richter:1.3,meister:1.4,bau:1.1,tueftler:.8,heiler:.6,priester:.7,kutscher:.7,schiffer:.7,lok:.8,fahrer:.7,pilot:.9};
function lohnAus(w,n,h,s){const f=AMT[n.job]||((berufVon(w,n.job)||{}).e==='wissen'?.8:0);if(!f||n.dienst>w.t)return;const b=Math.min(w.kasse*.05,.55*f*h*(.8+.4*s)*klemm(w.kasse/(w.npc.length*3),.35,1.5));if(b>0){w.kasse-=b;ein(n,b,'Lohn')}}
function nebenher(w,n,erz){const L=w.lager,j=n.job,p=w.npc.length;
 if(j==='holz'&&L.holz>p*.9&&L.moebel<vorratZiel(w,'moebel')*1.6){rohstoff(w,n,'holz',.6*erz);liefere(w,n,'moebel',.07*erz)}
 if(j==='schmied'&&L.erz>8&&L.schmuck<vorratZiel(w,'schmuck')*1.5&&R(w)<.35){rohstoff(w,n,'erz',.5*erz);liefere(w,n,'schmuck',.07*erz)}
 if(j==='hirte'&&alle('kaeserei').length&&L.milch>2){const m=rohstoff(w,n,'milch',Math.min(L.milch-1,1.2*erz));liefere(w,n,'kaese',m*.45)}
 // Neue Erzeugnisse stellt der Beruf her, aus dem die Erfindung stammt
 const e=w.erf.filter(e=>e.lebt&&e.j===j&&kaufbar(e)&&(L['e'+e.id]||0)<vorratZiel(w,'e'+e.id));if(e.length&&L.holz>20){const x=wahl(w,e);rohstoff(w,n,'holz',.3*erz);liefere(w,n,'e'+x.id,.09*erz)}}

/* ---------- Karawane: eine je Jahreszeit ---------- */
const KAR_AN=3*TPH, KAR_AB=17*TPH, KARWEG=5*TPH;
// Bricht nachts im Nachbarort auf und ist am Vormittag da
function karawaneLos(w){if(w.vk.ersatz){w.markt.kar=null;return}w.markt.kar={t:w.t,von:(w.t/TPD|0)%w.orte.length,ex:[],im:[]};if(R(w)<.07){w.markt.kar.weg=1;chronik(w,`Die Karawane aus ${w.orte[w.markt.kar.von].n} bleibt aus.`,1)}}
function karawane(w){const M=w.markt,L=w.lager,p=w.npc.length,hd=leute(w,'haendler');if(!M.kar||w.t-M.kar.t>=TPD)karawaneLos(w);if(!M.kar||M.kar.weg)return;
 handel(w,M.kar,w.orte[M.kar.von]||w.orte[0],1e9,null);if(M.kar.ex.length&&!M.erste){M.erste=1;chronik(w,'Die erste Karawane erreicht das Dorf und kauft Überschüsse.',3)}}
// Tausch mit einem Nachbarort. kap begrenzt die Fracht, fahrer bekommen einen Anteil am eigenen Transport.
function handel(w,K,ort,kap,fahrer){const M=w.markt,L=w.lager,p=w.npc.length,hd=leute(w,'haendler'),essbar=L.brot+L.korn,F_=Math.min(1,kap/(p*1.5));
 const bringe=(k,f)=>{const m=(vorratZiel(w,k)-(L[k]||0))*f*F_;if(m<.5)return;L[k]=(L[k]||0)+m;const a=M.an[k]??={};a[0]=(a[0]||0)+m;K.im.push([k,Math.round(m)])};
 bringe('salz',.8);bringe('gewuerz',.8);if(w.npc.some(n=>n.taler>90))bringe('schmuck',.5);if(L.tuch<vorratZiel(w,'tuch')*.5)bringe('tuch',.6);if(L.werk<vorratZiel(w,'werk')*.35)bringe('werk',.4);if(L.medizin<vorratZiel(w,'medizin')*.3)bringe('medizin',.4);if(essbar<p*2.5)bringe('korn',.35);if(L.erz<p*.02&&w.offen.berg)bringe('erz',.4);if(L.wolle<p*.02&&alle('weberei').length)bringe('wolle',.4);if(L.holz<p*.8)bringe('holz',.6);if(L.stein<p*.15&&w.offen.bruch)bringe('stein',.4);
 let topf=Math.min(kap,Math.max(p*.4,Math.min(p*5,p*72-geldmenge(w))));const l=warenVon(w).filter(k=>!FERN.includes(k)&&k!=='brot'&&k!=='milch').map(k=>[k,(L[k]||0)-vorratZiel(w,k)*(k==='korn'?1:1.1)]).filter(x=>x[1]>.5&&(x[0]!=='korn'||essbar>p*7)).sort((a,b)=>b[1]*grundpreis(w,b[0])-a[1]*grundpreis(w,a[0]));
 for(const[k,u]of l){if(topf<1)break;const pr=grundpreis(w,k)*(ort.will.includes(k)?1.35:1)*(hd.length?.8:.6)*(fahrer?1.1:1)*(1+bonus(w,'handel')*.3),m=Math.min(u*.55,topf/pr,k==='korn'?1e9:topf*.45/pr),b=m*pr;if(m<.3)continue;topf-=b;L[k]-=m;M.ausfuhr+=b;const zoll=hat(w,'zoll')?b*.12:0,sp=hd.length?(b-zoll)*.2:0;w.kasse+=zoll;if(sp)teile_(w,hd,sp,'Handel');const fl=fahrer&&fahrer.length?(b-zoll-sp)*.15:0;if(fl)teile_(w,fahrer,fl,'Lohn');erloes(w,k,m,b-zoll-sp-fl,1);K.ex.push([k,Math.round(m*10)/10,Math.round(b)])}}

/* ---------- Jeden Tag: Preise, Verschleiss, Buecher ---------- */
function tagMarkt(w){const M=w.markt,L=w.lager,p=w.npc.length,s=saison(w),d=w.t/TPD|0,alleW=warenVon(w);
 for(const k in L)if(/^e\d+$/.test(k)&&!alleW.includes(k))delete L[k];for(const o of[M.p,M.an,M.hist,M.vk,M.vkL])for(const k in o)if(!alleW.includes(k))delete o[k];
 for(const k of alleW){const z=vorratZiel(w,k),b=grundpreis(w,k),v=L[k]||0,soll=b*klemm((z/(v+.12*z))**.55,.4,3.2);M.p[k]=+(preisVon(w,k)+(soll-preisVon(w,k))*.2).toFixed(3);const a=M.an[k];if(a){let x=0;for(const i in a){if(+i&&!w.idx[i]){delete a[i];continue}x+=a[i]}if(x>v)for(const i in a){a[i]*=v/x;if(a[i]<.01)delete a[i]}}const h=M.hist[k]??=[];h.push(+M.p[k].toFixed(2));if(h.length>80)h.shift()}
 L.kaese*=.985;M.geb=+(M.geb+(klemm(.3-w.kasse/(p*5)*.22,.05,.3)-M.geb)*.2).toFixed(4);
 const net=n=>{let a=0;for(const k in n.einL||{})a+=n.einL[k];for(const k of['Rohstoffe'])a-=(n.ausL||{})[k]||0;return a};
 for(const n of w.npc){if(!erwachsen(w,n))continue;const h=habe(w,n);h.kl=Math.max(.05,h.kl-.045);if(n.job)h.wz=Math.max(0,h.wz-.06);h.mb=Math.max(0,h.mb-.008);n.need.freude=klemm(n.need.freude+.03*h.mb+Math.min(.03,h.er.length*.006)-(h.kl<.15?.03:0));if(s===3&&h.kl<.15&&L.tuch>1)n.hp-=.03}
 if(d%4===0){const bv={};for(const n of w.npc){n.einL=rund_(n.ein);n.ausL=rund_(n.aus);n.ein={};n.aus={};if(n.job){(bv[n.job]??=[]).push(net(n))}}M.verd=Object.fromEntries(Object.entries(bv).map(([j,l])=>[j,Math.round(l.reduce((a,b)=>a+b,0)/l.length)]));
  M.vkL=rund_(M.vk);M.vk={};for(const k of['arm','umsatz','einfuhr','ausfuhr']){M[k+'L']=Math.round(M[k]);M[k]=0}
  // Wer schlecht verdient und nicht gebraucht wird, sucht sich etwas anderes
  const l=Object.values(M.verd).sort((a,b)=>a-b),mi=l[l.length>>1]||0,ist={};for(const n of w.npc)if(n.job)ist[n.job]=(ist[n.job]||0)+1;for(const n of w.npc)if(n.job&&!n.fest&&!AMT[n.job]&&ist[n.job]>Math.max(1,(w.ziel[n.job]||0)*.9)&&net(n)<mi*.45&&R(w)<.15){ist[n.job]--;n.job=null;merke(w,n,'Gab den Beruf auf, er brachte zu wenig ein',-.2)}}
}
const rund_=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[k,Math.round(v*10)/10]).filter(e=>e[1]));
function heizkosten(w,m){const l=w.npc.filter(n=>erwachsen(w,n)&&n.taler>1);if(!l.length||m<=0)return;const je=preisVon(w,'holz')*m/l.length;let b=0;for(const n of l)b+=aus(n,Math.min(je,n.taler*.3),'Heizen');erloes(w,'holz',m,b)}
const heil=x=>x&&typeof x==='object'&&!Array.isArray(x);
function hebeMarkt(d){const zahlen=o=>heil(o)&&Object.values(o).every(Number.isFinite);let M=d.markt;if(M&&M.q&&!(heil(M.q)&&Object.keys(M.q).every(k=>/^\w+!?$/.test(k)&&Array.isArray(M.q[k])&&M.q[k].length===2&&M.q[k].every(Number.isFinite))))delete M.q;for(const k in LAGERNEU)if(!Number.isFinite(d.lager[k]))d.lager[k]=0;
 if(!heil(M)||!zahlen(M.p)||!heil(M.an)||!Object.values(M.an).every(zahlen)||!heil(M.hist)||!Object.values(M.hist).every(h=>Array.isArray(h)&&h.every(Number.isFinite))||!zahlen(M.vk)||!zahlen(M.vkL))M=d.markt={};
 const f=neuerMarkt();for(const k in f)if(M[k]===undefined||typeof f[k]==='number'&&!Number.isFinite(M[k]))M[k]=f[k];
 if(M.kar&&!(Array.isArray(M.kar.ex)&&Array.isArray(M.kar.im)&&Number.isFinite(M.kar.t)))M.kar=null;if(!zahlen(M.verd))M.verd={};
 for(const e of d.erf)if(e.werId===undefined){const x=d.npc.find(n=>n.name===e.wer);e.werId=x?x.id:0}
 for(const n of d.npc){for(const k of['ein','aus','einL','ausL'])if(!zahlen(n[k]))delete n[k];const h=n.hab;if(h&&!(heil(h)&&['kl','wz','mb','sm'].every(k=>Number.isFinite(h[k]))&&Array.isArray(h.er)))delete n.hab}}
