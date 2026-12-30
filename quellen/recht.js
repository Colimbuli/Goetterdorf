/* ============ RECHT, STEUERN, GEWERBE ============ */
const RECHT=['Faustrecht','Dorfrat','Richter','Geschriebenes Recht','Verfassung'];
const RECHTT=['Jeder sorgt selbst für Vergeltung','Die Ältesten schlichten Streit','Ein Richter urteilt im Gericht','Gesetze stehen schwarz auf weiß','Auch Mächtige müssen sich an Regeln halten'];
const hat=(w,k)=>w.gesetze.some(g=>g.k===k);
const arm=n=>n.taler<6, zaehl=(w,a,j=10)=>w.taten.filter(t=>(!a||t.art===a)&&w.t-t.t<TPY*j).length;
// not: wie dringend, fuer: Haltung einer Person von -1 bis 1, weg: ersetzt dieses Gesetz
const GES={
 eigentum:{n:'Schutz des Eigentums',t:'Wer stiehlt, zahlt das Gestohlene doppelt zurück',not:w=>zaehl(w,'diebstahl')/4,fuer:(w,n)=>.35+n.taler/150-n.gene.gier*.6},
 strafe_mild:{n:'Milde Strafen',t:'Vergehen werden mit Arbeitsdienst gesühnt',weg:'strafe_hart',not:w=>zaehl(w)/9,fuer:(w,n)=>n.gene.klug*.7+n.gene.gesellig*.4-n.gene.jaehzorn*.9},
 strafe_hart:{n:'Harte Strafen',t:'Vergehen führen in den Arrest, im Wiederholungsfall zur Verbannung',weg:'strafe_mild',not:w=>zaehl(w)/11,fuer:(w,n)=>n.gene.jaehzorn*.9+n.gene.fromm*.3-n.gene.klug*.6-(n.taten?.5:0)},
 schulpflicht:{n:'Schulpflicht',t:'Alle Kinder müssen länger lernen',not:w=>w.tech[TI.schrift].lebt?.6:.1,fuer:(w,n)=>n.gene.klug*.9-.3-(n.kinder.length>3?.2:0)},
 armenhilfe:{n:'Armenhilfe',t:'Die Dorfkasse unterstützt Bedürftige',not:w=>w.npc.filter(arm).length/w.npc.length*2.2,fuer:(w,n)=>(arm(n)?.7:-.1)+n.gene.gesellig*.4-n.gene.gier*.6},
 kopfsteuer:{n:'Kopfsteuer',t:'Alle Erwachsenen zahlen gleich viel',weg:'einkommensteuer',not:w=>w.kasse<130?.8:.1,fuer:(w,n)=>n.taler/70-.35-n.gene.gier*.4+n.gene.fromm*.2},
 einkommensteuer:{n:'Einkommensteuer',t:'Wer mehr verdient, zahlt mehr',weg:'kopfsteuer',ab:3,not:w=>w.kasse<130?.8:hat(w,'kopfsteuer')&&w.unmut>.25?.7:.15,fuer:(w,n)=>.35-n.taler/90-n.gene.gier*.3+n.gene.klug*.3},
 zoll:{n:'Zoll',t:'Die Karawane zahlt Abgaben an die Dorfkasse',not:w=>w.kasse<w.npc.length*2?.75:.3,fuer:(w,n)=>.35-(n.job==='haendler'?1.2:0)-n.gene.gier*.3+n.gene.klug*.2},
 erbsteuer:{n:'Erbsteuer',t:'Ein Viertel jedes Erbes geht an das Dorf',ab:3,not:w=>w.kasse<130?.5:.15,fuer:(w,n)=>.2-n.taler/80-n.gene.gier*.3},
 ruhetag:{n:'Ruhetag',t:'Einmal im Jahr ruht die Arbeit',not:w=>.35+last_(w,'laerm'),fuer:(w,n)=>.45-n.gene.fleiss*.7+n.gene.fromm*.4},
 glaubensfreiheit:{n:'Glaubensfreiheit',t:'Niemand muss beten',weg:'glaubenspflicht',ab:2,not:w=>hat(w,'glaubenspflicht')?.6:.3,fuer:(w,n)=>.55-n.gene.fromm*1.1+n.gene.klug*.3},
 glaubenspflicht:{n:'Glaubenspflicht',t:'Alle müssen regelmäßig zum Schrein',weg:'glaubensfreiheit',not:w=>w.npc.reduce((s,n)=>s+n.glaube,0)/w.npc.length<.35?.6:.15,fuer:(w,n)=>n.gene.fromm*1.2-.65},
 waldschutz:{n:'Waldschutz',t:'Es darf weniger Holz geschlagen werden',not:w=>w.wald<.4?.9:0,fuer:(w,n)=>.2+n.gene.klug*.5-(n.job==='holz'?.8:0)},
 gewerbe_regeln:{n:'Regeln für das Gewerbe',t:'Das Haus zur Laterne wird geprüft und besteuert',ew:1,weg:'gewerbe_verbot',not:w=>alle('laterne').length?.7:0,fuer:(w,n)=>.3+n.gene.klug*.4-n.gene.fromm*.5},
 gewerbe_verbot:{n:'Verbot des Gewerbes',t:'Das Haus zur Laterne muss schließen',ew:1,weg:'gewerbe_regeln',not:w=>alle('laterne').length?.5:0,fuer:(w,n)=>n.gene.fromm*1.1+n.gene.neid*.2-.75-(n.job==='gewerbe'?1:0)}};
