---
chapters: {"pages":{"en/adapterref/iobroker.ecovacs-deebot2/README.md":{"title":{"en":"Ecovacs Deebot 2"},"content":"en/adapterref/iobroker.ecovacs-deebot2/README.md"},"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md":{"title":{"en":"Dependency security: 0.10.110"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md"},"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md":{"title":{"en":"Copyright, licensing and upstream acknowledgements"},"content":"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md":{"title":{"en":"Veröffentlichung in ioBroker Latest"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ecovacs-deebot2/README.md
title: Ecovacs Deebot 2
hash: CGhsBJtwaT4hjfph+5uaMybBBAxmzhynL3PozZAzhXw=
---
# Ecovacs Deebot 2

Ein ioBroker-Adapter zur Steuerung mehrerer Ecovacs-DEEBOT-Roboter über ein gemeinsames Cloud-Konto, mit Karten und Raumsteuerung im selben Adapter. Hersteller: [Ecovacs](https://www.ecovacs.com/).

## Veröffentlichungsstatus

Version 0.10.107 wurde vom Projektinhaber getestet, einschließlich der Interaktion mit benutzerdefinierten Bereichen und des Reinigungsverlaufs. Dies belegt nicht die Kompatibilität mit jedem Modell. Weitere Tester sind willkommen. Das Projekt wird für die öffentliche Verteilung vorbereitet; die Aufnahme in das ioBroker-Latest-Repository ist noch nicht bestätigt.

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

Es können nur Daten angezeigt werden, die ein Modell liefert. Stationsaktivität, Reinigungsphasen und Verlauf müssen unter Umständen bei anderen Modellen zusätzlich validiert werden. Wasserwarnungen sind Status- bzw. Fehlermeldungen und keine gemessene Füllstandsangabe in Prozent.

## Voraussetzungen und Einrichtung

Das aktuelle Paket erfordert Node.js 22 oder neuer, js-controller 5.0.19 oder neuer und Admin 6 oder neuer. Der vorbereitete CI-Workflow zielt auf Node.js 22 und 24.

Konfigurieren Sie in den Instanzeinstellungen das Ecovacs-Konto, den zweistelligen Ländercode und den Kontinent. Meldet `auth.status` `verificationRequired`, geben Sie den Ecovacs-E-Mail-Code in den Adaptereinstellungen ein und speichern Sie. Belassen Sie die konfigurierte oder automatisch abgeleitete Client-ID nach der Verifizierung unverändert.

Der Adapter kommuniziert über die Ecovacs-Cloud und verwendet eine enthaltene, modifizierte Kopie der Protokollbibliothek `ecovacs-deebot` 0.9.6-beta.12. Eine Internetverbindung und ein funktionierendes Ecovacs-Konto sind erforderlich.

Das Veröffentlichungspaket enthält kompiliertes JavaScript. Die direkte Installation von GitHub ist mit `common.nogit` deaktiviert; vor der regulären Installation über die ioBroker-Repositories ist eine Veröffentlichung auf npm erforderlich.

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

### 0.10.118 (2026-12-05)

- Add Ecovacs API v2 authentication support.
- Support HIGH_RISK email verification for Ecovacs accounts.
- Improve authentication error handling and regression tests.

Earlier releases are documented in CHANGELOG_OLD.md.

## License

Copyright (c) 2026 Thomas H. (helfi9999@gmail.com). Distributed under **GPL-3.0-only**;
see [LICENSE](https://github.com/helfi9999/ioBroker.ecovacs-deebot2/blob/main/LICENSE). Original MIT notices for the earlier map project and
the Ecovacs adapter reference are preserved in [licenses](https://github.com/helfi9999/ioBroker.ecovacs-deebot2/blob/main/licenses).

This adapter uses Sascha Hölzel's GPL-licensed `ecovacs-deebot.js` library.
See [THIRD_PARTY_NOTICES.md](/#/docs/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md) for component origins,
retained notices, source availability and the original project icon.

This is an independent community project, not an official Ecovacs product.