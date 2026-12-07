# Lumen Website

Website von Lumen, veröffentlicht mit GitHub Pages: <https://lumen-ink.github.io/> (Branch `main`).

Statisches HTML/CSS mit wenig JavaScript, ohne Build: `index.html` per Doppelklick öffnen.

## Aufbau
| Pfad | Inhalt |
|---|---|
| `index.html`, `launcher.html`, `telefon.html`, `tastatur.html` | Seiten auf Deutsch |
| `en/` | dieselben Seiten auf Englisch |
| `assets/css/style.css` | gesamtes Design |
| `assets/js/downloads.js` | Download-Angaben (einzige Stelle) |
| `assets/js/lumen.js` | Uhr-Zeichnung, Anzeige der Downloads, Theme-Wahl |
| `assets/fonts/` | Archivo Black und Lizenztext (SIL OFL 1.1) |
| `assets/img/lumen.svg` | App-Zeichen |
| `LICENSE`, `NOTICE` | Lizenz des Website-Codes |

## Downloads eintragen
Alles steht in `assets/js/downloads.js`, je Produkt (`launcher`, `telefon`):

| Feld | Inhalt |
|---|---|
| `url` | `https://github.com/Lumen-Ink/<repo>/releases/download/<tag>/<datei>.apk` |
| `prerelease` | `true` zeigt „Vorabversion“ |
| `file` | Dateiname, genau wie am Ende der `url` |
| `sha256` | SHA-256 der Datei (64 Hex-Zeichen) |

Der Knopf lädt die APK direkt und erscheint auf allen Seiten in beiden Sprachen. Andere Adressen werden
nicht angezeigt: Dann bleibt „bald verfügbar“, ebenso ohne JavaScript. Tag und Dateiname dürfen nur
Buchstaben, Ziffern, `.`, `_`, `-` und `+` enthalten.

## Lizenz
Der Website-Code steht unter der Apache License 2.0 (`LICENSE`, `NOTICE`). Die Schrift Archivo Black
bleibt unter der SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).

## Erweitern
- Neue Seite: in beiden Sprachen anlegen und Menü-Eintrag in **allen** Seiten ergänzen (Kopf und Fuß stehen ohne Build in jeder Datei).
- Neue Sprache: `en/` als Vorlage in neuen Unterordner kopieren, `lang` setzen, Sprachlinks im Kopf ergänzen
  und die Texte in `assets/js/lumen.js` hinzufügen.

## Regeln
Nur belegte Aussagen, keine externen Ressourcen, keine Screenshots vom Handy.
