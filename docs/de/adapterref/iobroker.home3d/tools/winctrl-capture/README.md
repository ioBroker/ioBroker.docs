---
chapters: {"pages":{"en/adapterref/iobroker.home3d/README.md":{"title":{"en":"ioBroker.home3d"},"content":"en/adapterref/iobroker.home3d/README.md"},"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md":{"title":{"en":"WinCtrl-Screenshot-Helfer für 3D Home"},"content":"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.home3d/tools/winctrl-capture/README.md
title: WinCtrl-Screenshot-Helfer für 3D Home
hash: cH5ZZ/8iHVz0cZIHNk3y4/G6/NYV60yv5hdYH5pto/U=
---
# WinCtrl-Screenshot-Helfer für 3D Home

TypeScript-Helfer für Windows. Electron nimmt den vom Benutzer ausgewählten Bildschirm auf.
WinCtrl sendet über ein kleines Node-Programm eine authentifizierte Anfrage an den Tray-Helfer
(Windows-Named-Pipe, kein offener Netzwerkport). Das JPEG wird ausschließlich an die konfigurierte
ioBroker-simple-api-Instanz übertragen. Es werden weder Video noch Ton aufgezeichnet.

## Installation und Start

Voraussetzung: Node.js >= 22.19, eine laufende simple-api-Instanz sowie ein beschreibbarer String-Datenpunkt
unter `0_userdata.0`, beispielsweise `0_userdata.0.home3d.pcScreenshot`.
Für diesen Datenpunkt keine History-Aufzeichnung aktivieren, sofern nur das aktuelle Bild gespeichert werden soll.

Im Ordner `tools/winctrl-capture`:

```text
npm ci
npm run install:runtime
npm run build
```

`.local/config.json` anhand von `config.example.json` anlegen und die tatsächliche simple-api-Adresse eintragen.
Die Konfiguration gehört in diesen Helferordner, damit auch das von WinCtrl gestartete Programm sie lesen kann.
Laufzeitdateien, Bildschirmfreigabe und der lokale IPC-Schlüssel sind von Git ausgeschlossen.
Die ausgelieferte Version unterstützt eine vorhandene simple-api-Instanz ohne Anmeldung; eine bestehende
Authentifizierung nicht dafür abschalten.

```text
npm run setup
npm start
```

Die sichtbare Auswahl gibt genau einen Bildschirm frei. Anschließend bleibt der Helfer im Windows-Infobereich.
Über sein Menü kann man ihn beenden oder optional **Mit Windows starten** einschalten (anfangs aus).
Zum Wechseln des Bildschirms zuerst den laufenden Helfer beenden und `npm run setup` erneut öffnen.
Nach Windows-Neustart muss der Helfer erneut gestartet werden, falls der optionale Autostart ausgeschaltet ist.

## WinCtrl-Aktion

Eine Aktion mit dem Trigger `/home3d/screenshot` anlegen:

1. **Programm starten**: `"C:\Program Files\nodejs\node.exe" "ABSOLUTER-PROJEKTPFAD\tools\winctrl-capture\dist\launch.js"`.
2. **Warten**: 10 Sekunden. Das gibt dem Anfrageprogramm Zeit, seine Antwort zu erhalten.

WinCtrl startet nicht Electron direkt: Programme aus dem Windows-Companion können eine andere Laufzeitumgebung
und Dateisicht haben. Der regulär gestartete Tray-Helfer erledigt deshalb die Aufnahme; `launch.js` fordert sie nur an.
Die bestehende WinCtrl-Freigabe für gefährliche Aktionen und die WinCtrl-Zugangsdaten werden nicht verändert.

## 3D-Monitor

Beim Möbel **Computerbildschirm · WinCtrl** die WinCtrl-Verbindung, `command`, `status` und den
**Screenshot-Datenpunkt** verknüpfen. Den Screenshot-Trigger `/home3d/screenshot` eintragen und
**Screenshot alle 60 Sekunden anfordern** aktivieren.

Die Abfrage läuft bei sichtbarer geöffneter 3D-Ansicht und pausiert bei laufenden WinCtrl-Befehlen, offline oder
im Nur-Lesen-/Zeitreise-Modus. Der Helfer akzeptiert höchstens eine Aufnahme alle 55 Sekunden und bearbeitet
nur eine Anfrage gleichzeitig. Das letzte erfolgreiche Bild bleibt auf dem Bildschirm erhalten.
Zum Beenden genügt der Screenshot-Schalter am 3D-Monitor oder **Aufnahmen beenden** im Infobereich.

## Diagnostizieren

- `.local/status.json`: Zeitpunkt und Ergebnis der letzten Aufnahme; keine Bilddaten.
- `.local/launcher.json`: Ergebnis der letzten Anfrage aus WinCtrl.
- `npm run capture`: eine einzelne Aufnahme anfordern; der Tray-Helfer muss bereits laufen.

Windows-Sicherheit bleibt aktiv. Es sind keine Virenschutz-Ausnahmen, keine PowerShell-Aufnahme und keine
Änderungen an Firewall oder WinCtrl-Authentifizierung erforderlich.