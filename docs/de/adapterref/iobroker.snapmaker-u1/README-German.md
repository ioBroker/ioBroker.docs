---
chapters: {"pages":{"en/adapterref/iobroker.snapmaker-u1/README.md":{"title":{"en":"ioBroker.snapmaker-u1"},"content":"en/adapterref/iobroker.snapmaker-u1/README.md"},"en/adapterref/iobroker.snapmaker-u1/README-German.md":{"title":{"en":"ioBroker.snapmaker-u1"},"content":"en/adapterref/iobroker.snapmaker-u1/README-German.md"},"en/adapterref/iobroker.snapmaker-u1/docs/spoolman.md":{"title":{"en":"Native Spoolman integration"},"content":"en/adapterref/iobroker.snapmaker-u1/docs/spoolman.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.snapmaker-u1/README-German.md
title: ioBroker.snapmaker-u1
hash: 4/q4Pt3drMoGLPjoQuONPmnaY9aXrbQeXZpFw46ut80=
---
![Logo](../../../en/adapterref/iobroker.snapmaker-u1/admin/snapmaker-u1.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.snapmaker-u1.svg)
![Tests](https://github.com/Negalein/ioBroker.snapmaker-u1/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.snapmaker-u1

Englische Hauptdokumentation: [README.md](/#/adapters/snapmaker-u1) .

Deutscher ioBroker-Adapter zur lokalen Überwachung eines [Snapmaker U1](https://www.snapmaker.com/) über Moonraker. Er stellt Druckstatus, ETA, Kameras, AFC-/Spoolman-Metadaten, Druckvorschauen und abgesicherte PAXX12-Steuerungen bereit.

> **Frühe Entwicklungsversion:** Steuerfunktionen sind nur für den ausdrücklich gewählten Modus **PAXX12** vorgesehen. Die Original-Firmware wurde für Steuerbefehle nicht validiert. Den Drucker während jeder Steuerung beaufsichtigen.

> **Sicherheitshinweis:** Manuelle X/Y/Z-Fahrten und Referenzfahrten (einschließlich Home All) wurden entfernt. Beim Test konnte das Druckbett bei einer manuellen Z-Fahrt am Druckkopf anschlagen. Gemeldete Koordinaten und Verfahrgrenzen garantieren keinen sicheren Abstand. Positionsanzeige und Druckauftragssteuerung bleiben verfügbar.

## Funktionen

- Lokale Moonraker-Verbindung über konfigurierbaren Host und Port (Standard: `7125`).
- Druckstatus, Dateiname, Filamentverbrauch, Fortschritt, Pausenstatus, Meldungen, Schichten und Dateifortschritt.
- Slicer-Metadaten, Restzeit, Slicer-Restzeit und geschätzte Endzeit unter `printer.job.*` Die
- Klipper-Status, Bereitschaft und Verbindungsfehler unter `printer.info.*` Die
- Werkzeug-, Bett- und Kammertemperaturen, Sollwerte, Heizleistungen, Druckvorschub, Glattzeit sowie Bewegungs- und Durchfluss-Diagnosen.
- Kameraerkennung und Druckvorschau-URL. Die ETA bleibt auch bei deaktivierter Vorschau verfügbar.
- Automatisch erkannte, schreibgeschützte Lüfter-/RPM- und Temperatursensorwerte unter `printer.fans.*` und `printer.sensors.*` Die
- AFC-/Spoolman-Status und Lane-Metadaten via Moonraker; native Spoolman-API für Restgewichte und Warnungen unter `snapmaker-u1.N.spoolman`.
- Abgesicherte Druck-, Toolhead- und Extrusionssteuerung für PAXX12.

## Temperaturspeicher

Wenn Moonraker `/server/temperature_store` bereitstellt, enthält `printer.history.temperatures` eine begrenzte, schreibgeschützte Momentaufnahme für die Temperatur-Widgets. Sie wird ungefähr alle zehn Sekunden aktualisiert. Der Adapter liest den vorhandenen Arbeitsspeicher von Moonraker und legt kein Archiv an; ein ioBroker-History-Adapter wird nicht benötigt. Der Drucker hält normalerweise etwa 20 Minuten vor, abhängig von seiner Konfiguration, und leert den Speicher beim Neustart. Ist der Endpunkt nicht verfügbar, bleibt der Datenpunkt leer und die Widgets zeigen Live-Werte.

## Kameras, Vorschau und Lüfter

Mit **Kameras erkennen und auswählen** werden aktive Moonraker-Kameras ausgelesen und gespeichert; Es findet kein Netzwerkscan statt. Ausgewählte Kameras erscheinen unter `cameras.<Moonraker UID>` mit Name, Aktiv-Status, Stream-/Snapshot-URL, Dienst, Drehung und Spiegelung. Der Adapter liegt nur in der Konfiguration, öffnet keinen Dauerstream und kann die Erreichbarkeit nicht garantieren.

`printer.job.previewUrl` enthält das größte eingebettete Vorschaubild der ausgewählten G-Code-Datei. Kamera- und Thumbnail-Fehler werden nur auf Debug-Ebene protokolliert und trennen den Drucker nicht.

Die Deckellüfter werden über `printer.cover.circulation.speed` und `printer.cover.exhaust.speed` gesteuert. Einen Prozentwert 0–100 mit `ack=false` schreiben. Befehle sind serialisiert und ungültige Werte werden abgelehnt.

## Druckraumbeleuchtung

Wenn Klipper bereit ist und `led cavity_led` meldet, zeigt `printer.light.available` die Verfügbarkeit und `printer.light.on` den gemeldeten Weißkanal. Über `printer.light.set` kann mit einem booleschen Wert und `ack=false` ein- oder ausgeschaltet werden. Vor jedem Befehl prüft der Adapter Bereitschaft, vorhandenes Licht und Status; anschließend überprüft er die Rückmeldung. Fehler stehen unter `printer.light.lastError`. Die Funktion erfordert den PAXX12-Modus. Ein- und Ausschalten sowie die Statusrückmeldung wurden an einem PAXX12-Snapmaker U1 über VIS 1 und VIS 2 praktisch geprüft.

## PAXX12-Sicherheit

Zum Aktivieren der Steuerung den **Firmware-Modus** auf **PAXX12-Firmware** setzen. `auto` und `original` lehnen bewusst alle Drucksteuerungsanfragen ab.

Jede Anfrage holt zunächst einen frischen Moonraker-Status und durchläuft eine Sicherheitsprüfung. Der Adapter sendet ausschließlich feste, intern erzeugte Klipper-Befehle; Es gibt keinen frei beschreibbaren G-Code-Datenpunkt.

- `Pause` ist nur beim Drucken, `Resume` nur bei Pause und `Cancel` nur beim Drucken oder bei Pause verfügbar.
- Fehler und abgelehnte Anfragen stehen in `printer.control.lastError` Die

Für Toolheads erkennt der Adapter die tatsächlichen Klipper-Objekte und sichere Laufzeitgrenzen. Bei vorhandenen PAXX12-AFC-Lite-Makros werden ausschließlich PAXX12-AFC-Lite-Makros verwendet `CHANGE_TOOL LANE=E0` bis `E3` und `LANE_UNLOAD LANE=E0` bis `E3` verwendet. Einzelne Solltemperaturen und manuelle Extrusion werden zusätzlich gegen Live-Temperatur, Extruderstatus und gemeldete Grenzen geprüft. Eine Parkfunktion bleibt deaktiviert, bis ein sicheres U1-/PAXX12-Parkmakro validiert ist.

Die Makros werden anhand [der PAXX12-AFC-Lite-Konfiguration](https://github.com/paxx12-snapmaker-u1/SnapmakerU1-Extended-Firmware/blob/main/overlays/firmware-extended/31-feature-afc-lite/root/usr/local/share/firmware-config/tweaks/klipper/afc.cfg) überprüft. Die Daten werden über Moonrakers [Printer-Object-Endpunkte](https://moonraker.readthedocs.io/en/latest/external_api/printer/) abgefragt; Temperaturbefehle basieren auf Klippers [G-Code-Dokumentation](https://www.klipper3d.org/G-Codes.html) .

## Druckhistorie

Der schreibgeschützte Datenpunkt `printer.history.jobs` enthält bis zu zehn Einträge aus dem optionalen [Moonraker-Druckverlauf](https://moonraker.readthedocs.io/en/latest/external_api/history/). Er wird etwa alle 30 Sekunden aktualisiert; der Adapter legt keinen eigenen Verlauf an. Jeder Eintrag enthält ID, Dateiname, Ergebnis und gemeldete Dauer. Bei aktivierter Druckvorschau wird auch ein Vorschaubild ausgegeben, wenn die ursprüngliche Datei noch vorhanden ist und passende Metadaten vorliegen. Eine leere Historie ist `[]`; ist der Verlauf nicht verfügbar, bleibt der Wert leer.

## Konfiguration

| Einstellung                    | Bedeutung                                                       |
| ------------------------------ | --------------------------------------------------------------- |
| Moonraker-Host oder IP-Adresse | Lokaler Hostname oder IP-Adresse, ohne `http://` und ohne Pfad. |
| Moonraker-Port                 | HTTP-Port von Moonraker, standardmäßig `7125` Die               |
| Firmware-Modus                 | Automatisch erkennen, Original-Firmware oder PAXX12.            |
| Anfrage-Timeout                | Maximale Dauer einer Moonraker-Anfrage in Sekunden.             |
| Abstimmungsintervall           | Zeit zwischen Statusprüfungen in Sekunden.                      |
| Spoolman-Integration           | Aktiviert AFC- und Spoolman-Statusabfragen über Moonraker.      |
| Kameras erkennen und auswählen | Liest aktive Kameras und speichert die Auswahl.                 |
| Druckvorschau                  | Aktiviert die Thumbnail-URL der aktuellen G-Code-Datei.         |

## Wichtige Datenpunktgruppen

| Gruppe                                 | Inhalt                                                                                                                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.connection` / `printer.info.*`   | Verbindung, Hostname, Firmware, Klippy-Status und Fehler.                                                                                                                 |
| `printer.info.unreachable`             | Schreibgeschütztes Gegenstück zu `info.connection`: `true`, wenn die Moonraker-Verbindungsprüfung nicht erfolgreich war. Die Klipper-Bereitschaft wird separat angezeigt. |
| `printer.job.*`                        | Datei, Zeiten, ETA, Slicer, Schichten, Meldungen, Fortschritt und Vorschau.                                                                                               |
| `printer.motion.*`                     | Position, Bewegungsgrenzen, Geschwindigkeit sowie Speed-/Flow-Faktor.                                                                                                     |
| `printer.tools.*` / `printer.bed.*`    | Temperaturen, Sollwerte, Leistung und erweiterte Extruderdaten.                                                                                                           |
| `printer.fans.*` / `printer.sensors.*` | Dynamisch erkannte schreibgeschützte Lüfter-/RPM- und Sensorwerte.                                                                                                        |
| `printer.afc.*` / `printer.spoolman.*` | AFC-Lanes, Fehler und Spoolman-Metadaten.                                                                                                                                 |
| `printer.control.*`                    | Abgesicherte PAXX12-Steuerungen und deren Diagnosen.                                                                                                                      |

## Entwicklung

Erfordert Node.js 22.19.0 oder neuer und ioBroker Admin 7.6.20 oder neuer.

```bash
npm ci
npm run check
npm test
npm run lint
npm run build
```

## Veröffentlichungen

Ein veröffentlichter GitHub-Release ist nur gültig, wenn sein Tag zur Version in `package.json` pass und auf `main` zeigt. Nach erfolgreichen Prüfungen veröffentlicht GitHub Actions stabile Releases als npm-Tag `latest`, Vorabversionen als `next`. Bereits veröffentlichte Versionen werden nicht nachträglich verändert.

## Roadmap

1. Werkzeugwechsel, Lane-Unload, Temperatur und manuelle Extrusion an einem physischen PAXX12-U1 validieren.
2. Parksteuerung erst nach dokumentiertem und physisch validiertem Parkmakro ergänzen.
3. Moonraker-Payloads an einem U1 mit Original-Firmware prüfen, bevor dafür Steuerungen aktiviert werden.
4. Automatisierte Tests für Druck-, Material- und Mediendaten ausbauen.

## Hakla

Snapmaker und U1 sind Marken ihrer jeweiligen Inhaber. Dies ist ein unabhängiges Community-Projekt und weder mit Snapmaker verbunden noch von Snapmaker unterstützt.

Bei fehlender Druckerverbindung werden schreibgeschützte Live-Messwerte auf `null` mit ioBroker-Qualität `0x42` (Gerät nicht verbunden) gesetzt. Nach Wiederverbindung erscheinen neue Messwerte. Historische Daten und schreibbare Steuerungen einschließlich der beiden kombinierten Lüftergeschwindigkeits-Datenpunkte bleiben erhalten. Skripte müssen bei Live-Werten `null` berücksichtigen.

## Änderungsprotokoll

### 0.0.22 (2026-12-28)

- Vorhandenen Moonraker-Temperaturspeicher für die VIS-Widgets bereitstellen.

### 0.0.21 (2026-12-25)

- Die sieben neuesten Änderungseinträge in den Adapter-Metadaten beibehalten.

### 0.0.20 (2026-12-21)

- Live-Messwerte bei Verbindungsverlust als nicht verfügbar markieren und nach Wiederverbindung aktualisieren.

### 0.0.19 (2026-12-20)

- Erkannte Druckraumbeleuchtung anzeigen und ein- oder ausschalten (PAXX12).

### 0.0.18 (2026-12-18)

- Repository-Metadaten und Copyright-Hinweis in der README korrigiert.
- Indirekte Abhängigkeiten für Entwicklung und CI aktualisiert.

### 0.0.17 (2026-12-16)

- Schreibgeschützte Historie für bis zu zehn Moonraker-Drucke mit Ergebnis, Dauer und optionalem Vorschaubild.

### 0.0.14 (2026-11-24)

- (Negalein) Native Spoolman-API für vier Slots, Restgewichte und konfigurierbare Telegram-Warnungen ergänzt.
- (Negalein) Kameranamen und Verbindungsstatus korrigiert; Standardintervall für Restgewichte auf 30 Sekunden gesetzt.
- VIS-Widgets verwenden direkt `snapmaker-u1.N.spoolman.*`; die VIS-Spiegelung entfällt. Telegram und die drei VIS-Widgets müssen auf dem aktiven Server noch getestet werden.

### 0.0.13 (2026-11-20)

- (Negalein) State-Rollen angepasst und optionale Help-Nachricht ergänzt.

### 0.0.12 (2026-11-15)

- (Negalein) Offizieller ioBroker-Release-Workflow verwendet und die sieben neuesten veröffentlichten Release-Hinweise beibehalten.

### 0.0.11 (2026-11-15)

- (Negalein) Ungültige Rolle des Beschleunigungsdatenpunkts korrigiert und bestehende Installationen migriert.

### 0.0.10 (2026-11-15)

- (Negalein) Getestet Ablauf Tag zu npm zu GitHub-Release wie gespeichert und korrigiertes Dokumentationspaket veröffentlicht.

### 0.0.9 (2026-11-15)

- (Negalein) Englische Haupt-README wiederhergestellt und eigene deutsche README ergänzt.

### 0.0.8 (2026-11-15)

- (Negalein) Deutsche README für GitHub und npm.

### 0.0.7 (2026-11-15)

- (Negalein) Vollständig kompiliertes Adapterpaket für ETA- und Diagnose-Telemetrie veröffentlicht.

### 0.0.6 (2026-11-15)

- (Negalein) Druck-ETA, Fertigungszeit, Schichten, Meldungen und Diagnose-Telemetrie ergänzt.

Vollständige Release-Hinweise: CHANGELOG\_OLD.md.

## Lizenz

Copyright © 2026 Negalein <negalein@gmail.com>

Lizenziert unter der [MIT-Lizenz](https://github.com/Negalein/ioBroker.snapmaker-u1/blob/main/LICENSE) .

## Native Spoolman-Integration

Die Spoolman-Basis-URL (z. B. <http://spoolman:7912/>) in Admin konfigurieren. Die vier Slots unter `spoolman.aktiv.1` bis `spoolman.aktiv.4` entsprechen T0/E0 bis T3/E3. Standardgrenzen: unter 300 g Warnung, unter 100 g Leeralarm. Telegram ist standardmäßig ausgeschaltet. Alle Spoolman-Daten werden ausschließlich unter `snapmaker-u1.N.spoolman` bereitgestellt.

VIS-Widgets auf die nativen Adapter-Datenpunkte umstellen. Das bisherige Skript erst nach erfolgreichem Vergleich und Funktionstest manuell deaktivieren. Der Adapter erstellt und aktualisiert keine Spoolman-Datenpunkte unter `0_userdata`.

[Alle Einstellungen, Datenpunkte und Testschritte (Englisch)](/#/docs/adapterref/iobroker.snapmaker-u1/docs/spoolman.md).