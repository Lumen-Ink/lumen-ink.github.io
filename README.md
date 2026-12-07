# Lumen Website

Website von Lumen, veröffentlicht mit GitHub Pages: <https://lumen-ink.github.io/> (Branch `main`).

Statisches HTML/CSS mit wenig JavaScript, ohne Build: `index.html` per Doppelklick öffnen.

## Aufbau
| Pfad | Inhalt |
|---|---|
| `index.html`, `launcher.html`, `telefon.html`, `tastatur.html` | Seiten auf Deutsch |
| `en/` | dieselben Seiten auf Englisch |
| `assets/css/style.css` | gesamtes Design |
| `assets/js/downloads.js` | Holt die neueste APK aus den GitHub Releases |
| `assets/js/lumen.js` | Uhr-Zeichnung, Theme-Wahl |
| `assets/fonts/` | Archivo Black und Lizenztext (SIL OFL 1.1) |
| `assets/img/lumen.svg` | App-Zeichen |
| `LICENSE`, `NOTICE` | Lizenz des Website-Codes |

## Downloads
`assets/js/downloads.js` fragt beim Laden die GitHub Releases von `Lumen-Ink/launcher`, `phone` und
`keyboard` ab und verlinkt die APK des neuesten Releases, auch von Vorabversionen. Ein neues Release
braucht nur die angehängte `.apk` (und `SHA256SUMS`), an der Website ist nichts zu ändern.
Ohne JavaScript oder ohne Antwort von GitHub führt der Knopf zur Release-Seite des Repos.

## Lizenz
Der Website-Code steht unter der Apache License 2.0 (`LICENSE`, `NOTICE`). Die Schrift Archivo Black
bleibt unter der SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).

## Erweitern
- Neue Seite: in beiden Sprachen anlegen und Menü-Eintrag in **allen** Seiten ergänzen (Kopf und Fuß stehen ohne Build in jeder Datei).
- Neue Sprache: `en/` als Vorlage in neuen Unterordner kopieren, `lang` setzen, Sprachlinks im Kopf ergänzen
  und die Texte in `assets/js/lumen.js` hinzufügen.

## Regeln
Nur belegte Aussagen, keine externen Ressourcen (Ausnahme: Abfrage der GitHub Releases für die Downloads), keine Screenshots vom Handy.