const darfGesetz=(w,k)=>{const G=GES[k];return(!G.ew||w.gewerbe)&&(G.ab||1)<=w.recht.st};
function erlasse(w,k,ja,nein,von){const G=GES[k];if(G.weg){const i=w.gesetze.findIndex(g=>g.k===G.weg);if(i>=0){chronik(w,`${GES[G.weg].n}: abgelöst.`,2);w.gesetze.splice(i,1)}}
 w.gesetze.push({k,seit:w.t,ja,nein,von:von||'',txt:''});if((k==='kopfsteuer'||k==='einkommensteuer')&&!w.satz)w.satz=.08;chronik(w,von?`Neues Gesetz: ${G.n}. ${ja} dafür, ${nein} dagegen. Vorgeschlagen von ${von}.`:`Eine göttliche Stimme verkündet ein Gesetz: ${G.n}.`,3)}
function hebeAuf(w,k,txt){const i=w.gesetze.findIndex(g=>g.k===k);if(i<0)return;w.gesetze.splice(i,1);if(!hat(w,'kopfsteuer')&&!hat(w,'einkommensteuer'))w.satz=0;chronik(w,txt||`${GES[k].n} wird abgeschafft.`,3)}
function abstimmung(w,f){let ja=0,nein=0;for(const n of w.npc)if(alter(w,n)>=18)(f(n)+gauss(w)*.25>0)?ja++:nein++;return[ja,nein]}
function ratsjahr(w){const st=w.recht.st,j=jahr(w);
 if(st===0&&j>3&&(w.stat.taten||0)>=3){w.recht.st=1;chronik(w,'Nach Diebstahl und Streit gründen die Ältesten einen Dorfrat.',3)}
 else if(st===1&&alle('gericht').length){w.recht.st=2;chronik(w,'Im neuen Gericht urteilt nun ein Richter.',3)}
 else if(st===2&&w.tech[TI.schrift].lebt&&w.gesetze.length>=2){w.recht.st=3;chronik(w,'Die Gesetze werden aufgeschrieben. Willkür wird seltener.',3)}
 else if(st===3&&w.gesetze.length>=5&&hatErf(w,'zusammenleben')>=2){w.recht.st=4;chronik(w,'Das Dorf gibt sich eine Verfassung.',3)}
 if(w.recht.st<1)return;
 // Unbeliebte Gesetze kippen
 for(const g of[...w.gesetze])if(w.t-g.seit>TPY*8&&!g.gott&&R(w)<.12){const G=GES[g.k],[ja,nein]=abstimmung(w,n=>G.fuer(w,n)+G.not(w)*.6);if(nein>ja*1.15)return hebeAuf(w,g.k,`${G.n} wird abgeschafft. ${nein} gegen ${ja} Stimmen.`)}
 if(R(w)<.45)return;
 let b=null,s=.34;for(const k in GES)if(!hat(w,k)&&darfGesetz(w,k)&&!w.gesetze.some(g=>g.k===GES[k].weg&&w.t-g.seit<TPY*14)&&!((w.recht.nein||{})[k]>w.t)){const v=GES[k].not(w)*(.7+R(w)*.6)-(GES[k].weg&&hat(w,GES[k].weg)?.35:0);if(v>s){s=v;b=k}}
 if(!b)return;const G=GES[b],[ja,nein]=abstimmung(w,n=>G.fuer(w,n)+Math.min(1,G.not(w))*.45),l=w.npc.filter(n=>alter(w,n)>=18);if(!l.length)return;const von=l.reduce((a,n)=>G.fuer(w,n)>G.fuer(w,a)?n:a).name;
 if(ja>nein)erlasse(w,b,ja,nein,von);else{(w.recht.nein??={})[b]=w.t+TPY*7;chronik(w,`Abgelehnt: ${G.n}. ${nein} gegen ${ja} Stimmen.`,2)}}

