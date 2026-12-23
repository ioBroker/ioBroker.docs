---
chapters: {"pages":{"en/adapterref/iobroker.ecovacs-deebot2/README.md":{"title":{"en":"Ecovacs Deebot 2"},"content":"en/adapterref/iobroker.ecovacs-deebot2/README.md"},"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md":{"title":{"en":"Dependency security: 0.10.110"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md"},"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md":{"title":{"en":"Copyright, licensing and upstream acknowledgements"},"content":"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md":{"title":{"en":"Veröffentlichung in ioBroker Latest"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ecovacs-deebot2/README.md
title: Ecovacs Deebot 2
hash: 7CCGwLbsjrobYNxtl+IlF6y/XlH654aJ3jIs+0CCVjs=
---
# Ecovacs Deebot 2

Ein ioBroker-Adapter zur Steuerung mehrerer Ecovacs-DEEBOT-Roboter über ein gemeinsames Cloud-Konto, mit Karten und Raumsteuerung im selben Adapter. Hersteller: [Ecovacs](https://www.ecovacs.com/).

## Veröffentlichungsstatus

Der Adapter ist seit dem 9. Dezember 2026 im ioBroker-Repository „Latest" enthalten. Der Projektverantwortliche nutzt einen DEEBOT 900 und einen T30 OMNI für die Hardware-Tests. Die Kompatibilität mit allen Ecovacs-Modellen ist nicht garantiert. Weitere Tester sind willkommen.

## Merkmale

- Getrennte Gerätebäume und Verbindungen für mehrere Roboter in einer Instanz.
- Reinigung des gesamten Hauses, einzelner Räume, von Raumgruppen und benutzerdefinierter Bereiche, mit Pause-, Fortsetzen-, Stopp- und Zurück-zur-Station-Befehlen, soweit unterstützt.
- Reinigungseinstellungen wie Saugstärke, Wassermenge und Reinigungsmodus, abhängig von der Rückmeldung des Modells.
- SVG- und HTML-Karten mit Räumen, Positionen von Roboter und Station, Kartendrehung und Reinigungsspuren.
- Anklickbare Raumauswahl und verschiebbare/skalierbare Rechtecke für benutzerdefinierte Bereiche in kompatiblen VIS-Umgebungen.
- Beschreibbare lokale Raumnamen und Raumgruppen.
- Mehrere gespeicherte Etagenkarten, sofern vom Roboter bereitgestellt.
- Kombinierter Live-Bericht und dauerhafter Reinigungsverlauf.
- Modellabhängige Angaben zu Batterie, Verbrauchsmaterialien, Reinigungsstatistiken, Geräte- und Stationsinformationen, Wasserwarnungen und weitere Einstellungen.
- Ecovacs-E-Mail-Verifizierung und Erneuerung der Sitzung nach abgelehnten Authentifizierungstoken.
- Integration in den ioBroker Device Manager, einschließlich Geräteinformationen in Echtzeit und grundlegender Steuerung der Saugroboter.

Es können nur Daten angezeigt werden, die ein Modell liefert. Stationsaktivität, Reinigungsphasen und Verlauf müssen unter Umständen bei anderen Modellen zusätzlich validiert werden. Wasserwarnungen sind Status- bzw. Fehlermeldungen und keine gemessene Füllstandsangabe in Prozent.

## Voraussetzungen und Einrichtung

Die aktuelle Entwicklungsversion erfordert Node.js 22 oder neuer, js-controller 6.0.11 oder neuer und Admin 7.8.1 oder neuer. Der CI-Workflow zielt auf Node.js 22, 24 und 26.

Konfigurieren Sie in den Instanzeinstellungen das Ecovacs-Konto, den zweistelligen Ländercode und den Kontinent. Meldet `auth.status` `verificationRequired`, geben Sie den Ecovacs-E-Mail-Code in den Adaptereinstellungen ein und speichern Sie. Belassen Sie die konfigurierte oder automatisch abgeleitete Client-ID nach der Verifizierung unverändert.

Der Adapter kommuniziert über die Ecovacs-Cloud und verwendet eine enthaltene, modifizierte Kopie der Protokollbibliothek `ecovacs-deebot` 0.9.6-beta.12. Eine Internetverbindung und ein funktionierendes Ecovacs-Konto sind erforderlich.

Das Veröffentlichungspaket enthält kompiliertes JavaScript. Die direkte Installation von GitHub ist mit `common.nogit` deaktiviert; vor der regulären Installation über die ioBroker-Repositories ist eine Veröffentlichung auf npm erforderlich.

## ioBroker Device Manager

Der Adapter wird über die Device Manager API v3 in den offiziellen ioBroker Device Manager integriert.

Die Integration bietet:

- Eine Übersicht der Roboter, die von jeder Adapter-Instanz verwaltet werden.
- Gerätename, Hersteller, Modell und, sofern verfügbar, Geräteabbild.
- Verbindungsstatus und Akkustand in Echtzeit, basierend auf vorhandenen ioBroker-Datenpunkten.
- Aktionen zum Starten, Pausieren, Fortsetzen, Stoppen und Zurückfahren zur Station.
- Beschreibungen der Aktionen in allen elf unterstützten ioBroker-Sprachen.
- Eindeutige Geräteidentifikation, auch bei Robotern mit identischen Namen.

Die Integration nutzt die vorhandenen Schnittstellen für Geräteverwaltung und Befehle, ohne für die Geräteübersicht zusätzliche Anfragen an die Ecovacs-Cloud zu stellen.

Bestehende Objektbäume, interaktive Karten, Raumsteuerungen und der Reinigungsverlauf bleiben weiterhin verfügbar.

Die Device-Manager-Integration hat automatisierte Tests und Hardware-Validierung mit DEEBOT 900 Series und T30 OMNI unter ioBroker Admin 8.3.15 bestanden. Alle fünf Steuerungsaktionen, der Akkustand und Verbindungsstatus in Echtzeit sowie die Verfügbarkeit des Geräts nach einem Neustart des Adapters wurden erfolgreich getestet.

Admin 7.8.1 ist die angegebene Mindestversion auf Grundlage der Kompatibilität mit der Device Manager API v3. Frühere Admin-v3-Implementierungen wurden nicht unabhängig hardwareseitig getestet.

## Objekte und Karten

Jeder Roboter hat einen eigenen Baum unter `devices.<robot-name>`:

| Kanal        | Zweck                                                             |
| ------------ | ----------------------------------------------------------------- |
| `info`       | Gerätedetails und modellabhängige Telemetrie                      |
| `status`     | Erkennungs- und Kompatibilitätsinformationen                      |
| `control`    | Reinigungsbefehle und -einstellungen                              |
| `rooms`      | Räume der angezeigten Karte, Namen, Gruppen und Auswahl           |
| `customArea` | Koordinaten, Anzeige und Startbefehl benutzerdefinierter Bereiche |
| `map`        | SVG-/HTML-Karte und Etagenauswahl                                 |
| `history`    | Aktueller Bericht und gespeicherte Ereignisse                     |
| `appearance` | Einstellungen zum Erscheinungsbild der Karte                      |

Verwenden Sie `devices.<robot>.map.html` für die interaktive HTML-Karte in einem kompatiblen VIS-HTML-Widget. Wählen Sie Räume auf der Karte oder über ihre `selected`-Zustände aus und verwenden Sie anschließend die passende Reinigungssteuerung. Die Bearbeitung benutzerdefinierter Bereiche erfolgt über `customArea.active` und `customArea.values`.

Verwenden Sie `map.multiFloor.selectedId`, um die **vom Adapter angezeigte** Karte auszuwählen. Ein leerer Wert folgt automatisch der neuesten Karte. `map.multiFloor.list` listet bekannte Karten auf. Die ausgewählte ID löst keinen physischen Etagenwechsel-, Wiederherstellungs- oder Überschreibungsbefehl an den Roboter aus. Bringen Sie den Roboter auf die gewünschte Etage und lassen Sie ihn sich gemäß den Anforderungen seines Modells lokalisieren. Die Experten-Objekte `map.floors` speichern einzelne Kartenstände; die gewöhnlichen Raumsteuerungen befinden sich unter `rooms`.

`history.current` enthält den aktuellen Live-Bericht; `history.events` enthält die gespeicherte Ereignisliste. Der Verlauf beschreibt gemeldete oder abgeleitete Übergänge; Verfügbarkeit und Genauigkeit hängen von der Telemetrie des Roboters ab.

## Testen und Feedback

Geben Sie für Berichte die Adapterversion, das Robotermodell, den Reinigungsmodus, an, ob der Befehl von ioBroker oder der Ecovacs-App kam, sowie die Ereignisfolge mit dem tatsächlichen Verhalten an. Entfernen Sie Zugangsdaten, Token und persönliche Informationen, bevor Sie Exporte weitergeben.

## Entwicklung

Anleitungen zur Entwicklungsumgebung und zum Testen finden Sie in [DEVELOPMENT.md](/#/docs/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md).

## Sicherheit der Abhängigkeiten

Die getesteten Versionen, Audit-Ergebnisse und verbleibende Validierungen an Hardware und in der CI finden Sie unter [Sicherheitsprüfungen der Abhängigkeiten](/#/docs/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md). `npm run
test:security:all` prüft den Entwicklungs-Abhängigkeitsbaum. Dies ist eine Momentaufnahme des Audits und keine Garantie dafür, dass keine Schwachstellen existieren. Die älteren Protokollquellen werden lokal gepflegt, damit Modelle wie DEEBOT 900 weiterhin für Tests verfügbar bleiben.

## Changelog

### 0.10.127 (2026-12-13)

- Remove legacy NODE_ENV-dependent vendor debug logging.
- Remove uncontrolled MQTT JSON payload logging.
- Preserve legacy logging interfaces without colored output.
- Remove chalk as a direct runtime dependency.
- Preserve configurable extended map diagnostics and environment fallback compatibility.
- Update three vendor source checksums.
- Add four automated logging and MQTT regression tests.
- Validate runtime dependencies without development packages.
- Validate robot controls, maps, rooms, positions and Device Manager on DEEBOT 900 Series and T30 OMNI.
- Verify extended map diagnostics on both robots.
- Pass all 142 automated tests.

### 0.10.126 (2026-12-13)

- Remove the previously disabled native canvas raster renderer.
- Preserve legacy map interfaces, room geometry and LZMA decompression.
- Retain the adapter's SVG map renderer.
- Update seven vendor source checksums.
- Add automated vendor checksum and canvas compatibility tests.
- Reduce npm package size.
- Validate maps, rooms, robot positions and Device Manager on DEEBOT 900 Series and T30 OMNI.
- Pass all 138 automated tests.

### 0.10.125 (2026-12-13)

- Add integration with the official ioBroker Device Manager API v3.
- Display robot images, model information, battery and connection status.
- Add start, pause, resume, stop and return-to-station actions.
- Provide action descriptions in all eleven supported languages.
- Support unique device identification for robots with identical names.
- Require ioBroker Admin 7.8.1 or later.
- Prevent new adapter-managed timers during shutdown.
- Add Device Manager and shutdown regression tests.
- Validate all five control actions on DEEBOT 900 Series and T30 OMNI.
- Pass all 136 automated tests.

### 0.10.124 (2026-12-13)

- Add configurable extended map diagnostics in the adapter settings.
- Keep diagnostics disabled by default.
- Preserve support for ECOVACS_MAP_DIAGNOSTICS=1.
- Improve privacy-conscious map event and room contour diagnostics.
- Preserve map retries after empty MapDataObject responses.
- Extend automated tests for diagnostic configuration.

### 0.10.123 (2026-12-11)

- Fix MQTT disconnect handling during adapter shutdown and restart.
- Prevent ioBroker shutdown timer warnings by using native Node.js timers.
- Improve MQTT unsubscribe error handling and socket cleanup.
- Update MQTT.js to 5.16.1 and refresh dependencies.
- Verify clean adapter restarts with two real Ecovacs robots.

### 0.10.122 (2026-12-10)

- Add a multilingual `info.unreachable` maintenance indicator for each robot, reflecting the inverse of its connection state.
- Move developer setup and testing instructions to `DEVELOPMENT.md`.
- Update ioBroker testing tools and pin `cross-spawn` to a patched version.

### 0.10.121 (2026-12-07)

- Add multilingual names for additional cleaning and auto-empty telemetry states.
- Add 11-language translations for Ecovacs system telemetry.
- Preserve individual floor names across all 11 ioBroker languages.

### 0.10.120 (2026-12-07)

- Add object name translations for all 11 supported ioBroker languages.
- Translate 185 object labels, including authentication and connection states.
- Add regression tests for multilingual object names and translation completeness.

### 0.10.119 (2026-12-05)

- Add German and English translations for ioBroker object names.
- Add regression tests for multilingual object names.
- Reduce npm package size by excluding TypeScript sources and tsconfig.json.

Earlier releases are documented in CHANGELOG_OLD.md.

## License

Copyright (c) 2026 Thomas H. (helfi9999@gmail.com). Distributed under **GPL-3.0-only**;
see [LICENSE](https://github.com/helfi9999/ioBroker.ecovacs-deebot2/blob/main/LICENSE). Original MIT notices for the earlier map project and
the Ecovacs adapter reference are preserved in [licenses](https://github.com/helfi9999/ioBroker.ecovacs-deebot2/blob/main/licenses).

This adapter uses Sascha Hölzel's GPL-licensed `ecovacs-deebot.js` library.
See [THIRD_PARTY_NOTICES.md](/#/docs/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md) for component origins,
retained notices, source availability and the original project icon.

This is an independent community project, not an official Ecovacs product.