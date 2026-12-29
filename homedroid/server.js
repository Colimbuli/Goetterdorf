// Götterdorf für Homedroid. Liefert das Spiel aus und reicht KI-Anfragen an Homedroid weiter.
// Nötig, weil Homedroid auf Port 8090 keine direkten Anfragen aus dem Browser zulässt.
//
// Umgebungsvariablen (alle optional):
//   KI_SCHLUESSEL  Schlüssel aus Homedroid. Ist er gesetzt, kann jeder in deinem Netz, der diese
//                  Seite erreicht, die KI nutzen. Leer lassen und im Spiel eintragen ist strenger.
//   KI_ADRESSE     Standard: http://127.0.0.1:8090
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000, HOST = process.env.HOST || '0.0.0.0';
const KEY = (process.env.KI_SCHLUESSEL || '').trim(), ZIEL = new URL(process.env.KI_ADRESSE || 'http://127.0.0.1:8090');
const ERLAUBT = { '/v1/models': 'GET', '/v1/chat/completions': 'POST' };

const fehler = (res, code, text) => { if (!res.headersSent) res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ error: text })); };

http.createServer((req, res) => {
  const pfad = req.url.split('?')[0];
  if (pfad === '/' || pfad === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    return fs.createReadStream(path.join(__dirname, 'index.html')).pipe(res);
  }
  if (!ERLAUBT[pfad]) return fehler(res, 404, 'Nicht gefunden');
  if (req.method !== ERLAUBT[pfad]) return fehler(res, 405, 'Methode nicht erlaubt');
  // Andere Webseiten sollen die KI nicht über deinen Browser benutzen können.
  if (req.headers.origin && req.headers.origin.replace(/^https?:\/\//, '') !== req.headers.host) return fehler(res, 403, 'Fremde Seite');

  const teile = []; let groesse = 0;
  req.on('data', d => { groesse += d.length; if (groesse > 200000) { fehler(res, 413, 'Anfrage zu groß'); req.destroy(); } else teile.push(d); });
  req.on('end', () => {
    const inhalt = Buffer.concat(teile), kopf = { 'Content-Type': 'application/json', 'Content-Length': inhalt.length };
    const auth = req.headers.authorization || (KEY && 'Bearer ' + KEY); if (auth) kopf.Authorization = auth;
    const weiter = http.request({ hostname: ZIEL.hostname, port: ZIEL.port || 80, path: pfad, method: req.method, headers: kopf }, r => {
      res.writeHead(r.statusCode, { 'Content-Type': r.headers['content-type'] || 'application/json', 'Cache-Control': 'no-cache', 'X-Accel-Buffering': 'no' });
      r.pipe(res); r.on('error', () => res.end());
    });
    weiter.on('error', e => fehler(res, 502, 'Homedroid antwortet nicht: ' + e.message));
    res.on('close', () => weiter.destroy()); // Stopp im Spiel beendet auch die Berechnung
    weiter.end(inhalt);
  });
}).listen(PORT, HOST, () => console.log(`Götterdorf läuft auf Port ${PORT}`));
