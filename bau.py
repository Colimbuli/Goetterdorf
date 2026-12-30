"""Baut Goetterdorf aus quellen/. Aufruf: python3 bau.py

goetterdorf.js                Spiel fuer Perchance, wird ueber GitHub Pages geladen
aus/artefakt.html             Fassung fuer Claude
aus/goetterdorf-homedroid.zip Fassung fuer Homedroid
aus/sim_all.js                nur die Simulation, fuer tests/
"""
import json, os, re, zipfile
os.chdir(os.path.dirname(os.path.abspath(__file__)))
os.makedirs('aus', exist_ok=True)
lies = lambda f: open(f, encoding='utf8').read()
q = lambda f: lies('quellen/' + f)
def schreib(f, t):
    open(f, 'w', encoding='utf8', newline='\n').write(t)
    print(f, len(t), 'Zeichen')

ANKER = '\nif(typeof module'
kopf = q('kopf.html')
sim = q('karte.js') + q('welt.js') + q('erf.js') + q('recht.js') + q('sim.js').replace(ANKER, '\n' + q('ziele.js') + q('markt.js') + q('formen.js') + q('verkehr.js') + ANKER, 1)
schreib('aus/sim_all.js', sim)
ohne_export = re.sub(r'\nif\(typeof module.*?\n', '\n', sim)
ENDE = '</script></body></html>\n'
def js(fassung):
    return ohne_export + q('ki.js').replace("const FASSUNG='artefakt'", f"const FASSUNG='{fassung}'") + q('farben.js') + q('wesen.js') + q('bauform.js') + q('fahrzeug.js') + q('ui.js').split('</script></body></html>')[0]
assert '</script' not in js('x').lower()

schreib('aus/artefakt.html', kopf + js('artefakt') + ENDE)

ohne = re.sub(r'<link rel="artifact-thumbnail".*?>\n', '', kopf)
ohne = re.sub(r'<meta name="claude:search".*?>\n', '', ohne)
with zipfile.ZipFile('aus/goetterdorf-homedroid.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for f in ('package.json', 'server.js', 'ANLEITUNG.txt'):
        z.write('homedroid/' + f, f)
    z.writestr('index.html', ohne + js('homedroid') + ENDE)

css = '\n'.join(re.findall(r'<style>(.*?)</style>', kopf, re.S))
body = re.sub(r'<style>.*?</style>', '', kopf.split('<body>')[1].rsplit('<script>', 1)[0], flags=re.S).strip()
text = lambda s: json.dumps(s, ensure_ascii=False)
schreib('goetterdorf.js', f"""/* Goetterdorf. Erzeugt von bau.py, bitte nur quellen/ aendern. */
(()=>{{
document.title='Götterdorf';
{{if(!document.querySelector('meta[name=viewport]')){{const m=document.createElement('meta');m.name='viewport';m.content='width=device-width,initial-scale=1';document.head.append(m)}}
const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;700&family=Pixelify+Sans:wght@500;700&display=swap';document.head.append(l);
const s=document.createElement('style');s.textContent={text(css)};document.head.append(s);
document.body.insertAdjacentHTML('beforeend',{text(body)});}}
{js('perchance')}
}})();
""")