function urteil(w,t,o,art){const st=w.recht.st,r=w.npc.find(n=>n.job==='richter'&&n!==t);
 if(art==='bestechung')return'';
 if(st===0){if(o&&alter(w,o)>=16&&(o.gene.jaehzorn>.45||o.gene.neid>.6))o.groll=t.id;return o?'Es gibt kein Gericht, also bleibt nur die Vergeltung.':''}
 if(st>=2&&r&&t.taler>20&&r.gene.gier>.5&&R(w)<(st>=4?.12:.35)){t.taler-=15;r.taler+=15;if(R(w)<.4){r.job=null;r.fest=0;r.ruf=klemm((r.ruf??.6)-.3);setTimeoutTat(w,r);return`${r.name} ließ sich bestechen und verliert das Richteramt.`}if(o)o.groll=t.id;return'Freispruch, obwohl alle Bescheid wissen.'}
 let s;const geld=Math.min(t.taler,hat(w,'eigentum')&&art==='diebstahl'?16:8);t.taler-=geld;if(o)o.taler+=geld;else w.kasse+=geld;s=geld>=1?`Zahlt ${Math.round(geld)} Taler Buße`:'Kann keine Buße zahlen';
 if(hat(w,'strafe_hart')){if((t.taten||0)>=4&&R(w)<.5&&t.job!=='meister'){t.fort=1;return'Wird aus dem Dorf verbannt.'}t.haft=w.t+TPD*(4+Math.min(8,t.taten||1));t.act=null;s+=' und muss in den Arrest'}
 else if(hat(w,'strafe_mild')){t.dienst=w.t+TPD*4;s+=' und leistet Arbeitsdienst'}
 return s+'.'}
