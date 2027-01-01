/* Goetterdorf. Erzeugt von bau.py, bitte nur quellen/ aendern. */
(()=>{
document.title='Götterdorf';
{if(!document.querySelector('meta[name=viewport]')){const m=document.createElement('meta');m.name='viewport';m.content='width=device-width,initial-scale=1';document.head.append(m)}
const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;700&family=Pixelify+Sans:wght@500;700&display=swap';document.head.append(l);
const s=document.createElement('style');s.textContent="\n:root{color-scheme:light;--shell:#cbc8bf;--hell:#f1efe8;--ink:#20244f;--rot:#9c1c56;--rand:#4c4e60;--matt:#5b5e7c;--linie:#b1aea4;--pix:\"Pixelify Sans\",\"Courier New\",monospace}\n*{box-sizing:border-box;min-width:0}\nhtml,body{height:100%;margin:0}\nbody{background:var(--shell);color:var(--ink);font:16px/1.45 Overpass,system-ui,sans-serif;overflow:hidden}\nbutton{font:500 16px var(--pix);color:var(--ink);background:none;border:0;padding:0 10px;min-height:44px;cursor:pointer;touch-action:manipulation}\nbutton:focus-visible,input:focus-visible{outline:3px solid var(--rot);outline-offset:1px}\nh1,h2,h3{font-family:var(--pix);line-height:1.1;margin:0}p{margin:0}\n#app{height:100dvh;display:grid;grid-template:\"k\" auto \"s\" minmax(200px,42dvh) \"m\" auto \"t\" auto \"p\" minmax(0,1fr)/minmax(0,1fr)}\n@media(min-width:760px){#app{grid-template:\"k k\" auto \"s t\" auto \"s p\" minmax(0,1fr) \"m p\" auto/minmax(0,1fr) 380px}}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n\n\n#kopf{grid-area:k;display:flex;align-items:center;gap:10px;padding:4px 12px;flex-wrap:wrap}\n#kopf h1{display:none}@media(max-width:559px){#kopf{gap:4px;padding:6px 10px}#tempo{flex:1 0 100%!important}#datum{flex:1 1 0!important}#tempo button{flex:1}}#datum{font:500 17px/1.15 var(--pix);flex:1}\n#tempo{display:flex;background:var(--rand);border-radius:8px;overflow:hidden}\n#tempo button{color:#e4e2ee;padding:0 9px;font-size:15px}#tempo button[aria-pressed=true]{background:var(--rot);color:#fff}\n@media(min-width:560px){#kopf h1{display:block;font-size:30px}}\n#mini{position:absolute;left:16px;top:14px;width:184px;height:160px;border:2px solid var(--ink);border-radius:8px;image-rendering:pixelated;touch-action:none;cursor:pointer}#mini[hidden]{display:none}\n\n\n#schirm{grid-area:s;position:relative;background:var(--rand);padding:8px 10px 12px;border-radius:0 0 26px 0}\n#bild{width:100%;height:100%;display:block;touch-action:none;cursor:pointer;background:#9bbc7f}\n#zoom{position:absolute;right:16px;top:14px;display:flex;flex-direction:column;gap:6px}\n#zoom button{width:44px;background:#f1efe8e6;border:2px solid var(--ink);border-radius:6px;font-size:22px;padding:0;line-height:1}\n#box{position:absolute;left:18px;right:18px;bottom:20px;max-width:640px;margin:auto;background:#fbfaf4;border:3px solid var(--ink);border-radius:8px;box-shadow:0 0 0 3px #fbfaf4,0 0 0 5px var(--ink);padding:9px 12px;font:500 17px/1.25 var(--pix);cursor:pointer}\n#box[hidden]{display:none}#box div{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px}#box div button{border:2px solid var(--ink);border-radius:6px;font-size:14px;line-height:1.1;padding:4px 6px}\n#box div button:hover{background:var(--ink);color:#fff}\n\n\n#macht{grid-area:m;padding:8px 10px 6px}\n#glaube{display:flex;align-items:center;gap:8px;font:500 15px var(--pix)}#glaube i{flex:1;height:10px;background:#a7a49a;border-radius:5px;overflow:hidden}#glaube b{display:block;height:100%;background:var(--rot);width:0}\n#kraefte{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:6px}\n#kraefte button{background:var(--rot);color:#fff;border-radius:22px;padding:3px 2px;line-height:1.05;font-size:15px;box-shadow:0 3px 0 #5f0f34}\n#kraefte button small{display:block;font:600 13px Overpass,system-ui,sans-serif}#kraefte button:active{transform:translateY(2px);box-shadow:0 1px 0 #5f0f34}\n#kraefte button.arm{background:var(--ink);box-shadow:0 3px 0 #0b0d28}#kraefte button.zu{background:#7d7a83;box-shadow:0 3px 0 #55535b}\n\n\n#tabs{grid-area:t;display:flex;overflow-x:auto;scrollbar-width:none;background:var(--ink)}#tabs button{flex:1 1 auto;color:#cfd0e6;padding:0 7px;font-size:15px}@media(max-width:400px){#tabs button{font-size:14px!important}}#tabs button[aria-selected=true]{background:var(--hell);color:var(--ink)}\n#blatt{grid-area:p;background:var(--hell);overflow-y:auto;padding:12px 14px 28px;overscroll-behavior:contain}\n#blatt h2{font-size:24px}#blatt h3{font-size:18px;margin:16px 0 5px}\n.wer{display:flex;gap:12px;align-items:center}.wer canvas{width:56px;height:56px;image-rendering:pixelated;background:#fff;border:2px solid var(--ink);border-radius:6px;flex:none}\n.tun{background:var(--ink);color:#fff;border-radius:8px;padding:9px 12px;margin-top:10px}.tun b{font:700 18px var(--pix);display:block}\n.z{display:grid;grid-template-columns:7.2em minmax(0,1fr) 3em;gap:8px;align-items:center;font-size:15px;line-height:1.5}.z i{height:9px;background:#d3d0c6;display:block}.z i b{display:block;height:100%;background:var(--ink)}.z.rot i b{background:var(--rot)}.z span:last-child{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}\n.z.erst{font-weight:700}.leise{color:var(--matt);font-size:14.5px}\n.chips{display:flex;flex-wrap:wrap;gap:5px}.chips button,.knopf{border:2px solid var(--ink);border-radius:7px;font:600 15px Overpass,system-ui,sans-serif;padding:0 10px}\n.chips button small{font-weight:400;font-size:13px}.knopf:hover,.chips button:hover{background:var(--ink);color:#fff}\n.zeile{padding:6px 0;border-bottom:1px solid var(--linie);line-height:1.35}.zeile time{font:500 14px var(--pix);color:var(--matt);display:block}.zeile.w3{font-weight:700}\n.gen{display:grid;grid-template-columns:7.2em minmax(0,1fr) 4.6em;gap:8px;align-items:center;padding:5px 0;border-bottom:1px solid var(--linie);font-size:15px}.gen svg{width:100%;height:36px;display:block;overflow:visible}.gen span:last-child{text-align:right;line-height:1.2}\n#blatt .fl{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-right:-14px;padding-right:14px}.fl button{flex:none}.fl button[aria-pressed=true]{background:var(--ink);color:#fff}\n.lk{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}.lk input{grid-column:1/-1}.lk input,.lk select{font:16px Overpass,system-ui,sans-serif;color:var(--ink);background:#fff;border:2px solid var(--ink);border-radius:7px;min-height:44px;padding:0 9px;width:100%}\n#lliste{margin-top:10px}.lz{display:flex;align-items:center;border-bottom:1px solid var(--linie)}.lz>button[data-id]{flex:1;display:flex;gap:10px;align-items:center;text-align:left;padding:5px 0;font:15px/1.3 Overpass,system-ui,sans-serif}.lz>button[data-id]>span{flex:1;min-width:0}.lz em{font-style:normal;font-weight:700;text-align:right;flex:none;font-variant-numeric:tabular-nums}.lz small{display:block;font-weight:400;font-size:14px;color:var(--matt)}\n.lz img,.favs img{image-rendering:pixelated;flex:none;background:#fff;border:2px solid var(--ink);border-radius:6px}.stern{width:44px;flex:none;padding:0;font:24px/1 system-ui,sans-serif;color:var(--rot)}\n.favs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:-4px 0 10px;padding-bottom:4px}.favs button{flex:none;width:60px;padding:0;display:grid;justify-items:center;gap:2px}.favs small{font:13px/1.2 Overpass,system-ui,sans-serif;max-width:60px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.favs button[aria-pressed=true] img{border-color:var(--rot);box-shadow:0 0 0 2px var(--rot)}.favs button[aria-pressed=true] small{font-weight:700}\n.wk{margin-left:auto;flex:none!important;display:flex;align-items:center}\n.paar{display:grid!important;grid-template-columns:1fr 1fr;gap:6px}.paar label,.ein label{font-size:14px;color:var(--matt);display:grid;gap:2px}.ein{display:grid!important}\nlabel.sch input[type=checkbox]{flex:none}label.sch{display:flex;gap:10px;align-items:center;min-height:44px}label.sch input{width:22px;height:22px;accent-color:var(--rot)}\n\n\n#fenster{position:fixed;inset:0;background:#14162fb0;display:flex;justify-content:center;z-index:5}#fenster[hidden]{display:none}\n#fenster>div{background:var(--hell);width:100%;max-width:620px;height:100%;display:flex;flex-direction:column}\n#fkopf{background:var(--ink);color:#fff;display:flex;align-items:center;gap:10px;padding:4px 4px 4px 14px}#fkopf h2{flex:1;font-size:22px}#fkopf button{color:#fff}\n#finhalt{flex:1;overflow-y:auto;padding:6px 14px 24px;overscroll-behavior:contain}#finhalt h3{font-size:19px;margin:20px 0 6px}\n#ffuss{display:flex;gap:8px;padding:10px 14px;border-top:2px solid var(--ink)}#ffuss:empty{display:none}#ffuss button{flex:1}\n.voll{background:var(--rot)!important;color:#fff!important;border-color:var(--rot)!important}\n.f{display:grid;grid-template-columns:7.2em minmax(0,1fr) 2.8em;gap:8px;align-items:center;min-height:44px}.f.breit{grid-template-columns:7.2em minmax(0,1fr)}.f output{text-align:right;font-variant-numeric:tabular-nums}\n.f input[type=range]{width:100%;height:32px;margin:0;accent-color:var(--rot)}\n#fenster input:not([type=range]):not([type=checkbox]):not([type=file]),#fenster select{font:16px Overpass,system-ui,sans-serif;color:var(--ink);background:#fff;border:2px solid var(--ink);border-radius:7px;min-height:44px;padding:0 9px;width:100%}\n.zz{border:2px solid var(--linie);border-radius:8px;padding:8px;margin-bottom:8px;display:grid;gap:6px}.zz>div{display:flex;gap:6px;align-items:center}.zz .knopf{min-width:44px;padding:0 6px}.zz .knopf:disabled{opacity:.35}\n.teil{padding:3px 0 3px 12px;font-size:15px}.teil.ok{color:var(--matt)}.z.zwei{grid-template-columns:minmax(0,1fr) 2.6em}.z.zwei span:first-child{grid-column:1/-1}\n.zz textarea{font:16px/1.4 Overpass,system-ui,sans-serif;width:100%;border:2px solid var(--ink);border-radius:7px;padding:8px;color:var(--ink);background:#fff;resize:vertical}.tz{border-top:1px solid var(--linie);padding-top:8px;display:grid!important;gap:6px;grid-template-columns:minmax(0,1fr)}.tz>div{display:flex;gap:6px;align-items:center}\n.urteil{background:var(--ink);color:#fff;border-radius:7px;padding:8px 10px}\n.wort{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;margin:14px 0}.wort canvas{width:44px;height:44px;image-rendering:pixelated;background:#fff;border:2px solid var(--ink);border-radius:6px}.wort.r{grid-template-columns:minmax(0,1fr) 44px}.wort.r canvas{order:2}.wort p{background:#fff;border:2px solid var(--ink);border-radius:8px;padding:8px 11px;font-size:17px}.wort.r p{background:#fbe9f1}\n.platz{padding:10px 0;border-bottom:1px solid var(--linie)}.platz .chips{margin-top:6px}.warn{color:var(--rot);font-weight:700}\n";document.head.append(s);
document.body.insertAdjacentHTML('beforeend',"<div id=\"app\">\n\n<header id=\"kopf\"><h1>Götterdorf</h1><div id=\"datum\" aria-live=\"off\"></div><button id=\"standknopf\" class=\"knopf\">Spielstände</button>\n<div id=\"tempo\" role=\"group\" aria-label=\"Tempo\"><button data-v=\"0\">Pause</button><button data-v=\"4.5\">Schritt</button><button data-v=\"57.6\">Normal</button><button data-v=\"576\">Raffer</button></div></header>\n\n<section id=\"schirm\" aria-label=\"Dorfkarte\"><canvas id=\"bild\" tabindex=\"0\" aria-label=\"Karte des Dorfes. Tippe auf Menschen oder Gebäude.\"></canvas>\n<canvas id=\"mini\" width=\"184\" height=\"160\" hidden aria-label=\"Übersichtskarte. Tippen springt dorthin.\"></canvas><div id=\"zoom\"><button id=\"zp\" aria-label=\"Näher heran\">+</button><button id=\"zm\" aria-label=\"Weiter weg\">−</button><button id=\"zk\" aria-label=\"Übersichtskarte\" aria-pressed=\"false\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 11 11\" shape-rendering=\"crispEdges\" fill=\"currentColor\" style=\"display:block;margin:auto\"><path d=\"M1 2h3v1h3v-1h3v7h-3v1h-3v-1h-3zM2 3v5h2v-5zM5 4v5h1v-5zM7 3v5h2v-5z\" fill-rule=\"evenodd\"/></svg></button></div><div id=\"box\" role=\"status\" hidden></div></section>\n\n<section id=\"macht\" aria-label=\"Göttliche Kräfte\"><div id=\"glaube\"><span>Glaube</span><i><b></b></i><span id=\"gz\"></span></div><div id=\"kraefte\"></div></section>\n\n<nav id=\"tabs\" role=\"tablist\"><button role=\"tab\" data-t=\"person\">Person</button><button role=\"tab\" data-t=\"leute\">Leute</button><button role=\"tab\" data-t=\"dorf\">Dorf</button><button role=\"tab\" data-t=\"markt\">Markt</button><button role=\"tab\" data-t=\"wissen\">Wissen</button><button role=\"tab\" data-t=\"recht\">Recht</button><button role=\"tab\" data-t=\"geschichte\">Geschichte</button></nav>\n<section id=\"blatt\" role=\"tabpanel\" tabindex=\"0\"></section>\n\n<div id=\"fenster\" hidden role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"ftitel\"><div><div id=\"fkopf\"><h2 id=\"ftitel\"></h2><button id=\"fzu\">Schließen</button></div><div id=\"finhalt\"></div><div id=\"ffuss\"></div></div></div>\n</div>");}
/* ============ KARTE: 184 x 160 Felder. Grundstuecke sind fest, Gebaeude darauf kommen und gehen. ============ */
const W=184, H=160, QX=46, QY=40;          // das fruehere Tal (92 x 80) liegt in der Mitte
const OX=23+QX, OY=20+QY;                  // darin der alte Dorfkern
const boden=new Array(W*H).fill('g'), I=(x,y)=>y*W+x;
const hs=(x,y)=>{const v=Math.sin(x*91.7+y*237.3)*24634.63;return v-Math.floor(v)};
// Gebiete muessen erst erschlossen werden. Rechtecke: x, y, Breite, Hoehe. Die Reihenfolge entscheidet bei Ueberlappung.
const GEBIET={kern:{n:'Dorfkern',r:[]},nordwald:{n:'Nordwald',r:[[47,41,34,22]],holz:60,werk:4,p:46,t:'Viel mehr Holz'},bruch:{n:'Steinbruch',r:[[103,41,20,22]],holz:70,werk:6,p:44,t:'Stein zum Bauen'},
 west:{n:'Westweiden',r:[[47,63,21,38]],holz:90,werk:6,p:48,t:'Platz für Vieh und Häuser'},ost:{n:'Ostfelder',r:[[116,67,21,34]],holz:110,werk:8,p:56,t:'Neue Felder und Bauland'},
 berg:{n:'Erzberg',r:[[123,41,14,26]],holz:140,werk:14,stein:40,p:54,t:'Erz für besseres Werkzeug'},sued:{n:'Südufer',r:[[47,101,90,18]],holz:180,werk:14,stein:90,p:66,t:'Land jenseits des Flusses'},
 ebene:{n:'Westebene',r:[[1,40,46,79]],holz:200,werk:16,stein:60,p:85,t:'Große Felder und viel Bauland'},hochland:{n:'Hochland',r:[[137,40,46,79]],holz:220,werk:18,stein:80,p:105,t:'Weites, flaches Land mit Feldern'},
 see:{n:'Seeland',r:[[1,1,64,39]],holz:240,werk:20,stein:100,p:125,t:'Wasser, Fisch und Bauland'},gebirge:{n:'Gebirge',r:[[65,1,118,39]],holz:280,werk:30,stein:140,p:140,t:'Stein, Erz und tiefe Wälder'},
 kueste:{n:'Küste',r:[[1,119,182,40]],holz:320,werk:30,stein:180,p:165,t:'Strand, Hafenplatz und Bauland'}};
const gebietVon=(x,y)=>{for(const k in GEBIET)for(const[a,b,c,d]of GEBIET[k].r)if(x>=a&&x<a+c&&y>=b&&y<b+d)return k;return'kern'};
const KERN=[ // die 20 Gebaeude des alten Dorfs, Reihenfolge ist wichtig fuer alte Spielstaende
 ['haus',2,5,4,3],['haus',8,5,4,3],['schule',16,4,5,4],['heiler',24,4,5,4],['haus',34,5,4,3],['haus',40,5,4,3],
 ['haus',2,15,4,3],['baeckerei',8,15,4,3],['rathaus',20,14,5,4],['schmiede',34,15,4,3],['haus',40,15,4,3],
 ['haus',2,25,4,3],['haus',8,25,4,3],['wirtshaus',17,24,5,4],['haus',24,25,4,3],['haus',34,25,4,3],['saege',39,24,5,4],
 ['haus',8,34,4,3],['hof',17,33,5,4],['haus',34,34,4,3]];
const PLATZ=KERN.map((g,i)=>({i,x:g[1]+OX,y:g[2]+OY,w:g[3],h:g[4],geb:'kern'}));
{const neu=(x,y)=>PLATZ.push({i:PLATZ.length,x:x+QX,y:y+QY,w:5,h:4,geb:gebietVon(x+QX+2,y+QY+2)});
 for(const x of[39,45,15,21,58,64,81,86])neu(x,6);
 for(const y of[24,34,44,53])for(const x of[15,71,7,81,2,86])neu(x,y);
 for(const x of[39,45,27,57,21,63,15,70,7,81,2,86])neu(x,66);}
const q_=([x,y,w,h])=>[x+QX,y+QY,w,h];
const FELDER=[[23+OX,32+OY,8,5],[1+OX,31+OY,6,6],...[[70,30,8,4],[80,40,9,4],[15,72,19,6]].map(q_),
 [18,52,16,6],[18,80,16,6],[18,90,16,5],[4,90,10,5],[142,52,15,6],[142,80,16,6],[160,80,16,6],[142,90,16,5],[104,116,18,7],[60,116,20,7],[8,31,24,5]],
 TEICH=[34+OX,21+OY,4,3], FLUSS=[1,101,182,3], SEE=[47,22.5,9,5.5], MEER=148;
const WEIDEN=[[14,30,8,4],[2,30,9,4],[14,40,8,4],[2,40,9,4],[39,72,14,6],[57,72,20,6]].map(q_).concat([[18,59,16,5],[160,52,14,6]]);
// Freigehalten fuer Bahnlinie und Flugfeld
const GLEIS=42, FLUGFELD=[143,113,37,5];
const NACHBAR=[{n:'Erlenbach',seite:-1,x:4,y:71,h:[[3,71,4,3,0],[9,71,4,3,3],[3,82,4,3,4],[9,81,5,4,1]]},{n:'Hohenfels',seite:1,x:172,y:71,h:[[170,71,4,3,2],[176,71,4,3,5],[176,82,4,3,1],[169,81,5,4,4]]}];
const SW=[16,36,58,82,100,124,140,166], ZW=[14,30,68,78,88,97,110,126,140];
{const r=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)boden[I(i,j)]=c},ro=(x,y,w,h,c)=>r(x+QX,y+QY,w,h,c),
 streu=(x,y,w,h,c,d)=>{for(let j=y+QY;j<y+QY+h;j++)for(let i=x+QX;i<x+QX+w;i++)if(hs(i-QX,j-QY)<d)boden[I(i,j)]=c};
 streu(1,1,34,22,'b',.5);streu(57,12,20,11,'M',.42);streu(57,1,20,5,'M',.6);streu(77,1,14,5,'E',.75);streu(80,12,11,14,'E',.55);
 streu(1,23,21,38,'b',.03);streu(70,27,21,34,'b',.04);streu(1,64,90,15,'b',.05);streu(35,1,22,19,'b',.14);
 // Neues Land: Wald, Fels und Erz werden mit weichen Raendern gestreut
 const weich=(x,y)=>{const f=(a,b)=>hs(Math.floor(x/a)+50,Math.floor(y/b)+20);return f(7,6)*.6+f(13,11)*.4};
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=gebietVon(x,y),v=weich(x,y),z=hs(x,y);
  if(k==='gebirge'){if(v>.56&&z<.62)boden[I(x,y)]=x>130?'E':'M';else if(v<.42&&z<.62)boden[I(x,y)]='b';else if(z<.06)boden[I(x,y)]='b'}
  else if(k==='see'){if(v>.62&&z<.55)boden[I(x,y)]='b';else if(z<.05)boden[I(x,y)]='b'}
  else if(k==='ebene'||k==='hochland'){if(v>.7&&z<.4)boden[I(x,y)]='b';else if(z<.03)boden[I(x,y)]='b'}
  else if(k==='kueste'){if(y<143&&v>.64&&z<.5)boden[I(x,y)]='b';else if(y<143&&z<.05)boden[I(x,y)]='b'}}
 for(let i=0;i<W;i++)for(let j=0;j<H;j++)if(!i||!j||i===W-1||j===H-1)boden[I(i,j)]='b';
 for(let y=1;y<H;y++)for(let x=0;x<W;x++){const ufer_=MEER+Math.sin(x/9)*1.6+Math.sin(x/23+2)*1.8;if(y>ufer_)boden[I(x,y)]='~';else if(y>ufer_-3)boden[I(x,y)]='s';
  if(((x-SEE[0])/SEE[2])**2+((y-SEE[1])/SEE[3])**2<1)boden[I(x,y)]='~'}
 r(...FLUSS,'~');r(1,GLEIS-1,W-2,4,'g');r(...FLUGFELD,'g');for(const o of NACHBAR)r(o.x-3,68,16,18,'g');
 for(const f of FELDER)r(...f,'f');for(const f of WEIDEN)r(...f,'m');
 for(const y of ZW)r(y<20?8:2,y,y<20?168:W-4,2,'w');ro(12,10,78,2,'w');for(const x of SW)r(x,x===16||x===166?14:6,2,137,'w');
 ro(16+23,18+20,14,6,'p');r(...TEICH,'~');r(29+OX,5+OY,2,3,'k');r(22+OX,20+OY,2,2,'B');r(27+OX,20+OY,2,2,'S');
 for(const g of PLATZ)r(g.x,g.y,g.w,g.h,'G');for(const o of NACHBAR)for(const[x,y,w,h]of o.h)r(x,y,w,h,'G');
 // Neue Grundstuecke liegen immer direkt ueber einer Strasse
 const NEU=['ebene','hochland','see','kueste','gebirge'],passt_=(x,y)=>{for(let j=y;j<y+4;j++)for(let i=x-1;i<x+6;i++)if(!'gbME'.includes(boden[I(i,j)]))return false;return NEU.includes(gebietVon(x+2,y+2))&&!NACHBAR.some(o=>x+5>o.x-3&&x<o.x+13&&y+4>68&&y<86)&&!(y<GLEIS+3&&y+4>GLEIS-1)&&!(x+5>FLUGFELD[0]&&x<FLUGFELD[0]+FLUGFELD[2]&&y+4>FLUGFELD[1]&&y<FLUGFELD[1]+FLUGFELD[3])},l=[];
 for(const y of ZW)for(let x=3;x<W-8;x++)if(boden[I(x+2,y)]==='w'&&passt_(x,y-4)&&hs(x+1,y+3)<(gebietVon(x+2,y-2)==='gebirge'?.25:.8)){l.push([x,y-4]);r(x,y-4,5,4,'G');x+=6}
 // Zweite Reihe unterhalb der Strasse, mit Tuer zur Wiese
 for(const y of ZW)for(let x=3;x<W-8;x++)if(boden[I(x+2,y+1)]==='w'&&passt_(x,y+3)&&gebietVon(x+2,y+5)!=='gebirge'&&[0,1,2].every(i=>'gbo'.includes(boden[I(x+i,y+7)]))&&'gbo'.includes(boden[I(x-1,y+7)])&&hs(x+9,y+3)<.8){l.push([x,y+3]);r(x,y+3,5,4,'G');for(let j=0;j<5;j++)boden[I(x-1,y+3+j)]='g';for(let i=0;i<3;i++)if('bo'.includes(boden[I(x+i,y+7)])||boden[I(x+i,y+7)]==='g')boden[I(x+i,y+7)]='g';x+=6}
 for(const k of NEU)for(const[x,y]of l)if(gebietVon(x+2,y+2)===k){PLATZ.push({i:PLATZ.length,x,y,w:5,h:4,geb:k});r(x,y,5,4,'G')}
 const baum=[[7,3],[13,3],[14,5],[22,2],[31,4],[32,3],[38,4],[39,2],[3,11],[6,13],[9,12],[11,11],[17,11],[18,13],[26,12],[28,14],[28,11],[34,12],[37,13],[41,11],[43,13],[2,21],[5,22],[9,21],[11,23],[43,21],[40,21],[3,30],[16,31],[29,25],[29,27],[15,33],[33,31],[36,31],[12,31],[39,31],[41,32],[43,31],[40,34],[42,35],[44,33],[44,36],[39,36]];
 for(const[x,y]of baum)if(boden[I(x+OX,y+OY)]==='g')boden[I(x+OX,y+OY)]='b';
 for(const[x,y]of[[15,12],[24,11],[7,21],[4,13],[36,11],[42,22],[10,31],[37,32],[21,31],[15,26],[23,3],[7,10],[33,5]])if(boden[I(x+OX,y+OY)]==='g')boden[I(x+OX,y+OY)]='o';
 for(let i=0;i<W*H;i++)if(boden[i]==='g'&&hs(i%W+3,(i/W|0)+7)<.02)boden[i]='o';}
const frei=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&'gwpfkoms'.includes(boden[I(x,y)]);
const SPOTS=[],ORT={};
const WEIT=65000,_wege=[];
function weg(s){ // Entfernungsfeld zum Ziel; Strassen sind billiger als Wiese
 if(_wege[s])return _wege[s];
 const d=new Uint16Array(W*H).fill(WEIT),b=[[I(SPOTS[s].x,SPOTS[s].y)]];d[b[0][0]]=0;
 for(let c=0;c<b.length;c++){for(const p of b[c]||[]){if(d[p]!==c)continue;const x=p%W,y=p/W|0,k=c+('wp'.includes(boden[p])?2:3);
  if(frei(x+1,y)&&k<d[p+1]){d[p+1]=k;(b[k]??=[]).push(p+1)}if(frei(x-1,y)&&k<d[p-1]){d[p-1]=k;(b[k]??=[]).push(p-1)}if(frei(x,y+1)&&k<d[p+W]){d[p+W]=k;(b[k]??=[]).push(p+W)}if(frei(x,y-1)&&k<d[p-W]){d[p-W]=k;(b[k]??=[]).push(p-W)}}b[c]=0}
 return _wege[s]=d}
{const s=(o,x,y,g=-1)=>{if(!frei(x,y))throw Error('Spot '+o+x+','+y);(ORT[o]??=[]).push(SPOTS.length);SPOTS.push({o,x,y,g,geb:g>=0?PLATZ[g].geb:gebietVon(x,y)})};
 for(const g of PLATZ)s('t'+g.i,g.x+(g.w>>1),g.y+g.h,g.i);                 // Tuer i gehoert zu Grundstueck i
 const k=(o,l)=>{for(const[x,y]of l)s(o,x+OX,y+OY)};
 k('feld',[[24,33],[26,34],[28,33],[30,35],[25,36],[27,32],[29,36],[23,35],[2,32],[4,33],[5,35],[3,36],[6,32]]);
 k('wald',[[40,31],[42,32],[41,34],[43,34],[40,36],[41,35],[42,31]]);
 k('platz',[[18,20],[19,22],[20,20],[21,23],[24,22],[25,20],[25,23],[17,22],[20,23],[24,19],[18,18],[26,18],[21,19],[16,20],[28,23],[23,23]]);
 k('teich',[[33,21],[33,23],[38,22],[35,24],[36,20],[38,21]]);k('amboss',[[38,17],[38,16],[33,17]]);k('garten',[[29,6],[30,5],[30,7]]);
 k('schrein',[[27,22],[28,22],[26,20],[26,21],[29,21]]);k('schulhof',[[21,7],[22,6],[23,7],[22,5]]);
 const start=weg(8),nah=(x,y,c)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>c.includes(boden[I(x+a,y+b)]));
 const suche=(o,[x,y,w,h],n,ok)=>{const l=[];for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(frei(i,j)&&start[I(i,j)]<WEIT&&ok(i,j))l.push([i,j]);l.sort((a,b)=>hs(a[0]+9,a[1])-hs(b[0]+9,b[1]));for(const[i,j]of l.slice(0,n))s(o,i,j)};
 const nichtWeg=(x,y)=>'gs'.includes(boden[I(x,y)]);
 const S_=(o,r,n,ok)=>suche(o,r,n,ok),am=z=>(x,y)=>nichtWeg(x,y)&&nah(x,y,z);
 S_('wald',[54,44,26,19],16,am('b'));S_('bruch',[103,52,20,11],10,am('M'));S_('berg',[126,52,11,14],10,am('E'));
 for(const f of FELDER.slice(2))suche('feld',f,8,()=>true);for(const f of WEIDEN)suche('weide',f,4,()=>true);
 S_('ufer',[61,100,60,1],10,am('~'));
 S_('wald',[66,2,60,38],26,am('b'));S_('wald',[2,2,60,38],12,am('b'));S_('wald',[2,120,180,24],14,am('b'));S_('bruch',[66,2,64,38],16,am('M'));S_('berg',[131,2,50,38],16,am('E'));
 S_('ufer',[36,14,22,18],10,am('~'));S_('ufer',[4,143,176,8],20,am('~'));
 // Immer anhaengen, nie dazwischen: Spielstaende merken sich die Nummern
 for(const x of[88,91,94,97])s('bahnsteig',x,44);S_('flugplatz',[174,113,5,5],5,(x,y)=>nichtWeg(x,y));S_('hafen',[159,143,16,9],6,am('~'));
 for(const p of PLATZ)if(start[I(p.x+(p.w>>1),p.y+p.h)]>=WEIT)throw Error('Grundstück nicht erreichbar '+p.i)}

/* ---------- Gebaeude der gerade aktiven Welt ---------- */
let GEB=[],GL=[],HAUS=[],kartenWelt=null;
function nutzeKarte(w){kartenWelt=w;_nah.clear();_alle={};neuIndex();ladeBerufe(w);GL=w.geb;GEB=[];for(const g of GL)GEB[g.i]=g;HAUS=GL.filter(g=>g.art==='haus'&&g.fertig).map(g=>g.i);if(!HAUS.length&&GL.length)HAUS=[GL.find(g=>g.fertig).i]}
let _alle={};
const alle=a=>_alle[a]??=GL.filter(g=>g.art===a&&g.fertig);
const GI=a=>{const g=GL.find(g=>g.art===a&&g.fertig);return g?g.i:-1};
const _nah=new Map();
const tuer=(a,n)=>{const l=alle(a);if(!l.length)return'platz';if(!n||l.length<2)return't'+l[0].i;const h=PLATZ[n.home]||PLATZ[0],k=a+h.i;let m=_nah.get(k);if(!m)_nah.set(k,m=[...l].sort((p,q)=>Math.abs(p.x-h.x)+Math.abs(p.y-h.y)-Math.abs(q.x-h.x)-Math.abs(q.y-h.y)).slice(0,2).map(g=>'t'+g.i));return m[n.id%m.length]};
const stufe=a=>{let m=0;for(const g of GL)if(g.art===a&&g.fertig&&g.st>m)m=g.st;return m};
const PLATZGELD=[0,6,9,13,20,32];        // Betten je Hausstufe
const betten=()=>{let s=0;for(const g of GL)if(g.art==='haus'&&g.fertig)s+=PLATZGELD[g.st];return s};
const kernGeb=()=>{let k=1;return KERN.map((g,i)=>({i,art:g[0],x:PLATZ[i].x,y:PLATZ[i].y,w:g[3],h:g[4],name:g[0]==='haus'?'Haus '+k++:TYP[g[0]].n,st:1,fertig:1,p:1,seit:0}))};

/* ---------- Verzeichnisse: gelten fuer einen Tick, damit nicht jede Handlung alle Leute durchsucht ---------- */
let _ix={t:-1},_be=null;
function neuIndex(){_ix={t:-1};_be=null}
function verz(w){if(_ix.t===w.t&&_ix.w===w)return _ix;const j={},o={},g=new Map();for(const n of w.npc){if(n.job)(j[n.job]??=[]).push(n);if(n.act){if(n.act.da)(o[n.act.s]??=[]).push(n);if(!n.innen&&n.act.da){const k=(n.x>>3)*64+(n.y>>3);const l=g.get(k);l?l.push(n):g.set(k,[n])}}}return _ix={t:w.t,w,j,o,g}}
const leute=(w,j)=>(verz(w).j[j]||[]).filter(n=>n.job===j&&w.idx[n.id]);
const amOrt=(w,s)=>verz(w).o[s]||[];
function nahe(w,x,y,r){const l=[],g=verz(w).g;for(let a=x-r>>3;a<=x+r>>3;a++)for(let b=y-r>>3;b<=y+r>>3;b++)for(const n of g.get(a*64+b)||[])if(w.idx[n.id]&&Math.abs(n.x-x)+Math.abs(n.y-y)<r)l.push(n);return l}
// Wie viele Leute haben einen Platz als Ziel?
function belegt(w){if(_be&&_be.w===w&&w.t-_be.t<6)return _be.z;const z=new Uint16Array(SPOTS.length);for(const n of w.npc)if(n.act)z[n.act.s]++;_be={t:w.t,w,z};return z}
const FELDZAHL=w=>{let s=0;for(const[x,y,a,b]of FELDER)if(w.offen[gebietVon(x+1,y+1)])s+=a*b;return s};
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
/* ============ SIMULATION (ohne Grafik, laeuft auch in Node) ============ */
const TPH=12, TPD=288, TPY=1152;            // Ticks pro Stunde / Tag / Jahr (1 Jahr = 4 Tage, je Jahreszeit einer)
const ZEITEN=['Frühling','Sommer','Herbst','Winter'];
const GUTE=['fleiss','klug','neugier','gesellig','robust','fromm'], MAKEL=['neid','gier','jaehzorn','untreu'], GENE=[...GUTE,...MAKEL];
const GENNAME={fleiss:'Fleiß',klug:'Klugheit',neugier:'Neugier',gesellig:'Geselligkeit',robust:'Robustheit',fromm:'Frömmigkeit',neid:'Neid',gier:'Gier',jaehzorn:'Jähzorn',untreu:'Untreue'};
const NEEDS=['satt','wach','kontakt','freude','sinn'];
const NEEDNAME={satt:'Sättigung',wach:'Energie',kontakt:'Kontakt',freude:'Freude',sinn:'Sinn'};
const JOBS={bauer:'Bauer',baecker:'Bäcker',holz:'Holzfäller',schmied:'Schmied',wirt:'Wirt',lehrer:'Lehrer',heiler:'Heiler',meister:'Bürgermeister',tueftler:'Tüftler',bau:'Baumeister',stein:'Steinmetz',berg:'Bergmann',hirte:'Hirte',weber:'Weber',haendler:'Händler',priester:'Priester',kuenstler:'Schauspieler',waechter:'Wächter',richter:'Richter',kutscher:'Kutscher',schiffer:'Schiffer',lok:'Lokführer',fahrer:'Fahrer',pilot:'Pilot',gewerbe:'Gastgeber'};
const JOBSF={bauer:'Bäuerin',baecker:'Bäckerin',holz:'Holzfällerin',schmied:'Schmiedin',wirt:'Wirtin',lehrer:'Lehrerin',heiler:'Heilerin',meister:'Bürgermeisterin',tueftler:'Tüftlerin',bau:'Baumeisterin',stein:'Steinmetzin',berg:'Bergfrau',hirte:'Hirtin',weber:'Weberin',haendler:'Händlerin',priester:'Priesterin',kuenstler:'Schauspielerin',waechter:'Wächterin',richter:'Richterin',kutscher:'Kutscherin',schiffer:'Schifferin',lok:'Lokführerin',fahrer:'Fahrerin',pilot:'Pilotin',gewerbe:'Gastgeberin'};
// Berufe, die als Ziel oder in Anfragen an die KI vorkommen duerfen
const JOBZ=Object.fromEntries(Object.entries(JOBS).filter(([k])=>k!=='gewerbe'));
const ZIELE={familie:'Eine Familie gründen',reich:'Reich werden',meister:'Meister im Beruf werden',erfinder:'Etwas erfinden',beliebt:'Gute Freunde finden',fromm:'Den Göttern nahe sein',beruf:'Einen Beruf ergreifen',heirat:'Eine Person heiraten'};
const MENGE={familie:['Kinder',1,1,8],reich:['Taler',100,10,2000],beliebt:['Freunde',5,1,15],erfinder:['Erfindungen',1,1,5]}; // Einheit, Standard, min, max
// Eigene Ziele bestehen aus Teilzielen. Jeder Baustein ist etwas, das die Simulation messen kann.
const ORTE={platz:'Dorfplatz',wald:'Wald',teich:'Teich',schrein:'Schrein',feld:'Feld',schulhof:'Schulhof',amboss:'Amboss',garten:'Kräutergarten',wirtshaus:'Wirtshaus',rathaus:'Rathaus'};
const ortSpot=o=>ORT[o]?o:tuer(o);
const GUT={korn:['Korn','bauer',20,160],brot:['Brot','baecker',20,200],holz:['Holz','holz',20,160],werk:['Werkzeug','schmied',5,40],medizin:['Medizin','heiler',3,18]};
const TEIL={ // Name, Einheit, Standard, min, max, Mindestalter
 frei:['Eigener Schritt','Erfolge',3,1,8,6],
 zeit:['Zeit an einem Ort verbringen','Besuche',4,1,20,6],gebete:['Beten','Gebete',5,1,30,6],freund:['Sich mit einer Person befreunden',0,0,0,0,6],beliebt:['Gute Freunde finden','Freunde',3,1,15,6],
 koennen:['Etwas lernen','von 100 Können',40,10,95,14],erfinder:['Etwas erfinden','Erfindungen',1,1,5,14],vorrat:['Vorrat für das Dorf schaffen','im Lager',0,0,0,14],
 beruf:['Einen Beruf ergreifen',0,0,0,0,16],reich:['Taler sparen','Taler',60,10,2000,16],familie:['Eine Familie gründen','Kinder',1,1,8,18],heirat:['Eine Person heiraten',0,0,0,0,18]};
const RANG=[1,.6,.35];                    // Gewicht von Ziel 1, 2, 3 bei jeder Entscheidung
const zmenge=z=>z.m||(MENGE[z.k]||[0,(TEIL[z.k]||[0,0,1])[2]])[1];
const aktiv=n=>n.ziele.map(z=>z.k==='eigen'?z.teile[z.i]||{}:z);  // beim eigenen Ziel zaehlt das laufende Teilziel
const zg=(n,k)=>{const i=aktiv(n).findIndex(z=>z.k===k);return i<0?0:RANG[i]};
const zielVon=(n,k)=>aktiv(n).find(z=>z.k===k);
function zielText(w,n,z){const m=zmenge(z);return{familie:m>1?`Eine Familie mit ${m} Kindern gründen`:'Eine Familie gründen',reich:`${m} Taler besitzen`,meister:ZIELE.meister,erfinder:m>1?`${m} Dinge erfinden`:'Etwas erfinden',beliebt:m>1?`${m} gute Freunde haben`:'Einen guten Freund haben',fromm:ZIELE.fromm,beruf:`${(n.sex==='f'?JOBSF:JOBS)[z.j]} werden`,heirat:`${N(w,z.p)?N(w,z.p).name:'Jemanden'} heiraten`,eigen:`„${z.txt}“`,koennen:`${(n.sex==='f'?JOBSF:JOBS)[z.j]}: Können ${m} von 100`,zeit:`${m}-mal Zeit an diesem Ort verbringen: ${ORTE[z.o]}`,gebete:`${m}-mal beten`,frei:`${m}-mal Erfolg, Ort: ${(STELLE[z.o]||['Dorf'])[0]}`,freund:`Freundschaft mit ${N(w,z.p)?N(w,z.p).name:'jemandem'}`,vorrat:`${m} ${GUT[z.g]?GUT[z.g][0]:''} im Dorflager`}[z.k]||''}
function erreicht(w,n,z){const m=zmenge(z);switch(z.k){case'familie':return!!n.partner&&n.kinder.length>=m;case'reich':return n.taler>=m;case'meister':return!!n.job&&(n.skill[n.job]||0)>=.9;case'erfinder':return n.erf-(z.vor||0)>=m;case'beliebt':return freunde(n)>=m;case'fromm':return n.glaube>=.9;case'beruf':return n.job===z.j;case'heirat':return n.partner===z.p;
 case'eigen':return z.i>=z.teile.length;case'koennen':return(n.skill[z.j]||0)*100>=m;case'frei':case'zeit':case'gebete':return(z.n||0)>=m;case'freund':return(n.rel[z.p]||0)>.5;case'vorrat':return w.lager[z.g]>=m}return false}
const stand=(w,n,z)=>{const m=zmenge(z);return klemm({frei:(z.n||0)/m,zeit:(z.n||0)/m,gebete:(z.n||0)/m,freund:(n.rel[z.p]||0)/.5,koennen:(n.skill[z.j]||0)*100/m,vorrat:(w.lager[z.g]||0)/m,reich:n.taler/m,beliebt:freunde(n)/m,erfinder:(n.erf-(z.vor||0))/m,familie:n.kinder.length/m}[z.k]||0)};
function hindernis(w,n,z){if(z.k==='eigen'){const p=z.teile[z.i];return p?hindernis(w,n,p):''}if(erreicht(w,n,z))return'Bereits erfüllt.';if(z.k==='freund'&&!N(w,z.p))return'Diese Person lebt nicht mehr.';const a=alter(w,n);
 if(z.k==='heirat'){const m=N(w,z.p);if(!m)return'Diese Person lebt nicht mehr.';if(n.partner)return'Ist selbst schon verheiratet.';if(m.partner)return`${m.name} ist vergeben.`;if(!passt(w,n,m,1))return`${m.name} kommt nicht infrage.`}
 
 if(z.k==='erfinder'&&!n.job)return'Erfinden geht nur mit einem Beruf.';
 if(z.k==='beruf'&&z.j==='meister'&&w.npc.some(m=>m.job==='meister'))return'Das Amt ist besetzt.';
 if(z.k==='familie'&&n.kinder.length<zmenge(z)){const f=n.sex==='f'?n:n.partner&&N(w,n.partner);if(f&&f.sex==='f'&&alter(w,f)>43)return'Für weitere Kinder ist es zu spät.'}
 if(z.k==='meister'&&!n.job)return'Hat keinen Beruf.';return''}
const TECH=[
 {k:'felder',n:'Dreifelderwirtschaft',job:'bauer',d:2.9,t:'Mehr Getreide je Arbeitsstunde'},
 {k:'gatter',n:'Sägegatter',job:'holz',d:3.1,holz:20,t:'Mehr Holz je Arbeitsstunde'},
 {k:'balg',n:'Blasebalg',job:'schmied',d:3.1,holz:10,t:'Mehr Werkzeug je Arbeitsstunde'},
 {k:'speicher',n:'Kornspeicher',job:'bauer',d:3.6,holz:40,t:'Vorräte verderben kaum noch'},
 {k:'ofen',n:'Kachelofen',job:'bau',d:4.2,holz:15,t:'Häuser brauchen halb so viel Brennholz'},
 {k:'seife',n:'Seife',job:'heiler',d:4.7,t:'Krankheiten stecken seltener an'},
 {k:'muehle',n:'Windmühle',job:'baecker',d:5.2,holz:50,werk:3,t:'Mehr Brot je Arbeitsstunde und Korn'},
 {k:'tinktur',n:'Kräutertinktur',job:'heiler',d:5.2,vor:'seife',t:'Kranke werden schneller gesund'},
 {k:'pflug',n:'Eisenpflug',job:'bauer',d:6.3,vor:'balg',holz:15,werk:5,t:'Deutlich mehr Getreide'},
 {k:'schrift',n:'Schrift',job:'lehrer',d:8.1,t:'Wissen wird archiviert und geht nicht mehr verloren'}];
const TI={};TECH.forEach((t,i)=>TI[t.k]=i);
const NM=['Alwin','Bertram','Conrad','Dietmar','Eckart','Falk','Gero','Hanno','Ingo','Jost','Kaspar','Lorenz','Merten','Norwin','Ottmar','Poldi','Ruppert','Sixtus','Tilo','Ulf','Veit','Wendel','Arno','Bodo','Emmerich','Frieder','Gunther','Henner','Kuno','Ludolf'];
const NF=['Adela','Berta','Clara','Dorte','Edda','Frida','Gerda','Hedwig','Ida','Jutta','Käthe','Lina','Mathilde','Nele','Ottilie','Pia','Rosa','Senta','Thea','Uta','Vera','Wilma','Anneke','Bruna','Elsbeth','Gisela','Hilda','Irma','Kunigund','Liesel'];

const jobOrt=(w,n,j)=>({bauer:'feld',holz:'wald',schmied:'amboss',heiler:'garten',...Object.fromEntries((w.berufe||[]).map(b=>[b.id,stelleOrt(w,n,b.o)])),tueftler:alle('bibliothek').length&&n.id%2?tuer('bibliothek'):'schulhof',stein:'bruch',berg:'berg',hirte:'weide',priester:'schrein',kutscher:'platz',fahrer:'platz',schiffer:w.offen.kueste?'hafen':'teich',lok:w.vk.gl>=1&&w.offen[SPOTS[ORT.bahnsteig[0]].geb]?'bahnsteig':'platz',pilot:w.vk.ff>=1&&w.offen.hochland?'flugplatz':'platz'})[j]||
 (j==='bau'?(baustelle()?'t'+baustelle().i:'platz'):j==='waechter'?(n.id+(w.t/TPD|0)&1?tuer('wache'):'platz'):tuer({baecker:'baeckerei',wirt:'wirtshaus',lehrer:'schule',meister:'rathaus',weber:'weberei',haendler:'markt',kuenstler:'theater',richter:'gericht',gewerbe:'laterne'}[j],n));

/* ---------- Hilfen ---------- */
const klemm=(v,a=0,b=1)=>v<a?a:v>b?b:v;
let fx=()=>{};
function R(w){let t=w.rng=(w.rng+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const wahl=(w,a)=>a[R(w)*a.length|0];
const gauss=w=>(R(w)+R(w)+R(w)+R(w)-2)*1.0;
const alter=(w,n)=>(w.t-n.born)/TPY;
const stunde=w=>(w.t%TPD)/TPH, saison=w=>(w.t/TPD|0)%4, jahr=w=>(w.t/TPY|0)+1;
const kann=(n,k)=>(n.know>>TI[k])&1;
const beruf=(n,w)=>!n.job||!JOBS[n.job]?(alter(w,n)<16?(alter(w,n)<6?'Kleinkind':'Schulkind'):alter(w,n)>=66?'im Ruhestand':'ohne Beruf'):(n.sex==='f'?JOBSF:JOBS)[n.job];
const N=(w,id)=>w.idx[id];
function reindex(w){Object.defineProperty(w,'idx',{value:Object.fromEntries(w.npc.map(n=>[n.id,n])),configurable:true,writable:true,enumerable:false});return w}
function chronik(w,txt,wicht=1,wen){const c={t:w.t,txt,w:wicht};if(wen&&wen.some(n=>n&&n.fav))c.fav=1;w.chron.push(c);if(w.chron.length>260){const i=w.chron.findIndex(c=>c.w<2);w.chron.splice(i<0?0:i,1)}}
function merke(w,n,txt,g){n.mem.push({t:w.t,txt,g});if(n.mem.length>8){let m=0;n.mem.forEach((e,i)=>{if(Math.abs(e.g)<Math.abs(n.mem[m].g))m=i});n.mem.splice(m,1)}}
function stimmung(w,n){let s=0;for(const k of NEEDS)s+=n.need[k];s/=5;for(const m of n.mem)s+=m.g*Math.max(0,1-(w.t-m.t)/(TPY*3))*.25;return klemm(s-(n.krank?.2:0)-(1-n.hp)*.2)}
const verwandt=(a,b)=>a.eltern.includes(b.id)||b.eltern.includes(a.id)||a.eltern.some(e=>e&&b.eltern.includes(e));
const freunde=n=>Object.values(n.rel).filter(v=>v>.5).length;
const anteil=(l,k)=>{if(!l.length)return 0;let c=0;for(const n of l)c+=kann(n,k);return c/l.length};

/* ---------- Bewohner ---------- */
function neu(w,o){
 const sex=o.sex||(R(w)<.5?'m':'f'),g=o.gene||Object.fromEntries(GENE.map(k=>[k,klemm((MAKEL.includes(k)?.36:.5)+gauss(w)*.32,.05,.95)]));
 const benutzt=new Set(w.npc.map(n=>n.name));let pool=(sex==='m'?NM:NF),f=pool.filter(x=>!benutzt.has(x)),name;
 if(f.length)name=wahl(w,f);else{const b=wahl(w,pool);const z=i=>['','I','II','III','IV','V','VI','VII','VIII','IX','X'][i]||i;let i=2;while(i<4&&benutzt.has(b+' '+z(i)))i++;if(i>3){const B=['Acker','Ahorn','Amsel','Birken','Brunner','Buchner','Dachs','Eichel','Falk','Fink','Förster','Fuchs','Gerber','Habicht','Hagen','Haller','Hasel','Heid','Hofer','Holler','Imker','Kessel','Kienast','Köhler','Krüger','Lerch','Linde','Löwe','Marder','Moser','Mühl','Nagel','Otter','Quell','Rabe','Reiher','Riedel','Rot','Sattler','Schäfer','Seiler','Specht','Stark','Steiner','Stolz','Tanner','Uhl','Vogel','Wagner','Weiher','Wolf','Zeidler'];const s=R(w)*B.length|0;let j=0;while(j<B.length&&benutzt.has(b+' '+B[(s+j)%B.length]))j++;if(j<B.length)name=b+' '+B[(s+j)%B.length];else{while(benutzt.has(b+' '+z(i)))i++;name=b+' '+z(i)}}else name=b+' '+z(i)}
 const n={id:++w.lfd,name,sex,ori:R(w)<.06?1:0,born:w.t-Math.round((o.alter||0)*TPY),gene:g,look:o.look||{hair:1+(R(w)*3|0),skin:R(w)<.7?0:1,shirt:1+(R(w)*2|0)},
  need:{satt:.7,wach:.8,kontakt:.6,freude:.6,sinn:.6},hp:1,krank:0,schwer:1,immun:0,job:null,skill:{},know:0,taler:o.taler||0,home:o.home??0,partner:null,kinder:[],eltern:o.eltern||[],elternN:o.elternN||'',gen:o.gen||1,
  rel:{},mem:[],ziele:[],erf:0,idee:null,insp:0,segen:0,glaube:klemm(.25+g.fromm*.5),act:null,opt:[],x:0,y:0,px:0,py:0,dir:0,innen:true,geburt:-999};
 const s=SPOTS[n.home>=0?n.home:0];n.x=n.px=s.x;n.y=n.py=s.y;
 farbLook(n.id,n.look,...(n.eltern||[]).map(i=>w.idx[i]));w.npc.push(n);w.idx[n.id]=n;return n}
// Farben fuer das bunte Bild. Haut und Haar kommen von den Eltern, Kleidung sucht sich jeder selbst aus.
function farbLook(id,look,a,b){const h=k=>{const v=Math.sin(id*127.1+k*311.7)*43758.5;return v-Math.floor(v)},gut=(v,n)=>Number.isInteger(v)&&v>=0&&v<n,A=a&&a.look,B=b&&b.look;
 if(!gut(look.sc,5))look.sc=A&&B?klemm(Math.round((A.sc+B.sc)/2+(A.sc===B.sc?(h(1)<.08?h(2)<.5?-1:1:0):h(1)-.5)),0,4):look.skin?2+(h(1)*3|0):h(1)*2|0;
 if(!gut(look.hc,6))look.hc=A&&B&&h(3)>.06?(h(4)<.5?A:B).hc:look.hair===1?(h(3)<.7?3:5):look.hair===2?[1,2,4][h(3)*3|0]:h(3)<.6?0:1;
 if(!gut(look.kc,10))look.kc=h(5)*10|0;return look}
function erbe(w,a,b){const g={};for(const k of GENE){g[k]=klemm((R(w)<.5?a:b).gene[k]*.65+(a.gene[k]+b.gene[k])/2*.35+gauss(w)*.13+(R(w)<.04?gauss(w)*.4:0),.02,.98)}
 const p=k=>R(w)<.05?(k==='skin'?R(w)*2|0:1+(R(w)*(k==='hair'?3:2)|0)):(R(w)<.5?a:b).look[k];return{gene:g,look:{hair:p('hair'),skin:p('skin'),shirt:p('shirt')}}}
function neuesZiel(w,n){if(n.ziele.length)return;const g=n.gene,k={familie:alter(w,n)<18||n.partner&&n.kinder.length?0:.75,reich:n.taler>=100?0:g.fleiss*.9,meister:n.job&&(n.skill[n.job]||0)<.9?.3+g.fleiss*.5:0,erfinder:g.neugier*g.klug*1.9,beliebt:freunde(n)>=5?0:g.gesellig*.9,fromm:n.glaube>.9?0:g.fromm*.8};
 let b=null,s=0;for(const z in k){const v=k[z]*(.6+R(w)*.8);if(v>s){s=v;b=z}}if(b)n.ziele.push(ziel(w,n,b))}
const ziel=(w,n,k,x)=>({k,seit:w.t,vor:n.erf,...x});
function zielPruefen(w,n){for(const z of[...n.ziele]){
 if(z.k==='eigen'&&z.i<z.teile.length){const p=z.teile[z.i];
  if((p.k==='heirat'||p.k==='freund')&&!N(w,p.p)){n.ziele.splice(n.ziele.indexOf(z),1);merke(w,n,`Musste aufgeben: ${z.txt}`,-.6);chronik(w,`${n.name} gibt auf: „${z.txt}“.`,2);dingWeg(w,z.ding);continue}
  if(erreicht(w,n,p)){p.ok=w.t;z.i++;const q=z.teile[z.i];if(q){q.vor=n.erf;q.n=0}n.need.sinn=klemm(n.need.sinn+.3);merke(w,n,'Geschafft: '+(p.txt||zielText(w,n,p)),.4);fx(n,'stern');gewinne(w,n,p);if(q){z.neu='geschafft';z.letzt=`${p.txt||zielText(w,n,p)}: geschafft nach ${p.v||p.n||1} Versuchen`}
   if(q)chronik(w,`${n.name} kommt voran: ${p.txt||zielText(w,n,p)} (${z.i} von ${z.teile.length})${p.gew?`. Gewonnen: ${p.gew}`:''}.`,2,[n]);folge_(w,n,z)}
  if(z.i<z.teile.length)continue}
 if(erreicht(w,n,z)){n.need.sinn=1;n.need.freude=klemm(n.need.freude+.4);const t=zielText(w,n,z);n.ziele.splice(n.ziele.indexOf(z),1);merke(w,n,'Lebensziel erreicht: '+t,.8);const mehr=z.k==='eigen'?vollende(w,n,z):'';chronik(w,`${n.name} hat ein Lebensziel erreicht: ${t}${mehr}.`,mehr?3:1,[n]);w.stat.ziele++;fx(n,'stern')}
 else if(z.k==='heirat'&&!N(w,z.p)){n.ziele.splice(n.ziele.indexOf(z),1);merke(w,n,'Die große Liebe ist gestorben',-.7)}
 else if(!z.gott&&w.t-z.seit>TPY*15)n.ziele.splice(n.ziele.indexOf(z),1)}
 if(alter(w,n)>=16)neuesZiel(w,n)}
function einziehen(w,n,haus){n.home=haus}
function leerstesHaus(w){const c=Object.fromEntries(HAUS.map(h=>[h,0]));for(const n of w.npc)c[n.home]++;const v=h=>c[h]/(GEB[h].art==='haus'?PLATZGELD[GEB[h].st]:6);return HAUS.reduce((a,b)=>v(b)<v(a)?b:a)}

// Alles, was seit der dritten Fassung dazugekommen ist
const neueFelder=()=>({offen:{kern:1},wald:.9,vieh:{schaf:0,kuh:0},erzRest:3000,erf:[],ideen:[],erfNamen:[],genI:0,genN:0,bon:{},lad:{},taten:[],recht:{st:0},gesetze:[],satz:0,unmut:0,gewerbe:false,wunsch:'',baugeld:0,berufe:[],gedenk:[],markt:neuerMarkt(),orte:neueOrte(),vk:neuVk()});
const LAGERNEU={stein:0,erz:0,fleisch:0,milch:0,wolle:0,tuch:0,kaese:0,moebel:0,schmuck:0,salz:0,gewuerz:0};
function neueWelt(seed){
 const w={v:4,seed,rng:seed|0,t:TPH*7,lfd:0.0,npc:[],chron:[],lager:{korn:260,brot:160,holz:180,werk:24,medizin:12,...LAGERNEU},kasse:400,mana:40,archiv:0,regen:0,flut:0,tech:TECH.map(()=>({erst:0,wer:'',lebt:0,verloren:0})),hist:[],stat:{geb:0,tot:0,ziele:0,alt:[]},fokus:'',ziel:{},frei:false,dinge:[],...neueFelder(),geb:kernGeb()};
 reindex(w);nutzeKarte(w);let h=0;
 for(let i=0;i<11;i++){const home=HAUS[h++%12],al=22+R(w)*24,a=neu(w,{sex:'m',alter:al+R(w)*4,home,taler:25}),b=neu(w,{sex:'f',alter:al,home,taler:25});a.ori=b.ori=0;a.partner=b.id;b.partner=a.id;a.rel[b.id]=b.rel[a.id]=.8;
  const k=i<8?2:1;for(let j=0;j<k&&w.npc.length<46;j++){const c=neu(w,{...erbe(w,a,b),alter:Math.max(1,Math.min(15,al-20-j*3)*R(w)+1),home,eltern:[a.id,b.id],elternN:a.name+' und '+b.name,gen:2});a.kinder.push(c.id);b.kinder.push(c.id);for(const e of[a,b])c.rel[e.id]=e.rel[c.id]=.7}}
 while(w.npc.length<50)neu(w,{alter:w.npc.length%2?58+R(w)*10:17+R(w)*8,home:HAUS[11-(w.npc.length%4)],taler:30});
 for(const n of w.npc)for(let i=0;i<4;i++){const o=wahl(w,w.npc);if(o!==n&&!(o.id in n.rel))n.rel[o.id]=o.rel[n.id]=.15+R(w)*.3}
 w.lager.tuch=12;w.lager.moebel=4;for(let i=0;i<60;i++)berufe(w);
 for(const n of w.npc){if(n.job)n.skill[n.job]=klemm(.2+R(w)*.3+alter(w,n)/150);if(alter(w,n)>=16)neuesZiel(w,n)}
 messen(w);chronik(w,'Fünfzig Menschen gründen ein Dorf im Tal.',3);return w}

/* ---------- Arbeitsmarkt: das Rathaus meldet Bedarf, Leute wechseln ---------- */
function bedarf(w){const p=w.npc.length,L=w.lager,bt=(L.brot+L.korn*.9)/(p*2),b=leute(w,'bauer'),bk=leute(w,'baecker');
 const kinder=w.npc.filter(n=>{const a=alter(w,n);return a>=6&&a<16}).length,krank=w.npc.filter(n=>n.krank).length;
 const eBauer=(1+.35*anteil(b,'felder')+.5*anteil(b,'pflug'))*(1+bonus(w,'ernte')),eBk=(1+.6*anteil(bk,'muehle'))*(1+bonus(w,'brot')),da=a=>alle(a).length,fl=GL.filter(g=>!g.fertig||g.um).length,vi=w.vieh.schaf+w.vieh.kuh;
 const land=FELDZAHL(w);return{bauer:Math.min(Math.ceil(land/3.2),Math.ceil(p*.3/eBauer*klemm(1.75-bt/6,.6,1.7)*(b.length*4.2>land?1.15:1))),baecker:Math.max(2,Math.ceil(p*.1/eBk*klemm(2-L.brot/(p*2.2),.7,1.8))),holz:Math.max(1,Math.ceil(p*.075*klemm(2-L.holz/(p*2.6),.4,2)*klemm(w.wald*2.8,.25,1))),
  schmied:Math.max(1,Math.ceil(p*.035*klemm(2-L.werk/(p*.4),.4,2))),wirt:Math.max(p>25?2:1,Math.ceil(p/60)),lehrer:kinder?Math.ceil(kinder/9):0,heiler:Math.max(krank>5||L.medizin<5?3:p>25?2:1,Math.ceil(p/65+krank/20)),meister:1,tueftler:0,bau:fl?Math.ceil(p/24)+fl:0,stein:da('steinhuette')&&L.stein<130*groesse(w)?Math.ceil(p/32):0,berg:da('mine')&&w.erzRest>0&&L.erz<80*groesse(w)?Math.ceil(p/38):0,hirte:da('stall')?Math.ceil(vi/13):0,weber:da('weberei')&&L.wolle>4&&L.tuch<p*.8?Math.ceil(p/40):0,
  haendler:da('markt')?Math.ceil(p/50):0,priester:da('tempel')?Math.max(stufe('tempel'),Math.ceil(p/110)):0,kuenstler:da('theater')?Math.max(1+stufe('theater'),Math.ceil(p/70)):0,waechter:da('wache')?Math.ceil(p/45):0,richter:da('gericht')?Math.ceil(p/300):0,...fahrerBedarf(w),...Object.fromEntries(w.berufe.map(b=>[b.id,1+(p>80&&(EMENGE[b.e]===undefined||L[b.e]<p*.4)?1:0)])),gewerbe:da('laterne')&&w.npc.some(n=>willGewerbe(w,n)||n.job==='gewerbe')?Math.ceil(p/60):0}}
const maxTueftler=w=>Math.max(3,Math.ceil(w.npc.length/70));
function berufe(w){const soll=bedarf(w);w.ziel=soll;const ist={};for(const j in JOBS)ist[j]=0;
 const erw=w.npc.filter(n=>{const a=alter(w,n);if(a>=66&&n.job&&n.job!=='meister'&&!n.fest)n.job=null;return a>=16&&a<66&&!n.fest});for(const n of w.npc)if(n.job)ist[n.job]++;
 const luecke=()=>Object.keys(soll).map(j=>[j,(soll[j]-ist[j])/Math.max(1,soll[j])*(j==='bauer'||j==='baecker'?1.6:1)]).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1])[0];
 if(!ist.meister){const abg=n=>n.abgesetzt&&w.t-n.abgesetzt<TPY*10;const will=n=>(zielVon(n,'beruf')||{}).j==='meister',beliebt=n=>Object.values(n.rel).reduce((s,v)=>s+v,0)+(will(n)?5:0),k=erw.filter(n=>(alter(w,n)>28||will(n))&&!abg(n));if(k.length){const b=k.reduce((a,c)=>beliebt(c)>beliebt(a)?c:a);if(b.job)ist[b.job]--;b.job='meister';ist.meister++;merke(w,b,'Wurde ins Bürgermeisteramt gewählt',.6);if(w.hist.length)chronik(w,`${b.name} wird ins Bürgermeisteramt gewählt.`,2)}}
 const eig={...Object.fromEntries(w.berufe.map(b=>[b.id,b.g])),bauer:'robust',baecker:'fleiss',holz:'robust',schmied:'fleiss',wirt:'gesellig',lehrer:'klug',heiler:'klug',meister:'gesellig',tueftler:'neugier',bau:'robust',stein:'robust',berg:'robust',hirte:'gesellig',weber:'fleiss',haendler:'gesellig',priester:'fromm',kuenstler:'gesellig',waechter:'robust',richter:'klug',kutscher:'gesellig',schiffer:'robust',lok:'fleiss',fahrer:'fleiss',pilot:'klug',gewerbe:'gesellig'},darf=j=>j==='gewerbe'?n=>willGewerbe(w,n):j==='richter'?n=>alter(w,n)>=28:()=>true;
 const rest=()=>ist.tueftler<maxTueftler(w)?'tueftler':Object.keys(soll).filter(j=>soll[j]>0&&!['meister','richter','gewerbe'].includes(j)).sort((a,b)=>ist[a]/soll[a]-ist[b]/soll[b])[0];
 if(ist.tueftler>maxTueftler(w)){const n=erw.filter(n=>n.job==='tueftler').sort((a,b)=>a.gene.neugier*a.gene.klug-b.gene.neugier*b.gene.klug)[0],l=luecke();if(n){ist.tueftler--;const j=l&&darf(l[0])(n)?l[0]:rest();n.job=j;ist[j]++;n.skill[j]??=.1}}
 for(let i=0;i<3+(w.npc.length/80|0);i++){const l=luecke();let j=l?l[0]:rest();
  let k=erw.filter(n=>!n.job);if(k.length&&!k.some(darf(j)))j=rest();
  if(!k.length&&l&&l[1]>.12){k=erw.filter(n=>n.job==='tueftler');if(!k.length){const u=Object.keys(soll).filter(x=>x!=='meister'&&ist[x]>soll[x]).sort((a,b)=>ist[b]-soll[b]-ist[a]+soll[a])[0];if(u)k=erw.filter(n=>n.job===u)}}
  k=k.filter(darf(j));
  if(!k.length)break;const b=k.reduce((a,c)=>((c.skill[j]||0)+c.gene[eig[j]])>((a.skill[j]||0)+a.gene[eig[j]])?c:a);
  if(b.job)ist[b.job]--;b.job=j;ist[j]++;b.skill[j]??=.1;if(w.npc.length<160)break}
 w.fokus=(luecke()||[''])[0]}

/* ---------- Druck: wie dringend braucht das Dorf eine Erfindung? ---------- */
function druck(w,t){const L=w.lager,p=w.npc.length,kr=w.npc.filter(n=>n.krank).length/p,hung=klemm(1.6-(L.brot+L.korn)/(p*8),0,1);
 return.4+({felder:hung,pflug:hung,muehle:klemm(1.5-L.brot/(p*2)),speicher:klemm(L.korn/350),gatter:klemm(1.4-L.holz/150),ofen:klemm(1.4-L.holz/170),balg:klemm(1.4-L.werk/25),seife:klemm(kr*6+.2),tinktur:klemm(kr*6+.1),schrift:klemm(w.tech.filter(x=>x.erst).length/7)}[t.k]||0)}
function ideeFinden(w,n){n.idee=null;if(!n.job)return;let b=null,s=0;TECH.forEach((t,i)=>{if(!techFrei(w,n,i))return;const v=(druck(w,t)+(w.tech[i].fo||0))*1.3/Math.sqrt(t.d)*(.5+R(w));if(v>s){s=v;b={i}}});
 if(w.genN<genMax(w))for(const e of w.ideen)if(e.j===n.job){const v=(.55+.5*ERFDRUCK(w,e)+e.fo)/Math.sqrt(e.d)*(.5+R(w));if(v>s){s=v;b={e:e.id}}}n.idee=b}
const TEMPO=1.15;
const ERFDRUCK=(w,e)=>{const L=w.lager,p=w.npc.length;let s=0;for(const k in e.w)s+={ernte:klemm(1.5-L.korn/(p*3)),brot:klemm(1.5-L.brot/(p*2)),holz:klemm(1.4-L.holz/150),stein:klemm(1.2-L.stein/80),werk:klemm(1.3-L.werk/25),gesund:w.npc.filter(n=>n.krank).length/p*6,sicher:klemm(w.taten.length/10)}[k]??.4;return klemm(s)}
const ideePasst=(w,n)=>!!n.idee&&(n.idee.e?(ideeVon(w,n)||{}).j===n.job&&!!n.job:techFrei(w,n,n.idee.i));
function tuefteln(w,n,h){if(!ideePasst(w,n))ideeFinden(w,n);if(!n.idee)return;
 const E=n.idee.e?ideeVon(w,n):null,t=E?{d:E.d,...E.kost}:TECH[n.idee.i],o=ideeStand(w,n),g=n.gene;let v=TEMPO*(alle('bibliothek').length?1.3:1)*(1+bonus(w,'lernen')*.5)*h/3*(.015+.17*g.klug*g.neugier*(.6+(n.skill[n.job]||0)))*(E?.7+.5*ERFDRUCK(w,E):druck(w,t))/t.d;if(n.insp>w.t)v*=4;
 o.fo=(o.fo||0)+v;if(o.fo<1)return;
 const fe_=['holz','werk','stein'].find(k=>(t[k]||0)>w.lager[k]);if(fe_){o.fo=.99;o.fehlt=LN[fe_];return}w.lager.stein-=t.stein||0;
 w.lager.holz-=t.holz||0;w.lager.werk-=t.werk||0;if(E){n.idee=null;return erfinde(w,n,E)}const T=o,wieder=T.erst>0;T.fo=0;delete T.fehlt;
 if(!wieder){T.erst=w.t;T.wer=n.name}T.lebt=1;n.know|=1<<n.idee.i;n.erf++;n.idee=null;n.need.sinn=1;merke(w,n,'Erfand: '+t.n,1);fx(n,'idee');
 chronik(w,wieder?`${n.name} entdeckt verlorenes Wissen wieder: ${t.n}.`:`Erfindung! ${n.name} entwickelt: ${t.n}. ${t.t}.`,3)}
function lehre(w,a,b,p){if(a.kn&&a.kn.length){const i=a.kn[R(w)*a.kn.length|0];if(!(b.kn??=[]).includes(i)&&R(w)<p*4*(.5+b.gene.klug)*(1+bonus(w,'lernen')))b.kn.push(i)}const d=a.know&~b.know;if(!d)return;for(let i=0;i<TECH.length;i++)if(d>>i&1&&R(w)<p*(.5+b.gene.klug)){b.know|=1<<i;fx(b,'note');return}}

/* ---------- Begegnung zweier Bewohner ---------- */
function begegnung(w,a,b,werben){
 let u=0;for(const k of GUTE)u+=Math.abs(a.gene[k]-b.gene[k]);const pass=1-u/6*1.6,laune=(stimmung(w,a)+stimmung(w,b))/2,alt=a.rel[b.id]||0;
 let d=.03+(pass-.55)*.12+(laune-.5)*.08+gauss(w)*.05;const streit=R(w)<.05*(1.4-laune)*(alt<.2?1.5:.5)*(.7+(a.gene.jaehzorn+b.gene.jaehzorn)*.6+last_(w,'neid'));
 if(streit){d=-.22;merke(w,a,'Streit mit '+b.name,-.3);merke(w,b,'Streit mit '+a.name,-.3);fx(a,'wut');for(const n of[a,b])n.need.freude=klemm(n.need.freude-.15);
  const j=a.gene.jaehzorn>b.gene.jaehzorn?a:b,o=j===a?b:a;if(j.gene.jaehzorn>.58&&alter(w,j)>=16&&alter(w,o)>=16&&!(j.letzte&&w.t-j.letzte<TPY)&&R(w)<.45*(1-furcht(w)*.7)){j.letzte=w.t;j.hp=klemm(j.hp-.08,.05);o.hp=klemm(o.hp-.14,.05);tat(w,'pruegelei',j,o)}}
 else{for(const n of[a,b]){n.need.kontakt=klemm(n.need.kontakt+.42*(1+bonus(w,'kontakt')*.4));n.need.freude=klemm(n.need.freude+.1)}lehre(w,a,b,.14);lehre(w,b,a,.14);
  const g=(a.glaube+b.glaube)/2;a.glaube+=(g-a.glaube)*.06;b.glaube+=(g-b.glaube)*.06;fx(a,werben?'herz':'rede')}
 if(werben&&!streit)d+=zielVon(a,'heirat')?.12:.08;
 const v=klemm(alt+d,-1,1);a.rel[b.id]=b.rel[a.id]=+v.toFixed(3);
 const nur=(n,m)=>{const z=zielVon(n,'heirat');return!z||z.p===m.id};if(!streit&&v>.5&&passt(w,a,b)&&nur(a,b)&&nur(b,a)){a.partner=b.id;b.partner=a.id;const h=leerstesHaus(w);for(const n of[a,b]){merke(w,n,'Heirat mit '+(n===a?b:a).name,.9);for(const k of n.kinder){const c=N(w,k);if(c&&alter(w,c)<16)c.home=h}einziehen(w,n,h)}fx(a,'herz');fx(b,'herz');chronik(w,`${a.name} und ${b.name} heiraten.`,1,[a,b])}
 if(a.krank&&!b.krank)anstecken(w,b,.12,a.schwer);else if(b.krank&&!a.krank)anstecken(w,a,.12,b.schwer)}
function passt(w,a,b,weit){const x=alter(w,a),y=alter(w,b);return!a.partner&&!b.partner&&x>=18&&y>=18&&Math.abs(x-y)<(weit||(zielVon(a,'heirat')||{}).p===b.id||(zielVon(b,'heirat')||{}).p===a.id?30:14)&&!verwandt(a,b)&&(a.ori?a.sex===b.sex:a.sex!==b.sex)&&(b.ori?a.sex===b.sex:a.sex!==b.sex)}
function anstecken(w,n,p,schwer=1){if(n.krank||n.immun>w.t)return;const e=w.npc,s=(1-.6*anteil(e,'seife'))*(wirkt(w,'schutz')?.6:1)*(alle('bad').length?.75:1)*(1-bonus(w,'gesund')*.7)*(1+last_(w,'krank'));if(R(w)<p*(1.35-n.gene.robust)*s*(n.segen>w.t?.2:1)){n.krank=3+R(w)*2;n.schwer=schwer;fx(n,'krank')}}

const lernziel=n=>{const b=zielVon(n,'beruf'),k=zielVon(n,'koennen');return b&&b.j!==n.job?b:k&&k.j!==n.job?k:null};

/* ---------- Folgen eigener Ziele, sichtbar in der Welt ---------- */
const FORM={wesen:{drache:'Drache',vogel:'Vogel',vierbeiner:'Vierbeiner',schlange:'Schlange',geist:'Geist',riese:'Riese',fisch:'Fisch'},bau:{turm:'Turm',statue:'Statue',baum:'Baum',garten:'Garten',schiff:'Schiff',tor:'Tor',haus:'Haus'}};
const ZUG={fluegel:'Flügel',feuer:'Feuer',hoerner:'Hörner',krone:'Krone',streifen:'Streifen',leuchten:'Leuchten'};
const WIRK={freude:'Hebt die Stimmung im Dorf',glaube:'Stärkt den Glauben',ernte:'Lässt das Korn besser wachsen',schutz:'Schützt vor Krankheiten',angst:'Verbreitet Angst'};
const wirkt=(w,k)=>w.dinge.some(d=>d.fertig&&d.wirk===k);
const fliegt=d=>d.form==='vogel'||d.form==='geist'||d.zug.includes('fluegel');
function platzFuer(w,b,h){const l=[];for(let y=OY-4;y<OY+44-h;y++)for(let x=OX-6;x<OX+52-b;x++){let ok=true;for(let j=0;ok&&j<h;j++)for(let i=0;i<b;i++)if(boden[I(x+i,y+j)]!=='g'){ok=false;break}
  if(ok&&!SPOTS.some(s=>s.x>=x&&s.x<x+b&&s.y>=y&&s.y<y+h)&&!w.dinge.some(d=>Math.abs(d.hx-x)<4&&Math.abs(d.hy-y)<4))l.push([x,y])}return l.length?wahl(w,l):h>2?platzFuer(w,b,2):b>1?platzFuer(w,1,h):[OX+13,OY+11]}
function dingWeg(w,id,txt){const i=w.dinge.findIndex(d=>d.id===id);if(i>=0){if(txt)chronik(w,txt(w.dinge[i]),2);w.dinge.splice(i,1)}}
function folge_(w,n,z){const e=z.erg;if(!e)return;let d=w.dinge.find(d=>d.id===z.ding);
 if(!d){const gr=e.gr||2,[x,y]=e.form==='fisch'?[TEICH[0]+1,TEICH[1]+1]:platzFuer(w,gr>2?3:gr>1?2:1,gr>1?3:2);let sp=0,bd=1e9;SPOTS.forEach((s,i)=>{const q=Math.abs(s.x-x)+Math.abs(s.y-y);if(s.g<0&&q<bd){bd=q;sp=i}});
  d={id:++w.lfd,...e,zug:[...e.zug],von:n.name,vonId:n.id,txt:z.txt,t:w.t,hx:x,hy:y,x,y,px:x,py:y,spot:sp,stufe:0,fertig:0};z.ding=d.id;w.dinge.push(d);
  chronik(w,e.art==='bau'?`Eine Baustelle entsteht: ${n.name} hat Großes vor.`:'Seltsame Spuren sind im Dorf aufgetaucht.',3);
  if(w.dinge.length>10){const a=w.dinge.find(x=>x.fertig&&x!==d);if(a)dingWeg(w,a.id,a=>a.art==='bau'?`${a.name} ist verfallen.`:`${a.name} zieht weiter.`)}}
 d.stufe=z.i/z.teile.length;if(z.i>=z.teile.length){d.fertig=w.t;d.stufe=1;chronik(w,d.art==='bau'?`${d.name} ist vollendet! Erbaut von ${n.name}.`:`${d.name} lebt nun im Dorf! ${n.name} hat es möglich gemacht.`,3);n.sah=[...(n.sah||[]),d.id]}}
function dingTick(w){for(const d of w.dinge){d.px=d.x;d.py=d.y;if(!d.fertig||d.art!=='wesen'||R(w)<.35)continue;
  if(!d.ziel||d.x===d.ziel[0]&&d.y===d.ziel[1]||R(w)<.03){const r=fliegt(d)?12:7;d.ziel=[klemm(d.hx+Math.round((R(w)-.5)*2*r),2,W-4),klemm(d.hy+Math.round((R(w)-.5)*2*r),3,H-4)];if(d.form==='fisch')d.ziel=[TEICH[0]+(R(w)*TEICH[2]|0),TEICH[1]+(R(w)*TEICH[3]|0)]}
  const dx=Math.sign(d.ziel[0]-d.x),dy=Math.sign(d.ziel[1]-d.y),x=dx&&(R(w)<.5||!dy)?d.x+dx:d.x,y=x===d.x?d.y+dy:d.y;
  if(d.form==='fisch'?boden[I(x,y)]==='~':fliegt(d)||frei(x,y)){if(x!==d.x)d.dir=x<d.x?-1:1;d.x=x;d.y=y}else d.ziel=null}}

/* ---------- ENTSCHEIDUNG: Utility-KI ---------- */
const _offen=new Map();
function freierSpot(w,o,n){const L=ORT[o];if(L.length===1)return L[0];const k=o+Object.keys(w.offen).length;let l=_offen.get(k);if(!l||l.w!==w.offen){l=L.filter(s=>w.offen[SPOTS[s].geb]);l.w=w.offen;_offen.set(k,l)}
 // Nahe und freie Plaetze zuerst, mit etwas Zufall
 const z=belegt(w);let b=l[0],bd=1e9;for(let i=0;i<9;i++){const s=l[R(w)*l.length|0],d=(n?Math.abs(SPOTS[s].x-n.x)+Math.abs(SPOTS[s].y-n.y):0)+z[s]*25;if(d<bd){bd=d;b=s}}return b}
function entscheide(w,n){
 if(n.haft>w.t){n.opt=[];n.act={k:'haft',s:+tuer(alle('wache').length?'wache':'rathaus').slice(1),why:'Sitzt eine Strafe ab',x:0,da:0,rest:TPH*6};return}
 const q=n.need,g=n.gene,h=stunde(w),a=alter(w,n),z=k=>zg(n,k),L=w.lager,o=[],nacht=h>=21||h<5.5,abend=h>=17&&h<21,kind=a<16,klein=a<6;
 const baeck=+tuer('baeckerei',n).slice(1);const add=(k,v,why,ort,x)=>{if(v>.02)o.push({k,v:v+R(w)*.08,why,ort,x})};
 add('essen',(1-q.satt)**1.6*3+(q.satt<.25?1:0),q.satt<.3?'Der Magen knurrt laut':'Eine Mahlzeit wäre gut',abend&&n.taler>8&&!kind&&!z('reich')?tuer('wirtshaus',n):!nacht&&weg(baeck)[I(n.x,n.y)]<weg(n.home)[I(n.x,n.y)]?'t'+baeck:'t'+n.home);
 if(L.brot<3&&L.korn<4){o.pop();if(!klein)add('sammeln',(1-q.satt)**1.3*2.2,'Es gibt kein Brot mehr',R(w)<.6?'teich':'wald');else add('essen',(1-q.satt)*2,'Weint vor Hunger','t'+n.home)}
 add('schlafen',(1-q.wach)**1.5*1.9+(nacht?1:0)-(h>8&&h<17?.3:0),nacht?'Es ist Nacht':'Völlig erschöpft','t'+n.home);
 if(n.krank||n.hp<.5)add('heilen',.5+(1-n.hp)*1.6,'Fühlt sich krank',tuer('heiler'));
 if(!klein&&kind&&h>=7&&h<(hat(w,'schulpflicht')?16:13))add('lernen',.9+(hat(w,'schulpflicht')?.3:0)+g.klug*.3,'Schulzeit',tuer('schule'));
 if(kind)add('spielen',(1-q.freude)*.9+.3-(nacht?1:0),'Will toben',R(w)<.5?'teich':'platz');
 if(n.job&&h>=6.5&&h<17+3*z('reich')){const ruhe=hat(w,'ruhetag')&&(w.t/TPD|0)%4===1?.6:0,dienst=n.dienst>w.t?.5:0,dringend=w.fokus===n.job||((n.job==='bauer'||n.job==='baecker')&&L.brot<w.npc.length)?.5:0;add('arbeiten',.62+g.fleiss*.45+(1-q.sinn)*.35+dringend+.2*Math.max(z('reich'),z('meister'),(zielVon(n,'koennen')||{}).j===n.job?z('koennen'):0)+((GUT[(zielVon(n,'vorrat')||{}).g]||[])[1]===n.job?.35*z('vorrat'):0)-(n.krank?.7:0)-ruhe+dienst-last_(w,'traege')*.3,dienst?'Leistet Arbeitsdienst':z('reich')&&z('reich')>=z('meister')?'Will Taler verdienen':z('meister')?'Will im Beruf besser werden':dringend?'Das Dorf braucht dringend Nachschub':'Pflichtgefühl und Arbeitszeit',jobOrt(w,n,n.job))}
 if(!klein)add('plaudern',(1-q.kontakt)*(.5+.8*g.gesellig)+(abend?.15:0)+.2*z('beliebt')-(nacht?.8:0),q.kontakt<.35?'Fühlt sich einsam':'Hat Lust auf Gesellschaft',R(w)<.8?'platz':'teich');
 if(!kind&&h>=7&&h<20&&!n.krank&&!(n.kauft&&w.t-n.kauft<TPD*.45)){const wu=wunschVon(w,n);if(wu)add('einkaufen',.18+wu.v*.95-(h<9||h>17?.1:0)-(n.kauft&&w.t-n.kauft<TPD*.6?.35:0),wu.why,alle('markt').length?tuer('markt',n):'platz')}
 if(!kind)add('feiern',(1-q.freude)*.85+(abend?.25:-.25)-(n.taler<4?.6:0)-.25*z('reich')-(nacht?.7:0),'Will den Alltag vergessen',tuer('wirtshaus',n));
 if(!klein&&alle('theater').length&&!nacht)add('theater',(1-q.freude)*.8+(abend?.35:-.3)-(n.taler<2&&!kind?.4:0),'Freut sich auf die Bühne',tuer('theater'));
 if(!klein&&!nacht&&h>=8&&h<21&&!n.krank){const l=freizeitOrte(w);if(l.length){let b=null,s=-9;for(let i=0;i<4;i++){const x=wahl(w,l),v=R(w)*.3+(x.F.kind?(kind?.3:-.5):0)-(x.x?0:Math.abs(PLATZ[+x.o.slice(1)].x-n.x)*.003);if(v>s){s=v;b=x}}add('vergnuegen',(1-q.freude)*.85+(abend?.12:kind?.02:-.18)+(kind?.12:0)+(b.F.kind&&!kind?-.5:0)-(b.F.v&&n.taler<b.F.v&&!kind?.6:0)-(n.vg&&w.t-n.vg<TPD?.4:0),b.F.why,b.o,b.x||0)}}
 if(a>=ERW&&alle('laterne').length&&w.gewerbe&&n.job!=='gewerbe'&&(abend||nacht)&&h>6)add('laterne',(1-q.freude)*.5+(n.partner?g.untreu*.5-.45:.12)-g.fromm*.45-(n.taler<7?.6:0),'Sucht Zerstreuung',tuer('laterne'));
 if(!klein)add('beten',n.glaube*(.5+.45*g.fromm)+(n.krank||q.satt<.2?.3:0)+(hat(w,'glaubenspflicht')?.2:hat(w,'glaubensfreiheit')?-.08:0)+.3*z('fromm')-(nacht?.7:0)-(n.gebet&&w.t-n.gebet<TPD?.45*(1-z('gebete')):0)+.6*z('gebete'),n.krank?'Bittet um Heilung':q.satt<.2?'Bittet um Brot':'Sucht Nähe zu den Göttern',alle('tempel').length&&n.id%2?tuer('tempel'):'schrein');
 if(n.job&&ideeMoeglich(w,n))add('tuefteln',(abend?.08:0)+g.neugier*(.4+.7*g.klug)+.3*z('erfinder')+(n.insp>w.t?.8:0)-(nacht?.6:0)-(q.wach<.3?.3:0),n.insp>w.t?'Ein göttlicher Einfall lässt nicht los':ideePasst(w,n)?'Arbeitet an: '+ideeName(w,n):'Eine Frage aus der Arbeit lässt nicht los',jobOrt(w,n,n.job));
 const lern=lernziel(n);if(lern&&a>=14&&h>=6.5&&h<20)add('ueben',.3+.75*Math.max(z('beruf'),z('koennen'))+(a<16?0:.1)-(n.krank?.6:0),lern.txt||`Will ${(n.sex==='f'?JOBSF:JOBS)[lern.j]} werden`,jobOrt(w,n,lern.j));
 const zt=zielVon(n,'zeit'),zv=zielVon(n,'vorrat'),zf=zielVon(n,'freund');
 if(zt&&ORTE[zt.o]&&!nacht)add('verweilen',.35+.7*z('zeit')-(n.krank?.5:0),zt.txt||'Hat hier etwas vor',ortSpot(zt.o));
 if(zv&&GUT[zv.g]&&GUT[zv.g][1]!==n.job&&a>=14&&h>=7&&h<18)add('helfen',.3+.7*z('vorrat')-(n.krank?.6:0),zv.txt||'Will den Vorrat füllen',jobOrt(w,n,GUT[zv.g][1]));
 if(zf&&N(w,zf.p)&&h>9&&h<21)add('besuchen',.35+.65*z('freund'),zf.txt||`Mag ${N(w,zf.p).name} besser kennenlernen`,null,zf.p);
 for(const d of w.dinge)if(d.fertig&&w.t-d.fertig<TPD*3&&a>=4&&!nacht&&!(n.sah||[]).includes(d.id))add('staunen',.4+.6*g.neugier,`Will ${d.name} sehen`,SPOTS[d.spot].o,d.id);
 if(a>=18&&!n.partner&&(h>10&&h<21)){const zh=zielVon(n,'heirat');let b=null,s=-1;const wahl_=zh?[N(w,zh.p)].filter(Boolean):w.npc.length<90?w.npc:[...Object.keys(n.rel).map(i=>w.idx[i]).filter(Boolean),...Array.from({length:22},()=>wahl(w,w.npc))];for(const m of wahl_)if(m!==n&&passt(w,n,m)){const v=(n.rel[m.id]||0)+R(w)*.3;if(v>s){s=v;b=m}}if(b)add('werben',.5+klemm(s)*.4+.35*Math.max(z('familie'),z('heirat')*1.2)+(abend?.2:0),`Denkt oft an ${b.name}`,null,b.id)}
 const zx=zielVon(n,'frei');if(zx&&a>=6&&!nacht&&h>6)add('versuchen',.45+.75*z('frei')-(n.krank?.7:0)-(q.satt<.25?.4:0),zx.txt,stelleOrt(w,n,zx.o));
 lasterWahl(w,n,add,a,nacht);
 for(const e of o){if(e.k==='staunen'||e.k==='vergnuegen'&&e.x)e.s=w.dinge.find(d=>d.id===e.x).spot;else if(e.x&&!e.ort){const m=N(w,e.x);e.s=m.act?m.act.s:m.home}else e.s=freierSpot(w,e.ort,n);e.v-=Math.min(.22,weg(e.s)[I(n.x,n.y)]/2*.004)}
 o.sort((x,y)=>y.v-x.v);const b=o[0]||{k:'schlafen',v:0,why:'Nichts zu tun',s:n.home};
 n.opt=o.slice(0,4).map(e=>({k:e.k,v:+e.v.toFixed(2),why:e.why}));
 const dauer={einkaufen:.75,versuchen:2,theater:2,vergnuegen:1.5,laterne:1,stehlen:1,raechen:1,heimlich:1.5,verweilen:1.5,helfen:2.5,besuchen:1,staunen:1,ueben:2.5,sammeln:2,essen:.5,schlafen:3,heilen:1.5,lernen:3,spielen:1.5,arbeiten:2.5,plaudern:1,feiern:1.5,beten:.75,tuefteln:2.5,werben:1}[b.k];
 n.act={k:b.k,s:b.s,why:b.why,x:b.x||0,da:0,rest:Math.round(dauer*TPH)}}

/* ---------- Wirkung einer abgeschlossenen Handlung ---------- */
function fertig(w,n){const A=n.act,q=n.need,g=n.gene,L=w.lager,S=SPOTS[A.s],ort=S.o;
 switch(A.k){
 case'essen':essen(w,n,ort);break;
 case'einkaufen':n.kauft=w.t;if(!einkaufen(w,n))q.freude=klemm(q.freude-.02);break;
 case'haft':q.satt=Math.max(q.satt,.55);q.wach=klemm(q.wach+.3);q.freude=klemm(q.freude-.08);if(!(n.haft>w.t)){n.haft=0;merke(w,n,'Kam aus dem Arrest frei',.2)}break;
 case'theater':{const z=versorger(w,n);if(z)dienst(w,z,z===n?1.5:.7,'kuenstler')}q.freude=klemm(q.freude+.55);q.kontakt=klemm(q.kontakt+.15);break;
 case'vergnuegen':vergnuege(w,n,A);break;
 case'laterne':{if(alter(w,n)<ERW)break;const l=leute(w,'gewerbe');if(!l.length||n.taler<5)break;const b=hat(w,'gewerbe_regeln')?1.5:.5;aus(n,5,'Vergnügen');w.kasse+=b;ein(wahl(w,l),5-b,'Verkauf');q.freude=klemm(q.freude+.35);if(R(w)<(hat(w,'gewerbe_regeln')?.01:.03))anstecken(w,n,1);const p=n.partner&&N(w,n.partner);if(p&&R(w)<.12){p.rel[n.id]=n.rel[p.id]=+klemm((p.rel[n.id]||0)-.3,-1,1).toFixed(3);merke(w,p,`${n.name} hat das Vertrauen verletzt`,-.5)}break}
 case'stehlen':case'raechen':case'heimlich':lasterTat(w,n,A);break;
 case'sammeln':q.satt=klemm(q.satt+.3+.1*g.robust);L.korn+=.3;break;
 case'schlafen':q.wach=klemm(q.wach+.48);if(!n.krank)n.hp=klemm(n.hp+.05);break;
 case'heilen':{const t=leute(w,'heiler');if(L.medizin>=1&&t.length){{const z=versorger(w,n);if(!z||!kaufe(w,z,'medizin',1,'Heilung')){L.medizin--;dorfkauf(w,'medizin',1)}}n.hp=klemm(n.hp+.12+.12*anteil(t,'tinktur'));if(n.krank)n.krank=Math.max(0,n.krank-.5-1.0*anteil(t,'tinktur'));if(!n.krank)n.immun=w.t+TPD*40}else{n.hp=klemm(n.hp+.05);q.freude=klemm(q.freude-.05)}break}
 case'lernen':{q.sinn=klemm(q.sinn+.2);q.kontakt=klemm(q.kontakt+.2);const t=leute(w,'lehrer');if(t.length){lehre(w,wahl(w,t),n,.12);if(w.archiv)lehre(w,{know:w.archiv},n,.1)}const m=wahl(w,w.npc);if(m!==n&&Math.abs(alter(w,m)-alter(w,n))<5)begegnung(w,n,m);break}
 case'spielen':case'plaudern':{q.freude=klemm(q.freude+(A.k==='spielen'?.4:.08));const l=nahe(w,n.x,n.y,9).filter(m=>m!==n&&!m.innen&&m.act&&m.act.da&&m.act.k!=='arbeiten');if(l.length)begegnung(w,n,wahl(w,l));else q.kontakt=klemm(q.kontakt+.08);break}
 case'feiern':{dienst(w,n,2,'wirt');q.freude=klemm(q.freude+.45);const l=amOrt(w,A.s).filter(m=>m!==n&&m.act&&m.act.s===A.s&&w.idx[m.id]);if(l.length)begegnung(w,n,wahl(w,l));break}
 case'werben':{const m=N(w,A.x);if(m){if(Math.abs(m.x-n.x)+Math.abs(m.y-n.y)<9||R(w)<.4)begegnung(w,n,m,1);else q.freude=klemm(q.freude-.03)}break}
 case'beten':{n.gebet=w.t;const zz=zielVon(n,'gebete');if(zz)zz.n=(zz.n||0)+1;}q.sinn=klemm(q.sinn+.2);n.glaube=klemm(n.glaube+.012);w.mana=Math.min(100,w.mana+.9*n.glaube);fx(n,'gebet');if(S.o===tuer('tempel')&&n.taler>12)dienst(w,n,.4,'priester');break;
 case'versuchen':versuche(w,n);break;
 case'verweilen':{const zz=zielVon(n,'zeit');if(zz&&ortSpot(zz.o)===ort)zz.n=(zz.n||0)+1;q.sinn=klemm(q.sinn+.2);q.freude=klemm(q.freude+.1);break}
 case'helfen':{const zz=zielVon(n,'vorrat');if(zz&&GUT[zz.g]){const eig=n.job;n.job=GUT[zz.g][1];n.skill[n.job]??=.1;arbeit(w,n,2.5);n.job=eig}break}
 case'besuchen':{const m=N(w,A.x);if(m&&(Math.abs(m.x-n.x)+Math.abs(m.y-n.y)<9||R(w)<.4)){begegnung(w,n,m);const v=klemm((n.rel[m.id]||0)+.06,-1,1);n.rel[m.id]=m.rel[n.id]=+v.toFixed(3)}break}
 case'staunen':{const d=w.dinge.find(d=>d.id===A.x);n.sah=[...(n.sah||[]),A.x].slice(-12);if(d){const angst=d.wirk==='angst';merke(w,n,(angst?'Erschrak vor ':'Staunte über ')+d.name,angst?-.35:.45);q.freude=klemm(q.freude+(angst?-.1:.3));n.glaube=klemm(n.glaube+.05);fx(n,angst?'wut':'stern')}break}
 case'ueben':{const zb=lernziel(n);if(!zb)break;const j=zb.j,al=n.skill[j]||0;n.skill[j]=klemm(al+.035*(.5+g.klug));q.sinn=klemm(q.sinn+.2);const t=w.npc.filter(x=>x.job===j&&x!==n);if(t.length){lehre(w,wahl(w,t),n,.1);n.skill[j]=klemm(n.skill[j]+.01)}
  if(zb.k==='beruf'&&alter(w,n)>=16&&n.skill[j]>=.3&&!(j==='meister'&&t.length)){n.job=j;n.fest=1;fx(n,'stern');merke(w,n,'Neuer Beruf: '+(n.sex==='f'?JOBSF:JOBS)[j],.5)}break}
 case'tuefteln':q.sinn=klemm(q.sinn+.15);q.freude=klemm(q.freude+.06);tuefteln(w,n,2.5);break;
 case'arbeiten':arbeit(w,n,2.5)}
 n.act=null}
function arbeit(w,n,h){const j=n.job,L=w.lager,q=n.need,s=n.skill[j]||0;if(!j)return;
 const team=leute(w,j),erz=(.75+.45*(n.hab?n.hab.wz:.5))*(.7+.6*s)*(.7+.3*n.hp)*(n.segen>w.t?1.3:1)*(1-last_(w,'traege')*.4)*h,B=k=>1+bonus(w,k),ST=a=>1+.15*(Math.max(1,stufe(a))-1);
 q.sinn=klemm(q.sinn+.18);q.wach=klemm(q.wach-.05);n.skill[j]=klemm(s+.0035*(.5+n.gene.fleiss)*(1.05-s)*h);
 lohnAus(w,n,h,s);
 if(j==='bauer'){const f=[.95,1.3,1.75,.3][saison(w)]*(w.regen>w.t?1.6:1)*(wirkt(w,'ernte')?1.15:1)*(w.duerre>w.t?.35:1)*(1+.35*anteil(team,'felder')+.5*anteil(team,'pflug'));liefere(w,n,'korn',.92*erz*f*B('ernte')*ST('hof')*Math.min(1,FELDZAHL(w)/(team.length*4.2))**.85)}
 if(j==='baecker'){const mu=anteil(team,'muehle'),m=Math.min(L.korn,3*erz*(1+.6*mu)*B('brot')*ST('baeckerei'),Math.max(0,w.npc.length*6-L.brot));rohstoff(w,n,'korn',m);liefere(w,n,'brot',m*(1+.25*mu));L.holz=Math.max(0,L.holz-m*.03)}
 if(j==='holz'){const m=1.75*erz*(1+.6*anteil(team,'gatter'))*B('holz')*ST('saege')*klemm((w.wald-.1)*2.2,.05,1)*(hat(w,'waldschutz')?.6:1);liefere(w,n,'holz',m);w.wald=Math.max(.01,w.wald-m/WALDK(w))}
 if(j==='stein'&&alle('steinhuette').length)liefere(w,n,'stein',1.1*erz*B('stein')*ST('steinhuette'));
 if(j==='berg'&&w.erzRest>0){const m=Math.min(w.erzRest,.7*erz*B('erz')*ST('mine'));w.erzRest-=m;liefere(w,n,'erz',m);if(w.erzRest<=0)chronik(w,'Die Erzader ist erschöpft.',3);if(R(w)<.01)n.hp=klemm(n.hp-.25,.05)}
 if(j==='hirte'){liefere(w,n,'milch',.7*erz*B('vieh')*Math.min(1,w.vieh.kuh/8));liefere(w,n,'wolle',.2*erz*B('vieh')*Math.min(1,w.vieh.schaf/8))}
 if(j==='weber'){const m=Math.min(L.wolle,.6*erz*ST('weberei'));rohstoff(w,n,'wolle',m);liefere(w,n,'tuch',m*1.5)}
 if(j==='haendler'){if(L.brot+L.korn<w.npc.length&&w.kasse>20){w.kasse-=4;L.korn+=9}}
 if(j==='priester'){w.mana=Math.min(100,w.mana+.35*h);for(let i=0;i<2;i++){const m=wahl(w,w.npc);m.glaube=klemm(m.glaube+.015*ST('tempel'))}}
 if(j==='bau'){const g=baustelle();if(g){g.p+=erz*1.5*B('bau')/g.soll;if(g.p>=1)fertigBauen(w,g)}}
 if(last_(w,'unfall')>.02&&R(w)<last_(w,'unfall')*.02)n.hp=klemm(n.hp-.2,.05);
 if(j==='schmied'&&L.holz>2){rohstoff(w,n,'holz',.4*h);const e=L.erz>1;if(e)rohstoff(w,n,'erz',.3*h);liefere(w,n,'werk',(L.werk<w.npc.length*.7?1:.3)*.17*erz*(e?1.7:1)*(1+.6*anteil(team,'balg'))*B('werk')*ST('schmiede'))}
 {const b=berufVon(w,j);if(b)arbeitNeu(w,n,b,erz,h)}
 if(j==='heiler')liefere(w,n,'medizin',Math.min(.12*erz*ST('heiler'),Math.max(0,(20+10*stufe('heiler'))*groesse(w)-L.medizin)));
 nebenher(w,n,erz);
 if(j==='tueftler'){tuefteln(w,n,h*1.0)}else if(R(w)<.25*n.gene.neugier)tuefteln(w,n,h*.6);
 const k=wahl(w,team);if(k&&k!==n){lehre(w,k,n,.14);if(R(w)<.3)begegnung(w,n,k)}}

/* ---------- Tageswechsel ---------- */
function stirb(w,n,grund){w.npc.splice(w.npc.indexOf(n),1);delete w.idx[n.id];w.stat.tot++;(w.stat.grund??={})[grund]=(w.stat.grund[grund]||0)+1;const al=alter(w,n);w.stat.alt.push(Math.round(al));if(w.stat.alt.length>60)w.stat.alt.shift();
 if(n.home!==undefined&&hat(w,'erbsteuer')){w.kasse+=n.taler*.25;n.taler*=.75}const e=n.kinder.map(k=>N(w,k)).filter(Boolean),p=n.partner&&N(w,n.partner),l=p?[p]:e;if(n.fav){w.gedenk.push({name:n.name+(n.titel?', '+n.titel:''),von:Math.floor(n.born/TPY)+1,bis:jahr(w),alter:Math.floor(al),beruf:beruf(n,w),grund,erf:n.erf,kinder:n.kinder.length});if(w.gedenk.length>30)w.gedenk.shift();w.favTot={t:w.t,name:n.name,kinder:n.kinder.filter(k=>N(w,k)&&!N(w,k).fav).slice(0,4)}}if(l.length&&n.hab){const x=l[0],h=habe(w,x);h.sm+=n.hab.sm;h.mb=Math.max(h.mb,n.hab.mb)}if(l.length)for(const x of l)x.taler+=n.taler/l.length;else w.kasse+=n.taler;
 if(p)p.partner=null;for(const m of w.npc){const v=m.rel[n.id]||0;if(m===p||e.includes(m)||n.eltern.includes(m.id)||v>.6){merke(w,m,'Verlor '+n.name,m===p||e.includes(m)||n.eltern.includes(m.id)?-.9:-.5);m.need.freude=klemm(m.need.freude-.4);if(grund!=='Altersschwäche')m.glaube=klemm(m.glaube-.06)}delete m.rel[n.id]}
 chronik(w,grund==='verbannt'?`${n.name} muss das Dorf für immer verlassen.`:`${n.name} stirbt mit ${Math.floor(al)} Jahren (${grund}).`,grund==='verbannt'?2:1,[n]);fx(n,'tod')}
function waisen(w){for(const n of w.npc)if(alter(w,n)<16&&!w.npc.some(m=>m.home===n.home&&alter(w,m)>=16)){const p=n.eltern.map(e=>N(w,e)).find(Boolean)||wahl(w,w.npc.filter(m=>alter(w,m)>=18));if(p){n.home=p.home;if(!n.eltern.includes(p.id)){n.rel[p.id]=p.rel[n.id]=.4;chronik(w,`${p.name} nimmt das Waisenkind ${n.name} auf.`)}}}}
// Niemand kennt tausend Leute: Nur die staerksten 40 Beziehungen bleiben, Familie immer
function kuerzeBez(w){for(const n of w.npc){const l=Object.keys(n.rel);if(l.length<=46)continue;const f=new Set([n.partner,...n.eltern,...n.kinder].map(String));l.sort((a,b)=>Math.abs(n.rel[b])-Math.abs(n.rel[a]));for(const k of l.slice(40))if(!f.has(k))delete n.rel[k];n.rel={...n.rel}}}
function tag(w){const L=w.lager,s=saison(w),d=w.t/TPD|0;
 const sp=.06*(1-.8*anteil(leute(w,'bauer'),'speicher'));const LF=lagerF()*(1+bonus(w,'lager'))*groesse(w),silo=(120+w.npc.length*2/groesse(w)+500*anteil(leute(w,'bauer'),'speicher'))*LF;w.silo=Math.round(silo);if(L.korn>silo){const zuviel=(L.korn-silo)*.7;L.korn-=zuviel}L.korn*=1-sp;L.brot*=1-sp*1.3;L.holz=Math.min(L.holz,400*LF);L.werk=Math.min(L.werk,60*LF);natur(w);tagMarkt(w);tagErf(w);tagRecht(w);planBau(w);tagBerufe(w);
 const heiz=[.25,0,.35,1][s]*w.npc.length*(1-.5*anteil(w.npc,'ofen'))*(1-bonus(w,'waerme')*.6)*(1-.2*w.npc.reduce((x,n)=>x+(n.hab?n.hab.kl:0),0)/w.npc.length);const kalt=heiz>0&&L.holz<heiz;heizkosten(w,Math.min(L.holz,heiz));L.holz=Math.max(0,L.holz-heiz);L.holz*=.995;
 if(kalt&&s===3)chronik(w,'Das Brennholz ist aus. Die Häuser bleiben kalt.',2);
 if(s===1&&R(w)<.13&&w.regen<w.t){w.duerre=w.t+TPD*2;chronik(w,'Dürre! Das Korn verdorrt auf den Feldern.',3)}
 const hungrig=w.npc.filter(n=>n.need.satt<.12).length;
 if(hungrig>w.npc.length*.25&&(w.hungerT||0)<w.t){chronik(w,'Hungersnot. Viele gehen ohne Brot ins Bett.',3);w.hungerT=w.t+TPD*6}
 // Seuchen
 if(R(w)<.05&&w.npc.length)anstecken(w,wahl(w,w.npc),1);
 for(const n of w.npc.filter(n=>n.krank))for(const m of w.npc)if(m!==n&&m.home===n.home)anstecken(w,m,.2,n.schwer);
 for(const d of[...w.dinge])if(!d.fertig&&!w.npc.some(n=>n.ziele.some(z=>z.ding===d.id)))dingWeg(w,d.id,d=>`Die ${d.art==='bau'?'Baustelle':'Spuren'} von ${d.von} ${d.art==='bau'?'verfällt':'verwehen'}.`);
 const fr=(wirkt(w,'freude')?.05:0)-(wirkt(w,'angst')?.04:0)+bonus(w,'freude')*.12-last_(w,'laerm')*.12-last_(w,'neid')*.08+(hat(w,'ruhetag')&&d%4===1?.15:0),gl=(wirkt(w,'glaube')||wirkt(w,'angst')?.008:0)+bonus(w,'glaube')*.01-last_(w,'zweifel')*.012;if(fr||gl)for(const n of w.npc){n.need.freude=klemm(n.need.freude+fr);n.glaube=klemm(n.glaube+gl)}
 if(w.npc.length>wasserKap(w)){for(const n of w.npc)if(R(w)<.02)anstecken(w,n,.5);if(R(w)<.08)chronik(w,'Das Trinkwasser ist knapp und unsauber. Das Dorf braucht neue Brunnen.',2)}
 const tot=[],hz={};for(const n of w.npc)hz[n.home]=(hz[n.home]||0)+1;
 for(const n of[...w.npc]){const a=alter(w,n),q=n.need;
  if(n.krank){n.hp-=.42*n.schwer*(1.3-n.gene.robust)*(a<5||a>58?1.4:1)*(n.segen>w.t?.3:1);n.krank-=1;if(n.krank<=0){n.krank=0;n.schwer=1;n.immun=w.t+TPD*40}}
  if(q.satt<.05)n.hp-=.13;if(kalt&&s>=2)n.hp-=.08*(1.3-n.gene.robust);if(!n.krank&&q.satt>.3)n.hp=klemm(n.hp+.06);
  n.glaube+=(n.gene.fromm*.6+.05-n.glaube)*.012;
  if(n.hp<=0){tot.push([n,n.krank?'Krankheit':q.satt<.1?'Hunger':'Krankheit']);continue}
  if(a>45&&R(w)<.0011*Math.exp((a-50)*.145)*(1.5-n.gene.robust)*(n.segen>w.t?.4:1)){tot.push([n,'Altersschwäche']);continue}
  if(a>=16||n.ziele.length)zielPruefen(w,n);
  for(const k in n.rel){n.rel[k]=+(n.rel[k]*.997).toFixed(3);if(Math.abs(n.rel[k])<.03||!w.idx[k])delete n.rel[k]}
  if(a>=20&&!n.partner&&hz[n.home]>(GEB[n.home]&&GEB[n.home].art==='haus'?PLATZGELD[GEB[n.home].st]:3))n.home=leerstesHaus(w)}
 for(const[n,g]of tot)stirb(w,n,g);waisen(w);
 // Geburten
 const p=w.npc.length,ka=wasserKap(w),platz=Math.min(klemm((betten()+4-p)/(12+p*.12),0,1.25),klemm((ka*1.04-p)/(ka*.14),0,1.25)),satt=klemm((L.brot+L.korn)/(p*3+1),.15,1.1);
 for(const n of[...w.npc])if(n.sex==='f'&&n.partner&&w.t-n.geburt>TPD*5){const a=alter(w,n),m=N(w,n.partner);if(a<18||a>43||!m||m.sex!=='m')continue;
  if(R(w)<.068*platz*satt*(.5+stimmung(w,n))*(n.segen>w.t||m.segen>w.t?2.5:1)*(n.kinder.length>4?.4:1)){n.geburt=w.t;const c=neu(w,{...erbe(w,n,m),home:n.home,eltern:[m.id,n.id],elternN:m.name+' und '+n.name,gen:Math.max(n.gen,m.gen)+1});
   for(const e of[n,m]){e.kinder.push(c.id);c.rel[e.id]=e.rel[c.id]=.7;merke(w,e,c.name+' wurde geboren',.8)}w.stat.geb++;chronik(w,`${n.name} und ${m.name} bekommen ein Kind: ${c.name}.`,1,[n,m]);fx(n,'herz')}}
 if(p<28&&R(w)<.35){const h=leerstesHaus(w),a=neu(w,{alter:20+R(w)*10,home:h,taler:20,sex:'m'}),b=neu(w,{alter:20+R(w)*8,home:h,taler:20,sex:'f'});a.ori=b.ori=0;a.partner=b.id;b.partner=a.id;a.rel[b.id]=b.rel[a.id]=.8;for(const n of[a,b])neuesZiel(w,n);chronik(w,`${a.name} und ${b.name} ziehen von außerhalb zu.`,2)}
 tagOrte(w);kuerzeBez(w);tagVerkehr(w);if(w.t/TPD===LAMPJAHR*4)chronik(w,'Am Dorfplatz brennen die ersten Straßenlaternen.',3);for(let i=0;i<2;i++)berufe(w);neuIndex();
 // Wissen
 if(anteil(leute(w,'lehrer'),'schrift')>0)for(const n of w.npc)w.archiv|=n.know;
 TECH.forEach((t,i)=>{const T=w.tech[i],k=w.npc.filter(n=>n.know>>i&1).length+(w.archiv>>i&1?1:0);if(T.lebt&&!k){T.lebt=0;T.verloren++;chronik(w,`Wissen verloren: Niemand beherrscht mehr ${t.n}.`,3)}});
 if(d%4===0)messen(w)}
function messen(w){const m={j:jahr(w),p:w.npc.length,e:w.tech.filter(t=>t.erst).length+(w.stat.erf||0),g:GL.length,u:w.unmut};for(const k of GENE)m[k]=+(w.npc.reduce((s,n)=>s+n.gene[k],0)/(w.npc.length||1)).toFixed(3);w.hist.push(m);if(w.hist.length>300)w.hist=w.hist.filter((_,i)=>i===0||i%2)}

/* ---------- Ein Tick ---------- */
function tick(w){if(kartenWelt!==w)nutzeKarte(w);w.t++;const nacht=stunde(w)<6||stunde(w)>21;
 for(const n of w.npc){const q=n.need,sl=n.act&&n.act.k==='schlafen'&&n.act.da;
  q.satt=klemm(q.satt-(sl?.5:1)*(.85+.3*n.gene.robust)/TPD*1.0);if(!sl)q.wach=klemm(q.wach-1/TPD*1.25);q.kontakt=klemm(q.kontakt-(.25+n.gene.gesellig*.45)/TPD);q.freude=klemm(q.freude-.42/TPD);q.sinn=klemm(q.sinn-.4/TPD);
  n.px=n.x;n.py=n.y;
  if(!n.act)entscheide(w,n);const A=n.act,S=SPOTS[A.s];
  if(A.da){if(--A.rest<=0)fertig(w,n);continue}
  if(n.x===S.x&&n.y===S.y){A.da=1;n.innen=S.g>=0;n.dir=S.g>=0?1:0;continue}
  n.innen=false;const f=weg(A.s);let p=I(n.x,n.y);const oben=(n.id+w.t)&1;
  const rt=f[p]>=60&&reist(w,n,f[p]);for(let s=rt?RITT[rt]:f[p]>50?2:1;s>0;s--){let b=f[p],q_=p;if(oben){if(f[p+1]<b){b=f[p+1];q_=p+1}if(f[p-1]<b){b=f[p-1];q_=p-1}if(f[p+W]<b){b=f[p+W];q_=p+W}if(f[p-W]<b)q_=p-W}else{if(f[p+W]<b){b=f[p+W];q_=p+W}if(f[p-W]<b){b=f[p-W];q_=p-W}if(f[p+1]<b){b=f[p+1];q_=p+1}if(f[p-1]<b)q_=p-1}p=q_}
  const nx=p%W,ny=p/W|0;n.dir=nx<n.x?2:nx>n.x?3:ny<n.y?1:0;n.x=nx;n.y=ny}
 if(w.t%10===0)dingTick(w);if(w.t%TPH===0)abrechnen(w);{const h=w.t%TPD;if(h===KAR_AN)karawaneLos(w);if(h===KAR_AN+KARWEG)karawane(w)}if(w.t%TPD===0)tag(w)}

/* ---------- Gotteskraefte ---------- */
const KRAFT=[{k:'regen',n:'Regen',c:20,t:'Zwei Tage gute Ernte. Bei nassem Boden droht Flut.'},{k:'segen',n:'Segen',c:10,ziel:1,t:'Heilt, schützt und macht fruchtbar.'},{k:'insp',n:'Einfall',c:15,ziel:1,t:'Beschleunigt eine Idee stark.'},{k:'traum',n:'Traum',c:10,ziel:1,t:'Pflanzt ein neues Lebensziel.'},{k:'seuche',n:'Seuche',c:25,ziel:1,t:'Steckt eine Person schwer an.'}];
function wirke(w,k,n,z){const K=KRAFT.find(e=>e.k===k);if(!w.frei){if(w.mana<K.c)return'Zu wenig Glaube. Er wächst, wenn Menschen beten.';w.mana-=K.c}
 const nah=(f,r=99)=>{for(const m of w.npc)if(!n||Math.abs(m.x-n.x)+Math.abs(m.y-n.y)<r)f(m)};
 if(k==='regen'){if(w.regen>w.t){w.lager.korn*=.5;w.regen=w.t+TPD;nah(m=>{m.glaube=klemm(m.glaube-.08)});chronik(w,'Zu viel Regen. Eine Flut vernichtet die Hälfte des Korns.',3);return'Flut! Die Hälfte des Korns ist verdorben.'}
  const d=w.duerre>w.t;w.duerre=0;w.regen=w.t+TPD*2;nah(m=>{m.glaube=klemm(m.glaube+(d?.18:.04));if(d)merke(w,m,'Regen beendete die Dürre',.5)});chronik(w,d?'Regen aus heiterem Himmel beendet die Dürre.':'Warmer Regen fällt auf die Felder.',2);return'Es regnet. Die Felder tragen mehr.'}
 if(k==='segen'){n.hp=1;if(n.krank)n.immun=w.t+TPD*40;n.krank=0;n.segen=w.t+TPD*8;n.glaube=klemm(n.glaube+.3);merke(w,n,'Wurde von den Göttern gesegnet',.8);nah(m=>{m.glaube=klemm(m.glaube+.05)},8);fx(n,'stern');chronik(w,`${n.name} wird gesegnet.`,2);return n.name+' ist zwei Jahre lang gesegnet.'}
 if(k==='insp'){n.insp=w.t+TPD*6;if(!ideePasst(w,n))ideeFinden(w,n);if(n.idee){const o=ideeStand(w,n);o.fo=Math.min(.98,(o.fo||0)+.35)}n.glaube=klemm(n.glaube+.1);fx(n,'idee');chronik(w,`${n.name} hat einen göttlichen Einfall.`,2);return n.idee?`${n.name} grübelt nun über: ${ideeName(w,n)}.`:`${n.name} ist inspiriert, aber für diesen Beruf liegt gerade keine Idee in der Luft.`}
 if(k==='traum'){const Z=ziel(w,n,z,{gott:1}),zt=zielText(w,n,Z);n.ziele=[Z,...n.ziele.filter(e=>e.k!==z)].slice(0,3);merke(w,n,'Träumte von einer Aufgabe: '+zt,.5);n.glaube=klemm(n.glaube+.08);fx(n,'gebet');chronik(w,`Ein Traum gibt ${n.name} ein neues Ziel: ${zt}.`,2);return`${n.name} hat ein neues Lebensziel.`}
 n.krank=5;n.schwer=1.7;n.immun=0;nah(m=>{if(m!==n){anstecken(w,m,.55,1.5);m.glaube=klemm(m.glaube-.04)}},5);fx(n,'krank');chronik(w,`Eine Seuche bricht aus. ${n.name} erkrankt zuerst.`,3);return'Die Seuche ist im Dorf.'}
/* ---------- Spielstaende pruefen und angleichen ---------- */
function sauber(x){ // Spielstaende koennen von anderen stammen: keine Zeichen, die in HTML etwas bedeuten
 if(typeof x==='string')return x.replace(/[<>&"'`]/g,'').slice(0,400);if(Array.isArray(x))return x.map(sauber);
 if(x&&typeof x==='object'){const o={};for(const k in x)if(k!=='__proto__')o[k.replace(/[<>&"'`]/g,'')]=sauber(x[k]);return o}return x}
function hebeAn(d){ // alte Spielstaende auf die grosse Karte setzen
  if(d.v===1){for(const n of d.npc){n.ziele=n.ziel?[{k:n.ziel.k,seit:n.ziel.seit,vor:n.ziel.vor??n.erf}]:[];delete n.ziel}d.v=2}
  d.dinge??=[];
  if(d.v===3){d.berufe??=[];d.gedenk??=[]}
  for(const n of d.npc)if(n.idee&&n.idee.p!==undefined){const i=n.idee.i,T=d.tech[i];if(T&&!T.lebt&&TECH[i].job===n.job)T.fo=Math.max(T.fo||0,Math.min(.98,n.idee.p||0));n.idee=null}
  if(d.v===2){Object.assign(d,neueFelder(),{geb:kernGeb()});Object.assign(d.lager,LAGERNEU);for(const n of d.npc){n.x+=OX;n.y+=OY;n.px=n.x;n.py=n.y;n.act=null;for(const k of MAKEL)n.gene[k]=klemm(.36+gauss(d)*.32,.05,.95);if(!SPOTS[n.home])n.home=0}
   for(const x of d.dinge){for(const k of['x','hx','px'])x[k]+=OX;for(const k of['y','hy','py'])x[k]+=OY;x.ziel=null;let bd=1e9;SPOTS.forEach((s,i)=>{const q=Math.abs(s.x-x.hx)+Math.abs(s.y-x.hy);if(s.g<0&&s.geb==='kern'&&q<bd){bd=q;x.spot=i}})}
   for(const h of d.hist)for(const k of MAKEL)h[k]=.36;d.v=4}
  if(d.v===3){for(const n of d.npc){n.x+=QX;n.y+=QY;n.px=n.x;n.py=n.y;n.act=null}for(const x of d.dinge){for(const k of['x','hx','px'])x[k]+=QX;for(const k of['y','hy','py'])x[k]+=QY;x.ziel=null;let bd=1e9;SPOTS.forEach((s,i)=>{const q=Math.abs(s.x-x.hx)+Math.abs(s.y-x.hy);if(s.g<0&&s.geb==='kern'&&q<bd){bd=q;x.spot=i}})}d.v=4}
  if(!Array.isArray(d.orte)||d.orte.length!==2||d.orte.some(o=>!Number.isFinite(o.p)||!Array.isArray(o.will)||o.will.some(k=>!WARE[k])))d.orte=neueOrte();
  hebeMarkt(d);hebeVk(d);ersetzeWort(d);return d}
// Alte Spielstaende enthalten in Chronik und Erinnerungen noch eine fruehere Berufsbezeichnung
function ersetzeWort(o){for(const k in o){const v=o[k];if(typeof v==='string'){if(/prostit/i.test(v))o[k]=v.replace(/prostit\w{2,4}ter\b/gi,'Gastgeber').replace(/prostit\w{2,4}te\b/gi,'Gastgeberin').replace(/prostit\w*/gi,'Haus zur Laterne')}else if(v&&typeof v==='object')ersetzeWort(v)}}
function ladeWelt(d){const vorher=kartenWelt;try{if(!d||![1,2,3,4].includes(d.v)||!Array.isArray(d.npc)||!d.npc.length||d.npc.length>9000)return null;d=hebeAn(sauber(d));
  if(!Array.isArray(d.dinge)||d.dinge.some(x=>!FORM[x.art]||!FORM[x.art][x.form]||!Array.isArray(x.zug)||!SPOTS[x.spot]||![x.x,x.y,x.hx,x.hy].every(Number.isFinite)))return null;
  if(!Array.isArray(d.geb)||!d.geb.length||d.geb.some(g=>!PLATZ[g.i]||![1,2,3,4,5].includes(g.st)||typeof g.art!=='string'||typeof g.name!=='string'))return null;for(const g of d.geb)Object.assign(g,{x:PLATZ[g.i].x,y:PLATZ[g.i].y,w:PLATZ[g.i].w,h:PLATZ[g.i].h});
  if(!['erf','ideen','erfNamen','taten','gesetze'].every(k=>Array.isArray(d[k]))||d.gesetze.some(g=>!GES[g.k])||[...d.erf,...d.ideen].some(e=>!BEREICH[e.b]||Object.keys(e.w).some(k=>!WK[k])||Object.keys(e.p).some(k=>!PK[k])))return null;
  if(!RECHT[d.recht&&d.recht.st]||!Array.isArray(d.gedenk)||!Array.isArray(d.berufe)||d.berufe.some(b=>!/^x\d+$/.test(b.id)||!ERTRAG[b.e]||!STELLE[b.o]))return null;
  d.ideen=d.ideen.filter(e=>e.j&&e.j!=='gewerbe'&&Number.isFinite(e.fo)&&(FESTB.includes(e.j)||d.berufe.some(b=>b.id===e.j)));for(const e of d.erf)if(e.j&&!/^\w+$/.test(e.j))delete e.j;for(const e of[...d.erf,...d.ideen])if(e.geb){e.geb.n=sauber(String(e.geb.n||'Werkhaus')).slice(0,26);heileForm(e)}
  for(const n of d.npc)if(n.job&&!FESTB.includes(n.job)&&!d.berufe.some(b=>b.id===n.job)||n.job==='gewerbe'&&(!d.gewerbe||alter(d,n)<ERW))n.job=null;
  {const m=new Map(d.npc.map(n=>[n.id,n]));for(const n of[...d.npc].sort((a,b)=>a.id-b.id))farbLook(n.id,n.look,...(n.eltern||[]).map(i=>m.get(i)))}
  const alt=fx;fx=()=>{};try{const p=reindex(JSON.parse(JSON.stringify(d)));for(let i=0;i<(p.npc.length>250?TPH*4:TPD);i++)tick(p);if(!p.npc.every(n=>Number.isFinite(n.x)&&Number.isFinite(n.hp)))return null;for(const n of p.npc)for(const z of n.ziele)zielText(p,n,z)}finally{fx=alt}
  return reindex(d)}catch(e){if(typeof process!=='undefined')console.log(e);return null}finally{if(vorher)nutzeKarte(vorher)}}

function erlaubteTeile(a){return Object.keys(TEIL).filter(k=>a>=TEIL[k][5])}
function pruefeTeil(w,n,p,a=alter(w,n)){const T=TEIL[p&&p.k];if(!T||a<T[5])return null;const x={k:p.k,txt:sauber(String(p.txt||'')).trim().slice(0,70)};
 if(p.k==='frei'){if(x.txt.length<3)return null;x.txt=x.txt.replace(/[.\s]+$/,'');x.o=STELLE[p.o]?p.o:'platz';x.g=GUTE.includes(p.g)?p.g:'fleiss';x.b=(Array.isArray(p.b)?p.b:[]).map(b=>sauber(String(b)).trim().slice(0,28)).filter(b=>b.length>2).slice(0,2);x.gew=sauber(String(p.gew||'')).trim().slice(0,28);x.pech=sauber(String(p.pech||'')).replace(/[.\s]+$/,'').trim().slice(0,80);if(p.p&&N(w,+p.p)&&+p.p!==n.id)x.p=+p.p;if(p.v)x.v=p.v;if(p.f)x.f=p.f}
 if(T[1]&&p.k!=='vorrat')x.m=klemm(Math.round(+p.m)||T[2],T[3],T[4]);
 if(p.k==='zeit'){if(!ORTE[p.o])return null;x.o=p.o}
 if(p.k==='koennen'||p.k==='beruf'){if(!JOBZ[p.j])return null;x.j=p.j}
 if(p.k==='vorrat'){const G=GUT[p.g];if(!G)return null;x.g=p.g;x.m=klemm(Math.round(+p.m)||Math.round((G[2]+G[3])/2),G[2],G[3])}
 if(p.k==='freund'||p.k==='heirat'){const m=N(w,+p.p);if(!m||m===n)return null;if(p.k==='heirat'&&(alter(w,m)<18||a<18||verwandt(n,m)))return null;x.p=m.id}
 if(p.ok)x.ok=p.ok;if(p.n)x.n=p.n;x.vor=p.vor??n.erf;return x}
function pruefeErg(e){if(!e||!FORM[e.art]||!FORM[e.art][e.form])return null;return{art:e.art,form:e.form,gr:klemm(Math.round(+e.gr)||2,1,3),zug:(e.zug||[]).filter(z=>ZUG[z]).slice(0,3),name:sauber(String(e.name||'')).trim().slice(0,24)||FORM[e.art][e.form],wirk:WIRK[e.wirk]?e.wirk:'freude'}}
function pruefeEigen(w,n,z){const txt=sauber(String(z.txt||'')).replace(/\s+/g,' ').trim().slice(0,90),teile=(z.teile||[]).map(p=>pruefeTeil(w,n,p)).filter(Boolean).slice(0,9);if(!txt||!teile.length)return null;
 let i=0;while(i<teile.length&&teile[i].ok)i++;if(i>=teile.length)return null;for(let j=i;j<teile.length;j++)delete teile[j].ok;return{k:'eigen',txt,teile,i,erg:pruefeErg(z.erg),ende:pruefeEnde(w,z.ende),neu:z.neu||0,plan:z.plan?1:0,letzt:sauber(String(z.letzt||'')).slice(0,160),ding:z.ding,note:sauber(String(z.note||'')).slice(0,200),seit:z.seit??w.t,gott:1}}

/* ---------- Schoepfermodus: Person veraendern ---------- */
function alterGrenzen(w,n){const k=n.kinder.map(i=>N(w,i)).filter(Boolean),e=n.eltern.map(i=>N(w,i)).filter(Boolean);let a=n.partner||n.kinder.length?18:1,b=90;
 for(const c of k)a=Math.max(a,Math.ceil(alter(w,c))+16);for(const p of e)b=Math.min(b,Math.floor(alter(w,p))-16);return[Math.min(a,Math.floor(alter(w,n))),Math.max(b,Math.floor(alter(w,n)))]}
function erlaubteZiele(w,n,a=alter(w,n)){return Object.keys(ZIELE).filter(k=>a>=18||k!=='familie'&&k!=='heirat')}
function forme(w,n,e){const was=[];
 const name=sauber(String(e.name||'')).replace(/\s+/g,' ').trim().slice(0,24);
 if(name&&name!==n.name){for(const i of n.kinder){const c=N(w,i);if(c&&c.elternN)c.elternN=c.elternN.split(' und ').map(x=>x===n.name?name:x).join(' und ')}chronik(w,`Schöpfung: ${n.name} heißt nun ${name}.`,2);n.name=name}
 const[mi,ma]=alterGrenzen(w,n),al=klemm(Math.round(+e.alter)||0,mi,ma);if(al!==Math.floor(alter(w,n))){n.born=w.t-al*TPY-10;was.push('Alter')}
 if(['hair','skin','shirt','hc','sc','kc'].some(k=>e.look[k]!==n.look[k])){n.look={...e.look};was.push('Aussehen')}
 const jung=alter(w,n)<16,job=jung||e.job==='gewerbe'&&(!w.gewerbe||alter(w,n)<ERW)?null:e.job||null,fest=!jung&&e.fest?1:0;
 if(job!==n.job){if(job==='meister')for(const m of w.npc)if(m.job==='meister'){m.job=null;m.fest=0}n.job=job;was.push('Beruf')}n.fest=fest;
 if(n.job&&Math.abs(e.koennen-(n.skill[n.job]||0))>.006){n.skill[n.job]=klemm(e.koennen);if(!was.includes('Beruf'))was.push('Können')}
 if(GENE.some(k=>Math.abs(e.gene[k]-n.gene[k])>.006)){for(const k of GENE)n.gene[k]=klemm(e.gene[k],.02,.98);was.push('Charakter')}
 if(NEEDS.some(k=>Math.abs(e.need[k]-n.need[k])>.006)||Math.abs(e.hp-n.hp)>.006||Math.round(e.taler)!==Math.floor(n.taler)){for(const k of NEEDS)n.need[k]=klemm(e.need[k]);n.hp=klemm(e.hp,.05,1);if(Math.round(e.taler)!==Math.floor(n.taler))n.taler=klemm(Math.round(e.taler)||0,0,9999);was.push('Zustand')}
 const ok=erlaubteZiele(w,n),bild=l=>JSON.stringify(l.map(z=>[z.k,z.k in MENGE?zmenge(z):0,z.j,z.p,z.txt,(z.teile||[]).map(p=>[p.k,p.m,p.j,p.p,p.o,p.g,p.txt,p.b,p.gew,p.pech]),z.erg,z.ende])),neu=[];
 for(const z of e.ziele){if(z.k==='eigen'){const x=neu.length<3&&pruefeEigen(w,n,z);if(x)neu.push(x);continue}if(!ok.includes(z.k)||neu.some(x=>x.k===z.k)||neu.length>2)continue;if(z.k==='heirat'&&!N(w,z.p)||z.k==='beruf'&&!JOBZ[z.j])continue;
  const G=MENGE[z.k],x={k:z.k,seit:z.seit??w.t,vor:z.vor??n.erf,gott:1};if(G)x.m=klemm(Math.round(z.m)||G[1],G[2],G[3]);if(z.k==='beruf')x.j=z.j;if(z.k==='heirat')x.p=z.p;neu.push(x)}
 if(bild(neu)!==bild(n.ziele)){n.ziele=neu;was.push('Lebensziele')}else n.ziele=n.ziele.filter(z=>z.k==='eigen'||ok.includes(z.k));
 if(was.length){chronik(w,`Schöpfung: ${n.name} wurde verändert (${was.join(', ')}).`,2);n.act=null;fx(n,'stern')}return was}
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
const FASSUNG='perchance';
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
/* ============ WESEN UND BAUWERKE: aus Formen zusammengesetzt, dann umrandet ============ */
function formMaler(bb,hh,s,vx=0,vy=0,leer=9,randF=3){const g=new Uint8Array(bb*hh).fill(leer),set=(x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<bb&&y<hh)g[y*bb+x]=c};
 const E=(x,y,a,b,c)=>{x=(x+vx)*s;y=(y+vy)*s;a=Math.max(.8,a*s);b=Math.max(.8,b*s);for(let j=Math.floor(y-b);j<=y+b;j++)for(let i=Math.floor(x-a);i<=x+a;i++)if(((i+.5-x)/a)**2+((j+.5-y)/b)**2<=1)set(i,j,c)};
 const L=(x1,y1,x2,y2,r,c)=>{const n=Math.ceil(Math.hypot(x2-x1,y2-y1)*s)+1;for(let i=0;i<=n;i++)E(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,r,r,c)};
 const B=(x,y,w_,h,c)=>{x+=vx;y+=vy;for(let j=Math.round(y*s);j<Math.round((y+h)*s);j++)for(let i=Math.round(x*s);i<Math.round((x+w_)*s);i++)set(i,j,c)};
 const T=(p,c)=>{const q=p.map((v,i)=>(v+(i%2?vy:vx))*s),f=(a,b,x,y)=>(q[b]-q[a])*(y-q[a+1])-(q[b+1]-q[a+1])*(x-q[a]);for(let y=Math.floor(Math.min(q[1],q[3],q[5]));y<=Math.max(q[1],q[3],q[5]);y++)for(let x=Math.floor(Math.min(q[0],q[2],q[4]));x<=Math.max(q[0],q[2],q[4]);x++){const a=f(0,2,x+.5,y+.5),b=f(2,4,x+.5,y+.5),d=f(4,0,x+.5,y+.5);if(a>=0&&b>=0&&d>=0||a<=0&&b<=0&&d<=0)set(x,y,c)}};
 const rand=()=>{const k=g.slice();for(let y=0;y<hh;y++)for(let x=0;x<bb;x++)if(k[y*bb+x]===leer&&((x&&k[y*bb+x-1]!==leer)||(x<bb-1&&k[y*bb+x+1]!==leer)||(y&&k[y*bb+x-bb]!==leer)||(y<hh-1&&k[y*bb+x+bb]!==leer)))g[y*bb+x]=randF};
 return{E,L,B,T,rand,set,g}}
const dingCache=new Map();
function dingBild(d,P,pk,fr){const st=d.fertig?1:d.stufe<.5?0:.5,key=[pk,d.art,d.form,d.gr,d.zug,st,d.fertig?1:Math.round(d.stufe*6),fr].join();let c=dingCache.get(key);if(c)return c;if(d.art==='bau'&&BAUFORM[d.form])return formBild({f:d.form,id:d.id,st:1,p:d.fertig?1:d.stufe},P,pk,[.45,.65,.85][d.gr-1],d.fertig?fr:0);if(dingCache.size>300)dingCache.clear();
 const bau=d.art==='bau',s=bau?[.5,.85,1.25][d.gr-1]:[.55,.85,1.25][d.gr-1],vx=!bau&&d.zug.includes('feuer')?6:0,vy=d.zug.includes('krone')||d.zug.includes('hoerner')?bau?4:9:0,bb=Math.ceil((37+vx)*s),hh=Math.ceil(((bau?46:33)+vy)*s),m=formMaler(bb,hh,s,vx,vy),{E,L,B,T,rand,set,g}=m,z=x=>d.zug.includes(x),px=(x,y,c)=>set(Math.round((x+vx)*s),Math.round((y+vy)*s),c);
 if(!bau&&!d.fertig){if(d.form==='fisch'){E(12,24,4,2,0);E(22,28,3,1.5,0);rand()}else if(!st){for(const[x,y]of[[6,30],[13,26],[20,29],[27,24]]){E(x,y,2.4,1.8,4);L(x-2,y-3,x-2,y-3,.6,2);L(x,y-4,x,y-4,.6,2);L(x+2,y-3,x+2,y-3,.6,2)}}else{E(18,28,13,5,4);E(18,26,10,3,1);E(18,21,5,7,0);rand();px(16,18,2);px(20,22,2);px(17,24,2)}}
 else if(!bau){const f=fr?3:0;let kx=7,ky=9;
  if(d.form==='drache'){L(25,22,33,15,1.8,2);T([33,11,36,16,31,16],2);L(14,26,13,31,1.6,2);L(23,26,24,31,1.6,2);E(18,22,9,6,2);E(16,24,6,3.5,1);L(12,19,9,11,2.6,2);E(8,9,4.5,3.6,2);E(4,10.5,3,2.2,2);T([20,16,23,13,25,17],3);T([15,17,17,13,19,17],3);if(!z('hoerner'))L(10,6,13,3,.9,1);ky=8}
  else if(d.form==='vogel'){L(17,26,17,31,.8,2);L(21,26,21,31,.8,2);T([24,18,34,14+f,33,21],2);E(18,20,8,6,1);E(10,12,5,4.6,1);T([6,10,6,14,1,13],0);T([14,17,27,16,22,26-f],2);kx=10;ky=11}
  else if(d.form==='vierbeiner'){L(26,17,32,11+f,1.4,2);for(const x of[11,15,23,27])L(x,24,x-(fr&&x%2?1:0),31,1.6,2);E(19,20,10,5.6,1);L(12,18,9,12,3,1);E(8,11,5,4,1);E(4,12.5,2.6,2.2,0);T([8,8,9,3,11,8],2);T([11,8,13,4,13,9],2);kx=8;ky=10}
  else if(d.form==='schlange'){for(let i=0;i<=40;i++)E(8+i*.62,27+Math.sin(i*.32+(fr?.8:0))*3.2,2.6,2.6,i%6<3?2:1);L(8,26,8,15,2.8,2);E(7,12,4.6,3.6,2);L(3,13,0,13,.6,3);kx=7;ky=11}
  else if(d.form==='geist'){E(17,14,10,10,0);B(7,14,20,12,0);for(const x of[9,16,23])E(x+(fr?1:0),26,3.4,4,0);E(17,24,5,2,1);kx=14;ky=12}
  else if(d.form==='riese'){B(11,24,5,8,2);B(20,24,5,8,2);B(9,13,18,12,1);L(8,15,5,23-f,2.4,0);L(28,15,31,23+f-3,2.4,0);E(18,8,6,6,0);B(9,22,18,2,3);kx=15;ky=8}
  else{T([25,20,34,14+f,34,27-f],2);E(17,20,11,6.5,1);E(16,23,8,3,0);T([14,14,20,9,22,15],2);kx=9;ky=18}
  if(z('fluegel')&&d.form!=='vogel'){T([16,18,20,1+f*3,34,6+f*3],1);T([16,18,34,6+f*3,27,18],1);L(20,2+f*3,17,17,.6,2);L(28,4+f*3,20,18,.6,2)}
  if(z('streifen'))for(let y=0;y<hh;y++)for(let x=0;x<bb;x++)if((g[y*bb+x]===1||g[y*bb+x]===2)&&(x+(y>>1))%6<2)g[y*bb+x]=3-g[y*bb+x];
  if(z('hoerner')){L(kx+1,ky-3,kx+4,ky-9,1,0);L(kx-2,ky-3,kx-3,ky-8,.9,0)}
  if(z('krone')){B(kx-4,ky-6,9,3,0);for(const i of[-3,0,3])L(kx+i,ky-6,kx+i,ky-8.5,.8,0)}
  rand();
  const e=Math.round((kx+vx)*s)-1,ey=Math.round((ky-1+vy)*s);set(e,ey,3);set(e,ey+1,3);if(d.gr>1){set(e-1,ey,0);set(e-1,ey+1,0)}if(d.form==='geist'||d.form==='riese'){set(e+Math.round(6*s),ey,3);set(e+Math.round(6*s),ey+1,3)}
  if(z('feuer')&&fr){for(const[x,y,r,c_]of[[-1,11,2.6,1],[-3.5,12,2,1],[-1,11,1.3,0],[-4.6,9,1,1]])E(x,y,r,r,c_)}}
 else{
  if(d.form==='turm'){B(9,14,18,32,1);B(6,8,24,8,1);for(const x of[6,14,23])B(x,4,6,5,1);for(let y=18;y<44;y+=5)for(let x=11+(y%2?0:4);x<26;x+=8)B(x,y,3,1,2);B(16,20,4,6,3);B(14,36,8,10,3);B(15,37,6,9,2)}
  else if(d.form==='statue'){B(6,36,24,10,1);B(9,32,18,5,0);B(13,18,10,15,0);E(18,12,5,5,0);L(12,20,8,28,1.8,0);L(24,20,29,12,1.8,0);B(12,39,12,3,2)}
  else if(d.form==='baum'){B(14,28,8,18,4);L(18,34,8,24,2,4);L(18,32,28,22,2,4);E(18,14,13,11,2);E(9,20,8,7,2);E(27,20,8,7,2);E(14,10,6,4,1);E(24,16,5,3,1);E(8,18,3,2,1)}
  else if(d.form==='garten'){B(2,30,32,16,1);for(let y=32;y<45;y+=5)for(let x=5;x<33;x+=6){L(x,y+2,x,y,.7,2);E(x,y-1,1.8,1.6,(x+y)%4?5:2)}}
  else if(d.form==='schiff'){T([3,34,33,34,27,45],4);T([3,34,27,45,9,45],4);B(17,8,2,27,4);T([20,9,20,31,33,29],0);T([16,13,16,31,5,29],1)}
  else if(d.form==='tor'){B(3,14,9,32,1);B(24,14,9,32,1);B(3,8,30,9,1);T([1,9,35,9,18,1],2);B(6,22,3,4,3);B(27,22,3,4,3)}
  else{B(5,24,26,22,0);T([1,26,35,26,18,8],2);B(14,33,8,13,2);B(24,30,4,4,1);B(8,30,4,4,1)}
  if(z('krone')||z('hoerner'))T([14,3,22,3,18,-3],0);
  if(z('streifen'))for(let y=0;y<hh;y++)for(let x=0;x<bb;x++)if(g[y*bb+x]===1&&y%6<2)g[y*bb+x]=0;
  rand();
  if(!d.fertig){const ab=Math.round(hh*(1-Math.max(.2,d.stufe)));for(let y=0;y<ab;y++)for(let x=0;x<bb;x++)g[y*bb+x]=9;for(const x of[1,bb>>1,bb-2])for(let y=hh*.3|0;y<hh;y++)g[y*bb+x]=3;for(const y of[hh*.4|0,hh*.7|0])for(let x=1;x<bb-1;x++)g[y*bb+x]=2}
  if(z('feuer')&&d.fertig){E(18,4,fr?2.4:1.8,3,0);E(18,5,1,1.6,2)}}
 const D=dingPalette(P,d),v_=v=>v===4?fb(P,2,'#8d5c36'):v===5?fb(P,0,d.id%2?'#f58ab2':'#ffd84a'):D[v];c=mk(bb,hh);const q=c.getContext('2d');for(let y=0;y<hh;y++)for(let x=0;x<bb;x++)if(g[y*bb+x]<9){q.fillStyle=v_(g[y*bb+x]);q.fillRect(x,y,1,1)}
 dingCache.set(key,c);return c}
/* ============ BILDER DER BAUFORMEN: gezeichnet auf 80 mal 120, die unteren 64 Zeilen sind das Grundstueck ============ */
const FF={k:[3,'#2a2c44'],weiss:[0,'#fffaf0'],hell:[0,'#f3e9d2'],putz:[0,'#f4e6c8'],stein:[1,'#c3c8d2'],steinD:[2,'#8f96a6'],ziegel:[1,'#c4694a'],ziegelD:[2,'#9b4a36'],holz:[1,'#c08a54'],holzD:[2,'#8a5a34'],stahl:[1,'#9aa6b8'],stahlD:[2,'#66728a'],rot:[2,'#d8433f'],rotD:[2,'#a82f38'],blau:[2,'#3f7ad6'],blauD:[2,'#2c569e'],gelb:[1,'#ffc93c'],gold:[1,'#e8b22e'],orange:[1,'#ef8a34'],lila:[2,'#8d5cc4'],rosa:[1,'#ef86b0'],tuerkis:[1,'#3bb0a4'],gruen:[1,'#63b356'],gruenD:[2,'#3c8848'],rasen:[1,'#79c65c'],rasenD:[1,'#69b850'],wasser:[1,'#54b4e8'],wasserD:[2,'#3691cf'],wasserH:[0,'#c4ecff'],glas:[0,'#a9dff0'],glasH:[0,'#e2f8ff'],lehm:[1,'#d07a4c'],asphalt:[2,'#7b8090'],sand:[0,'#f0d99a'],dunkel:[3,'#3b3a55'],bronze:[2,'#a8794a'],dach:[2,'#c9523c'],dachD:[3,'#97392f']};
const FN=Object.keys(FF),K_=Object.fromEntries(FN.map((k,i)=>[k,i])),LICHT=200,SCHNEE=201,DACHF=['#c9523c','#3f74b8','#4b9a6a','#8d5cc4','#d58a2e','#2f9aa6'],formLager=new Map();
// Anzahl Bilder je Umlauf und Dauer eines Bildes in ms
const FORMTAKT={riesenrad:[24,220],karussell:[16,110],windmuehle:[12,120],wassermuehle:[8,140],springbrunnen:[6,130],spielplatz:[8,170],schwimmbad:[4,500],funkturm:[2,900],glockenturm:[2,900],zirkus:[2,500]};
const formBildNr=(f,t,id)=>{const T=FORMTAKT[f];return T?((t/T[1]+id*3)|0)%T[0]:0};
function formBild(d,P,pk,s,fr=0){const nacht=pk>3,winter=pk%4===3,bp=d.p>=1?9:Math.floor((d.p||0)*6),key=[pk,bunt?1:0,d.f,(d.t||[]).join('-'),d.id%6,d.st,bp,s,fr].join();let c=formLager.get(key);if(c){return c}if(formLager.size>600)formLager.delete(formLager.keys().next().value);
 const bb=Math.round(80*s),hh=Math.round(120*s),leer=255,m=formMaler(bb,hh,s,0,0,leer,K_.k),{E,L,B,T,rand,g}=m,K=K_,n=FORMTAKT[d.f]?.[0]||1,q=fr/n,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,sch=new Uint8Array(bb);
 // Bausteine
 const R=(x,y,w,h,c)=>{B(x,y,w,h,K.k);B(x+1,y+1,w-2,h-2,c)},
  Q=(x1,x2,y1,x3,x4,y2,c)=>{T([x1,y1,x2,y1,x3,y2],c);T([x2,y1,x3,y2,x4,y2],c)},
  fen=(x,y,w=9,h=8)=>{R(x,y,w,h,nacht?LICHT:K.glas);if(!nacht)B(x+1.5,y+1.5,2,2,K.glasH);if(w>7)B(x+w/2-.5,y+1,1,h-2,K.k)},
  tuer=(x,y,w=12,h=16,c=K.holzD)=>{R(x,y,w,h,c);B(x+w-3.5,y+h/2,1.4,1.6,K.gelb)},
  mauer=(x,y,w,h,c,cd)=>{R(x,y,w,h,c);if(cd!==undefined)for(let j=0;j*5<h-5;j++)for(let i=j%2?3:8;i<w-6;i+=11)B(x+i,y+3+j*5,5,1,cd)},
  dach=(x,y,w,h,c=K.dach,cd=K.dachD)=>{for(let i=0;i<h;i++){const e=Math.max(0,(h*.45-i)*.8);B(x+e,y+i,w-2*e,1.3,i<1||i>h-1.5?K.k:i%6===5?cd:c);B(x+e,y+i,1.2,1.3,K.k);B(x+w-e-1.2,y+i,1.2,1.3,K.k)}},
  spitz=(x,y,w,h,c)=>{T([x-1.5,y+h+1,x+w+1.5,y+h+1,x+w/2,y-1.5],K.k);T([x+1,y+h,x+w-1,y+h,x+w/2,y+1.5],c)},
  baum=(x,y,r)=>{B(x-1.5,y-3,3,5,K.holzD);E(x,y-3-r,r+1,r+1,K.k);E(x,y-3-r,r,r,K.gruenD);E(x-r*.25,y-3-r*1.3,r*.6,r*.5,K.gruen)},
  bank=(x,y)=>{B(x,y,11,2,K.holz);B(x,y+2,11,1,K.k);B(x+1,y+3,1.5,2,K.k);B(x+8.5,y+3,1.5,2,K.k)},
  markise=(x,y,w,h,c)=>{B(x-1,y-1,w+2,h+2,K.k);for(let i=0;i*5<w;i++)B(x+i*5,y,Math.min(5,w-i*5),h,i%2?K.weiss:c)},
  fahne=(x,y,h,c)=>{B(x,y,1.4,h,K.k);B(x+1.4,y,8,5,c)},
  ring=(x,y,r,b,c,ry=r)=>{for(let i=0;i<72;i++){const a=i/72*TAU;E(x+cos(a)*r,y+sin(a)*ry,b,b,c)}};
 const F={
  riesenrad(){const cx=40,cy=52,r=34;B(6,109,68,9,K.k);B(7,110,66,7,K.holz);for(let i=0;i<6;i++)B(12+i*11,110,1,7,K.holzD);L(cx,cy,20,110,2.3,K.k);L(cx,cy,60,110,2.3,K.k);L(cx,cy,20,110,1.2,K.stahlD);L(cx,cy,60,110,1.2,K.stahlD);
   for(let i=0;i<8;i++){const a=(i/8+q)*TAU;L(cx,cy,cx+cos(a)*r,cy+sin(a)*r,.6,K.stahl)}ring(cx,cy,r,1.7,K.k);ring(cx,cy,r,.8,nacht?LICHT:K.rot);ring(cx,cy,r*.6,.7,K.rotD);
   for(let i=0;i<8;i++){const a=(i/8+q)*TAU,x=cx+cos(a)*r,y=cy+sin(a)*r;B(x-5,y-1,10,9.5,K.k);B(x-4,y,8,2,K.weiss);B(x-4,y+2,8,2.5,nacht?LICHT:K.glas);B(x-4,y+4.5,8,3,[K.gelb,K.blau,K.gruen,K.rosa][i%4])}
   E(cx,cy,4,4,K.k);E(cx,cy,2.8,2.8,K.gelb);R(57,98,15,17,K.hell);markise(56,95,17,5,K.rot);fen(61,103,7,6)},
  karussell(){E(40,106,34,11,K.k);E(40,104.5,33,10,K.holz);E(40,104,27,7,K.holzD);const pf=v=>{for(let i=0;i<6;i++){const a=(i/6+q/3)*TAU;if((sin(a)<0)!==v)continue;const x=40+cos(a)*25,y=94+sin(a)*7+sin(a*3)*1.5,f=i%2?K.weiss:K.holz,r=sin(a)<0?-1:1;B(x-.5,62,1.2,y-60,K.gold);E(x,y,5.4,3.6,K.k);E(x,y,4.4,2.6,f);L(x-3*r,y,x-5*r,y-5,1.9,K.k);L(x-3*r,y,x-5*r,y-5,1.1,f);B(x-6.5*r-.8,y-6,2.4,2,f);B(x-3,y+3,1.3,4,K.k);B(x+2,y+3,1.3,4,K.k);B(x-1.5,y-3,3,1.6,i%2?K.rot:K.blau)}};
   pf(true);R(35,62,10,42,K.rosa);for(let i=0;i<5;i++)B(36,66+i*8,8,2,K.gold);pf(false);T([2,66,78,66,40,36],K.k);for(let i=0;i<8;i++){const x=i-q*2*0;T([5+x*8.75,64,5+(x+1)*8.75,64,40,39],i%2?K.weiss:K.rot)}for(let i=0;i<8;i++){E(9.4+i*8.75,66,4.6,4,K.k);E(9.4+i*8.75,65.5,3.6,3,i%2?K.rot:K.weiss)}if(nacht)for(let i=0;i<8;i++)E(9.4+i*8.75,66,1,1,LICHT);fahne(39.5,29,9,K.gelb)},
  tennis(){B(3,56,74,62,K.gruenD);B(4,57,72,60,K.tuerkis);B(12,62,56,51,K.lehm);const w=K.weiss;B(17,65,46,1,w);B(17,109,46,1,w);for(const x of[17,22,57,62])B(x,65,1,45,w);B(22,77,36,1,w);B(22,98,36,1,w);B(39.5,77,1,22,w);B(12,85,56,5,K.k);for(let i=0;i<14;i++)B(13+i*4,86.5,2.6,2.6,K.stahl);B(12,85,56,1.5,w);B(11,83,2,9,K.k);B(67,83,2,9,K.k);R(70,82,6,4,K.holz);B(70.5,86,1.2,7,K.k);B(74.5,86,1.2,7,K.k)},
  fussball(){B(3,56,74,62,K.gruenD);for(let i=0;i<9;i++)B(4+i*8,57,8,60,i%2?K.rasen:K.rasenD);const w=K.weiss;B(9,61,62,1,w);B(9,113,62,1,w);B(9,61,1,53,w);B(70,61,1,53,w);B(39.5,61,1,53,w);ring(40,87.5,8,.5,w);E(40,87.5,1.2,1.2,w);for(const[x,z]of[[9,1],[60,0]]){B(x,75,11,1,w);B(x,99,11,1,w);B(z?20:60,75,1,25,w)}for(const x of[3,71]){R(x,79,7,17,K.weiss);for(let i=0;i<4;i++)B(x+1,82+i*3.6,5,1,K.stahl);B(x+3,80,1,15,K.stahl)}E(48,95,2.3,2.3,K.k);E(48,95,1.5,1.5,w)},
  schwimmbad(){B(3,56,74,62,K.stein);for(let y=0;y<7;y++)for(let x=0;x<9;x++)B(4+x*8,57+y*8.6,7.2,7.8,K.hell);R(8,63,47,49,K.weiss);B(11,66,41,43,K.wasserD);B(12,67,39,41,K.wasser);for(let i=0;i<4;i++)for(let j=0;j<6;j++)B(16+i*9.5+((j+fr)%4)*1.6,70+j*6.6,4,1,K.wasserH);for(const x of[25,38])for(let j=0;j<10;j++)B(x,67+j*4,1.2,2.2,j%2?K.rot:K.weiss);R(28,105,8,12,K.holz);B(29,103,6,3,K.weiss);B(47,63,1.4,8,K.stahlD);B(51,63,1.4,8,K.stahlD);
   for(const[y,f]of[[76,K.rot],[100,K.blau]]){B(66,y,1.2,12,K.k);E(66.5,y,8,5.5,K.k);E(66.5,y-.4,7,4.6,f);E(66.5,y-.4,2.5,4.6,K.weiss);B(60,y+9,13,4,K.k);B(61,y+9.8,11,2.4,K.weiss)}R(59,58,15,10,K.blau);B(61,61,11,1.3,K.weiss);B(61,63.5,11,1.3,K.weiss)},
  spielplatz(){E(40,104,37,14,K.k);E(40,104,36,13,K.sand);R(9,76,3,34,K.holzD);R(23,76,3,34,K.holzD);R(8,82,19,4,K.holz);B(11,70,13,12,K.holz);spitz(6,58,23,13,K.blau);for(let i=0;i<5;i++)B(10,89+i*4,15,1.4,K.holz);L(26,84,45,108,3.6,K.k);L(26,84,45,108,2.5,K.gelb);L(45,108,50,109,2.4,K.gelb);
   for(const x of[51,75]){L(x,74,x-3.5,111,1.6,K.k);L(x,74,x+3.5,111,1.6,K.k);L(x,74,x-3.5,111,.8,K.rot);L(x,74,x+3.5,111,.8,K.rot)}R(49,72,28,3.4,K.rot);for(const[x,o]of[[58,0],[68,.4]]){const a=sin((q+o)*TAU)*.4;L(x,75,x+sin(a)*24,75+cos(a)*24,.5,K.k);B(x+sin(a)*24-3.5,75+cos(a)*24,7,2,K.holzD)}R(24,107,22,9,K.holz);B(26,109,18,5,K.sand);B(30,107,3,4,K.rot);E(39,110,2,1.6,K.blau)},
  freilicht(){E(40,86,35,34,K.k);for(let i=0;i<4;i++)E(40,86,33.5-i*5,32.5-i*5,i%2?K.weiss:K.lila);E(40,87,14,14,K.dunkel);B(3,87,74,33,leer);R(4,84,72,13,K.holz);for(let i=0;i<9;i++)B(11+i*7.4,85,1,11,K.holzD);T([10,58,10,84,22,84],K.rot);T([70,58,70,84,58,84],K.rot);for(const x of[24,33,47,56]){E(x,95,2.4,1.7,K.k);E(x,95,1.5,1,LICHT)}B(39.4,71,1.2,13,K.k);E(40,70.5,2,2,K.stahl);for(const[y,o]of[[101,6],[110,2]])for(const x of[o+6,o+38]){B(x,y,26,3.6,K.k);B(x+1,y+.8,24,2,K.holz);B(x+3,y+3,2,4,K.k);B(x+21,y+3,2,4,K.k)}},
  zirkus(){for(const x of[-1,1])L(40+x*30,84,40+x*38,117,.7,K.k);R(7,82,66,34,K.weiss);for(let i=0;i<8;i+=2)B(8+i*8,83,8,32,K.rot);T([2,86,78,86,40,34],K.k);for(let i=0;i<8;i++)T([5+i*8.75,84,5+(i+1)*8.75,84,40,37],i%2?K.weiss:K.rot);for(let i=0;i<8;i++){E(9.4+i*8.75,86,4.7,4,K.k);E(9.4+i*8.75,85.4,3.6,3,i%2?K.rot:K.weiss)}T([28,117,52,117,40,88],K.k);T([31,117,49,117,40,93],K.dunkel);T([28,117,34,117,40,90],K.gelb);T([52,117,46,117,40,90],K.gelb);fahne(39.4,24-fr*0,13,fr?K.gelb:K.blau);for(const x of[14,66]){E(x,101,3,3,K.k);E(x,101,2,2,K.gelb)}},
  windmuehle(){Q(29,51,60,21,59,117,K.k);Q(30.5,49.5,61,22.5,57.5,116,K.weiss);for(let i=0;i<5;i++)B(28-i*.8+(i%2)*8,70+i*9,7,1,K.stein);B(20,113,40,4.5,K.k);B(21,114,38,3,K.steinD);E(40,60,14,11,K.k);E(40,60,12.8,9.8,K.dach);B(25,61,30,5,K.k);B(26,62,28,3,K.dachD);tuer(34,101,12,15);fen(36,80,8,9);
   for(let i=0;i<4;i++){const a=(i/4+q/4)*TAU+.2,c_=cos(a),s_=sin(a),X=(r,o)=>40+c_*r-s_*o,Y=(r,o)=>54+s_*r+c_*o;for(let r=9;r<33;r+=1)L(X(r,0),Y(r,0),X(r,7.5),Y(r,7.5),.9,K.k);for(let r=10.5;r<31.5;r+=1)L(X(r,1),Y(r,1),X(r,6),Y(r,6),.7,(r|0)%6===0?K.holz:K.hell);L(40,54,X(34,0),Y(34,0),1.4,K.k);L(40,54,X(33,0),Y(33,0),.6,K.holzD)}E(40,54,3.6,3.6,K.k);E(40,54,2.3,2.3,K.gold)},
  wassermuehle(){B(53,56,24,62,K.k);B(54,56,22,62,K.wasser);for(let j=0;j<8;j++)B(57+(j%3)*6,58+((j*8+fr*2)%60),1.2,5,K.wasserH);mauer(4,84,48,33,K.putz);for(const x of[5,27,49])B(x,85,2,31,K.holzD);B(5,99,46,2,K.holzD);dach(1,64,54,22,FN.length,FN.length+1);fen(9,88);fen(33,88);tuer(10,102,11,14);const cx=57,cy=92,r=18;ring(cx,cy,r,2.2,K.k);for(let i=0;i<8;i++){const a=(i/8+q/8)*TAU;L(cx,cy,cx+cos(a)*(r+3),cy+sin(a)*(r+3),1.3,K.k);L(cx,cy,cx+cos(a)*(r+2),cy+sin(a)*(r+2),.6,K.holz)}ring(cx,cy,r,1.1,K.holz);ring(cx,cy,r*.55,.8,K.holzD);E(cx,cy,3,3,K.k);E(cx,cy,1.8,1.8,K.gold);for(let i=0;i<4;i++)E(60+i*4,113+((i+fr)%2),2,1.2,K.weiss)},
  wasserturm(){for(const[a,b]of[[24,15],[56,65],[34,31],[46,49]]){L(a,72,b,116,2,K.k);L(a,72,b,116,1,K.stahl)}for(const y of[86,101]){B(17,y,46,3,K.k);B(18,y+.8,44,1.4,K.stahl)}L(20,88,58,101,.6,K.stahlD);L(60,88,22,101,.6,K.stahlD);R(37,74,6,42,K.stahlD);E(40,70,25,9,K.k);E(40,69.5,24,8,K.blauD);B(15,42,50,28,K.k);B(16,43,48,27,K.blau);B(20,43,5,27,K.wasser);B(16,54,48,3,K.weiss);E(40,63,4,3.4,K.weiss);T([36.4,62,43.6,62,40,56.5],K.weiss);T([11,44,69,44,40,24],K.k);T([15,42.5,65,42.5,40,27],FN.length);E(40,24,2.6,2.6,K.k);E(40,24,1.6,1.6,K.gelb)},
  fabrik(){for(const[x,y]of[[53,30],[65,40]]){B(x,y,11,54,K.k);B(x+1,y+1,9,52,K.ziegel);B(x+1,y+4,9,3,K.weiss);B(x+7,y+7,3,46,K.ziegelD);B(x-1,y,13,3,K.k)}for(let i=0;i<3;i++){const x=3+i*16.5;T([x-1,86,x+18,86,x-1,65],K.k);T([x+.5,85,x+15,85,x+.5,68],K.stahl);B(x,70,3,15,nacht?LICHT:K.glas)}mauer(3,84,74,33,K.ziegel,K.ziegelD);for(const x of[7,18])fen(x,90,8,9);for(const x of[58,67])fen(x,90,8,9);for(const x of[7,18,58,67])fen(x,103,8,8);R(29,94,24,23,K.stahlD);for(let i=0;i<5;i++)B(30,97+i*4,22,1,K.stahl);R(27,87,28,6,K.gelb);for(let i=0;i<4;i++)B(30+i*6,89,4,2,K.k)},
  bahnhof(){mauer(3,80,74,30,K.ziegel,K.ziegelD);dach(0,66,80,16,FN.length,FN.length+1);mauer(27,66,26,44,K.putz);spitz(24,48,32,18,FN.length);E(40,72,6.4,6.4,K.k);E(40,72,5,5,K.weiss);L(40,72,40,68.5,.5,K.k);L(40,72,42.6,73,.5,K.k);for(const x of[7,17,56,66])fen(x,86,8,10);R(32,88,16,22,K.dunkel);B(33,89,6.5,20,nacht?LICHT:K.glas);B(40.5,89,6.5,20,nacht?LICHT:K.glas);R(29,80,22,6,K.blau);for(let i=0;i<5;i++)B(31.5+i*3.7,82,2.4,2,K.weiss);B(1,109,78,9,K.k);B(2,110,76,7,K.stein);B(2,113.6,76,1.4,K.gelb);for(const x of[8,68]){B(x,96,1.4,14,K.k);R(x-3,92,7,5,LICHT)}R(17,104,8,6,K.holz);R(20,100,6,5,K.rot)},
  tankstelle(){B(1,104,78,14,K.k);B(2,105,76,12,K.asphalt);for(let i=0;i<5;i++)B(8+i*14,115,7,1,K.weiss);R(51,78,27,29,K.weiss);B(52,79,25,5,K.rot);R(54,87,11,13,nacht?LICHT:K.glas);R(67,87,8,20,nacht?LICHT:K.glas);for(const x of[10,40]){B(x,72,3.4,36,K.k);B(x+.8,72,1.8,35,K.weiss)}B(1,60,54,13,K.k);B(2,61,52,11,K.weiss);B(2,64,52,5,K.rot);if(nacht)B(4,70.5,48,1.5,LICHT);for(const x of[17,29]){R(x,91,9,18,K.rot);R(x+1.5,93,6,5,K.weiss);B(x+2.5,95,4,1,K.k);B(x+2,101,5,3,K.weiss);L(x+9,95,x+11,104,.7,K.k)}B(68,46,2,32,K.k);R(61,38,17,17,K.gelb);B(66,42,5,8,K.rot);B(71,43,1.4,6,K.rot);B(67,43.4,3,2,K.weiss)},
  kraftwerk(){const h=y=>13+((y-70)/46)**2*11;for(let y=48;y<117;y+=.8){const a=h(y);B(25-a-1.4,y,2*a+2.8,1.4,K.k)}for(let y=49.5;y<115.5;y+=.8){const a=h(y);B(25-a,y,2*a,1.3,K.hell);B(25+a*.35,y,a*.65,1.3,K.stein)}E(25,49,14,3.4,K.k);E(25,49,12,2.2,K.dunkel);B(4,106,43,2,K.steinD);R(61,40,9,50,K.stein);B(62,44,7,4,K.rot);B(62,52,7,4,K.rot);mauer(43,84,35,33,K.stahl);B(44,85,33,4,K.blauD);for(const x of[47,57,67])fen(x,93,7,7);R(62,103,12,14,K.stahlD);R(46,102,13,13,K.gelb);T([54.5,103,48.5,110,53,110],K.k);T([52,113.5,51.5,107.5,56.5,107.5],K.k)},
  funkturm(){R(50,96,24,21,K.putz);dach(47,87,30,11,FN.length,FN.length+1);fen(54,100,7,7);R(64,101,7,16,K.holzD);const f=y=>(y-16)/100*17+2;for(let i=0;i<9;i++){const y=16+i*11,y2=y+11,a=f(y),b=f(y2),c_=i%2?K.weiss:K.rot;for(const v of[1,-1]){L(34+v*a,y,34+v*b,y2,1.8,K.k);L(34+v*a,y,34-v*b,y2,.9,K.k)}for(const v of[1,-1]){L(34+v*a,y,34+v*b,y2,1,c_);L(34+v*a,y,34-v*b,y2,.4,c_)}B(34-b,y2,2*b,1.2,K.k)}R(25,50,18,6,K.stahl);B(33.2,4,1.8,13,K.k);E(34,4,fr?2.8:1.8,fr?2.8:1.8,fr?LICHT:K.rot);for(const v of[1,-1]){E(34+v*8,42,4.4,4.4,K.k);E(34+v*8,42,3.2,3.2,K.weiss);E(34+v*9,42,1.1,1.1,K.k)}},
  sternwarte(){E(40,74,28,27,K.k);E(40,74,26.6,25.6,K.stahl);E(33,66,10,12,K.glasH);T([33,50,47,50,40,80],K.k);B(35,47,11,30,K.k);B(36.5,49,8,28,K.dunkel);L(41,68,58,42,4.2,K.k);L(41,68,58,42,3,K.blau);L(55,47,59,41,4,K.k);L(56,45.5,58.4,42,3,K.gold);B(10,74,60,8,K.k);B(11,75,58,6,K.stein);mauer(14,81,52,36,K.weiss,K.stein);for(const x of[19,52])fen(x,89,9,11);tuer(33,98,14,18,K.blauD);R(30,86,20,8,K.blauD);for(const[x,y]of[[34,89],[40,91],[45,88.5]])B(x,y,1.6,1.6,K.gelb)},
  gewaechshaus(){T([2,86,78,86,40,56],K.k);T([6,84.5,74,84.5,40,59],nacht?LICHT:K.glas);R(5,84,70,33,nacht?LICHT:K.glas);for(const[x,y,r]of[[13,108,6],[24,105,7],[56,105,7],[67,108,6],[17,96,4],[62,96,4]]){E(x,y,r,r,K.gruen);E(x,y-1,r*.5,r*.4,K.gruenD);B(x-1,y,1.4,1.4,K.rot);B(x+2,y+2,1.6,1.6,K.orange)}for(let i=0;i<8;i++)B(4+i*10,84,1.4,32,K.weiss);for(const y of[84,99])B(5,y,70,1.4,K.weiss);for(const x of[13,26,40,54,67])L(x,85,40+(x-40)*.55,85-26*(1-Math.abs(x-40)*.0135)*.9,.6,K.weiss);R(32,95,16,22,K.gruenD);B(34,97,12,9,nacht?LICHT:K.glasH);B(5,112,27,4,K.holz);B(48,112,27,4,K.holz);B(34,66,12,1.2,K.weiss)},
  silo(){const s_=(x,y,w,c)=>{E(x+w/2,y,w/2+1,7.5,K.k);E(x+w/2,y+.6,w/2-.4,6.4,K.stahl);R(x,y,w,117-y,K.stahl);B(x+w*.62,y+1,w*.3,115-y,K.stahlD);B(x+2,y+1,2.4,115-y,K.weiss);for(let i=y+8;i<113;i+=9)B(x+1,i,w-2,1,K.stahlD)};s_(6,46,22);s_(28,56,20);L(14,40,54,70,2,K.k);L(14,40,54,70,1,K.gelb);mauer(47,90,30,27,K.rot);for(let i=0;i<5;i++)B(52+i*5,91,1,25,K.rotD);dach(44,76,36,16,FN.length,FN.length+1);R(54,99,16,18,K.weiss);L(55,100,69,116,.8,K.rot);L(69,100,55,116,.8,K.rot);for(const[x,y]of[[33,112],[41,113]]){E(x,y,5,4,K.k);E(x,y,4,3,K.sand);B(x-1,y-4,2,2,K.holzD)}},
  marktstaende(){const st=(x,y,c,l)=>{B(x,y,1.8,29,K.k);B(x+31,y,1.8,29,K.k);R(x-1,y+15,35,13,K.holz);B(x,y+21,33,1,K.holzD);l.forEach((f,i)=>{for(let j=0;j<3;j++){E(x+4+i*8.6+j*2.6,y+14.5-(j%2),2,2,K.k);E(x+4+i*8.6+j*2.6,y+14.5-(j%2),1.4,1.4,f)}});markise(x-1,y-6,35,9,c);for(let i=0;i<7;i++)E(x+1.5+i*5,y+3.4,2.4,2,i%2?K.weiss:c)};st(5,66,K.rot,[K.gelb,K.rot,K.gruen,K.orange]);st(43,66,K.blau,[K.weiss,K.lila,K.rosa,K.gelb]);st(24,90,K.gruen,[K.orange,K.gruenD,K.rot,K.gelb]);R(5,106,12,10,K.holz);B(5,110.5,12,1,K.k);E(68,111,6,5,K.k);E(68,111,5,4,K.sand);E(68,108.5,3.6,1.8,K.gelb)},
  brauerei(){R(58,52,8,22,K.ziegel);mauer(4,86,72,31,K.putz);for(const x of[5,22,56,73])B(x,87,2,29,K.holzD);B(5,100,70,1.8,K.holzD);dach(1,64,78,24,FN.length,FN.length+1);fen(10,89);fen(60,89);E(40,78,9,9,K.k);E(40,78,7.8,7.8,K.gold);R(36,73,7,10,K.weiss);B(37,76,5,6,K.orange);B(43,75.5,3,1.4,K.k);B(45,75.5,1.4,5,K.k);B(43,80,3,1.4,K.k);tuer(33,99,14,17);for(const[x,y]of[[13,110],[24,110],[18.5,102],[58,109],[69,109]]){E(x,y,6,6.4,K.k);E(x,y,5,5.4,K.holz);B(x-4.6,y-2.8,9.2,1.2,K.stahlD);B(x-4.6,y+2,9.2,1.2,K.stahlD);E(x,y,1,1,K.k)}},
  krankenhaus(){R(24,50,32,67,K.weiss);R(4,68,72,49,K.weiss);B(5,69,70,4,K.tuerkis);B(25,51,30,4,K.tuerkis);R(26,56,28,46,K.weiss);B(27,57,26,46,K.weiss);R(32,57,16,16,K.weiss);B(37.5,59,5,12,K.rot);B(34,62.5,12,5,K.rot);for(const y of[77,92])for(const x of[8,17,56,65])fen(x,y,8,9);for(const x of[29,42])fen(x,79,9,9);R(24,96,32,6,K.tuerkis);R(31,101,18,16,K.dunkel);B(32,102,7.5,14,nacht?LICHT:K.glas);B(40.5,102,7.5,14,nacht?LICHT:K.glas);for(const x of[10,70]){E(x,113,7,4,K.k);E(x,113,6,3,K.gruen)}},
  feuerwache(){R(55,36,20,81,K.rot);for(let i=0;i<8;i++)B(58+(i%2)*6,60+i*7,6,1,K.rotD);for(const y of[64,78])fen(60,y,10,9);R(57,41,16,14,K.dunkel);E(65,48,4,4,K.gold);B(61,50,8,2,K.gold);spitz(52,22,26,14,K.stahlD);mauer(3,76,54,41,K.rot,K.rotD);B(1,72,58,6,K.k);B(2,73,56,4,K.weiss);for(const x of[7,31]){R(x,92,21,25,K.weiss);for(let i=0;i<3;i++)B(x+1,97+i*6,19,1,K.stahl);for(let i=0;i<3;i++)fen(x+2.4+i*5.6,94,5.4,5.4)}R(11,81,37,8,K.gelb);for(let i=0;i<6;i++)B(14.5+i*5.4,84,3.4,2,K.k);tuer(59,101,11,16,K.holzD)},
  kapelle(){mauer(10,86,60,31,K.weiss,K.hell);dach(6,68,68,20,FN.length,FN.length+1);mauer(28,58,24,59,K.weiss,K.hell);spitz(25,24,30,34,FN.length);E(40,22,3.4,3.4,K.k);E(40,22,2.2,2.2,K.gold);E(40,68,5.6,5.6,K.k);E(40,68,4.4,4.4,K.blau);E(40,68,2,2,K.gelb);E(40,98,7,8,K.k);B(33,98,14,19,K.k);E(40,99,5.8,7,K.holzD);B(34.2,99,11.6,17,K.holzD);B(39.4,93,1.2,23,K.k);for(const x of[15,57]){E(x+4,95,4.6,5,K.k);B(x-.6,95,9.2,12,K.k);E(x+4,95.4,3.4,3.8,nacht?LICHT:K.rosa);B(x+.6,95.4,6.8,5,nacht?LICHT:K.gelb);B(x+.6,100.4,6.8,5.6,nacht?LICHT:K.wasser)}},
  glockenturm(){R(22,107,36,10,K.steinD);mauer(26,50,28,60,K.stein,K.steinD);R(23,64,34,5,K.steinD);B(29,44,22,21,K.k);B(30.5,46,19,18,K.dunkel);const a=(fr?1:-1)*2.4;L(40,46,40+a*.4,50,.8,K.k);T([40+a*.4,48,33.5+a,61,46.5+a,61],K.gold);B(32.5+a,60,15,2.6,K.gelb);E(40+a*1.8,63.6,1.6,1.6,K.k);B(26,44,4,22,K.stein);B(50,44,4,22,K.stein);spitz(21,18,38,27,FN.length);E(40,17,3,3,K.k);E(40,17,2,2,K.gold);E(40,79,7,7,K.k);E(40,79,5.8,5.8,K.weiss);L(40,79,40,75,.5,K.k);L(40,79,43,80,.5,K.k);tuer(33.5,99,13,18)},
  museum(){for(let i=0;i<3;i++)R(3+i*3,113-i*4,74-i*6,5,K.hell);B(12,76,56,30,K.k);B(13,77,54,28,K.stein);R(34,86,12,20,K.holzD);for(const x of[11,23,49,61]){R(x,76,8,30,K.weiss);B(x+5,78,2,26,K.stein);B(x-1,75,10,3,K.k);B(x,75.6,8,1.6,K.weiss);B(x-1,103,10,3,K.k);B(x,103.4,8,1.6,K.weiss)}R(6,68,68,8,K.hell);for(let i=0;i<8;i++)B(12+i*7.4,71,4,2,K.steinD);T([3,69,77,69,40,48],K.k);T([9,67.6,71,67.6,40,50.6],K.weiss);E(40,62,4.6,4.6,K.k);E(40,62,3.4,3.4,K.gold);for(const x of[17,57])B(x+1,83,5,16,x<30?K.rot:K.blau)},
  denkmal(){E(40,107,32,11,K.k);E(40,107,31,10,K.gruen);for(let i=0;i<14;i++){const a=i/14*TAU;E(40+cos(a)*27,107+sin(a)*7.6,1.7,1.5,[K.rot,K.gelb,K.rosa][i%3])}R(24,100,32,10,K.steinD);R(27,80,26,22,K.stein);R(24,77,32,5,K.stein);R(32,88,16,8,K.gold);B(34,90.5,12,1,K.k);B(34,93,9,1,K.k);const f=K.bronze;for(const[c_,r]of[[K.k,1.3],[f,0]]){L(36,76,38,64,2.4+r,c_);L(44,76,42,64,2.4+r,c_);E(40,58,5.6+r,9+r,c_);E(40,45,4+r,4.4+r,c_);L(44,54,54,38,1.7+r,c_);L(36,54,30,66,1.7+r,c_);L(54,40,54,30,.7+r,c_)}T([53,28,53,36,63,32],K.gold);T([34,54,34,74,28,76],K.bronze);E(38.6,44.6,1,1,K.k)},
  springbrunnen(){E(40,103,35,14,K.k);E(40,102,34,13,K.stein);E(40,102,30,10,K.k);E(40,102.5,29,9.4,K.wasser);for(let i=0;i<3;i++)ring(40,103,10+((i*8+fr*1.4)%22),.5,K.wasserH,3+((i*8+fr*1.4)%22)*.27);R(36,80,8,24,K.stein);E(40,81,16,5,K.k);E(40,80,15,4,K.stein);E(40,79.6,12.6,2.6,K.wasser);R(37.6,64,5,16,K.stein);E(40,64,4,3,K.k);E(40,64,3,2,K.stein);
   for(let i=0;i<7;i++){const v=(i-3)/3;for(let j=0;j<5;j++){const p=(j/5+q/5+.02*i)%1,x=40+v*p*24,y=60-Math.sin(p*Math.PI*.86)*(18-Math.abs(v)*6)+p*p*34;E(x,y,1.3,1.5,j%2?K.wasserH:K.wasser)}}},
  park(){B(3,56,74,62,K.gruenD);B(4,57,72,60,K.rasen);for(let i=0;i<30;i++)E(40+sin(i/30*5)*13,118-i*2.1,5,2.6,K.sand);E(18,96,12,8,K.k);E(18,96,11,7,K.wasser);E(15,94,3,1,K.wasserH);E(22,98,2.6,1.3,K.gruenD);E(23,97,.9,.9,K.rosa);E(12,98,1.8,1.3,K.weiss);B(13,96,1.2,1.6,K.weiss);for(const[x,y,r]of[[14,82,8],[68,80,9],[34,72,6],[66,112,7]])baum(x,y,r);bank(51,93);bank(27,107);for(let i=0;i<9;i++)E(46+(i%5)*4,75+(i/5|0)*4,1.5,1.4,[K.rot,K.gelb,K.lila,K.rosa][i%4])},
  teile(){const h=d.t||['halle'],i6=d.id%6,wd=[K.putz,K.ziegel,K.stein,K.weiss,K.holz,K.hell][i6],ws=[K.hell,K.ziegelD,K.steinD,K.hell,K.holzD,K.stein][i6],D=FN.length,z=x=>h.includes(x);if(z('schornstein')){R(60,46,10,34,K.ziegel);B(61,50,8,3,K.weiss);B(58,45,14,3,K.k)}if(z('kuppel')){E(40,72,18,17,K.k);E(40,72,16.6,15.6,D);E(34,66,5,6,K.weiss);B(39,48,2,9,K.k);E(40,48,2.4,2.4,K.gold)}mauer(4,86,72,31,wd,ws);dach(1,68,78,20,D,D+1);if(z('turm')){mauer(8,48,22,69,wd,ws);spitz(5,26,28,23,D);fen(14,56,10,10);fen(14,76,10,9);fahne(18.4,17,11,K.gelb)}for(const x of z('turm')?[33,62]:[9,20,53,64])fen(x,93,9,9);tuer(z('turm')?46:33.5,99,13,18);if(z('vordach')){const x=z('turm')?43:29;markise(x,92,22,6,D);B(x,98,1.3,19,K.k);B(x+20.7,98,1.3,19,K.k)}}};
 (F[d.f]||F.teile)();
 // Ausbaustufen zeigen Fahnen am Grundstueck
 if(d.st>1){B(2.5,88,1.6,29,K.k);T([4,88,4,96,15,92],FN.length)}if(d.st>2){B(76,88,1.6,29,K.k);T([76,88,76,96,65,92],FN.length)}
 // Schnee liegt auf allem, was Himmel ueber sich hat
 if(winter){const fl=BAUFORM[d.f].flach;if(fl){for(let i=0;i<bb*hh;i++)if(g[i]===K.rasen||g[i]===K.rasenD||g[i]===K.gruenD||g[i]===K.hell||g[i]===K.tuerkis)g[i]=rnd2(i%bb>>1,i/bb>>1)<.9?SCHNEE:g[i]}else for(let x=1;x<bb-1;x++)for(let y=0;y<hh;y++)if(g[y*bb+x]!==leer){let k=0;for(let j=y;j<y+7*s&&j<hh&&k<2.4*s+.6;j++)if(g[j*bb+x]!==K.k&&g[j*bb+x]!==LICHT){g[j*bb+x]=SCHNEE;k++}break}}
 rand();
 const D=DACHF[d.id%6],dD=dunkler(D),farbe=v=>v===LICHT?(P.f?'#ffdc62':P[0]):v===SCHNEE?fb(P,0,'#f4f9ff'):v===FN.length?fb(P,2,D):v===FN.length+1?fb(P,3,dD):fb(P,...FF[FN[v]]);
 c=mk(bb,hh);const o=c.getContext('2d');for(let y=0;y<hh;y++)for(let x=0;x<bb;){const v=g[y*bb+x];let e=x+1;while(e<bb&&g[y*bb+e]===v)e++;if(v!==leer){o.fillStyle=farbe(v);o.fillRect(x,y,e-x,1)}x=e}
 if(bp<9){let oben=0;while(oben<bb*hh&&g[oben]===leer)oben++;oben=oben/bb|0;const flach=BAUFORM[d.f].flach,U=hh-2,ab=U-Math.max(5,Math.round((U-oben)*(d.p||0))),G=(x,y,w,h,c)=>{o.fillStyle=c;o.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.max(1,Math.round(h)))};o.clearRect(0,0,bb,ab);const t0=flach?U-22*s:U-Math.min(60,(U-oben)/s)*s;for(const x of[1,bb/2,bb-3])G(x,t0,2,U-t0,fb(P,3,'#6b4529'));for(let y=t0+6*s;y<U;y+=14*s)G(0,y,bb,2,fb(P,2,'#a8743f'));G(4,U-4,10*s,4,fb(P,1,'#c9995f'))}
 formLager.set(key,c);return c}
// Wo es raucht, in Einheiten der 80 mal 120
const FORMRAUCH={fabrik:[[58,28],[70,38]],kraftwerk:[[25,44]],brauerei:[[62,50]],bahnhof:[]};
const formRauch=f=>f.f==='teile'?f.t.includes('schornstein')?[[65,43]]:[]:FORMRAUCH[f.f]||[];
/* ---------- Strassenmoebel ---------- */
const moebelLager=new Map();
function moebelBild(m,P,pk){const k=m+pk+(bunt?1:0);let c=moebelLager.get(k);if(c)return c;c=mk(16,30);const g=c.getContext('2d'),f=(x,y,w,h,i,q)=>{g.fillStyle=fb(P,i,q);g.fillRect(x,y,w,h)},w=pk%4===3;
 if(m==='lampe'){f(7,8,3,20,3,'#2a2c44');f(8,9,1,18,2,'#5d6880');f(5,27,7,2,3,'#2a2c44');f(4,1,9,8,3,'#2a2c44');f(5,2,7,6,0,'#ffe9a0');if(pk>3){g.fillStyle=P.f?'#fff0a8':P[0];g.fillRect(5,2,7,6)}f(8,2,1,6,3,'#2a2c44');f(6,0,5,1,w?0:3,w?'#f4f9ff':'#2a2c44')}
 if(m==='bank'){f(1,17,14,4,3,'#2a2c44');f(2,18,12,2,w?0:1,w?'#f4f9ff':'#c08a54');f(0,22,16,4,3,'#2a2c44');f(1,23,14,2,1,'#c08a54');f(2,26,2,3,3,'#2a2c44');f(12,26,2,3,3,'#2a2c44')}
 if(m==='weiser'){f(7,8,3,21,3,'#2a2c44');f(8,9,1,19,2,'#8a5a34');f(2,9,13,6,3,'#2a2c44');f(3,10,11,4,1,'#d3a46a');f(15,11,1,2,3,'#2a2c44');f(5,11,6,1,3,'#6b4529');f(1,16,12,6,3,'#2a2c44');f(2,17,10,4,0,'#e6c08c');f(0,18,1,2,3,'#2a2c44');f(4,18,6,1,3,'#6b4529');if(w)f(3,9,11,1,0,'#f4f9ff')}
 moebelLager.set(k,c);return c}
let scheinBild_=null;
function scheinBild(){if(scheinBild_)return scheinBild_;const c=mk(96,72),g=c.getContext('2d');for(const[r,a]of[[46,.1],[33,.14],[19,.2]]){g.fillStyle=`rgba(255,214,110,${a})`;const v=r*.75|0;for(let y=-v;y<v;y++){const b=Math.sqrt(1-(y/v)**2)*r|0;g.fillRect(48-b,36+y,2*b,1)}}return scheinBild_=c}
/* ============ BILDER DER FAHRZEUGE: alle blicken nach links, fuer rechts gespiegelt ============ */
const fzLager=new Map(),AUTOF=['rot','blau','gelb','gruen','weiss','orange','tuerkis','lila'];
const FZG={karren:[27,19],pferd:[44,24],kutsche:[42,25],ruderboot:[28,14],segel:[50,54],dampfer:[78,48],lok:[42,28],wagen:[32,21],gueter:[32,21],lkw:[44,25],bus:[44,25],auto:[25,16],flug:[60,32],schweber:[36,18],auto_v:[14,18],bus_v:[17,27],kutsche_v:[16,29]};
function fzBild(a,P,pk,fr=0,nr=0){const nacht=pk>3,key=[a,pk,bunt?1:0,fr,nr].join();let c=fzLager.get(key);if(c)return c;if(fzLager.size>400)fzLager.clear();const[bb,hh]=FZG[a],K=K_,m=formMaler(bb,hh,1,0,0,255,K.k),{E,L,B,T,rand,g}=m,
  R=(x,y,w,h,q)=>{B(x,y,w,h,K.k);B(x+1,y+1,w-2,h-2,q)},Li=nacht?LICHT:K.glas,rad=(x,y,r,s)=>{E(x,y,r,r,K.k);E(x,y,r-1.2,r-1.2,s?K.stahl:K.holz);if(r>3){if(fr){B(x-r+1,y-.5,2*r-2,1,K.k);B(x-.5,y-r+1,1,2*r-2,K.k)}else{L(x-r*.6,y-r*.6,x+r*.6,y+r*.6,.4,K.k);L(x+r*.6,y-r*.6,x-r*.6,y+r*.6,.4,K.k)}}},
  pferd=(x,y,f)=>{for(const[i,d]of[[3,fr?-1:1],[6,fr?1:-1],[12,fr?-1:1],[15,fr?1:-1]])L(x+i,y+9,x+i+d,y+15,.9,f);E(x+9,y+7,7,3.6,f);L(x+4,y+6,x+2,y+1,1.9,f);E(x,y+1.4,2.6,1.6,f);B(x+2,y-2,1.6,2.4,f);L(x+5,y,x+7,y+4,.9,K.holzD);L(x+16,y+6,x+18,y+11,.8,K.holzD);B(x+1,y+.6,1,1,K.k)},
  fa=K[AUTOF[nr%AUTOF.length]];
 const F={
  karren(){L(1,9,9,7,.8,K.holzD);R(8,5,17,6,K.holz);B(9,8,15,1,K.holzD);for(const[x,q]of[[11.5,K.sand],[16.5,nr%2?K.gruen:K.orange],[21.5,K.hell]]){E(x,4.4,2.9,2.8,K.k);E(x,4.4,2,1.9,q)}B(9,6,15,2,K.holz);rad(17,13,4.4)},
  pferd(){pferd(3,6,nr%2?K.holz:K.holzD);L(16,12,23,14,.7,K.k);R(21,9,22,8,K.holz);B(22,12,20,1,K.holzD);const w=[[K.sand,K.sand,K.hell],[K.holz,K.holzD,K.holz],[K.gruen,K.orange,K.rot]][nr%3];for(let i=0;i<3;i++){E(25+i*6.5,8,3.4,3,K.k);E(25+i*6.5,8,2.5,2.2,w[i])}rad(27,18.5,4.4);rad(38,18.5,4.4)},
  kutsche(){pferd(3,7,K.holzD);L(16,13,23,15,.7,K.k);R(22,4,18,14,nr%2?K.blauD:K.rotD);B(21,2,20,3,K.k);B(22,2.6,18,1.4,K.gold);R(25,7,5,6,Li);R(32,7,5,6,Li);B(30.7,8,1,9,K.gold);R(18,9,5,5,K.holz);rad(26,19.5,4.2);rad(37,19.5,4.6)},
  ruderboot(){T([1,6,27,6,22,13],K.k);T([1,6,22,13,6,13],K.k);T([3,7,25,7,21,12],K.holz);T([3,7,21,12,7,12],K.holz);B(4,8.4,20,1,K.holzD);L(12,6,fr?6:17,12,.6,K.holzD);R(17,2,6,5,K.sand)},
  segel(){T([3,40,47,40,39,52],K.k);T([3,40,39,52,10,52],K.k);T([5,41,45,41,38,51],K.holz);T([5,41,38,51,11,51],K.holz);B(8,44,34,1.4,K.weiss);B(25,3,2,38,K.holzD);T([28,4,28,34,46+fr,34],K.k);T([29,7,29,33,43+fr,33],K.weiss);T([24,8,24,34,7,34],K.k);T([23,12,23,33,10,33],nr%2?K.rot:K.blau);B(27,1,6,3,K.rot)},
  dampfer(){T([2,30,76,30,68,46],K.k);T([2,30,68,46,12,46],K.k);T([5,31,74,31,67,45],K.dunkel);T([5,31,67,45,13,45],K.dunkel);B(12,40,57,3,K.rot);R(18,21,44,10,K.weiss);for(let i=0;i<7;i++)R(21+i*5.7,24,4,4,Li);R(22,14,13,8,K.weiss);B(23,16,11,3,Li);for(const x of[40,51]){R(x,4,8,18,K.rot);B(x+1,5,6,3,K.k);B(x+1,10,6,2,K.weiss)}B(8,18,1.2,12,K.k);B(9,18,6,4,K.blau)},
  lok(){R(3,9,22,11,K.gruenD);E(5,14.5,3,5,K.k);E(5,14.5,2,4,K.stahlD);B(9,10,2,9,K.gold);B(17,10,2,9,K.gold);R(6,1,6,9,K.dunkel);B(5,0,8,2.4,K.k);E(18,8,3,3,K.gold);R(24,3,16,17,K.gruenD);B(23,2,18,3,K.k);R(28,7,8,7,Li);B(2,20,38,3,K.rotD);T([0,26,6,19,6,26],K.stahlD);for(const x of[10,19,28])rad(x,22.5,4.2,1);rad(36,23.5,3,1);L(fr?9:12,22.5,fr?27:30,22.5,.8,K.stahl);E(3,10,1.8,1.8,LICHT)},
  wagen(){R(1,3,30,13,nr%2?K.rotD:K.blauD);B(0,1.5,32,3,K.k);B(1,2,30,1.4,K.stein);for(let i=0;i<4;i++)R(4+i*6.6,6,5,5,Li);B(2,12.4,28,1.2,K.gold);rad(8,17.5,2.8,1);rad(24,17.5,2.8,1)},
  gueter(){R(1,7,30,9,nr%2?K.holz:K.stahlD);for(let i=0;i<5;i++)E(5+i*5.6,7,3.4,3,K.k);for(let i=0;i<5;i++)E(5+i*5.6,7,2.5,2.2,nr%2?K.holzD:K.sand);for(let i=0;i<4;i++)B(7+i*6,8,1,7,K.k);rad(8,17.5,2.8,1);rad(24,17.5,2.8,1)},
  lkw(){R(14,2,29,16,[K.weiss,K.gelb,K.tuerkis][nr%3]);B(15,8,27,3,[K.rot,K.blau,K.orange][nr%3]);R(2,6,13,13,fa);R(4,8,7,5,Li);B(2,18,41,2,K.k);E(3,16,1.3,1.3,LICHT);for(const x of[8,31,38]){E(x,20,3.8,3.8,K.k);E(x,20,1.8,1.8,K.stahl)}},
  bus(){R(1,3,42,17,nr%2?K.gelb:K.rot);B(2,4,40,2,K.weiss);R(2,7,6,7,Li);for(let i=0;i<4;i++)R(9+i*6.4,7,6,6,Li);R(35,7,6,12,Li);B(2,15,32,1.4,K.k);E(3,17,1.3,1.3,LICHT);for(const x of[11,33]){E(x,20.5,3.8,3.8,K.k);E(x,20.5,1.8,1.8,K.stahl)}},
  auto(){E(13,6,8,5,K.k);E(13,6,6.8,4,fa);R(1,6,23,7,fa);B(7,3.6,5,4,Li);B(14,3.6,5,4,Li);E(2.4,9,1.2,1.2,LICHT);for(const x of[6,19]){E(x,12.6,3,3,K.k);E(x,12.6,1.3,1.3,K.stahl)}},
  flug(){L(8,18,52,15,5.4,K.k);T([44,14,58,17,57,1],K.k);T([47,14,56,15,55.6,4],K.rot);L(8,18,52,15,4.3,K.weiss);L(14,20,52,16.6,1,K.rot);T([22,18,38,18,48,29],K.k);T([24.5,18.6,36,18.6,45,27],K.stahl);T([24,13,34,13,40,5],K.k);T([26,13,33,13,38,7],K.stahlD);for(let i=0;i<4;i++)B(17+i*6,15.4-i*.4,2.4,2.4,Li);T([5,16,12,13,12,17],Li);B(2.4,fr?11:14,1.4,fr?14:8,K.k);L(16,22,15,27,.7,K.k);L(33,21,34,27,.7,K.k);E(15,28,2.2,2.2,K.k);E(34,28,2.2,2.2,K.k)},
  schweber(){E(18,11,17,4.6,K.k);E(18,10.6,15.8,3.6,fa);E(18,7,9.4,6,K.k);E(18,7,8.2,5,Li);B(4,10.6,28,1,K.weiss);for(const x of[9,18,27])E(x,15,3,fr?1.6:1.1,nacht||fr?LICHT:K.wasserH)},
  auto_v(){R(1,3,12,13,fa);R(3,5,8,4,Li);if(fr!==1)R(3,11,8,3,Li);B(0,5,2,4,K.k);B(12,5,2,4,K.k);B(0,12,2,4,K.k);B(12,12,2,4,K.k);if(fr===1){E(3.4,15,1.1,1.1,LICHT);E(10.6,15,1.1,1.1,LICHT)}},
  bus_v(){R(1,2,15,23,nr%2?K.gelb:K.rot);B(3,4,11,10,K.weiss);R(3,fr===1?16:15,11,6,fr===1?Li:K.stahl);B(0,6,2,4,K.k);B(15,6,2,4,K.k);B(0,18,2,5,K.k);B(15,18,2,5,K.k);if(fr===1){E(3.6,23,1.1,1.1,LICHT);E(13.4,23,1.1,1.1,LICHT)}},
  kutsche_v(){if(fr===1){R(2,1,12,12,nr%2?K.blauD:K.rotD);R(4,4,8,5,Li)}else R(2,15,12,12,nr%2?K.blauD:K.rotD);const y=fr===1?19:9;E(8,y,3.6,6,K.k);E(8,y,2.6,5,K.holzD);E(8,fr===1?y+5:y-5,1.8,2,K.holzD);B(0,fr===1?6:19,2.4,7,K.k);B(13.6,fr===1?6:19,2.4,7,K.k)}};
 F[a]();rand();c=mk(bb,hh);const o=c.getContext('2d');for(let y=0;y<hh;y++)for(let x=0;x<bb;x++){const v=g[y*bb+x];if(v===255)continue;o.fillStyle=v===LICHT?(P.f?'#ffdc62':P[0]):fb(P,...FF[FN[v]]);o.fillRect(x,y,1,1)}
 fzLager.set(key,c);return c}

/* ---------- Wo faehrt was? Orte folgen allein aus der Verkehrsuhr, nichts davon steht im Spielstand ---------- */
const FZTEMPO={karren:.8,pferd:1.3,lkw:2.4,bus:2,kutsche:1.5,ruderboot:.7,segel:.8,dampfer:1.1,bahn:3,flug:4,schweber:3.2};
const RINGE=[[58,68,100,88],[82,68,124,110],[36,78,82,97],[100,68,140,88]].map(([x,y,a,b])=>({x,y,b:a-x,h:b-y,l:2*(a-x+b-y)}));
const STEIGX=[86,99];
const pendel=(s,L_,r)=>{const u=((s%(2*(L_+r)))+2*(L_+r))%(2*(L_+r));return u<L_?{p:u,d:1}:u<L_+r?{p:L_,d:1,st:1}:u<2*L_+r?{p:2*L_+r-u,d:-1}:{p:0,d:-1,st:1}};
// Liefert Bilder mit Fussmitte x und Fusslinie y in Feldern. d Blick: -1 links, 1 rechts, 'h' hinauf, 'r' herunter
function verkehrListe(w,u){const l=[],nr={};for(const f of w.vk.f){const a=f.a,F=FZ[a],i=nr[a]=(nr[a]??-1)+1;if(!f.an)continue;const s=u*FZTEMPO[a]+i*61+FZA.indexOf(a)*37,n=f.id%24;
  if(F.w==='str'){const q=pendel(s,75,16),west=i%2===0,x=west?83-q.p:98+q.p,li=west===(q.d>0);l.push({a,x,y:li?79:80,d:li?-1:1,st:q.st,nr:n})}
  else if(F.w==='ring'){const R_=RINGE[i%RINGE.length];let k=((s%R_.l)+R_.l)%R_.l,x,y,d;if(k<R_.b){x=R_.x+k;y=R_.y+1;d=1}else if((k-=R_.b)<R_.h){x=R_.x+R_.b+.5;y=R_.y+1+k;d='r'}else if((k-=R_.h)<R_.b){x=R_.x+R_.b-k;y=R_.y+R_.h+2;d=-1}else{k-=R_.b;x=R_.x+1.5;y=R_.y+R_.h+1-k;d='h'}l.push({a,x:x+(d===1||d===-1?.5:0),y,d,nr:n})}
  else if(F.w==='fluss'){const q=pendel(s,58,14);l.push({a,x:62+q.p+i*3,y:102.6+i%2*.9,d:q.d,st:q.st,nr:n,wasser:1})}
  else if(F.w==='meer'){const q=pendel(s+i*90,172,30),x=-8+q.p;l.push({a,x:Math.min(x,162-i*6),y:155.4+(i%2)*2.6+(a==='segel'?1:0),d:q.d,st:q.st||x>162-i*6,nr:n,wasser:1})}
  else if(F.w==='gleis'){const T_=260+40,z=((s*1+i*150)%(T_*2)+T_*2)%(T_*2),hin=z<T_,k=z%T_,p=k<110?k:k<150?110:k-40,x=hin?-10+p:194-p;l.push({a,x,y:43,d:hin?1:-1,st:k>=110&&k<150,nr:n,zug:3+(w.npc.length>500)+(w.npc.length>900)})}
  else if(F.w==='schweb'){const q=pendel(s,76,20),west=i%2===0,x=west?84-q.p:98+q.p;l.push({a,x,y:77.6+i%3*1.1,d:(west===(q.d>0))?-1:1,nr:n,hoch:10})}
  else if(F.w==='luft'){const Z=((s+i*330)%660+660)%660;let x,h=0,d=1,st=0;if(Z<170){x=-22+Z;h=Math.max(0,Math.min(74,(146-x)*1.1))}else if(Z<186)x=148+(Z-170);else if(Z<330){x=164;st=1;d=Z<270?1:-1}else if(Z<346){x=164-(Z-330);d=-1}else if(Z<520){x=148-(Z-346);d=-1;h=Math.max(0,Math.min(74,(146-x)*.95))}else continue;l.push({a,x,y:116,d,h,st,nr:n,luft:1})}}
 return l}
/* ============ GRAFIK ============ */
const SP={
d:["................",".....333333.....","....3HHHHHH3....","...3HHHHHHHH3...","...3HHHHHHHH3...","...3HFFFFFFH3...","...3F3FFFF3F3...","...3F3FFFF3F3...","....3FFFFFF3....","...33SSSSSS33...","..3FSSSSSSSSF3..","..3FSSSSSSSSF3..","..33SSSSSSSS33..","....33333333....","....31133113....","....333..333...."],
u:["................",".....333333.....","....3HHHHHH3....","...3HHHHHHHH3...","...3HHHHHHHH3...","...3HHHHHHHH3...","...3HHHHHHHH3...","...3HHHHHHHH3...","....3HHHHHH3....","...33SSSSSS33...","..3FSSSSSSSSF3..","..3FSSSSSSSSF3..","..33SSSSSSSS33..","....33333333....","....31133113....","....333..333...."],
l:["................","....333333......","...3HHHHHH33....","...3HHHHHHHH3...","..3HHHHHHHHH3...","...3FFHHHHHH3...","...3F3FHHHHH3...","...3F3FHHHH3....","....3FFFFHH3....","....33SSSS3.....","....3SSFFSS3....","....3SSFFSS3....","....3SSS3SS3....",".....333333.....",".....311113.....",".....33333......"]};
const ICON={herz:["1.1.1","11111",".111.","..1.."].map(x=>x),rede:[".....","1.1.1","....."],idee:[".111.","11111",".111.",".111.","..1.."],wut:["1...1",".1.1.","..1..",".1.1.","1...1"],note:["..11.","..1.1","..1..","111..","111.."],gebet:["..1..","11111","..1..","..1..","..1.."],krank:[".111.","1.1.1","11111",".111.",".1.1."],tod:["..1..",".111.","..1..","..1..","....."],stern:["..1..",".111.","11111",".111.",".1.1."]};
ICON.herz=[".1.1.","11111","11111",".111.","..1.."];
ICON.muenze=[".111.","1.1.1","1.1.1","1.1.1",".111."];
const SCHILD={schule:["1111111","1..1..1","1..1..1","1..1..1","1111111"],heiler:["..111..","..111..","1111111","..111..","..111.."],rathaus:["1.1.1.1","1111111",".11111.",".11111.","1111111"],schmiede:["111111.",".111111","..111..","..111..",".11111."],wirtshaus:["11111..","1.1.111","1.1.1.1","1.1.111","11111.."],saege:["1111111","1111111","1.1.1.1",".......","......."],hof:["1..1..1",".1.1.1.","..111..","...1...","...1..."],baeckerei:[".11111.","1.1.1.1","1111111","1111111",".11111."]};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cache=new Map();
function figur(n,w,pal,pk,schritt,dir=n.dir){const a=alter(w,n),gr=a<6?0:a<15?1:2,alt=a>=60;
 const key=[pk,dir,schritt,gr,alt|0,n.look.hair,n.look.skin,n.look.shirt,n.look.hc,n.look.sc,n.look.kc,n.sex,n.job,n.krank?1:0].join();let c=cache.get(key);if(c)return c;
 if(cache.size>1500)cache.clear();
 let r=[...SP[dir===1?'u':dir>1?'l':'d']];
 if(n.sex==='f'&&dir<2){r[8]="...3HFFFFFFH3...";if(dir===1)r[8]="...3HHHHHHHH3...";r[9]="...3HSSSSSSH3..."}else if(n.sex==='f'){r[8]="....3FFFHHH3....";r[9]="....33SSHHH3...."}
 if(schritt){if(dir>1){r[14]="....3113.3113...";r[15]="....333...333..."}else if(schritt===1){r[14]="....31133333....";r[15]="....3333........"}else{r[14]="....33333113....";r[15]="........3333...."}}
 if(gr<2){const kopf=r.slice(1,9),k=[...kopf,r[9],r[11],r[13],r[14],r[15]];if(!gr)k.splice(9,1);while(k.length<16)k.unshift("................");r=k}
 else if(!alt||n.job){const o=(y,s)=>{r[y]=[...r[y]].map((ch,i)=>s[i]&&s[i]!==' '?s[i]:ch).join('')};
  if(n.job==='bauer'){o(2,'    31111113    ');o(3,'  333111111333  ');o(4,'  311111111113  ')}
  if(n.job==='baecker'){o(0,'    33333333    ');o(1,'   3000000003   ');o(2,'   3000000003   ');o(3,'    33333333    ')}
  if(n.job==='meister'){o(0,'    33333333    ');o(1,'    32222223    ');o(2,'    31111113    ');o(3,'  333333333333  ')}
  if(n.job&&n.job[0]==='x'){o(0,'         332    ');o(1,'    3333333     ');o(2,'   311111113    ');o(3,'  333333333333  ')}
  if(n.job==='heiler'){o(1,'    33333333    ');o(2,'   3000330003   ');o(3,'   3000000003   ')}
  if(n.job==='holz'){o(2,'    32323233    ');o(3,'   3333333333   ')}
  if((n.job==='schmied'||n.job==='wirt')&&dir!==1){o(10,'     000000     ');o(11,'     000000     ');o(12,'     000000     ')}
  if(n.job==='tueftler'&&dir===0){o(6,'   33333333333  '.slice(0,16));o(7,'   3 303303 3   ')}
  if(n.job==='lehrer'){o(1,'   3333333333   ');o(2,'   3222222223   ')}}
 c=mk(16,16);const g=c.getContext('2d'),m={H:alt?0:n.look.hair,S:n.look.shirt,F:n.krank?1:n.look.skin},B=pal.f&&{H:pal.f(alt?'#dfe1ea':HAARF[n.look.hc]),S:pal.f(KLEIDF[n.look.kc]),F:pal.f(n.krank?'#c3d79a':HAUTF[n.look.sc])},hut=pal.f&&(n.job&&n.job[0]==='x'?HUT.x:HUT[n.job]);
 r.forEach((z,y)=>[...z].forEach((ch,x)=>{if(ch==='.')return;g.fillStyle=B?B[ch]||(ch==='3'?pal[3]:y>12?pal.f(gr<2?'#7a5a48':'#5b4a5e'):hut?pal.f(hut[+ch]):pal[+ch]):pal[ch in m?m[ch]:+ch];g.fillRect(dir===3?15-x:x,y,1,1)}));
 cache.set(key,c);return c}

const rnd2=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5;return v-Math.floor(v)};
/* ---------- Boden: je Jahreszeit einmal gemalt, Gebaeude liegen als eigene Bilder darueber ---------- */
const bodenLager=new Map();
function waldRest(w,x,y){return x<1||y<1||x>=W-1||y>=H-1||hs(x+5,y+2)<.25+w.wald*.95}
// Der Boden liegt in Kacheln zu 16 mal 16 Feldern. Gemalt wird nur, was zu sehen ist.
const KA=16,bodenVer=w=>Object.keys(w.offen).length+'|'+Math.round(w.wald*6)+'|'+w.tech.map(t=>t.lebt?1:0).join('')+w.seed+'|'+[Math.round(w.vk.gl*30),w.vk.asph,Math.round(w.vk.ff*10)];
function boden_(w,nacht,kx,ky,ver,darf,s){const key=s+(nacht?'n':'t')+kx+','+ky,da=bodenLager.get(key);if(da){bodenLager.delete(key);bodenLager.set(key,da);if(da.ver===ver||darf.n<=0)return da.c}else if(darf.n<=0)return null;
 darf.n--;const c=da?da.c:mk(KA*16,KA*16),g=c.getContext('2d'),P=palette(s,nacht);if(!da&&bodenLager.size>140)bodenLager.delete(bodenLager.keys().next().value);bodenLager.set(key,{ver,c});
 const xa=Math.max(0,kx*KA-1),xe=Math.min(W,kx*KA+KA+1),ya=Math.max(0,ky*KA-1),ye=Math.min(H,ky*KA+KA+2),drin=(x,y,a,b)=>x<xe&&x+a>xa&&y<ye&&y+b>ya;g.setTransform(1,0,0,1,-kx*KA*16,-ky*KA*16);
 const f=(x,y,w,h,k)=>{g.fillStyle=fuell(P,k);g.fillRect(x,y,w,h)},c_=(k,h)=>fb(P,k,h);
 const gras=c_(0,['#93d36e','#83c85f','#c9bd62','#f1f6fa']),halm=c_(1,['#63b24f','#57a245','#a48c40','#cbdae6']),bluete=[c_(1,['#fbe85c','#f58ab2','#d8752e','#d6e3ec']),c_(1,['#ffffff','#fbe85c','#c25a2c','#d6e3ec'])],weg=c_(1,['#dfc18c','#e2c48c','#d3ae78','#dcd8d2']),wegH=c_(0,['#efdcb0','#f0dcae','#e3c493','#f7f7f6']),wegR=c_(2,['#ae8d5c','#b08e5a','#96703f','#aeabae']),
  platz=c_(0,['#e2dccd','#e6dfcd','#dccfb8','#eef0f3']),fuge=c_(1,['#bdb4a3','#c0b59f','#b09d84','#c3c8d2']),holz=c_(2,'#8d6038'),holzH=c_(0,'#c4935a'),holzD=c_(3,'#5b3c28'),was=c_(s===3?0:1,['#4fa6e8','#3f9ce6','#4a92cc','#cbe6f4']),welle=c_(s===3?1:0,['#a8dbfa','#a0d8fa','#94c6ea','#ffffff']),ufer=c_(2,['#2f72b4','#2b6db0','#2f6494','#8fb8d2']),
  erde=c_(s===3?0:1,['#b27a46','#b07c42','#a9713c','#eef0f4']),furche=c_(2,['#855532','#85582f','#7a4c2b','#c6ccd6']),spross=c_(3,'#3f9a3c'),halmK=c_(3,'#7da536'),halmK2=c_(2,'#b9b53a'),aehre=c_(0,'#ffd23f'),aehreS=c_(3,'#b8842a'),fels=c_(2,'#8b91a0'),felsH=c_(1,s===3?'#eef3f8':'#bcc2ce'),erzF=c_(0,'#f08a3c'),erzB=c_(2,'#80695e'),erzBH=c_(1,s===3?'#eef3f8':'#a88d7e'),
  stamm=c_(2,'#8d5c36'),laub=[['#43984a','#358541','#dc7a2c','#8198a8'],['#4da550','#3d8f42','#e8a336','#8fa4b2'],['#3b8d52','#2f7c45','#c4502f','#768d9f']].map(h=>c_(2,h)),laubH=[['#7dcb62','#63b455','#f5ae45','#f4f8fb'],['#8ad46a','#6cbd58','#fccf5c','#f4f8fb'],['#6cc06c','#54a75c','#e47a45','#f4f8fb']].map(h=>c_(s===3?0:1,h)),tanne=c_(2,['#2f8259','#2a7650','#2f7a50','#3f7a66']),beere=c_(2,['#4aa050','#3f9248','#a8783a','#9fb0bc']),frucht=c_(s===2?1:0,'#d8434a'),stein=c_(0,'#d5d8e0'),gruen=c_(1,'#8cc46c'),dach=c_(2,'#c9523c'),sand=c_(0,['#f0dfa4','#f4e2a2','#e6d2a0','#f3f2ee']),sandD=c_(1,['#d8c07c','#dcc47c','#c8b080','#d8d8d6']),teer=c_(2,['#7d828f','#7d828f','#7a7e8a','#9ba2b0']),teerH=c_(1,'#959aa6'),bord=c_(1,['#b9bdc8','#b9bdc8','#b4b6bf','#e4eaf2']),strich_=c_(0,'#f2ead0');
 f(kx*KA*16,ky*KA*16,KA*16,KA*16,gras);
 const an=(x,y,z)=>x<0||y<0||x>=W||y>=H||z.includes(boden[I(x,y)]);
 for(let y=ya;y<ye;y++)for(let x=xa;x<xe;x++){const X=x*16,Y=y*16,b=boden[I(x,y)],r=rnd2(x,y);
  const as=b==='w'&&w.vk.asph>0&&Math.abs(x-92)+Math.abs(y-79)<w.vk.asph;if(b==='w'||b==='p'||b==='B'||b==='S'){const br=b==='w'&&(y>=FLUSS[1]&&y<FLUSS[1]+FLUSS[3]||(!an(x-1,y,'wgbo')||!an(x-2,y,'wgbo'))&&(!an(x+1,y,'wgbo')||!an(x+2,y,'wgbo'))&&(an(x-1,y,'~')||an(x-2,y,'~'))&&(an(x+1,y,'~')||an(x+2,y,'~')));f(X,Y,16,16,as?teer:b==='w'?weg:platz);
   if(br){f(X,Y,16,16,holzH);for(let i=0;i<16;i+=4)f(X,Y+i+3,16,1,holz);if(!an(x-1,y,'w'))f(X,Y,2,16,holzD);if(!an(x+1,y,'w'))f(X+14,Y,2,16,holzD)}
   else if(as){if(r<.3)f(X+3+r*30|0,Y+5+r*20|0,2,1,teerH);if(ZW.includes(y)&&an(x-1,y,'w')&&an(x+1,y,'w')&&!an(x,y-1,'w')&&!an(x,y+2,'w'))f(X+3,Y+15,9,1,strich_);if(SW.includes(x)&&an(x,y-1,'w')&&an(x,y+1,'w')&&!an(x-1,y,'w')&&!an(x+2,y,'w'))f(X+15,Y+3,1,9,strich_);if(!an(x,y-1,'wpBS'))f(X,Y,16,2,bord);if(!an(x,y+1,'wpBS'))f(X,Y+14,16,2,bord);if(!an(x-1,y,'wpBS'))f(X,Y,2,16,bord);if(!an(x+1,y,'wpBS'))f(X+14,Y,2,16,bord)}
   else if(b==='w'){if(r<.5)f(X+3+r*14|0,Y+4+r*9|0,2,1,wegH);if(r>.6)f(X+4,Y+11,1,1,wegR);if(!an(x,y-1,'wpBS'))f(X,Y,16,1,wegR);if(!an(x,y+1,'wpBS'))f(X,Y+15,16,1,wegR);if(!an(x-1,y,'wpBS'))f(X,Y,1,16,wegR);if(!an(x+1,y,'wpBS'))f(X+15,Y,1,16,wegR)}
   else{f(X,Y+15,16,1,fuge);f(X,Y+7,16,1,fuge);f(X+(y%2?3:11),Y,1,7,fuge);f(X+(y%2?11:3),Y+8,1,7,fuge)}}
  else if(b==='~'){f(X,Y,16,16,was);f(X+2+r*6|0,Y+4,5,1,welle);f(X+7,Y+10,5,1,welle);if(!an(x,y-1,'~w'))f(X,Y,16,2,ufer);if(!an(x,y+1,'~w'))f(X,Y+14,16,2,ufer);if(!an(x-1,y,'~w'))f(X,Y,2,16,ufer);if(!an(x+1,y,'~w'))f(X+14,Y,2,16,ufer)}
  else if(b==='s'){f(X,Y,16,16,sand);f(X+2+r*10|0,Y+3+r*7|0,2,1,sandD);if(r>.5)f(X+9,Y+11,2,1,sandD);if(r>.93){f(X+6,Y+6,3,2,holz);f(X+7,Y+5,1,1,sandD)}}
  else if(b==='f'||b==='k'){f(X,Y,16,16,erde);const d=b==='f'&&w.tech[TI.pflug].lebt;for(let i=0;i<16;i+=4){f(X,Y+i+3,16,1,furche);if(s===3)continue;for(let j=1;j<16;j+=d?3:4){if(s===0)f(X+j,Y+i+1,1,2,spross);else if(s===1){f(X+j,Y+i,1,3,halmK);f(X+j+1,Y+i+1,1,1,halmK2)}else{f(X+j,Y+i,2,2,aehre);f(X+j,Y+i+2,1,1,aehreS)}}}}
  else if(b==='M'||b==='E'){f(X+1,Y+5,14,10,3);f(X+3,Y+2,9,12,3);const F1=b==='E'?erzB:fels,F2=b==='E'?erzBH:felsH;f(X+2,Y+6,12,8,F1);f(X+4,Y+3,7,10,F1);f(X+4,Y+4,4,4,F2);f(X+3,Y+8,3,2,F2);if(b==='E'){f(X+9,Y+6,2,2,erzF);f(X+7,Y+10,2,2,erzF);f(X+11,Y+10,1,1,erzF)}else f(X+9,Y+11,4,1,F2)}
  else{if(s===3){if(r<.3)f(X+3+r*20|0,Y+6,2,1,halm)}else{if(r<.4){const a=X+2+(r*22|0),q=Y+3+(r*17|0);f(a,q,1,2,halm);f(a+2,q+1,1,2,halm);f(a+4,q,1,2,halm)}if(r>.78){f(X+10,Y+11,1,2,halm);if(bunt)f(X+10,Y+10,1,1,bluete[1]);f(X+12,Y+12,1,1,bluete[0]);if(bunt){f(X+11,Y+13,3,1,bluete[0]);f(X+12,Y+14,1,1,bluete[0])}}}
   if(b==='m'){if(s!==3){f(X+4,Y+8,1,2,c_(2,'#4f9a48'));f(X+11,Y+4,1,2,c_(2,'#4f9a48'))}if(!an(x,y-1,'m')){f(X,Y+2,16,1,holzD);f(X,Y+5,16,1,holzD);f(X+7,Y,2,7,holzD)}if(!an(x-1,y,'m')){f(X+1,Y,1,16,holzD);f(X,Y+6,3,2,holzD)}if(!an(x+1,y,'m')){f(X+14,Y,1,16,holzD);f(X+13,Y+6,3,2,holzD)}}
   if(b==='o'){if(s===3)f(X+5,Y+6,5,3,halm);else for(const[a,d]of[[3,4],[10,8],[5,11]]){f(X+a-1,Y+d,3,1,beere);f(X+a,Y+d-1,1,3,beere);f(X+a,Y+d,1,1,frucht)}}}}
 for(const p of PLATZ)if(drin(p.x,p.y,p.w,p.h)){for(const[a,b]of[[2,4],[p.w*16-4,4],[2,p.h*16-5],[p.w*16-4,p.h*16-5]]){f(p.x*16+a,p.y*16+b,2,5,holzD);f(p.x*16+a,p.y*16+b,2,1,holzH)}}
 for(let y=ya;y<ye;y++)for(let x=xa;x<xe;x++)if(boden[I(x,y)]==='b'){const X=x*16,Y=y*16-6,k=(x*7+y*3)%3===0;
  if(!waldRest(w,x,y)){f(X+4,Y+15,8,6,3);f(X+5,Y+16,6,4,holzH);f(X+7,Y+17,2,2,stamm);continue}
  f(X+6,Y+17,4,5,3);f(X+7,Y+17,2,4,stamm);const L=laub[(x*5+y*11)%3],LH=laubH[(x*5+y*11)%3];
  if(k){for(let i=0;i<9;i++){const h=1+i*.85|0;f(X+8-h-1,Y+i*2,h*2+2,2,3);f(X+8-h,Y+i*2,h*2,2,s===3&&i%3===0?0:tanne)}f(X+5,Y+8,2,1,c_(1,'#5fb583'));f(X+4,Y+13,3,1,c_(1,'#5fb583'))}
  else{f(X+3,Y,10,18,3);f(X+1,Y+3,14,12,3);f(X+4,Y+1,8,16,L);f(X+2,Y+4,12,10,L);f(X+4,Y+3,5,4,LH);f(X+3,Y+9,3,2,bunt?LH:1);f(X+10,Y+8,3,3,LH)}}
 if(drin(OX,OY-2,50,46)){g.save();g.translate(OX*16,OY*16);
 {let X=22*16,Y=20*16;f(X+3,Y+12,26,18,3);f(X+5,Y+14,22,14,stein);f(X+8,Y+15,16,8,3);f(X+9,Y+16,14,6,c_(2,'#4fa6e8'));f(X+4,Y+2,2,14,3);f(X+26,Y+2,2,14,3);f(X+1,Y-3,30,8,3);f(X+3,Y-2,26,5,dach);
  X=27*16;f(X+4,Y+22,24,9,3);f(X+5,Y+23,22,6,c_(1,'#b9bfcb'));f(X+9,Y-8,14,30,3);f(X+10,Y-7,12,29,stein);f(X+12,Y-3,3,3,3);f(X+17,Y-3,3,3,3);f(X+13,Y+4,6,2,3);f(X+15,Y+10,2,8,c_(2,'#e2a92c'));f(X+12,Y+13,8,2,c_(2,'#e2a92c'));
  X=37*16+18;Y=16*16+18;f(X-2,Y-4,11,4,3);f(X+1,Y,5,3,3);f(X-1,Y+3,9,3,3);
  if(w.tech[TI.speicher].lebt){X=16*16-2;Y=33*16;f(X+1,Y+2,15,30,3);f(X+2,Y+3,13,28,c_(0,'#d9b27a'));f(X+2,Y,13,4,dach);for(let i=8;i<30;i+=6)f(X+2,Y+i,13,1,c_(1,'#a87c48'));f(X+6,Y+22,5,9,3)}
  if(w.tech[TI.gatter].lebt){X=38*16-4;Y=26*16+8;for(const[a,b]of[[0,14],[8,14],[4,7]]){f(X+a,Y+b,8,8,3);f(X+a+1,Y+b+1,6,6,holzH);f(X+a+3,Y+b+3,2,2,3)}}
  if(w.tech[TI.schrift].lebt){X=15*16+1;Y=7*16;f(X+6,Y+6,3,10,3);f(X,Y-2,14,10,3);f(X+1,Y-1,12,8,0);for(const i of[1,3,5])f(X+3,Y+i-1,8,1,c_(2,'#8d6038'))}}
 g.restore()}
 {const V=w.vk;if(V.gl>0&&drin(0,GLEIS-1,W,3)){const va=Math.max(xa,Math.round(92-V.gl*92)),ve=Math.min(xe,Math.round(92+V.gl*92)),Y=GLEIS*16,scho=c_(1,['#b3aca0','#b3aca0','#aaa196','#e3e8ee']),stahl_=c_(1,'#d5dde8');for(let x=va;x<ve;x++){const X=x*16,k=boden[I(x,GLEIS)]==='w';if(!k){f(X,Y,16,15,scho);f(X,Y,16,1,wegR);f(X,Y+14,16,1,wegR);for(let i=1;i<16;i+=5)f(X+i,Y+2,3,12,holz)}f(X,Y+5,16,1,3);f(X,Y+4,16,1,stahl_);f(X,Y+12,16,1,3);f(X,Y+11,16,1,stahl_)}
   for(const x of SW)if(x>=va&&x<ve)for(const[a,q]of[[x*16-7,Y-16],[x*16+34,Y+14]]){f(a,q,3,16,3);f(a+1,q+4,1,11,0);f(a-2,q,7,5,3);f(a-1,q+1,5,3,c_(2,'#e0434f'))}}
  if(V.gl>=1&&drin(STEIGX[0],GLEIS+1,STEIGX[1]-STEIGX[0],2)){const X=STEIGX[0]*16,B=(STEIGX[1]-STEIGX[0])*16,Y=(GLEIS+1)*16;f(X,Y+1,B,13,3);f(X+1,Y+2,B-2,11,c_(1,'#c3c8d2'));f(X+1,Y+3,B-2,1,c_(0,'#ffc93c'));for(let i=16;i<B;i+=16)f(X+i,Y+5,1,7,c_(1,'#a4a9b8'))}
  if(V.ff>0&&drin(FLUGFELD[0],FLUGFELD[1]-2,FLUGFELD[2],FLUGFELD[3]+2)){const X=(FLUGFELD[0]+1)*16,Y=(FLUGFELD[1]+1)*16,B=Math.round(21*16*V.ff);f(X-2,Y-2,B+4,52,bord);f(X,Y,B,48,teer);for(let i=22;i<B-22;i+=28)f(X+i,Y+23,14,2,strich_);if(V.ff>=1){for(let i=0;i<4;i++){f(X+4,Y+6+i*10,10,4,strich_);f(X+B-14,Y+6+i*10,10,4,strich_)}
   const hx=169*16,hy=112*16;f(hx,hy+8,72,42,3);f(hx+2,hy+10,68,38,c_(1,'#9aa6b8'));for(let i=0;i<14;i++){const e=Math.max(0,8-i)*2;f(hx+e,hy+i,72-2*e,1,i?c_(2,'#c9523c'):3)}f(hx+8,hy+21,56,28,3);f(hx+9,hy+22,54,27,c_(3,'#3b3a55'));for(let i=0;i<5;i++)f(hx+9+i*11,hy+22,1,27,c_(2,'#66728a'));f(hx+82,hy+6,2,44,3);f(hx+84,hy+7,12,6,c_(1,'#ef8a34'));f(hx+88,hy+7,3,6,0)}}}
 // Noch nicht erschlossene Gebiete liegen im Schatten
 const mu=mk(4,4),q=mu.getContext('2d');q.fillStyle=fb(P,2,['#3f7a58','#3b7050','#7a6248','#8aa2b8']);for(const[a,b]of[[0,0],[2,2],[2,0],[0,2]])q.fillRect(a,b,1,1);q.fillStyle=P[3];q.fillRect(1,3,1,1);const pt=g.createPattern(mu,'repeat');
 for(const k in GEBIET)if(!w.offen[k])for(const[x,y,a,b]of GEBIET[k].r)if(drin(x,y,a,b)){g.fillStyle=pt;g.fillRect(x*16,y*16,a*16,b*16)}
 return c}

Object.assign(SCHILD,{steinhuette:["..111..",".11111.","1111111","1111111",".11111."],mine:["1.....1",".1...1.","..1.1..","...1...","..1.1.."],stall:["1.....1","1111111",".1.1.1.",".11111.","..111.."],lager:["1111111","1..1..1","1111111","1..1..1","1111111"],kaeserei:["....111","..11111","11.1111","1111.11","1111111"],weberei:["1.1.1.1","1111111","1.1.1.1","1111111","1.1.1.1"],
 markt:["...1...","1111111","1..1..1",".1...1.","..111.."],bad:["..1....",".1.1.1.","1.1.1.1",".......","1111111"],bibliothek:["1.1.11.","1.1.11.","1.1.11.","1.1.11.","1111111"],tempel:["...1...",".11111.","...1...","...1...","..111.."],theater:["1111111","1.1.1.1","1111111",".1...1.","..111.."],wache:["1111111","1111111",".11111.","..111..","...1..."],gericht:["...1...","1111111","1..1..1","11.1.11","..111.."],laterne:["..111..",".1...1.",".1.1.1.",".1...1.","..111.."]});
const BZEICHEN={ernaehrung:["..1.1..",".11111.","1111111","1111111",".11111."],arbeit:["..1.1..",".11111.","11...11",".11111.","..1.1.."],freizeit:["...111.","...1.1.","...1...",".111...",".111..."],glaube:SCHILD.tempel,gesundheit:SCHILD.heiler,bauen:["1111111","1..1..1","1111111","..1..1.","1111111"],zusammenleben:["11...11","11...11","1111111",".11.11.","..1.1.."]};
const bauLager=new Map();const HOCH=56;
function bauBild(w,b,P,pk,nacht){const s=pk%4,bp=b.fertig&&!b.um?9:Math.floor((b.p||0)*6),key=[pk,b.art,b.w,b.st,bp,b.um?1:0,b.i%6,b.art==='haus'&&w.tech[TI.ofen].lebt?1:0].join();let c=bauLager.get(key);if(c)return c;if(bauLager.size>420)bauLager.clear();
 const B=b.w*16,Hh=b.h*16,pub=b.art!=='haus',klein=!pub&&b.w>4,br=klein?64:B,x0=klein?8:0;c=mk(B+4,Hh+HOCH+4);const g=c.getContext('2d'),f=(x,y,w,h,k)=>{g.fillStyle=fuell(P,k);g.fillRect(x+x0,y,w,h)};
 const hoehe=(pub?(b.h>3?64:48):48)+(b.st-1)*10,Y=Hh+HOCH-hoehe,rh=(pub&&b.h>3?32:26),tx=(b.w>>1)*16-x0,U=Hh+HOCH,Ty=pub?typ(w,b.art):null,dF=pub?GEBF[b.art]||BERF[Ty.erf&&Ty.erf.b]||'#9a7a45':HAUSF[b.i%6],dA=fb(P,pub?(b.i%2?1:2):2,dF),dD=fb(P,3,P.f?dunkler(dF,.74):'#000000'),holzig=['hof','saege','stall','lager','mine'].includes(b.art),steinig=b.st>1||['gericht','tempel','bibliothek','steinhuette'].includes(b.art),wand=fb(P,0,holzig?WANDF.holz:b.art==='heiler'?WANDF.weiss:steinig&&pub?WANDF.stein:WANDF.putz[b.i%4]),strich=fb(P,1,holzig?'#a87a46':steinig&&pub?'#a4a9b8':'#d4bd98'),sockel=fb(P,1,'#b7a892'),tuer_=fb(P,2,pub?dunkler(dF,.8):'#94603a');if(P.f&&!P.weich)P.weich='rgba(24,28,56,.3)';
 f(2,U-1,br-2,3,P.weich||2);f(3,Y+rh-4,br-6,U-Y-rh+4,3);f(4,Y+rh-3,br-8,U-Y-rh+2,wand);
 if(['hof','saege','stall','lager','mine'].includes(b.art))for(let i=8;i<br-6;i+=6)f(i,Y+rh,1,U-Y-rh-1,strich);else if(b.st>1||['gericht','tempel','bibliothek'].includes(b.art))for(let y=Y+rh+2,k=0;y<U-2;y+=4,k++)for(let x=6+(k%2?4:0);x<br-8;x+=9)f(x,y,4,1,strich);else f(4,U-5,br-8,3,sockel);
 for(let i=0;i<rh;i++){const e=Math.max(0,7-i>>1);f(e,Y+i,br-e*2,1,i<1||i===rh-1?3:(i%6===5?dD:s===3&&i<9?0:dA));f(e,Y+i,1,1,3);f(br-e-1,Y+i,1,1,3)}
 if(s!==3)for(let i=0;i<rh-6;i+=6)for(let j=(i%12?4:8);j<br-6;j+=10)f(j,Y+i+3,1,3,dD);
 f(tx+1,U-16,14,16,3);f(tx+3,U-14,10,14,tuer_);f(tx+10,U-7,1,2,fb(P,0,'#ffd95e'));
 const fe=(x,y)=>{f(x,y,11,9,3);f(x+1,y+1,9,7,P.f?(nacht?'#ffdc62':'#8fd3f0'):nacht?0:1);if(P.f&&!nacht)f(x+2,y+2,2,2,'#e3f6ff');f(x+5,y+1,1,7,3)};for(const wx of pub&&br>70?[8,tx-16,tx+20,br-20]:[9,br-19])if(Math.abs(wx-tx)>=13)fe(wx,U-15);
 for(let i=2;i<b.st;i++)for(const wx of b.st>3?[9,(br>>1)-5,br-20]:[9,br-20])fe(wx,U-28-(i-2)*12);
 if(!pub&&b.i%3===1||['schmiede','baeckerei','kaeserei'].includes(b.art)||!pub&&w.tech[TI.ofen].lebt){f(br-17,Y-5,8,12,3);f(br-16,Y-4,6,10,fb(P,1,'#b0705a'))}
 if(pub){const T=typ(w,b.art),z=SCHILD[b.art]||(T.erf&&BZEICHEN[T.erf.b])||SCHILD.lager;f(tx,Y+rh-13,17,12,3);f(tx+1,Y+rh-12,15,10,0);z.forEach((q,j)=>[...q].forEach((ch,i)=>{if(ch==='1')f(tx+5+i,Y+rh-10+j,1,1,P.f?dD:3)}))}
 if(b.art==='rathaus'||b.art==='gericht'){f(br/2-1,Y-14,2,16,3);f(br/2+1,Y-13,12,7,3);f(br/2+1,Y-12,11,5,fb(P,1,b.art==='rathaus'?'#e0434f':'#d8b13a'))}
 if(b.art==='tempel'){f(br/2-5,Y-13,10,14,3);f(br/2-4,Y-12,8,13,0);f(br/2-1,Y-9,2,6,3);f(br/2-7,Y-16,14,4,3)}
 if(bp<9){if(!b.um){const ab=U-Math.max(5,Math.round((U-Y)*(b.p||0)));g.clearRect(0,0,c.width,ab)}const t0=b.um?Y-2:U-40;for(const x of[1,br>>1,br-3])f(x,t0,2,U-t0,fb(P,3,'#6b4529'));for(let y=t0+6;y<U;y+=14)f(0,y,br,2,fb(P,2,'#a8743f'));f(4,U-4,10,4,fb(P,1,'#c9995f'))}
 bauLager.set(key,c);return c}
const TIER={schaf:["..........",".11111....","1000001.3.","10000013333","1000001333.",".11111.....",".3...3....."],kuh:["...........","3.......3..","30033003330","330033003333","0033003333.","3003300333.",".3..3.3..3."]};
// Ochsenwagen der Karawane, blickt nach links
const WAGEN=["............PPPPPPPPPPPP..","...........PPwwPPwwPPwwPP.","..........PPwwPPwwPPwwPPwP","..........PwwPPwwPPwwPPwwP","..........PwwPPwwPPwwPPwwP","..........PwwPPwwPPwwPPwwP",".3...3....PPPPPPPPPPPPPPPP",".33333....3HHHHHHHHHHHHHH3","3OO3OOOOO33HGGHHKKHHGGHHH3","3O3OOOOOOOHHHHHHHHHHHHHHH3","3OOOOOOOOO33333333333333333","333OOOOOOO..3HH3.....3HH3.","..3OO33OO3.3H33H3...3H33H3","..3O3.3O3..3H33H3...3H33H3","..33..33....3HH3.....3HH3.",".............33.......33.."];
const wagenLager={};
function wagenBild(P,pk){const k=pk+(bunt?'b':'');if(wagenLager[k])return wagenLager[k];const c=mk(27,16),g=c.getContext('2d'),F_={P:fb(P,2,'#c23a5c'),w:fb(P,0,'#fff3dc'),H:fb(P,1,'#a8713f'),O:fb(P,1,'#b98a5e'),G:fb(P,0,'#ffd23f'),K:fb(P,2,'#3f74d1'),3:P[3]};WAGEN.forEach((z,y)=>[...z].forEach((ch,x)=>{if(ch!=='.'){g.fillStyle=F_[ch];g.fillRect(x,y,1,1)}}));return wagenLager[k]=c}
// Ort der Karawane auf der Strasse: kommt aus einem Nachbarort, bleibt am Dorfplatz, faehrt wieder ab
const KARX=[[8,83],[174,98]],KARY=78;
const ORTH=NACHBAR.flatMap((o,k)=>o.h.map(([x,y,b,h],i)=>({art:'haus',ort:k,i:1000+k*6+i,x,y,w:b,h,fertig:1})));
function karawaneOrt(w,f=0){const K=w.markt.kar,z=w.t%TPD+f;if(!K||K.weg||w.t-K.t>=TPD||z<KAR_AN||z>KAR_AB+KARWEG)return null;const hin=klemm((z-KAR_AN)/KARWEG),weg_=klemm((z-KAR_AB)/KARWEG);const X=KARX[K.von||0]||KARX[0];return{x:X[0]+(X[1]-X[0])*(hin-weg_),faehrt:hin<1||weg_>0,rechts:(weg_>0)===(X[0]>X[1])}}
const tierLager={};
function tierBild(a,P,pk){const k=a+pk;if(tierLager[k])return tierLager[k];const c=mk(13,8),g=c.getContext('2d');TIER[a].forEach((z,y)=>[...z].forEach((ch,x)=>{if(ch!=='.'){g.fillStyle=fb(P,+ch,a==='kuh'?['#fffaf0','','','#6b3f2a'][+ch]:['#fffdf6','#d3cbbd','','#4a3a3a'][+ch]);g.fillRect(x,y,1,1)}}));return tierLager[k]=c}

/* ============ ZUSTAND ============ */
{const $=i=>document.getElementById(i),cv=$('bild'),cx=cv.getContext('2d'),KEY='goetterdorf1';
let altHtml='',pause=false,dsel=null,reg=null,abfrage=null,w,tempo=4.5,acc=0,sel=null,geb=null,folge=true,cam={x:92*16,y:81*16},zoom=2,arm=null,tab='person',eff=[],gedrueckt=false,neuFrage=0,letzteChr=0,boxT=0;
const HAND={sammeln:'Sucht Beeren und Fische',essen:'Essen',schlafen:'Schlafen',heilen:'Zum Heiler',lernen:'Zur Schule',spielen:'Spielen',arbeiten:'Arbeiten',plaudern:'Plaudern',feiern:'Ins Wirtshaus',beten:'Beten',tuefteln:'Forscht im Beruf',werben:'Umwerben',ueben:'Üben',verweilen:'Zeit am Ort',helfen:'Mithelfen',besuchen:'Besuch machen',staunen:'Staunen gehen',vergnuegen:'Vergnügt sich',theater:'Ins Theater',laterne:'Zerstreuung suchen',stehlen:'Stehlen',raechen:'Rache nehmen',heimlich:'Heimliches Treffen',haft:'Im Arrest',versuchen:'Arbeitet am eigenen Ziel',einkaufen:'Einkaufen'};
let vollT=0;
function speichern(){w.zeit=Date.now();try{localStorage.setItem(KEY,JSON.stringify(w));return true}catch{if(w.npc.length>300&&performance.now()-vollT>6e5){vollT=performance.now();sage('Das Dorf ist zu groß für den Speicher dieses Browsers. Sichere es unter Spielstände als Datei.',12)}return false}}
const lokal=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
let war=false;
function start(hot){let d=ladeWelt(hot)||ladeWelt(lokal(KEY));war=!!d;if(d)setzeWelt(d);else neuesDorf();
 sage(war?`Willkommen zurück. Im Dorf leben ${w.npc.length} Menschen.`:'Du bist der Gott dieses Tals. Tippe auf Menschen und lies ihre Gedanken.',9);
 requestAnimationFrame(bild);verbinde()}
function setzeWelt(d){w=d;nutzeKarte(d);eff=[];geb=dsel=reg=null;arm=null;folge=true;letzteChr=w.t;acc=0;altHtml='';const b=w.npc.find(n=>n.job==='tueftler')||w.npc.find(n=>n.job==='heiler')||w.npc[0];sel=b?b.id:null;tab='person';malTabs();pruefeFrei()}
function neuesDorf(){const d=neueWelt(Date.now()&0x7fffffff);for(let i=0;i<TPH*2.5;i++)tick(d);setzeWelt(d)}
fx=(n,art)=>{if(tempo>100&&!['idee','tod','stern'].includes(art))return;eff.push({id:n.id,x:n.x*16,y:n.y*16,i:n.innen,art,t:performance.now()});if(eff.length>40)eff.shift()};

function sage(t,sek=5,wahl,dann=traum){const b=$('box');b.textContent=t;b.hidden=false;boxT=performance.now()+sek*1000;if(wahl){if(dann===traum)boxT=1/0;const d=document.createElement('div');for(const[k,l]of wahl){const e=document.createElement('button');e.textContent=l;e.onclick=ev=>{ev.stopPropagation();dann(k)};d.append(e)}b.append(d)}}
$('box').onclick=()=>{$('box').hidden=true;if(arm){arm=null;malKraft()}};

/* ---------- Zeichnen ---------- */
let zuletzt=0,uiT=0,saveT=0,uhr=0; // uhr: eigene Zeit der Fahrzeuge, damit sie im schnellen Lauf nicht flackern
// Hinter einem Fenster steht die Karte still. Rechnet eine KI auf demselben Geraet, laeuft das Spiel gedrosselt, damit Chrome antwortet.
// Im Raffer bleiben Jahreszeit und Wetter im Bild stehen. Gerechnet wird weiter, sonst waechst kein Korn.
let eis=null;const sicht=()=>tempo>100?eis??={s:saison(w),r:w.regen>w.t}:(eis=null,{s:saison(w),r:w.regen>w.t});
const drossel=()=>kiLaeuft&&ki.art==='homedroid';
function bild(t){if(fart){zuletzt=t;return void setTimeout(()=>requestAnimationFrame(bild),120)}const eng=drossel();if(t-zuletzt<(eng?70:FASSUNG==='homedroid'?30:0))return void requestAnimationFrame(bild);
 const dt=Math.min(.1,(t-zuletzt)/1000);zuletzt=t;
 acc+=pause?0:dt*(eng?Math.min(tempo,120):tempo);let k=Math.min(60,acc|0);acc-=acc|0;{const a=performance.now(),max=tempo>100?22:14;let g=0;while(k-->0){tick(w);g++;if(performance.now()-a>max)break}messe(t,g)}
 if(!pause)uhr+=dt*Math.min(tempo,8);male(t);malMini(t);if(t-uiT>(eng?900:300)){uiT=t;malUI()}if(t-saveT>15000){if(saveT)speichern();saveT=t}
 if(boxT<t)$('box').hidden=true;requestAnimationFrame(bild)}
// Grosse Doerfer brauchen mehr Rechenzeit. Dann laeuft das Spiel langsamer statt zu stottern, und der Knopf zeigt, wie schnell.
let mt=0,mg=0,mv=0,echt=1;
function messe(t,g){if(tempo!==mv||pause||t-mt>4000){mv=tempo;mt=t;mg=0;echt=1;return}mg+=g;if(t-mt>1500){echt=tempo?mg/((t-mt)/1000)/tempo:1;mt=t;mg=0}}
// Gaeste an offenen Orten sieht man auf dem Platz, nicht nur vor der Tuer
function gaeste(t){const z={},l=[];for(const n of w.npc)if(n.innen&&n.act&&n.act.k==='vergnuegen'){const b=GEB[SPOTS[n.act.s].g],f=b&&b.fertig&&formVon(w,b),F=f&&BAUFORM[f.f];if(!F||!F.zone)continue;const k=z[b.i]=(z[b.i]||0)+1;if(k>F.max)continue;const[xa,ya,xe,ye]=F.zone,s=b.w/5,ph=n.id*2.4,lauf=f.f==='fussball'||f.f==='tennis'||F.nass||F.kind||f.f==='park',v=f.f==='fussball'?900:f.f==='tennis'?700:2600;
  let px=lauf?.5+.5*Math.sin(t/v+ph):((k-1)%4+.5)/4,py=lauf?.5+.5*Math.sin(t/v*.77+ph*1.7):(k-1)/4|0;if(f.f==='tennis')py=k%2?.02:.95;const x=(xa+px*(xe-xa)-(lauf?0:4))*s,y=(ya+Math.min(1,py)*(ye-ya))*s;const Y=(b.y+b.h)*16-120*s+y;l.push([{gast:n,geht:lauf&&tempo,nass:F.nass,gy:Y},b.x*16+x,F.flach?Y:Math.max(Y,(b.y+b.h-1)*16-1)])}return l}
// Nie mehr als 100 Menschen gleichzeitig im Bild. Gewaehlte Person und Lieblinge zuerst, dann eine feste Reihenfolge, damit nichts flackert.
const HOECHST=100,rang=n=>n.id===sel?-2:n.fav?-1:n.id*7919%1009,wieReist=n=>{const A=n.act;return!A||A.da?null:reist(w,n,weg(A.s)[I(n.x,n.y)])};
function sichtbar(ox,oy,vw,vh,schon){const l=[];for(const n of w.npc)if(!n.innen&&n.x*16>ox-40&&n.x*16<ox+vw+30&&n.y*16>oy-40&&n.y*16<oy+vh+30){const f=wieReist(n);if(f&&f!=='auto'&&n.id!==sel&&!n.fav)continue;n===null||l.push([n,f])}
 const m=Math.max(0,HOECHST-schon);if(l.length>m){l.sort((a,b)=>rang(a[0])-rang(b[0]));l.length=m}return l}
function malFz(a,x,fuss,d,P,pk,fr,nr){const v=(d==='h'||d==='r')&&FZG[a+'_v'],b=fzBild(v?a+'_v':a,P,pk,v?(d==='r'?1:0):fr,nr),X=Math.round(x*16-b.width/2),Y=Math.round(fuss*16-b.height);if(!v&&d===1){cx.save();cx.translate(X+b.width,Y);cx.scale(-1,1);cx.drawImage(b,0,0);cx.restore()}else cx.drawImage(b,X,Y);return[X,Y,b.width,b.height]}
function malFahrzeug(o,t,P,pk){const F=(x,y,a,b,c)=>{cx.fillStyle=fuell(P,c);cx.fillRect(Math.round(x),Math.round(y),a,b)},nacht=pk>3,fr=o.st||!tempo||pause?0:(t/170|0)%2,sch=P.f?'rgba(24,28,56,.3)':2,rauch=(x,y,g,z=4)=>{if(tempo)for(let i=0;i<z;i++){const p=(t/1700+i/z)%1,k=g*(.5+p*.8)|0;F(x-(o.d===1?1:-1)*p*22*(o.st?.1:1)-k/2,y-p*18,k,k*.75|0,P.f?`rgba(${nacht?'130,140,170':'238,240,246'},${.85*(1-p)})`:nacht?1:0)}};
 if(o.a==='bahn'){for(let i=o.zug;i>0;i--)malFz(i>(o.zug+1>>1)?'gueter':'wagen',o.x-o.d*(.45+i*2.06),o.y-.06,o.d,P,pk,fr,o.nr+i);const[X,Y,b]=malFz('lok',o.x,o.y-.02,o.d,P,pk,fr,0);rauch(o.d===1?X+b-9:X+9,Y,7);if(nacht)cx.drawImage(scheinBild(),X+(o.d===1?b-30:-66),Y-14);return}
 if(o.luft){F(o.x*16-22,o.y*16-3,44-(o.h>40?16:0),3,sch);malFz('flug',o.x,o.y-o.h/16,o.d,P,pk,(t/60|0)%2,o.nr);return}
 if(o.hoch){F(o.x*16-13,o.y*16+2,26,3,sch);malFz(o.a,o.x,o.y-(o.hoch+Math.round(Math.sin(t/400+o.nr)*2))/16,o.d,P,pk,fr,o.nr);return}
 const wo=o.wasser?Math.round(Math.sin(t/700+o.nr))/16:0,[X,Y,b,h]=malFz(o.a,o.x,o.y+wo,o.d,P,pk,fr,o.nr);
 if(o.wasser){F(X+3,Y+h-1,b-6,2,P.f?(nacht?'#5f86c8':'#d8f1ff'):0);if(o.a==='dampfer'){const q=o.d===1?b-44:44;rauch(X+q,Y+3,8);rauch(X+q+(o.d===1?-11:11),Y+3,7,3)}}
 else if(nacht&&['lkw','bus'].includes(o.a))cx.drawImage(scheinBild(),0,0,96,72,X+(o.d===1?b-16:o.d===-1?-32:-16),Y+(o.d==='r'?12:-2),48,36)}
function herde(t){const l=[],n=Math.min(60,Math.round(w.vieh.schaf+w.vieh.kuh)),ku=Math.min(n,Math.round(w.vieh.kuh*n/Math.max(1,w.vieh.schaf+w.vieh.kuh))),wd=WEIDEN.filter(f=>w.offen[gebietVon(f[0]+1,f[1]+1)]);if(!wd.length)return l;for(let i=0;i<n;i++){const f=wd[i%wd.length],a=rnd2(i,3),b=rnd2(i,7),x=(f[0]+.6+a*(f[2]-1.8))*16+Math.sin(t/4200+i*2.1)*9,y=(f[1]+.5+b*(f[3]-1.4))*16+Math.cos(t/5300+i)*5;l.push([{tier:i<ku?'kuh':'schaf'},x,y])}return l}
function male(t){const dpr=Math.min(3,devicePixelRatio||1),B=cv.clientWidth,Hh=cv.clientHeight;if(!B)return;
 if(cv.width!==Math.round(B*dpr)||cv.height!==Math.round(Hh*dpr)){cv.width=Math.round(B*dpr);cv.height=Math.round(Hh*dpr)}
 const z=Math.max(1,Math.round(zoom*dpr)),h=stunde(w),nacht=tempo<100&&(h>=20.5||h<5.5),{s,r:nass}=sicht(),P=palette(s,nacht),pk=s+(nacht?4:0),f=tempo<100?acc:1;
 const lage=n=>[(n.px+(n.x-n.px)*f)*16,(n.py+(n.y-n.py)*f)*16];
 const vh0=cv.height/z,S=sel&&N(w,sel);if(folge&&dsel){const d=w.dinge.find(d=>d.id===dsel);if(d){cam.x+=(d.x*16+8-cam.x)*.1;cam.y+=(d.y*16-cam.y)*.1}}if(folge&&S){const[x,y]=lage(S),e=tempo>100?.05:.12;cam.x+=(x+8-cam.x)*e;const bx=$('box');cam.y+=(y+8+(bx.hidden||vh0>300?0:bx.offsetHeight/2/(z/dpr))-cam.y)*e}
 const vw=cv.width/z,vh=cv.height/z;const kl=(c,v,m)=>v>=m?m/2:klemm(c,v/2,m-v/2);cam.x=kl(cam.x,vw,W*16);cam.y=kl(cam.y,vh,H*16);
 const ox=Math.round((cam.x-vw/2)*z)/z,oy=Math.round((cam.y-vh/2)*z)/z;
 cx.imageSmoothingEnabled=false;cx.setTransform(1,0,0,1,0,0);cx.fillStyle=fb(P,2,['#4c9a50','#43904a','#a88a48','#c3d4e0']);cx.fillRect(0,0,cv.width,cv.height);cx.setTransform(z,0,0,z,-ox*z,-oy*z);
 {const ver=bodenVer(w),darf={n:8},K=KA*16;for(let ky=Math.max(0,oy/K|0);ky*K<Math.min(H*16,oy+vh);ky++)for(let kx=Math.max(0,ox/K|0);kx*K<Math.min(W*16,ox+vw);kx++){const c=boden_(w,nacht,kx,ky,ver,darf,s);if(c)cx.drawImage(c,kx*K,ky*K)}}
 const schat=P.f?'rgba(24,28,56,.3)':2,rot_=P.f?'#e8304f':3;const F=(x,y,a,b,c)=>{cx.fillStyle=fuell(P,c);cx.fillRect(x,y,a,b)};
 // Windmuehle
 const df=tempo<100?((w.t%10)+acc)/10:1,ga=gaeste(t).slice(0,HOECHST/2),vk=verkehrListe(w,uhr).filter(o=>Math.abs(o.x*16-ox-vw/2)<vw/2+(o.zug?170:60)&&o.y*16>oy-100&&o.y*16<oy+vh+110);
 // Boote zuerst, dann die Bruecken wieder darueber
 for(const o of vk)if(o.wasser)malFahrzeug(o,t,P,pk);if(vk.some(o=>o.a==='ruderboot')){const ver=bodenVer(w),K=KA*16,ky=FLUSS[1]/KA|0;for(const x of SW)if(x*16>ox-32&&x*16<ox+vw){const kx=x/KA|0,c=boden_(w,nacht,kx,ky,ver,{n:0},s);if(c)cx.drawImage(c,x*16-kx*K,FLUSS[1]*16-ky*K,32,48,x*16,FLUSS[1]*16,32,48)}}
 const da=[...vk.filter(o=>!o.wasser&&!o.luft&&!o.hoch).map(o=>[{fz:o},o.x*16,o.y*16-16.5]),...sichtbar(ox,oy,vw,vh,ga.length).map(([n,f])=>[n,...lage(n),f]),...w.dinge.map(d=>[d,(d.px+(d.x-d.px)*df)*16,(d.py+(d.y-d.py)*df)*16+(d.art==='bau'||!d.fertig?16:0)]),...[...GL,...ORTH].filter(b=>b.x*16<ox+vw&&(b.x+b.w)*16>ox&&b.y*16-HOCH-4<oy+vh&&(b.y+b.h)*16>oy).map(b=>{const f=b.ort===undefined&&formVon(w,b);return[b,b.x*16,f&&BAUFORM[f.f].flach?b.y*16-14:(b.y+b.h-1)*16-2]}),...(ko=>ko?[[{kar:1,...ko},ko.x*16,KARY*16+4]]:[])(karawaneOrt(w,tempo<100?acc:0)),...MOEBEL.filter(m=>m.x*16>ox-20&&m.x*16<ox+vw+4&&m.y*16>oy-20&&m.y*16<oy+vh+20&&moebelDa(w,m)).map(m=>[m,m.x*16,m.y*16-2]),...ga,...herde(t)].sort((a,b)=>a[2]-b[2]);
 for(const[n,x,y,rt]of da){if(n.fz){malFahrzeug(n.fz,t,P,pk);continue}if(n.kar){const b=wagenBild(P,pk),hu=n.faehrt&&(t/180|0)%2,X=Math.round(x),Y=Math.round(y)-hu;F(X+2,Math.round(y)+15,24,2,schat);if(n.rechts){cx.save();cx.translate(X+27,Y);cx.scale(-1,1);cx.drawImage(b,0,0);cx.restore()}else cx.drawImage(b,X,Y);continue}if(n.m){cx.drawImage(moebelBild(n.m,P,pk),x,y-12);continue}if(n.gast){const b=figur(n.gast,w,P,pk,n.geht?(t/160|0)%2+1:0),X=Math.round(x),Y=Math.round(n.gy);if(n.nass){cx.drawImage(b,0,0,16,9,X,Y+3,16,9);F(X+2,Y+12,12,1,P.f?'#e6f7ff':0)}else{F(X+3,Y+14,10,2,schat);cx.drawImage(b,X,Y-1)}continue}if(n.tier){cx.drawImage(tierBild(n.tier,P,pk),Math.round(x),Math.round(y+6));continue}if(n.ort!==undefined||n.soll!==undefined||n.st!==undefined){if(n.ort!==undefined)n.st=1+Math.min(2,w.orte[n.ort].p/260|0);{const fo=n.ort===undefined&&formVon(w,n);if(fo){const s=n.w/5,b=formBild({f:fo.f,t:fo.t,id:+n.art.slice(1),st:n.st,p:n.fertig&&!n.um?1:n.p||0},P,pk,s,n.fertig&&!n.um?formBildNr(fo.f,tempo?t:0,n.i):0);cx.drawImage(b,n.x*16,(n.y+n.h)*16-b.height)}else cx.drawImage(bauBild(w,n,P,pk,nacht),n.x*16,n.y*16-HOCH)}if(geb===n.i)F(n.x*16+(n.w*8)-3,n.y*16-HOCH-2+Math.round(Math.sin(t/200)),6,3,rot_);continue}if(n.art){const d=n,fr=d.art==='bau'&&BAUFORM[d.form]?formBildNr(d.form,tempo?t:0,d.id):(t/(d.art==='bau'?350:420)+d.id|0)%2,b=dingBild(d,P,pk,fr),hoch=d.fertig&&d.art==='wesen'&&fliegt(d)?10+Math.round(Math.sin(t/500+d.id)*3):0,X=Math.round(x+8+(d.art==='bau'?(d.gr-1)*8:0)-b.width/2),Y=Math.round(y+16-b.height-hoch);if(X>ox+vw||Y>oy+vh||X+b.width<ox||Y+b.height<oy)continue;if(hoch)F(X+(b.width>>2),y+13,b.width>>1,3,schat);if(d.dir===1){cx.save();cx.translate(X+b.width,Y);cx.scale(-1,1);cx.drawImage(b,0,0);cx.restore()}else cx.drawImage(b,X,Y);if(d.fertig&&d.zug.includes('leuchten'))for(let i=0;i<4;i++){const q=(t/900+i*.27)%1;F(X+rnd2(i,d.id)*b.width|0,Y+b.height*(1-q)|0,1,q<.5?3:1,0)}if(dsel===d.id)F(X+(b.width>>1)-3,Y-5+Math.round(Math.sin(t/200)),6,2,rot_);continue}if(x<ox-20||y<oy-20||x>ox+vw+4||y>oy+vh+4)continue;const geht=n.act&&!n.act.da&&(n.x!==n.px||n.y!==n.py),st=geht&&tempo?(f%1<.5?0:(n.x+n.y)&1?1:2):0;
  if(rt){const d=n.dir===2?-1:n.dir===3?1:n.dir===1?'h':'r';F(Math.round(x)-1,Math.round(y)+14,rt==='auto'?18:26,2,schat);malFz(rt,x/16+.5,y/16+1-(rt==='schweber'?.5:0),rt==='schweber'&&(d==='h'||d==='r')?-1:d,P,pk,(t/170|0)%2,n.id%24);continue}
  const ar=n.act&&n.act.da&&n.act.k==='arbeiten'&&tempo&&(t/350+n.id|0)%2;F(Math.round(x)+3,Math.round(y)+14,10,2,schat);
  cx.drawImage(figur(n,w,P,pk,st),Math.round(x*z)/z,Math.round((y-1)*z)/z+(ar?1:0));
  if(n.fav&&n!==S){const X=Math.round(x)+4,Y=Math.round(y)-9;['...3...','..303..','3330333','3000003','.30003.','.30303.','.33.33.'].forEach((q,j)=>[...q].forEach((c,i)=>{if(c!=='.')F(X+i,Y+j,1,1,P.f&&c==='0'?'#ffd23f':+c)}))}
  if(n.segen>w.t&&(t/200+n.id|0)%4===0)F(x+1+(t/90|0)%14,y-2,1,2,P.f?'#ffe27a':0)}
 if(S&&!S.innen){const[x,y]=lage(S),o=Math.round(Math.sin(t/200));F(x+4,y-8+o,8,2,rot_);F(x+5,y-6+o,6,2,rot_);F(x+6,y-4+o,4,1,rot_);F(x+7,y-3+o,2,1,rot_)}
 else if(S&&S.act){const b=GEB[SPOTS[S.act.s].g];if(b){const x=b.x*16+(b.w>>1)*16,y=b.y*16+b.h*16-20,o=Math.round(Math.sin(t/200));F(x+4,y-8+o,8,2,rot_);F(x+5,y-6+o,6,2,rot_);F(x+6,y-4+o,4,2,rot_)}}
 if(w.tech[TI.muehle].lebt){const b=GEB[GI('baeckerei')],mx=b.x*16+14,my=(b.y+b.h)*16-42-(b.st-1)*10,a=t/900;for(let i=0;i<4;i++)for(let r=2;r<17;r++){const q=a+i*Math.PI/2,x=Math.round(mx+Math.cos(q)*r),y=Math.round(my+Math.sin(q)*r);F(x-1,y-1,3,3,3);if(r>5)F(x,y,1,1,0)}F(mx-2,my-2,5,5,3)}
 for(const o of vk)if(o.luft||o.hoch)malFahrzeug(o,t,P,pk);
 // Rauch
 for(const b of GL)if(b.fertig&&b.art[0]==='e'&&b.x*16<ox+vw&&(b.x+b.w)*16>ox&&h>6&&h<20){const f=formVon(w,b),s=b.w/5;if(f)for(const[rx,ry]of formRauch(f))for(let i=0;i<4;i++){const p=(t/3000+i/4+b.i*.17)%1,g=(f.f==='kraftwerk'?9:5)*(.5+p*.7)|0;F(Math.round(b.x*16+rx*s-g/2+Math.sin(p*5+b.i)*3),Math.round((b.y+b.h)*16-(120-ry)*s-p*24),g,g*.7|0,P.f?`rgba(${nacht?'120,130,160':'235,238,245'},${.8*(1-p)})`:nacht?1:0)}}
 for(const b of GL)if(b.fertig)if((b.art==='schmiede'||b.art==='baeckerei')&&h>6&&h<18||b.art==='haus'&&w.tech[TI.ofen].lebt&&s>=2)for(let i=0;i<3;i++){const p=(t/2600+i/3+b.i*.17)%1;F(Math.round(b.x*16+(b.art==='haus'&&b.w>4?72:b.w*16)-14+Math.sin(p*5+b.i)*3),Math.round((b.y+b.h)*16-56-(b.st-1)*10-p*20),4-p*2|0,4-p*2|0,nacht?1:0)}
 const schl=nacht&&new Set(w.npc.filter(n=>n.innen&&n.act&&n.act.k==='schlafen').map(n=>n.act.s));if(nacht)for(const b of GL)if(b.art==='haus'&&schl.has(b.i)&&b.x*16<ox+vw&&b.x*16+80>ox)for(let i=0;i<2;i++){const p=(t/2500+i/2+b.i*.13)%1,x=Math.round(b.x*16+20+p*8),y=Math.round(b.y*16-p*14);F(x,y,4,1,0);F(x+2,y+1,1,1,0);F(x+1,y+2,1,1,0);F(x,y+3,4,1,0)}
 eff=eff.filter(e=>t-e.t<2200);
 for(const e of eff){const n=N(w,e.id);let x=e.x,y=e.y;if(n&&!n.innen)[x,y]=lage(n);else if(e.i)y-=26;x=Math.round(x);y=Math.round(y)-14-Math.min(3,(t-e.t)/80|0);F(x+3,y,11,11,3);F(x+2,y+1,13,9,3);F(x+3,y+1,11,9,0);F(x+7,y+11,3,1,3);ICON[e.art].forEach((q,j)=>[...q].forEach((c,i)=>{if(c==='1')F(x+6+i,y+(ICON[e.art].length===3?4:3)+j,1,1,P.f?({herz:'#e8304f',idee:'#d99a12',wut:'#d8432e',note:'#3f74d1',gebet:'#c08a1c',krank:'#5f9a3a',stern:'#d99a12',muenze:'#c8900f'}[e.art]||3):3)}))}
 if(nacht&&w.t>=LAMPJAHR*TPY){const c=scheinBild();for(const m of MOEBEL)if(m.m==='lampe'&&m.x*16>ox-60&&m.x*16<ox+vw+50&&m.y*16>oy-60&&m.y*16<oy+vh+50&&moebelDa(w,m)){cx.drawImage(c,m.x*16-40,m.y*16-28);F(m.x*16+5,m.y*16-12,7,6,P.f?'#fff3b8':0)}}
 // Wetter
 if(nass||s===3){const re=nass&&s!==3;for(let i=0;i<70;i++){const a=rnd2(i,1),b=rnd2(i,2),v=re?1.6:.18,y=(b+t/1000*v*(.7+a*.6))%1,x=(a+(re?-y*.1:Math.sin(t/900+i)*.02)+1)%1;F(ox+x*vw|0,oy+y*vh|0,re?1:2,re?6:2,P.f?(re?'#5b93dc':nacht?'#dbe6fa':i%3?'#ffffff':'#b4cbe4'):re?2:0)}}}

/* ---------- Bedienung der Karte ---------- */
const zeiger=new Map();let weit=0,abst=0;
const welt=e=>{const r=cv.getBoundingClientRect(),dpr=Math.min(3,devicePixelRatio||1),z=Math.max(1,Math.round(zoom*dpr))/dpr;return[cam.x+(e.clientX-r.left-r.width/2)/z,cam.y+(e.clientY-r.top-r.height/2)/z,z]};
cv.onpointerdown=e=>{zeiger.set(e.pointerId,[e.clientX,e.clientY]);if(zeiger.size===1)weit=0;try{cv.setPointerCapture(e.pointerId)}catch{}};
cv.onpointermove=e=>{const p=zeiger.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];zeiger.set(e.pointerId,[e.clientX,e.clientY]);
 if(zeiger.size===2){const[a,b]=[...zeiger.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(abst)setZoom(zoom*d/abst);abst=d;weit=99;return}
 weit+=Math.abs(dx)+Math.abs(dy);if(weit>8){folge=false;const z=welt(e)[2];cam.x-=dx/z;cam.y-=dy/z}};
const los=e=>{if(!zeiger.delete(e.pointerId))return;abst=0;if(e.type==='pointerup'&&weit<=8&&!zeiger.size)tippe(e)};cv.onpointerup=los;cv.onpointercancel=los;
cv.onwheel=e=>{e.preventDefault();setZoom(zoom*(e.deltaY<0?1.15:.87))};
cv.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();folge=false;cam.x+=d[0]*24;cam.y+=d[1]*24}};
function setZoom(z){zoom=klemm(z,.34,6)}
const mini=$('mini'),MF={g:'#8ccf69',b:'#3f8f48',w:'#e0c48e',p:'#e6dfcd',B:'#e6dfcd',S:'#e6dfcd','~':'#4a9fe6',f:'#d9b04a',k:'#d9b04a',M:'#9aa0ae',E:'#a8745a',m:'#a7dd7e',o:'#74b956',s:'#f0dfa4',G:'#9ad274'};let miniT=0,miniB=null;
function malMini(t){if(mini.hidden||t-miniT<150)return;miniT=t;const g=mini.getContext('2d');if(!miniB){miniB=mk(W,H);const q=miniB.getContext('2d');for(let y=0;y<H;y++)for(let x=0;x<W;x++){q.fillStyle=MF[boden[I(x,y)]]||MF.g;q.fillRect(x,y,1,1)}}
 g.drawImage(miniB,0,0);g.fillStyle='rgba(20,22,47,.5)';for(const k in GEBIET)if(!w.offen[k])for(const r of GEBIET[k].r)g.fillRect(...r);g.fillStyle='#b8323f';for(const b of GL)g.fillRect(b.x,b.y,b.w,b.h);g.fillStyle='#5b3c78';for(const b of ORTH)g.fillRect(b.x,b.y,b.w,b.h);if(w.vk.gl>0){g.fillStyle='#5b6070';g.fillRect(92-w.vk.gl*92,GLEIS,w.vk.gl*184,1)}g.fillStyle='#fff';for(const n of w.npc.filter(n=>!n.innen).sort((a,b)=>rang(a)-rang(b)).slice(0,HOECHST))g.fillRect(n.x,n.y,1,1);g.fillStyle='#20244f';for(const o of verkehrListe(w,uhr))g.fillRect(o.x-(o.zug?3:1),o.y-(o.h||0)/16-1,o.zug?7:3,2);
 const k=!arm&&karawaneOrt(w);if(k){g.fillStyle='#20244f';g.fillRect(k.x-1,KARY-1,4,4)}const dpr=Math.min(3,devicePixelRatio||1),z=Math.max(1,Math.round(zoom*dpr)),b=cv.width/z/16,h=cv.height/z/16;g.strokeStyle='#20244f';g.lineWidth=2;g.strokeRect(cam.x/16-b/2,cam.y/16-h/2,b,h)}
{const hin=e=>{const r=mini.getBoundingClientRect();folge=false;cam.x=klemm((e.clientX-r.left)/r.width)*W*16;cam.y=klemm((e.clientY-r.top)/r.height)*H*16;miniT=0};let an=0;mini.onpointerdown=e=>{an=1;hin(e);try{mini.setPointerCapture(e.pointerId)}catch{}};mini.onpointermove=e=>{if(an)hin(e)};mini.onpointerup=mini.onpointercancel=()=>an=0}
$('zk').onclick=()=>{mini.hidden=!mini.hidden;$('zk').setAttribute('aria-pressed',!mini.hidden);miniT=0};
$('zp').onclick=()=>setZoom(zoom*1.4);$('zm').onclick=()=>setZoom(zoom/1.4);
function tippe(e){const[x,y,z]=welt(e);{const k=!arm&&karawaneOrt(w);if(k&&x>k.x*16-3&&x<k.x*16+30&&y>KARY*16&&y<KARY*16+22){tab='markt';$('blatt').scrollTop=0;return malTabs()}}let b=null,d=Math.max(12,22/z);for(const n of w.npc)if(!n.innen){const q=Math.hypot(n.x*16+8-x,n.y*16+7-y);if(q<d){d=q;b=n}}
 const D=w.dinge.map(d=>{const g=d.gr*10+6;return[Math.hypot(d.x*16+8+(d.art==='bau'?(d.gr-1)*8:0)-x,d.y*16-(fliegt(d)?6:0)-y),g,d]}).filter(e=>e[0]<e[1]).sort((a,b)=>a[0]-b[0])[0];if(D&&!arm&&D[0]<d){dsel=D[2].id;sel=geb=reg=null;folge=true;tab='person';return malTabs()}
 if(b)return waehle(b.id);const g=GL.find(g=>x>=g.x*16&&x<(g.x+g.w)*16&&y>=g.y*16-6&&y<(g.y+g.h)*16)||PLATZ.find(g=>w.offen[g.geb]&&x>=g.x*16&&x<(g.x+g.w)*16&&y>=g.y*16&&y<(g.y+g.h)*16);if(arm)return;const no=g?-1:NACHBAR.findIndex(o=>x/16>=o.x-3&&x/16<o.x+13&&y/16>=68&&y/16<86),rg=no>=0?'ort'+no:gebietVon(x/16|0,y/16|0);if(!g&&w.offen[rg])return;geb=g?g.i:null;reg=g?null:rg;sel=dsel=null;tab='person';$('blatt').scrollTop=0;malTabs()}
function waehle(id){const n=N(w,id);if(!n)return;sel=id;geb=dsel=reg=null;folge=true;if(arm)return kraftAuf(n);if(tab!=='person'){tab='person'}malTabs();$('blatt').scrollTop=0}

/* ---------- Kraefte ---------- */
$('kraefte').innerHTML=KRAFT.map(k=>`<button data-k="${k.k}" title="${k.t}">${k.n}<small>${k.c}</small></button>`).join('');
$('kraefte').onclick=e=>{const b=e.target.closest('button');if(!b)return;const K=KRAFT.find(k=>k.k===b.dataset.k);if(arm===K.k){arm=null;$('box').hidden=true;return malKraft()}
 if(!w.frei&&w.mana<K.c){arm=null;malKraft();return sage(`${K.n} kostet ${K.c} Glaube. Glaube wächst, wenn Menschen beten.`)}
 if(!K.ziel){arm=null;malKraft();return sage(wirke(w,K.k))}
 arm=K.k;malKraft();const S=N(w,sel);sage(`${K.n}: ${K.t} Tippe auf eine Person${S?`, auch noch einmal auf ${S.name}`:''}.`,60)};
function kraftAuf(n){if(arm==='traum')return sage(`Wovon soll ${n.name} träumen?`,0,Object.entries(ZIELE).filter(([k])=>k!=='beruf'&&k!=='heirat'&&(k!=='familie'||alter(w,n)>=18)));const r=wirke(w,arm,n);arm=null;malKraft();sage(r);tab='person';malTabs()}
function traum(k){const n=N(w,sel);arm=null;malKraft();sage(n?wirke(w,'traum',n,k):'Diese Person lebt nicht mehr.');tab='person';malTabs()}
function malKraft(){for(const b of $('kraefte').children){const K=KRAFT.find(k=>k.k===b.dataset.k);b.className=arm===K.k?'arm':!w.frei&&w.mana<K.c?'zu':''}$('gz').textContent=w.frei?'unbegrenzt':Math.floor(w.mana)+' von 100';$('glaube').querySelector('b').style.width=(w.frei?100:w.mana)+'%'}

/* ---------- Tempo und Tabs ---------- */
$('tempo').onclick=e=>{const b=e.target.closest('button');if(b){tempo=+b.dataset.v;malUI()}};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.dataset.t;$('blatt').scrollTop=0;malTabs()}};
function malTabs(){for(const b of $('tabs').children){const an=b.dataset.t===tab;b.setAttribute('aria-selected',an);if(an&&$('tabs').scrollWidth>$('tabs').clientWidth)$('tabs').scrollLeft=b.offsetLeft-$('tabs').offsetLeft-60}malUI()}
const bl=$('blatt');bl.addEventListener('pointerdown',()=>gedrueckt=true);for(const e of['pointerup','pointercancel'])addEventListener(e,()=>setTimeout(()=>gedrueckt=false,60));
bl.onclick=e=>{const fs=e.target.closest('[data-stern],[data-filter],[data-gesch]');if(fs){const d=fs.dataset;if(d.stern)return sternKlick(+d.stern);if(d.gesch){gesch=d.gesch;return malUI(true)}return filterKlick(d.filter)}const b=e.target.closest('[data-id],[data-a],[data-ding]');if(!b){const x=e.target.closest('[data-bau],[data-ges],[data-geb],[data-ort]');if(!x)return;if(x.dataset.ort){const o=NACHBAR[+x.dataset.ort];reg='ort'+x.dataset.ort;sel=dsel=geb=null;folge=false;cam.x=(o.x+5)*16;cam.y=78*16;tab='person';bl.scrollTop=0;malTabs();return}if(x.dataset.geb){geb=+x.dataset.geb;sel=dsel=reg=null;folge=false;const p=PLATZ[geb];cam.x=(p.x+p.w/2)*16;cam.y=(p.y+p.h/2)*16;tab='person';bl.scrollTop=0;malTabs();return}if(!w.schoepfer)return;if(x.dataset.bau){const a=x.dataset.bau;if(geb!==null&&!GEB[geb]&&!bauHindernis(w,a)){const g=baue(w,geb,a);fertigBauen(w,g)}}if(x.dataset.ges){const k=x.dataset.ges;if(!GES[k])return;if(hat(w,k))hebeAuf(w,k,`Eine göttliche Stimme hebt ein Gesetz auf: ${GES[k].n}.`);else{if(w.recht.st<1)w.recht.st=1;erlasse(w,k,0,0,'');const g=w.gesetze.find(g=>g.k===k);if(g)g.gott=1}letzteChr=w.t;sage(w.chron.at(-1).txt,5)}speichern();return malUI(true)}if(b.dataset.ding){dsel=+b.dataset.ding;sel=geb=reg=null;folge=true;tab='person';malTabs();return}if(b.dataset.id)return waehle(+b.dataset.id);
 const a=b.dataset.a;if(a==='folge')folge=!folge;if(a==='save')return oeffneStaende();
 if(a==='frei')w.frei=!w.frei;if(a==='klassisch')schalteFarben();if(a==='schoepfer')w.schoepfer=!w.schoepfer;if(a==='gewerbe'){if(!w.gewerbe){b.checked=false;return oeffneCode()}schalteGewerbe(w,false);merkeFrei('');speichern()}if(a==='autoki'){ki.auto=!ki.auto;kiSichern()}if(a==='ideeki'){holeIdeen(true);return}if(a==='planneu'){const n=N(w,sel),z=n&&n.ziele.find(z=>z.k==='eigen'&&z.neu);if(z)planAnpassen(n,z,true);return}if(a==='recht'){tab='recht';bl.scrollTop=0;return malTabs()}if(w.schoepfer){if(a==='g_offen'&&reg&&!w.offen[reg])erschliesse(w,reg);const G=geb!==null&&GEB[geb];if(G&&a==='b_fertig')fertigBauen(w,G);if(G&&a==='b_stufe'&&G.st<stufeMax(w,G)&&!G.um){starteAusbau(w,G);fertigBauen(w,G)}if(G&&a==='b_weg'&&abreissbar(w,G)){if(abfrage==='weg'+geb){abfrage=null;abreissen(w,G)}else abfrage='weg'+geb}else abfrage=null}if(a==='edit')return oeffneEditor();if(a==='ki')return oeffneKI();if(a==='hoer'){const n=N(w,sel),g=n&&partnerVon(n);return g&&oeffneDialog(n,g)}if(a==='suche'){const l=w.npc.filter(n=>partnerVon(n));if(!l.length)return sage('Gerade unterhält sich niemand. Tagsüber und am Abend klappt es besser.');const n=l[Math.random()*l.length|0];return waehle(n.id)}if(a==='neu'){if(Date.now()-neuFrage<5000){neuFrage=0;neuesDorf();speichern();cloudFrei=true;sage('Ein neues Dorf entsteht.');return}neuFrage=Date.now()}malUI(true)};

/* ---------- Seiten ---------- */
const zahl=v=>v.toFixed(v<10?1:0).replace('.',','),stueck=v=>v>0&&v<1?'unter 1':String(Math.floor(v));
function buch(o){return Object.entries(o||{}).filter(e=>e[1]>=.5).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k} ${Math.round(v)}`).join(', ')}
const summe=o=>Object.values(o||{}).reduce((a,b)=>a+b,0);
function besitzHtml(n){if(alter(w,n)<16)return'';const h=habe(w,n),pr=h.er.map(i=>w.erf.find(e=>e.id===i)).filter(Boolean).map(e=>e.n),zeile=(t,o,l)=>`<p>${t} dieses Jahr: <b>${Math.round(summe(o))} Taler</b>${buch(o)?` <span class="leise">(${buch(o)})</span>`:''}${l?`<br><span class="leise">Letztes Jahr: ${Math.round(summe(l))}${buch(l)?` (${buch(l)})`:''}</span>`:''}</p>`;
 return`<h3>Geld</h3>${zeile('Eingenommen',n.ein,n.einL)}${zeile('Ausgegeben',n.aus,n.ausL)}<h3>Besitz</h3>${bar('Kleidung',h.kl,h.kl<.2?'rot':'')}${n.job?bar('Werkzeug',h.wz,h.wz<.2?'rot':''):''}${bar('Möbel',h.mb)}<p>${[h.sm?`${h.sm} ${h.sm===1?'Schmuckstück':'Schmuckstücke'}`:'',...pr].filter(Boolean).join(', ')||'<span class="leise">Sonst nichts Besonderes.</span>'}</p>`}
function marktHtml(){const M=w.markt,L=w.lager,p=w.npc.length,al=warenVon(w).filter(k=>L[k]>.5||M.vkL[k]||M.vk[k]||['korn','brot','holz','werk','tuch'].includes(k)),teuer=k=>preisVon(w,k)/grundpreis(w,k),so=[...al].sort((a,b)=>teuer(b)-teuer(a)),kn=so.filter(k=>teuer(k)>1.35).slice(0,3),vi=so.filter(k=>teuer(k)<.8).reverse().slice(0,3);
 const linie=h=>{if(h.length<2)return'<i></i>';const mi=Math.min(...h),ma=Math.max(...h),d=Math.max(ma-mi,ma*.15);return`<svg viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><polyline points="${h.map((v,i)=>`${(i/(h.length-1)*100).toFixed(1)},${(33-(v-mi)/d*30).toFixed(1)}`).join(' ')}" fill="none" stroke="#9c1c56" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`};
 const K=M.kar,da=karawaneOrt(w),gut=l=>l.map(([k,m,b])=>`${zahl(m)} ${warenName(w,k)}${b?` für ${b} Taler`:''}`).join(', '),best=Object.entries(M.vkL).filter(([k])=>al.includes(k)&&!['korn','brot'].includes(k)).map(([k,m])=>[k,m,m*preisVon(w,k)]).sort((a,b)=>b[2]-a[2]).slice(0,5),
  reich=w.npc.map(n=>[n,['Verkauf','Handel','Erfindung'].reduce((s,k)=>s+((n.einL||{})[k]||0),0)]).filter(e=>e[1]>1).sort((a,b)=>b[1]-a[1]).slice(0,5),vd=Object.entries(M.verd||{}).filter(([j])=>JOBS[j]&&(j!=='gewerbe'||w.gewerbe)).sort((a,b)=>b[1]-a[1]),mv=Math.max(1,...vd.map(e=>e[1]));
 return`<h2>${kn.length?`Knapp: ${kn.map(k=>warenName(w,k)).join(', ')}`:'Der Markt ist gut versorgt'}</h2><p class="leise">${vi.length?`Reichlich und billig: ${vi.map(k=>warenName(w,k)).join(', ')}. `:''}Letztes Jahr wurden Waren für ${M.umsatzL} Taler verkauft. Marktgebühr ${Math.round(M.geb*100)} %, sie füllt die Dorfkasse.</p>
 ${eigenHandel(gut)}<h3>Karawane</h3><p>${w.vk.ersatz?'Die Karawanen kommen nicht mehr, das Dorf fährt seine Waren selbst.':da?da.heim?'Die Karawane reist gerade ab.':da.faehrt?'Die Karawane rollt auf den Dorfplatz zu.':'Die Karawane steht am Dorfplatz.':K&&K.weg?'In dieser Jahreszeit blieb die Karawane aus.':'Einmal je Jahreszeit kommt gegen acht Uhr eine Karawane, abwechselnd aus Erlenbach und Hohenfels.'}</p>${K&&!K.weg?`<p class="leise">${K.ex.length?`Zuletzt gekauft: ${gut(K.ex)}.`:'Zuletzt nichts gekauft, es gab keinen Überschuss.'}${K.im.length?` Mitgebracht: ${gut(K.im)}.`:''}</p>`:''}<p class="leise">Letztes Jahr: Ausfuhr ${M.ausfuhrL} Taler, Einfuhr ${M.einfuhrL} Taler${hat(w,'zoll')?', mit Zoll':''}.</p>
 <h3>Preise in Taler</h3>${al.map(k=>{const h=M.hist[k]||[],vor=h.at(-5)??h[0],pr=preisVon(w,k),d=vor?Math.round((pr/vor-1)*100):0;return`<div class="gen"><span>${warenName(w,k)}<br><small class="leise">Vorrat ${stueck(L[k]||0)}</small></span>${linie(h)}<span><b>${zahl(pr)}</b><br><small>${Math.abs(d)<2?'stabil':(d>0?'+':'−')+Math.abs(d)+' %'}</small></span></div>`}).join('')}<p class="leise" style="margin-top:6px">Verlauf der letzten 20 Jahre, Veränderung gegenüber dem Vorjahr.</p>
 <h3>Am besten verkauft</h3>${best.length?best.map(([k,m,b],i)=>`<p>${i+1}. ${warenName(w,k)} <span class="leise">${zahl(m)} Stück, rund ${Math.round(b)} Taler</span></p>`).join('')+'<p class="leise">Letztes Jahr, ohne Korn und Brot.</p>':'<p class="leise">Das steht nach dem ersten Jahr fest.</p>'}
 ${reich.length?`<h3>Beste Geschäfte</h3><div class="chips">${reich.map(([n,b])=>chip(n,`${n.job?beruf(n,w)+', ':''}${Math.round(b)} Taler`)).join('')}</div>`:''}
 ${vd.length?`<h3>Verdienst je Beruf</h3>${vd.map(([j,b])=>bar(JOBS[j],b/mv,b<mv*.15?'rot':'',b)).join('')}<p class="leise">Taler im letzten Jahr pro Person, nach Abzug der Rohstoffe.</p>`:''}
 <h3>Grundversorgung</h3><p>${M.armL||M.arm?`${M.armL} Mahlzeiten Brei gab das Dorf letztes Jahr an Leute aus, die kein Brot bezahlen konnten.`:'Bisher konnten sich alle ihr Brot leisten.'}</p>`}
const bar=(n,v,x='',t)=>`<div class="z ${x}"><span>${n}</span><i><b style="width:${Math.round(klemm(v)*100)}%"></b></i><span>${t??Math.round(v*100)}</span></div>`;
const chip=(n,z)=>`<button data-id="${n.id}">${n.name}${z?` <small>${z}</small>`:''}</button>`;
const wann=t=>`Jahr ${(t/TPY|0)+1}, ${ZEITEN[(t/TPD|0)%4]}`;
const SEITE={
person(){if(dsel){const d=w.dinge.find(d=>d.id===dsel);if(!d){dsel=null;return'<h2>Verschwunden</h2>'}const F_=FORM[d.art][d.form],W_=N(w,d.vonId);
  return d.fertig?`<h2>${d.name}</h2><p>${F_}. ${d.zug.length?'Merkmale: '+d.zug.map(z=>ZUG[z]).join(', ')+'. ':''}${WIRK[d.wirk]}.</p><h3>Herkunft</h3><p>${d.von} hat das Ziel „${d.txt}“ erreicht, ${wann(d.fertig)}.</p>${W_?`<div class="chips">${chip(W_,beruf(W_,w))}</div>`:''}<p class="leise" style="margin-top:8px">${w.npc.filter(n=>(n.sah||[]).includes(d.id)).length} von ${w.npc.length} Menschen haben es schon gesehen.</p>`:`<h2>${d.art==='bau'?'Eine Baustelle':'Seltsame Spuren'}</h2><p>Hier geschieht etwas. ${d.von} verfolgt das Ziel „${d.txt}“.</p>${bar('Fortschritt',d.stufe,'rot',Math.round(d.stufe*100)+' %')}${W_?`<div class="chips" style="margin-top:8px">${chip(W_,beruf(W_,w))}</div>`:''}`}
 if(reg&&reg.startsWith('ort')){const i=+reg.slice(3),o=w.orte[i],K=w.markt.kar;return`<h2>${o.n}</h2><p class="leise">Nachbarort im ${i?'Osten':'Westen'}, etwa ${Math.round(o.p)} Menschen</p><h3>Handel</h3><p>${o.n} zahlt gut für ${o.will.map(k=>WARE[k][0]).join(', ')}. Alle zwei Jahreszeiten schickt der Ort eine Karawane.${K&&K.von===i&&!K.weg?' Heute ist sie unterwegs.':''}</p><h3>Menschen</h3><p>${o.weg?`${o.weg} sind aus dem Dorf hierher gezogen.`:'Noch niemand ist hierher gezogen.'} ${o.zu?`${o.zu} kamen von hier ins Dorf.`:''}</p>`}
 if(reg){const G=GEBIET[reg],k={holz:G.holz||0,werk:G.werk||0,stein:G.stein||0},f=fehlt(w,k);return w.offen[reg]?`<h2>${G.n}</h2>`:`<h2>${G.n}</h2><p>Noch nicht erschlossen. ${G.t}.</p><h3>Dafür braucht das Dorf</h3><p>${kostenText(k)} und mindestens ${G.p} Menschen.${f.length?` Es fehlen: ${f.join(', ')}.`:''}</p>${w.schoepfer?`<div class="chips" style="margin-top:10px"><button data-a="g_offen">Sofort erschließen</button></div>`:'<p class="leise" style="margin-top:8px">Das Rathaus entscheidet, wann es so weit ist. Im Schöpfermodus geht es sofort.</p>'}`}
 if(geb!==null&&!GEB[geb])return`<h2>Freies Grundstück</h2><p class="leise">${GEBIET[PLATZ[geb].geb].n}</p>${w.schoepfer?`<h3>Bauen</h3><div class="chips">${[...Object.keys(TYP),...w.erf.filter(e=>e.geb&&e.lebt).map(e=>'e'+e.id)].filter(a=>!bauHindernis(w,a)&&(!typ(w,a).geb||typ(w,a).geb===PLATZ[geb].geb||typ(w,a).geb==='west')).map(a=>`<button data-bau="${a}">${typ(w,a).n}</button>`).join('')}</div><p class="leise" style="margin-top:8px">Im Schöpfermodus kostet das nichts und steht sofort.</p>`:'<p style="margin-top:8px">Hier kann das Rathaus bauen lassen. Im Schöpfermodus baust du selbst.</p>'}`;
 if(geb!==null){const g=GEB[geb],T=typ(w,g.art),drin=w.npc.filter(n=>n.innen&&n.act&&n.act.s===geb),wo=w.npc.filter(n=>n.home===geb),j={schule:'lehrer',heiler:'heiler',rathaus:'meister',baeckerei:'baecker',schmiede:'schmied',wirtshaus:'wirt',saege:'holz',hof:'bauer'}[g.art]||T.job,ar=w.npc.filter(n=>n.job===j&&j),mx_=stufeMax(w,g),k=g.st<mx_?kosten(w,g.art,g.st+1):null;
  return`<h2>${g.name}</h2><p class="leise">${g.art==='haus'?`Platz für ${PLATZGELD[g.st]||0} Menschen. `:''}Stufe ${g.st} von ${Math.max(g.st,mx_)}${T.erf?`, entstanden aus der Erfindung ${T.erf.n}`:''}.</p>
  ${!g.fertig||g.um?`<div style="margin-top:8px">${bar(g.fertig?'Ausbau':'Im Bau',g.p,'rot',Math.round(g.p*100)+' %')}</div>`:''}
  ${T.erf?`<p style="margin-top:6px">${T.erf.lebt?erfWirkung(T.erf):'Die Erfindung ist überholt oder vergessen. Das Bauwerk steht noch, bringt aber keinen Vorteil mehr.'}</p>${(F_=>F_&&BAUFORM[F_.f].why?`<p class="leise">${BAUFORM[F_.f].v?`Ausflugsziel, Eintritt ${String(BAUFORM[F_.f].v).replace('.',',')} Taler.`:'Ausflugsziel, Eintritt frei.'}</p>`:'')(formVon(w,g))}`:''}
  ${g.fertig?`<h3>${(F_=>F_&&BAUFORM[F_.f].zone)(formVon(w,g))?'Gerade hier':'Gerade drinnen'}</h3>${drin.length?`<div class="chips">${drin.map(n=>chip(n,HAND[n.act.k])).join('')}</div>`:'<p class="leise">Niemand.</p>'}`:''}
  ${g.art==='haus'?`<h3>Hier wohnen</h3><div class="chips">${wo.map(n=>chip(n,Math.floor(alter(w,n))+' J.')).join('')||'<p class="leise">Das Haus steht leer.</p>'}</div>`:j?`<h3>Hier arbeiten</h3><div class="chips">${ar.map(n=>chip(n)).join('')||'<p class="leise">Niemand.</p>'}</div>`:''}
  ${k&&g.fertig&&!g.um?`<h3>Nächste Stufe</h3><p>${kostenText(k)}. Es gehört eine Erfindung im Bereich Bauen dazu.</p>`:''}
  ${w.schoepfer?`<h3>Schöpfermodus</h3><div class="chips">${!g.fertig||g.um?'<button data-a="b_fertig">Sofort fertigstellen</button>':g.st<mx_?'<button data-a="b_stufe">Sofort ausbauen</button>':''}${abreissbar(w,g)?`<button data-a="b_weg">${abfrage==='weg'+geb?'Wirklich abreißen?':'Abreißen'}</button>`:''}</div>${abreissbar(w,g)?'':'<p class="leise">Dieses Gebäude ist unverzichtbar.</p>'}`:''}`}
 const n=N(w,sel);if(!n)return favLeiste()+'<h2>Niemand ausgewählt</h2><p>Tippe auf der Karte auf einen Menschen oder ein Gebäude. Alle Menschen stehen im Tab Leute.</p>';
 const A=n.act,m=stimmung(w,n),p=n.partner&&N(w,n.partner),el=n.eltern.map(e=>N(w,e)).filter(Boolean),ki=n.kinder.map(e=>N(w,e)).filter(Boolean);
 const rel=Object.entries(n.rel).map(([i,v])=>[N(w,i),v]).filter(e=>e[0]&&e[0]!==p&&!el.includes(e[0])&&!ki.includes(e[0])).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,6),mx=Math.max(.01,...n.opt.map(o=>o.v)),kw=TECH.filter(t=>kann(n,t.k));
 return`${favLeiste()}<div class="wer"><canvas id="port" width="16" height="16"></canvas><div><h2>${n.name}</h2><p>${n.titel?`${n.titel}<br>`:''}${Math.floor(alter(w,n))} Jahre, ${beruf(n,w)}<br><span class="leise">Generation ${n.gen}, ${Math.floor(n.taler)} Taler, Stimmung ${m>.7?'glänzend':m>.55?'gut':m>.4?'mäßig':m>.25?'gedrückt':'verzweifelt'}${n.krank?', krank':''}${n.segen>w.t?', gesegnet':''}</span></p></div><div class="wk">${stern(n)}<button class="knopf" data-a="folge">${folge?'Folgt':'Folgen'}</button></div></div><button class="knopf" data-a="edit" style="margin-top:10px">Person bearbeiten</button> ${(()=>{const g=partnerVon(n);return g?`<button class="knopf voll" data-a="hoer" style="margin-top:10px">Zuhören: mit ${g.name}</button>`:`<button class="knopf" data-a="suche" style="margin-top:10px">Gespräch suchen</button>`})()}
 <div class="tun"><b>${A?((A.k==='werben'||A.k==='besuchen')&&N(w,A.x)?(A.k==='werben'?'Umwirbt ':'Besucht ')+N(w,A.x).name:HAND[A.k])+(A.da?'':', noch unterwegs'):'Überlegt'}</b>${A?A.why+'.':''}</div>
 <h3>Abgewogen</h3>${n.opt.map((o,i)=>bar(HAND[o.k],o.v/mx,i?'':'erst rot',o.v.toFixed(2).replace('.',','))).join('')}
 <h3>Bedürfnisse</h3>${NEEDS.map(k=>bar(NEEDNAME[k],n.need[k],n.need[k]<.3?'rot':'')).join('')}${bar('Gesundheit',n.hp,n.hp<.5?'rot':'')}${bar('Glaube',n.glaube)}
 ${n.ziele.length||ideePasst(w,n)?`<h3>Lebensziele und Ideen</h3>${n.ziele.map((z,i)=>{const h=hindernis(w,n,z);return`<p>${n.ziele.length>1?i+1+'. ':''}${zielText(w,n,z)}${h?` <span class="leise">${h}</span>`:''}</p>${z.k==='eigen'?z.teile.map((p,j)=>j<z.i?`<div class="teil ok">✓ ${p.txt||zielText(w,n,p)}</div>`:j===z.i?`<div class="teil"><b>${p.txt||zielText(w,n,p)}</b>${bar(p.k==='frei'?`${p.n||0} von ${p.m} gelungen, ${p.v||0} ${p.v===1?'Versuch':'Versuche'}, Ort: ${STELLE[p.o][0]}`:zielText(w,n,p),stand(w,n,p),'rot zwei')}${p.gew?`<span class="leise">Bringt: ${p.gew}</span>`:''}</div>`:`<div class="teil leise">${p.txt||zielText(w,n,p)}${p.b&&p.b.length?` (braucht: ${p.b.join(', ')})`:''}</div>`).join('')+(z.ende||z.erg?`<div class="teil leise">Am Ende: ${n.name} ${endeText(w,n,z)}.</div>`:'')+(z.plan&&z.i<z.teile.length-1?`<p class="leise">${planLaeuft===n.id?'Die KI denkt den Plan neu …':ki.art==='aus'?'':'Spätere Schritte sind ein Entwurf und können sich ändern.'}</p>`:'')+(z.plan&&z.neu&&planLaeuft!==n.id&&ki.art!=='aus'&&(ki.art==='claude'||!ki.auto)?`<button class="knopf" data-a="planneu">Plan an das Geschehen anpassen</button>`:''):''}`}).join('')}${ideePasst(w,n)?(o=>bar(ideeName(w,n),o.fo||0,'',Math.round((o.fo||0)*100)+' %')+(o.fehlt&&o.fo>=.99?`<p class="leise">Es fehlt an: ${o.fehlt}.</p>`:''))(ideeStand(w,n)):''}`:''}
 ${(n.besitz||[]).length?`<h3>Errungen</h3><p>${n.besitz.map(b=>b.n).join(', ')}</p>`:''}
 ${besitzHtml(n)}
 <h3>Charakter</h3>${GUTE.map(k=>bar(GENNAME[k],n.gene[k])).join('')}<h3>Schattenseiten</h3>${MAKEL.map(k=>bar(GENNAME[k],n.gene[k],n.gene[k]>.6?'rot':'')).join('')}${bar('Ansehen',n.ruf??.6)}${bar('Unmut',n.unmut||0,(n.unmut||0)>.4?'rot':'')}
 <h3>Familie</h3>${p||el.length||ki.length?`<div class="chips">${p?chip(p,'Ehe'):''}${el.map(e=>chip(e,'Elternteil')).join('')}${ki.map(e=>chip(e,'Kind, '+Math.floor(alter(w,e))+' J.')).join('')}</div>`:'<p class="leise">Keine lebenden Angehörigen.</p>'}${n.elternN?`<p class="leise">Kind von ${n.elternN}.</p>`:''}
 ${rel.length?`<h3>Beziehungen</h3><div class="chips">${rel.map(([o,v])=>chip(o,v>.5?'enge Freundschaft':v>.2?'mag sich':v>-.1?'bekannt':'zerstritten')).join('')}</div>`:''}
 ${n.mem.length?`<h3>Erinnerungen</h3>${[...n.mem].reverse().map(e=>`<div class="zeile"><time>${wann(e.t)}</time>${e.txt}</div>`).join('')}`:''}
 ${kw.length||(n.kn||[]).length?`<h3>Beherrscht</h3><p>${[...kw.map(t=>t.n),...w.erf.filter(e=>e.lebt&&(n.kn||[]).includes(e.id)).map(e=>e.n)].join(', ')}</p>`:''}`},
dorf(){const L=w.lager,p=w.npc.length,j={};for(const n of w.npc)if(n.job)j[n.job]=(j[n.job]||0)+1;
 return`<h2>${p} Menschen in ${GL.filter(g=>g.fertig).length} Gebäuden</h2><p class="leise">${w.stat.geb} Geburten und ${w.stat.tot} Todesfälle seit der Gründung. ${w.fokus?`Das Rathaus sucht dringend: ${JOBS[w.fokus]}.`:'Kein Mangel an Arbeitskräften.'}</p>
 <h3>Was das Wachstum begrenzt</h3>${(()=>{const ka=wasserKap(w),be=betten(),b=leute(w,'bauer').length*4.2,la=FELDZAHL(w),fr=PLATZ.filter(q=>w.offen[q.geb]&&!GEB[q.i]).length;return bar('Trinkwasser',p/ka,p>ka*.95?'rot':'',Math.round(p/ka*100)+' %')+bar('Betten',p/be,p>be*.97?'rot':'',Math.round(p/be*100)+' %')+bar('Ackerland',b/la,b>la?'rot':'',Math.round(b/la*100)+' %')+`<p class="leise">Wasser reicht für ${ka} Menschen, Betten gibt es für ${be}. ${fr} freie Grundstücke im erschlossenen Land. Wird etwas knapp, gibt es weniger Geburten, und Menschen ziehen in die Nachbarorte.</p>`})()}<div class="chips" style="margin-top:6px">${w.orte.map((o,i)=>`<button data-ort="${i}">${o.n} <small>${Math.round(o.p)} Menschen</small></button>`).join('')}</div>
 <h3>Bauen</h3>${GL.filter(g=>!g.fertig||g.um).map(g=>`${bar(g.name,g.p,'rot',Math.round(g.p*100)+' %')}`).join('')||'<p class="leise">Gerade keine Baustelle.</p>'}${w.wunsch?`<p>Nächster Plan: ${w.wunsch}.</p>`:''}<div class="chips" style="margin-top:6px">${Object.values(GL.reduce((o,g)=>{if(g.art!=='haus')(o[g.art]??=[]).push(g);return o},{})).map(l=>{const g=l.reduce((a,b)=>b.st>a.st?b:a);return`<button data-geb="${g.i}">${typ(w,g.art).n}${l.length>1||g.st>1?` <small>${[l.length>1?l.length+' Gebäude':'',g.st>1?(l.length>1?'bis ':'')+'Stufe '+g.st:''].filter(Boolean).join(', ')}</small>`:''}</button>`}).join('')}</div><p class="leise" style="margin-top:6px">${alle('haus').length} Häuser mit ${betten()} Betten. ${Object.keys(GEBIET).filter(k=>!w.offen[k]).length?'Noch unerschlossen: '+Object.keys(GEBIET).filter(k=>!w.offen[k]).map(k=>GEBIET[k].n).join(', ')+'.':'Das ganze Tal ist erschlossen.'}</p>
 ${verkehrHtml()}
 <h3>Vorräte</h3>${bar('Brot',L.brot/(p*6),L.brot<p?'rot':'',Math.floor(L.brot))}${bar('Korn',L.korn/(w.silo||300),L.korn<p?'rot':'',Math.floor(L.korn))}${bar('Holz',L.holz/(400*lagerF()*groesse(w)),L.holz<60?'rot':'',Math.floor(L.holz))}${bar('Stein',L.stein/(260*lagerF()*groesse(w)),'',Math.floor(L.stein))}${w.offen.berg?bar('Erz',L.erz/(140*lagerF()*groesse(w)),'',Math.floor(L.erz)):''}${bar('Werkzeug',L.werk/(60*lagerF()*groesse(w)),'',Math.floor(L.werk))}${bar('Medizin',L.medizin/(20*groesse(w)),'',Math.floor(L.medizin))}${alle('stall').length||L.fleisch>.5?bar('Fleisch',L.fleisch/60,'',Math.floor(L.fleisch)):''}${alle('stall').length?bar('Milch',L.milch/60,'',Math.floor(L.milch))+bar('Wolle',L.wolle/80,'',Math.floor(L.wolle))+bar('Tuch',L.tuch/80,'',Math.floor(L.tuch))+bar('Vieh',(w.vieh.schaf+w.vieh.kuh)/Math.max(1,viehPlatz()),'',Math.floor(w.vieh.schaf+w.vieh.kuh)):''}${bar('Waldbestand',w.wald,w.wald<.3?'rot':'',Math.round(w.wald*100)+' %')}${w.offen.berg?bar('Erzader',w.erzRest/3000,'',Math.round(w.erzRest)):''}${bar('Dorfkasse',w.kasse/600,'',Math.floor(w.kasse))}
 <h3>Berufe</h3><p>${Object.keys(JOBS).filter(k=>j[k]).map(k=>`${JOBS[k]} ${j[k]}`).join(', ')}</p>${w.berufe.length?`<p class="leise" style="margin-top:4px">Im Dorf entstanden: ${w.berufe.map(b=>`${b.m} (durch ${b.von}, Jahr ${(b.seit/TPY|0)+1}, bringt ${ERTRAG[b.e]})`).join(', ')}.</p>`:''}
 ${w.dinge.length?`<h3>Besonderes im Dorf</h3><div class="chips">${w.dinge.map(d=>`<button data-ding="${d.id}">${d.fertig?d.name:d.art==='bau'?'Baustelle':'Spuren'} <small>${d.fertig?FORM[d.art][d.form]:Math.round(d.stufe*100)+' %'}</small></button>`).join('')}</div>`:''}
 <h3>Spiel</h3><label class="sch"><input type="checkbox" data-a="klassisch" ${bunt?'':'checked'}>Klassisch, vier Farben</label><label class="sch"><input type="checkbox" id="frei" data-a="frei" ${w.frei?'checked':''}>Unbegrenzter Glaube</label><label class="sch"><input type="checkbox" id="schoepfer" data-a="schoepfer" ${w.schoepfer?'checked':''}>Schöpfermodus: Personen, Gebäude und Gesetze frei bearbeiten</label><label class="sch"><input type="checkbox" id="gewerbe" data-a="gewerbe" ${w.gewerbe?'checked':''}><span>Explizite Inhalte<br><small class="leise">Ab 18. Das Haus zur Laterne darf öffnen, ohne Darstellung.</small></span></label><div class="chips"><button data-a="save">Spielstände</button><button data-a="ki">KI: ${KI_NAMEN[ki.art]}</button><button data-a="neu">${Date.now()-neuFrage<5000?'Wirklich? Dieses Dorf geht verloren':'Neues Dorf'}</button></div>`},
markt(){return marktHtml()},
wissen(){const akt=w.erf.filter(e=>e.lebt),st=TECH.filter((t,i)=>w.tech[i].lebt),z=zeitalter(w),g=gen(w);
 return`<h2>${(w.stat.erf||0)+w.tech.filter(t=>t.erst).length} Erfindungen bisher</h2><p>Zeitalter: <b>${z[0]}</b>, Generation ${g+1}. In dieser Generation: ${w.genN}, noch ${Math.max(0,Math.ceil((g+1)*GENJ-w.t/TPY))} Jahre.</p><p class="leise">Wissen steckt in Köpfen. Stirbt der letzte Kenner, ist es verloren, außer es wurde aufgeschrieben.</p>
 <h3>Daran arbeiten die Berufe</h3>${w.genN>=genMax(w)?`<p class="leise">Diese Generation hat genug Neues gebracht. Neue Ideen ruhen noch ${Math.max(1,Math.ceil((g+1)*GENJ-w.t/TPY))} Jahre, nur am Grundwissen wird weiter geforscht.</p>`:''}${[...TECH.map((t,i)=>({n:t.n,t:t.t,j:t.job,fo:w.tech[i].fo||0,fehlt:w.tech[i].fehlt,i,zu:w.tech[i].lebt||t.vor&&!w.tech[TI[t.vor]].lebt||!(w.tech[i].fo>0)})),...w.ideen].filter(e=>!e.zu).sort((a,b)=>b.fo-a.fo).map(e=>{const l=ausuebende(w,e.j),d=l.filter(n=>n.idee&&(e.id?n.idee.e===e.id:n.idee.i===e.i));return`<div class="zeile"><b>${e.n}</b> <span class="leise">${JOBS[e.j]||'Beruf ausgestorben'}${e.q==='ki'?', von der KI':''}</span><br>${e.t}.${bar('Fortschritt',e.fo,'rot',Math.round(e.fo*100)+' %')}${e.fehlt&&e.fo>=.99?`<span class="warn">Es fehlt an: ${e.fehlt}.</span>`:''}${d.length?`<div class="chips" style="margin-top:4px">${d.slice(0,6).map(n=>chip(n)).join('')}</div>`:`<span class="leise">${l.length?`${l.length} ${l.length===1?'Person könnte':'Personen könnten'} daran arbeiten.`:'Niemand übt den Beruf aus. Die Idee verfällt bald.'}</span>`}</div>`}).join('')||'<p class="leise">Gerade nichts.</p>'}
 ${ki.art==='aus'?'<p class="leise" style="margin-top:8px">Mit einer KI (Tab Dorf) kommen die Ideen von ihr. Ohne denkt sich das Spiel selbst welche aus.</p>':`<div class="chips" style="margin-top:8px"><button data-a="ideeki">${ideenLaeuft?'Die KI denkt nach …':'Neue Ideen von der KI holen'}</button></div>${ki.art==='claude'?'':`<label class="sch"><input type="checkbox" id="autoki" data-a="autoki" ${ki.auto?'checked':''}>KI liefert laufend neue Ideen</label>`}${ideenMeld?`<p class="warn">${ideenMeld}</p>`:''}`}
 ${Object.keys(BEREICH).map(b=>{const l=akt.filter(e=>e.b===b).reverse();return l.length?`<h3>${BEREICH[b].n}</h3>${l.map(e=>`<div class="zeile"><b>${e.n}</b>${e.geb?` <span class="leise">mit ${e.geb.n}</span>`:''}<br>${e.t}.<br>${erfWirkung(e)}${e.aus?` <span class="warn">${e.aus}.</span>`:''}<br><span class="leise">${Math.round(e.v*100)} % kennen es. Jahr ${(e.erst/TPY|0)+1}, ${e.wer}${e.j&&JOBS[e.j]?` (Beruf: ${JOBS[e.j]})`:''}${e.q==='ki'?', Idee der KI':''}.</span></div>`).join('')}`:''}).join('')}
 <h3>Grundwissen</h3>${TECH.map((t,i)=>{const T=w.tech[i],k=w.npc.filter(n=>n.know>>i&1).length;return`<div class="zeile ${T.lebt?'':'leise'}"><b>${t.n}</b><br>${t.t}.<br><span class="leise">${T.erst?`${T.lebt?`${k} ${k===1?'Mensch beherrscht':'Menschen beherrschen'} es.`:'Verloren.'} Jahr ${(T.erst/TPY|0)+1}, ${T.wer}.`:`Noch unbekannt, Sache der Berufsgruppe ${JOBS[t.job]}`+(t.vor?`, braucht zuerst ${TECH[TI[t.vor]].n}.`:'.')}</span></div>`}).join('')}
 ${w.erf.some(e=>!e.lebt)?`<h3>Vergangenes</h3><p class="leise">${w.erf.filter(e=>!e.lebt).slice(-24).reverse().map(e=>`${e.n} (${e.alt?'überholt':'vergessen'})`).join(', ')}</p>`:''}`},
recht(){const st=w.recht.st,m=w.npc.find(n=>n.job==='meister'),r=w.npc.find(n=>n.job==='richter'),haft=w.npc.filter(n=>n.haft>w.t),t=[...w.taten].reverse().slice(0,10),satz=hat(w,'kopfsteuer')||hat(w,'einkommensteuer');
 return`<h2>${RECHT[st]}</h2><p>${RECHTT[st]}.${st<4?` <span class="leise">${['Nach einigen Vergehen gründet sich ein Dorfrat.','Als Nächstes braucht es ein Gericht.','Als Nächstes: Schrift und zwei Gesetze.','Als Nächstes: fünf Gesetze und zwei Erfindungen fürs Zusammenleben.'][st]}</span>`:''}</p>
 ${m||r?`<div class="chips" style="margin-top:8px">${m?chip(m,beruf(m,w)):''}${r?chip(r,beruf(r,w)):''}</div>`:''}
 <h3>Stimmung im Volk</h3>${bar('Unmut',w.unmut/.6,w.unmut>.35?'rot':'',Math.round(w.unmut*100))}${bar('Ungleichheit',(w.kluft||0)/.6,'',Math.round((w.kluft||0)*100))}${bar('Abschreckung',furcht(w),'',Math.round(furcht(w)*100))}${w.unmut>.4?'<p class="warn">Es liegt ein Aufstand in der Luft.</p>':''}
 <h3>Steuern</h3><p>${satz?`${hat(w,'kopfsteuer')?'Kopfsteuer':'Einkommensteuer'}, Satz ${Math.round(w.satz*100)} %. ${w.steuerLetzt?`Letztes Jahr kamen ${w.steuerLetzt} Taler zusammen.`:''}`:'Es werden keine Steuern erhoben.'} In der Dorfkasse liegen ${Math.floor(w.kasse)} Taler.</p>
 <h3>Gesetze</h3>${w.gesetze.map(g=>`<div class="zeile"><b>${GES[g.k].n}</b><br>${g.txt||GES[g.k].t+'.'}<br><span class="leise">${g.von?`${g.ja} dafür, ${g.nein} dagegen, vorgeschlagen von ${g.von}, `:'Göttlich verkündet, '}${wann(g.seit)}.</span>${w.schoepfer?`<div class="chips" style="margin-top:4px"><button data-ges="${g.k}">Aufheben</button></div>`:''}</div>`).join('')||'<p class="leise">Es gibt noch keine Gesetze.</p>'}
 ${w.schoepfer?`<h3>Gesetz verkünden</h3><div class="chips">${Object.keys(GES).filter(k=>!hat(w,k)&&(!GES[k].ew||w.gewerbe)).map(k=>`<button data-ges="${k}">${GES[k].n}</button>`).join('')}</div>`:''}
 ${haft.length?`<h3>Im Arrest</h3><div class="chips">${haft.map(n=>chip(n)).join('')}</div>`:''}
 <h3>Letzte Vergehen</h3>${t.map(x=>`<div class="zeile"><time>${wann(x.t)}</time>${TAT[x.art]}: ${x.wer}${x.opfer?` gegen ${x.opfer}`:''}. ${x.urteil}</div>`).join('')||'<p class="leise">Bisher ist alles friedlich.</p>'}
 <p class="leise" style="margin-top:8px">${w.stat.taten||0} entdeckte Vergehen seit der Gründung.</p>`},
evo_(){const h=w.hist,a=h[0],e=h.at(-1);let g=GENE[0];for(const k of GENE)if(Math.abs(e[k]-a[k])>Math.abs(e[g]-a[g]))g=k;const df=Math.round((e[g]-a[g])*100);
 const linie=(k,mi,ma)=>{const p=h.map((m,i)=>`${(i/Math.max(1,h.length-1)*100).toFixed(1)},${(34-klemm(((m[k]??0)-mi)/(ma-mi))*32).toFixed(1)}`);const y0=34-klemm((a[k]-mi)/(ma-mi))*32;return`<svg viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ${y0}H100" stroke="#a9a69c" vector-effect="non-scaling-stroke"/><polyline points="${p.join(' ')}" fill="none" stroke="#9c1c56" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`};
 const mg=w.npc.reduce((s,n)=>Math.max(s,n.gen),1);
 return`<h2>${Math.abs(df)<3?'Noch hat sich das Erbgut kaum verändert':`${GENNAME[g]} ist um ${Math.abs(df)} Punkte ${df>0?'gestiegen':'gesunken'}`}</h2><p class="leise">Durchschnitt aller Bewohner seit Jahr ${a.j}, jüngste Generation: ${mg}. Kinder erben von beiden Eltern, mit kleinen Mutationen. Die graue Linie ist der Startwert.</p>
 ${GENE.map((k,i)=>`${i===GUTE.length?'<h3>Schattenseiten</h3>':''}<div class="gen"><span>${GENNAME[k]}</span>${MAKEL.includes(k)?linie(k,.1,.6):linie(k,.3,.7)}<span><b>${Math.round(e[k]*100)}</b><br><small>${e[k]>=a[k]?'+':'−'}${Math.abs(Math.round((e[k]-a[k])*100))}</small></span></div>`).join('')}
 <h3>Dorf</h3><div class="gen"><span>Einwohner</span>${linie('p',0,130)}<span><b>${e.p}</b></span></div><div class="gen"><span>Erfindungen</span>${linie('e',0,Math.max(10,e.e))}<span><b>${e.e}</b></span></div>`},
geschichte(){return`<div class="chips fl" style="margin-bottom:12px">${[['chronik','Chronik'],['evo','Evolution']].map(([k,t])=>`<button data-gesch="${k}" aria-pressed="${gesch===k}">${t}</button>`).join('')}</div>${gesch==='evo'?SEITE.evo_():`<h2>Chronik</h2>${[...w.chron].reverse().slice(0,120).map(c=>`<div class="zeile w${c.w}"><time>${wann(c.t)}</time>${c.fav?'★ ':''}${c.txt}</div>`).join('')}`}`}};
let gesch='chronik';
/* ---------- Leute, Favoriten, Gedenken ---------- */
const FILTER={fav:['★ Favoriten',n=>n.fav],kind:['Kinder',n=>alter(w,n)<16,'a'],erw:['Erwachsene',n=>alter(w,n)>=16&&alter(w,n)<60,'a'],alt:['Alte',n=>alter(w,n)>=60,'a'],frei:['Ohne Beruf',n=>!n.job&&alter(w,n)>=16],krank:['Krank',n=>n.krank],ledig:['Ledig',n=>!n.partner&&alter(w,n)>=18],arm:['Arm',n=>alter(w,n)>=16&&n.taler<10],taten:['Straffällig',n=>n.taten||n.haft>w.t],ziel:['Eigenes Ziel',n=>n.ziele.some(z=>z.k==='eigen')]};
const SORT={name:['Name',(a,b)=>a.name.localeCompare(b.name,'de')],alter:['Alter',(a,b)=>a.born-b.born],laune:['Stimmung',(a,b)=>stimmung(w,b)-stimmung(w,a)],taler:['Vermögen, reichste zuerst',(a,b)=>b.taler-a.taler],arm:['Vermögen, ärmste zuerst',(a,b)=>(alter(w,a)<16)-(alter(w,b)<16)||a.taler-b.taler],ruf:['Ansehen',(a,b)=>(b.ruf??.6)-(a.ruf??.6)],glaube:['Glaube',(a,b)=>b.glaube-a.glaube]};
const LK='goetterdorf-leute',lf={f:[],job:'',sort:'name',such:''};
try{const d=JSON.parse(localStorage.getItem(LK));if(d){lf.f=(Array.isArray(d.f)?d.f:[]).filter(k=>FILTER[k]);if(SORT[d.sort])lf.sort=d.sort}}catch{}
const lfSichern=()=>{try{localStorage.setItem(LK,JSON.stringify({f:lf.f,sort:lf.sort}))}catch{}};
const kopfLager=new Map();
function eigenHandel(gut){const E=w.vk.eig;return E?`<h3>Eigene Fuhren</h3><p>Ziel in dieser Jahreszeit: ${w.orte[E.ort].n}, Fracht bis ${E.kap} Taler.</p><p class="leise">${E.ex.length?`Verkauft: ${gut(E.ex)}.`:'Kein Überschuss zum Verkaufen.'}${E.im.length?` Mitgebracht: ${gut(E.im)}.`:''}</p>`:''}
function verkehrHtml(){const V=w.vk,j=w.t/TPY,da=FZA.filter(a=>V.t[a]&&V.t[a].erst),neu=FZA.find(a=>!da.includes(a)&&V.t[a]&&V.t[a].fo>0),na=FZA.find(a=>!da.includes(a)&&j<FZ[a].ab);let autos=0;for(const n of w.npc)if(n.auto)autos++;
 const z=da.map(a=>{if(a==='auto')return autos?`<p>${autos===1?'Ein Auto':autos+' Autos'} <span class="leise">in Privatbesitz</span></p>`:'';const g=fzZahl(w,a),an=fzZahl(w,a,1),s=fzSoll(w,a);if(!g&&!s)return'';return`<p>${g} ${g===1?FZ[a].n:FZ[a].p} <span class="leise">${g?an===g?'unterwegs':an?`${an} unterwegs, ${g-an} ohne ${JOBS[FZ[a].job]} oder Material`:`steht still, es fehlt an ${JOBS[FZ[a].job]} oder Material`:'noch nicht gebaut, es fehlt Material'}</span></p>`}).join('');
 return`<h3>Verkehr</h3>${z||'<p class="leise">Noch trägt jeder seine Lasten selbst.</p>'}${neu?bar('Erfindung',V.t[neu].fo,'rot',Math.round(V.t[neu].fo*100)+' %')+`<p class="leise">In Arbeit: ${FZ[neu].n}.</p>`:na?`<p class="leise">Als Nächstes: ${FZ[na].n}, frühestens im Jahr ${FZ[na].ab+1}.</p>`:''}${V.gl>0&&V.gl<1?bar('Gleise',V.gl,'',Math.round(V.gl*100)+' %'):''}${V.asph>0&&V.asph<200?bar('Asphalt',V.asph/200,'',Math.round(V.asph/2)+' %'):''}${V.ff>0&&V.ff<1?bar('Flugfeld',V.ff,'',Math.round(V.ff*100)+' %'):''}`}
function kopfBild(n){const s=sicht().s,c=figur(n,w,palette(s),s,0,0);let u=kopfLager.get(c);if(!u){if(kopfLager.size>400)kopfLager.clear();u=c.toDataURL();kopfLager.set(c,u)}return`<img src="${u}" alt="" width="40" height="40">`}
const stern=n=>`<button class="stern" data-stern="${n.id}" aria-pressed="${!!n.fav}" aria-label="${n.name} ${n.fav?'aus den Favoriten nehmen':'zu den Favoriten'}">${n.fav?'★':'☆'}</button>`;
const stimmungswort=m=>m>.7?'glänzend':m>.55?'gut':m>.4?'mäßig':m>.25?'gedrückt':'verzweifelt';
function gefiltert(){const alters=lf.f.filter(k=>FILTER[k][2]),rest=lf.f.filter(k=>!FILTER[k][2]),q=falte(lf.such).trim();
 return w.npc.filter(n=>(!alters.length||alters.some(k=>FILTER[k][1](n)))&&rest.every(k=>FILTER[k][1](n))&&(!lf.job||n.job===lf.job)&&(!q||falte(n.name).includes(q))).sort((a,b)=>(b.fav?1:0)-(a.fav?1:0)||SORT[lf.sort][1](a,b)||a.id-b.id)}
const SORTWERT={ruf:n=>`Ansehen ${Math.round((n.ruf??.6)*100)}`,glaube:n=>`Glaube ${Math.round(n.glaube*100)}`};
function listeHtml(){const l=gefiltert(),zeigGedenk=w.gedenk.length&&!lf.such&&!lf.job&&lf.f.every(k=>k==='fav');
 return`<p class="leise">${l.length===w.npc.length?`${l.length} Menschen`:`${l.length} von ${w.npc.length} Menschen`}</p>${l.slice(0,120).map(n=>`<div class="lz">${stern(n)}<button data-id="${n.id}">${kopfBild(n)}<span><b>${n.name}</b>, ${Math.floor(alter(w,n))}, ${beruf(n,w)}<small>${n.act?HAND[n.act.k]:'Überlegt'}, Stimmung ${stimmungswort(stimmung(w,n))}${n.krank?', krank':''}${SORTWERT[lf.sort]?', '+SORTWERT[lf.sort](n):''}</small></span><em>${Math.floor(n.taler)}<small>Taler</small></em></button></div>`).join('')||`<p style="margin-top:8px">${lf.f.includes('fav')&&!w.npc.some(n=>n.fav)?'Noch keine Favoriten. Tippe bei einer Person auf den Stern.':'Niemand passt zu dieser Auswahl.'}</p>`}
 ${l.length>120?`<p class="leise" style="margin-top:8px">Gezeigt sind die ersten 120. Suche oder filtere, um die anderen zu finden.</p>`:''}
 ${zeigGedenk?`<h3>Im Gedenken</h3>${[...w.gedenk].reverse().map(g=>`<div class="zeile"><b>${g.name}</b>, ${g.beruf}<br><span class="leise">${g.von<1?'geboren vor der Gründung':`geboren in Jahr ${g.von}`}, gestorben in Jahr ${g.bis} mit ${g.alter} Jahren (${g.grund}). ${g.kinder} ${g.kinder===1?'Kind':'Kinder'}${g.erf?`, ${g.erf} ${g.erf===1?'Erfindung':'Erfindungen'}`:''}.</span></div>`).join('')}`:''}`}
SEITE.leute=()=>{const j={};for(const n of w.npc)if(n.job)j[n.job]=1;if(lf.job)j[lf.job]=1;return`<h2>Leute</h2><div class="lk"><input id="lsuch" type="search" placeholder="Name suchen" aria-label="Name suchen" autocomplete="off"><select id="ljob" aria-label="Beruf"><option value="">Alle Berufe</option>${opt(Object.keys(JOBS).filter(k=>j[k]).sort((a,b)=>JOBS[a].localeCompare(JOBS[b],'de')).map(k=>[k,JOBS[k]]),lf.job)}</select><select id="lsort" aria-label="Sortieren">${opt(Object.entries(SORT).map(([k,s])=>[k,s[0].includes(',')?s[0]:'Nach '+s[0]]),lf.sort)}</select></div>
 <div class="chips fl">${Object.entries(FILTER).map(([k,f])=>`<button data-filter="${k}" aria-pressed="${lf.f.includes(k)}">${f[0]}</button>`).join('')}${lf.f.length||lf.job?'<button data-filter="">Zurücksetzen</button>':''}</div><div id="lliste"></div>`};
let listeT=0,listeAlt='';
function malListe(neu){const o=$('lliste');if(!o)return;const i=$('lsuch');if(neu&&i&&i.value!==lf.such&&document.activeElement!==i)i.value=lf.such;const t=performance.now();if(!neu&&o.innerHTML&&t-listeT<2000)return;listeT=t;const h=listeHtml();if(neu||h!==listeAlt){listeAlt=h;o.innerHTML=h}}
bl.addEventListener('input',e=>{if(e.target.id==='lsuch'){lf.such=e.target.value;malListe(true)}});
bl.addEventListener('change',e=>{if(e.target.id==='ljob')lf.job=e.target.value;else if(e.target.id==='lsort')lf.sort=e.target.value;else return;lfSichern();malUI(true)});
function filterKlick(k){if(!k){lf.f=[];lf.job=lf.such='';const i=$('lsuch');if(i)i.value=''}else lf.f=lf.f.includes(k)?lf.f.filter(x=>x!==k):[...lf.f,k];lfSichern();malUI(true)}
function sternKlick(id){const n=N(w,id);if(!n)return;if(n.fav)delete n.fav;else n.fav=1;speichern();malUI(true);malListe(true)}
const favLeiste=()=>{const l=w.npc.filter(n=>n.fav).sort((a,b)=>a.name.localeCompare(b.name,'de'));return l.length?`<div class="favs" role="group" aria-label="Favoriten">${l.map(n=>`<button data-id="${n.id}" aria-pressed="${n.id===sel}">${kopfBild(n)}<small>${n.name}</small></button>`).join('')}</div>`:''};
function favTod(){const t=w.favTot;if(!t)return;delete w.favTot;const k=t.kinder.map(i=>N(w,i)).filter(Boolean);if(!k.length||arm)return;sage(`${t.name} ist gestorben. Soll ein Kind an die Stelle in deinen Favoriten treten?`,30,[...k.map(n=>[n.id,`★ ${n.name}, ${Math.floor(alter(w,n))}`]),['','Nein, danke']],id=>{$('box').hidden=true;const n=id&&N(w,id);if(n){n.fav=1;speichern();waehle(n.id)}})}

/* ---------- Laufende Plaene an das Geschehen anpassen ---------- */
let planLaeuft=0,planPech=0,planPause=0;
const offenerPlan=()=>{for(const n of[...w.npc].sort((a,b)=>(b.fav?1:0)-(a.fav?1:0))){const z=n.ziele.find(z=>z.k==='eigen'&&z.plan&&z.neu&&z.i<z.teile.length);if(z)return[n,z]}return null};
async function planAnpassen(n,z,gefragt){if(planLaeuft||kiLaeuft||ki.art==='aus')return;planLaeuft=n.id;if(gefragt)malUI(true);const welt_=w;
 try{const anders=await passeAn(w,n,z);planPech=0;if(w===welt_&&anders){chronik(w,`${n.name} ändert den Plan. Nächster Schritt: ${z.teile[z.i].txt}.`,1,[n]);speichern()}else if(gefragt&&!anders)sage('Der Plan bleibt, wie er ist.')}
 catch(e){if(e&&e.klar){planPech++;planPause=performance.now()+Math.min(6,planPech)*30000;if(planPech>2){z.neu=0;planPech=0}if(gefragt)sage(e.klar,8)}}finally{planLaeuft=0;planPause=Math.max(planPause,performance.now()+(ki.art==='homedroid'?12000:5000));malUI(true)}}

function malUI(z){$('datum').innerHTML=`Jahr ${jahr(w)}${tempo>100?'':', '+ZEITEN[saison(w)]} <br><span class="leise">${tempo>100?'':String(stunde(w)|0).padStart(2,'0')+' Uhr, '}${w.npc.length} Menschen${w.duerre>w.t?', Dürre':''}</span>`;
 for(const b of $('tempo').children){const an=+b.dataset.v===tempo,tx=b.dataset.n??=b.textContent,zt=an&&tempo&&echt<.88?`${tx} ${Math.max(1,Math.round(echt*100))} %`:tx;b.setAttribute('aria-pressed',an);if(b.textContent!==zt)b.textContent=zt}malKraft();
 if(sel&&!N(w,sel)){const c=w.chron.findLast(c=>c.txt.includes('stirbt'));sel=null;if(arm)arm=null;if(c)sage(c.txt)}
 const neu=w.chron.filter(c=>c.t>letzteChr&&(c.w>=3||c.fav));letzteChr=w.t;if(neu.length&&!arm&&!(z===true))sage((neu.findLast(c=>c.fav)||neu.at(-1)).txt,6);if(!fart)favTod();
 if(gedrueckt&&z!==true)return;const h=SEITE[tab]();if(h!==altHtml&&!(tab==='leute'&&bl.contains(document.activeElement)&&/INPUT|SELECT/.test(document.activeElement.tagName)&&z!==true)){altHtml=h;const fx_=bl.querySelector('.favs,.fl')?.scrollLeft||0;bl.innerHTML=h;const f=bl.querySelector('.favs,.fl');if(f&&fx_)f.scrollLeft=fx_;listeAlt='';if(tab==='leute')malListe(true)}else if(tab==='leute')malListe();
 const p=$('port'),n=N(w,sel);if(p&&n){const g=p.getContext('2d');g.clearRect(0,0,16,16);g.drawImage(figur(n,w,palette(sicht().s),sicht().s,0,0),0,0)}}

/* ============ FENSTER: Editor und Spielstaende ============ */
const fe=$('fenster'),fi=$('finhalt'),ff=$('ffuss');let fart=null,klickFest=null,vorher=null;
function auf(titel,art){vorher=document.activeElement;$('ftitel').textContent=titel;fart=art;fe.hidden=false;pause=true;fi.scrollTop=0;$('fzu').focus()}
function zu(){kiStop();if(fart==='code'&&codeLaden){codeLaden=false;schalteGewerbe(w,false);speichern();sage('Explizite Inhalte sind ausgeschaltet.')}if(fart==='dialog'&&dlg){const d=dlg;dlg=null;wirkeDialog(w,d.a,d.b,d.r);speichern()}fe.hidden=true;fart=null;pause=false;klickFest=null;fi.innerHTML=ff.innerHTML='';malUI(true);vorher?.isConnected&&vorher.focus();if(beimZu){const f=beimZu;beimZu=null;f()}else if(offen)frageNeuer()}
$('fzu').onclick=zu;addEventListener('keydown',e=>{if(e.key==='Escape'&&fart)zu()});

/* ---------- Explizite Inhalte: nur mit Code. Haelt Kinder ab, ist aber kein echter Schutz. ---------- */
const FREIKEY='goetterdorf-frei',SPERRKEY='goetterdorf-sperre',CODEPROBE=2379353676;
let freiFuer='',codeLaden=false,fehlversuche={n:0,bis:0};
try{freiFuer=localStorage.getItem(FREIKEY)||'';const s=JSON.parse(localStorage.getItem(SPERRKEY));if(s&&Number.isFinite(s.n)&&Number.isFinite(s.bis))fehlversuche={n:s.n,bis:Math.min(s.bis,Date.now()+60000)}}catch{}
function merkeFrei(s){freiFuer=s;try{s?localStorage.setItem(FREIKEY,s):localStorage.removeItem(FREIKEY)}catch{}}
const codeStimmt=c=>{let h=2166136261;for(const z of'goetterdorf:'+c)h=Math.imul(h^z.charCodeAt(0),16777619)>>>0;return h===CODEPROBE};
// Ein geladenes Dorf mit expliziten Inhalten braucht den Code, wenn dieses Geraet ihn dafuer noch nicht kennt
function pruefeFrei(){if(w.gewerbe&&freiFuer!==String(w.seed))oeffneCode(true)}
function oeffneCode(laden=false){codeLaden=laden;auf('Explizite Inhalte','code');fi.innerHTML=`<p style="margin-top:14px">${laden?'In diesem Dorf sind explizite Inhalte eingeschaltet. Gib den Code ein, um sie zu behalten. Ohne Code läuft das Dorf weiter, aber sie werden ausgeschaltet und das Haus zur Laterne schließt.':'Ab 18. Das Haus zur Laterne darf öffnen, ohne Darstellung. Zum Einschalten den Code eingeben.'}</p><div class="f breit" style="margin-top:12px"><label for="code">Code</label><input id="code" inputmode="numeric" autocomplete="off" maxlength="4" style="-webkit-text-security:disc;letter-spacing:.4em"></div><p id="codemeld" class="warn" role="status" style="margin-top:8px"></p>`;
 ff.innerHTML=`<button class="knopf" id="cnein">${laden?'Ohne Code weiter':'Abbrechen'}</button><button class="knopf voll" id="cja">Freischalten</button>`;$('cnein').onclick=zu;$('cja').onclick=pruefeCode;$('code').onkeydown=e=>{if(e.key==='Enter')pruefeCode()};$('code').focus()}
function pruefeCode(){const o=$('codemeld'),F=fehlversuche,rest=Math.ceil((F.bis-Date.now())/1000);if(rest>0){o.textContent=`Zu viele Versuche. Bitte noch ${rest} Sekunden warten.`;return}
 if(codeStimmt($('code').value.trim())){fehlversuche={n:0,bis:0};codeLaden=false;if(!w.gewerbe)schalteGewerbe(w,true);merkeFrei(String(w.seed));speichern();zu();sage('Explizite Inhalte sind eingeschaltet.')}
 else{F.n++;o.textContent='Falscher Code.';$('code').value='';if(F.n>=5){F.n=0;F.bis=Date.now()+60000;o.textContent='Falscher Code. Die Eingabe ist für eine Minute gesperrt.'}}
 try{localStorage.setItem(SPERRKEY,JSON.stringify(fehlversuche))}catch{}}

/* ---------- Personen-Editor ---------- */
let ed=null,edId=0;const pz=v=>Math.round(v*100);
function oeffneEditor(){const n=N(w,sel);if(!n)return;if(!w.schoepfer){const b=$('box');sage(`Bearbeiten kostet keinen Glauben und geht nur im Schöpfermodus.`,30);const d=document.createElement('div');for(const[t,f]of[['Einschalten',()=>{w.schoepfer=true;b.hidden=true;oeffneEditor()}],['Abbrechen',()=>b.hidden=true]]){const e=document.createElement('button');e.textContent=t;e.onclick=x=>{x.stopPropagation();f()};d.append(e)}b.append(d);return}
 edId=n.id;ed={name:n.name,alter:Math.floor(alter(w,n)),look:{...n.look},job:n.job,fest:!!n.fest,koennen:n.skill[n.job]||0,gene:{...n.gene},need:{...n.need},hp:n.hp,taler:Math.floor(n.taler),ziele:n.ziele.map(z=>z.k==='eigen'?JSON.parse(JSON.stringify(z)):({...z,m:z.k in MENGE?zmenge(z):undefined}))};
 auf(n.name+' bearbeiten','editor');malEditor();ff.innerHTML='<button class="knopf" id="eab">Abbrechen</button><button class="knopf voll" id="eok">Übernehmen</button>';
 $('eab').onclick=zu;$('eok').onclick=()=>{lies();const n=N(w,edId);if(!n)return zu();const offen_=ed.ziele.find(z=>z.k==='eigen'&&!pruefeEigen(w,n,z));if(offen_){offen_.meld=offen_.txt.trim()?'Diesem Ziel fehlen noch Teilziele.':'Schreib zuerst, was die Person erreichen will.';malEditor();return fi.querySelector('.warn')?.scrollIntoView({block:'center'})}const was=forme(w,n,ed);speichern();zu();sage(was.length?`${n.name} wurde verändert: ${was.join(', ')}.`:`${n.name}: übernommen.`)}}
const opt=(l,v)=>l.map(([k,t])=>`<option value="${k}" ${String(k)===String(v??'')?'selected':''}>${t}</option>`).join('');
const regler=(id,t,v,mi=0,ma=100)=>`<div class="f"><label for="${id}">${t}</label><input type="range" id="${id}" min="${mi}" max="${ma}" value="${pz(v)}"><output>${pz(v)}</output></div>`;
function kandidaten(n){const a=ed.alter;return w.npc.filter(m=>m!==n&&alter(w,m)>=18&&Math.abs(alter(w,m)-a)<30&&!verwandt(n,m)&&(n.ori?m.sex===n.sex:m.sex!==n.sex)&&(m.ori?m.sex===n.sex:m.sex!==n.sex)).sort((x,y)=>(x.partner?1:0)-(y.partner?1:0)||(n.rel[y.id]||0)-(n.rel[x.id]||0))}
function malEditor(){const n=N(w,edId),[mi,ma]=alterGrenzen(w,n),jung=ed.alter<16,Ja=n.sex==='f'?JOBSF:JOBS,J=Object.fromEntries(Object.entries(Ja).filter(([k])=>k!=='gewerbe')),JE=w.gewerbe&&ed.alter>=ERW?Ja:J,ok=erlaubteZiele(w,n,ed.alter),y=fi.scrollTop;
 ed.ziele=ed.ziele.filter(z=>z.k==='eigen'||ok.includes(z.k));
 fi.innerHTML=`<h3>Lebensziele</h3><p class="leise">Ziel 1 zählt am meisten, Ziel 3 am wenigsten. Hunger und Müdigkeit gehen trotzdem vor.</p>
 ${ed.ziele.map((z,i)=>{if(z.k==='eigen')return eigenHtml(z,i,n);const G=MENGE[z.k],frei=ok.filter(k=>k===z.k||!ed.ziele.some(e=>e.k===k)),ka=z.k==='heirat'?kandidaten(n):[];const h=z.k==='heirat'&&!ka.length?'':hindernis(w,n,z);
  return`<div class="zz"><div><b>${i+1}.</b><select id="zk${i}" data-neu aria-label="Ziel ${i+1}">${opt(frei.map(k=>[k,ZIELE[k]]),z.k)}</select><button class="knopf" data-hoch="${i}" aria-label="Ziel ${i+1} wichtiger machen" ${i?'':'disabled'}>↑</button><button class="knopf" data-weg="${i}" aria-label="Ziel ${i+1} entfernen">✕</button></div>
  ${G?`<div><input type="number" inputmode="numeric" id="zm${i}" min="${G[2]}" max="${G[3]}" value="${z.m??G[1]}" style="width:7em" aria-label="Menge"><span>${G[0]}, ${G[2]} bis ${G[3]}</span></div>`:''}
  ${z.k==='beruf'?`<div><select id="zj${i}" data-neu aria-label="Gewünschter Beruf">${opt(Object.entries(J),z.j)}</select></div>`:''}
  ${z.k==='heirat'?(ka.length?`<div><select id="zp${i}" data-neu aria-label="Wen heiraten">${opt(ka.map(m=>[m.id,`${m.name}, ${Math.floor(alter(w,m))}${m.partner?' (vergeben)':''}`]),z.p)}</select></div>`:'<p class="warn">Derzeit gibt es niemand Passenden im Dorf.</p>'):''}
  ${h?`<p class="leise">${h}</p>`:''}</div>`}).join('')}
 ${ed.ziele.length<3?`<button class="knopf" id="zplus">Ziel hinzufügen</button> <button class="knopf" id="zeigen">Eigenes Ziel schreiben</button>`:''}${ed.ziele.length?'':'<p class="leise">Ohne Vorgabe sucht sich die Person ab 16 selbst ein Ziel.</p>'}
 <h3>Identität</h3><div class="f breit"><label for="ename">Name</label><input id="ename" maxlength="24" autocomplete="off" value="${ed.name}"></div>
 <div class="f"><label for="ealter">Alter</label><input type="range" id="ealter" data-neu min="${mi}" max="${ma}" value="${ed.alter}"><output>${ed.alter}</output></div>${mi>1||ma<90?`<p class="leise">Möglich sind ${mi} bis ${ma} Jahre, passend zu Ehe, Eltern und Kindern.</p>`:''}
 <div class="f breit"><label for="lhair">Haare</label><select id="lhair">${opt(bunt?['Schwarz','Dunkelbraun','Braun','Blond','Rot','Hellblond'].map((t,i)=>[i,t]):[[1,'Hell'],[2,'Mittel'],[3,'Dunkel']],bunt?ed.look.hc:ed.look.hair)}</select></div>
 <div class="f breit"><label for="lskin">Haut</label><select id="lskin">${opt(bunt?['Sehr hell','Hell','Mittel','Braun','Dunkel'].map((t,i)=>[i,t]):[[0,'Hell'],[1,'Dunkel']],bunt?ed.look.sc:ed.look.skin)}</select></div>
 <div class="f breit"><label for="lshirt">Kleidung</label><select id="lshirt">${opt(bunt?['Rot','Blau','Grün','Gelb','Violett','Orange','Türkis','Rosa','Weiß','Braun'].map((t,i)=>[i,t]):[[1,'Hell'],[2,'Dunkel']],bunt?ed.look.kc:ed.look.shirt)}</select></div>
 <h3>Beruf</h3>${jung?'<p class="leise">Berufe gibt es ab 16 Jahren.</p>':`<div class="f breit"><label for="ejob">Beruf</label><select id="ejob" data-neu>${opt([['','Ohne Beruf'],...Object.entries(JE)],ed.job)}</select></div>${ed.job?regler('ekoennen','Können',ed.koennen):''}
 <label class="sch"><input type="checkbox" id="efest" ${ed.fest?'checked':''}>Beruf festhalten, das Rathaus teilt nicht um</label>`}
 <h3>Charakter</h3><p class="leise">Künftige Kinder erben diese Werte.</p>${GENE.map(k=>regler('g_'+k,GENNAME[k],ed.gene[k],2,98)).join('')}
 <h3>Zustand</h3>${NEEDS.map(k=>regler('n_'+k,NEEDNAME[k],ed.need[k])).join('')}${regler('ehp','Gesundheit',ed.hp,5)}
 <div class="f breit"><label for="etaler">Taler</label><input type="number" inputmode="numeric" id="etaler" min="0" max="9999" value="${ed.taler}"></div>`;fi.scrollTop=y}
function lies(){const v=i=>$(i)?$(i).value:null,p=(i,o,k)=>{if($(i)&&+v(i)!==pz(o[k]))o[k]=+v(i)/100};
 ed.name=sauber(v('ename'));ed.alter=+v('ealter');for(const[k,f]of[['hair','hc'],['skin','sc'],['shirt','kc']])ed.look[bunt?f:k]=+v('l'+k);if($('ejob')){const j=v('ejob')||null;if(j!==ed.job){ed.job=j;ed.fest=true;ed.koennen=(N(w,edId).skill[j])||.3;if($('efest'))$('efest').checked=true}else{p('ekoennen',ed,'koennen');ed.fest=$('efest').checked}}
 for(const k of GENE)p('g_'+k,ed.gene,k);for(const k of NEEDS)p('n_'+k,ed.need,k);p('ehp',ed,'hp');ed.taler=+v('etaler')||0;
 ed.ziele.forEach((z,i)=>{if(z.k==='eigen')return liesEigen(z,i,v);const k=v('zk'+i);if(k!==z.k){ed.ziele[i]=neuZ(k);return}if($('zm'+i))z.m=+v('zm'+i)||undefined;if($('zj'+i)&&v('zj'+i)!==z.j)Object.assign(z,{j:v('zj'+i),seit:w.t});if($('zp'+i)&&+v('zp'+i)!==z.p)Object.assign(z,{p:+v('zp'+i),seit:w.t})})}
function neuZ(k){const n=N(w,edId),z=ziel(w,n,k,{gott:1});if(MENGE[k])z.m=MENGE[k][1];if(k==='beruf')z.j=Object.keys(JOBZ).find(j=>j!==n.job);if(k==='heirat')z.p=(kandidaten(n)[0]||{}).id;return z}
fi.addEventListener('input',e=>{if(fart==='editor'&&e.target.type==='range')e.target.nextElementSibling.textContent=e.target.value});
fi.addEventListener('change',e=>{if(fart==='editor'&&'neu'in e.target.dataset){const id=e.target.id;lies();malEditor();$(id)?.focus({preventScroll:true})}});

/* ---------- Eigenes Ziel im Editor ---------- */
const mitName=n=>w.npc.filter(m=>m!==n&&(ed.alter<18)===(alter(w,m)<18)).sort((a,b)=>(n.rel[b.id]||0)-(n.rel[a.id]||0));
const feld=(id,t,v,max,pl='')=>`<label>${t}<input id="${id}" maxlength="${max}" autocomplete="off" value="${v||''}" placeholder="${pl}"></label>`;
function teilHtml(p,i,j,n){const T=TEIL[p.k],J=Object.fromEntries(Object.entries(n.sex==='f'?JOBSF:JOBS).filter(([k])=>k!=='gewerbe')),er=erlaubteTeile(ed.alter),id=`${i}_${j}`;if(p.ok)return`<div class="tz"><div><span style="flex:1">✓ ${p.txt||zielText(w,n,p)}</span></div></div>`;
 const kopf=`<div><b>${j+1}.</b><input id="tt${id}" maxlength="70" placeholder="${p.k==='frei'?'Was tut die Person?':'Beschreibung'}" aria-label="Schritt ${j+1}" value="${p.txt||''}"><button class="knopf" data-ez="weg" data-i="${i}" data-j="${j}" aria-label="Schritt ${j+1} entfernen">✕</button></div>`,art=`<select id="tk${id}" data-neu aria-label="Art von Schritt ${j+1}">${opt(er.map(k=>[k,k==='frei'?'Frei erfunden':'Fest: '+TEIL[k][0]]),p.k)}</select>`;
 if(p.k==='frei'){const auf_=ed.auf===id;return`<div class="tz">${kopf}<p class="leise">${STELLE[p.o][0]}, es hilft ${GENNAME[p.g]}, ${p.m}-mal${p.b&&p.b.length?`. Braucht: ${p.b.join(', ')}`:''}${p.gew?`. Bringt: ${p.gew}`:''}${p.p&&N(w,p.p)?`. Mit ${N(w,p.p).name}`:''}.${p.pech?` Bei Pech: ${p.pech}.`:''}</p><button class="knopf" data-ez="auf" data-i="${i}" data-j="${j}" aria-expanded="${auf_}">${auf_?'Fertig':'Einzelheiten ändern'}</button>
 ${auf_?`<div class="paar"><label>Ort<select id="to${id}">${opt(stellen(w).concat(stelleDa(w,p.o)?[]:p.o).map(k=>[k,STELLE[k][0]]),p.o)}</select></label><label>Es hilft<select id="th${id}">${opt(GUTE.map(k=>[k,GENNAME[k]]),p.g)}</select></label>${feld('tb'+id,'Braucht',(p.b||[]).join(', '),60,'nichts')}${feld('tw'+id,'Bringt',p.gew,28)}<label>Erfolge nötig<input type="number" inputmode="numeric" id="tm${id}" min="1" max="8" value="${p.m}"></label><label>Mit Person<select id="tq${id}">${opt([['','Allein'],...mitName(n).map(m=>[m.id,m.name])],p.p)}</select></label></div><div class="ein">${feld('tx'+id,'Bei Pech passiert',p.pech,80)}</div><div class="ein"><label>Art${art}</label></div>`:''}</div>`}
 return`<div class="tz">${kopf}<div>${art}</div>
 <div>${p.k==='zeit'?`<select id="to${id}" aria-label="Ort">${opt(Object.entries(ORTE),p.o)}</select>`:''}${p.k==='koennen'||p.k==='beruf'?`<select id="tj${id}" aria-label="Beruf">${opt(Object.entries(J),p.j)}</select>`:''}${p.k==='vorrat'?`<select id="tg${id}" data-neu aria-label="Gut">${opt(Object.entries(GUT).map(([k,g])=>[k,g[0]]),p.g)}</select>`:''}${p.k==='freund'||p.k==='heirat'?`<select id="tp${id}" aria-label="Person">${opt((p.k==='heirat'?kandidaten(n):mitName(n)).map(m=>[m.id,m.name]),p.p)}</select>`:''}${T[1]||p.k==='vorrat'?`<input type="number" inputmode="numeric" id="tm${id}" value="${p.m??T[2]}" style="width:6em;flex:none" aria-label="Menge">${p.k==='zeit'||p.k==='vorrat'?'':`<span>${T[1]}</span>`}`:''}</div></div>`}
const endeArt=z=>z.ende?z.ende.k:z.erg?z.erg.art:'';
function endeHtml(z,i,n){const a=endeArt(z),e=z.erg,b=z.ende;return`<b>Am Ende</b><div><select id="ea${i}" data-neu aria-label="Was am Ende steht">${opt([['','Nichts weiter'],['beruf','Neuer Beruf'],['titel','Ein Beiname'],['wesen','Ein Wesen im Dorf'],['bau','Ein Bauwerk im Dorf']],a)}</select></div>
 ${a==='beruf'?`<div class="paar">${feld('bn'+i,'Name des Berufs',n.sex==='f'?b.f:b.m,24)}<label>Arbeitsort<select id="bo${i}">${opt(Object.entries(STELLE).map(([k,s])=>[k,s[0]]),b.o)}</select></label></div><div class="ein"><label>Bringt dem Dorf<select id="be${i}">${opt(Object.entries(ERTRAG),b.e)}</select></label></div>`:''}
 ${a==='titel'?`<div class="ein">${feld('bt'+i,'Beiname',b.t,28,'die Mutige')}</div>`:''}
 ${e?`<div><select id="ef${i}" aria-label="Form">${opt(Object.entries(FORM[e.art]),e.form)}</select><select id="eg${i}" aria-label="Größe">${opt([[1,'Klein'],[2,'Mittel'],[3,'Groß']],e.gr)}</select></div><div><input id="en${i}" maxlength="24" placeholder="Name" aria-label="Name des Ergebnisses" value="${e.name}"></div><div><select id="ew${i}" aria-label="Wirkung">${opt(Object.entries(WIRK),e.wirk)}</select></div><div style="flex-wrap:wrap">${Object.entries(ZUG).map(([k,t])=>`<label class="sch" style="gap:6px;margin-right:8px"><input type="checkbox" id="ez${i}_${k}" ${e.zug.includes(k)?'checked':''}>${t}</label>`).join('')}</div>`:''}`}
function eigenHtml(z,i,n){const l=ed.alter>=6?planLuecken(n,z.teile,z.i||0):[];
 return`<div class="zz"><div><b>${i+1}.</b><span style="flex:1;font-weight:700">Eigenes Ziel</span><button class="knopf" data-hoch="${i}" aria-label="Ziel ${i+1} wichtiger machen" ${i?'':'disabled'}>↑</button><button class="knopf" data-weg="${i}" aria-label="Ziel ${i+1} entfernen">✕</button></div>
 <textarea id="et${i}" rows="2" maxlength="90" placeholder="Zum Beispiel: Will Drachen zähmen" aria-label="Eigenes Ziel">${z.txt}</textarea>
 ${ed.alter<6?'<p class="warn">Eigene Ziele gibt es ab 6 Jahren.</p>':z.i?'':`<button class="knopf voll" data-ez="ki" data-i="${i}">${z.laeuft?'Abbrechen':z.teile.length?'Neuen Weg erfinden lassen':'KI bewerten und Weg erfinden lassen'}</button>`}
 ${z.laeuft?`<p class="leise" id="zlauf${i}" role="status">${z.lauf||'Die KI denkt nach …'}</p>`:''}${z.meld?`<p class="warn" role="status">${z.meld}</p>`:''}${z.note?`<p class="urteil">${z.note}</p>`:''}
 ${z.teile.length?'<b>Schritte, der Reihe nach</b>':''}${z.teile.map((p,j)=>teilHtml(p,i,j,n)).join('')}
 ${l.length?`<p class="warn">„${l[0][0].txt}“ braucht „${l[0][1]}“, aber kein früherer Schritt bringt das.</p>`:''}
 ${z.teile.length<9&&ed.alter>=6?`<button class="knopf" data-ez="plus" data-i="${i}">Schritt hinzufügen</button>`:''}
 ${z.teile.length?`${ki.art==='aus'?'':`<label class="sch"><input type="checkbox" id="ep${i}" ${z.plan?'checked':''}>KI darf spätere Schritte an das Geschehen anpassen</label>`}${endeHtml(z,i,n)}`:''}</div>`}
function liesEigen(z,i,v){if(!$('et'+i))return;z.txt=sauber(v('et'+i));if($('ep'+i))z.plan=$('ep'+i).checked?1:0;const n=N(w,edId);
 z.teile.forEach((p,j)=>{const d=`${i}_${j}`;if(p.ok||!$('tt'+d))return;p.txt=sauber(v('tt'+d));if(p.k==='frei'&&$('th'+d)){p.o=v('to'+d);p.g=v('th'+d);p.b=sauber(v('tb'+d)).split(',').map(x=>x.trim()).filter(x=>!nichts(x)).slice(0,2);p.gew=sauber(v('tw'+d)).trim();p.pech=sauber(v('tx'+d)).trim();p.m=klemm(Math.round(+v('tm'+d))||1,1,8);p.p=+v('tq'+d)||undefined}
  const k=$('tk'+d)?v('tk'+d):p.k;if(k!==p.k){z.teile[j]={...neuT(k),txt:p.txt};ed.auf=k==='frei'?d:'';return}if(p.k==='frei')return;
  if($('to'+d))p.o=v('to'+d);if($('tj'+d))p.j=v('tj'+d);if($('tp'+d))p.p=+v('tp'+d);if($('tm'+d))p.m=+v('tm'+d)||undefined;if($('tg'+d)&&v('tg'+d)!==p.g){p.g=v('tg'+d);p.m=GUT[p.g][2]*3}});
 if($('ea'+i)){const a=v('ea'+i);if(a!==endeArt(z)){z.ende=z.erg=null;if(a==='beruf')z.ende=pruefeEnde(w,{k:'beruf',[n.sex==='f'?'f':'m']:n.sex==='f'?'Gelehrte':'Gelehrter',o:rateOrt(z.txt),e:rateErtrag(z.txt),g:rateGabe(z.txt)});if(a==='titel')z.ende={k:'titel',t:rateTitel(n)};if(a==='wesen'||a==='bau'){const e=errateErg(z.txt);z.erg=e.art===a?e:pruefeErg({art:a,form:a==='bau'?'haus':'vierbeiner',gr:2,zug:[],name:'',wirk:'freude'})}}
  else if(a==='beruf'&&$('bn'+i)){const nm=sauber(v('bn'+i)).trim(),f=n.sex==='f',x=nm===(f?z.ende.f:z.ende.m)?z.ende:{k:'beruf',[f?'f':'m']:nm};z.ende=pruefeEnde(w,{...x,o:v('bo'+i),e:v('be'+i),g:z.ende.g})||z.ende}
  else if(a==='titel'&&$('bt'+i))z.ende=pruefeEnde(w,{k:'titel',t:v('bt'+i)})||z.ende;
  else if(z.erg&&$('ef'+i))z.erg=pruefeErg({art:a,form:v('ef'+i),gr:+v('eg'+i),name:v('en'+i),wirk:v('ew'+i),zug:Object.keys(ZUG).filter(k=>$(`ez${i}_${k}`).checked)})}}
function neuT(k){const n=N(w,edId),p={k,txt:'',m:TEIL[k][2]||undefined};if(k==='frei')Object.assign(p,{o:'platz',g:'fleiss',m:2,b:[],gew:'',pech:''});if(k==='zeit')p.o='wald';if(k==='koennen'||k==='beruf')p.j=Object.keys(JOBZ).find(j=>j!==n.job);if(k==='vorrat'){p.g='holz';p.m=150}if(k==='freund')p.p=(mitName(n)[0]||{}).id;if(k==='heirat')p.p=(kandidaten(n)[0]||{}).id;return p}
function eigenKlick(b){const i=+b.dataset.i,z=ed.ziele[i],a=b.dataset.ez;if(!z)return;z.meld='';if(a==='weg')z.teile.splice(+b.dataset.j,1);if(a==='auf'){const d=`${i}_${b.dataset.j}`;ed.auf=ed.auf===d?'':d}if(a==='plus'){z.teile.push(neuT('frei'));ed.auf=`${i}_${z.teile.length-1}`;if(!z.erg&&!z.ende&&z.txt){const r=leseArt(w,N(w,edId),z.txt,'');z.ende=r.ende;z.erg=r.erg}}if(a==='ki'){if(z.laeuft){kiStop();z.laeuft=false}else return zerlege(z)}malEditor()}
async function zerlege(z){const n=N(w,edId),i=()=>ed?ed.ziele.indexOf(z):-1,meinEd=ed;if(z.txt.trim().length<4){z.meld='Schreib zuerst, was die Person erreichen will.';return malEditor()}
 if(ki.art==='aus'){z.meld='Es ist keine KI eingerichtet. Das geht im Tab Dorf unter KI. Schritte kannst du auch selbst anlegen.';return malEditor()}
 for(const x of ed.ziele)x.laeuft=false;z.laeuft=true;z.lauf='';ed.auf='';malEditor();const da=()=>fart==='editor'&&ed===meinEd&&i()>=0&&z.laeuft;
 try{const r=await planeZiel(w,n,z.txt.trim(),t=>{z.lauf=t;const e=da()&&$('zlauf'+i());if(e)e.textContent=t},da);
  if(!da())return;lies();z.laeuft=false;if(!r.teile.length)z.meld='Die KI hat keine brauchbaren Schritte geliefert. Versuch es noch einmal oder lege sie selbst an.';else{z.teile=r.teile;z.erg=r.erg;z.ende=r.ende;z.i=0;z.plan=1;z.neu=0}
  z.note=[r.machbar&&{ja:'Machbar.',teilweise:'Teilweise machbar.',nein:'Kaum machbar.'}[r.machbar],r.eignung&&`Eignung: ${r.eignung} von 10.`,r.grund].filter(Boolean).join(' ')}
 catch(e){if(!da())return;lies();z.laeuft=false;if(!abbruch(e))z.meld=e.klar;else z.meld='Die Anfrage wurde unterbrochen.'}malEditor()}

/* ---------- Gespraeche belauschen ---------- */
const REDEN=['plaudern','spielen','feiern','werben','besuchen','arbeiten','essen','staunen','lernen','verweilen'];
function partnerVon(n){const A=n.act;if(!A||!A.da||!REDEN.includes(A.k)||alter(w,n)<4||n.job==='gewerbe'&&A.k==='arbeiten')return null;if(A.x&&A.k!=='staunen'){const m=N(w,A.x);if(m&&(!m.act||m.act.k!=='schlafen'))return m}
 let b=null,s=-1;for(const m of w.npc){if(m===n||!m.act||!m.act.da||!REDEN.includes(m.act.k)||alter(w,m)<4)continue;if(m.job==='gewerbe'&&m.act.k==='arbeiten')continue;if(n.innen?m.act.s!==A.s:m.innen||Math.abs(m.x-n.x)+Math.abs(m.y-n.y)>5)continue;const v=Math.abs(n.rel[m.id]||0)+(m.act.k===A.k?.3:0);if(v>s){s=v;b=m}}return b}
let dlg=null;
function oeffneDialog(a,b){if(ki.art==='aus')return oeffneKI('Zum Zuhören braucht das Spiel eine KI.');auf(`${a.name} und ${b.name}`,'dialog');dlg={a,b,fest:[],r:{zeilen:[],wirk:0,merkt:{}},laeuft:false};sprich()}
async function sprich(){const d=dlg;if(!d)return;d.fest=d.r.zeilen;d.laeuft=true;d.fehler='';malDialog();
 const nimm=t=>{if(dlg!==d)return;const r=leseDialog(t,d.a,d.b);d.r={zeilen:[...d.fest,...r.zeilen],wirk:r.wirk||d.r.wirk,merkt:{...d.r.merkt,...r.merkt}};malDialog()};
 try{nimm(await frageKI(promptDialog(w,d.a,d.b,ki.zeilen,d.fest.slice(-8).map(z=>z.name+': '+z.t).join('\n')),{max:90+ki.zeilen*45,onText:nimm}));if(dlg===d&&d.r.zeilen.length===d.fest.length)d.fehler='Die KI hat kein Gespräch geliefert. Versuch es noch einmal.'}
 catch(e){if(dlg!==d)return;d.fehler=e.klar||(d.gestoppt?'':'Das Gespräch wurde unterbrochen.')}d.gestoppt=false;d.laeuft=false;malDialog()}
function malDialog(){const d=dlg;if(!d||fart!=='dialog')return;const unten=fi.scrollHeight-fi.scrollTop-fi.clientHeight<80;
 fi.innerHTML=d.r.zeilen.map(z=>`<div class="wort ${z.id===d.a.id?'':'r'}"><canvas width="16" height="16" data-p="${z.id}"></canvas><p>${z.t}</p></div>`).join('')+(d.laeuft?`<p class="leise" role="status" style="margin-top:12px">${d.r.zeilen.length>d.fest.length?'…':'Du lauschst …'}</p>`:'')+(d.fehler?`<p class="warn" role="alert" style="margin-top:12px">${d.fehler}</p>`:'')+(!d.laeuft&&d.r.zeilen.length>1?`<p class="leise">${d.r.wirk>0?'Das Gespräch bringt beide einander näher.':d.r.wirk<0?'Das Gespräch hinterlässt einen Riss.':'Zwischen beiden bleibt alles beim Alten.'}</p>`:'');
 for(const c of fi.querySelectorAll('canvas')){const n=N(w,+c.dataset.p);if(n)c.getContext('2d').drawImage(figur(n,w,palette(saison(w)),saison(w),0,0),0,0)}
 const fz=d.laeuft?'stopp':d.r.zeilen.length?'weiter':'neu';if(ff.dataset.z!==fz||!ff.children.length){ff.dataset.z=fz;ff.innerHTML=d.laeuft?'<button class="knopf" id="dst">Stopp</button>':`<button class="knopf" id="dki">KI einstellen</button><button class="knopf voll" id="dwe">${d.r.zeilen.length?'Weiter zuhören':'Noch einmal'}</button>`;if($('dst'))$('dst').onclick=()=>{d.gestoppt=true;kiStop()};if($('dwe'))$('dwe').onclick=sprich;if($('dki'))$('dki').onclick=()=>{zu();oeffneKI()}}
 if(unten)fi.scrollTop=fi.scrollHeight}

/* ---------- KI einrichten ---------- */
let kiMeld='';
function oeffneKI(t=''){kiMeld=t;auf('KI einrichten','ki');malKI()}
function malKI(){const h=ki.art==='homedroid';fi.innerHTML=`<p style="margin-top:12px">Die KI schreibt Gespräche und zerlegt eigene Ziele. Das Dorf selbst läuft auch ohne sie.</p>${kiMeld?`<p class="warn" role="status" style="margin-top:8px">${kiMeld}</p>`:''}
 <h3>Anbieter</h3><select id="kart" aria-label="Anbieter">${opt(KI_WAHL.map(k=>[k,KI_NAMEN[k]]),ki.art)}</select>
 ${ki.art==='claude'?'<p class="leise" style="margin-top:6px">Jede Anfrage zählt auf dein Claude-Limit. Beim ersten Mal fragt Claude um Erlaubnis.</p>':''}
 ${ki.art==='perchance'?`<label class="sch"><input type="checkbox" id="klive" ${ki.live?'checked':''}>Text direkt beim Entstehen zeigen (Versuch)</label>`:''}
 ${h?`<h3>Verbindung</h3><div class="f breit"><label for="kkey">Schlüssel</label><input id="kkey" type="password" autocomplete="off" value="${ki.key.replace(/"/g,'&quot;')}" placeholder="leer, wenn in der App hinterlegt"></div><div class="f breit"><label for="kurl">Adresse</label><input id="kurl" autocomplete="off" autocapitalize="off" spellcheck="false" value="${ki.url.replace(/"/g,'&quot;')}" placeholder="${kiAdresse()}"></div><div class="f breit"><label for="kmod">Modell</label><input id="kmod" autocomplete="off" autocapitalize="off" spellcheck="false" value="${ki.modell.replace(/"/g,'&quot;')}" placeholder="automatisch"></div><p class="leise">Der Schlüssel bleibt in diesem Browser und kommt nie in Spielstände oder Dateien.</p>`:''}
 ${ki.art==='aus'?'':`<h3>Gespräche</h3><div class="f"><label for="kzl">Zeilen</label><input type="range" id="kzl" min="2" max="10" step="2" value="${ki.zeilen}"><output>${ki.zeilen}</output></div><button class="knopf voll" id="ktest" style="margin-top:10px">Verbindung testen</button><p id="kerg" role="status" style="margin-top:10px"></p>`}`;
 ff.innerHTML='';if($('ktest'))$('ktest').onclick=testeKI}
function liesKI(){const uf=$('kurl');if(uf&&FASSUNG==='homedroid'&&location.protocol.startsWith('http')&&/:8090\b/.test(uf.value)){uf.value='';const o=$('kerg');if(o){o.className='';o.textContent='Die Adresse mit Port 8090 habe ich entfernt. Das Feld bleibt leer, die App leitet selbst weiter.'}}const v=(i,k)=>{if($(i))ki[k]=$(i).value};v('kkey','key');v('kurl','url');v('kmod','modell');if($('kzl'))ki.zeilen=+$('kzl').value;if($('klive'))ki.live=$('klive').checked;kiSichern()}
fi.addEventListener('change',e=>{if(fart!=='ki')return;liesKI();if(e.target.id==='kart'){ki.art=e.target.value;kiMeld='';kiSichern();malKI()}});
fi.addEventListener('input',e=>{if(fart==='ki'&&e.target.type==='range')e.target.nextElementSibling.textContent=e.target.value});
async function testeKI(){liesKI();await new Promise(r=>setTimeout(r,20));const o=$('kerg'),t0=performance.now();let t1=0;o.className='';o.textContent='Teste …';try{const t=await frageKI('Schreibe drei kurze, fröhliche Sätze auf Deutsch über ein kleines Dorf.',{max:120,onText:()=>{t1||=performance.now();o.textContent='Die KI antwortet …'}}),e=performance.now(),ges=Math.max(.1,(e-(t1||t0))/1000),tk=t.length/3.6;
  o.textContent=`Verbindung steht. Erste Antwort nach ${((t1||e)-t0)/1000<10?(((t1||e)-t0)/1000).toFixed(1).replace('.',','):Math.round(((t1||e)-t0)/1000)} Sekunden${ki.art==='homedroid'&&ges>.4?`, danach etwa ${Math.round(tk/ges)} Tokens pro Sekunde`:''}. Die KI schreibt: ${putz(t).slice(0,220)}`}catch(e){o.className='warn';o.textContent=e.klar||'Der Test wurde unterbrochen.'}}

/* ---------- Die KI erfindet im Hintergrund ---------- */
let ideenLaeuft=false,ideenMeld='',ideenPech=0,ideenPause=0;
async function holeIdeen(gefragt){if(ideenLaeuft||kiLaeuft||ki.art==='aus')return;ideenLaeuft=true;ideenMeld='';if(gefragt)malUI(true);const welt_=w;
 try{const ge=!gefragt&&w.gesetze.find(g=>!g.txt&&!GES[g.k].ew);
  if(ge&&w.ideen.filter(e=>e.q==='ki').length>1){const t=putz(ohneDenken(await frageKI(promptGesetz(w,ge.k),{max:110})).split('\n').find(z=>z.trim().length>12)||'');if(w===welt_&&t.length>12)ge.txt=t.slice(0,220)}
  else{const l=leseErf(w,await frageKI(promptErf(w),{max:330}));if(w!==welt_)return;let n=0;for(const e of l){const x=pruefeErf(w,e);if(!x)continue;const i=w.ideen.findIndex(o=>o.q!=='ki'&&o.fo<.1);if(i>=0)w.ideen.splice(i,1);if(w.ideen.length<6){w.ideen.push(x);n++}}if(!n)throw kiFehler('Die KI hat keine brauchbare Idee geliefert.')}ideenPech=0}
 catch(e){if(e&&e.klar){ideenPech++;ideenPause=performance.now()+Math.min(6,ideenPech)*60000;if(gefragt||ideenPech>2)ideenMeld=e.klar}}finally{ideenLaeuft=false;if(gefragt)malUI(true)}}
let hgPause=0; // Abstand zwischen Anfragen im Hintergrund, damit das Handy zwischendurch Luft hat
setInterval(()=>{const t=performance.now();if(!w||document.hidden||pause||!tempo||!ki.auto||ki.art==='claude'||ki.art==='aus'||kiLaeuft)return;const p=t>planPause&&offenerPlan();if(p)return void planAnpassen(...p);
 if(t<ideenPause||t<hgPause)return;if(w.ideen.filter(e=>e.q==='ki').length<2||w.gesetze.some(g=>!g.txt&&!GES[g.k].ew)){hgPause=t+(ki.art==='homedroid'?75000:20000);holeIdeen()}},4000);

/* ---------- Spielstaende: in der Ablage des Artefakts, sonst in diesem Browser ---------- */
let db=null,uid=null,dl=null,plaetze={},cloudFrei=false,cloudLaeuft=false,cloudT=-1,cloudZeit=0,meldung='',verb='Verbinde mit dem Speicher …';
const IDS=['p1','p2','p3','p4','p5'],doc=i=>db.doc(`data/users/${uid}/${i}`),mitZeit=(p,s=12000)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(Error('Zeit')),s))]);
async function packe(s){if(!self.CompressionStream)return'j:'+s;const b=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());let t='';for(let i=0;i<b.length;i+=8192)t+=String.fromCharCode(...b.subarray(i,i+8192));return'g:'+btoa(t)}
async function entpacke(s){if(s.startsWith('j:'))return JSON.parse(s.slice(2));const b=Uint8Array.from(atob(s.slice(2)),c=>c.charCodeAt(0));return JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text())}
async function paket(name){speichern();const t=w.t,k={name,jahr:jahr(w),saison:saison(w),p:w.npc.length,zeit:w.zeit};k.daten=await packe(JSON.stringify(w));return[k,t]}
const pruefe=(i,d)=>d&&typeof d.daten==='string'?{name:sauber(String(d.name||'')),jahr:+d.jahr||0,saison:(+d.saison||0)%4,p:+d.p||0,zeit:+d.zeit||0,daten:d.daten,...(d.teile>0&&d.teile<200?{teile:+d.teile,satz:d.satz==='b'?'b':'a'}:{})}:null;
// Ein Dokument fasst 256 KB. Grosse Doerfer liegen in Teilen daneben, abwechselnd in zwei Saetzen, damit beim Abbruch der alte Stand heil bleibt.
const TEILG=2e5;
async function legeAb(i,k){const{teile,satz,hier,...x}=k,alt=plaetze[i];if(x.daten.length<=TEILG){await mitZeit(doc(i).set(x));return x}
 const s=alt&&alt.satz==='a'?'b':'a',n=Math.ceil(x.daten.length/TEILG);for(let j=0;j<n;j++)await mitZeit(doc(`${i}-${s}${j}`).set({teil:x.daten.slice(j*TEILG,(j+1)*TEILG),zeit:x.zeit}));
 await mitZeit(doc(i).set({...x,daten:'',teile:n,satz:s}));return{...x,teile:n,satz:s}}
async function holeDaten(i,d){if(d.daten||!d.teile)return d.daten;const l=await Promise.all(Array.from({length:d.teile},(_,j)=>mitZeit(doc(`${i}-${d.satz}${j}`).get())));return l.map(s=>{const x=s.data();if(!x||x.zeit!==d.zeit)throw Error('Teil fehlt');return x.teil}).join('')}
async function verbinde(){for(const i of IDS){const d=pruefe(i,lokal(KEY+'-'+i));if(d)plaetze[i]={...d,hier:1}}
 try{const c=window.claude;if(!c?.use)throw 0;c.use('downloads').then(d=>{dl=d;if(fart==='staende')malStaende()}).catch(()=>{});
  const[d,u]=await Promise.all([c.use('db'),c.use('user')]);const id=d&&u?await u.id():null;if(!id)throw 0;db=d;uid=id;await holePlaetze()}catch{if(!uid)db=null;verb=db?'Der gemeinsame Speicher antwortet nicht. Spielstände liegen vorerst nur in diesem Browser.':'Spielstände liegen hier nur in diesem Browser. Zum Umziehen sichere sie als Datei.';if(db)db=null}
 if(fart==='staende')malStaende()}
async function holePlaetze(){const s=await mitZeit(db.collection('data/users/'+uid).get());const c={};s.docs.forEach(d=>{const x=pruefe(d.id,d.data());if(x)c[d.id]=x});
 for(const i of IDS)if(plaetze[i]?.hier&&!c[i]){const{hier,...x}=plaetze[i];try{c[i]=await legeAb(i,x);localStorage.removeItem(KEY+'-'+i)}catch{c[i]=plaetze[i]}}
 plaetze=c;verb='Spielstände liegen bei diesem Artefakt und sind auf allen deinen Geräten verfügbar.';
 const a=c.auto;if(!a||cloudFrei||war&&a.zeit<=(w.zeit||0)+5000){cloudFrei=true;return}
 if(!war&&!fart&&performance.now()<9000){const d=ladeWelt(await entpacke(await holeDaten('auto',a)));if(d){setzeWelt(d);war=true;cloudFrei=true;speichern();sage(`Dein Dorf von einem anderen Gerät: Jahr ${jahr(w)}, ${w.npc.length} Menschen.`,7)}return}
 offen=a;if(!fart)frageNeuer()}
let offen=null;
function frageNeuer(){const a=offen;offen=null;auf('Zwei Stände gefunden','frage');fi.innerHTML=`<p style="margin-top:14px">Auf einem anderen Gerät hast du zuletzt am ${datum(a.zeit)} gespielt: <b>Jahr ${a.jahr}, ${a.p} Menschen</b>.</p><p style="margin-top:10px">Hier läuft: <b>Jahr ${jahr(w)}, ${w.npc.length} Menschen</b>.</p><p class="leise" style="margin-top:10px">Spielst du hier weiter, wird der andere Stand auf einen freien Speicherplatz gelegt.</p>`;
 ff.innerHTML='<button class="knopf" id="fhier">Hier weiterspielen</button><button class="knopf voll" id="fdort">Anderen Stand laden</button>';let gewaehlt=false;
 const hier=async()=>{if(gewaehlt)return;gewaehlt=true;const i=IDS.find(i=>!plaetze[i]);if(!i){sage('Kein Platz frei. Der andere Stand bleibt unberührt, dafür wird hier nur im Browser automatisch gespeichert.',10);return}try{plaetze[i]=await legeAb(i,{...a,daten:await holeDaten('auto',a),name:'Anderes Gerät'});cloudFrei=true;sage(`Der andere Stand liegt jetzt auf Platz ${i[1]}.`)}catch{sage('Der andere Stand konnte nicht umgelegt werden und bleibt unberührt.')}};
 beimZu=hier;$('fhier').onclick=zu;$('fdort').onclick=()=>{gewaehlt=true;ladePlatz('auto')}}
let beimZu=null;
async function cloudAuto(){if(!db||!cloudFrei||cloudLaeuft||w.t===cloudT)return;cloudLaeuft=true;try{const[k,t]=await paket('Automatisch');plaetze.auto=await legeAb('auto',k);cloudT=t}catch{}cloudLaeuft=false}
setInterval(cloudAuto,60000);
async function sichere(i,name){const[k]=await paket(name);if(db)plaetze[i]=await legeAb(i,k);else{localStorage.setItem(KEY+'-'+i,JSON.stringify(k));plaetze[i]={...k,hier:1}}}
async function ladePlatz(i){try{let r=plaetze[i];if(db&&!r?.hier){const s=await mitZeit(doc(i).get());r=pruefe(i,s.data())}const d=r&&ladeWelt(await entpacke(r.daten||await holeDaten(i,r)));if(!d)throw 0;if(fart)zu();setzeWelt(d);war=true;cloudFrei=true;speichern();sage(`Geladen: ${r.name}, Jahr ${jahr(w)}.`)}catch{melde('Dieser Spielstand lässt sich nicht laden.')}}
function melde(t){meldung=t;if(fart==='staende')malStaende();else sage(t)}
const datum=z=>new Date(z).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
function oeffneStaende(){meldung='';auf('Spielstände','staende');fi.innerHTML='';malStaende()}
$('standknopf').onclick=oeffneStaende;
function malStaende(){const nm=$('sname')?$('sname').value:`Dorf im Jahr ${jahr(w)}`,y=fi.scrollTop,knopf=(a,i,t,fr)=>`<button data-s="${a}" data-i="${i}">${klickFest===a+i?fr:t}</button>`;
 const A=lokal(KEY),auto=plaetze.auto||(A&&A.zeit?{name:'Automatisch',jahr:(A.t/TPY|0)+1,saison:(A.t/TPD|0)%4,p:A.npc.length,zeit:A.zeit,nurLokal:1}:null);
 const zeile=(d,i,t)=>`<div class="platz"><b>${t}${d?': '+d.name:''}</b><br>${d?`<span class="leise">Jahr ${d.jahr}, ${ZEITEN[d.saison]}, ${d.p} Menschen. Gespeichert am ${datum(d.zeit)}${d.hier&&db?', nur in diesem Browser':''}.</span>`:'<span class="leise">Leer</span>'}<div class="chips">${d&&!d.nurLokal?knopf('laden',i,'Laden','Laden? Jetziges Dorf geht verloren'):''}${i==='auto'?'':d?knopf('sichern',i,'Überschreiben','Wirklich überschreiben?')+knopf('weg',i,'Löschen','Wirklich löschen?'):knopf('sichern',i,'Hier speichern','')}</div></div>`;
 fi.innerHTML=`<p style="margin-top:12px">Jetzt: Jahr ${jahr(w)}, ${ZEITEN[saison(w)]}, ${w.npc.length} Menschen.</p>${meldung?`<p class="warn" role="status">${meldung}</p>`:''}
 <h3>Speichern unter</h3><input id="sname" maxlength="30" autocomplete="off" aria-label="Name des Spielstands"><h3>Speicherplätze</h3>${IDS.map((i,x)=>zeile(plaetze[i],i,'Platz '+(x+1))).join('')}${auto?zeile({...auto,name:''},'auto','Automatischer Stand').replace('Stand: <','Stand<'):''}
 <p class="leise" style="margin-top:10px">${verb}</p>
 <h3>Datei</h3><div class="chips">${dl||FASSUNG!=='artefakt'?'<button data-s="export" data-i="">Als Datei sichern</button>':''}<button data-s="import" data-i="">Datei laden</button></div><input type="file" id="sdatei" accept=".json,application/json" hidden>${dl||FASSUNG!=='artefakt'?'':'<p class="leise">Sichern als Datei ist in dieser Ansicht nicht verfügbar.</p>'}`;$('sname').value=nm;fi.scrollTop=y}
let beschaeftigt=false;
fi.addEventListener('click',async e=>{
 if(fart==='editor'){const b=e.target.closest('button');if(!b)return;lies();if(b.id==='zplus'){const f=erlaubteZiele(w,N(w,edId),ed.alter).find(k=>!ed.ziele.some(z=>z.k===k));if(f)ed.ziele.push(neuZ(f))}
  if(b.id==='zeigen')ed.ziele.push({k:'eigen',txt:'',teile:[],i:0,erg:null,ende:null,note:'',seit:w.t});if(b.dataset.ez)return eigenKlick(b);
  if(b.dataset.hoch){const i=+b.dataset.hoch;[ed.ziele[i-1],ed.ziele[i]]=[ed.ziele[i],ed.ziele[i-1]]}if(b.dataset.weg)ed.ziele.splice(+b.dataset.weg,1);return malEditor()}
 const b=e.target.closest('[data-s]');if(!b||beschaeftigt)return;const{s,i}=b.dataset;meldung='';
 if(s==='import')return $('sdatei').click();
 if((s==='laden'||s==='weg'||s==='sichern'&&plaetze[i])&&klickFest!==s+i){klickFest=s+i;return malStaende()}
 klickFest=null;beschaeftigt=true;
 try{if(s==='sichern'){const n=sauber($('sname').value).trim()||`Dorf im Jahr ${jahr(w)}`;await sichere(i,n);melde(`Gespeichert auf Platz ${i[1]}.`)}
  if(s==='laden')await ladePlatz(i);
  if(s==='weg'){if(db&&!plaetze[i].hier){const p=plaetze[i];await mitZeit(doc(i).delete());for(let j=0;j<(p.teile||0);j++)for(const s of'ab')await doc(`${i}-${s}${j}`).delete().catch(()=>{})}try{localStorage.removeItem(KEY+'-'+i)}catch{}delete plaetze[i];melde(`Platz ${i[1]} ist leer.`)}
  if(s==='export'){w.zeit=Date.now();const fn=`Goetterdorf-Jahr-${jahr(w)}.json`,dt=JSON.stringify(w);if(dl)await dl.save({filename:fn,data:dt});else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([dt],{type:'application/json'}));a.download=fn;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}melde('Datei gesichert.')}
 }catch(x){melde(x?.code==='declined'?'Nicht gesichert.':s==='export'?'Die Datei konnte nicht gesichert werden.':'Das hat nicht geklappt. Bitte noch einmal versuchen.')}
 beschaeftigt=false});
fi.addEventListener('change',async e=>{if(e.target.id!=='sdatei')return;const f=e.target.files[0];if(!f)return;try{if(f.size>4e7)throw 0;const d=ladeWelt(JSON.parse(await f.text()));if(!d)throw 0;dateiWelt=d;melde('');fi.insertAdjacentHTML('afterbegin',`<div class="zz" style="margin-top:12px"><b>Datei: Jahr ${jahr(d)}, ${d.npc.length} Menschen</b><p>Das jetzige Dorf geht verloren, wenn es nicht gespeichert ist.</p><div class="chips"><button id="dja">Dieses Dorf laden</button><button id="dnein">Abbrechen</button></div></div>`);fi.scrollTop=0;
  $('dja').onclick=()=>{zu();setzeWelt(dateiWelt);war=true;cloudFrei=true;speichern();sage(`Dorf aus Datei geladen: Jahr ${jahr(w)}.`)};$('dnein').onclick=()=>malStaende()}catch{melde('Diese Datei enthält kein gültiges Götterdorf.')}});
let dateiWelt=null;

document.addEventListener('visibilitychange',()=>{if(document.hidden&&w){speichern();cloudAuto()}});addEventListener('pagehide',()=>w&&speichern());
window.claude?.hot?.snapshot?.(()=>w);
window.__dorf={holeIdeen,get uhr(){return uhr},set uhr(v){uhr=v},get w(){return w},set tempo(v){tempo=v},waehle,cam};
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data);}

})();
