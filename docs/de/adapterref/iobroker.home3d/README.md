---
chapters: {"pages":{"en/adapterref/iobroker.home3d/README.md":{"title":{"en":"ioBroker.home3d"},"content":"en/adapterref/iobroker.home3d/README.md"},"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md":{"title":{"en":"WinCtrl-Screenshot-Helfer für 3D Home"},"content":"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.home3d/README.md
title: ioBroker.home3d
hash: trS+xi/XQTsC6Oj//aEIHvjAYbATLPNQZWjVGzovdmo=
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

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

### 0.10.0 (2026-12-03)

- WinCtrl monitor: restart, three named action buttons, picture on the screen and a configurable screenshot request.
- A running WinCtrl command blocks further commands and the automatic screenshot request.
- Separate Windows helper with screen sharing, a local request connection and JPEG upload to ioBroker.
- Bambu Lab X1C as 3D furniture with a live card and the datapoints of the Bambu Lab adapter.
- Fun extras: Kuzya the little house spirit with walking, climbing and broom animations.
- (bluefox) `home3d.0.show` reacts again after its description changed (the socket of web has no `extendObject`); names and descriptions of `show` and `places` in all 11 languages.
- (bluefox) The detail dialog of a camera takes the whole width of the screen.
- (bluefox) The texts of the page are there in all 11 languages of ioBroker (before: German, English and Russian).
- (bluefox) An exported floor plan without a name is called `floor-plan` instead of `grundriss`.

### 0.9.0 (2026-11-27)

- (bluefox) Initial release

Older changes are in CHANGELOG_OLD.md.

## License

MIT License. The 3D frontend comes from an MIT-licensed project by Mastershort and was adapted for ioBroker, see
[NOTICE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/NOTICE) and [LICENSE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/LICENSE).

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>