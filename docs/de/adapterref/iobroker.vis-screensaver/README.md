---
chapters: {"pages":{"en/adapterref/iobroker.vis-screensaver/README.md":{"title":{"en":"ioBroker.vis-screensaver"},"content":"en/adapterref/iobroker.vis-screensaver/README.md"},"en/adapterref/iobroker.vis-screensaver/README-DE.md":{"title":{"en":"ioBroker.vis-screensaver"},"content":"en/adapterref/iobroker.vis-screensaver/README-DE.md"},"en/adapterref/iobroker.vis-screensaver/LICENSE-DE.md":{"title":{"en":"MIT-Lizenz (deutsche Übersetzung)"},"content":"en/adapterref/iobroker.vis-screensaver/LICENSE-DE.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.vis-screensaver/README.md
title: ioBroker.vis-screensaver
hash: 8QguxIE9HtadpDLvTkwLZ1vtaVo4r0dxbRnys+qqJLk=
---
# ioBroker.vis-screensaver

🇩🇪 [Deutsche Version: README-DE.md](/#/docs/adapterref/iobroker.vis-screensaver/README-DE.md)

[<img src="admin/spende.svg" alt="Buy me a coffee" height="22">](https://www.paypal.me/SteinchenIO)

Bildschirmschoner mit eigenen Fotos für Wandtablets und Kiosk-Displays mit ioBroker/vis. Nach einer einstellbaren Leerlaufzeit blendet er Bilder aus einem ioBroker-Ordner weich ineinander über. Ein Tippen beendet ihn, ohne darunterliegende Aktionen auszulösen.

## Einstellungen (Admin → Instanz)

| Einstellung            | Bedeutung                                                                                                                                                                                             | Standard          |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Zeit bis zum Start     | Sekunden ohne Interaktion, bis der Bildschirmschoner startet                                                                                                                                          | 180               |
| Anzeigedauer pro Bild  | Sekunden, die jedes Bild angezeigt wird (inklusive Überblendung)                                                                                                                                      | 20                |
| Dauer der Überblendung | Sekunden für die weiche Überblendung (muss mindestens 1 s kürzer sein als die Anzeigedauer)                                                                                                           | 2                 |
| Bildordner             | Ordner im Dateispeicher von ioBroker in der Form `area/subfolder`, z. B. `vis.0/slideshow` oder `0_userdata.0/slideshow`; mehrere Ordner werden durch Kommas getrennt. Es wird nur eine Ebene gelesen | `vis.0/slideshow` |
| Zufällige Reihenfolge  | Mischt die Bilder und zeigt nie zweimal hintereinander dasselbe Bild                                                                                                                                  | An                |
| Bildanpassung          | Bildschirm füllen (zuschneiden) oder das ganze Bild zeigen                                                                                                                                            | fill              |
| Langsamer Zoom         | Sanfte Bewegung innerhalb des Bildes (Ken Burns)                                                                                                                                                      | An                |
| Uhr anzeigen           | Uhrzeit und Datum unten links                                                                                                                                                                         | An                |
| Ordner neu einlesen    | Neue Bilder werden alle n Minuten erkannt; 0 = nur beim Start der Instanz                                                                                                                             | 10                |
| Bildgröße prüfen       | Meldet zu große Bilder im Log                                                                                                                                                                         | An                |
| Auflösung prüfen       | Öffnet jedes Bild, um seine Auflösung zu lesen. Zum Speicher sparen deaktivieren: Die Dateigröße wird weiterhin geprüft, die Auflösungen nicht                                                        | An                |

## Objekte

- `vis-screensaver.0.control.enabled` schaltet den Bildschirmschoner ein und aus (bleibt nach einem Neustart erhalten)
- `vis-screensaver.0.control.start` und `.stop` starten oder beenden ihn auf allen geöffneten Seiten (Schaltflächenwert `true`)
- `vis-screensaver.0.info.imageCount`, `.oversizedCount`, `.imageReport`, `.lastScan`

## Integration

Der Bildschirmschoner ist ein Skript, das die Seite selbst lädt. Es gibt drei Wege:

### 1. vis 1, für alle Views (empfohlen)

Öffnen Sie im Editor auf der rechten Seite den Reiter **Scripts** und fügen Sie diese Zeile hinzu:

```javascript
(function(){var s=document.createElement('script');s.src='/vis-screensaver/screensaver.js';document.head.appendChild(s);})();
```

Dies gilt für das gesamte Projekt. Entfernen Sie zuvor eventuell vorhandenen alten Bildschirmschoner-Code aus diesem Reiter, sonst laufen zwei. Laden Sie dann die Ansicht im Laufzeitmodus (nicht im Editor) mit Strg+F5 neu. Der Bildschirmschoner startet im Editor nie.

### 2. vis 1, Widget

Nach der Installation startet vis einmal neu (das erledigt der Adapter selbst). Wählen Sie im Editor unter „Widget einfügen“ das Widget-Set `screensaver` und ziehen Sie **Bildschirmschoner** auf eine Ansicht. Es lädt das Skript, zeigt den Status an und startet den Bildschirmschoner beim Tippen. Ein langes Drücken (0,8 s) schaltet ihn ein oder aus. Das Feld „Schaltzustand“ enthält `vis-screensaver.0.control.enabled`. Das Widget benötigen Sie nur, wenn Sie die Kachel möchten. Das Skript funktioniert auch ohne das Widget.

### 3. Eigenes HTML (z. B. ein Desktop-Menü)

Fügen Sie vor `</body>` ein:

```html
<script src="/vis-screensaver/screensaver.js"></script>
```

### Beispielansicht für vis 1

Die Datei [`examples/vis-view-screensaver-demo.json`](https://github.com/SteinchenIO/ioBroker.vis-screensaver/blob/main/examples/vis-view-screensaver-demo.json) ist eine fertige vis-1-Ansicht mit der Kachel, einer Ein-/Aus-Lampe für `control.enabled` und der Schaltfläche „Schoner starten“ sowie drei Zeilen mit den Werten aus `info` (gefundene Bilder, zu groß, letzter Scan). Importieren Sie sie im Editor auf dem Reiter **Views** (Ansicht importieren) und fügen Sie den Dateiinhalt ein. Sie enthält nur die Bedienelemente des Bildschirmschoners.

### Steuerung aus eigenem Code

```javascript
IoBScreensaver.start();     // start immediately
IoBScreensaver.stop();      // end it, restart the idle time
IoBScreensaver.reload();    // reload the settings
IoBScreensaver.isActive();  // true while the screensaver is running
```

Für eingebettete Seiten (z. B. Lyrion in einem Frame), bei denen ein Tippen die äußere Seite nicht erreicht:

```javascript
IoBScreensaver.blockWhile(function () { return frameIsOpen; });
```

Die Funktion verhindert den Start, solange sie `true` zurückgibt. Hat Ihr Desktop-Menü einen eigenen Bildschirmschoner (`CONFIG.saver`), setzen Sie dort `enabled:false`.

## Bilder: Strategie

- **Zielgröße:** Das Waveshare-Display hat 1280 × 800 (16:10). Mit dem Zoom braucht ein Bild bis zu 10 % Reserve, also **1600 × 1000** Pixel. Mehr bringt keinen Vorteil, kostet aber Speicher und verursacht Ruckeln auf einem Raspberry Pi.
- **Format:** JPEG, Qualität 80-85, möglichst unter 1,5 MB, meist unter 400 KB.
- **Verkleinern:** Klicken Sie in den Instanzeinstellungen unter „Bilder“ auf das Bild **Foto-Werkzeug öffnen**. Es öffnet sich in einem neuen Tab; blockiert Ihr Browser Pop-ups für die Admin-Adresse, öffnet es sich stattdessen im selben Tab. Erlauben Sie dann Pop-ups dafür oder speichern Sie Ihre Einstellungen vorher (alternativ `http://<ioBroker-IP>:8081/files/vis-screensaver.admin/tools/resize.html`). Legen Sie Ihre Fotos hinein und laden Sie die ZIP-Datei herunter. Alles läuft im Browser; die Drehung von Handyfotos (EXIF) wird berücksichtigt und die Dateinamen werden bereinigt.
- **Personenerkennung (optional):** Das Foto-Werkzeug kann Personen finden und den Zuschnitt um sie herum setzen, statt aus der Mitte zu schneiden. Den Ausschnitt können Sie auch von Hand verschieben („Ausschnitt verschieben“). Die Erkennung läuft im Browser, die Fotos bleiben auf Ihrem Computer. Sie benötigt vier Dateien (etwa 22 MB), die **nicht** Teil des Adapters sind, damit Updates klein bleiben. Installieren Sie sie einmalig in den Adaptereinstellungen unter **Personenerkennung** mit der Schaltfläche „Personenerkennung installieren (etwa 22 MB)“. Der Adapter lädt die Dateien einmalig herunter (Modell von Google, Bibliothek von jsDelivr), prüft deren Prüfsummen und speichert sie in seinem eigenen Dateispeicher, sodass Adapter-Updates sie nicht erneut herunterladen. Bei mehreren Instanzen verwendet das Werkzeug immer die Dateien von Instanz 0 (`vis-screensaver.0`). Installieren Sie sie daher nur dort. „Status prüfen“ auf einer anderen Instanz zeigt Ihnen ebenfalls an, ob sie in Instanz 0 vorhanden sind. Ohne sie schneidet das Werkzeug aus der Mitte zu und weist unter „Bildausschnitt“ darauf hin.
- **Hochladen:** Admin → **Dateien** → Ordner `vis.0/slideshow` → die entpackten Bilder in das Fenster ziehen.
- **Prüfung:** Der Adapter prüft die Bilder, ohne sie zu dekodieren. Alles oberhalb von „Maximale Dateigröße“ oder „Maximale Megapixel“ erscheint im Log und in `info.imageReport`. Die Bilder werden trotzdem angezeigt.
- Hochformatige Bilder: Bei „Bildschirm füllen“ werden sie stark beschnitten. Wählen Sie „Ganzes Bild zeigen“ oder bereiten Sie sie im Werkzeug mit „Einpassen“ vor.

## Installation

Voraussetzungen: Node.js 22 oder neuer, js-controller 6.0.11 oder neuer, admin 7.6.20 oder neuer.

Installieren Sie den Adapter auf dem Reiter **Adapter** der ioBroker-Admin-Oberfläche. Prüfen Sie dann unter **Instanzen**, ob `vis-screensaver.0` vorhanden ist, und legen Sie die Instanz an, falls nicht. Geben Sie danach in den Instanzeinstellungen den Bildordner und die Zeiten ein. Wie Sie den Bildschirmschoner in vis oder Ihre eigene Seite einbinden, steht unter „Integration“.

### Aktualisieren

Aktualisieren Sie den Adapter auf dem Tab **Adapter** wie jeden anderen Adapter. Die Einstellungen der Instanz bleiben erhalten. Der Adapter startet vis einmal neu, damit das Widget erkannt wird.

## Unterstützung

Gefällt Ihnen der Adapter? Sie können die Weiterentwicklung mit einer kleinen Spende über [PayPal.me/SteinchenIO](https://www.paypal.me/SteinchenIO) unterstützen. Der Adapter bleibt in jedem Fall kostenlos.

## Changelog

### 0.1.37
- Log messages and messages shown in the admin are now in English, as requested by the repository review. The admin help link opens the English README. Test dependency `@iobroker/testing` updated. No functional change.

### 0.1.36
- Development tooling added: shared ioBroker ESLint configuration with a `lint` script, Dependabot, TypeScript configuration. Admin translations moved to the short file format (`admin/i18n/<lang>.json`). The test workflow now lints the code. No functional change.

### 0.1.35
- Translations added for the names of the adapter's states and channels (ru, pt, nl, fr, it, es, pl, uk, zh-cn), as requested by the repository checker. The adapter now also restarts with VIS 2 (`vis-2` added to `restartAdapters`). `CHANGELOG_OLD.md` is no longer part of the npm package.

### 0.1.34
- News list in `io-package.json` cleaned up (only versions that exist on npm). No functional change.

### 0.1.33
- Releases are published to npm automatically by GitHub Actions (trusted publishing). No functional change. Old changelog entries moved to `CHANGELOG_OLD.md`.

### 0.1.32
- With the image check switched off, `info.oversizedCount` and `info.imageReport` are cleared at start (0 and `[]`), so no old results remain.

### 0.1.31
- New switch "Check resolution". Switched off, the adapter no longer opens every image at start, which saves memory (about 65 MB peak with 170 images of 800 KB each, measured on one Pi). The file size is still checked.

### 0.1.30
- The status check shows whether person detection is installed in instance 0 as well. The photo tool always uses the files of instance 0.

### 0.1.29
- Admin texts moved to translation files (`admin/i18n`).

### 0.1.28
- Admin dialog translated into all 11 languages.

### 0.1.27
- Texts: the photo tool link opens in a new tab (pop-ups must be allowed).

### 0.1.26
- Photo tool: people detection is installed with one button in the adapter settings.

Older entries: see CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 SteinchenIO <git@felz.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.