---
chapters: {"pages":{"en/adapterref/iobroker.snapmaker-u1/README.md":{"title":{"en":"ioBroker.snapmaker-u1"},"content":"en/adapterref/iobroker.snapmaker-u1/README.md"},"en/adapterref/iobroker.snapmaker-u1/README-German.md":{"title":{"en":"ioBroker.snapmaker-u1"},"content":"en/adapterref/iobroker.snapmaker-u1/README-German.md"},"en/adapterref/iobroker.snapmaker-u1/docs/spoolman.md":{"title":{"en":"Native Spoolman integration"},"content":"en/adapterref/iobroker.snapmaker-u1/docs/spoolman.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.snapmaker-u1/README.md
title: ioBroker.snapmaker-u1
hash: 2+nvx4USkk0XNFOmoLGayMoEMnhq20L7na+oRG9xcOc=
---
![Logo](../../../en/adapterref/iobroker.snapmaker-u1/admin/snapmaker-u1.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.snapmaker-u1.svg)
![Tests](https://github.com/Negalein/ioBroker.snapmaker-u1/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.snapmaker-u1

Deutsche Dokumentation: [README-German.md](/#/docs/adapterref/iobroker.snapmaker-u1/README-German.md) .

Ein ioBroker-Adapter zur Überwachung eines [Snapmaker U1](https://www.snapmaker.com/) über dessen lokalen Moonraker-Dienst, mit Steuerung des Lüfters der oberen Abdeckung, AFC/Spoolman-Metadaten, Kameraerkennung, Vorschau-URLs für Drucke sowie abgesicherten PAXX12-Druckauftrags- und optionalen Werkzeugkopf-Steuerungen.

> Dies ist eine frühe Entwicklungsversion. Die Steuerelemente der Versionen 0.0.3/0.0.4 sind bewusst auf einen explizit ausgewählten **PAXX12** -Firmware-Modus beschränkt. Sie gewährleisten keine Kompatibilität mit der originalen Snapmaker-Firmware, da diese nicht validiert wurde. Verwenden Sie die Druckersteuerung nur, wenn Sie einen sauberen und sicheren Drucker beaufsichtigen.

> **Sicherheitshinweis:** Manuelle X/Y/Z-Bewegungen und das Referenzieren (einschließlich Alle Achsen referenzieren) wurden entfernt. Bei Tests konnte eine manuelle Z-Bewegung dazu führen, dass das Druckbett mit dem Werkzeugkopf in Kontakt kommt. Gemeldete Koordinaten und Verfahrgrenzen garantieren keinen physischen Abstand. Die schreibgeschützten Positionen und die Steuerung von Druckaufträgen bleiben verfügbar.

## Aktuelle Funktionalität

### Temperatur-Cache

Wenn Moonraker `/server/temperature_store` bereitstellt, enthält `printer.history.temperatures` einen begrenzten, schreibgeschützten Snapshot für die Temperatur-Widgets, der etwa alle zehn Sekunden aktualisiert wird. Dabei wird der bestehende flüchtige Speicher von Moonraker gelesen; es wird kein Archiv erstellt und kein ioBroker-History-Adapter aktiviert. Der Drucker speichert in der Regel etwa 20 Minuten, abhängig von seiner Konfiguration, und leert den Cache beim Neustart. Ist der Endpunkt nicht erreichbar, bleibt der Datenpunkt leer und die Widgets greifen stattdessen auf Live-Daten zurück.

### Kameras und Druckvorschau

Öffnen Sie in den Einstellungen **„Erkennen“ und wählen Sie „Kameras“** , um aktivierte Kameras von Moonraker abzurufen und eine Mehrfachauswahl zu speichern. Speichern Sie zuerst den Druckerhost und lassen Sie den Adapter für die Erkennung aktiv. Es wird kein Netzwerkscan durchgeführt.

Die unten aufgeführten Kameras sind als Auswahl dargestellt. `cameras.<namespace-safe ID derived from the Moonraker UID>` Mit Name, Aktivierungsflag, Stream-URL, Snapshot-URL, Dienst, Rotations- und Spiegelungseinstellungen. Der Adapter liest lediglich die Kamerakonfiguration; er öffnet keine kontinuierlichen Videostreams und gibt nicht an, dass eine Kamera erreichbar ist. WebRTC erfordert einen kompatiblen Viewer. Frühere Kameraobjekte bleiben nach der Abwahl erhalten, werden aber nicht mehr aktualisiert.

`printer.job.previewUrl` Enthält die größte eingebettete Miniaturansicht der aktuellen G-Code-Datei. Diese wird gelöscht, wenn keine Datei ausgewählt oder die Vorschau deaktiviert ist. Dieselbe Dateimetadatenanfrage liefert die Slicer-Schätzung, die Restdauerprognose und die geschätzte Fertigstellungszeit; diese Werte bleiben auch bei deaktivierter Druckvorschau verfügbar. Kamera-/Miniaturansichtsfehler werden auf Debug-Ebene protokolliert und führen nicht zu einer Trennung des Druckers. Kamera-URLs müssen vom Browser, der sie anzeigt, erreichbar sein. Kameraerkennung, Einstellungen und Datenpunkte wurden in einer installierten ioBroker-Instanz mit PAXX12 getestet. Ein konfigurierter Kameraeintrag ist kein Beweis für einen erreichbaren Stream.

Steuerung des Lüfters an der Oberseite: Geben Sie einen numerischen Prozentsatz an (0–100, `ack=false`) Zu `printer.cover.circulation.speed` oder `printer.cover.exhaust.speed` Befehle werden serialisiert und durch eine nachfolgende Druckerstatusabfrage bestätigt. Beide Lüfter wurden im Live-Test mit einer Änderung der Lüfterdrehzahl um fünf Prozentpunkte getestet und anschließend wiederhergestellt. Die Firmware-Automatisierung kann die Lüfterdrehzahlen später anpassen. Ungültige Werte werden verworfen.

Aktivieren Sie die **Spoolman-Integration**, um Material, Filamentname, Farbe, Spulen-ID, Geladen-Flag und Rohstatus für die Lanes 0-3 sowie die aktuelle AFC-Lane und das Fehler-Flag auszulesen. Der Verbindungsstatus von Spoolman in Moonraker und die ID der aktiven Spule werden unter `printer.spoolman` bereitgestellt. AFC-Metadaten und Bridge-Status werden über Moonraker gelesen. Konfigurieren Sie den optionalen direkten Spoolman-API-Dienst für Gewichte und Benachrichtigungen unter `snapmaker-u1.N.spoolman`; siehe [Einrichtung und Migration](/#/docs/adapterref/iobroker.snapmaker-u1/docs/spoolman.md). Dieser Adapter schreibt keine Spulenzuweisungen und keine Verbrauchsmeldungen.

Die Abfrage des schreibgeschützten Status wurde auf PAXX12 verifiziert. `2.0.0-paxx12-24`:

- `printer.job`: Status, Dateiname, verstrichene Druckdauer (Sekunden), verbrauchtes Filament (mm), Fortschritt (Prozent) und Pausenflag.
- `printer.job`: Slicer-Name/Version, Slicer-Schätzung, berechnete Restdauer, geschätzter Fertigstellungszeitpunkt, Ebenen, Meldungen, Dateifortschritt und Name der zuletzt abgeschlossenen Datei, wobei Moonraker die zugrunde liegenden Werte bereitstellt.
- `printer.tools.active`: Name des aktiven Extruders.
- `printer.tools.tool0` durch `tool3`: Ist-Temperatur, Soll-Temperatur, Heizleistung, Druckvorschub, Glättungszeit und Werkzeugstatus.
- `printer.bed`: Ist- und Solltemperatur plus Heizleistung.
- `printer.chamber.temperature` Kammertemperatur.
- `printer.fans.*` Und `printer.sensors.*` Dynamisch ermittelte, schreibgeschützte Lüfter-/Drehzahl- und Temperaturdaten. Vorhandene benannte Lüfterabdeckungszustände bleiben unverändert.

Wenn der Drucker offline ist, werden die schreibgeschützten Live-Telemetriewerte auf `null` mit der ioBroker-Qualität `0x42` (Gerät nicht verbunden) gesetzt; neue Messwerte stellen die Werte nach der Wiederverbindung wieder her. Historische Daten und die beschreibbaren Steuerungen, einschließlich der beiden kombinierten Datenpunkte für die Lüftergeschwindigkeit, bleiben erhalten. Skripte, die Live-Datenpunkte verwenden, müssen `null` berücksichtigen.

Die Überwachungs-Datenpunkte sind schreibgeschützt. Die beiden Datenpunkte für die Lüftergeschwindigkeit, der erkannte Befehl für das Kammerlicht sowie die unten beschriebenen abgesicherten PAXX12-Steuerungs-Datenpunkte sind beschreibbar. Fehlende oder ungültige Werte werden übersprungen. Der Eigentümer hat Version 0.0.2 in ioBroker getestet, einschließlich Live-Druckerdaten, Kameras, AFC/Spoolman-Metadaten und der Wiederverbindung nach einem Stromausfall. Die Kompatibilität mit der Originalfirmware ist noch nicht verifiziert.

- Verbindet sich lokal mit Moonraker über einen konfigurierbaren Host und Port (Standard: `7125`).
- Veröffentlicht `info.connection` Drucker-Hostname, Klipper-Softwareversion, Status und das letzte erfolgreiche Update. Die bestehende Status-ID `printer.info.firmware` wird beibehalten.
- Unterstützt die Original-Firmware und PAXX12 als wählbare Konfigurationsmodi; protokollspezifische Funktionen folgen nach der Validierung an realen Geräten.
- Liest AFC- und Spoolman-Metadaten über Moonraker. Ein direkter Zugriff auf das Spoolman-Inventar ist nicht implementiert.

### Kammerlicht (PAXX12 und erkannte Kammer-LED)

Wenn Klipper bereit ist und `led cavity_led` meldet, ist `printer.light.available` auf true gesetzt, und `printer.light.on` zeigt den gemeldeten Weißkanal an. Zum Anfordern von Ein oder Aus schreiben Sie einen booleschen Wert in `ack=false`, `printer.light.set`. Jede Anforderung prüft die Betriebsbereitschaft des Druckers, erkennt die genaue LED und liest ihren aktuellen Zustand, sendet dann einen fest vorgegebenen `SET_LED`-Befehl und überprüft anschließend das gemeldete Ergebnis. Fehlgeschlagene oder nicht bestätigte Anforderungen erscheinen in `printer.light.lastError`; ein nicht verfügbarer Status bedeutet nie, dass das Licht aus ist. Befehle werden nur abgelehnt, wenn der PAXX12-Modus nicht ausgewählt ist. Ein- und Ausschaltanforderungen sowie der vom Drucker gemeldete Status wurden an einem PAXX12-Snapmaker U1 über VIS 1 und VIS 2 getestet.

### Steuerung von Druckaufträgen (nur PAXX12)

Stellen Sie **Firmware-Modus** auf **PAXX12-Firmware**, um die Steuerungs-Datenpunkte zu aktivieren. Die Modi `auto` und `original` lehnen bewusst jede Anforderung zum Pausieren, Fortsetzen und Abbrechen ab. So wird vermieden, dass eine Unterstützung der Originalfirmware behauptet wird, bevor diese physisch verifiziert wurde.

Jede neue Anforderung zur Steuerung eines Druckauftrags ruft zunächst einen frischen Moonraker-Status ab und durchläuft eine zentrale Sicherheitsprüfung. Der Adapter sendet ausschließlich fest vorgegebene, intern erzeugte Klipper-Befehle; er stellt keinen frei eingebbaren G-Code-Zustand bereit.

- `Pause` ist nur während des Druckvorgangs zulässig; `Resume` nur während der Pause; und `Cancel` nur während des Druckvorgangs oder im Pausenmodus.
- Befehle werden sequenziell ausgeführt, Tasten werden zurückgesetzt auf `false` Nach der Bearbeitung werden abgelehnte/fehlgeschlagene Anfragen veröffentlicht in `printer.control.lastError` Die

Die Steuerungsbefehle und ihre Sicherheitsregeln sind unit-getestet, die Pfade zur Auftragssteuerung müssen jedoch an einem physischen, mit PAXX12 ausgestatteten U1 validiert werden, bevor sie im täglichen Betrieb verlässlich genutzt werden können.

### Werkzeugkopfsteuerung (nur PAXX12 + erkannte Funktion)

Version 0.0.4 geht nicht davon aus, dass jeder PAXX12-Drucker dieselben Makros verwendet. Beim Start, in regelmäßigen Abständen und unmittelbar vor jeder Werkzeugkopfanforderung fragt der Adapter Moonraker nach den geladenen Klipper-Objekten. Er liest die von Klipper analysierte Extruderkonfiguration nur, um die sicheren Grenzwerte des angeschlossenen Druckers zu ermitteln. Falls die Erkennung nicht möglich ist, wird der Befehl abgelehnt; es werden niemals erratene Makronamen oder ein freier G-Code-Zustand verwendet.

Die aktuelle PAXX12 AFC Lite-Quelldokumentation `CHANGE_TOOL` Und `LANE_UNLOAD` Makros für die Spuren E0–E3. `CHANGE_TOOL` Der Adapter führt im Rahmen des Werkzeugwechsels eine automatische Ladefunktion durch. Er verwendet ausschließlich diese exakten Makros und nur dann, wenn sowohl das Makro als auch das zugehörige `AFC_lane E0` –`E3` Objekte sind vorhanden. Ein Werkzeugwechsel oder eine Entladung erfordert außerdem einen im Leerlauf befindlichen Drucker und ein bekanntes, fehlerfreies System. `AFC.error_state` Die

- `printer.control.toolhead.change.e0` durch `.e3` Problem behoben `CHANGE_TOOL LANE=E0` durch `E3` Befehl. Dies sind Schaltflächen **zum Ändern und Laden** ; es gibt keinen eigenständig erfundenen Ladebefehl.
- `printer.control.toolhead.unload.e0` durch `.e3` Problem behoben `LANE_UNLOAD LANE=E0` durch `E3` Befehl.
- In Version 0.0.4 ist keine Parktaste verfügbar. Im Quellcode der unterstützten Firmware wurde kein U1/PAXX12-Parkmakro gefunden. `printer.control.toolhead.capabilities.parkToolhead` Überreste `false` anstatt eine abgeleitete Parksequenz zu senden.
- `printer.control.tools.tool0.target` durch `.tool3.target` Setzen Sie sich individuelle Ziele mit Klippers dokumentierten `SET_HEATER_TEMPERATURE` nur wenn dieses Extruderobjekt und seine Laufzeit `max_temp` werden gemeldet. Der Adapter behält eine Fünf-Grad-Marge unterhalb des gemeldeten Grenzwerts bei und schließt eine fehlerhafte Werkzeugkopfkonfiguration PAXX12 mit nahezu Null aus. `max_power` Die
- `printer.control.extrusion.extrude` Und `.retract` Es wird nur der aktuell aktive, erkannte Extruder bewegt. Die Bewegung ist auf **0,1–10 mm** bei **0,1–10 mm/s** begrenzt und erfordert einen im Leerlauf befindlichen Drucker. `can_extrude` Die Temperatur muss mindestens dem vom Extruder gemeldeten Minimum entsprechen (Standardwert bei Klipper: 170 °C). Das generierte Skript verwendet ausschließlich relative Extrusion und stellt den gespeicherten G-Code-Zustand wieder her.

Die Leistungs- und Fehlerdiagnosedaten werden unten veröffentlicht. `printer.control.toolhead`: die erkannten Makronamen, ob `CHANGE_TOOL` /`LANE_UNLOAD` sind nutzbar, aktuelle Befehlsverfügbarkeit, ein lesbarer Grund und die letzte abgelehnte oder fehlgeschlagene Steuerungsanforderung. Vorhandene AFC-Überwachung unter `printer.afc` Der Status von AFC, Spoolman, Kamera, Lüfter oder der Steuerung v0.0.3 bleibt erhalten; es werden keine Status umbenannt oder entfernt. Im PAXX12-Modus wird der AFC-Status für die Werkzeugkopf-Sicherheitsprüfung abgefragt, selbst wenn die optionale direkte Spoolman-Integration deaktiviert ist; es werden keine Spoolman-Daten geschrieben.

Die unterstützten AFC Lite-Makros werden anhand [der PAXX12 AFC Lite-Konfiguration](https://github.com/paxx12-snapmaker-u1/SnapmakerU1-Extended-Firmware/blob/main/overlays/firmware-extended/31-feature-afc-lite/root/usr/local/share/firmware-config/tweaks/klipper/afc.cfg) verifiziert. Die Funktionserkennung erfolgt über die dokumentierte [Druckerobjektliste und die Abfrageendpunkte](https://moonraker.readthedocs.io/en/latest/external_api/printer/) von Moonraker. Zieltemperaturen und das Verhalten des aktiven Extruders werden anhand der Dokumentation von Klipper ermittelt. [`SET_HEATER_TEMPERATURE` und Multi-Extruder-Befehle](https://www.klipper3d.org/G-Codes.html) . Diese Adapterversion enthält Unit-Tests, jedoch keine physische Validierung der Aktionspfade von Version 0.0.4: Überprüfen Sie daher vor dem routinemäßigen Einsatz das Verhalten der Makros auf dem tatsächlichen Drucker.

## Druckverlauf

Der schreibgeschützte Datenpunkt `printer.history.jobs` enthält bis zu zehn aktuelle Einträge aus dem optionalen [Moonraker-Auftragsverlauf](https://moonraker.readthedocs.io/en/latest/external_api/history/). Er wird etwa alle 30 Sekunden aktualisiert; der Adapter speichert keinen eigenen Verlauf. Jeder Eintrag enthält eine ID, den Dateinamen, das Ergebnis und die gemeldete Dauer sowie eine Vorschaubild, wenn Druckvorschauen aktiviert sind und die Originaldatei noch verfügbar ist und brauchbare Metadaten besitzt. Ein leerer Verlauf wird als `[]` dargestellt; ein nicht verfügbarer Verlauf als leerer String.

## Konfiguration

| Einstellung                     | Beschreibung                                                                                      |
| ------------------------------- | ------------------------------------------------------------------------------------------------- |
| Moonraker-Host oder IP-Adresse  | Hostname oder lokale IP-Adresse des Druckers. Nicht angeben. `http://` oder ein Pfad.             |
| Moonraker-Hafen                 | Moonraker HTTP-Port; `7125` standardmäßig.                                                        |
| Firmware-Modus                  | Automatische Erkennung, Original-Firmware oder PAXX12.                                            |
| Zeitüberschreitung der Anfrage  | Maximale Dauer einer Moonraker-Anfrage in Sekunden.                                               |
| Abstimmungsintervall            | Zeit zwischen den Gesundheitschecks in Sekunden.                                                  |
| Spoolman-Integration            | Ermöglicht AFC-Lane- und Spoolman-Statusabfragen über Moonraker.                                  |
| Spoolman-Host und Port          | Für zukünftige direkte Bestandsanfragen reserviert; wird derzeit nicht zur Kommunikation genutzt. |
| Kameras entdecken und auswählen | Liest die aktivierten Moonraker-Kameraeinträge und speichert die ausgewählten Kameras.            |
| Druckvorschau                   | Aktiviert die aktuelle G-Code-Miniaturansichts-URL.                                               |

## Staaten

| Zustand                                                                                            | Typ                          | Bedeutung                                                                                                                               |
| -------------------------------------------------------------------------------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `info.connection`                                                                                  | boolescher Wert              | Ob der jüngste Moonraker-Gesundheitscheck erfolgreich war.                                                                              |
| `printer.info.hostname`                                                                            | Zeichenkette                 | Vom Server Moonraker gemeldeter Hostname.                                                                                               |
| `printer.info.firmware`                                                                            | Zeichenkette                 | Die vom Druckerinformationsendpunkt von Moonraker zurückgegebene Klipper-Softwareversion.                                               |
| `printer.info.status`                                                                              | Zeichenkette                 | Druckerstatusmeldung von Moonraker.                                                                                                     |
| `printer.info.klippyState` / `.ready` / `.lastError`                                               | Zeichenkette/Boolescher Wert | Klipper-Status, Bereitschaft und letzter Verbindungsfehler.                                                                             |
| `printer.info.lastUpdate`                                                                          | Nummer                       | Zeitstempel der letzten erfolgreichen Abfrage.                                                                                          |
| `printer.job.filename`, `.duration`, `.totalDuration`, `.message`, `.displayMessage`               | Zeichenkette/Zahl            | Aktuelle Datei, verstrichene/Gesamtdauer und Druckermeldungen.                                                                          |
| `printer.job.slicer`, `.slicerVersion`, `.slicerEstimatedDuration`                                 | Zeichenkette/Zahl            | Die Slicer-Metadaten wurden von Moonraker aus der G-Code-Datei extrahiert.                                                              |
| `printer.job.remaining`, `.slicerRemaining`, `.estimatedEnd`, `.estimateAvailable`                 | Zahl/Boolescher Wert         | Live-ETA-Vorhersage in Sekunden und voraussichtlicher Fertigstellungszeitpunkt.                                                         |
| `printer.job.layer.current`, `.total`, `.progress`                                                 | Nummer                       | Aktuelle und Gesamtschichten zuzüglich berechnetem Schichtfortschritt.                                                                  |
| `printer.job.filePosition`, `.fileProgress`, `.lastCompletedFile`                                  | Zahl/Zeichenkette            | G-Code-Byte-Position, Dateifortschritt und zuletzt live abgeschlossene Datei.                                                           |
| `printer.motion.position.x`, `.y`, `.z`                                                            | Nummer                       | Aktuelle Werkzeugkopf-Koordinaten, die von Moonraker gemeldet werden, in mm.                                                            |
| `printer.motion.maxVelocity`, `.maxAcceleration`, `.commandedSpeed`, `.speedFactor`, `.flowFactor` | Nummer                       | Bewegungsbegrenzungen (nur lesbar), zuletzt vorgegebene Geschwindigkeit, Geschwindigkeits- und Durchflussfaktoren.                      |
| `printer.tools.tool0` … `.tool3`                                                                   | Zahl/Zeichenkette            | Beinhaltet, sofern gemeldet, Telemetriedaten zur Heizleistung (nur auslesbar), zum Druckanstieg und zur Zeitglättung.                   |
| `printer.bed.power`                                                                                | Nummer                       | Heizleistung des Bettes in Prozent (nur lesbar).                                                                                        |
| `printer.fans.*` / `printer.sensors.*`                                                             | Nummer                       | Dynamisch ermittelte, schreibgeschützte Lüfterdrehzahl- und Temperaturtelemetrie.                                                       |
| `printer.control.job.pause`, `.resume`, `.cancel`                                                  | Boolescher Button            | Schreiben `true` Um den aktuellen Druckvorgang zu steuern, sofern der aktuelle Zustand dies zulässt. Wird zurückgesetzt auf `false` Die |
| `printer.control.safety.enabled`                                                                   | boolescher Wert              | `true` nur wenn der PAXX12-Modus explizit ausgewählt wurde.                                                                             |
| `printer.control.safety.jobControlAllowed`                                                         | boolescher Wert              | Die aktuelle Verfügbarkeit wird anhand des letzten Moonraker-Status angezeigt. Jede Anfrage wird vor dem Absenden erneut geprüft.       |
| `printer.control.safety.reason`                                                                    | Zeichenkette                 | Grund, warum die Steuerung nicht verfügbar ist, oder ein Hinweis darauf, dass einzelne Anfragen erneut geprüft werden.                  |
| `printer.control.lastCommand` / `printer.control.lastError`                                        | Zeichenkette                 | Zuletzt akzeptierte Kontrollstatus-ID / Grund für die letzte abgelehnte oder fehlgeschlagene Anfrage.                                   |
| `printer.control.toolhead.change.e0` … `.e3`                                                       | Boolescher Button            | Änderungen und Beladung der ausgewählten AFC-Spur erfolgen nur, wenn die übereinstimmende `CHANGE_TOOL` Die Fähigkeit wurde erkannt.    |
| `printer.control.toolhead.unload.e0` … `.e3`                                                       | Boolescher Button            | Entlädt die ausgewählte AFC-Spur nur, wenn die übereinstimmende `LANE_UNLOAD` Die Fähigkeit wurde erkannt.                              |
| `printer.control.tools.tool0.target` … `.tool3.target`                                             | Nummer                       | Angefordertes Ziel für einen Extruder; die Laufzeit-Klipper-Grenzwerte werden vor dem Senden überprüft.                                 |
| `printer.control.extrusion.distance` / `.speed`                                                    | Nummer                       | Manuelle Extrusionsmenge (0,1–10 mm) / Geschwindigkeit (0,1–10 mm/s).                                                                   |
| `printer.control.extrusion.extrude` / `.retract`                                                   | Boolescher Button            | Das aktive Heißwerkzeug wird manuell extrudiert oder eingezogen, nachdem alle Sicherheitsprüfungen erfolgreich bestanden wurden.        |
| `printer.control.toolhead.capabilities.*`                                                          | boolescher Wert/Zeichenkette | Makros erkannt und optionale Aktionen unterstützt; Parkplätze überprüft `false` in Version 0.0.4.                                       |
| `printer.control.toolhead.safety.*` / `.diagnostics.*`                                             | boolescher Wert/Zeichenkette | Aktuelle Befehlsverfügbarkeit, Diagnosegrund und zuletzt fehlgeschlagene/abgelehnte Werkzeugkopfanforderung.                            |

## Entwicklung

Erfordert Node.js 22.19.0 oder neuer und ioBroker Admin 7.6.20 oder neuer. CI deckt Node.js 22, 24 und 26 ab.

```bash
npm ci
npm run check
npm test
npm run lint
npm run build
```

Das Repository wurde mit dem offiziellen [ioBroker-Adapter-Generator](https://github.com/ioBroker/create-adapter) erstellt.

## Changelog

### **WORK IN PROGRESS**

### 0.0.22 (2026-12-28)

- Expose Moonraker’s existing temperature cache for the VIS widgets.

### 0.0.21 (2026-12-25)

- Keep only the seven most recent release notes in adapter metadata.

### 0.0.20 (2026-12-21)

- Mark live printer telemetry unavailable when the printer disconnects and restore fresh readings on reconnection.

### 0.0.19 (2026-12-20)

- Add capability-gated chamber light status and on/off control.

### 0.0.18 (2026-12-18)

- Correct repository metadata and the README copyright notice.
- Refresh locked indirect dependencies for development and CI.

### 0.0.17 (2026-12-16)

- Add read-only history for up to ten recent Moonraker print jobs, with results, duration and optional previews.

### 0.0.16 (2026-12-16)

- Removed manual X/Y/Z motion and homing for safety.

See CHANGELOG_OLD.md for older changes.

## License

Copyright (c) 2026 Negalein <negalein@gmail.com>

MIT; see [LICENSE](https://github.com/Negalein/ioBroker.snapmaker-u1/blob/main/LICENSE).