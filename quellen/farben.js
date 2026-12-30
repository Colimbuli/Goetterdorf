/* ============ FARBEN: jedes Material hat eigene Farben. Klassisch bleibt es bei vier Toenen. ============ */
const PAL=[['#e6f2c4','#9cc46c','#46794a','#14282a'],['#f3f0b8','#a9bd4c','#4f7a34','#1b2a1c'],['#f8e6bc','#dd9f52','#94513a','#2c1a26'],['#f5f9fb','#b3cbd8','#5f7f9c','#1a2440']],
 PALN=[['#b9cfa0','#4c7c70','#27485a','#0b1428'],['#cfcf92','#55784a','#274a46','#0b1822'],['#e0bf86','#855349','#4a2f49','#150f24'],['#cbdcec','#6681a6','#36497a','#0d1330']];
const FARBKEY='goetterdorf-farben';let bunt=true;try{bunt=localStorage.getItem(FARBKEY)!=='klassisch'}catch{}
const hexmix=(h,fn)=>'#'+[1,3,5].map((i,k)=>klemm(Math.round(fn(parseInt(h.slice(i,i+2),16),k)),0,255).toString(16).padStart(2,'0')).join('');
const nachtLager={},nachtFarbe=h=>nachtLager[h]??=h[0]==='#'?hexmix(h,(v,k)=>v*[.4,.47,.66][k]+[6,10,30][k]):h;
const dunkler=(h,f=.76)=>hexmix(h,v=>v*f);
const BUNT=[0,1,2,3].map(s=>[false,true].map(n=>{const P=['#fffaf0','#cfcac0','#7f7c8a','#1f2238'].map(h=>n?nachtFarbe(h):h);P.s=s;P.f=n?nachtFarbe:h=>h;return P}));
const palette=(s,nacht)=>bunt?BUNT[s][nacht?1:0]:(nacht?PALN:PAL)[s];
// k: Ton im klassischen Bild, h: Farbe oder vier Farben je Jahreszeit
const fb=(P,k,h)=>P.f?P.f(Array.isArray(h)?h[P.s]:h):P[k];
const fuell=(P,k)=>typeof k==='number'?P[k]:k;
const HAUTF=['#ffe0c6','#f4c49c','#dc9d6e','#aa6d45','#73482f'],HAARF=['#45384a','#6b4229','#99632f','#dba53f','#c4522b','#f1dd98'],KLEIDF=['#d8434a','#3f74d1','#3f9d55','#e8b530','#8a55bd','#e67e33','#2fa39b','#e277a4','#e9e4d6','#93683f'];
const HUT={bauer:['#fff2b8','#ecc85c','#c1912f'],meister:['#fff','#d8b13a','#39406b'],holz:['#fff','#c43f3a','#c43f3a'],lehrer:['#fff','#4a5aa8','#3a4a92'],x:['#fff','#5a9a4e','#e2543c'],schmied:['#8d6240','#8d6240','#8d6240'],heiler:['#ffffff','#ffffff','#d8434a']};
const GEBF={schule:'#2f9aa6',heiler:'#46b071',rathaus:'#3d6fd0',schmiede:'#5d6478',wirtshaus:'#b96a2c',saege:'#8d6d3d',hof:'#b03f33',baeckerei:'#e58f45',steinhuette:'#7d8494',mine:'#6b5a50',stall:'#a5562f',lager:'#9a7a45',kaeserei:'#e8bd3c',weberei:'#a35bb8',markt:'#df4f78',bad:'#48a7d8',bibliothek:'#6a4fa8',tempel:'#e2b233',theater:'#c23a5c',wache:'#4a5a86',gericht:'#58606f',laterne:'#a83a6e'};
const BERF={ernaehrung:'#e09a3a',arbeit:'#7a8292',freizeit:'#d65a8c',glaube:'#e2b233',gesundheit:'#46b071',bauen:'#b06a3a',zusammenleben:'#4a7fc8'};
const HAUSF=['#d2503e','#c96a35','#b94a55','#d2503e','#a8573a','#cf5b48'];
const WANDF={holz:'#cf9f66',stein:'#cfd2da',putz:['#f6ead0','#f3dfc0','#f7efdf','#efe3cf'],weiss:'#fafaf5'};
const DINGF={drache:[['#fff3cf','#f9b43f','#d23c36'],['#fff3cf','#e9d765','#3f9c4c'],['#fff3cf','#e59ad8','#7a4bb5']],vogel:[['#fff3cf','#59aee8','#2c6cb8'],['#fff3cf','#f0a03c','#cf4a30']],vierbeiner:[['#fff1dc','#cf9558','#8d5a34'],['#ffffff','#c9ccd6','#7c8192']],schlange:[['#fff3cf','#86cf5e','#3f9148'],['#fff3cf','#f0bb4a','#a8552f']],geist:[['#f6f9ff','#b8c8f2','#7f92d0']],riese:[['#f0c294','#7f9f4e','#614832']],fisch:[['#ffe9c8','#f59a44','#d85a2c'],['#e8fbff','#5cc3d8','#2b7fae']],
 turm:[['#fffaf0','#b9bfcb','#838a9c']],statue:[['#efece4','#c2bdb0','#918d9b']],baum:[['#fff','#86cf5e','#3f9148']],garten:[['#ffd84a','#7cc35a','#3f8f45']],schiff:[['#fffaf0','#e9dcbc','#93603a']],tor:[['#fffaf0','#c0c4ce','#c9523c']],haus:[['#f6ead0','#7fc4e6','#c9523c']]};
const dingPalette=(P,d)=>{if(!P.f)return P;const l=DINGF[d.form]||DINGF.haus,q=l[d.zug.includes('feuer')?0:d.id%l.length].map(P.f);return[...q,P[3]]};
const alleBilderNeu=()=>{cache.clear();bauLager.clear();formLager.clear();moebelLager.clear();fzLager.clear();dingCache.clear();bodenLager.clear();for(const k in tierLager)delete tierLager[k];for(const k in wagenLager)delete wagenLager[k]};
function schalteFarben(){bunt=!bunt;try{localStorage.setItem(FARBKEY,bunt?'bunt':'klassisch')}catch{}alleBilderNeu()}