function setTimeoutTat(w,r){w.taten.push({t:w.t,art:'bestechung',wer:r.name,id:r.id,opfer:'',urteil:'Verliert das Amt'})}
function steuern(w){const k=hat(w,'kopfsteuer'),e=hat(w,'einkommensteuer');if(k||e)for(const n of w.npc){if(alter(w,n)<18||n.taler<2)continue;let b=k?w.satz*7:Math.max(0,n.taler-12)*w.satz*.16;if(n.gene.gier>.62&&R(w)<.5){if(R(w)<.02+(e?.02:0)&&!(n.letzte&&w.t-n.letzte<TPY*4))tat(w,'steuer',n,null);b*=.3}b=aus(n,b,'Steuern');w.kasse+=b;w.steuerJahr=(w.steuerJahr||0)+b}
 if(hat(w,'armenhilfe'))for(const n of w.npc)if(alter(w,n)>=16&&n.taler<4&&w.kasse>40){ein(n,1.5,'Armenhilfe');w.kasse-=1.5}
 if((w.t/TPD|0)%4===0&&(k||e)){w.satz=klemm(w.satz+(w.kasse<120?.02:w.kasse>300?-.02:0),.02,.35);w.steuerLetzt=Math.round(w.steuerJahr||0);w.steuerJahr=0}
 // Unmut und Aufstand
 let u=0;const p=w.npc.length,rl=w.npc.filter(n=>alter(w,n)>=18).map(n=>n.taler).sort((a,b)=>b-a),rs=rl.reduce((a,b)=>a+b,0)||1,kluft=klemm(rl.slice(0,Math.ceil(rl.length*.1)).reduce((a,b)=>a+b,0)/rs-.25,0,.6);w.kluft=+kluft.toFixed(2);const hun=w.npc.filter(n=>n.need.satt<.15).length/p,z=(k||e?w.satz*(k?1.5:1.1):0)+(hat(w,'strafe_hart')?.08:0)+(hat(w,'glaubenspflicht')?.1:0)+(hat(w,'glaubensfreiheit')?-.05:0)+hun*1.5+last_(w,'neid')*.5+kluft*(hat(w,'armenhilfe')?.35:.6)+(w.t<(w.hungerT||0)?.15:0)+(w.recht.st>=4?-.08:0)-(hat(w,'armenhilfe')?.06:0)-(hat(w,'ruhetag')?.04:0);
 for(const n of w.npc){n.unmut=klemm((n.unmut||0)+(z*(1.3-n.gene.gesellig*.6)+(arm(n)&&(k||e)?.12:0)+.25-stimmung(w,n)*.42-(n.unmut||0))*.06);u+=n.unmut}w.unmut=+(u/p).toFixed(3);
 if(w.unmut>.42&&(w.aufstandT||0)<w.t&&R(w)<.06){w.aufstandT=w.t+TPY*12;const m=w.npc.find(n=>n.job==='meister');if(m){m.job=null;m.fest=0;merke(w,m,'Wurde vom Hof gejagt',-.8);m.abgesetzt=w.t}for(const x of['kopfsteuer','einkommensteuer','strafe_hart','glaubenspflicht'])if(hat(w,x)){const i=w.gesetze.findIndex(g=>g.k===x);w.gesetze.splice(i,1)}w.satz=0;
  const b=w.kasse*.5;w.kasse-=b;for(const n of w.npc)n.taler+=b/p;for(const n of w.npc){n.unmut*=.4;if(R(w)<.12)n.hp=klemm(n.hp-.15,.1)}chronik(w,`Aufstand! ${m?m.name+' verliert das Amt, ':''}verhasste Gesetze fallen, die Dorfkasse wird geplündert.`,3)}}

/* ---------- Gewerbe: nur Erwachsene, nur freiwillig, nur mit Schalter. Gezeigt wird nichts. ---------- */
const ERW=18;
const willGewerbe=(w,n)=>w.gewerbe&&!hat(w,'gewerbe_verbot')&&alter(w,n)>=ERW+2&&alter(w,n)<60&&!n.partner&&(n.taler<12||n.gene.gesellig>.6)&&n.gene.fromm<.55;
function schalteGewerbe(w,an){w.gewerbe=!!an;if(an)return;for(const n of w.npc){if(n.job==='gewerbe'){n.job=null;n.fest=0}if(n.act&&n.act.k==='laterne')n.act=null}for(const g of[...GL])if(g.art==='laterne')abreissen(w,g,`${g.name} schließt.`);for(const k of['gewerbe_regeln','gewerbe_verbot']){const i=w.gesetze.findIndex(g=>g.k===k);if(i>=0)w.gesetze.splice(i,1)}}
function tagRecht(w){const d=w.t/TPD|0;steuern(w);if(d%4===1)ratsjahr(w);
 for(const n of w.npc){n.ruf=klemm((n.ruf??.6)+(n.ruf<.6?.008:0));if(n.job==='gewerbe'&&(!willGewerbe(w,n)&&R(w)<.2||R(w)<.02)){n.job=null;n.fest=0}
  // Unredliche Geschaefte
  if((n.job==='haendler'||n.job==='wirt'||n.job==='meister')&&n.gene.gier>.6&&!(n.letzte&&w.t-n.letzte<TPY*3)&&R(w)<.02*(1-furcht(w))){n.letzte=w.t;const b=Math.min(w.kasse*.15,14);w.kasse-=b;n.taler+=b;if(erwischt(w))tat(w,'betrug',n,null)}}
 for(const n of[...w.npc])if(n.fort)stirb(w,n,'verbannt')}
