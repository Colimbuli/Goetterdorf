# Götterdorf

Sandbox-Götterspiel im Stil alter Handheld-Rollenspiele. Jeder Bewohner entscheidet selbst, das Dorf baut, erfindet und gibt sich Gesetze.

Die Karte hat 184 mal 160 Felder und zwei Nachbarorte. Eine feste Obergrenze für die Einwohnerzahl gibt es nicht: Wasser, Nahrung, Holz, Betten und Bauland begrenzen das Wachstum. In Testläufen pendelte sich das Dorf nach 200 bis 260 Jahren bei 1.200 bis 1.600 Menschen ein.

## Auf Perchance spielen

1. In diesem Repo unter Settings > Pages den Branch `main` und den Ordner `/ (root)` wählen.
2. In Perchance den Inhalt von `perchance-listen.txt` in die Listen und den von `perchance-html.txt` in den HTML-Teil einfügen.

Danach lädt Perchance das Spiel bei jedem Öffnen aus `goetterdorf.js`. Nach einer Änderung genügt es, die Seite neu zu laden, sobald GitHub Pages fertig ist.

`index.html` startet dasselbe Spiel direkt über GitHub Pages, dort ohne KI.

## Aufbau

| Datei | Inhalt |
|---|---|
| `quellen/karte.js` | Karte, Wege, Grundstücke |
| `quellen/welt.js` | Gebäude, Bauen, Rohstoffe, Natur |
| `quellen/erf.js` | Erfindungen aus Berufen, Vergehen |
| `quellen/recht.js` | Gesetze, Rat, Steuern |
| `quellen/sim.js` | Bewohner, Bedürfnisse, Entscheidungen, Spielstände |
| `quellen/ziele.js` | Frei erfundene Lebensziele und neue Berufe |
| `quellen/markt.js` | Waren, Preise, Konsum, Karawane, Kassenbuch |
| `quellen/formen.js` | Bauformen, Epochen, Ausflugsziele, Straßenmöbel |
| `quellen/bauform.js` | Bilder der Bauformen |
| `quellen/verkehr.js` | Fahrzeuge, Strecken, eigene Fuhren |
| `quellen/fahrzeug.js` | Bilder und Wege der Fahrzeuge |
| `quellen/ki.js` | Anfragen an die KI und Anbieter |
| `quellen/farben.js` | Farben je Material, Jahreszeit und Nacht, klassische Ansicht |
| `quellen/wesen.js` | Bilder für Wesen und Bauwerke |
| `quellen/ui.js` | Zeichnen, Bedienung, Seiten, Editor |
| `quellen/kopf.html` | HTML-Gerüst und Gestaltung |
| `homedroid/` | Server und Anleitung für die Homedroid-Fassung |

## Bauen und prüfen

```
python3 bau.py
node tests/langzeit.js 200 4
node tests/ziele.js
node tests/markt.js 160 2
```

`goetterdorf.js` wird von `bau.py` erzeugt. Änderungen gehören nach `quellen/`. Schlüssel und Spielstände liegen nur im Browser, nie in diesem Repo.
