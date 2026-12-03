---
chapters: {"pages":{"en/adapterref/iobroker.vis-screensaver/README.md":{"title":{"en":"ioBroker.vis-screensaver"},"content":"en/adapterref/iobroker.vis-screensaver/README.md"},"en/adapterref/iobroker.vis-screensaver/README-DE.md":{"title":{"en":"ioBroker.vis-screensaver"},"content":"en/adapterref/iobroker.vis-screensaver/README-DE.md"},"en/adapterref/iobroker.vis-screensaver/LICENSE-DE.md":{"title":{"en":"MIT-Lizenz (deutsche Übersetzung)"},"content":"en/adapterref/iobroker.vis-screensaver/LICENSE-DE.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.vis-screensaver/README-DE.md
title: ioBroker.vis-screensaver
hash: JVSCdOElBMR7YSFQB6Z49YcrAMazTxTmnXHjTvUEr0M=
---
# ioBroker.vis-screensaver

🇬🇧 [Englische Version: README.md](/#/adapters/vis-screensaver)

[<img src="admin/spende.svg" alt="Kaffee spenden" height="22">](https://www.paypal.me/SteinchenIO)

Bildschirmschoner mit eigenen Fotos für Wandtablets und Kiosk-Displays mit ioBroker/vis.
Nach einer einstellbaren Leerlaufzeit blendet er Bilder aus einem ioBroker-Ordner weich ineinander über. Ein Tipp beendet ihn, ohne dass darunter etwas ausgelöst wird.

## Einstellungen (Admin → Instanz)

| Einstellung            | Bedeutung                                                                                                                                                                    | Standard          |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Zeit bis zum Start     | Sekunden ohne Bedienung, bis der Schoner startet                                                                                                                             | 180               |
| Anzeigedauer je Bild   | Sekunden, die jedes Bild zu sehen ist (inklusive Überblendung)                                                                                                               | 20                |
| Dauer der Überblendung | Sekunden für die weiche Überblendung (muss mindestens 1 s kürzer sein als die Anzeigedauer)                                                                                  | 2                 |
| Bilderordner           | Ordner im ioBroker-Dateispeicher in der Form `Bereich/Unterordner`, z. B. `vis.0/slideshow` oder `0_userdata.0/slideshow`; mehrere mit Komma. Es wird nur eine Ebene gelesen | `vis.0/slideshow` |
| Zufällige Reihenfolge  | mischt die Bilder, ohne dasselbe Bild zweimal hintereinander                                                                                                                 | an                |
| Bildanpassung          | Bildschirm füllen (zuschneiden) oder ganzes Bild zeigen                                                                                                                      | füllen            |
| Langsamer Zoom         | sanfte Bewegung im Bild (Ken Burns)                                                                                                                                          | an                |
| Uhr anzeigen           | Uhrzeit und Datum unten links                                                                                                                                                | an                |
| Ordner neu einlesen    | alle n Minuten werden neue Bilder erkannt; 0 = nur beim Start der Instanz                                                                                                    | 10                |
| Bildgröße prüfen       | meldet zu große Bilder im Log                                                                                                                                                | an                |
| Auflösung prüfen       | öffnet jedes Bild, um die Auflösung zu lesen. Ausschalten spart Speicher: Die Dateigröße wird weiter geprüft, die Auflösung nicht                                            | an                |

## Objekte

- `vis-screensaver.0.control.enabled` schaltet den Schoner ein und aus (bleibt nach Neustart erhalten)
- `vis-screensaver.0.control.start` und `.stop` starten oder beenden ihn auf allen offenen Seiten (Button-Wert `true`)
- `vis-screensaver.0.info.imageCount`, `.oversizedCount`, `.imageReport`, `.lastScan`

## Einbinden

Der Schoner ist ein Skript, das die Seite selbst lädt. Es gibt drei Wege:

### 1. vis 1, für alle Ansichten (empfohlen)

Im Editor rechts den Reiter **Skripte** öffnen und diese Zeile eintragen:

```javascript
(function(){var s=document.createElement('script');s.src='/vis-screensaver/screensaver.js';document.head.appendChild(s);})();
```

Das gilt für das ganze Projekt. Ein alter Schoner-Code in diesem Reiter muss vorher raus, sonst laufen zwei. Danach die Ansicht im Betrieb (nicht im Editor) mit Strg+F5 neu laden. Im Editor startet der Schoner nie.

### 2. vis 1, Widget

Nach der Installation startet vis einmal neu (macht der Adapter selbst). Im Editor in „Widget einfügen“ den Satz `screensaver` wählen und **Bildschirmschoner** auf eine Ansicht ziehen. Es lädt das Skript, zeigt den Status und startet den Schoner per Tipp. Langer Druck (0,8 s) schaltet ihn ein oder aus. Im Feld „Schalter-State“ steht `vis-screensaver.0.control.enabled`. Das Widget braucht man nur, wenn man die Kachel haben will. Das Skript läuft auch ohne.

### 3. Eigenes HTML (z. B. Desktop-Menü)

Vor `</body>` einfügen:

```html
<script src="/vis-screensaver/screensaver.js"></script>
```

### Beispielansicht für vis 1

Die Datei [`examples/vis-view-screensaver-demo.json`](https://github.com/SteinchenIO/ioBroker.vis-screensaver/blob/main/examples/vis-view-screensaver-demo.json) ist eine fertige vis-1-Ansicht mit der Kachel, einer An/Aus-Lampe für `control.enabled` und dem Knopf „Schoner starten“ sowie drei Zeilen mit den Werten aus `info` (Bilder gefunden, zu groß, letztes Einlesen). Im Editor im Reiter **Views** die Ansicht importieren und den Dateiinhalt einfügen. Sie enthält nur die Bedienelemente des Schoners.

### Steuerung aus eigenem Code

```javascript
IoBScreensaver.start();     // sofort starten
IoBScreensaver.stop();      // beenden, Leerlaufzeit neu starten
IoBScreensaver.reload();    // Einstellungen neu laden
IoBScreensaver.isActive();  // true, solange der Schoner läuft
```

Bei eingebetteten Seiten (z. B. Lyrion im Rahmen), in denen Tippen die Seite nicht erreicht:

```javascript
IoBScreensaver.blockWhile(function () { return rahmenIstOffen; });
```

Die Funktion verhindert den Start, solange sie `true` liefert.

Hat das Desktop-Menü einen eigenen Schoner (`CONFIG.saver`), dort `enabled:false` setzen.

## Bilder: Strategie

- **Zielgröße:** Das Waveshare-Display hat 1280 × 800 (16:10). Mit dem Zoom braucht ein Bild bis zu 10 % Reserve, also **1600 × 1000** Pixel. Mehr bringt nichts, kostet aber Speicher und Ruckler auf dem Raspberry Pi.
- **Format:** JPEG, Qualität 80–85, möglichst unter 1,5 MB, im Normalfall unter 400 KB.
- **Verkleinern:** In den Instanz-Einstellungen unter „Bilder“ auf das Bild **Foto-Werkzeug öffnen** klicken. Es öffnet sich in einem neuen Tab; blockiert dein Browser Popups für die Admin-Adresse, öffnet es sich stattdessen im selben Tab, erlaube dort also Popups oder speichere vorher deine Einstellungen (alternativ `http://<ioBroker-IP>:8081/files/vis-screensaver.admin/tools/resize.html`), Fotos hineinziehen, ZIP laden. Alles läuft im Browser; die Handy-Drehung (EXIF) wird beachtet, Dateinamen werden bereinigt.
- **Personenerkennung (optional):** Das Foto-Werkzeug kann Personen finden und darauf zuschneiden, statt aus der Mitte zu schneiden. Den Ausschnitt kann man auch von Hand verschieben („Ausschnitt verschieben“). Die Erkennung läuft im Browser, die Fotos bleiben auf dem Rechner. Sie braucht vier Dateien (zusammen etwa 22 MB), die **nicht** zum Adapter gehören, damit Updates klein bleiben.
  Einmal in den Adaptereinstellungen unter **Personenerkennung** mit dem Knopf „Personenerkennung installieren (ca. 22 MB)“ installieren. Der Adapter lädt die Dateien einmal (Modell von Google, Bibliothek von jsDelivr), prüft die Prüfsummen und legt sie im eigenen Dateispeicher ab. Bei Adapter-Updates werden sie nicht erneut geladen. Hast du mehrere Instanzen, nutzt das Foto-Werkzeug immer die Dateien aus Instanz 0 (`vis-screensaver.0`). Nur dort muss die Erkennung installiert werden; „Status prüfen“ zeigt bei anderen Instanzen auch, ob sie in Instanz 0 vorhanden ist. Ohne sie schneidet das Werkzeug aus der Mitte zu und weist unter „Bildausschnitt“ darauf hin.
- **Hochladen:** Admin → **Dateien** → Ordner `vis.0/slideshow` → entpackte Bilder ins Fenster ziehen.
- **Kontrolle:** Der Adapter prüft die Bilder ohne sie zu dekodieren. Was über „Maximale Dateigröße“ oder „Maximale Megapixel“ liegt, steht im Log und in `info.imageReport`. Bilder werden trotzdem gezeigt.
- Hochformatbilder: Bei „Bildschirm füllen“ werden sie stark beschnitten. Dafür „Ganzes Bild zeigen“ wählen oder sie im Werkzeug mit „Einpassen“ vorbereiten.

## Installation

Voraussetzungen: Node.js 22 oder neuer, js-controller 6.0.11 oder neuer, Admin 7.6.20 oder neuer.

Den Adapter im Reiter **Adapter** der ioBroker-Admin-Oberfläche installieren. Danach unter **Instanzen** prüfen, ob `vis-screensaver.0` vorhanden ist, und die Instanz anlegen, falls nicht. Anschließend in den Instanz-Einstellungen Bilderordner und Zeiten eintragen. Wie du den Schoner in vis oder eine eigene Seite einbindest, steht unter „Einbinden“.

### Aktualisieren

Den Adapter im Reiter **Adapter** wie jeden anderen aktualisieren. Die Instanz-Einstellungen bleiben erhalten. Der Adapter startet dabei vis einmal neu, damit das Widget erkannt wird.

## Unterstützen

Gefällt dir der Adapter? Über [PayPal.me/SteinchenIO](https://www.paypal.me/SteinchenIO) kannst du die Weiterentwicklung mit einer kleinen Spende unterstützen. Der Adapter bleibt in jedem Fall kostenlos.

## Lizenz

Der Adapter steht unter der **MIT-Lizenz**. Maßgeblich ist der englische Originaltext in [LICENSE](https://github.com/SteinchenIO/ioBroker.vis-screensaver/blob/main/LICENSE). Die folgende deutsche Fassung ist eine unverbindliche Übersetzung (auch als Datei: [LICENSE-DE.md](/#/docs/adapterref/iobroker.vis-screensaver/LICENSE-DE.md)).

Copyright (c) 2026 SteinchenIO <git@felz.de>

Hiermit wird unentgeltlich jeder Person, die eine Kopie der Software und der zugehörigen Dokumentationsdateien (die „Software“) erhält, die Erlaubnis erteilt, uneingeschränkt mit der Software zu verfahren. Dies umfasst insbesondere das Recht, die Software zu nutzen, zu kopieren, zu verändern, zusammenzuführen, zu veröffentlichen, zu verbreiten, zu unterlizenzieren und/oder zu verkaufen, und Personen, denen die Software bereitgestellt wird, dies ebenfalls zu gestatten, unter den folgenden Bedingungen:

Der obige Urheberrechtsvermerk und dieser Erlaubnisvermerk sind in allen Kopien oder wesentlichen Teilen der Software beizufügen.

DIE SOFTWARE WIRD OHNE JEDE AUSDRÜCKLICHE ODER IMPLIZIERTE GARANTIE BEREITGESTELLT, EINSCHLIESSLICH DER GARANTIE ZUR BENUTZUNG FÜR DEN VORGESEHENEN ODER EINEN BESTIMMTEN ZWECK SOWIE JEGLICHER RECHTSVERLETZUNG, JEDOCH NICHT DARAUF BESCHRÄNKT. IN KEINEM FALL SIND DIE AUTOREN ODER COPYRIGHTINHABER FÜR JEGLICHEN SCHADEN ODER SONSTIGE ANSPRÜCHE HAFTBAR ZU MACHEN, OB INFOLGE DER ERFÜLLUNG EINES VERTRAGES, EINES DELIKTES ODER ANDERS IM ZUSAMMENHANG MIT DER SOFTWARE ODER SONSTIGER VERWENDUNG DER SOFTWARE ENTSTANDEN.