---
chapters: {"pages":{"en/adapterref/iobroker.home3d/README.md":{"title":{"en":"ioBroker.home3d"},"content":"en/adapterref/iobroker.home3d/README.md"},"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md":{"title":{"en":"WinCtrl-Screenshot-Helfer für 3D Home"},"content":"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.home3d/README.md
title: ioBroker.home3d
hash: R+MTH8R7QT0syxapLOwJ9/4kFT++rH3N4sYHU+uXlSI=
---
![Logo](../../../en/adapterref/iobroker.home3d/admin/home3d.svg)

# ioBroker.home3d

3D-Grundrisseditor und Live-Visualisierung für ioBroker. Die Oberfläche läuft vollständig im **Web-Adapter**, ähnlich wie
vis-2: kein eigener Server, kein eigener Port, kein eigener Zugangsschlüssel.

## Verwendung

Nach der Installation:

|                                           | Adresse                                               |
| ----------------------------------------- | ----------------------------------------------------- |
| Oberfläche (3D-Ansicht und Editor)        | `http://<server>:8082/home3d/index.html`              |
| Kiosk (Wandtablet, ohne die Leisten oben) | `http://<server>:8082/home3d/index.html?kiosk`        |
| Nur die 3D-Karte (als iframe in vis)      | `http://<server>:8082/home3d/index.html?view=card`    |
| Ein anderes Projekt (siehe unten)         | `http://<server>:8082/home3d/index.html?project=<id>` |

Die ersten beiden Adressen sind auch im Reiter **Instanzen** verlinkt. Die Instanz hat keine Einstellungen.

**Projekte**: Wie bei vis-2 kann es mehrere Projekte geben (etwa ein Haus und ein Boot), jeweils mit eigenen Grundrissen,
Bildern, 3D-Modellen, Wiederherstellungspunkten, Geräten und Einstellungen. Im Editor öffnet **Projekte** diese Projekte, legt sie an, benennt sie um, dupliziert, löscht, exportiert und importiert sie. `?project=<id>` lässt sich mit den anderen Parametern kombinieren
(`?kiosk&project=boat`, `?view=card&project=boat`); ohne diesen Parameter wird das Standardprojekt geöffnet.

1. **Geräte verbinden** öffnet den ioBroker-Objektbaum. Datenpunkte auswählen und übernehmen.
2. Im **Editor** legen Sie Stockwerke, Räume, Türen und Möbel an und ordnen sie den ioBroker-Räumen zu
   (`enum.rooms.*`).
3. In der **3D-Ansicht** öffnen Sie Räume und steuern Geräte.

### Wie die Daten fließen

- **Anmeldung und Berechtigungen** kommen vom Web-Adapter. Ist dort die Authentifizierung aktiviert, melden Sie sich auf der Anmeldeseite von web an.
- **Werte** werden mit `subscribeState` abonniert, und zwar nur für die Datenpunkte, die Geräten zugeordnet sind. Änderungen kommen sofort als Push an, nicht durch Abfragen.
- **Objekte** werden nur für die zugeordneten Datenpunkte gelesen. Der vollständige Objektbaum wird erst geladen, wenn der Dialog "Geräte verbinden" geöffnet wird, und die Werte dort nur für die sichtbaren Zeilen.
- **Schalten** schreibt mit `ack: false` direkt über den Socket. Typ, Bereich (`min`/`max`) und Schreibberechtigung werden vorher geprüft.
- **Speichern**: Grundrisse, Wiederherstellungspunkte, Bilder und Gerätezuordnungen werden als Dateien im Dateispeicher von ioBroker der Instanz `home3d.0` abgelegt, jedes Projekt in seinem Ordner `home3d.0/<id>/` (das Standardprojekt in
  `home3d.0/default/`):
  - `data.json`: Grundrisse, Zuordnungen, Reihenfolge
  - `history/<plan>.json`: bis zu 30 Wiederherstellungspunkte pro Grundriss
  - `images/<image>.<png|jpg|webp|gif>`: Hintergrundbilder
  - `models/<model>.<glb|gltf|obj|stl>`: eigene 3D-Modelle
  - Exportierte Dateien (Grundrisse, Projekte) landen in `home3d.0/exports/`
- Mehrere Browser gleichzeitig: Änderungen an `data.json` werden mit `subscribeFiles` an alle geöffneten Seiten gemeldet.
  Ein Speichern über einen veralteten Stand wird mit "Anderswo inzwischen gespeichert" abgelehnt.

### Berechtigungen

Der angemeldete Benutzer benötigt Leserechte auf die Objekte und Zustände der zugeordneten Datenpunkte, Schreibrechte auf die Zustände, um sie zu schalten, und Schreibrechte auf Dateien, um Grundrisse zu speichern.

## Computermonitor mit WinCtrl

Im Möbel-Editor wählen Sie den Verbindungsdatenpunkt von WinCtrl und einen beschreibbaren Wake-on-LAN-Datenpunkt aus.
Für **Herunterfahren**, **Neustart** und **drei eigene Schaltflächen** geben Sie den Auslöser genau so ein, wie er in WinCtrl eingerichtet ist.
Die drei eigenen Schaltflächen erhalten eine Beschriftung Ihrer Wahl. Nur Aktionsnamen werden an `winctrl.N.command` übergeben, niemals beliebige Shell-Befehle.
Neustart und Herunterfahren fragen vor der Ausführung nach einer Bestätigung.
Die Windows-Berechtigung zum Herunterfahren wird nicht verändert.

Für das Bild auf dem 3D-Monitor können Sie entweder einen **Screenshot-Datenpunkt** mit einer Bild-URL oder Base64 zuweisen oder eine
Screenshot-Aktion verwenden, die über `winctrl.N.response` eine PNG-, JPEG- oder WebP-Data-URL zurückgibt.
Bei zurückgelieferten Werten werden `status=2` und das passende `lastCommand` geprüft; Antworten anderer Schaltflächen ersetzen das Bild nicht.
**Screenshot alle 60 Sekunden anfordern** und dessen Auslöser sind optional und zu Beginn deaktiviert.
Die Anforderung läuft nur in einer geöffneten, sichtbaren und beschreibbaren 3D-Ansicht, während der PC erreichbar ist und WinCtrl im Leerlauf ist.
Die letzte erfolgreiche Aufnahme bleibt sichtbar, während andere Befehle laufen. Dies ist kein Hintergrunddienst.
Für Monitore, die zuvor verknüpft wurden, fügen Sie die Datenpunkte `status`, `response` und `lastCommand` hinzu; wenn WinCtrl neu ausgewählt wird,
werden sie automatisch angeboten.

**Voraussetzung für echte Screenshots:** Die getestete offizielle WinCtrl-Companion-Version hat keinen nativen Screenshot-Block.
Eine geeignete Aktion oder eine andere Bildquelle muss separat eingerichtet werden. Dafür bringt das Update einen eigenen
[TypeScript-Helfer für Windows](/#/docs/adapterref/iobroker.home3d/tools/winctrl-capture/README.md) mit sichtbarer Bildschirmfreigabe und einem Tray-Menü mit. Ohne laufenden
Helfer oder eine andere Screenshot-Quelle werden keine neuen Aufnahmen erstellt.

## Bambu Lab X1C mit AMS

Der X1C zeigt ein AMS mit vier Spulen oberhalb des Druckers. In dessen Geräte-Feldern blendet **AMS auf dem Drucker anzeigen** die Einheit aus oder ein, und **Filamentfarben auswählen** wählt eine Farbe für jede Spule aus oder setzt sie auf den Datenpunkt zurück. Manuelle Farben wirken sich nur auf die Visualisierung aus. Wählen Sie jeden AMS-Farbdatenpunkt einzeln aus, wenn Sie eine andere AMS-Einheit verwenden; die automatische Zuordnung verwendet `ams.ams.0.tray.0..3.tray_color` des ausgewählten Druckers. Die Auswahl des Bambulab `gcode_state` verbindet außerdem diese vier Farben und `ipcam.rtsp_url`. Bei einem bestehenden Drucker wählen Sie diese Datenpunkte in seinen Feldern aus oder wählen den Status-Datenpunkt erneut aus.

Die Kamera-Schaltfläche öffnet den ausgewählten **Livestream-Datenpunkt**. RTSP/RTSPS benötigt einen externen Player wie VLC und einen auf diesem Gerät registrierten Protokollhandler. Für die Wiedergabe innerhalb der Seite geben Sie eine browserkompatible URL des Kamera-Servers an und wählen Browser-Player (zum Beispiel eine go2rtc-Player-Seite), Browser-Video oder MJPEG. Es gelten weiterhin die Unterstützung des Video-Codecs, die Regeln zu gemischten HTTPS-Inhalten und die Einbettungsberechtigungen des Kamera-Servers. Der Stream startet beim Klick und stoppt, wenn der Dialog geschlossen wird. Diese Funktion installiert keinen Kamera-Server.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.19.0 (2026-12-19)

- (bluefox) The first start creates the project also when the server reports the missing data.json in a form the page did not understand (socket.io sends it as an empty object): the page stopped with an error and saved nothing.

### 0.18.0 (2026-12-17)

- (bluefox) A window whose contact reports closed is drawn closed, even if its tilt sensor or tilt angle sensor still reports tilted.
- (bluefox) A click on a car no longer switches its "at home" datapoint (the car drove away when that datapoint was writable): it opens the car's menu, or without car datapoints its details.

### 0.17.0 (2026-12-17)

- (bluefox) A connected device whose datapoint has since disappeared (e.g. renamed by its adapter) no longer blocks choosing datapoints for other devices ("Datapoint missing"); it shows as unavailable until it is connected again.
- (bluefox) Media players in "Connect devices" take the volume from the channel of their play state (an Echo's player volume, not its speak volume) and prefer the next/previous track buttons over the seek buttons.

### 0.16.0 (2026-12-16)

- (bluefox) Car at the wallbox: the cable also follows the car's own datapoints "Cable plugged in" and "Charging" (set in the car's settings) while the wallbox reports nothing that is understood. The wallbox status now also understands a writable "cable plugged in" flag, a 0/1 or true/false named after the cable, and texts such as "eingesteckt" or "nicht eingesteckt".

### 0.15.0 (2026-12-16)

- Bambu Lab X1C: AMS with four live or manually coloured reels and selectable RTSP/browser livestream.
- Printer card: configured printer name, print file, localized finishTime and a confirmed cancel-print action.
- AMS slots show a colour dot and the live filament type instead of a hex colour code.
- (bluefox) Choosing datapoints ("Geräte verbinden" and the datapoint of a field): the object tree shows the names and icons of devices, channels and folders as the object browser of ioBroker does (e.g. "Plug Wohnzimmer" instead of 000d6f0014bb5e33), the icons of the datapoints and adapters too, and whether each is a device, channel or folder, sorted by what it shows; the search also finds a datapoint by the name of its device or channel.

Older changes are in CHANGELOG_OLD.md.

## License

MIT License. The 3D frontend comes from an MIT-licensed project by Mastershort and was adapted for ioBroker, see
[NOTICE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/NOTICE) and [LICENSE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/LICENSE).

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>